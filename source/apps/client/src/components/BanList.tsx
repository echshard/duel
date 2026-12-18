import { useState } from 'react';
import type { Card } from '@core-duel/shared';
import { BANLIST, CARDS_BY_ID } from '../data';
import { CardDetail } from './CardDetail';
import { MiniCard } from './CardFrame';
import './decks.css';
import './help.css';

const GROUPS = [
  { n: 0, title: '금지', sub: '덱에 넣을 수 없습니다', cls: 'b0' },
  { n: 1, title: '제한', sub: '1장까지', cls: 'b1' },
  { n: 2, title: '준제한', sub: '2장까지', cls: 'b2' },
] as const;

/** 지금 적용 중인 금지·제한 카드 목록 */
export function BanList({ onBack }: { onBack: () => void }) {
  const entries = Object.entries(BANLIST.limits)
    .map(([id, n]) => ({ card: CARDS_BY_ID.get(Number(id)), n }))
    .filter((x): x is { card: Card; n: number } => !!x.card);
  const [sel, setSel] = useState<Card | null>(entries[0]?.card ?? null);

  return (
    <div className="banlist dk">
      <header className="dl-top">
        <button type="button" className="dl-back" onClick={onBack}>
          ← 홈
        </button>
        <h1>금제</h1>
        <span className="dl-count">
          {BANLIST.name}
          {BANLIST.date ? ` · ${BANLIST.date.replace(/-/g, '.')} 적용` : ''}
        </span>
      </header>
      <div className="bl-body">
        <main className="bl-main">
          <p className="bl-intro">
            너무 강한 카드는 덱에 넣을 수 있는 장수를 줄입니다. 여기 없는 카드는 3장까지 넣을 수 있습니다. 덱 편집과 대전 시작 때 자동으로 검사합니다.
          </p>
          {GROUPS.map((g) => {
            const list = entries.filter((e) => e.n === g.n).sort((a, b) => a.card.theme.localeCompare(b.card.theme, 'ko') || a.card.name.localeCompare(b.card.name, 'ko'));
            return (
              <section key={g.n} className={`bl-group ${g.cls}`}>
                <h2>
                  <span className="bl-badge">{g.n}</span>
                  {g.title}
                  <small>{g.sub}</small>
                  <em>{list.length}장</em>
                </h2>
                {list.length ? (
                  <div className="bl-grid">
                    {list.map(({ card }) => (
                      <button key={card.id} type="button" className={`bl-card${sel?.id === card.id ? ' on' : ''}`} onClick={() => setSel(card)} onMouseEnter={() => setSel(card)}>
                        <span className="bl-mini">
                          <MiniCard card={card} />
                          <span className="bl-n">{g.n}</span>
                        </span>
                        <span className="bl-name">{card.name}</span>
                        <span className="bl-theme">{card.theme}</span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="bl-none">없음</p>
                )}
              </section>
            );
          })}
        </main>
        <aside className="bl-side">
          <CardDetail card={sel} />
        </aside>
      </div>
    </div>
  );
}
