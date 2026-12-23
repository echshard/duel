import { Fragment, useMemo, useState } from 'react';
import type { Card } from '@core-duel/shared';
import { CARDS } from '../data';
import { CardDetail } from '../components/CardDetail';
import { MiniCard } from '../components/CardFrame';
import { GUIDE, trapsFor, type Fetch } from './cardGuide';
import { effectInfo, fillByKind, howTo, usageOf } from './effectInfo';
import '../components/decks.css';
import './guide.css';

const THEMES = ['전체', 'BS', 'DH', '확격보', '공용'] as const;
const THEME_ORDER = ['BS', 'DH', '확격보', '공용'];
const THEME_NOTE: Record<string, string> = {
  전체: '모든 카드를 테마별로 한 번에 봐요',
  BS: '코어 A·D·H를 모아 ADH를 만들고, ADH로 스카이블루 • BC를 의식 소환하는 덱',
  DH: '몬스터를 빠르게 늘린 뒤 마인화로 버그의 마인과 가위의 마인을 만드는 덱',
  확격보: '싱크로 A, 엑시즈 B, 링크 차몽을 모두 만들어 링크 5 BA를 내는 덱',
  공용: '어느 덱에나 넣을 수 있는 패 트랩 4장',
};

const HOW_CLASS: Record<string, string> = {
  '패에 넣기': 'h-hand',
  '특수 소환': 'h-sp',
  '묘지로 보내기': 'h-gy',
  '필드에 세트': 'h-set',
  장착: 'h-eq',
  '융합 소환': 'h-sp',
  '의식 소환': 'h-sp',
  '엑시즈 소환': 'h-sp',
  '펜듈럼 존에 두기': 'h-set',
};

/** 이 카드를 가져올 수 있는 다른 카드 (서치·특수 소환·세트 등) */
function fetchersOf(card: Card): { from: Card; f: Fetch }[] {
  const out: { from: Card; f: Fetch }[] = [];
  for (const c of CARDS) {
    if (c.id === card.id) continue;
    for (const f of GUIDE[c.name]?.fetch ?? []) if (f.pick(card)) out.push({ from: c, f });
  }
  return out;
}

function Chip({ card, onPick }: { card: Card; onPick: (c: Card) => void }) {
  return (
    <button type="button" className="cg-chip" onClick={() => onPick(card)} title={`${card.name} 보기`}>
      <span className="cg-chip-mini">
        <MiniCard card={card} />
      </span>
      <span>{card.name}</span>
    </button>
  );
}

