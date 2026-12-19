import { expect, test } from 'vitest';
import { duel } from './harness';
test('draw hidden', async () => {
  const d = await duel({ deck: Array(20).fill('DH 차덕') }, { deck: Array(20).fill('DH 시은') });
  d.s.stateFor(0); d.s.stateFor(1);
  const p: any = d.s.currentPrompt;
  d.s.respond(p.player, { kind: 'idle', phase: 'end' }, p.id);
  const e0 = d.s.stateFor(0, { keepEvents: true }).events.filter((e: any) => e.t === 'draw');
  const e1 = d.s.stateFor(1).events.filter((e: any) => e.t === 'draw');
  console.log(JSON.stringify(e0), JSON.stringify(e1));
  for (const e of e0 as any[]) if (e.seat === 1) expect(e.codes.every((c: number) => c === 0)).toBe(true);
  for (const e of e1 as any[]) if (e.seat === 0) expect(e.codes.every((c: number) => c === 0)).toBe(true);
});
