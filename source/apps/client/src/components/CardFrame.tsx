import { type Card, cardKindLabel, frameKind } from '@core-duel/shared';

const THEME_CLASS: Record<string, string> = { BS: 'theme-bs', DH: 'theme-dh', 확격보: 'theme-hgb' };

function Stars({ card }: { card: Card }) {
  if (card.link != null) return <span className="cf-link">LINK-{card.link}</span>;
  const n = card.level ?? card.rank;
  if (n == null) return null;
  const rank = card.rank != null;
  return (
    <span className={rank ? 'cf-stars rank' : 'cf-stars'} aria-label={rank ? `랭크 ${n}` : `레벨 ${n}`}>
      <b>{rank ? '랭크' : '레벨'} {n}</b>
      <span aria-hidden="true">{(rank ? '☆' : '★').repeat(Math.min(n, 12))}</span>
    </span>
  );
}

/** 링크 마커: 1 2 3 / 4 · 6 / 7 8 9 */
export function LinkMarkers({ markers, size = 'md' }: { markers: number[]; size?: 'sm' | 'md' }) {
  const cells = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  return (
    <span className={`link-markers ${size}`} aria-label={`링크 마커 ${markers.join(', ')}`}>
      {cells.map((c) => (
        <i key={c} className={c === 5 ? 'center' : markers.includes(c) ? 'on' : ''} />
      ))}
    </span>
  );
}

/** 상세 패널용 카드 틀. 일러스트는 imagePath가 없으면 테마 단색 플레이스홀더 */
export function CardFrame({ card }: { card: Card }) {
  // 카드 전체를 그린 그림(이름·텍스트·수치 포함)이 있으면 틀을 덧그리지 않고 그대로 보여 준다
  if (card.imagePath) return <img className="card-full" src={card.imagePath} alt={card.name} />;
  const kind = frameKind(card);
  const pend = card.types.includes('pendulum');
  return (
    <div className={`card-frame fk-${kind}${pend ? ' pend' : ''}`}>
      <div className="cf-name">{card.name}</div>
      <div className="cf-meta">
        <span className="cf-theme">{card.theme}</span>
        <Stars card={card} />
      </div>
      <div className={`cf-art ${THEME_CLASS[card.theme] ?? ''}`}>
        {card.imagePath ? <img src={card.imagePath} alt="" /> : <span aria-hidden="true">{card.theme}</span>}
        {pend && (
          <>
            <span className="cf-scale l" title="펜듈럼 스케일">{card.pendulumScale}</span>
            <span className="cf-scale r" title="펜듈럼 스케일">{card.pendulumScale}</span>
          </>
        )}
      </div>
      <div className="cf-kind">[{cardKindLabel(card)}]</div>
      {card.types.includes('monster') && (
        <div className="cf-stats">
          <span>ATK {card.atk ?? '?'}</span>
          {card.linkMarkers ? <LinkMarkers markers={card.linkMarkers} /> : <span>DEF {card.def ?? '?'}</span>}
        </div>
      )}
    </div>
  );
}

/** 덱 트레이용 작은 카드 */
export function MiniCard({ card, flagged }: { card: Card; flagged?: boolean }) {
  const kind = frameKind(card);
  const pend = card.types.includes('pendulum');
  const star = card.link != null ? `L${card.link}` : card.rank != null ? `R${card.rank}` : card.level != null ? `★${card.level}` : '';
  if (card.imagePath)
    return (
      <div className={`mini full${flagged ? ' flagged' : ''}`} style={{ backgroundImage: `url(${card.imagePath})` }} aria-label={card.name}>
        <span className="sr-only">{card.name}</span>
      </div>
    );
  return (
    <div className={`mini fk-${kind}${pend ? ' pend' : ''}${flagged ? ' flagged' : ''}`}>
      <div className={`mini-art ${THEME_CLASS[card.theme] ?? ''}`}>{star && <span className="mini-star">{star}</span>}</div>
      <div className="mini-name">{card.name}</div>
    </div>
  );
}

/** 카드 풀 목록의 종류 색 표시 */
export function KindSwatch({ card }: { card: Card }) {
  const pend = card.types.includes('pendulum');
  return <span className={`swatch fk-${frameKind(card)}${pend ? ' pend' : ''}`} aria-hidden="true" />;
}
