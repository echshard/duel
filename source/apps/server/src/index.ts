// 코어 듀얼 서버: HTTP API + WebSocket + 매칭 + 서버 권위 듀얼
import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join, dirname, extname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { WebSocketServer, type WebSocket } from 'ws';
import cardsJson from '@core-duel/cards/cards.json' with { type: 'json' };
import { loadCore, type Seat } from '@core-duel/engine';
import { makeNodeScriptReader } from '@core-duel/engine/node';
import type { ClientMsg, FieldSkin, PublicUser, ServerMsg } from '@core-duel/engine/online';
import { type Banlist, type Card, validateDeck } from '@core-duel/shared';
import { Db, type StoredDeck, type StoredProfile } from './db';
import { Backup, readSnapshot } from './backup';
import { Match, type Timers } from './match';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '../../..');
const PORT = Number(process.env.PORT ?? 3001);
const DB_FILE = process.env.DB_FILE ?? join(root, 'data/core-duel.db');
const CLIENT_DIST = join(root, 'apps/client/dist');

const cards = cardsJson as Card[];
const cardsById = new Map(cards.map((c) => [c.id, c]));
const TIMER_DEFAULTS: Timers = { actionSeconds: 90, responseSeconds: 30, rpsSeconds: 20, reconnectSeconds: 60, timeoutWarnings: 1, clockStartSeconds: 300, turnBonusSeconds: 60, oppTurnBonusSeconds: 30, clockMaxSeconds: 300 };
const readJson = <T>(p: string, fallback: T): T => {
  try {
    return JSON.parse(readFileSync(join(root, p), 'utf8')) as T;
  } catch {
    return fallback;
  }
};
// TIMERS 환경 변수(JSON)로 일부만 덮어쓸 수 있다 (시험용)
const envTimers = (() => {
  try {
    return process.env.TIMERS ? (JSON.parse(process.env.TIMERS) as Partial<Timers>) : {};
  } catch {
    return {};
  }
})();
const timers: Timers = { ...TIMER_DEFAULTS, ...readJson<Partial<Timers>>('config/timers.json', {}), ...envTimers };
const banlist = (): Banlist => readJson<Banlist>('config/banlist.json', { name: '', limits: {} });

// 무료 호스팅용: DATABASE_URL이 있으면 Postgres에 보관해 둔 저장 파일을 먼저 받아 온다
const backup = process.env.DATABASE_URL ? new Backup(process.env.DATABASE_URL, DB_FILE) : null;
if (backup) console.log(`[backup] 보관본 ${(await backup.restore()) ? '복원함' : '없음 (새로 시작)'}`);
const db = new Db(DB_FILE);
if (backup) {
  const snap = () => readSnapshot(DB_FILE, () => db.checkpoint());
  db.onWrite = () => backup.schedule(snap);
  const shutdown = async () => {
    await backup.flush(snap);
    await backup.close();
    process.exit(0);
  };
  process.once('SIGTERM', shutdown);
  process.once('SIGINT', shutdown);
}
const core = await loadCore();
const readScript = makeNodeScriptReader();

// ───────── HTTP ─────────
const json = (res: ServerResponse, status: number, body: unknown) => {
  res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'access-control-allow-origin': '*' });
  res.end(JSON.stringify(body));
};
const readBody = (req: IncomingMessage): Promise<unknown> =>
  new Promise((resolve, reject) => {
    let size = 0;
    const chunks: Buffer[] = [];
    req.on('data', (c: Buffer) => {
      size += c.length;
      if (size > 256 * 1024) {
        reject(new Error('too large'));
        req.destroy();
      } else chunks.push(c);
    });
    req.on('end', () => {
      try {
        resolve(chunks.length ? JSON.parse(Buffer.concat(chunks).toString('utf8')) : {});
      } catch {
        reject(new Error('bad json'));
      }
    });
  });
const tokenOf = (req: IncomingMessage) => (req.headers.authorization ?? '').replace(/^Bearer\s+/i, '') || null;

const NAME_RE = /^[\p{L}\p{N}_-]{2,12}$/u;

const ACH_THEMES = ['BS', 'DH', '확격보'];
/**
 * 계정의 업적·필드 갱신. 업적은 합치기만 한다 (한번 깬 건 사라지지 않음).
 * BS 필드는 업적 세 개를 다 깼을 때만 고를 수 있다.
 */
