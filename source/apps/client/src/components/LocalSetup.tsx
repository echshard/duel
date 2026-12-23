import { useState } from 'react';
import { validateDeck } from '@core-duel/shared';
import { BANLIST, CARDS_BY_ID, CPU_DECK_LIST, CPU_DECK_LIST_EXPERT } from '../data';
import type { AppState } from '../store';

export interface LocalStart {
  decks: [{ main: number[]; extra: number[] }, { main: number[]; extra: number[] }];
  names: [string, string];
  first: 'random' | 0 | 1;
  hide: boolean;
  /** CPU 대전: CPU가 맡는 자리 */
  cpu?: 0 | 1;
  cpuLevel?: 'easy' | 'normal' | 'hard' | 'expert' | 'master' | 'transcend';
  /** CPU가 Claude 덱일 때 그 테마 (업적용) */
  cpuTheme?: string;
  /** 내 쪽 필드 꾸미기 */
  myField?: 'normal' | 'bs';
}

/** 한 화면에서 둘이 번갈아 하는 대전 준비 */
export function LocalSetup({ state, onStart, busy }: { state: AppState; onStart: (s: LocalStart) => void; busy: boolean }) {
  const valid = state.decks.filter((d) => validateDeck(d, CARDS_BY_ID, BANLIST).ok);
  const first = valid[0]?.id ?? '';
  const [d0, setD0] = useState(valid.find((d) => d.id === state.selectedDeckId)?.id ?? first);
  const [d1, setD1] = useState(first);
  const [n0, setN0] = useState('플레이어 1');
  const [n1, setN1] = useState('플레이어 2');
  const [who, setWho] = useState<'random' | 0 | 1>('random');
  const [hide, setHide] = useState(true);

  if (valid.length === 0)
    return (
      <section className="lobby-local">
        <h2>한 화면 2인 대전</h2>
        <p className="bad-text">규칙에 맞는 덱이 없습니다. 덱 편집에서 먼저 덱을 완성하세요.</p>
      </section>
    );

  const deckSelect = (val: string, set: (v: string) => void, label: string) => (
    <label className="field-row">
      <span>{label}</span>
      <select value={val} onChange={(e) => set(e.target.value)}>
        {valid.map((d) => (
          <option key={d.id} value={d.id}>
            {d.name}
          </option>
        ))}
      </select>
    </label>
  );

  return (
    <section className="lobby-local" aria-labelledby="local-title">
      <h2 id="local-title">한 화면 2인 대전</h2>
      <p className="muted">같은 컴퓨터에서 두 사람이 번갈아 조작합니다. 서버 없이 바로 할 수 있습니다.</p>
      <div className="local-grid">
        <label className="field-row">
          <span>1P 이름</span>
          <input className="text" value={n0} maxLength={12} onChange={(e) => setN0(e.target.value)} />
        </label>
        {deckSelect(d0, setD0, '1P 덱')}
        <label className="field-row">
          <span>2P 이름</span>
          <input className="text" value={n1} maxLength={12} onChange={(e) => setN1(e.target.value)} />
        </label>
        {deckSelect(d1, setD1, '2P 덱')}
      </div>
      <fieldset>
        <legend>선공</legend>
        {(
          [
            ['random', '무작위'],
            [0, '1P'],
            [1, '2P'],
          ] as const
        ).map(([v, l]) => (
          <label key={String(v)} className="radio">
            <input type="radio" name="first" checked={who === v} onChange={() => setWho(v)} />
            {l}
          </label>
        ))}
      </fieldset>
      <label className="radio">
        <input type="checkbox" checked={hide} onChange={(e) => setHide(e.target.checked)} />
        차례가 바뀔 때 화면 가리기 (상대 패를 못 보게)
      </label>
      <button
        type="button"
        className="btn primary big"
        disabled={busy || !d0 || !d1}
        onClick={() => {
          const a = state.decks.find((d) => d.id === d0)!;
          const b = state.decks.find((d) => d.id === d1)!;
          onStart({ decks: [a, b], names: [n0.trim() || '플레이어 1', n1.trim() || '플레이어 2'], first: who, hide });
        }}
      >
        {busy ? '엔진 불러오는 중…' : '대전 시작'}
      </button>
    </section>
  );
}

