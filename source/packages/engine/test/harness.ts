// 시나리오 테스트용 도구: 지정한 배치로 듀얼을 열고 이름으로 선택지를 고른다.
import cardsJson from '../../cards/data/cards.json';
import type { Card } from '@core-duel/shared';
import { DuelSession, loadCore, type OcgCoreSync, type SeatSetup } from '../src/session';
import { makeNodeScriptReader } from '../src/node';
import { LOC, type Answer, type Prompt, type PromptCard, type Seat, type CardView } from '../src/protocol';

export const CARDS = cardsJson as Card[];
const byName = new Map(CARDS.map((c) => [c.name, c.id]));
export const id = (name: string): number => {
  const v = byName.get(name);
  if (!v) throw new Error(`카드 없음: ${name}`);
  return v;
};
export const nameOf = (code: number) => CARDS.find((c) => c.id === code)?.name ?? String(code);

let corePromise: Promise<OcgCoreSync> | null = null;
export const getCore = () => (corePromise ??= loadCore());
const reader = makeNodeScriptReader();

type NamedSetup = {
  deck?: string[];
  hand?: string[];
  extra?: string[];
  extraUp?: string[];
  grave?: string[];
  banished?: string[];
  mzone?: (string | { name: string; seq: number; pos?: number })[];
  szone?: (string | { name: string; seq: number; pos?: number })[];
  pzone?: string[];
  lp?: number;
};

const FILLER = '바이오 코어 H';

function toSetup(n: NamedSetup = {}): SeatSetup {
  const zone = (arr?: NamedSetup['mzone']) =>
    arr?.map((x, i) => (typeof x === 'string' ? { code: id(x), seq: i } : { code: id(x.name), seq: x.seq, pos: x.pos }));
  return {
    // 덱이 비면 드로우로 패배하므로 기본으로 채워 둔다
    deck: (n.deck ?? Array(10).fill(FILLER)).map(id),
    hand: n.hand?.map(id),
    extra: n.extra?.map(id),
    extraUp: n.extraUp?.map(id),
    grave: n.grave?.map(id),
    banished: n.banished?.map(id),
    mzone: zone(n.mzone),
    szone: zone(n.szone),
    pzone: n.pzone?.map((x, i) => ({ code: id(x), seq: i })),
    lp: n.lp,
  };
}