function mergeProfile(cur: StoredProfile, input: unknown): StoredProfile | null {
  if (!input || typeof input !== 'object') return null;
  const b = input as { achievements?: { transcendWins?: unknown }; deckFields?: unknown };
  const wins: Record<string, number> = { ...cur.achievements.transcendWins };
  const tw = b.achievements?.transcendWins;
  if (tw && typeof tw === 'object') {
    for (const t of ACH_THEMES) {
      const v = (tw as Record<string, unknown>)[t];
      if (typeof v === 'number' && Number.isFinite(v) && v > 0 && !wins[t]) wins[t] = Math.min(Math.floor(v), Date.now());
    }
  }
  const bsField = cur.achievements.bsField ?? (ACH_THEMES.every((t) => wins[t]) ? Date.now() : undefined);
  let deckFields = cur.deckFields;
  if (b.deckFields !== undefined) {
    if (!b.deckFields || typeof b.deckFields !== 'object') return null;
    const entries = Object.entries(b.deckFields as Record<string, unknown>);
    if (entries.length > 100) return null;
    deckFields = {};
    for (const [id, f] of entries) {
      if (typeof id !== 'string' || id.length > 64) return null;
      if (f !== 'normal' && f !== 'bs') return null;
      deckFields[id] = f === 'bs' && !bsField ? 'normal' : f;
    }
  }
  return { achievements: { transcendWins: wins, ...(bsField ? { bsField } : {}) }, deckFields };
}

function sanitizeDecks(input: unknown): StoredDeck[] | null {
  if (!Array.isArray(input) || input.length > 50) return null;
  const out: StoredDeck[] = [];
  for (const d of input as Record<string, unknown>[]) {
    if (typeof d?.id !== 'string' || d.id.length > 64 || typeof d.name !== 'string') return null;
    const ids = (a: unknown) => (Array.isArray(a) ? a.filter((x): x is number => typeof x === 'number' && cardsById.has(x)).slice(0, 80) : []);
    out.push({ id: d.id, name: d.name.slice(0, 30) || '덱', main: ids(d.main), extra: ids(d.extra), updatedAt: Number(d.updatedAt) || Date.now() });
  }
  return out;
}

const MIME: Record<string, string> = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.wasm': 'application/wasm', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg' };
function serveStatic(req: IncomingMessage, res: ServerResponse): boolean {
  if (!existsSync(CLIENT_DIST)) return false;
  const url = decodeURIComponent((req.url ?? '/').split('?')[0]);
  let file = normalize(join(CLIENT_DIST, url));
  if (!file.startsWith(CLIENT_DIST)) return false;
  if (!existsSync(file) || statSync(file).isDirectory()) file = join(CLIENT_DIST, 'index.html');
  res.writeHead(200, { 'content-type': MIME[extname(file)] ?? 'application/octet-stream' });
  res.end(readFileSync(file));
  return true;
}

// 지금 사이트를 열어 둔 사람 수: 브라우저가 30초마다 알려 오고, 75초 안에 소식이 있으면 접속 중으로 센다
const presence = new Map<string, number>();
const PRESENCE_MS = 75_000;
function onlineCount(): number {
  const now = Date.now();
  for (const [id, t] of presence) if (now - t > PRESENCE_MS) presence.delete(id);
  return presence.size;
}

