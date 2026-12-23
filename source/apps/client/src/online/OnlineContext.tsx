// 온라인 대전: 서버 주소, 로그인, 매칭, 가위바위보, 듀얼 컨트롤러
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { ClientMsg, FieldSkin, Hand, OpponentInfo, PublicUser, ServerMsg } from '@core-duel/engine/online';
import type { Answer } from '@core-duel/engine/protocol';
import type { Deck } from '@core-duel/shared';
import type { ControllerState, DuelController } from '../duel/controller';

const KEY = 'core-duel.online.v1';

export type ChainMode = 'auto' | 'when-possible' | 'always';

export interface PreDuel {
  ranked: boolean;
  opponent: OpponentInfo;
  rps: { round: number; deadline: number; picked: Hand | null } | null;
  lastRps: { mine: Hand; theirs: Hand; outcome: 'win' | 'lose' | 'draw' } | null;
  first: 'choose' | 'waiting' | null;
  firstDeadline: number | null;
  ended: string | null;
}

export interface OnlineState {
  serverUrl: string;
  token: string | null;
  user: PublicUser | null;
  conn: 'off' | 'connecting' | 'on';
  queueSince: number | null;
  roomCode: string | null;
  pre: PreDuel | null;
  duel: DuelController | null;
  error: string | null;
  notice: string | null;
}

export interface OnlineApi extends OnlineState {
  setServerUrl(url: string): void;
  auth(mode: 'login' | 'register', name: string, password: string): Promise<string | null>;
  logout(): void;
  queueJoin(deckId: string, decks: Deck[], field?: FieldSkin): Promise<void>;
  queueLeave(): void;
  roomCreate(deckId: string, decks: Deck[], field?: FieldSkin): Promise<void>;
  roomJoin(code: string, deckId: string, decks: Deck[], field?: FieldSkin): Promise<void>;
  roomLeave(): void;
  pickRps(hand: Hand): void;
  chooseFirst(goFirst: boolean): void;
  setChainMode(mode: ChainMode): void;
  clearPre(): void;
  clearError(): void;
}

/** 서버 주소 기본값: 서버가 이 페이지를 직접 내려주면 같은 주소 */
function defaultServer(): string {
  if (typeof location === 'undefined') return '';
  if (location.hostname.endsWith('github.io')) return '';
  if (location.port === '5173') return `${location.protocol}//${location.hostname}:3001`;
  return location.origin;
}

function loadSaved(): { serverUrl: string; token: string | null } {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) ?? '{}');
    return { serverUrl: typeof s.serverUrl === 'string' && s.serverUrl ? s.serverUrl : defaultServer(), token: s.token ?? null };
  } catch {
    return { serverUrl: defaultServer(), token: null };
  }
}

const Ctx = createContext<OnlineApi | null>(null);

export function useOnline(): OnlineApi {
  const v = useContext(Ctx);
  if (!v) throw new Error('OnlineProvider 밖에서 useOnline을 썼습니다');
  return v;
}

/** 서버가 보내 준 듀얼 상태를 듀얼 화면에 넘기는 컨트롤러 */
class OnlineDuel implements DuelController {
  private state: ControllerState = { mode: 'online', seat: 0, names: ['', ''], st: null, cover: null, status: null, notice: null, deadline: null, error: null };
  private listeners = new Set<() => void>();
  constructor(private sendMsg: (m: ClientMsg) => void, private onDispose: () => void) {}
  get = () => this.state;
  subscribe = (fn: () => void) => {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  };
  patch = (p: Partial<ControllerState>) => {
    this.state = { ...this.state, ...p };
    this.listeners.forEach((f) => f());
  };
  respond = (answer: Answer, promptId: number) => {
    this.patch({ error: null });
    this.sendMsg({ t: 'duel.respond', promptId, answer });
  };
  surrender = () => {
    this.sendMsg({ t: 'duel.surrender' });
  };
  chat = (text: string) => {
    this.sendMsg({ t: 'chat', text });
  };
  setChainMode = (mode: ChainMode) => {
    this.sendMsg({ t: 'settings', chainMode: mode });
  };
  uncover = () => {};
  dispose = () => {
    this.listeners.clear();
    this.onDispose();
  };
}

