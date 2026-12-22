// 극상 CPU: 자기 차례의 행동을 고를 때, 고를 수 있는 행동마다 게임을 복제(같은 시드 + 지금까지의 응답 재생)해서
// 그 행동을 둔 뒤 차례가 끝날 때까지 어려움 CPU로 이어서 두어 보고, 끝난 필드를 점수로 매겨 가장 좋은 행동을 고른다.
// 복제한 게임에서 상대는 아무것도 하지 않는다(체인하지 않음) → 상대 패를 엿보지 않는다.
import type { Card } from '@core-duel/shared';
import { botAnswer, newBotMemory, noteIdle, type BotMemory } from './bot';
import type { Answer, CardView, DuelView, PlayerView, Prompt, Seat } from './protocol';
import { extractFeatures, makeCardIndex } from './features';
import { DuelSession, type DeckList, type OcgCoreSync, type SeatSetup, type ReplayEntry } from './session';

export interface SearchContext {
  core: OcgCoreSync;
  cards: Card[];
  byId: ReadonlyMap<number, Card>;
  readScript: (name: string) => string | null;
  decks: [DeckList, DeckList];
  firstSeat: Seat;
  seed: [bigint, bigint, bigint, bigint];
  setup?: [SeatSetup, SeatSetup];
  /** 학습한 점수 기준 (있으면 손으로 정한 점수 대신 쓴다): 특징값과 곱할 가중치 */
  learned?: LearnedEval;
}

export interface LearnedEval {
  idx: Map<number, number>;
  /** 선형: 특징값과 곱할 가중치 */
  w?: Float32Array;
  /** 결정 트리 묶음: 트리마다 [특징 번호(-1이면 잎), 기준값, 왼쪽, 오른쪽, 잎 값]을 노드 순서로 이어 붙인 배열 */
  trees?: Float64Array[];
  base?: number;
}

/** 학습한 가중치 파일({cards, w})을 지금 카드 목록에 맞춰 읽는다. 카드 목록이 다르면 쓰지 않는다 */
export function loadLearnedEval(cards: Card[], file: { cards: number[]; w?: number[]; trees?: number[][]; base?: number }): LearnedEval | undefined {
  if (file.cards.length !== cards.length || file.cards.some((id, i) => cards[i].id !== id)) return undefined;
  const idx = makeCardIndex(cards);
  if (file.trees) return { idx, trees: file.trees.map((t) => Float64Array.from(t)), base: file.base ?? 0 };
  if (file.w) return { idx, w: Float32Array.from(file.w) };
  return undefined;
}

/** 학습한 기준의 점수: 이길 확률의 로짓(+면 유리). 다음 차례가 누구인지도 넣는다 */
function learnedScore(le: LearnedEval, cards: Card[], view: DuelView, seat: Seat): number {
  const f = extractFeatures(view, seat, cards, le.idx, view.turnPlayer === seat);
  return scoreFeatures(le, f);
}

/** 특징값의 점수 (이길 확률의 로짓) */
export function scoreFeatures(le: LearnedEval, f: Float32Array): number {
  if (le.trees) {
    let s = le.base ?? 0;
    for (const t of le.trees) {
      let n = 0;
      for (;;) {
        const o = n * 5;
        const feat = t[o];
        if (feat < 0) {
          s += t[o + 4];
          break;
        }
        n = f[feat] <= t[o + 1] ? t[o + 2] : t[o + 3];
      }
    }
    return s;
  }
  let s = 0;
  for (let i = 0; i < f.length; i++) s += f[i] * le.w![i];
  return s;
}

export interface SearchOptions {
  /** 한 번에 해 보는 행동 수 */
  maxCandidates?: number;
  /** 이 시각(performance.now 기준)을 넘기면 남은 후보는 건너뛴다 */
  deadline?: number;
  /** 초월: 상대가 필드 효과와 가정한 패 트랩으로 방해한다고 보고, 패 트랩별로 해 본 점수를 섞는다 */
  assumeHandTraps?: boolean;
  /** 1단계 점수가 높은 후보 몇 개를, 그다음 내 행동까지 수 읽기로 다시 매긴다 (깊게 읽기) */
  refineTop?: number;
  /** 깊게 읽을 때 그다음 수에서 볼 후보 수 */
  refineWidth?: number;
  /** 어려움 CPU의 선택(정해 둔 줄)에 더하는 가산점 (기본: 손으로 정한 점수 기준에 맞춘 2) */
  prior?: number;
  /** 상대 차례까지 내다본 점수의 비중 (0~1) */
  htWeight?: number;
  /** 후보별 점수 기록 (분석용) */
  debug?: (label: string, score: number, chosenByHard: boolean) => void;
}

