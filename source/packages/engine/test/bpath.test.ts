import { describe, expect, it } from 'vitest';
import { duel, type Duel } from './harness';

function noErrors(d: Duel) {
  const errs = [...new Set(d.s.errors.filter((e) => !e.includes('c0.lua')))];
  if (errs.length) console.log('SCRIPT ERRORS:', errs);
  expect(errs).toEqual([]);
}
const lv = (d: Duel, name: string) => d.card(0, 'mzone', name)?.level;

describe('확격보 · 스카이블루 B 소환 경로 (2026-12-18 변경)', () => {
  it('플라워캣 ② 싱크로 소재 → 라우트 레벨 9 소생, 스카이블루 ② 몬스터 파괴 → 끼야 레벨 9 → B 엑시즈 소환', async () => {
    const d = await duel({
      mzone: ['스카이블루 · 확격보', '플라워캣 · 확격보'],
      grave: ['확격보 라우트'],
      extra: ['확격보 · 차덕', '확격보 · 스카이블루 B'],
      deck: ['확격보 끼야', '바이오 코어 H', '바이오 코어 H', '바이오 코어 H'],
    });
    d.passChains();
    d.idle('spsummon', '확격보 · 차덕');
    d.select(['스카이블루 · 확격보', '플라워캣 · 확격보']);
    // 차덕 ①(강제)과 플라워캣 ②(임의)
    for (let i = 0; i < 12 && d.kind() !== 'idle'; i++) {
      const p = d.prompt;
      if (p.kind === 'effectyn') d.yes();
      else if (p.kind === 'chain' && d.canChain('플라워캣 · 확격보')) d.chain('플라워캣 · 확격보');
      else if (p.kind === 'chain') d.chain();
      else if (p.kind === 'select' && p.cards.some((c) => c.code === 100303)) d.select(['확격보 라우트']);
      else if (p.kind === 'select') d.select([d.names(0, 'grave').includes('스카이블루 · 확격보') ? '스카이블루 · 확격보' : '확격보 라우트']);
      else d.auto();
    }
    expect(d.names(0, 'mzone')).toEqual(expect.arrayContaining(['확격보 · 차덕', '확격보 라우트', '스카이블루 · 확격보']));
    expect(lv(d, '확격보 라우트')).toBe(9);

    // 스카이블루 ②: 차덕을 파괴하고 덱에서 끼야, 끼야 레벨 9
    d.idle('activate', '스카이블루 · 확격보', '②');
    d.select(['확격보 · 차덕']);
    for (let i = 0; i < 12 && d.kind() !== 'idle'; i++) {
      const p = d.prompt;
      if (p.kind === 'chain') d.chain();
      else if (p.kind === 'select' && p.cards.some((c) => c.code === 100304)) d.select(['확격보 끼야']);
      else if (p.kind === 'option') d.option('9로');
      else if (p.kind === 'effectyn' || p.kind === 'yesno') d.yes(false);
      else d.auto();
    }
    expect(lv(d, '확격보 끼야')).toBe(9);
    expect(d.names(0, 'mzone')).not.toContain('확격보 · 차덕');

    d.idle('spsummon', '확격보 · 스카이블루 B');
    for (let i = 0; i < 12 && d.kind() !== 'idle'; i++) {
      const p = d.prompt;
      if (p.kind === 'select' || p.kind === 'unselect') {
        if (p.kind === 'unselect' && p.canFinish) d.s.respond(p.player, { kind: 'unselect', i: null }, p.id);
        else if (p.kind === 'unselect') {
          const i2 = p.select.findIndex((c) => c.code === 100303 || c.code === 100304);
          d.s.respond(p.player, { kind: 'unselect', i: i2 }, p.id);
        } else if (!p.cards.some((c) => c.code === 100303 || c.code === 100304)) d.s.respond(p.player, { kind: 'select', picks: [0] }, p.id);
        else d.select(p.cards.filter((c) => c.code === 100303 || c.code === 100304).slice(0, p.max).map((c) => (c.code === 100303 ? '확격보 라우트' : '확격보 끼야')));
      } else if (p.kind === 'chain') d.chain();
      else d.auto();
    }
    expect(d.names(0, 'mzone')).toContain('확격보 · 스카이블루 B');
    expect(d.card(0, 'mzone', '확격보 · 스카이블루 B')?.overlays?.length).toBe(3);
    noErrors(d);
  });
});