export function OnlineProvider({ children }: { children: ReactNode }) {
  const saved = useMemo(loadSaved, []);
  const [s, setS] = useState<OnlineState>({
    serverUrl: saved.serverUrl,
    token: saved.token,
    user: null,
    conn: 'off',
    queueSince: null,
    roomCode: null,
    pre: null,
    duel: null,
    error: null,
    notice: null,
  });
  const ws = useRef<WebSocket | null>(null);
  const duelRef = useRef<OnlineDuel | null>(null);
  const stRef = useRef(s);
  stRef.current = s;
  const retry = useRef<number>();
  const wantConn = useRef(false);
  const tries = useRef(0);
  const lastRecv = useRef(0);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ serverUrl: s.serverUrl, token: s.token }));
    } catch {
      /* 저장 못 해도 진행 */
    }
  }, [s.serverUrl, s.token]);

  const api = (path: string) => `${stRef.current.serverUrl.replace(/\/$/, '')}${path}`;

  const send = useCallback((m: ClientMsg) => {
    if (ws.current?.readyState === WebSocket.OPEN) ws.current.send(JSON.stringify(m));
    else setS((x) => ({ ...x, error: '서버와 연결되어 있지 않습니다.' }));
  }, []);

  const onMsg = useCallback(
    (m: ServerMsg) => {
      switch (m.t) {
        case 'hello':
          return setS((x) => ({ ...x, user: m.user, conn: 'on', error: null }));
        case 'queue.waiting':
          return setS((x) => ({ ...x, queueSince: m.since, roomCode: null }));
        case 'queue.left':
          return setS((x) => ({ ...x, queueSince: null }));
        case 'room.created':
          return setS((x) => ({ ...x, roomCode: m.code, queueSince: null }));
        case 'room.left':
          return setS((x) => ({ ...x, roomCode: null }));
        case 'match.found':
          return setS((x) => ({
            ...x,
            queueSince: null,
            roomCode: null,
            pre: x.duel ? x.pre : { ranked: m.ranked, opponent: m.opponent, rps: null, lastRps: null, first: null, firstDeadline: null, ended: null },
          }));
        case 'rps.request':
          return setS((x) => (x.pre ? { ...x, pre: { ...x.pre, rps: { round: m.round, deadline: m.deadline, picked: null } } } : x));
        case 'rps.result':
          return setS((x) => (x.pre ? { ...x, pre: { ...x.pre, rps: null, lastRps: { mine: m.mine, theirs: m.theirs, outcome: m.outcome } } } : x));
        case 'first.request':
          return setS((x) => (x.pre ? { ...x, pre: { ...x.pre, first: 'choose', firstDeadline: m.deadline } } : x));
        case 'first.waiting':
          return setS((x) => (x.pre ? { ...x, pre: { ...x.pre, first: 'waiting' } } : x));
        case 'duel.state': {
          let d = duelRef.current;
          if (!d) {
            d = new OnlineDuel(send, () => {
              duelRef.current = null;
              setS((x) => ({ ...x, duel: null, pre: null }));
            });
            duelRef.current = d;
            setS((x) => ({ ...x, duel: d, pre: null }));
          }
          const skew = Date.now() - m.serverNow;
          d.patch({
            seat: m.seat,
            names: m.names,
            fields: m.fields,
            st: m.state,
            deadline: m.deadline === null ? null : m.deadline + skew,
            clock: m.clock ? { ...m.clock, at: Date.now() } : null,
            away: m.away ? [m.away[0] === null ? null : m.away[0] + skew, m.away[1] === null ? null : m.away[1] + skew] : [null, null],
            online: true,
            status: null,
          });
          return;
        }
        case 'duel.end': {
          const rc = m.ratingChange;
          const text = rc === null ? null : `레이팅 ${rc >= 0 ? '+' : ''}${rc}`;
          setS((x) => ({ ...x, user: m.user ?? x.user, pre: x.pre ? { ...x.pre, rps: null, first: null, ended: `${m.youWon === null ? '무승부' : m.youWon ? '승리' : '패배'}: ${m.result.text}` } : null }));
          duelRef.current?.patch({ notice: text, deadline: null, clock: duelRef.current.get().clock ? { ...duelRef.current.get().clock!, running: null } : null, away: [null, null] });
          return;
        }
        case 'chat': {
          const d = duelRef.current;
          if (!d) return;
          const prev = m.reset ? [] : d.get().chat ?? [];
          const seen = new Set(prev.map((l) => l.id));
          d.patch({ chat: [...prev, ...m.lines.filter((l) => !seen.has(l.id))].slice(-60) });
          return;
        }
        case 'notice': {
          const d = duelRef.current;
          d?.patch({ notice: m.text });
          // 안내는 6초 뒤 저절로 사라진다
          window.setTimeout(() => d && d.get().notice === m.text && d.patch({ notice: null }), 6000);
        }
          return setS((x) => ({ ...x, notice: m.text }));
        case 'error':
          if (duelRef.current) duelRef.current.patch({ error: m.message });
          return setS((x) => ({ ...x, error: m.message }));
        case 'pong':
          return;
      }
    },
    [send],
  );

  const connect = useCallback(() => {
    const { serverUrl, token } = stRef.current;
    if (!serverUrl || !token) return;
    wantConn.current = true;
    ws.current?.close();
    setS((x) => ({ ...x, conn: 'connecting' }));
    let sock: WebSocket;
    try {
      sock = new WebSocket(`${serverUrl.replace(/^http/, 'ws').replace(/\/$/, '')}/ws?token=${encodeURIComponent(token)}`);
    } catch {
      setS((x) => ({ ...x, conn: 'off', error: '서버 주소가 올바르지 않습니다.' }));
      return;
    }
    ws.current = sock;
    sock.onmessage = (e) => {
      lastRecv.current = Date.now();
      tries.current = 0;
      try {
        onMsg(JSON.parse(String(e.data)) as ServerMsg);
      } catch {
        /* 무시 */
      }
    };
    sock.onclose = (e) => {
      if (ws.current !== sock) return;
      ws.current = null;
      setS((x) => ({ ...x, conn: 'off', queueSince: null }));
      if (e.code === 4000) return; // 다른 탭에서 접속
      duelRef.current?.patch({ status: '연결이 끊겼습니다. 다시 연결하는 중… (1분 안에 돌아오면 듀얼이 이어집니다)', online: false });
      if (wantConn.current) {
        // 1초, 2초, 4초… 최대 8초 간격으로 다시 시도
        const wait = Math.min(8000, 1000 * 2 ** tries.current++);
        window.clearTimeout(retry.current);
        retry.current = window.setTimeout(connect, wait);
      }
    };
    sock.onopen = () => {
      lastRecv.current = Date.now();
      duelRef.current?.patch({ status: null, online: true });
    };
  }, [onMsg]);

  // 무료 서버는 한동안 접속이 없으면 잠든다. 깨어날 때까지 (최대 약 90초) 건강 확인을 되풀이한다
  const wake = useCallback(async (base: string) => {
    const url = `${base.replace(/\/$/, '')}/api/health`;
    const until = Date.now() + 90_000;
    let first = true;
    for (;;) {
      try {
        const r = await fetch(url, { cache: 'no-store' });
        if (r.ok && (r.headers.get('content-type') ?? '').includes('json')) break;
      } catch {
        /* 아직 깨는 중 */
      }
      if (Date.now() > until) break;
      if (first) setS((x) => ({ ...x, notice: '서버를 깨우는 중입니다. 오래 쉬었다면 1분쯤 걸려요…' }));
      first = false;
      await new Promise((r) => setTimeout(r, 3000));
    }
    if (!first) setS((x) => ({ ...x, notice: null }));
  }, []);

  // 사이트에 기본 서버 주소가 정해져 있으면 (server.json) 따로 넣지 않아도 쓴다
  useEffect(() => {
    if (saved.serverUrl) return;
    fetch(`${import.meta.env.BASE_URL}server.json`, { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((j: { url?: string } | null) => {
        const url = typeof j?.url === 'string' ? j.url.trim() : '';
        if (url) setS((x) => (x.serverUrl ? x : { ...x, serverUrl: url }));
      })
      .catch(() => {});
  }, [saved]);

  // 저장된 로그인으로 자동 접속
  useEffect(() => {
    if (saved.token && saved.serverUrl) {
      wake(saved.serverUrl).then(() => fetch(`${saved.serverUrl.replace(/\/$/, '')}/api/me`, { headers: { authorization: `Bearer ${saved.token}` } })
        .then((r) => (r.ok ? r.json() : Promise.reject(r.status))))
        .then((j) => {
          setS((x) => ({ ...x, user: j.user }));
          connect();
        })
        .catch((code) => {
          if (code === 401) setS((x) => ({ ...x, token: null }));
        });
    }
    // 10초마다 ping. 25초 넘게 아무것도 못 받으면 죽은 연결로 보고 새로 붙는다
    const ping = window.setInterval(() => {
      const w = ws.current;
      if (w?.readyState === WebSocket.OPEN) {
        if (Date.now() - lastRecv.current > 25000) w.close();
        else w.send('{"t":"ping"}');
      }
    }, 10000);
    // 휴대폰에서 앱으로 돌아오거나 네트워크가 다시 잡히면 기다리지 않고 바로 다시 붙는다
    const revive = () => {
      if (!wantConn.current || document.visibilityState === 'hidden') return;
      const w = ws.current;
      if (!w || w.readyState === WebSocket.CLOSED || w.readyState === WebSocket.CLOSING) {
        tries.current = 0;
        window.clearTimeout(retry.current);
        connect();
      } else if (w.readyState === WebSocket.OPEN) w.send('{"t":"ping"}');
    };
    document.addEventListener('visibilitychange', revive);
    window.addEventListener('online', revive);
    window.addEventListener('focus', revive);
    return () => {
      document.removeEventListener('visibilitychange', revive);
      window.removeEventListener('online', revive);
      window.removeEventListener('focus', revive);
      window.clearInterval(ping);
      window.clearTimeout(retry.current);
      wantConn.current = false;
      ws.current?.close();
    };
  }, [saved, connect, wake]);

  const pushDecks = async (decks: Deck[]) => {
    const r = await fetch(api('/api/decks'), {
      method: 'PUT',
      headers: { 'content-type': 'application/json', authorization: `Bearer ${stRef.current.token}` },
      body: JSON.stringify({ decks }),
    });
    if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error ?? '덱을 서버에 저장하지 못했습니다.');
  };
  const withDecks = async (decks: Deck[], msg: ClientMsg) => {
    try {
      await pushDecks(decks);
      send(msg);
    } catch (e) {
      setS((x) => ({ ...x, error: e instanceof Error ? e.message : '서버에 연결하지 못했습니다.' }));
    }
  };

  const value: OnlineApi = {
    ...s,
    setServerUrl(url) {
      setS((x) => ({ ...x, serverUrl: url.trim(), error: null }));
    },
    async auth(mode, name, password) {
      try {
        await wake(stRef.current.serverUrl);
        const r = await fetch(api(`/api/${mode}`), { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ name, password }) });
        const j = await r.json();
        if (!r.ok) return j.error ?? '로그인하지 못했습니다.';
        setS((x) => ({ ...x, token: j.token, user: j.user, error: null }));
        stRef.current = { ...stRef.current, token: j.token };
        connect();
        return null;
      } catch {
        return '서버에 연결하지 못했습니다. 서버 주소를 확인하세요.';
      }
    },
    logout() {
      const token = stRef.current.token;
      if (token) fetch(api('/api/logout'), { method: 'POST', headers: { authorization: `Bearer ${token}` } }).catch(() => {});
      wantConn.current = false;
      ws.current?.close();
      setS((x) => ({ ...x, token: null, user: null, conn: 'off', queueSince: null, roomCode: null }));
    },
    queueJoin: (deckId, decks, field) => withDecks(decks, { t: 'queue.join', deckId, field }),
    queueLeave: () => send({ t: 'queue.leave' }),
    roomCreate: (deckId, decks, field) => withDecks(decks, { t: 'room.create', deckId, field }),
    roomJoin: (code, deckId, decks, field) => withDecks(decks, { t: 'room.join', code, deckId, field }),
    roomLeave: () => send({ t: 'room.leave' }),
    pickRps(hand) {
      send({ t: 'rps', hand });
      setS((x) => (x.pre?.rps ? { ...x, pre: { ...x.pre, rps: { ...x.pre.rps, picked: hand } } } : x));
    },
    chooseFirst(goFirst) {
      send({ t: 'first', goFirst });
      setS((x) => (x.pre ? { ...x, pre: { ...x.pre, first: null } } : x));
    },
    setChainMode(mode) {
      if (ws.current?.readyState === WebSocket.OPEN) ws.current.send(JSON.stringify({ t: 'settings', chainMode: mode }));
    },
    clearPre: () => setS((x) => ({ ...x, pre: null })),
    clearError: () => setS((x) => ({ ...x, error: null, notice: null })),
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