const HAND_TRAPS = new Set(['스카이블루', '라우트', '플라워캣', '벨']);
/** 상대 턴에 방해를 거는 몬스터 */
const NEGATORS = new Set(['스카이블루 • BC', '바이오 코어 ADH', '확격보 · 스카이블루 BA', '버그의 마인', '가위의 마인', '확격보 · 차몽']);

const cloneMem = (m: BotMemory): BotMemory => ({ ...m, used: new Map(m.used) });

function monsterValue(c: CardView, card: Card | undefined): number {
  if (!card) return 1;
  if (c.pos & 0xa) return 1.2; // 뒷면
  let v = 1 + Math.min(c.atk ?? 0, 5000) / 1500 + ((c.def ?? 0) >= 3000 ? 0.7 : 0);
  if (card.types.some((t) => ['fusion', 'synchro', 'xyz', 'link', 'ritual'].includes(t))) v += 2;
  if (NEGATORS.has(card.name) && !c.disabled) v += 3;
  // BA: 상대 효과를 1턴에 2번 무효로 하고 공격력도 크다 → 확격보 전개의 끝, 가장 높게 친다
  if (card.name === '확격보 · 스카이블루 BA' && !c.disabled) v += 7;
  return v;
}

function sideValue(p: PlayerView, byId: ReadonlyMap<number, Card>, own: boolean): number {
  let v = 0;
  for (const c of p.mzone) if (c) v += monsterValue(c, byId.get(c.code));
  for (let i = 0; i < 6; i++) {
    const c = p.szone[i];
    if (!c) continue;
    if (c.equipTo) v += 2.5; // 장착된 코어(상대 턴에 튀어나오는 방해)
    else if (c.pos & 0xa) v += 1.5; // 세트
    else v += 0.6;
  }
  if (own) for (const c of p.hand) v += HAND_TRAPS.has(byId.get(c.code)?.name ?? '') ? 2.2 : 0.6;
  else v += p.hand.length * 0.6;
  return v;
}

/** seat 입장의 판 점수 */
export function evaluate(view: DuelView, seat: Seat, byId: ReadonlyMap<number, Card>, winner?: Seat | null): number {
  if (winner === seat) return 1000;
  if (winner === 1 - seat) return -1000;
  const me = view.players[seat];
  const op = view.players[1 - seat];
  return sideValue(me, byId, true) - 0.9 * sideValue(op, byId, false) + (8000 - op.lp) / 1000 - (8000 - me.lp) / 2000;
}

/** 지금 판을 그대로 복제한다 (같은 시드로 지금까지의 응답을 다시 둔다) */
export function cloneSession(ctx: SearchContext, responses: ReplayEntry[]): DuelSession {
  const sim = new DuelSession({ core: ctx.core, cards: ctx.cards, readScript: ctx.readScript, decks: ctx.decks, firstSeat: ctx.firstSeat, seed: ctx.seed, setup: ctx.setup, replay: responses.slice() });
  sim.setChainMode(0, 'when-possible');
  sim.setChainMode(1, 'when-possible');
  sim.start();
  while (sim.replayStep());
  return sim;
}

/** 가정해 볼 상대의 패 트랩 (공용) */
export const ASSUMED_HAND_TRAPS = ['스카이블루', '라우트', '플라워캣', '벨'];

interface RolloutOpts {
  /** 상대 패에 이 카드가 있다고 가정한다 (가상의 카드를 넣는다) */
  oppHandTrap?: number;
  /** 상대가 필드·묘지·엑스트라 덱과 가정한 카드로 대응한다 (false면 상대는 아무것도 하지 않는다) */
  oppActs?: boolean;
  /** 상대 패를 이 카드들로 가정한다 (덱 리스트에서 아직 안 보인 카드를 뽑아 넣는다). 가려진 진짜 패는 쓰지 않는다 */
  oppHand?: number[];
  /** 내 차례가 끝난 뒤 상대 차례까지 이어 두고, 상대 차례가 끝났을 때 판을 매긴다 */
  throughOppTurn?: boolean;
  /** 이어 둘 때, 내 다음 메인 페이즈 행동 몇 번을 (한 단계) 수 읽기로 고른다 */
  nestedIdle?: number;
  nestedOpts?: SearchOptions;
}