const server = createServer(async (req, res) => {
  const url = (req.url ?? '/').split('?')[0];
  if (req.method === 'OPTIONS') {
    res.writeHead(204, { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'content-type, authorization', 'access-control-allow-methods': 'GET, POST, PUT' });
    return res.end();
  }
  try {
    if (url === '/api/health') return json(res, 200, { ok: true, online: onlineCount(), profile: true, fields: true });
    if (url === '/api/presence' && req.method === 'POST') {
      const b = (await readBody(req)) as { id?: string; leave?: boolean };
      const id = String(b.id ?? '');
      if (!/^[a-z0-9]{8,32}$/.test(id)) return json(res, 400, { error: 'bad id' });
      if (b.leave) presence.delete(id);
      else if (presence.has(id) || presence.size < 5000) presence.set(id, Date.now());
      return json(res, 200, { online: onlineCount() });
    }
    if (url === '/api/register' && req.method === 'POST') {
      const b = (await readBody(req)) as { name?: string; password?: string };
      const name = String(b.name ?? '').trim();
      const password = String(b.password ?? '');
      if (!NAME_RE.test(name)) return json(res, 400, { error: '닉네임은 2~12자의 글자, 숫자, _, -만 쓸 수 있습니다.' });
      if (password.length < 4 || password.length > 64) return json(res, 400, { error: '비밀번호는 4~64자로 정하세요.' });
      if (db.nameTaken(name)) return json(res, 409, { error: '이미 쓰는 닉네임입니다.' });
      const user = db.createUser(name, password);
      return json(res, 200, { token: db.newSession(user.id), user });
    }
    if (url === '/api/login' && req.method === 'POST') {
      const b = (await readBody(req)) as { name?: string; password?: string };
      const user = db.login(String(b.name ?? '').trim(), String(b.password ?? ''));
      if (!user) return json(res, 401, { error: '닉네임이나 비밀번호가 맞지 않습니다.' });
      return json(res, 200, { token: db.newSession(user.id), user });
    }
    if (url.startsWith('/api/')) {
      const token = tokenOf(req);
      const user = db.userByToken(token);
      if (!user) return json(res, 401, { error: '다시 로그인하세요.' });
      if (url === '/api/logout' && req.method === 'POST') {
        db.deleteSession(token!);
        return json(res, 200, { ok: true });
      }
      if (url === '/api/me') return json(res, 200, { user });
      if (url === '/api/decks' && req.method === 'GET') return json(res, 200, { decks: db.getDecks(user.id) });
      if (url === '/api/decks' && req.method === 'PUT') {
        const b = (await readBody(req)) as { decks?: unknown };
        const decks = sanitizeDecks(b.decks);
        if (!decks) return json(res, 400, { error: '덱 형식이 올바르지 않습니다.' });
        db.replaceDecks(user.id, decks);
        return json(res, 200, { ok: true });
      }
      if (url === '/api/profile' && req.method === 'GET') return json(res, 200, { profile: db.getProfile(user.id) });
      if (url === '/api/profile' && req.method === 'PUT') {
        const next = mergeProfile(db.getProfile(user.id), await readBody(req));
        if (!next) return json(res, 400, { error: '형식이 올바르지 않습니다.' });
        db.setProfile(user.id, next);
        return json(res, 200, { profile: next });
      }
      if (url === '/api/matches') return json(res, 200, { matches: db.recentMatches(user.id) });
      const rm = /^\/api\/matches\/(\d+)\/replay$/.exec(url);
      if (rm) {
        const r = db.matchReplay(Number(rm[1]), user.id);
        return r ? json(res, 200, r) : json(res, 404, { error: '리플레이가 없습니다.' });
      }
      return json(res, 404, { error: '없는 주소입니다.' });
    }
    if (serveStatic(req, res)) return;
    res.writeHead(404);
    res.end('not found');
  } catch (e) {
    json(res, 400, { error: e instanceof Error ? e.message : '요청을 처리하지 못했습니다.' });
  }
});

// ───────── 연결, 매칭, 방 ─────────
interface Conn {
  ws: WebSocket;
  user: PublicUser;
  match: Match | null;
  queuedAt: number | null;
  roomCode: string | null;
  deck: StoredDeck | null;
  field: FieldSkin;
  msgTimes: number[];
  /** 마지막으로 무엇이든 받은 시각. 오래 조용하면 끊긴 것으로 본다 (휴대폰이 잠들면 소켓이 반쯤 열린 채 남는다) */
  seen: number;
}
const conns = new Map<number, Conn>();
const matches = new Set<Match>();
const rooms = new Map<string, Conn>();
const queue = new Set<Conn>();

const send = (c: Conn, m: ServerMsg) => {
  if (c.ws.readyState === c.ws.OPEN) c.ws.send(JSON.stringify(m));
};
const sender = (userId: number) => (m: ServerMsg) => {
  const c = conns.get(userId);
  if (c) send(c, m);
};
const activeMatchOf = (userId: number) => [...matches].find((m) => m.phase !== 'ended' && m.seatOf(userId) !== null) ?? null;

/** 고른 필드: BS 필드는 계정에 업적이 있을 때만 */
function pickField(c: Conn, field: unknown): FieldSkin {
  return field === 'bs' && db.getProfile(c.user.id).achievements.bsField ? 'bs' : 'normal';
}

function pickDeck(c: Conn, deckId: string): StoredDeck | string {
  const d = db.getDeck(c.user.id, deckId);
  if (!d) return '덱을 찾지 못했습니다. 덱 편집에서 저장한 뒤 다시 시도하세요.';
  const v = validateDeck(d, cardsById, banlist());
  if (!v.ok) return `덱이 규칙에 맞지 않습니다: ${v.issues[0].message}`;
  return d;
}

function leaveWaiting(c: Conn) {
  queue.delete(c);
  c.queuedAt = null;
  if (c.roomCode) rooms.delete(c.roomCode);
  c.roomCode = null;
}

