import { expect, it } from 'vitest';
import { duel, CARDS } from './harness';
import type { Card } from '@core-duel/shared';

// 40장 모두 스크립트가 오류 없이 불러와지는지
it('모든 카드 스크립트 로드', async () => {
  const isExtra = (c: Card) => c.types.some((t) => ['fusion', 'synchro', 'xyz', 'link'].includes(t));
  const main = CARDS.filter((c) => !isExtra(c)).map((c) => c.name);
  const extra = CARDS.filter(isExtra).map((c) => c.name);
  const d = await duel({ hand: main.slice(0, 15), grave: main.slice(15), extra, deck: main }, { hand: main.slice(0, 5), deck: main });
  const errs = [...new Set(d.s.errors)];
  if (errs.length) console.log(errs);
  expect(errs).toEqual([]);
});
