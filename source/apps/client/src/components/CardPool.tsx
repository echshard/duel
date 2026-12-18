import { useMemo, useState } from 'react';
import { type Card, type CardFilter, type KindFilterKey, KIND_FILTERS, cardKindLabel, filterCards, starValue } from '@core-duel/shared';
import { CARDS, THEMES } from '../data';
import { KindSwatch } from './CardFrame';
import { DRAG_TYPE, type DragPayload } from './dnd';

interface Props {
  copiesOf: (id: number) => number;
  limitOf: (id: number) => number;
  selectedId: number | null;
  onSelect: (card: Card) => void;
  onAdd: (card: Card) => void;
  /** 덱에서 끌어다 놓으면 제거 */
  onDropFromDeck: (p: DragPayload) => void;
}

const num = (s: string): number | null => (s.trim() === '' || Number.isNaN(Number(s)) ? null : Number(s));

function RangeInput({ label, min, max, onMin, onMax, step }: { label: string; min: string; max: string; onMin: (v: string) => void; onMax: (v: string) => void; step?: number }) {
  return (
    <label className="range">
      <span>{label}</span>
      <input type="number" inputMode="numeric" step={step} placeholder="최소" value={min} onChange={(e) => onMin(e.target.value)} aria-label={`${label} 최소`} />
      <span aria-hidden="true">~</span>
      <input type="number" inputMode="numeric" step={step} placeholder="최대" value={max} onChange={(e) => onMax(e.target.value)} aria-label={`${label} 최대`} />
    </label>
  );
}

export function CardPool({ copiesOf, limitOf, selectedId, onSelect, onAdd, onDropFromDeck }: Props) {
  const [name, setName] = useState('');
  const [text, setText] = useState('');
  const [kinds, setKinds] = useState<KindFilterKey[]>([]);
  const [themes, setThemes] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const [r, setR] = useState({ starMin: '', starMax: '', atkMin: '', atkMax: '', defMin: '', defMax: '' });
  const [dropping, setDropping] = useState(false);

  const filter: CardFilter = {
    name,
    text,
    kinds,
    themes,
    starMin: num(r.starMin),
    starMax: num(r.starMax),
    atkMin: num(r.atkMin),
    atkMax: num(r.atkMax),
    defMin: num(r.defMin),
    defMax: num(r.defMax),
  };
  const list = useMemo(() => filterCards(CARDS, filter), [name, text, kinds, themes, r]); // eslint-disable-line react-hooks/exhaustive-deps
  const toggle = <T,>(arr: T[], v: T) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);
  const activeCount = kinds.length + themes.length + Object.values(r).filter(Boolean).length + (text ? 1 : 0);
  const reset = () => {
    setName('');
    setText('');
    setKinds([]);
    setThemes([]);
    setR({ starMin: '', starMax: '', atkMin: '', atkMax: '', defMin: '', defMax: '' });
  };

  return (
    <aside
      className={`pool${dropping ? ' dropping' : ''}`}
      onDragOver={(e) => {
        if (e.dataTransfer.types.includes(DRAG_TYPE)) {
          e.preventDefault();
          setDropping(true);
        }
      }}
      onDragLeave={() => setDropping(false)}
      onDrop={(e) => {
        setDropping(false);
        const raw = e.dataTransfer.getData(DRAG_TYPE);
        if (!raw) return;
        const p = JSON.parse(raw) as DragPayload;
        if (p.from !== 'pool') onDropFromDeck(p);
      }}
    >
      <div className="pool-head">
        <h2>카드 풀</h2>
        <span className="muted">{list.length} / {CARDS.length}장</span>
      </div>
      <input className="search" type="search" placeholder="카드 이름 검색" value={name} onChange={(e) => setName(e.target.value)} aria-label="카드 이름 검색" />
      <div className="chips" role="group" aria-label="테마">
        {THEMES.map((t) => (
          <button key={t} type="button" className={themes.includes(t) ? 'chip on' : 'chip'} aria-pressed={themes.includes(t)} onClick={() => setThemes(toggle(themes, t))}>
            {t}
          </button>
        ))}
      </div>
      <div className="chips" role="group" aria-label="카드 종류">
        {KIND_FILTERS.map((k) => (
          <button key={k.key} type="button" className={kinds.includes(k.key) ? 'chip on' : 'chip'} aria-pressed={kinds.includes(k.key)} onClick={() => setKinds(toggle(kinds, k.key))}>
            {k.label}
          </button>
        ))}
      </div>
      <div className="filter-row">
        <button type="button" className="link-btn" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? '상세 필터 접기' : '상세 필터 펼치기'}
        </button>
        {activeCount > 0 || name ? (
          <button type="button" className="link-btn" onClick={reset}>
            필터 초기화
          </button>
        ) : null}
      </div>
      {open && (
        <div className="adv">
          <RangeInput label="레벨/랭크/링크" min={r.starMin} max={r.starMax} onMin={(v) => setR({ ...r, starMin: v })} onMax={(v) => setR({ ...r, starMax: v })} />
          <RangeInput label="공격력" step={100} min={r.atkMin} max={r.atkMax} onMin={(v) => setR({ ...r, atkMin: v })} onMax={(v) => setR({ ...r, atkMax: v })} />
          <RangeInput label="수비력" step={100} min={r.defMin} max={r.defMax} onMin={(v) => setR({ ...r, defMin: v })} onMax={(v) => setR({ ...r, defMax: v })} />
          <label className="range">
            <span>효과 텍스트</span>
            <input className="wide" type="search" placeholder="예) 엑시즈 소재" value={text} onChange={(e) => setText(e.target.value)} />
          </label>
        </div>
      )}

      <ul className="pool-list">
        {list.length === 0 && <li className="empty">조건에 맞는 카드가 없습니다. 필터를 줄여 보세요.</li>}
        {list.map((c) => {
          const n = copiesOf(c.id);
          const limit = limitOf(c.id);
          const star = starValue(c);
          return (
            <li
              key={c.id}
              className={c.id === selectedId ? 'pool-item selected' : 'pool-item'}
              draggable
              onDragStart={(e) => {
                e.dataTransfer.setData(DRAG_TYPE, JSON.stringify({ id: c.id, from: 'pool' } satisfies DragPayload));
                e.dataTransfer.effectAllowed = 'copy';
              }}
            >
              <button type="button" className="pool-main" onClick={() => onSelect(c)} onDoubleClick={() => onAdd(c)}>
                <KindSwatch card={c} />
                <span className="pool-text">
                  <span className="pool-name">{c.name}</span>
                  <span className="pool-sub">
                    <span>{cardKindLabel(c)}</span>
                    {star != null && <span>{c.link != null ? 'LINK' : c.rank != null ? '랭크' : '레벨'} {star}</span>}
                    {c.types.includes('monster') && <span>{c.atk}{c.def != null ? ` / ${c.def}` : ''}</span>}
                  </span>
                </span>
              </button>
              <span className={n > 0 ? 'copies has' : 'copies'} title="덱에 넣은 장수">
                {n}/{limit}
              </span>
              <button type="button" className="add" onClick={() => onAdd(c)} disabled={n >= limit} aria-label={`${c.name} 덱에 추가`}>
                +
              </button>
            </li>
          );
        })}
      </ul>
      <p className="hint">더블클릭이나 +로 추가, 덱의 카드를 여기로 끌어다 놓으면 뺍니다.</p>
    </aside>
  );
}