/** 간단한 난수 (같은 결정 안에서는 모든 후보에 같은 가정을 쓰려고 씨앗을 고정한다) */
function rng(seed: number) {
  let x = seed >>> 0 || 1;
  return () => {
    x ^= x << 13;
    x ^= x >>> 17;
    x ^= x << 5;
    return (x >>> 0) / 4294967296;
  };
}

/**
 * 상대 패 가정: 상대 메인 덱 리스트에서, 필드·묘지·제외·공개된 패로 이미 보인 카드를 빼고
 * 남은 카드 중에서 상대 패 장수만큼 뽑는다. (진짜 패를 보는 게 아니라 덱 리스트로 짐작한다)
 */
export function sampleOppHand(ctx: SearchContext, view: DuelView, opp: Seat, seed: number): number[] {
  const pool = [...ctx.decks[opp].main];
  const take = (code: number) => {
    const i = pool.indexOf(code);
    if (i >= 0) pool.splice(i, 1);
  };
  const o = view.players[opp];
  for (const c of [...o.mzone, ...o.szone, ...o.grave, ...o.banished]) if (c && c.code) take(c.code);
  const known = o.hand.filter((c) => c.code).map((c) => c.code);
  for (const k of known) take(k);
  const unknown = o.hand.length - known.length;
  const r = rng(seed);
  const out = [...known];
  for (let i = 0; i < unknown && pool.length; i++) out.push(pool.splice(Math.floor(r() * pool.length), 1)[0]);
  return out;
}

/** 상대(사람) 자리의 응답: 가려진 진짜 패는 쓰지 않는다 (엿보지 않기). 가정해서 넣은 카드만 패에서 쓸 수 있다 */
function opponentAnswer(p: Prompt, view: DuelView, ctx: SearchContext, mem: BotMemory, allowed: Set<number>, acts: boolean): Answer {
  const handOk = (c: { ref: { l: number }; code: number }) => !(c.ref.l & 0x02) || allowed.has(c.code);
  if (p.kind === 'chain') {
    if (!acts) return { kind: 'chain', i: null };
    const options = p.options.filter((o) => handOk(o.card));
    if (!options.length) return { kind: 'chain', i: null };
    return botAnswer({ prompt: { ...p, options }, view, cards: ctx.byId, mem });
  }
  if (p.kind === 'idle') {
    const actions = p.actions.filter((a) => handOk(a.card));
    return botAnswer({ prompt: { ...p, actions }, view, cards: ctx.byId, mem });
  }
  return botAnswer({ prompt: p, view, cards: ctx.byId, mem });
}

/** 복제한 판에서 answer를 둔 뒤 이번 차례 끝까지 이어 두고 seat 입장의 점수를 매긴다 */
function rollout(ctx: SearchContext, responses: ReplayEntry[], seat: Seat, answer: Answer, mem: BotMemory, ro: RolloutOpts = {}): number {
  const sim = cloneSession(ctx, responses);
  try {
    const p0 = sim.currentPrompt;
    if (!p0 || p0.player !== seat) return -Infinity;
    const opp = (1 - seat) as Seat;
    const allowed = new Set<number>();
    if (ro.oppHandTrap) {
      sim.addHandCard(opp, ro.oppHandTrap);
      allowed.add(ro.oppHandTrap);
    }
    for (const code of ro.oppHand ?? []) {
      sim.addHandCard(opp, code);
      allowed.add(code);
    }
    const turn = sim.buildView(seat).turn;
    // 실제로 둘 때처럼 이 행동을 기억에 남긴 뒤 이어 둔다 (다음 선택들이 마지막에 쓴 카드를 보고 고른다)
    const myMem = cloneMem(mem);
    noteIdle(myMem, p0, sim.buildView(seat), answer);
    if (sim.respond(seat, answer, p0.id)) return -Infinity;
    const opMem = newBotMemory('hard');
    let last = -1;
    let same = 0;
    for (let i = 0; i < 900 && !sim.ended; i++) {
      const p = sim.currentPrompt;
      if (!p) break;
      const v = sim.buildView(p.player);
      if (v.turn !== turn && !(ro.throughOppTurn && v.turn === turn + 1)) break;
      same = p.id === last ? same + 1 : 0;
      last = p.id;
      if (same > 12) break;
      let a: Answer;
      if (p.player === seat && p.kind === 'idle' && !p.retry && (ro.nestedIdle ?? 0) > 0) {
        ro = { ...ro, nestedIdle: ro.nestedIdle! - 1 };
        a = searchIdle(ctx, sim, seat, myMem, ro.nestedOpts ?? {});
        noteIdle(myMem, p, v, a);
      } else a = p.player === seat ? botAnswer({ prompt: p, view: v, cards: ctx.byId, mem: myMem }) : opponentAnswer(p, v, ctx, opMem, allowed, !!ro.oppActs);
      sim.respond(p.player, a, p.id);
    }
    const winner = sim.ended ? sim.duelResult?.winner ?? null : undefined;
    if (ctx.learned && winner == null) return learnedScore(ctx.learned, ctx.cards, sim.buildView(seat), seat);
    return evaluate(sim.buildView(seat), seat, ctx.byId, winner);
  } finally {
    sim.destroy();
  }
}

