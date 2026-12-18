import { useEffect, useRef, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import './live.css';

/**
 * 테마별 에이스 몬스터의 "라이브 일러스트".
 * 그림은 public/boss/boss.json 과 그 옆 폴더에서 읽으므로, 빌드 없이 파일만 바꿔 끼우면 된다.
 * 한 장짜리 그림도 되고, 몸·머리·머리카락처럼 여러 층으로 나눠 넣으면 층마다 따로 움직인다.
 */
export type LiveMotion = 'none' | 'drift' | 'breathe' | 'sway' | 'float' | 'pulse';
export type LiveLayer = { src: string; kind: 'bg' | 'char' | 'fx'; depth?: number; motion?: LiveMotion };
export type Boss = { id: number; theme: string; color: string; line?: string; layers: LiveLayer[] };

let bosses: Map<number, Boss> | null = null;
let started = false;
const subs = new Set<() => void>();

function load() {
  if (started) return;
  started = true;
  fetch('boss/boss.json', { cache: 'no-cache' })
    .then((r) => (r.ok ? r.json() : null))
    .then((j: { bosses?: Boss[] } | null) => {
      bosses = new Map((j?.bosses ?? []).filter((b) => b && b.id && Array.isArray(b.layers)).map((b) => [b.id, b]));
      subs.forEach((f) => f());
    })
    .catch(() => {
      bosses = new Map();
      subs.forEach((f) => f());
    });
}

/** 듀얼이 시작될 때 불러 두면 등장 연출 때 그림이 늦게 뜨지 않는다 */
export function preloadBossArt() {
  load();
  const go = () => {
    for (const b of bosses?.values() ?? []) for (const l of b.layers) new Image().src = `boss/${l.src}`;
  };
  if (bosses) go();
  else {
    const f = () => {
      subs.delete(f);
      go();
    };
    subs.add(f);
  }
}

export function useBosses(): Map<number, Boss> | null {
  load();
  return useSyncExternalStore(
    (cb) => {
      subs.add(cb);
      return () => void subs.delete(cb);
    },
    () => bosses,
  );
}

export function LiveArt({ boss, interactive = false, camera = false }: { boss: Boss; interactive?: boolean; camera?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!interactive || !el) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', (((e.clientX - r.left) / r.width - 0.5) * 2).toFixed(3));
      el.style.setProperty('--my', (((e.clientY - r.top) / r.height - 0.5) * 2).toFixed(3));
    };
    const leave = () => {
      el.style.setProperty('--mx', '0');
      el.style.setProperty('--my', '0');
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
    };
  }, [interactive]);
  return (
    <div ref={ref} className={`live${interactive ? ' interactive' : ''}${camera ? ' camera' : ''}`} style={{ ['--accent' as string]: boss.color }}>
      {boss.layers.map((l, i) => (
        <div key={i} className={`live-layer k-${l.kind}`} style={{ ['--d' as string]: l.depth ?? 0.5 }}>
          <img className={`m-${l.motion ?? 'none'}`} src={`boss/${l.src}`} alt="" draggable={false} />
        </div>
      ))}
    </div>
  );
}

/** 카드 설명 옆에서 여는 전체 화면 보기 (마우스를 따라 층이 움직인다) */
export function LiveViewer({ boss, name, onClose }: { boss: Boss; name: string; onClose: () => void }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [onClose]);
  return createPortal(
    <div className="live-viewer" role="dialog" aria-label={`${name} 라이브 일러스트`}>
      <LiveArt boss={boss} interactive />
      <div className="lv-caption">
        <small>{boss.theme}</small>
        <b>{name}</b>
        {boss.line && <p>{boss.line}</p>}
      </div>
      <button type="button" className="lv-close" onClick={onClose} autoFocus>
        닫기
      </button>
    </div>,
    document.body,
  );
}
