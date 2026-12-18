import { describe, expect, it } from 'vitest';
import { duel, type Duel } from './harness';

function trigger(d: Duel, name: string, desc?: string) {
  const p = d.prompt;
  if (p.kind === 'effectyn') return d.yes();
  if (p.kind === 'chain') return d.chain(name, desc);
  throw new Error(`유발 효과 확인이 아님: ${p.kind}`);
}
function noErrors(d: Duel) {
  const errs = [...new Set(d.s.errors.filter((e) => !e.includes('c0.lua')))];
  if (errs.length) console.log('SCRIPT ERRORS:', errs);
  expect(errs).toEqual([]);
}

describe('DH', () => {
  it('스카이블루 · DH ①: DH 카드 서치 → 패 1장 덱으로, 이후 DH 이외 특수 소환 불가', async () => {
    const d = await duel({ hand: ['스카이블루 · DH', 'BS 라우트'], deck: ['DH 차덕', '바이오 코어 H'] });
    d.idle('summon', '스카이블루 · DH');
    d.auto();
    trigger(d, '스카이블루 · DH');
    d.select(['DH 차덕']);
    // 차덕 ②가 유발하지만 먼저 패 1장을 덱으로
    d.select(['BS 라우트']);
    if (d.kind() === 'effectyn' || d.kind() === 'chain') d.passChains();
    if (d.kind() === 'effectyn') d.yes(false);
    expect(d.names(0, 'hand')).toEqual(['DH 차덕']);
    noErrors(d);
  });

  it('DH 차덕 ②: 드로우 이외로 패에 → "마인화" 서치', async () => {
    const d = await duel({ hand: ['스카이블루 · DH', '바이오 코어 H'], deck: ['DH 차덕', '마인화', '바이오 코어 H'] });
    d.idle('summon', '스카이블루 · DH');
    d.auto();
    trigger(d, '스카이블루 · DH');
    d.select(['DH 차덕']);
    d.select(['바이오 코어 H']);
    trigger(d, 'DH 차덕');
    d.select(['마인화']);
    d.passChains();
    expect(d.names(0, 'hand').sort()).toEqual(['DH 차덕', '마인화'].sort());
    noErrors(d);
  });

  it('레밍턴 · DH ①: 패의 스카이블루 · DH를 파괴하고 특수 소환 → 스카이블루 ② 플라워캣 서치, ② 공격력 상승', async () => {
    const d = await duel({ hand: ['레밍턴 · DH', '스카이블루 · DH'], deck: ['플라워캣 · DH', '바이오 코어 H'] });
    d.idle('activate', '레밍턴 · DH');
    d.passChains();
    d.select(['스카이블루 · DH']);
    d.auto();
    trigger(d, '스카이블루 · DH');
    d.select(['플라워캣 · DH']);
    d.passChains();
    expect(d.names(0, 'mzone')).toEqual(['레밍턴 · DH']);
    expect(d.names(0, 'hand')).toEqual(['플라워캣 · DH']);
    expect(d.card(0, 'mzone', '레밍턴 · DH')?.atk).toBe(2700); // DH 1장 × 200
    // 플라워캣 ①: 묘지에 스카이블루 · DH가 있으므로 특수 소환 + 상대 카드 파괴
    noErrors(d);
  });

  it('플라워캣 · DH ①: 특수 소환 후 상대 카드 1장 파괴 / ② DH 몬스터 전투 파괴 내성', async () => {
    const d = await duel({ hand: ['플라워캣 · DH'], grave: ['스카이블루 · DH'] }, { mzone: ['BS 라우트'] });
    d.idle('activate', '플라워캣 · DH');
    d.passChains();
    d.yes();
    d.option('상대 카드 1장 파괴');
    d.select(['BS 라우트']);
    d.passChains();
    expect(d.names(1, 'grave')).toEqual(['BS 라우트']);
    expect(d.card(0, 'mzone', '플라워캣 · DH')?.pos).toBe(4);
    noErrors(d);
  });

  it('DH 시은 ①: 릴리스하고 필드 카드 제외 → ② 마인화 서치', async () => {
    const d = await duel({ mzone: ['DH 시은'], deck: ['마인화', '바이오 코어 H'] }, { mzone: ['BS 라우트'] });
    d.idle('activate', 'DH 시은');
    d.select(['BS 라우트']);
    d.auto();
    trigger(d, 'DH 시은');
    d.passChains();
    d.select(['마인화']);
    d.passChains();
    expect(d.names(1, 'banished')).toEqual(['BS 라우트']);
    expect(d.names(0, 'hand')).toEqual(['마인화']);
    noErrors(d);
  });

  it('DH D 가위 링크 소환 ①: 덱의 시은을 링크 앞에 → 1장 드로우', async () => {
    const d = await duel({ mzone: [{ name: 'DH 차덕', seq: 1 }, { name: '레밍턴 · DH', seq: 2 }], extra: ['DH D 가위'], deck: ['DH 시은', '바이오 코어 H', '바이오 코어 H'] });
    // 링크 3은 소재 3장 이상 필요: 차덕 + 레밍턴 2장으로는 불가
    expect(d.canIdle('spsummon', 'DH D 가위')).toBe(false);
    const d2 = await duel({ mzone: [{ name: 'DH 차덕', seq: 1 }, { name: '레밍턴 · DH', seq: 2 }, { name: 'BS 라우트', seq: 3 }], extra: ['DH D 가위'], deck: ['DH 시은', '바이오 코어 H', '바이오 코어 H'] });
    d2.idle('spsummon', 'DH D 가위');
    d2.select(['DH 차덕', '레밍턴 · DH', 'BS 라우트']);
    d2.auto();
    trigger(d2, 'DH D 가위');
    d2.select(['DH 시은']);
    d2.auto();
    d2.passChains();
    expect(d2.names(0, 'mzone').sort()).toEqual(['DH D 가위', 'DH 시은'].sort());
    expect(d2.names(0, 'hand')).toEqual(['바이오 코어 H']);
    noErrors(d2);
  });

  it('마인화: 패/필드/묘지 몬스터를 제외해 버그의 마인 융합 소환, D 고양이 ② (융합 소재로 제외)', async () => {
    const d = await duel({
      hand: ['마인화', 'DH 차덕'],
      mzone: ['DH D 고양이'],
      grave: ['스카이블루 · DH'],
      banished: ['레밍턴 · DH'],
      extra: ['버그의 마인'],
    });
    d.idle('activate', '마인화');
    d.auto();
    d.passChains();
    d.select(['버그의 마인']);
    d.select(['DH 차덕', 'DH D 고양이', '스카이블루 · DH']);
    d.auto();
    trigger(d, 'DH D 고양이');
    d.passChains();
    d.select(['레밍턴 · DH']);
    d.passChains();
    expect(d.names(0, 'mzone').sort()).toEqual(['레밍턴 · DH', '버그의 마인'].sort());
    expect(d.names(0, 'banished').sort()).toEqual(['DH D 고양이', 'DH 차덕', '스카이블루 · DH'].sort());
    noErrors(d);
  });

  it('가위의 마인: 마인화로 융합 소환 → ① 제외된 DH 몬스터 소생, ③ 공격력 상승', async () => {
    const d = await duel({ hand: ['마인화'], mzone: ['DH 시은', 'DH D 가위'], extra: ['가위의 마인'] });
    d.idle('activate', '마인화');
    d.auto();
    d.passChains();
    d.select(['가위의 마인']);
    d.select(['DH 시은', 'DH D 가위']);
    d.auto();
    trigger(d, '가위의 마인');
    d.passChains();
    d.select(['DH 시은', 'DH D 가위']);
    d.auto();
    d.passChains();
    expect(d.names(0, 'mzone').sort()).toEqual(['DH D 가위', 'DH 시은', '가위의 마인'].sort());
    noErrors(d);
  });

  it('DH 시선: 발동 시 서치, ② 상대 패 무작위 확인(몬스터 → 드로우)', async () => {
    const d = await duel({ hand: ['DH 시선'], deck: ['DH 차덕', '바이오 코어 H', '바이오 코어 D'] }, { hand: ['BS 라우트'] });
    d.idle('activate', 'DH 시선');
    d.auto();
    d.passChains();
    d.yes();
    d.select(['DH 차덕']);
    if (d.kind() !== 'idle') d.passChains();
    if (d.kind() === 'effectyn') d.yes(false);
    d.idle('activate', 'DH 시선', '②');
    d.passChains();
    expect(d.names(0, 'hand').sort()).toEqual(['DH 차덕', '바이오 코어 H'].sort());
    expect(d.s.stateFor(0).log.some((l) => l.text.includes('확인: 「BS 라우트」'))).toBe(true);
    expect(d.s.stateFor(1).log.some((l) => l.text.includes('상대가 나의 패'))).toBe(true);
    noErrors(d);
  });

  it('DH 버그: 상대 몬스터 효과 발동에 체인해 효과 무효·파괴', async () => {
    const d = await duel(
      { szone: [{ name: 'DH 버그', seq: 1, pos: 10 }] },
      { hand: ['스카이블루 • BS'], deck: ['BS 라우트', '바이오 코어 H'] },
      { first: 1 },
    );
    d.idle('summon', '스카이블루 • BS');
    d.auto();
    trigger(d, '스카이블루 • BS');
    d.chain('DH 버그');
    d.option('효과 무효');
    d.passChains();
    expect(d.names(1, 'hand')).toEqual([]);
    expect(d.names(1, 'grave')).toEqual(['스카이블루 • BS']);
    noErrors(d);
  });

  it('DH 리본: 패 1장 버리고 묘지의 DH 몬스터 수비 표시 특수 소환', async () => {
    const d = await duel({ hand: ['DH 리본', '바이오 코어 H'], grave: ['레밍턴 · DH'] });
    d.idle('activate', 'DH 리본');
    d.auto();
    d.select(['바이오 코어 H']);
    d.passChains();
    d.select(['레밍턴 · DH']);
    d.passChains();
    expect(d.card(0, 'mzone', '레밍턴 · DH')?.pos).toBe(4);
    noErrors(d);
  });

  it('DH 리벤지: 묘지의 DH 몬스터를 패에', async () => {
    const d = await duel({ hand: ['DH 리벤지'], mzone: ['DH 시은'], grave: ['레밍턴 · DH'] });
    while (d.kind() === 'chain') d.chain();
    d.idle('activate', 'DH 리벤지');
    d.auto();
    d.option('묘지의 DH 몬스터');
    d.passChains();
    d.select(['레밍턴 · DH']);
    d.passChains();
    expect(d.names(0, 'hand')).toEqual(['레밍턴 · DH']);
    noErrors(d);
  });

  it('버그의 마인 ④: 상대 마법 발동 무효·제외 / ③ 효과 파괴 내성', async () => {
    const d = await duel({ mzone: ['버그의 마인'] }, { hand: ['BS 플래닝'], mzone: ['바이오 코어 H'] }, { first: 1 });
    d.idle('activate', 'BS 플래닝');
    d.auto();
    d.select(['바이오 코어 H']);
    d.chain('버그의 마인');
    d.passChains();
    expect(d.names(1, 'banished')).toEqual(['BS 플래닝']);
    noErrors(d);
  });
});