export class Duel {
  s: DuelSession;
  constructor(s: DuelSession) {
    this.s = s;
  }
  get prompt(): Prompt {
    const p = this.s.currentPrompt;
    if (!p) throw new Error(`선택지가 없습니다. 결과: ${JSON.stringify(this.s.duelResult)} 오류: ${this.s.errors.join(' | ')}`);
    return p;
  }
  view(seat: Seat = 0) {
    return this.s.buildView(seat);
  }
  log(seat: Seat = 0): string[] {
    return this.s.stateFor(seat, { keepEvents: true }).log.map((l) => l.text);
  }
  private send(a: Answer) {
    const p = this.prompt;
    const err = this.s.respond(p.player, a, p.id);
    if (err) throw new Error(`응답 거부: ${err} (${JSON.stringify(a)}) 선택지: ${describe(p)}`);
    if (this.s.currentPrompt?.retry) throw new Error(`엔진이 응답을 다시 요구함: ${JSON.stringify(a)} / ${describe(this.s.currentPrompt)}`);
  }
  /** 메인 페이즈 행동: act 종류와 카드 이름, 같은 카드에 효과가 여러 개면 desc 일부 */
  idle(act: string, name: string, desc?: string) {
    const p = this.prompt;
    if (p.kind !== 'idle') throw new Error(`idle이 아님: ${describe(p)}`);
    const c = p.actions.find((a) => a.act === act && a.card.code === id(name) && (!desc || (a.card.desc ?? '').includes(desc)));
    if (!c) throw new Error(`행동 없음: ${act} ${name} ${desc ?? ''} / ${describe(p)}`);
    this.send({ kind: 'idle', i: c.i });
  }
  canIdle(act: string, name: string, desc?: string): boolean {
    const p = this.s.currentPrompt;
    return !!p && p.kind === 'idle' && p.actions.some((a) => a.act === act && a.card.code === id(name) && (!desc || (a.card.desc ?? '').includes(desc)));
  }
  phase(to: 'battle' | 'end' | 'main2') {
    const p = this.prompt;
    if (p.kind === 'idle') this.send({ kind: 'idle', phase: to === 'battle' ? 'battle' : 'end' });
    else if (p.kind === 'battle') this.send({ kind: 'battle', phase: to === 'main2' ? 'main2' : 'end' });
    else throw new Error(`페이즈 이동 불가: ${describe(p)}`);
  }
  attack(name: string) {
    const p = this.prompt;
    if (p.kind !== 'battle') throw new Error(`battle이 아님: ${describe(p)}`);
    const c = p.actions.find((a) => a.act === 'attack' && a.card.code === id(name));
    if (!c) throw new Error(`공격 불가 ${name}: ${describe(p)}`);
    this.send({ kind: 'battle', i: c.i });
  }
  /** 체인 선택: 이름이 없으면 패스 */
  chain(name?: string, desc?: string) {
    this.auto();
    const p = this.prompt;
    if (p.kind !== 'chain') throw new Error(`chain이 아님: ${describe(p)}`);
    if (!name) return this.send({ kind: 'chain', i: null });
    const o = p.options.find((x) => x.card.code === id(name) && (!desc || (x.card.desc ?? '').includes(desc)));
    if (!o) throw new Error(`체인 불가 ${name}: ${describe(p)}`);
    this.send({ kind: 'chain', i: o.i });
  }
  canChain(name: string): boolean {
    const p = this.s.currentPrompt;
    return !!p && p.kind === 'chain' && p.options.some((x) => x.card.code === id(name));
  }
  yes(v = true) {
    this.auto();
    const p = this.prompt;
    if (p.kind === 'effectyn') this.send({ kind: 'effectyn', yes: v });
    else if (p.kind === 'yesno') this.send({ kind: 'yesno', yes: v });
    else throw new Error(`예/아니오가 아님: ${describe(p)}`);
  }
  option(text: string) {
    this.auto();
    const p = this.prompt;
    if (p.kind !== 'option') throw new Error(`option이 아님: ${describe(p)}`);
    const o = p.options.find((x) => x.desc.includes(text));
    if (!o) throw new Error(`선택지 없음 ${text}: ${describe(p)}`);
    this.send({ kind: 'option', i: o.i });
  }
  /** 카드 고르기. 같은 이름이 여러 장이면 앞에서부터. where로 위치 제한 */
  select(names: string[], where?: number) {
    this.auto();
    const p = this.prompt;
    if (p.kind === 'select') {
      const used = new Set<number>();
      const picks = names.map((n) => {
        const i = p.cards.findIndex((c, k) => !used.has(k) && c.code === id(n) && (!where || c.ref.l & where));
        if (i < 0) throw new Error(`고를 수 없음 ${n}: ${describe(p)}`);
        used.add(i);
        return i;
      });
      return this.send({ kind: 'select', picks });
    }
    if (p.kind === 'unselect') {
      for (const n of names) {
        const q = this.prompt;
        if (q.kind !== 'unselect') throw new Error(`unselect 중단: ${describe(q)}`);
        const i = q.select.findIndex((c) => c.code === id(n) && (!where || c.ref.l & where));
        if (i < 0) throw new Error(`고를 수 없음 ${n}: ${describe(q)}`);
        this.send({ kind: 'unselect', i });
      }
      const q = this.s.currentPrompt;
      if (q && q.kind === 'unselect' && q.canFinish) this.send({ kind: 'unselect', i: null });
      return;
    }
    if (p.kind === 'sum') {
      const used = new Set<number>();
      const picks = names.map((n) => {
        const i = p.cards.findIndex((c, k) => !used.has(k) && c.code === id(n));
        if (i < 0) throw new Error(`고를 수 없음 ${n}: ${describe(p)}`);
        used.add(i);
        return i;
      });
      return this.send({ kind: 'sum', picks });
    }
    throw new Error(`카드 선택이 아님: ${describe(p)}`);
  }
  /** 존 선택: 기본은 첫 칸 */
  place(n = 0) {
    const p = this.prompt;
    if (p.kind !== 'place') throw new Error(`place가 아님: ${describe(p)}`);
    this.send({ kind: 'place', zones: p.zones.slice(n, n + p.count) });
  }
  position(pos: number) {
    const p = this.prompt;
    if (p.kind !== 'position') throw new Error(`position이 아님: ${describe(p)}`);
    this.send({ kind: 'position', position: pos });
  }
  /** 존/표시 형식처럼 결과에 상관없는 선택은 자동 처리 */
  auto(max = 20) {
    for (let i = 0; i < max; i++) {
      const p = this.s.currentPrompt;
      if (!p) return;
      if (p.kind === 'place') this.place();
      else if (p.kind === 'position') this.position(p.positions[0]);
      else return;
    }
  }
  /** 패스 가능한 체인 확인은 모두 넘긴다 */
  passChains(max = 30) {
    for (let i = 0; i < max; i++) {
      const p = this.s.currentPrompt;
      if (p && p.kind === 'chain' && !p.forced) this.chain();
      else if (p && p.kind === 'chain' && p.forced) this.send({ kind: 'chain', i: p.options[0].i });
      else if (p && (p.kind === 'place' || p.kind === 'position')) this.auto();
      else return;
    }
  }
  kind() {
    return this.s.currentPrompt?.kind ?? null;
  }
  /** 위치에 있는 카드 이름 목록 (자리 0 시점, 숨김 없음은 자기 카드만) */
  names(seat: Seat, where: 'hand' | 'grave' | 'banished' | 'mzone' | 'szone' | 'extra', viewer: Seat = seat): string[] {
    const v = this.s.buildView(viewer).players[seat];
    const list = (v[where] as (CardView | null)[]).filter((x): x is CardView => !!x);
    return list.map((c) => (c.code ? nameOf(c.code) : '?'));
  }
  card(seat: Seat, where: 'mzone' | 'szone', name: string): CardView | undefined {
    return (this.s.buildView(seat).players[seat][where] as (CardView | null)[]).find((c) => c && c.code === id(name)) ?? undefined;
  }
  lp(seat: Seat) {
    return this.s.buildView(0).players[seat].lp;
  }
}

