import { useEffect, useState } from 'react';
import type { Seat } from '@core-duel/engine';
import { useOnline } from '../online/OnlineContext';
import { deleteReplay, listReplays, type ReplayRecord } from '../replay/store';
import './decks.css';
import './help.css';

type OnlineMatch = { id: number; ranked: boolean; opponent: string; result: 'win' | 'lose' | 'draw'; reason: string; created: number };

const when = (t: number) => {
  const d = new Date(t);
  return `${d.getMonth() + 1}.${d.getDate()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
};
const LEVEL: Record<string, string> = { easy: '쉬움', normal: '보통', hard: '어려움', expert: '최상', master: '극상', transcend: '초월' };

/** 기록: 온라인 전적(로그인했을 때)과 이 기기의 리플레이 */
export function Records({ onBack, onWatch }: { onBack: () => void; onWatch: (r: ReplayRecord) => void }) {
  const online = useOnline();
  const [local, setLocal] = useState<ReplayRecord[]>(() => listReplays());
  const [matches, setMatches] = useState<OnlineMatch[] | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState<number | null>(null);
  const base = online.serverUrl.replace(/\/$/, '');

  useEffect(() => {
    if (!online.user || !online.token || !base) return;
    fetch(`${base}/api/matches`, { headers: { authorization: `Bearer ${online.token}` } })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((j: { matches: OnlineMatch[] }) => setMatches(j.matches))
      .catch(() => setErr('서버에서 전적을 받아 오지 못했습니다.'));
  }, [online.user, online.token, base]);

  const watchOnline = async (m: OnlineMatch) => {
    setLoading(m.id);
    try {
      const r = await fetch(`${base}/api/matches/${m.id}/replay`, { headers: { authorization: `Bearer ${online.token}` } });
      if (!r.ok) throw new Error();
      const j = (await r.json()) as {
        replay: { seed: string[]; firstSeat: Seat; decks: ReplayRecord['decks']; responses: ReplayRecord['entries'] };
        names: [string, string];
        viewSeat: Seat;
        winner: Seat | null;
      };
      onWatch({
        id: `o${m.id}`,
        created: m.created,
        mode: 'online',
        names: j.names,
        decks: j.replay.decks,
        firstSeat: j.replay.firstSeat,
        seed: j.replay.seed,
        entries: j.replay.responses,
        viewSeat: j.viewSeat,
        winner: j.winner,
        resultText: '',
        turns: 0,
      });
    } catch {
      setErr('이 대전의 리플레이를 받아 오지 못했습니다.');
    } finally {
      setLoading(null);
    }
  };

  const u = online.user;
  return (
    <div className="records dk">
      <header className="dl-top">
        <button type="button" className="dl-back" onClick={onBack}>
          ← 홈
        </button>
        <h1>기록</h1>
        <span className="dl-count">전적과 리플레이</span>
      </header>
      <main className="rc-body">
        <section className="bl-group rc-online">
          <h2>온라인 전적</h2>
          {!u ? (
            <p className="bl-none">로그인한 사람만 온라인 전적이 쌓입니다. 홈 오른쪽 위의 이름을 눌러 로그인하세요.</p>
          ) : (
            <>
              <div className="rc-stats">
                <div>
                  <small>레이팅</small>
                  <b>{u.rating}</b>
                </div>
                <div>
                  <small>승</small>
                  <b className="win">{u.wins}</b>
                </div>
                <div>
                  <small>패</small>
                  <b className="lose">{u.losses}</b>
                </div>
                <div>
                  <small>승률</small>
                  <b>{u.wins + u.losses ? `${Math.round((u.wins / (u.wins + u.losses)) * 100)}%` : '-'}</b>
                </div>
              </div>
              {err && <p className="error">{err}</p>}
              {matches === null && !err && <p className="bl-none">불러오는 중…</p>}
              {matches && matches.length === 0 && <p className="bl-none">아직 온라인 대전 기록이 없습니다.</p>}
              {matches && matches.length > 0 && (
                <ul className="rc-list">
                  {matches.map((m) => (
                    <li key={m.id}>
                      <span className={`rc-res ${m.result}`}>{m.result === 'win' ? '승' : m.result === 'lose' ? '패' : '무'}</span>
                      <span className="rc-main">
                        <b>vs {m.opponent}</b>
                        <small>
                          {m.ranked ? '랭크' : '친선'} · {when(m.created)}
                        </small>
                      </span>
                      <button type="button" className="dk-btn" disabled={loading === m.id} onClick={() => watchOnline(m)}>
                        {loading === m.id ? '불러오는 중' : '리플레이'}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </>
          )}
        </section>

        <section className="bl-group">
          <h2>
            이 기기의 리플레이 <small>CPU · 한 화면 대전, 최근 20판</small>
          </h2>
          {local.length === 0 ? (
            <p className="bl-none">아직 저장된 리플레이가 없습니다. CPU 대전이나 한 화면 대전을 끝까지 하면 자동으로 저장됩니다.</p>
          ) : (
            <ul className="rc-list">
              {local.map((r) => {
                const me = r.viewSeat;
                const res = r.winner === null ? 'draw' : r.winner === me ? 'win' : 'lose';
                return (
                  <li key={r.id}>
                    <span className={`rc-res ${res}`}>{res === 'win' ? '승' : res === 'lose' ? '패' : '무'}</span>
                    <span className="rc-main">
                      <b>
                        {r.names[me]} vs {r.names[1 - me]}
                      </b>
                      <small>
                        {r.mode === 'cpu' ? `CPU 대전${r.cpuLevel ? ` · ${LEVEL[r.cpuLevel] ?? ''}` : ''}` : '한 화면 대전'} · {r.turns}턴 · {when(r.created)}
                      </small>
                    </span>
                    <button type="button" className="dk-btn primary" onClick={() => onWatch(r)}>
                      보기
                    </button>
                    <button
                      type="button"
                      className="dk-btn danger"
                      onClick={() => {
                        deleteReplay(r.id);
                        setLocal(listReplays());
                      }}
                    >
                      삭제
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
}
