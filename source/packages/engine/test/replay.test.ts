import { expect, test } from 'vitest';
import cardsJson from '../../cards/data/cards.json' with { type: 'json' };
import { type Card, CPU_DECKS, cpuDeckIds } from '@core-duel/shared';
import { DuelSession, loadCore, type Seat } from '../src/index';
import { makeNodeScriptReader } from '../src/node';
import { botAnswer, newBotMemory } from '../src/bot';

const cards = cardsJson as Card[];
const byId = new Map(cards.map((c) => [c.id, c]));
const byName = new Map(cards.map((c) => [c.name, c.id]));

test('리플레이: 기록한 응답으로 다시 두면 똑같은 결과가 나온다 (체인 확인 설정이 달라도)', async () => {
  const core = await loadCore();
  const readScript = makeNodeScriptReader();
  const decks = [cpuDeckIds(CPU_DECKS[0], (n) => byName.get(n)), cpuDeckIds(CPU_DECKS[1], (n) => byName.get(n))] as [any, any];
  const seed: [bigint, bigint, bigint, bigint] = [11n, 22n, 33n, 44n];
  const a = new DuelSession({ core, cards, readScript, decks, firstSeat: 0, seed });
  a.setChainMode(0, 'when-possible');
  a.setChainMode(1, 'auto');
  a.start();
  const mems = [newBotMemory('hard'), newBotMemory('normal')];
  for (let i = 0; i < 3000 && !a.ended; i++) {
    const p = a.currentPrompt;
    if (!p) break;
    a.respond(p.player, botAnswer({ prompt: p, view: a.buildView(p.player), cards: byId, mem: mems[p.player] }), p.id);
    if (a.buildView(0).turn > 12) a.forceEnd(0, 'timeout', 'limit');
  }
  const snap = (s: DuelSession) => {
    const v = s.buildView(0);
    return { turn: v.turn, lp: v.players.map((p) => p.lp), m0: v.players[0].mzone.map((c) => c?.code ?? 0), m1: s.buildView(1).players[1].mzone.map((c) => c?.code ?? 0), g: v.players.map((p) => p.grave.length) };
  };
  const before = snap(a);
  const rec = a.responses.slice();
  expect(rec.length).toBeGreaterThan(20);

  const b = new DuelSession({ core, cards, readScript, decks, firstSeat: 0, seed, replay: rec });
  b.setChainMode(0, 'always');
  b.setChainMode(1, 'always');
  b.start();
  let n = 0;
  while (b.replayStep()) n++;
  expect(b.errors.filter((e) => e.includes('리플레이'))).toEqual([]);
  // 강제 종료한 판이면 마지막 상태가 같아야 하고, 정상 종료면 승자도 같아야 한다
  expect(snap(b)).toEqual(before);
  if (!a.duelResult || a.duelResult.reason !== 'timeout') expect(b.duelResult?.winner).toBe(a.duelResult?.winner);
  void n;
  a.destroy();
  b.destroy();
});
void (0 as unknown as Seat);