const elo = (ra: number, rb: number, score: number) => Math.round(ra + 32 * (score - 1 / (1 + 10 ** ((rb - ra) / 400))));

function createMatch(ranked: boolean, a: Conn, b: Conn) {
  leaveWaiting(a);
  leaveWaiting(b);
  const m: Match = new Match(
    ranked,
    [
      { user: a.user, deck: { main: a.deck!.main, extra: a.deck!.extra }, chainMode: 'when-possible', field: a.field, send: sender(a.user.id) },
      { user: b.user, deck: { main: b.deck!.main, extra: b.deck!.extra }, chainMode: 'when-possible', field: b.field, send: sender(b.user.id) },
    ],
    {
      core,
      cards,
      readScript,
      timers,
      onEnd: (mm, winner, reason) => {
        const ids = [mm.players[0].user.id, mm.players[1].user.id] as const;
        const before = ids.map((id) => db.getUser(id)!);
        let change: [number | null, number | null] = [null, null];
        if (winner !== null) {
          const w = winner;
          const l = (1 - winner) as Seat;
          if (mm.ranked) {
            const nw = elo(before[w].rating, before[l].rating, 1);
            const nl = elo(before[l].rating, before[w].rating, 0);
            db.applyResult(ids[w], ids[l], { winner: nw, loser: nl });
            change = w === 0 ? [nw - before[0].rating, nl - before[1].rating] : [nl - before[0].rating, nw - before[1].rating];
          } else db.applyResult(ids[w], ids[l]);
        }
        db.saveMatch({ ranked: mm.ranked, p0: ids[0], p1: ids[1], winner: winner === null ? null : ids[winner], reason, log: mm.logText, replay: mm.replay });
        const users: [PublicUser | null, PublicUser | null] = [db.getUser(ids[0]), db.getUser(ids[1])];
        for (const [i, id] of ids.entries()) {
          const c = conns.get(id);
          if (c) {
            c.user = users[i]!;
            c.match = null;
          }
        }
        setTimeout(() => matches.delete(mm), 1000);
        return { ratingChange: change, users };
      },
    },
  );
  matches.add(m);
  a.match = m;
  b.match = m;
  m.start();
}

// 랭크 매칭: 레이팅 차 100에서 시작해 10초마다 50씩 넓힘, 60초 후에는 누구와도
setInterval(() => {
  const now = Date.now();
  const list = [...queue].sort((x, y) => x.queuedAt! - y.queuedAt!);
  const used = new Set<Conn>();
  for (const a of list) {
    if (used.has(a)) continue;
    const waitA = (now - a.queuedAt!) / 1000;
    const rangeA = waitA >= 60 ? Infinity : 100 + 50 * Math.floor(waitA / 10);
    const b = list.find((x) => x !== a && !used.has(x) && Math.abs(x.user.rating - a.user.rating) <= rangeA);
    if (b) {
      used.add(a);
      used.add(b);
      createMatch(true, a, b);
    }
  }
}, 1000);

const wss = new WebSocketServer({ server, path: '/ws', maxPayload: 16 * 1024 });
// 응답 없는 연결 정리: 10초마다 ping, 30초 넘게 아무 소식이 없으면 끊고 재접속 대기로 넘긴다
setInterval(() => {
  const now = Date.now();
  for (const c of conns.values()) {
    if (now - c.seen > 30_000) c.ws.terminate();
    else if (c.ws.readyState === c.ws.OPEN) c.ws.ping();
  }
}, 10_000).unref();
wss.on('connection', (ws, req) => {
  const token = new URL(req.url ?? '/', 'http://x').searchParams.get('token');
  const user = db.userByToken(token);
  if (!user) {
    ws.send(JSON.stringify({ t: 'error', message: '다시 로그인하세요.' } satisfies ServerMsg));
    ws.close();
    return;
  }
  // 같은 계정의 이전 연결은 닫는다
  const old = conns.get(user.id);
  if (old) {
    leaveWaiting(old);
    old.ws.close(4000, 'replaced');
  }
  const c: Conn = { ws, user, match: null, queuedAt: null, roomCode: null, deck: null, field: 'normal', msgTimes: [], seen: Date.now() };
  conns.set(user.id, c);
  send(c, { t: 'hello', user });

  // 진행 중인 대전이 있으면 재접속
  const m = activeMatchOf(user.id);
  if (m) {
    c.match = m;
    m.reconnect(m.seatOf(user.id)!, sender(user.id));
  }

  ws.on('pong', () => (c.seen = Date.now()));
  ws.on('message', (raw) => {
    const now = Date.now();
    c.seen = now;
    c.msgTimes = c.msgTimes.filter((t) => now - t < 1000);
    c.msgTimes.push(now);
    if (c.msgTimes.length > 20) return send(c, { t: 'error', message: '요청이 너무 많습니다.' });
    let msg: ClientMsg;
    try {
      msg = JSON.parse(String(raw));
    } catch {
      return send(c, { t: 'error', message: '잘못된 메시지입니다.' });
    }
    handle(c, msg);
  });
  ws.on('close', () => {
    if (conns.get(user.id) !== c) return;
    conns.delete(user.id);
    leaveWaiting(c);
    const mm = c.match ?? activeMatchOf(user.id);
    if (mm && mm.phase !== 'ended') mm.disconnect(mm.seatOf(user.id)!);
  });
});