/** 카드 가이드: 카드마다 쉬운 효과 설명과, 무엇을 가져올 수 있는지 */
export function CardGuide({ onBack, onLesson }: { onBack: () => void; onLesson?: (id: string) => void }) {
  const [theme, setTheme] = useState<(typeof THEMES)[number]>('전체');
  const [q, setQ] = useState('');
  const [sel, setSel] = useState<Card>(() => CARDS.find((c) => c.theme === 'BS')!);
  const [showText, setShowText] = useState(false);

  const list = useMemo(() => {
    const k = q.trim();
    const all = [...CARDS].sort((a, b) => THEME_ORDER.indexOf(a.theme) - THEME_ORDER.indexOf(b.theme));
    return k ? all.filter((c) => c.name.includes(k) || (GUIDE[c.name]?.role ?? '').includes(k)) : theme === '전체' ? all : all.filter((c) => c.theme === theme);
  }, [q, theme]);

  const pick = (c: Card) => {
    setSel(c);
    setShowText(false);
    document.querySelector('.cg-detail')?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const g = GUIDE[sel.name];
  const fetchers = useMemo(() => fetchersOf(sel), [sel]);
  const infos = useMemo(() => effectInfo(sel), [sel]);
  const usage = useMemo(() => usageOf(sel), [sel]);

  return (
    <div className="cguide dk">
      <header className="dl-top">
        <button type="button" className="dl-back" onClick={onBack}>
          ← 홈
        </button>
        <h1>카드 가이드</h1>
        <span className="dl-count">카드마다 무슨 효과인지, 무엇을 가져올 수 있는지</span>
      </header>
      <div className="cg-body">
        <nav className="cg-side" aria-label="카드 목록">
          <input className="cg-search" type="search" placeholder="카드 이름이나 역할 검색 (예: 서치, 패 트랩)" value={q} onChange={(e) => setQ(e.target.value)} />
          {!q && (
            <div className="cg-tabs" role="tablist">
              {THEMES.map((t) => (
                <button key={t} type="button" role="tab" aria-selected={theme === t} className={theme === t ? 'on' : ''} onClick={() => setTheme(t)}>
                  {t}
                </button>
              ))}
            </div>
          )}
          {!q && <p className="cg-theme-note">{THEME_NOTE[theme]}</p>}
          <div className="cg-list">
            {list.map((c, i) => (
              <Fragment key={c.id}>
                {(theme === '전체' || q) && (i === 0 || list[i - 1].theme !== c.theme) && <h4 className="cg-group">{c.theme}</h4>}
              <button type="button" className={`cg-item${c.id === sel.id ? ' on' : ''}`} onClick={() => pick(c)}>
                <span className="cg-item-mini">
                  <MiniCard card={c} />
                </span>
                <span className="cg-item-txt">
                  <b>{c.name}</b>
                  <small>{GUIDE[c.name]?.role ?? c.theme}</small>
                </span>
              </button>
              </Fragment>
            ))}
            {!list.length && <p className="cg-none">찾는 카드가 없어요.</p>}
          </div>
        </nav>

        <main className="cg-detail">
          <div className="cg-head">
            <span className="cg-head-mini">
              <MiniCard card={sel} />
            </span>
            <div>
              <div className="cg-tags">
                <span className="cg-theme">{sel.theme}</span>
                {g?.role && <span className="cg-role">{g.role}</span>}
              </div>
              <h2>{sel.name}</h2>
              {g?.line && <p className="cg-line">{g.line}</p>}
            </div>
          </div>

          {g && (
            <section className="cg-sec">
              <h3>효과를 쉽게</h3>
              <ol className="cg-easy">
                {g.easy.map(([n, t], i) => {
                  const raw = infos.get(n);
                  const info = raw ? fillByKind(sel, n, raw) : null;
                  const fw = g.fetch?.find((f) => f.eff === n || f.eff.startsWith(n + ' '))?.what;
                  return (
                    <li key={i}>
                      <span className="cg-n">{n}</span>
                      <div>
                        <p className="cg-easy-t">{t}</p>
                        {info && (
                          <div className="cg-meta">
                            {info.when && (
                              <span>
                                <em>언제</em>
                                {info.when}
                              </span>
                            )}
                            {info.passive && !info.when && (
                              <span>
                                <em>방식</em>계속 적용
                              </span>
                            )}
                            {info.cost && (
                              <span>
                                <em>대가</em>
                                {info.cost}
                              </span>
                            )}
                            {info.limit && (
                              <span>
                                <em>횟수</em>
                                {info.limit}
                              </span>
                            )}
                          </div>
                        )}
                        {info && <p className="cg-how-to">{howTo(sel, n, info, fw)}</p>}
                      </div>
                    </li>
                  );
                })}
              </ol>
            </section>
          )}

          <section className="cg-sec">
            <h3>이 카드로 가져올 수 있는 카드</h3>
            {g?.fetch?.length ? (
              g.fetch.map((f, i) => {
                const targets = CARDS.filter(f.pick);
                const traps = trapsFor(f);
                return (
                  <div key={i} className="cg-fetch">
                    <div className="cg-fetch-top">
                      <span className="cg-n">{f.eff}</span>
                      <span className="cg-from">{f.from}</span>
                      <span className="cg-arrow">→</span>
                      <span className={`cg-how ${HOW_CLASS[f.how] ?? ''}`}>{f.how}</span>
                      <span className="cg-what">{f.what}</span>
                      {f.cost && <span className="cg-cost">대가로</span>}
                    </div>
                    <div className="cg-chips">
                      {targets.map((c) => (
                        <Chip key={c.id} card={c} onPick={pick} />
                      ))}
                      {!targets.length && <span className="cg-none">해당하는 카드가 아직 없어요.</span>}
                    </div>
                    {(f.note || traps.length > 0) && (
                      <p className="cg-fetch-note">
                        {f.note}
                        {f.note && traps.length > 0 && ' '}
                        {traps.length > 0 && (
                          <>
                            상대의 <b>{traps.join(', ')}</b>에 막힐 수 있어요.
                          </>
                        )}
                      </p>
                    )}
                  </div>
                );
              })
            ) : (
              <p className="cg-none">이 카드는 다른 카드를 가져오는 효과가 없어요.</p>
            )}
          </section>

          <section className="cg-sec">
            <h3>이 카드를 가져올 수 있는 카드</h3>
            {fetchers.length ? (
              <ul className="cg-by">
                {fetchers.map(({ from, f }, i) => (
                  <li key={i}>
                    <Chip card={from} onPick={pick} />
                    <span className="cg-by-how">
                      {f.eff} · {f.from}에서 <span className={`cg-how ${HOW_CLASS[f.how] ?? ''}`}>{f.how}</span>
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="cg-none">이 카드를 직접 가져오는 카드는 없어요. 드로우나 소환 조건으로 꺼내요.</p>
            )}
          </section>

          {usage.length > 0 && (
            <section className="cg-sec">
              <h3>실제로 이렇게 써요 (튜토리얼 전개에서)</h3>
              {Object.entries(
                usage.reduce<Record<string, typeof usage>>((acc, u) => {
                  (acc[u.lessonId] ??= []).push(u);
                  return acc;
                }, {}),
              ).map(([id, steps]) => (
                <div key={id} className="cg-use">
                  <div className="cg-use-top">
                    <b>{steps[0].lessonTitle}</b>
                    {onLesson && (
                      <button type="button" className="cg-toggle" onClick={() => onLesson(id)}>
                        이 레슨 해 보기
                      </button>
                    )}
                  </div>
                  <ol className="cg-use-list">
                    {steps.map((u, i) => (
                      <li key={i}>
                        <span className="cg-step">
                          {u.step}/{u.total}단계
                        </span>
                        <span className={u.kind === 'pick' ? 'cg-pick' : ''}>{u.say.replace(/\*\*/g, '')}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </section>
          )}

          {g?.tips?.length ? (
            <section className="cg-sec">
              <h3>알아 두면 좋아요</h3>
              <ul className="cg-tips">
                {g.tips.map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>
            </section>
          ) : null}

          <section className="cg-sec">
            <button type="button" className="cg-toggle" onClick={() => setShowText((v) => !v)} aria-expanded={showText}>
              {showText ? '카드 원문 접기' : '카드 원문 보기'}
            </button>
            {showText && (
              <div className="cg-text">
                <CardDetail card={sel} />
              </div>
            )}
          </section>
        </main>
      </div>
    </div>
  );
}
