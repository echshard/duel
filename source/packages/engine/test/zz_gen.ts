// 학습 데이터 만들기: 어려움 CPU끼리(가끔 보통 섞음) 여러 덱 조합으로 두고, 매 턴이 바뀔 때 양쪽 입장의 특징값과 최종 승자를 기록
import { writeFileSync } from 'node:fs';
import cardsJson from '../../cards/data/cards.json' with { type: 'json' };
import { type Card, CPU_DECKS, CPU_DECKS_EXPERT, cpuDeckIds } from '@core-duel/shared';
import { DuelSession, loadCore, type Seat } from '../src/index';
import { makeNodeScriptReader } from '../src/node';
import { botAnswer, newBotMemory, type BotLevel } from '../src/bot';
import { extractFeatures, featureLength, makeCardIndex } from '../src/features';
const cards = cardsJson as Card[]; const byId = new Map(cards.map((c) => [c.id, c])); const byName = new Map(cards.map((c) => [c.name, c.id]));
const idx = makeCardIndex(cards); const L = featureLength(cards.length);
const pools = [CPU_DECKS, CPU_DECKS_EXPERT].map((set) => set.map((d) => cpuDeckIds(d, (n) => byName.get(n))));
const core = await loadCore(); const readScript = makeNodeScriptReader();
const N = Number(process.env.N ?? 1000); const SEED = Number(process.env.SEED ?? 1); const OUT = process.env.OUT!;
let r = SEED * 2654435761 >>> 0; const rnd = () => ((r = (r * 1664525 + 1013904223) >>> 0) / 4294967296);
const rows: Float32Array[] = []; const labels: number[] = []; const games: number[] = [];
for (let g = 0; g < N; g++) {
  const pool = pools[rnd() < 0.5 ? 0 : 1];
  const dk: any = [pool[Math.floor(rnd() * 3)], pool[Math.floor(rnd() * 3)]];
  const first = (rnd() < 0.5 ? 0 : 1) as Seat;
  const seed: any = [BigInt(Math.floor(rnd() * 1e9)), BigInt(Math.floor(rnd() * 1e9)), BigInt(g), BigInt(SEED)];
  const s = new DuelSession({ core, cards, readScript, decks: dk, firstSeat: first, seed }); s.setChainMode(0, 'when-possible'); s.setChainMode(1, 'when-possible'); s.start();
  const lv = (): BotLevel => (rnd() < 0.15 ? 'normal' : 'hard');
  const mems = [newBotMemory(lv()), newBotMemory(lv())];
  const snaps: { f: Float32Array; seat: Seat }[] = [];
  let lastTurn = 1; let steps = 0;
  while (!s.ended && steps < 5000) {
    const p = s.currentPrompt; if (!p) break;
    const v0 = s.buildView(0);
    if (v0.turn !== lastTurn) {
      lastTurn = v0.turn;
      for (const seat of [0, 1] as Seat[]) { const v = s.buildView(seat); snaps.push({ f: extractFeatures(v, seat, cards, idx, v.turnPlayer === seat), seat }); }
      if (v0.turn > 30) break;
    }
    s.respond(p.player, botAnswer({ prompt: p, view: s.buildView(p.player), cards: byId, mem: mems[p.player] }), p.id); steps++;
  }
  const w = s.duelResult?.winner; s.destroy();
  if (w !== 0 && w !== 1) continue;
  for (const sn of snaps) { rows.push(sn.f); labels.push(sn.seat === w ? 1 : 0); games.push(SEED * 100000 + g); }
  if ((g + 1) % 500 === 0) process.stderr.write(`${g + 1} games, ${rows.length} rows\n`);
}
const X = new Float32Array(rows.length * L); rows.forEach((f, i) => X.set(f, i * L));
writeFileSync(OUT + '.x', Buffer.from(X.buffer)); writeFileSync(OUT + '.y', JSON.stringify({ L, labels, games }));
console.log('rows', rows.length, 'L', L);