function handle(c: Conn, msg: ClientMsg) {
  const m = c.match;
  const seat = m ? m.seatOf(c.user.id) : null;
  switch (msg.t) {
    case 'ping':
      return send(c, { t: 'pong' });
    case 'chat': {
      if (!m || seat === null || typeof msg.text !== 'string') return;
      const err = m.sendChat(seat, msg.text);
      if (err) send(c, { t: 'error', message: err });
      return;
    }
    case 'settings':
      if (m && seat !== null && ['auto', 'when-possible', 'always'].includes(msg.chainMode)) m.setChainMode(seat, msg.chainMode);
      return;
    case 'queue.join': {
      if (m) return send(c, { t: 'error', message: '이미 대전 중입니다.' });
      const d = pickDeck(c, msg.deckId);
      if (typeof d === 'string') return send(c, { t: 'error', message: d });
      leaveWaiting(c);
      c.deck = d;
      c.field = pickField(c, msg.field);
      c.queuedAt = Date.now();
      queue.add(c);
      return send(c, { t: 'queue.waiting', since: c.queuedAt });
    }
    case 'queue.leave':
      leaveWaiting(c);
      return send(c, { t: 'queue.left' });
    case 'room.create': {
      if (m) return send(c, { t: 'error', message: '이미 대전 중입니다.' });
      const d = pickDeck(c, msg.deckId);
      if (typeof d === 'string') return send(c, { t: 'error', message: d });
      leaveWaiting(c);
      c.deck = d;
      c.field = pickField(c, msg.field);
      let code: string;
      do code = String(Math.floor(100000 + Math.random() * 900000));
      while (rooms.has(code));
      c.roomCode = code;
      rooms.set(code, c);
      const created = Date.now();
      setTimeout(() => {
        if (rooms.get(code) === c && c.roomCode === code && Date.now() - created >= 10 * 60 * 1000) {
          rooms.delete(code);
          c.roomCode = null;
          send(c, { t: 'room.left' });
          send(c, { t: 'notice', text: '10분 동안 아무도 들어오지 않아 방을 닫았습니다.' });
        }
      }, 10 * 60 * 1000);
      return send(c, { t: 'room.created', code });
    }
    case 'room.join': {
      if (m) return send(c, { t: 'error', message: '이미 대전 중입니다.' });
      const host = rooms.get(String(msg.code).trim());
      if (!host || host === c) return send(c, { t: 'error', message: '그 코드의 방이 없습니다.' });
      const d = pickDeck(c, msg.deckId);
      if (typeof d === 'string') return send(c, { t: 'error', message: d });
      leaveWaiting(c);
      c.deck = d;
      c.field = pickField(c, msg.field);
      return createMatch(false, host, c);
    }
    case 'room.leave':
      leaveWaiting(c);
      return send(c, { t: 'room.left' });
    case 'rps':
      if (m && seat !== null) m.rps(seat, msg.hand);
      return;
    case 'first':
      if (m && seat !== null) m.chooseFirst(seat, !!msg.goFirst);
      return;
    case 'duel.respond': {
      if (!m || seat === null) return send(c, { t: 'error', message: '대전 중이 아닙니다.' });
      const err = m.respond(seat, Number(msg.promptId), msg.answer);
      if (err) send(c, { t: 'error', message: err });
      return;
    }
    case 'duel.surrender':
      if (m && seat !== null) m.surrender(seat);
      return;
    default:
      return send(c, { t: 'error', message: '알 수 없는 요청입니다.' });
  }
}

server.listen(PORT, () => {
  console.log(`코어 듀얼 서버: http://localhost:${PORT}  (WebSocket /ws)`);
});
