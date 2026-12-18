import { useSyncExternalStore } from 'react';
import type { DuelController } from '../duel/controller';
import type { ReplayApi } from './player';

/** 리플레이 재생 중 위쪽에 뜨는 조작 막대 */
export function ReplayBar({ ctl, onClose }: { ctl: DuelController & { replay: ReplayApi }; onClose: () => void }) {
  useSyncExternalStore(ctl.subscribe, ctl.get);
  const r = ctl.replay;
  const names = ctl.get().names;
  return (
    <div className="replay-bar" role="toolbar" aria-label="리플레이 조작">
      <span className="rb-tag">리플레이</span>
      <button type="button" className="rb-btn" onClick={r.restart} title="처음부터">
        ⏮
      </button>
      {r.playing ? (
        <button type="button" className="rb-btn main" onClick={r.pause} title="일시정지">
          ❚❚
        </button>
      ) : (
        <button type="button" className="rb-btn main" onClick={r.play} disabled={r.ended} title="재생">
          ▶
        </button>
      )}
      <button type="button" className="rb-btn" onClick={r.step} disabled={r.ended} title="한 수 앞으로">
        ⏭
      </button>
      <span className="rb-prog">
        <span style={{ width: `${r.total ? (r.at / r.total) * 100 : 0}%` }} />
      </span>
      <span className="rb-num">
        {r.ended ? '끝' : `${r.at} / ${r.total}`}
      </span>
      <select value={r.speed} onChange={(e) => r.setSpeed(Number(e.target.value))} aria-label="속도">
        {[0.5, 1, 2, 4].map((x) => (
          <option key={x} value={x}>
            {x}배
          </option>
        ))}
      </select>
      <button type="button" className="rb-btn rb-wide" onClick={() => r.setViewSeat((1 - r.viewSeat) as 0 | 1)} title="시점 바꾸기">
        {names[r.viewSeat]} 시점
      </button>
      <button type="button" className="rb-btn rb-wide" onClick={onClose}>
        닫기
      </button>
    </div>
  );
}
