import { useEffect, useState } from 'react';

// 이 탭을 구분하는 무작위 id (개인 정보 없음)
const ID = (() => {
  try {
    const k = 'core-duel-presence';
    const v = sessionStorage.getItem(k);
    if (v) return v;
    const n = Array.from(crypto.getRandomValues(new Uint8Array(10)), (b) => (b % 36).toString(36)).join('');
    sessionStorage.setItem(k, n);
    return n;
  } catch {
    return Math.random().toString(36).slice(2, 14).padEnd(10, '0');
  }
})();

/** 서버에 30초마다 '접속 중'을 알리고, 지금 접속한 사람 수를 돌려준다. 서버가 없거나 응답이 없으면 null. */
export function usePresence(serverUrl: string): number | null {
  const [count, setCount] = useState<number | null>(null);
  useEffect(() => {
    if (!serverUrl) return;
    const base = serverUrl.replace(/\/$/, '');
    let alive = true;
    const ping = () =>
      fetch(`${base}/api/presence`, { method: 'POST', body: JSON.stringify({ id: ID }) })
        .then((r) => r.json())
        .then((j: { online?: number }) => alive && typeof j.online === 'number' && setCount(j.online))
        .catch(() => alive && setCount(null));
    ping();
    const t = window.setInterval(ping, 30_000);
    const leave = () => navigator.sendBeacon?.(`${base}/api/presence`, JSON.stringify({ id: ID, leave: true }));
    window.addEventListener('pagehide', leave);
    return () => {
      alive = false;
      window.clearInterval(t);
      window.removeEventListener('pagehide', leave);
    };
  }, [serverUrl]);
  return count;
}