/**
 * 자기 차례 메인 페이즈의 행동 고르기. 어려움 CPU가 고른 행동과, 고를 수 있는 다른 행동(카드·효과별 1개씩),
 * 그리고 차례 넘기기를 하나씩 끝까지 해 보고 가장 점수가 높은 것을 돌려준다.
 */
export function searchIdle(ctx: SearchContext, session: DuelSession, seat: Seat, mem: BotMemory, opts: SearchOptions = {}): Answer {
  const p = session.currentPrompt as (Prompt & { kind: 'idle' }) | null;
  const view = session.buildView(seat);
  const base = botAnswer({ prompt: p!, view, cards: ctx.byId, mem: cloneMem(mem) });
  if (!p || p.kind !== 'idle' || p.player !== seat) return base;
  const responses = session.responses;

  const cands: Answer[] = [base];
  const key = (a: Answer) => {
    if (a.kind !== 'idle') return 'x';
    if ('phase' in a) return `phase:${a.phase}`;
    const ai = a.i;
    const act = p.actions.find((x) => x.i === ai)!;
    return `${act.act}:${act.card.code}:${act.card.desc ?? ''}:${act.card.ref.l}`;
  };
  const seen = new Set([key(base)]);
  const push = (a: Answer) => {
    const k = key(a);
    if (seen.has(k)) return;
    seen.add(k);
    cands.push(a);
  };
  // 차례 넘기기 (2턴부터는 배틀도 하나의 선택)
  if (p.canBattle && view.turn > 1) push({ kind: 'idle', phase: 'battle' });
  else if (p.canEnd) push({ kind: 'idle', phase: 'end' });
  for (const a of p.actions) {
    if (a.act === 'repos' || a.act === 'mset') continue;
    push({ kind: 'idle', i: a.i });
  }
  const max = opts.maxCandidates ?? 12;
  if (cands.length === 1) return base;

  const timeUp = (k: number) => k > 1 && opts.deadline !== undefined && performance.now() > opts.deadline;
  // 1단계: 방해가 없을 때 (초월이면 상대 필드 효과는 쓴다)
  const scored: { a: Answer; s: number; k: number }[] = [];
  for (let k = 0; k < cands.length && k < max; k++) {
    if (timeUp(k)) break;
    let s: number;
    try {
      s = rollout(ctx, responses, seat, cands[k], mem, { oppActs: !!opts.assumeHandTraps });
    } catch {
      s = -Infinity;
    }
    // 어려움 CPU의 선택(정해 둔 전개 줄)을 기본으로, 확실히 나을 때만 바꾼다 (점수 오차로 줄을 흐트러뜨리지 않게)
    if (k === 0) s += 'phase' in cands[0] ? (opts.prior ?? 2) * 0.15 : opts.prior ?? 2;
    scored.push({ a: cands[k], s, k });
  }
  // 깊게 읽기: 점수가 높은 몇 개는 그다음 내 행동도 수 읽기로 골라 끝까지 두어 다시 매긴다
  if (opts.refineTop) {
    const top = [...scored].filter((x) => x.s > -Infinity).sort((x, y) => y.s - x.s).slice(0, opts.refineTop);
    if (!top.some((t) => t.k === 0) && scored[0]) top.push(scored[0]);
    for (const t of top) {
      if (opts.deadline !== undefined && performance.now() > opts.deadline) break;
      // 끝내기(차례 넘기기)는 더 읽을 것이 없다
      if (t.a.kind === 'idle' && 'phase' in t.a) continue;
      try {
        const r = rollout(ctx, responses, seat, t.a, mem, { oppActs: false, nestedIdle: 1, nestedOpts: { maxCandidates: opts.refineWidth ?? 8, prior: opts.prior, deadline: opts.deadline } });
        t.s = Math.max(t.s, r + (t.k === 0 ? (opts.prior ?? 2) : 0));
      } catch {
        /* 그대로 둔다 */
      }
    }
  }
  // 2단계 (초월): 점수가 높은 몇 개만, 상대 차례까지 내다본다.
  // 상대 패는 덱 리스트에서 아직 안 보인 카드로 두 번 짐작해 넣고(진짜 패는 쓰지 않음), 상대는 내 전개에 패 트랩도 쓰고
  // 자기 차례에 전개도 한다 → 내 필드가 상대 차례를 얼마나 잘 버티는지로 고른다
  if (opts.assumeHandTraps) {
    const opp = (1 - seat) as Seat;
    const hands = [sampleOppHand(ctx, view, opp, p.id * 7919 + 1), sampleOppHand(ctx, view, opp, p.id * 104729 + 3)];
    const top = [...scored].sort((x, y) => y.s - x.s).slice(0, 3);
    if (!top.some((t) => t.k === 0) && scored[0]) top.push(scored[0]);
    for (const t of top) {
      let sum = 0;
      let n = 0;
      for (const oppHand of hands) {
        if (opts.deadline !== undefined && performance.now() > opts.deadline && n > 0) break;
        try {
          sum += rollout(ctx, responses, seat, t.a, mem, { oppActs: true, oppHand, throughOppTurn: true });
          n++;
        } catch {
          /* 이 가정은 건너뛴다 */
        }
      }
      const w = opts.htWeight ?? 0.7;
      if (n) t.s = (1 - w) * t.s + w * (sum / n) + (t.k === 0 ? opts.prior ?? 2 : 0);
    }
    for (const sc of scored) if (!top.includes(sc)) sc.s = -Infinity;
  }
  let best = base;
  let bestScore = -Infinity;
  for (const sc of scored) {
    if (opts.debug) {
      const a = sc.a;
      const act = a.kind === 'idle' && 'i' in a ? p.actions.find((x) => x.i === a.i) : null;
      opts.debug(act ? `${act.act} ${ctx.byId.get(act.card.code)?.name} ${act.card.desc ?? ''}` : JSON.stringify(a), sc.s, sc.k === 0);
    }
    if (sc.s > bestScore) {
      bestScore = sc.s;
      best = sc.a;
    }
  }
  return best;
}

