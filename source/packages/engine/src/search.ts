// 극상 CPU: 자기 차례의 행동을 고를 때, 고를 수 있는 행동마다 게임을 복제(같은 시드 + 지금까지의 응답 재생)해서
// 그 행동을 둔 뒤 차례가 끝날 때까지 어려움 CPU로 이어서 두어 보고, 끝난 필드를 점수로 매겨 가장 좋은 행동을 고른다.
// 복제한 게임에서 상대는 아무것도 하지 않는다(체인하지 않음) → 상대 패를 엿보지 않는다.
import type { Card } from '@core-duel/shared';
import { botAnswer, newBotMemory, noteIdle, type BotMemory } from './bot';
import type { Answer, CardView, DuelView, PlayerView, Prompt, Seat } from './protocol';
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
}

export interface SearchOptions {
  /** 한 번에 해 보는 행동 수 */
  maxCandidates?: number;
  /** 이 시각(performance.now 기준)을 넘기면 남은 후보는 건너뛴다 */
  deadline?: number;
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

/** 복제한 판에서 answer를 둔 뒤 이번 차례 끝까지 이어 두고 점수를 매긴다 */
function rollout(ctx: SearchContext, responses: ReplayEntry[], seat: Seat, answer: Answer, mem: BotMemory): number {
  const sim = cloneSession(ctx, responses);
  try {
    const p0 = sim.currentPrompt;
    if (!p0 || p0.player !== seat) return -Infinity;
    const turn = sim.buildView(seat).turn;
    // 실제로 둘 때처럼 이 행동을 기억에 남긴 뒤 이어 둔다 (다음 선택들이 마지막에 쓴 카드를 보고 고른다)
    const myMem = cloneMem(mem);
    noteIdle(myMem, p0, sim.buildView(seat), answer);
    if (sim.respond(seat, answer, p0.id)) return -Infinity;
    const opMem = newBotMemory('hard');
    let last = -1;
    let same = 0;
    for (let i = 0; i < 700 && !sim.ended; i++) {
      const p = sim.currentPrompt;
      if (!p) break;
      const v = sim.buildView(p.player);
      if (v.turn !== turn) break;
      same = p.id === last ? same + 1 : 0;
      last = p.id;
      if (same > 12) break;
      const a: Answer = p.player === seat ? botAnswer({ prompt: p, view: v, cards: ctx.byId, mem: myMem }) : p.kind === 'chain' ? { kind: 'chain', i: null } : botAnswer({ prompt: p, view: v, cards: ctx.byId, mem: opMem });
      sim.respond(p.player, a, p.id);
    }
    return evaluate(sim.buildView(seat), seat, ctx.byId, sim.ended ? sim.duelResult?.winner ?? null : undefined);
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

  let best = base;
  let bestScore = -Infinity;
  for (let k = 0; k < cands.length && k < max; k++) {
    if (k > 1 && opts.deadline && performance.now() > opts.deadline) break;
    let s: number;
    try {
      s = rollout(ctx, responses, seat, cands[k], mem);
    } catch {
      s = -Infinity;
    }
    // 어려움 CPU의 선택을 기본으로, 확실히 나을 때만 바꾼다
    if (k === 0) s += 0.3;
    if (opts.debug) {
      const a = cands[k];
      const act = a.kind === 'idle' && 'i' in a ? p.actions.find((x) => x.i === a.i) : null;
      opts.debug(act ? `${act.act} ${ctx.byId.get(act.card.code)?.name} ${act.card.desc ?? ''}` : JSON.stringify(a), s, k === 0);
    }
    if (s > bestScore) {
      bestScore = s;
      best = cands[k];
    }
  }
  return best;
}
