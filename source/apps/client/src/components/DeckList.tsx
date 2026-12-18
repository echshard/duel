import { useEffect, useMemo, useState } from 'react';
import { type Card, type Deck, DeckCodeError, decodeDeckCode, encodeDeckCode, sortIds, validateDeck } from '@core-duel/shared';
import { BANLIST, CARDS_BY_ID, KNOWN_IDS } from '../data';
import type { AppActions, AppState } from '../store';
import { MiniCard } from './CardFrame';
import { Modal } from './Modal';
import './decks.css';

interface Props {
  state: AppState;
  actions: AppActions;
  toast: (msg: string) => void;
  onBack: () => void;
  onEdit: (deckId: string) => void;
}

type Dialog = null | 'export' | 'import' | 'delete' | 'rename' | 'new';

/** 덱의 얼굴: 그림이 있는 카드 → 엑스트라 덱 → 메인 덱 순서로 첫 카드 */
export function coverOf(d: Deck): Card | null {
  const ids = [...d.extra, ...d.main];
  for (const id of ids) {
    const c = CARDS_BY_ID.get(id);
    if (c?.imagePath) return c;
  }
  return CARDS_BY_ID.get(ids[0]) ?? null;
}

export function DeckList({ state, actions, toast, onBack, onEdit }: Props) {
  const [selId, setSelId] = useState<string | null>(state.selectedDeckId ?? state.decks[0]?.id ?? null);
  const deck = state.decks.find((d) => d.id === selId) ?? state.decks[0];
  const [dialog, setDialog] = useState<Dialog>(null);
  const [text, setText] = useState('');
  const [err, setErr] = useState('');

  const checks = useMemo(() => new Map(state.decks.map((d) => [d.id, validateDeck(d, CARDS_BY_ID, BANLIST)])), [state.decks]);
  const check = deck ? checks.get(deck.id) : undefined;
  const isDuelDeck = !!deck && state.selectedDeckId === deck.id;

  const open = (d: Dialog, preset = '') => {
    setText(preset);
    setErr('');
    setDialog(d);
  };

  return (
    <div className="decks dk">
      <header className="dl-top">
        <button type="button" className="dl-back" onClick={onBack}>
          ← 홈
        </button>
        <h1>덱</h1>
        <span className="dl-count">{state.decks.length}개</span>
        <div className="dl-top-actions">
          <button type="button" className="dk-btn" onClick={() => open('import')}>
            덱 코드 불러오기
          </button>
          <button type="button" className="dk-btn primary" onClick={() => open('new', '새 덱')}>
            새 덱 만들기
          </button>
        </div>
      </header>

      <div className="dl-body">
        <main className="dl-grid" aria-label="덱 목록">
          {state.decks.map((d) => {
            const cover = coverOf(d);
            const ok = checks.get(d.id)?.ok;
            return (
              <button
                key={d.id}
                type="button"
                className={`dl-case${d.id === deck?.id ? ' sel' : ''}`}
                aria-pressed={d.id === deck?.id}
                onClick={() => setSelId(d.id)}
                onDoubleClick={() => onEdit(d.id)}
              >
                <span className="dl-cover">{cover ? <MiniCard card={cover} /> : <span className="dl-cover-empty">빈 덱</span>}</span>
                <span className="dl-name">{d.name}</span>
                <span className="dl-meta">
                  메인 {d.main.length} · 엑스트라 {d.extra.length}
                </span>
                {d.id === state.selectedDeckId && <span className="dl-badge">대전 덱</span>}
                {!ok && (
                  <span className="dl-warn" title="규칙에 맞지 않는 덱">
                    !
                  </span>
                )}
              </button>
            );
          })}
          <button type="button" className="dl-case dl-new" onClick={() => open('new', '새 덱')}>
            <span className="dl-plus" aria-hidden="true">
              +
            </span>
            <span className="dl-name">새 덱</span>
          </button>
        </main>

        {deck && check && (
          <aside className="dl-side" aria-label={`${deck.name} 정보`}>
            <div className="dl-side-head">
              <span className="dl-side-cover">{coverOf(deck) ? <MiniCard card={coverOf(deck)!} /> : <span className="dl-cover-empty">빈 덱</span>}</span>
              <div className="dl-side-title">
                <h2>{deck.name}</h2>
                <p>
                  메인 <b>{deck.main.length}</b> · 엑스트라 <b>{deck.extra.length}</b>
                </p>
                <p className={check.ok ? 'dl-ok' : 'dl-bad'}>{check.ok ? '대전에 쓸 수 있는 덱' : `고칠 곳 ${check.issues.length}개`}</p>
              </div>
            </div>

            <button type="button" className="dk-btn gold big" onClick={() => onEdit(deck.id)}>
              덱 편집
            </button>
            <button type="button" className={`dk-btn big${isDuelDeck ? ' on' : ''}`} disabled={isDuelDeck} onClick={() => actions.selectDeck(deck.id)}>
              {isDuelDeck ? '✓ 대전에 쓰는 덱' : '이 덱으로 대전'}
            </button>
            <div className="dl-side-row">
              <button type="button" className="dk-btn" onClick={() => open('rename', deck.name)}>
                이름 변경
              </button>
              <button
                type="button"
                className="dk-btn"
                onClick={() => {
                  const id = actions.duplicateDeck(deck.id);
                  if (id) setSelId(id);
                  toast('덱을 복제했습니다.');
                }}
              >
                복제
              </button>
              <button type="button" className="dk-btn" onClick={() => open('export')}>
                덱 코드
              </button>
              <button type="button" className="dk-btn danger" onClick={() => open('delete')}>
                삭제
              </button>
            </div>

            {!check.ok && (
              <ul className="dl-issues">
                {check.issues.map((i, k) => (
                  <li key={k}>{i.message}</li>
                ))}
              </ul>
            )}

            <HandSim deck={deck} />

            <section className="dl-peek" aria-label="덱 내용">
              {(['main', 'extra'] as const).map((z) => (
                <div key={z}>
                  <h3>
                    {z === 'main' ? '메인 덱' : '엑스트라 덱'} <small>{deck[z].length}</small>
                  </h3>
                  {deck[z].length ? (
                    <ol className="dl-peek-grid">
                      {sortIds(deck[z], CARDS_BY_ID, 'kind').map((id, i) => {
                        const c = CARDS_BY_ID.get(id);
                        return <li key={i}>{c ? <MiniCard card={c} /> : null}</li>;
                      })}
                    </ol>
                  ) : (
                    <p className="dl-none">비어 있습니다.</p>
                  )}
                </div>
              ))}
            </section>
          </aside>
        )}
      </div>

      {dialog === 'new' && (
        <Modal title="새 덱 만들기" onClose={() => setDialog(null)}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const n = text.trim();
              if (!n) return;
              const id = actions.createDeck(n.slice(0, 30));
              setDialog(null);
              onEdit(id);
            }}
          >
            <input className="text" value={text} maxLength={30} onChange={(e) => setText(e.target.value)} autoFocus aria-label="덱 이름" onFocus={(e) => e.currentTarget.select()} />
            <div className="modal-actions">
              <button type="button" className="btn" onClick={() => setDialog(null)}>
                취소
              </button>
              <button type="submit" className="btn primary" disabled={!text.trim()}>
                만들고 편집하기
              </button>
            </div>
          </form>
        </Modal>
      )}

      {dialog === 'rename' && deck && (
        <Modal title="덱 이름 변경" onClose={() => setDialog(null)}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const n = text.trim();
              if (!n) return;
              actions.updateDeck(deck.id, { name: n.slice(0, 30) });
              setDialog(null);
            }}
          >
            <input className="text" value={text} maxLength={30} onChange={(e) => setText(e.target.value)} autoFocus aria-label="덱 이름" />
            <div className="modal-actions">
              <button type="button" className="btn" onClick={() => setDialog(null)}>
                취소
              </button>
              <button type="submit" className="btn primary" disabled={!text.trim()}>
                저장
              </button>
            </div>
          </form>
        </Modal>
      )}

      {dialog === 'export' && deck && (
        <Modal title="덱 코드" onClose={() => setDialog(null)}>
          <p className="muted">이 문자열을 친구에게 보내면 같은 덱을 불러올 수 있습니다.</p>
          <textarea className="code" readOnly value={encodeDeckCode(deck)} rows={4} onFocus={(e) => e.currentTarget.select()} />
          <div className="modal-actions">
            <button type="button" className="btn" onClick={() => setDialog(null)}>
              닫기
            </button>
            <button
              type="button"
              className="btn primary"
              onClick={() =>
                navigator.clipboard
                  .writeText(encodeDeckCode(deck))
                  .then(() => toast('덱 코드를 복사했습니다.'))
                  .catch(() => toast('복사하지 못했습니다. 글자를 직접 선택해 복사하세요.'))
              }
            >
              복사
            </button>
          </div>
        </Modal>
      )}

      {dialog === 'import' && (
        <Modal title="덱 코드 불러오기" onClose={() => setDialog(null)}>
          <p className="muted">CD1.로 시작하는 덱 코드를 붙여 넣으세요. 새 덱으로 저장됩니다.</p>
          <textarea className="code" rows={4} value={text} onChange={(e) => setText(e.target.value)} autoFocus />
          {err && <p className="error">{err}</p>}
          <div className="modal-actions">
            <button type="button" className="btn" onClick={() => setDialog(null)}>
              취소
            </button>
            <button
              type="button"
              className="btn primary"
              disabled={!text.trim()}
              onClick={() => {
                try {
                  const d = decodeDeckCode(text, KNOWN_IDS);
                  const id = actions.createDeck('불러온 덱', { main: d.main, extra: d.extra });
                  setSelId(id);
                  setDialog(null);
                  toast(d.skipped.length ? `불러왔습니다. 없는 카드 ${d.skipped.length}종은 건너뛰었습니다.` : '덱을 불러왔습니다.');
                } catch (e) {
                  setErr(e instanceof DeckCodeError ? e.message : '덱 코드를 읽지 못했습니다.');
                }
              }}
            >
              불러오기
            </button>
          </div>
        </Modal>
      )}

      {dialog === 'delete' && deck && (
        <Modal title="덱 삭제" onClose={() => setDialog(null)}>
          <p>「{deck.name}」을(를) 삭제합니다. 되돌릴 수 없습니다.</p>
          <div className="modal-actions">
            <button type="button" className="btn" onClick={() => setDialog(null)}>
              취소
            </button>
            <button
              type="button"
              className="btn danger-solid"
              onClick={() => {
                actions.deleteDeck(deck.id);
                setSelId(state.decks.find((d) => d.id !== deck.id)?.id ?? null);
                setDialog(null);
              }}
            >
              삭제
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}

/** n장 중 k장이 "시동 카드"일 때, h장 뽑아 1장 이상 들어올 확률 */
function atLeastOne(n: number, k: number, h: number): number {
  if (k <= 0) return 0;
  if (n - k < h) return 1;
  let p = 1;
  for (let i = 0; i < h; i++) p *= (n - k - i) / (n - i);
  return 1 - p;
}

/** 첫 패 뽑아 보기 + 시동 카드 확률 */
function HandSim({ deck }: { deck: Deck }) {
  const [hand, setHand] = useState<number[]>([]);
  const [size, setSize] = useState(5);
  const [marked, setMarked] = useState<Set<number>>(() => new Set());
  useEffect(() => {
    setHand([]);
    try {
      const raw = localStorage.getItem(`core-duel.starters.${deck.id}`);
      setMarked(new Set(raw ? (JSON.parse(raw) as number[]) : []));
    } catch {
      setMarked(new Set());
    }
  }, [deck.id]);
  const save = (m: Set<number>) => {
    setMarked(m);
    try {
      localStorage.setItem(`core-duel.starters.${deck.id}`, JSON.stringify([...m]));
    } catch {
      /* 저장 공간이 없으면 이번만 */
    }
  };
  const draw = (n: number) => {
    const a = [...deck.main];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    setSize(n);
    setHand(a.slice(0, n));
  };
  const unique = [...new Set(sortIds(deck.main, CARDS_BY_ID, 'kind'))];
  const k = deck.main.filter((id) => marked.has(id)).length;
  const N = deck.main.length;
  const pct = (h: number) => `${(atLeastOne(N, k, h) * 100).toFixed(1)}%`;
  const hit = hand.filter((id) => marked.has(id)).length;

  return (
    <section className="hs" aria-label="첫 패 시뮬레이터">
      <h3>첫 패 뽑아 보기</h3>
      <div className="hs-btns">
        <button type="button" className="dk-btn" disabled={N < 5} onClick={() => draw(5)}>
          선공 5장
        </button>
        <button type="button" className="dk-btn" disabled={N < 6} onClick={() => draw(6)}>
          후공 6장
        </button>
        {hand.length > 0 && (
          <button type="button" className="dk-btn primary" onClick={() => draw(size)}>
            다시 뽑기
          </button>
        )}
      </div>
      {hand.length > 0 && (
        <>
          <ol className="hs-hand">
            {hand.map((id, i) => {
              const c = CARDS_BY_ID.get(id);
              return (
                <li key={i} className={marked.has(id) ? 'hit' : ''} title={c?.name}>
                  {c && <MiniCard card={c} />}
                </li>
              );
            })}
          </ol>
          {k > 0 && <p className={`hs-res ${hit ? 'ok' : 'no'}`}>{hit ? `시동 카드 ${hit}장 들어옴` : '시동 카드 없음'}</p>}
        </>
      )}
      <h3 className="hs-sub">
        시동 카드 <small>눌러서 표시</small>
      </h3>
      <div className="hs-pick">
        {unique.map((id) => {
          const c = CARDS_BY_ID.get(id);
          if (!c) return null;
          const on = marked.has(id);
          const n = deck.main.filter((x) => x === id).length;
          return (
            <button
              key={id}
              type="button"
              className={`hs-chip${on ? ' on' : ''}`}
              aria-pressed={on}
              onClick={() => {
                const m = new Set(marked);
                if (on) m.delete(id);
                else m.add(id);
                save(m);
              }}
            >
              {c.name}
              <b>×{n}</b>
            </button>
          );
        })}
      </div>
      <p className="hs-odds">
        {k === 0 ? (
          '시동 카드를 고르면 첫 패에 1장 이상 들어올 확률을 계산합니다.'
        ) : (
          <>
            시동 카드 {k}장 / 메인 {N}장 → 1장 이상 들어올 확률 <b>선공 {pct(5)}</b> · <b>후공 {pct(6)}</b>
          </>
        )}
      </p>
    </section>
  );
}
