// 테마·난이도별 CPU 대전: node --no-warnings --import tsx packages/engine/test/botleague.ts [판 수]
import cardsJson from '../../cards/data/cards.json' with { type: 'json' };
import { type Card, CPU_DECKS, cpuDeckIds } from '@core-duel/shared';
import { DuelSession, loadCore, type Seat } from '../src/index';
import { makeNodeScriptReader } from '../src/node';
import { botAnswer, newBotMemory, type BotLevel } from '../src/bot';

const cards = cardsJson as Card[];
const byId = new Map(cards.map((c) => [c.id, c]));
const byName = new Map(cards.map((c) => [c.name, c.id]));
const decks = Object.fromEntries(CPU_DECKS.map((d) => [d.theme, cpuDeckIds(d, (n) => byName.get(n))]));
const core = await loadCore();
const readScript = makeNodeScriptReader();
const G = Number(process.argv[2] ?? 6);
const table = new Map<string, { w: number; l: number }>();
const errors = new Map<string, number>();
let stuck = 0;
const play = (t0: string, l0: BotLevel, t1: string, l1: BotLevel, g: number) => {
  const s = new DuelSession({ core, cards, readScript, decks: [decks[t0], decks[t1]] as any, firstSeat: (g % 2) as Seat, seed: [BigInt(g * 7 + 1), 3n, 5n, 7n] as any });
  s.setChainMode(0, 'when-possible');
  s.setChainMode(1, 'when-possible');
  s.start();
  const mems = [newBotMemory(l0), newBotMemory(l1)];
  let steps = 0, attempt = 0, last = -1;
  while (!s.ended && steps < 4000) {
    const p = s.currentPrompt;
    if (!p) break;
    attempt = p.id === last || p.retry ? attempt + 1 : 0;
    last = p.id;
    if (attempt > 15) { stuck++; s.forceEnd(p.player, 'timeout', 'stuck'); break; }
    s.respond(p.player, botAnswer({ prompt: p, view: s.buildView(p.player), cards: byId, mem: mems[p.player] }), p.id);
    steps++;
    if (s.buildView(0).turn > 30) { s.forceEnd(0, 'timeout', 'turn limit'); break; }
  }
  for (const e of s.errors) { const k = e.replace(/\s+/g, ' ').slice(0, 160); errors.set(k, (errors.get(k) ?? 0) + 1); }
  const w = s.duelResult?.winner;
  s.destroy();
  return w;
};
const rec = (k: string, win: boolean) => { const r = table.get(k) ?? { w: 0, l: 0 }; win ? r.w++ : r.l++; table.set(k, r); };
const themes = ['확격보', 'BS', 'DH'];
for (const a of themes) for (const b of themes) if (a < b) for (let g = 0; g < G; g++) {
  const w = play(a, 'hard', b, 'hard', g);
  rec(`${a} vs ${b} (어려움)`, w === 0);
  process.stderr.write('.');
}
for (const t of themes) for (let g = 0; g < G; g++) {
  const w = play(t, 'hard', t, 'easy', g);
  rec(`${t}: 어려움 vs 쉬움`, w === 0);
  const w2 = play(t, 'normal', t, 'easy', g + 100);
  rec(`${t}: 보통 vs 쉬움`, w2 === 0);
  process.stderr.write('.');
}
console.log();
for (const [k, r] of table) console.log(`${k}: 앞쪽 ${r.w}승 ${r.l}패`);
console.log('오류', [...errors].slice(0, 6), '멈춤', stuck);
