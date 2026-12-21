// 로그인하면 덱을 계정(서버)에 저장하고, 다른 기기에서 로그인하면 불러온다.
//  - 로그인할 때: 서버의 덱과 이 기기의 덱을 합친다 (같은 덱은 나중에 고친 쪽, 한쪽에서 지운 덱은 지운다)
//  - 그 뒤로는 덱을 고칠 때마다 잠깐 모았다가 서버에 올린다
import { useEffect, useRef, useState } from 'react';
import type { Deck } from '@core-duel/shared';
import { sampleDeck } from '../data';

export type DeckSyncStatus = 'off' | 'loading' | 'saving' | 'saved' | 'error';

/** 지난번에 계정과 맞췄을 때의 덱 id (지운 덱을 알아보려고) */
const baseKey = (userId: number) => `core-duel.decksync.${userId}`;
function loadBase(userId: number): Set<string> | null {
  try {
    const raw = localStorage.getItem(baseKey(userId));
    return raw ? new Set(JSON.parse(raw) as string[]) : null;
  } catch {
    return null;
  }
}
function saveBase(userId: number, decks: Deck[]) {
  try {
    localStorage.setItem(baseKey(userId), JSON.stringify(decks.map((d) => d.id)));
  } catch {
    /* 못 저장해도 다음 동기화 때 합치기만 조금 덜 똑똑해진다 */
  }
}

const sameList = (a: number[], b: number[]) => a.length === b.length && [...a].sort().every((v, i) => v === [...b].sort()[i]);
/** 처음 깔렸을 때 생기는 손대지 않은 샘플 덱 */
function isPristineSample(d: Deck): boolean {
  if (d.name !== '샘플 덱') return false;
  const s = sampleDeck();
  return sameList(d.main, s.main) && sameList(d.extra, s.extra);
}

/**
 * 이 기기의 덱과 서버의 덱 합치기.
 * base: 지난번에 맞췄던 덱 id (없으면 이 기기에서 처음 맞추는 것)
 */
export function mergeDecks(local: Deck[], server: Deck[], base: Set<string> | null): Deck[] {
  const sv = new Map(server.map((d) => [d.id, d]));
  const lc = new Map(local.map((d) => [d.id, d]));
  const out: Deck[] = [];
  for (const l of local) {
    const s = sv.get(l.id);
    if (s) out.push(s.updatedAt > l.updatedAt ? s : l);
    else if (base?.has(l.id)) continue; // 다른 기기에서 지웠다
    else if (!base && server.length && isPristineSample(l)) continue; // 새 기기의 샘플 덱은 계정 덱으로 바꾼다
    else out.push(l);
  }
  for (const s of server) {
    if (lc.has(s.id)) continue;
    if (base?.has(s.id)) continue; // 이 기기에서 지웠다
    out.push(s);
  }
  return out;
}

const snapshot = (decks: Deck[]) => JSON.stringify(decks.map((d) => [d.id, d.name, d.main, d.extra, d.updatedAt]));

export function useDeckSync(opts: {
  decks: Deck[];
  replaceDecks: (decks: Deck[]) => void;
  serverUrl: string;
  token: string | null;
  userId: number | null;
}): { status: DeckSyncStatus; retry: () => void } {
  const { decks, replaceDecks, serverUrl, token, userId } = opts;
  const [status, setStatus] = useState<DeckSyncStatus>('off');
  const ready = useRef<number | null>(null); // 맞춘 계정
  const pushed = useRef<string>('');
  const timer = useRef(0);
  const [kick, setKick] = useState(0);
  const decksRef = useRef(decks);
  decksRef.current = decks;
  const url = (p: string) => `${serverUrl.replace(/\/$/, '')}${p}`;

  const push = async (list: Deck[], uid: number) => {
    const snap = snapshot(list);
    if (snap === pushed.current) return setStatus('saved');
    setStatus('saving');
    try {
      const r = await fetch(url('/api/decks'), {
        method: 'PUT',
        headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` },
        body: JSON.stringify({ decks: list }),
      });
      if (!r.ok) throw new Error(String(r.status));
      pushed.current = snap;
      saveBase(uid, list);
      setStatus('saved');
    } catch {
      setStatus('error');
    }
  };

  // 로그인했을 때 (또는 다시 시도): 서버 덱을 받아 합친다
  useEffect(() => {
    ready.current = null;
    pushed.current = '';
    if (!token || userId === null) return setStatus('off');
    let dead = false;
    setStatus('loading');
    (async () => {
      try {
        const r = await fetch(url('/api/decks'), { headers: { authorization: `Bearer ${token}` } });
        if (!r.ok) throw new Error(String(r.status));
        const j = (await r.json()) as { decks: Deck[] };
        if (dead) return;
        const merged = mergeDecks(decksRef.current, j.decks ?? [], loadBase(userId));
        pushed.current = snapshot(j.decks ?? []);
        if (snapshot(merged) !== snapshot(decksRef.current)) replaceDecks(merged);
        ready.current = userId;
        await push(merged, userId);
      } catch {
        if (!dead) setStatus('error');
      }
    })();
    return () => {
      dead = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, userId, serverUrl, kick]);

  // 덱을 고치면 1.5초 모았다가 올린다
  useEffect(() => {
    if (ready.current === null || ready.current !== userId || !token) return;
    if (snapshot(decks) === pushed.current) return;
    window.clearTimeout(timer.current);
    setStatus('saving');
    timer.current = window.setTimeout(() => void push(decksRef.current, userId), 1500);
    return () => window.clearTimeout(timer.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [decks, userId, token]);

  return { status, retry: () => setKick((k) => k + 1) };
}