export function describe(p: Prompt | null): string {
  if (!p) return '(없음)';
  const cn = (c: PromptCard) => `${c.code ? nameOf(c.code) : '?'}@${c.ref.c}:${c.ref.l}:${c.ref.s}${c.desc ? `[${c.desc}]` : ''}`;
  switch (p.kind) {
    case 'idle':
      return `idle(p${p.player}) ${p.actions.map((a) => `${a.act}:${cn(a.card)}`).join(', ')}`;
    case 'battle':
      return `battle(p${p.player}) ${p.actions.map((a) => `${a.act}:${cn(a.card)}`).join(', ')}`;
    case 'chain':
      return `chain(p${p.player}${p.forced ? ',forced' : ''}) ${p.options.map((o) => cn(o.card)).join(', ')}`;
    case 'select':
      return `select(p${p.player} ${p.min}-${p.max}) ${p.hint ?? ''}: ${p.cards.map(cn).join(', ')}`;
    case 'unselect':
      return `unselect(p${p.player} ${p.min}-${p.max}) ${p.hint ?? ''}: +[${p.select.map(cn).join(', ')}] -[${p.unselect.map(cn).join(', ')}]`;
    case 'sum':
      return `sum(p${p.player} ${p.target}) ${p.cards.map(cn).join(', ')}`;
    case 'option':
      return `option(p${p.player}) ${p.options.map((o) => o.desc).join(' / ')}`;
    case 'effectyn':
      return `effectyn(p${p.player}) ${cn(p.card)}`;
    case 'yesno':
      return `yesno(p${p.player}) ${p.desc}`;
    default:
      return `${p.kind}(p${p.player})`;
  }
}

export async function duel(p0: NamedSetup, p1: NamedSetup = {}, opts?: { first?: Seat; extraScripts?: Record<string, string> }): Promise<Duel> {
  const core = await getCore();
  const s = new DuelSession({
    core,
    cards: CARDS,
    readScript: opts?.extraScripts ? makeNodeScriptReader(opts.extraScripts) : reader,
    decks: [{ main: [], extra: [] }, { main: [], extra: [] }],
    firstSeat: opts?.first ?? 0,
    seed: [1n, 2n, 3n, 4n],
    setup: [toSetup(p0), toSetup(p1)],
  });
  for (const seat of [0, 1] as Seat[]) s.setChainMode(seat, 'when-possible');
  s.start();
  return new Duel(s);
}

export { LOC };
