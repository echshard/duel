// 업적과 덱별 필드를 계정(서버)에 저장한다.
//  - 로그인할 때: 서버 것과 이 기기 것을 합친다 (업적은 합집합, 덱 필드는 계정에 있는 쪽 우선)
//  - 그 뒤로는 바뀔 때마다 잠깐 모았다가 올린다
import { useEffect, useRef } from 'react';
import { loadAchievements, mergeAchievements, type Achievements } from '../achievements';
import type { FieldSkin } from '../store';

interface Profile {
  achievements: Partial<Achievements>;
  deckFields: Record<string, FieldSkin>;
}

export function useProfileSync(opts: {
  deckFields: Record<string, FieldSkin> | undefined;
  replaceDeckFields: (f: Record<string, FieldSkin>) => void;
  serverUrl: string;
  token: string | null;
  userId: number | null;
}): void {
  const { deckFields, replaceDeckFields, serverUrl, token, userId } = opts;
  const ready = useRef<number | null>(null);
  const pushed = useRef('');
  const timer = useRef(0);
  const fieldsRef = useRef(deckFields);
  fieldsRef.current = deckFields;
  const url = (p: string) => `${serverUrl.replace(/\/$/, '')}${p}`;
  const snap = () => JSON.stringify([loadAchievements(), fieldsRef.current ?? {}]);

  const push = async () => {
    const s = snap();
    if (s === pushed.current || !token) return;
    try {
      const r = await fetch(url('/api/profile'), {
        method: 'PUT',
        headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` },
        body: JSON.stringify({ achievements: loadAchievements(), deckFields: fieldsRef.current ?? {} }),
      });
      if (r.ok) pushed.current = s;
    } catch {
      /* 다음 변경 때 다시 올린다 */
    }
  };
  const schedule = () => {
    if (ready.current === null || ready.current !== userId) return;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => void push(), 1000);
  };

  // 로그인했을 때: 받아서 합치고 다시 올린다
  useEffect(() => {
    ready.current = null;
    pushed.current = '';
    if (!token || userId === null) return;
    let dead = false;
    (async () => {
      try {
        const r = await fetch(url('/api/profile'), { headers: { authorization: `Bearer ${token}` } });
        if (!r.ok) return;
        const { profile } = (await r.json()) as { profile: Profile };
        if (dead) return;
        mergeAchievements(profile.achievements);
        const merged = { ...(fieldsRef.current ?? {}), ...(profile.deckFields ?? {}) };
        if (JSON.stringify(merged) !== JSON.stringify(fieldsRef.current ?? {})) {
          fieldsRef.current = merged;
          replaceDeckFields(merged);
        }
        ready.current = userId;
        await push();
      } catch {
        /* 서버가 안 되면 이 기기 것만 쓴다 */
      }
    })();
    return () => {
      dead = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, userId, serverUrl]);

  // 덱 필드가 바뀌면 올린다
  useEffect(() => {
    schedule();
    return () => window.clearTimeout(timer.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deckFields, userId, token]);

  // 업적이 바뀌면 올린다
  useEffect(() => {
    const on = () => schedule();
    window.addEventListener('core-duel:achievements-changed', on);
    return () => window.removeEventListener('core-duel:achievements-changed', on);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, token]);
}