/**
 * 초월: 상대 차례에 체인할 수 있을 때, 체인하지 않기와 각 방해를 하나씩 해 보고
 * 상대 차례가 끝났을 때 내 입장에서 판이 가장 좋은 쪽을 고른다 (= 상대가 가장 아파하는 때에 방해를 쓴다).
 * 상대는 필드·묘지·엑스트라 덱으로만 이어 둔다고 본다 (가려진 패는 쓰지 않는다).
 */
export function searchChain(ctx: SearchContext, session: DuelSession, seat: Seat, mem: BotMemory, opts: SearchOptions = {}): Answer {
  const p = session.currentPrompt;
  const view = session.buildView(seat);
  const base = botAnswer({ prompt: p!, view, cards: ctx.byId, mem: cloneMem(mem) });
  if (!p || p.kind !== 'chain' || p.player !== seat || !p.options.length) return base;
  const cands: Answer[] = [base];
  const seen = new Set([base.kind === 'chain' ? String(base.i) : 'x']);
  const key = (o: { card: { code: number; desc?: string; ref: { l: number } } }) => `${o.card.code}:${o.card.desc ?? ''}:${o.card.ref.l}`;
  const seenKey = new Set<string>();
  if (base.kind === 'chain' && base.i != null) {
    const o = p.options.find((x) => x.i === base.i);
    if (o) seenKey.add(key(o));
  }
  if (!seen.has('null') && !p.forced) {
    cands.push({ kind: 'chain', i: null });
    seen.add('null');
  }
  for (const o of p.options) {
    if (seenKey.has(key(o))) continue;
    seenKey.add(key(o));
    cands.push({ kind: 'chain', i: o.i });
  }
  if (cands.length === 1) return base;
  // 상대 패를 덱 리스트로 두 번 가정해 보고 평균을 낸다 (모든 후보에 같은 가정)
  const opp = (1 - seat) as Seat;
  const hands = [sampleOppHand(ctx, view, opp, p.id * 7919 + 1), sampleOppHand(ctx, view, opp, p.id * 104729 + 3)];
  let best = base;
  let bestScore = -Infinity;
  for (let k = 0; k < cands.length && k < (opts.maxCandidates ?? 8); k++) {
    if (k > 1 && opts.deadline !== undefined && performance.now() > opts.deadline) break;
    let s = 0;
    try {
      for (const oppHand of hands) s += rollout(ctx, session.responses, seat, cands[k], mem, { oppActs: true, oppHand }) / hands.length;
    } catch {
      s = -Infinity;
    }
    if (k === 0) s += (opts.prior ?? 2) * 0.15;
    if (opts.debug) opts.debug(JSON.stringify(cands[k]), s, k === 0);
    if (s > bestScore) {
      bestScore = s;
      best = cands[k];
    }
  }
  return best;
}

