import cardsJson from '../../cards/data/cards.json' with { type: 'json' };
import { type Card, CPU_DECKS_EXPERT, cpuDeckIds } from '@core-duel/shared';
import { DuelSession, loadCore, type Seat } from '../src/index';
import { makeNodeScriptReader } from '../src/node';
import { botAnswer, newBotMemory, noteIdle, type BotLevel } from '../src/bot';
import { searchIdle, searchChain, searchChoice, searchBattle, loadLearnedEval, type SearchContext } from '../src/search';
import { readFileSync } from 'node:fs';
const learned = process.env.EVAL ? loadLearnedEval(cardsJson as Card[], JSON.parse(readFileSync(process.env.EVAL, 'utf8'))) : undefined;
if (process.env.EVAL && !learned) throw new Error('eval mismatch');
const PRIOR = process.env.PRIOR ? Number(process.env.PRIOR) : undefined;
const cards = cardsJson as Card[]; const byId = new Map(cards.map((c) => [c.id, c])); const byName = new Map(cards.map((c) => [c.name, c.id]));
const decks = Object.fromEntries(CPU_DECKS_EXPERT.map((d) => [d.theme, cpuDeckIds(d, (n) => byName.get(n))]));
const core = await loadCore(); const readScript = makeNodeScriptReader();
const T = process.env.T!; const OPP = process.env.OPP as BotLevel; const N = Number(process.env.N ?? 30); const OFF = Number(process.env.OFF ?? 0);
const HTW = Number(process.env.HTW ?? 0.6); const CHAIN = process.env.CHAIN !== '0'; const HT = HTW > 0;

let w0 = 0, f0 = 0, s0 = 0;
const t0 = performance.now();
for (let gg = OFF * 2; gg < (OFF + N) * 2; gg++) {
  // 같은 시드를 자리만 바꿔 두 번 둔다 (패 운을 지운다)
  const g = gg >> 1; const swap = gg & 1; const T0 = (swap ? 1 : 0) as Seat;
  const levels: BotLevel[] = swap ? [OPP, 'transcend'] : ['transcend', OPP];
  const first = (g % 2) as Seat; const seed: any = [BigInt(g * 7919 + 101), BigInt(g * 31 + 7), 11n, 13n]; const dk: any = [decks[T], decks[T]];
  const s = new DuelSession({ core, cards, readScript, decks: dk, firstSeat: first, seed }); s.setChainMode(0, 'when-possible'); s.setChainMode(1, 'when-possible'); s.start();
  const ctx: SearchContext = { core, cards, byId, readScript, decks: dk, firstSeat: first, seed: s.seed };
  const tctx: SearchContext = { ...ctx, learned };
  const mems = [newBotMemory(levels[0]), newBotMemory(levels[1])]; let steps = 0;
  while (!s.ended && steps < 5000) {
    const p = s.currentPrompt; if (!p) break; const me = p.player; const v = s.buildView(me); const lv = levels[me]; let ans: any = null;
    const deep = lv === 'master' || lv === 'transcend';
    if (deep && !p.retry && p.kind === 'idle' && v.turnPlayer === me) ans = searchIdle(lv === 'transcend' ? tctx : ctx, s, me, mems[me], { refineTop: lv === 'transcend' ? Number(process.env.REFINE ?? 0) : 0, refineWidth: Number(process.env.RW ?? 8), prior: lv === 'transcend' ? PRIOR : undefined, assumeHandTraps: lv === 'transcend' && HT, htWeight: HTW, maxCandidates: 12, deadline: performance.now() + (lv === 'transcend' ? Number(process.env.DL ?? 6000) : 6000) });
    else if (lv === 'transcend' && CHAIN && !p.retry && p.kind === 'chain' && v.turnPlayer !== me && p.options.length) ans = searchChain(tctx, s, me, mems[me], { prior: PRIOR, deadline: performance.now() + 6000 });
    else if (lv === 'transcend' && process.env.CHOICE !== '0' && !p.retry && v.turnPlayer === me && ['select', 'option', 'effectyn', 'yesno'].includes(p.kind)) ans = searchChoice(tctx, s, me, mems[me], { prior: PRIOR, deadline: performance.now() + 6000 });
    else if (lv === 'transcend' && process.env.BATTLE === '1' && !p.retry && p.kind === 'battle' && v.turnPlayer === me) ans = searchBattle(tctx, s, me, mems[me], { prior: PRIOR, deadline: performance.now() + 6000 });
    if (ans) noteIdle(mems[me], p, v, ans); else ans = botAnswer({ prompt: p, view: v, cards: byId, mem: mems[me] });
    s.respond(me, ans, p.id); steps++;
    if (s.buildView(0).turn > 30) { s.forceEnd(0, 'timeout', 'limit'); break; }
  }
  const w = s.duelResult?.winner; s.destroy();
  if (w === T0) { w0++; if (first === T0) f0++; else s0++; }
}
console.log(JSON.stringify({ T, OPP, HTW, CHAIN, N: N * 2, transcendWins: w0, firstWins: f0, secondWins: s0, minutes: +((performance.now() - t0) / 60000).toFixed(1) }));