/** CPU 대전 준비: 내 덱과 CPU 덱, 선공 */
export function CpuSetup({ state, onStart, busy, myName }: { state: AppState; onStart: (s: LocalStart) => void; busy: boolean; myName: string }) {
  const valid = state.decks.filter((d) => validateDeck(d, CARDS_BY_ID, BANLIST).ok);
  const [mine, setMine] = useState(valid.find((d) => d.id === state.selectedDeckId)?.id ?? valid[0]?.id ?? '');
  const [cpuDeck, setCpuDeck] = useState(() => localStorage.getItem('core-duel.cpuDeck') ?? 'cpu:확격보');
  const [level, setLevel] = useState<'easy' | 'normal' | 'hard' | 'expert' | 'master' | 'transcend'>(() => (localStorage.getItem('core-duel.cpuLevel') as 'easy' | 'normal' | 'hard' | 'expert' | 'master' | 'transcend') ?? 'normal');
  const [who, setWho] = useState<'random' | 'me' | 'cpu'>('random');
  const builtin = CPU_DECK_LIST.find((d) => `cpu:${d.theme}` === cpuDeck);

  if (valid.length === 0)
    return (
      <section className="lobby-local">
        <h2>CPU 대전</h2>
        <p className="bad-text">규칙에 맞는 덱이 없습니다. 덱 화면에서 먼저 덱을 완성하세요.</p>
      </section>
    );

  return (
    <section className="lobby-local" aria-labelledby="cpu-title">
      <h2 id="cpu-title">CPU 대전</h2>
      <p className="muted">컴퓨터가 상대합니다. 테마별로 Claude가 짠 덱이 있고, 내 덱 중 하나를 CPU에게 줄 수도 있습니다.</p>
      <div className="local-grid">
        <label className="field-row">
          <span>내 덱</span>
          <select value={mine} onChange={(e) => setMine(e.target.value)}>
            {valid.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </label>
        <label className="field-row">
          <span>CPU 덱</span>
          <select value={cpuDeck} onChange={(e) => setCpuDeck(e.target.value)}>
            {CPU_DECK_LIST.map((d) => (
              <option key={d.theme} value={`cpu:${d.theme}`}>
                {d.name}
              </option>
            ))}
            {valid.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </label>
      </div>
      {builtin && <p className="cpu-blurb">{level === 'expert' || level === 'master' || level === 'transcend' ? CPU_DECK_LIST_EXPERT.find((d) => d.theme === builtin.theme)?.blurb : builtin.blurb}</p>}
      <fieldset>
        <legend>난이도</legend>
        {(
          [
            ['easy', '쉬움', '정해 둔 콤보 없이 두고, 방해하지 않습니다'],
            ['normal', '보통', '콤보로 전개하고 무효로 막지만, 패 트랩은 쓰지 않습니다'],
            ['hard', '어려움', '전개와 방해를 모두 하고, 패 트랩까지 씁니다'],
            ['expert', '최상', '어려움과 같게 두되, 패 트랩을 꽉 채운 덱을 씁니다 (Claude 덱일 때)'],
            ['master', '극상', '최상 덱으로, 수를 미리 읽어 패를 모두 써서 전개합니다'],
            ['transcend', '초월', '극상보다 한 수 더 깊게 읽고, CPU끼리 둔 2만 판으로 학습한 승률 예측으로 판단합니다'],
          ] as const
        ).map(([v, l, d]) => (
          <label key={v} className="radio" title={d}>
            <input type="radio" name="cpu-level" checked={level === v} onChange={() => setLevel(v)} />
            <span className="radio-l">{l}</span> <small className="muted">{d}</small>
          </label>
        ))}
      </fieldset>
      <fieldset>
        <legend>선공</legend>
        {(
          [
            ['random', '무작위'],
            ['me', '나'],
            ['cpu', 'CPU'],
          ] as const
        ).map(([v, l]) => (
          <label key={v} className="radio">
            <input type="radio" name="cpu-first" checked={who === v} onChange={() => setWho(v)} />
            {l}
          </label>
        ))}
      </fieldset>
      <button
        type="button"
        className="btn primary big"
        disabled={busy || !mine}
        onClick={() => {
          const a = state.decks.find((d) => d.id === mine)!;
          // 최상: Claude 덱이면 패 트랩을 꽉 채운 빌드로
          const strong = builtin && (level === 'expert' || level === 'master' || level === 'transcend') ? CPU_DECK_LIST_EXPERT.find((d) => d.theme === builtin.theme) : undefined;
          const b = strong ?? builtin ?? state.decks.find((d) => d.id === cpuDeck) ?? CPU_DECK_LIST[0];
          try {
            localStorage.setItem('core-duel.cpuDeck', cpuDeck);
            localStorage.setItem('core-duel.cpuLevel', level);
          } catch {
            /* 저장 못 해도 진행 */
          }
          onStart({ decks: [a, b], names: [myName, 'Claude'], first: who === 'random' ? 'random' : who === 'me' ? 0 : 1, hide: false, cpu: 1, cpuLevel: level, cpuTheme: builtin?.theme, myField: state.deckFields?.[a.id] ?? 'normal' });
        }}
      >
        {busy ? '엔진 불러오는 중…' : '대전 시작'}
      </button>
    </section>
  );
}