/**
 * 초월: 자기 차례의 고르기(서치할 카드, 대상, 효과 선택, 예/아니오)도 하나씩 끝까지 해 보고 고른다.
 * 한 장만 고르는 선택만 다룬다 (여러 장은 경우의 수가 너무 많다).
 */
export function searchChoice(ctx: SearchContext, session: DuelSession, seat: Seat, mem: BotMemory, opts: SearchOptions = {}): Answer {
  const p = session.currentPrompt;
  const view = session.buildView(seat);
  const base = botAnswer({ prompt: p!, view, cards: ctx.byId, mem: cloneMem(mem) });
  if (!p || p.player !== seat) return base;
  const cands: Answer[] = [];
  if (p.kind === 'select' && p.max === 1 && p.min === 1) {
    const seen = new Set<string>();
    p.cards.forEach((c, i) => {
      const k = `${c.code}:${c.ref.c}:${c.ref.l}`;
      if (seen.has(k)) return;
      seen.add(k);
      cands.push({ kind: 'select', picks: [i] });
    });
  } else if (p.kind === 'option') for (const o of p.options) cands.push({ kind: 'option', i: o.i });
  else if (p.kind === 'effectyn') cands.push({ kind: 'effectyn', yes: true }, { kind: 'effectyn', yes: false });
  else if (p.kind === 'yesno') cands.push({ kind: 'yesno', yes: true }, { kind: 'yesno', yes: false });
  const same = (a: Answer) => JSON.stringify(a) === JSON.stringify(base);
  if (cands.length < 2 || !cands.some(same)) return base;
  const order = [cands.find(same)!, ...cands.filter((a) => !same(a))];
  let best = base;
  let bestScore = -Infinity;
  for (let k = 0; k < order.length && k < (opts.maxCandidates ?? 8); k++) {
    if (k > 1 && opts.deadline !== undefined && performance.now() > opts.deadline) break;
    let s: number;
    try {
      s = rollout(ctx, session.responses, seat, order[k], mem, { oppActs: false });
    } catch {
      s = -Infinity;
    }
    if (k === 0) s += (opts.prior ?? 2) * 0.15;
    if (s > bestScore) {
      bestScore = s;
      best = order[k];
    }
  }
  return best;
}

/** 배틀 페이즈의 행동(어느 몬스터로 무엇을 공격할지, 메인 2로 갈지)도 차례 끝까지 해 보고 고른다 */
export function searchBattle(ctx: SearchContext, session: DuelSession, seat: Seat, mem: BotMemory, opts: SearchOptions = {}): Answer {
  const p = session.currentPrompt;
  const view = session.buildView(seat);
  const base = botAnswer({ prompt: p!, view, cards: ctx.byId, mem: cloneMem(mem) });
  if (!p || p.kind !== 'battle' || p.player !== seat) return base;
  const cands: Answer[] = [base];
  const seen = new Set([JSON.stringify(base)]);
  const push = (a: Answer) => {
    const k = JSON.stringify(a);
    if (!seen.has(k)) {
      seen.add(k);
      cands.push(a);
    }
  };
  for (const a of p.actions) push({ kind: 'battle', i: a.i });
  if (p.canM2) push({ kind: 'battle', phase: 'main2' });
  if (p.canEnd) push({ kind: 'battle', phase: 'end' });
  if (cands.length === 1) return base;
  let best = base;
  let bestScore = -Infinity;
  for (let k = 0; k < cands.length && k < (opts.maxCandidates ?? 10); k++) {
    if (k > 1 && opts.deadline !== undefined && performance.now() > opts.deadline) break;
    let s: number;
    try {
      s = rollout(ctx, session.responses, seat, cands[k], mem, { oppActs: false });
    } catch {
      s = -Infinity;
    }
    if (k === 0) s += (opts.prior ?? 2) * 0.15;
    if (s > bestScore) {
      bestScore = s;
      best = cands[k];
    }
  }
  return best;
}
