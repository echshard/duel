import { describe, expect, it } from 'vitest';
import { duel, type Duel } from './harness';

import cards from '../../cards/data/cards.json' with { type: 'json' };
const describeName = (code: number) => (cards as { id: number; name: string }[]).find((c) => c.id === code)?.name;
function noErrors(d: Duel) {
  const errs = [...new Set(d.s.errors.filter((e) => !e.includes('c0.lua')))];
  expect(errs).toEqual([]);
}
/** 유발 효과 확인(예/아니오 또는 체인 선택지)에 그 카드가 나오는지 */
function offered(d: Duel, name: string): boolean {
  const p = d.s.currentPrompt;
  if (!p) return false;
  if (p.kind === 'effectyn') return describeName(p.card.code) === name;
  if (p.kind === 'chain') return d.canChain(name);
  return false;
}

describe('무효 처리', () => {
  it('확격보 - 격리: 상대 레밍턴의 지속 효과(공격력 상승)가 턴 종료시까지 사라진다', async () => {
    const d = await duel({ hand: ['확격보 - 격리'] }, { mzone: ['레밍턴 · DH'] });
    expect(d.card(1, 'mzone', '레밍턴 · DH')?.atk).toBe(2700);
    d.passChains();
    d.idle('activate', '확격보 - 격리');
    d.select(['레밍턴 · DH']);
    d.passChains();
    expect(d.card(1, 'mzone', '레밍턴 · DH')?.atk).toBe(2500);
    noErrors(d);
  });

  it('확격보 - 격리: 무효가 된 몬스터는 그 턴에 기동 효과를 쓸 수 없다', async () => {
    const d = await duel({ hand: ['확격보 - 격리'] }, { mzone: ['스카이블루 • BS'], hand: ['바이오 코어 H'], deck: ['스카이블루 • BC'] }, { first: 0 });
    d.passChains();
    d.idle('activate', '확격보 - 격리');
    d.select(['스카이블루 • BS']);
    d.passChains();
    expect(d.view(1).players[1].mzone.find((c) => c)?.disabled ?? true).toBeTruthy();
    noErrors(d);
  });

  it('DH 리벤지: 상대 앞면 카드의 효과 무효', async () => {
    const d = await duel({ hand: ['DH 리벤지'], mzone: ['DH 차덕'] }, { mzone: ['레밍턴 · DH'] });
    d.passChains();
    d.idle('activate', 'DH 리벤지');
    d.auto();
    if (d.kind() === 'option') d.option('효과');
    d.select(['레밍턴 · DH']);
    d.passChains();
    expect(d.card(1, 'mzone', '레밍턴 · DH')?.atk).toBe(2500);
    noErrors(d);
  });

  it('스카이블루 • BC 펜듈럼 ①: 효과가 무효인 채로 소환된 바이오 코어 H는 소환 성공 효과(LP 회복)를 발동하지 못한다', async () => {
    const d = await duel({ hand: ['스카이블루 • BC'], deck: ['바이오 코어 H', '바이오 코어 D'] });
    d.idle('activate', '스카이블루 • BC', '펜듈럼 존에 발동');
    d.passChains();
    d.idle('activate', '스카이블루 • BC', '펜듈럼:');
    d.passChains();
    d.select(['바이오 코어 H']);
    d.auto();
    const lp = d.lp(0);
    expect(offered(d, '바이오 코어 H')).toBe(false);
    d.passChains();
    expect(d.lp(0)).toBe(lp);
    expect(d.names(0, 'mzone')).toContain('바이오 코어 H');
    noErrors(d);
  });

  it('스카이블루 · 확격보 ①: 효과가 무효인 확격보 끼야를 소생하면 끼야 ③ 내성도 사라진다', async () => {
    const d = await duel({ mzone: ['스카이블루 · 확격보'], grave: ['확격보 끼야'] });
    d.idle('activate', '스카이블루 · 확격보', '①');
    d.passChains();
    d.select(['확격보 끼야']);
    d.passChains();
    const kiya = d.view(0).players[0].mzone.find((c) => c && c.code === 100304);
    expect(kiya?.disabled).toBe(true);
    noErrors(d);
  });
});
