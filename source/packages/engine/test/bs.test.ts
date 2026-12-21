import { describe, expect, it } from 'vitest';
import { duel, type Duel, LOC } from './harness';

/** 유발 효과 발동: 예/아니오 또는 체인 선택지로 나온다 */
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

describe('BS', () => {
  it('스카이블루 • BS ①: 일반 소환 성공 → BS 카드 서치', async () => {
    const d = await duel({ hand: ['스카이블루 • BS'], deck: ['BS 라우트', 'BS 플래닝', '바이오 코어 H'] });
    d.idle('summon', '스카이블루 • BS');
    d.auto();
    trigger(d, '스카이블루 • BS');
    d.select(['BS 라우트']);
    d.passChains();
    expect(d.names(0, 'hand')).toContain('BS 라우트');
    noErrors(d);
  });

  it('스카이블루 • BS ②: 패 1장 버리고 BS 의식 몬스터 서치 / 1턴 1번', async () => {
    const d = await duel({ mzone: ['스카이블루 • BS'], hand: ['바이오 코어 H', '바이오 코어 D'], deck: ['스카이블루 • BC', '스카이블루 • BC'] });
    d.idle('activate', '스카이블루 • BS', '②');
    d.select(['바이오 코어 H']);
    d.passChains();
    d.select(['스카이블루 • BC']);
    expect(d.names(0, 'hand')).toContain('스카이블루 • BC');
    expect(d.names(0, 'grave')).toContain('바이오 코어 H');
    expect(d.canIdle('activate', '스카이블루 • BS', '②')).toBe(false);
    noErrors(d);
  });

  it('스카이블루 • BS ③: 필드에서 묘지로 → 자신을 대상으로 소생, 엔드 페이즈에 파괴', async () => {
    const d = await duel({ mzone: ['스카이블루 • BS'], hand: ['BS 플래닝'], deck: ['바이오 코어 H', '바이오 코어 H'] });
    d.idle('activate', 'BS 플래닝');
    d.select(['스카이블루 • BS']); // 코스트로 파괴
    d.auto();
    // 플래닝 발동 중 체인 기회 → 체인 해결 후 ③ 유발
    for (let i = 0; i < 6 && d.kind() !== 'idle'; i++) {
      if (d.kind() === 'effectyn' || (d.kind() === 'chain' && d.canChain('스카이블루 • BS'))) {
        trigger(d, '스카이블루 • BS');
        if (d.kind() === 'select') d.select(['스카이블루 • BS']);
      } else if (d.kind() === 'chain') d.chain();
      else d.auto();
    }
    expect(d.names(0, 'mzone')).toContain('스카이블루 • BS');
    expect(d.card(0, 'mzone', '스카이블루 • BS')?.pos).toBe(4); // 앞면 수비
    d.phase('end');
    d.passChains();
    expect(d.names(0, 'grave')).toContain('스카이블루 • BS');
    noErrors(d);
  });

  it('플라워캣 • BS: 펜듈럼 효과로 파괴 → "코어" 서치, 이어서 ② BS 마법 서치', async () => {
    const d = await duel({ hand: ['플라워캣 • BS'], deck: ['바이오 코어 A', 'BS 플래닝', '바이오 코어 H'] });
    d.idle('activate', '플라워캣 • BS', '펜듈럼 존에 발동');
    d.auto();
    d.passChains();
    d.idle('activate', '플라워캣 • BS', '"코어" 카드 서치');
    d.passChains();
    d.select(['바이오 코어 A']);
    for (let i = 0; i < 4 && d.kind() !== 'idle'; i++) {
      if (d.kind() === 'select') d.select(['BS 플래닝']);
      else if (d.kind() === 'effectyn' || (d.kind() === 'chain' && d.canChain('플라워캣 • BS'))) trigger(d, '플라워캣 • BS');
      else d.chain();
    }
    expect(d.names(0, 'hand').sort()).toEqual(['BS 플래닝', '바이오 코어 A'].sort());
    noErrors(d);
  });

  it('플라워캣 • BS ①: 일반 소환 → 패의 BS 몬스터 특수 소환', async () => {
    const d = await duel({ hand: ['플라워캣 • BS', 'BS 라우트'] });
    d.idle('summon', '플라워캣 • BS');
    d.auto();
    trigger(d, '플라워캣 • BS');
    d.select(['BS 라우트']);
    d.auto();
    d.passChains();
    expect(d.names(0, 'mzone').sort()).toEqual(['BS 라우트', '플라워캣 • BS'].sort());
    noErrors(d);
  });

  it('BS 라우트 ①: 몬스터가 없으면 특수 소환 / 다른 테마 몬스터가 있으면 불가', async () => {
    const d = await duel({ hand: ['BS 라우트'] });
    expect(d.canIdle('spsummon', 'BS 라우트')).toBe(true);
    const d2 = await duel({ hand: ['BS 라우트'], mzone: ['DH 시은'] });
    expect(d2.canIdle('spsummon', 'BS 라우트')).toBe(false);
  });

  it('BS 라우트 ②: 원래 공격력=수비력 몬스터 서치 후 패 1장 제외', async () => {
    const d = await duel({ mzone: ['BS 라우트'], hand: ['BS 익스플로젼'], deck: ['플라워캣 · DH', '레밍턴 · DH'] });
    d.idle('activate', 'BS 라우트');
    d.passChains();
    const p = d.prompt;
    expect(p.kind === 'select' && p.cards.map((c) => c.code)).toEqual([100202]); // 레밍턴은 2500/1700이라 제외
    d.select(['플라워캣 · DH']);
    d.select(['BS 익스플로젼']);
    expect(d.names(0, 'hand')).toEqual(['플라워캣 · DH']);
    expect(d.names(0, 'banished')).toEqual(['BS 익스플로젼']);
    noErrors(d);
  });

  it('바이오 코어 A ①②: 패에서 특수 소환 → 코어/BS 몬스터 서치', async () => {
    const d = await duel({ hand: ['바이오 코어 A'], deck: ['바이오 코어 D', 'BS 플래닝'] });
    d.idle('spsummon', '바이오 코어 A');
    d.auto();
    trigger(d, '바이오 코어 A');
    d.select(['바이오 코어 D']);
    d.passChains();
    expect(d.names(0, 'hand')).toEqual(['바이오 코어 D']);
    noErrors(d);
  });

  it('BS 벨 싱크로 소환 → ① 서치, 바이오 코어 A ③ 카드명이 다른 코어 소생(효과 무효)', async () => {
    const d = await duel({
      mzone: ['바이오 코어 A', 'BS 라우트'],
      grave: ['바이오 코어 D', '바이오 코어 H'],
      extra: ['BS 벨'],
      deck: ['플라워캣 • BS', '바이오 코어 H'],
    });
    d.idle('spsummon', 'BS 벨');
    d.select(['바이오 코어 A', 'BS 라우트']);
    d.auto();
    d.chain('BS 벨');
    d.chain('바이오 코어 A');
    d.passChains();
    d.select(['바이오 코어 A', '바이오 코어 H', '바이오 코어 D']); // ③ 소생 (A 자신 포함)
    d.auto();
    d.select(['플라워캣 • BS']); // ① 서치
    if (d.kind() === 'effectyn') d.yes(false); // 소생한 A ②는 효과 무효
    d.passChains();
    expect(d.names(0, 'hand')).toContain('플라워캣 • BS');
    const field = d.names(0, 'mzone');
    expect(field).toContain('BS 벨');
    expect(field.filter((n) => n.startsWith('바이오 코어')).length).toBe(3);
    // D는 효과 무효라 수비력 오라가 없다: BS 벨 수비력 그대로
    expect(d.card(0, 'mzone', 'BS 벨')?.def).toBe(1800);
    noErrors(d);
  });

  it('바이오 코어 ADH: 필드의 코어 3장으로 특수 소환 → ① 릴리스로 BC 의식 소환 → BC ② 장착, BS 벨 ② 소생', async () => {
    const d = await duel({
      mzone: ['바이오 코어 A', '바이오 코어 D', '바이오 코어 H', 'BS 벨'],
      hand: ['스카이블루 • BC'],
      extra: ['바이오 코어 ADH'],
    });
    d.idle('spsummon', '바이오 코어 ADH');
    d.select(['바이오 코어 A', '바이오 코어 D', '바이오 코어 H']);
    d.auto();
    d.passChains();
    expect(d.names(0, 'mzone')).toContain('바이오 코어 ADH');
    // 1턴에 1번
    d.idle('activate', '바이오 코어 ADH', '①');
    d.select(['바이오 코어 ADH', 'BS 벨']);
    d.passChains();
    d.select(['스카이블루 • BC']);
    d.auto();
    d.chain('스카이블루 • BC');
    d.chain('BS 벨');
    d.passChains();
    d.select(['바이오 코어 A', '바이오 코어 D', '바이오 코어 H']);
    d.passChains();
    const field = d.names(0, 'mzone');
    expect(field).toContain('스카이블루 • BC');
    expect(field).toContain('BS 벨'); // ② 의식 소재로 묘지 → 소생
    expect(d.names(0, 'szone').filter((n) => n.startsWith('바이오 코어')).length).toBe(3);
    noErrors(d);
  });

  it('바이오 코어 ADH ④: 의식 소재가 된 ADH를 BC ②로 장착 → 장착에서 특수 소환, 상대 카드 1장 파괴 / 1턴 1번', async () => {
    const d = await duel(
      { mzone: ['바이오 코어 A', '바이오 코어 D', '바이오 코어 H', 'BS 벨'], hand: ['스카이블루 • BC'], extra: ['바이오 코어 ADH'] },
      { mzone: ['레밍턴 · DH', '바이오 코어 H'] },
    );
    d.idle('spsummon', '바이오 코어 ADH');
    d.select(['바이오 코어 A', '바이오 코어 D', '바이오 코어 H']);
    d.auto();
    d.passChains();
    d.idle('activate', '바이오 코어 ADH', '①');
    d.select(['바이오 코어 ADH', 'BS 벨']);
    d.passChains();
    d.select(['스카이블루 • BC']);
    d.auto();
    d.chain('스카이블루 • BC');
    d.chain('BS 벨');
    d.passChains();
    d.select(['바이오 코어 ADH', '바이오 코어 A', '바이오 코어 H']);
    d.passChains();
    expect(d.names(0, 'szone')).toContain('바이오 코어 ADH');
    d.idle('activate', '바이오 코어 ADH', '④');
    d.passChains();
    d.select(['레밍턴 · DH']);
    d.passChains();
    expect(d.names(0, 'mzone')).toContain('바이오 코어 ADH');
    expect(d.names(1, 'grave')).toContain('레밍턴 · DH');
    expect(d.names(1, 'mzone')).toEqual(['바이오 코어 H']);
    noErrors(d);
  });

  it('스카이블루 • BC ③: 상대 효과 발동 무효, 그 몬스터를 장착하고 "바이오 코어 A"로 취급', async () => {
    const d = await duel(
      { mzone: ['스카이블루 • BC'] },
      { hand: ['스카이블루 • BS'], deck: ['BS 라우트', '바이오 코어 H'] },
      { first: 1 },
    );
    d.idle('summon', '스카이블루 • BS');
    d.auto();
    trigger(d, '스카이블루 • BS');
    expect(d.prompt.player).toBe(0);
    d.chain('스카이블루 • BC');
    d.passChains();
    expect(d.names(1, 'hand')).not.toContain('BS 라우트');
    // 장착됨 (카드명 변경은 엔진 안에서만 적용되어 화면에는 원래 카드로 보인다)
    expect(d.names(0, 'szone')).toContain('스카이블루 • BS');
    noErrors(d);
  });

  it('바이오 코어 ADH ②: 묘지에서 제외 → 의식 몬스터에 코어 장착 / A ④: 장착에서 특수 소환, 상대 공격력 0', async () => {
    const d = await duel(
      { mzone: ['스카이블루 • BC'], grave: ['바이오 코어 ADH', '바이오 코어 A', '바이오 코어 D'] },
      { mzone: ['레밍턴 · DH'] },
    );
    d.idle('activate', '바이오 코어 ADH', '②');
    d.passChains();
    d.select(['스카이블루 • BC']);
    d.select(['바이오 코어 A', '바이오 코어 D']);
    d.passChains();
    expect(d.names(0, 'szone').sort()).toEqual(['바이오 코어 A', '바이오 코어 D'].sort());
    expect(d.names(0, 'banished')).toEqual(['바이오 코어 ADH']);
    // A ④ (장착 상태의 퀵 효과)
    d.idle('activate', '바이오 코어 A', '④');
    d.passChains();
    d.select(['레밍턴 · DH']);
    d.passChains();
    expect(d.names(0, 'mzone')).toContain('바이오 코어 A');
    expect(d.s.buildView(0).players[1].mzone.find((c) => c)?.atk).toBe(0);
    noErrors(d);
  });

  it('바이오 코어 D ①: 자신 수비력 +1000, 상대 -1000 / ② 릴리스 → 덱의 코어 특수 소환, 관통', async () => {
    const d = await duel({ mzone: ['바이오 코어 D', 'BS 라우트'], deck: ['바이오 코어 H', '바이오 코어 A'] }, { mzone: ['레밍턴 · DH'] });
    expect(d.card(0, 'mzone', 'BS 라우트')?.def).toBe(2400);
    expect(d.s.buildView(0).players[1].mzone.find((c) => c)?.def).toBe(900); // 1700 - 1000 + 레밍턴 ② 200
    d.idle('activate', '바이오 코어 D');
    d.passChains();
    d.select(['바이오 코어 H']);
    d.auto();
    expect(d.names(0, 'mzone')).toContain('바이오 코어 H');
    expect(d.card(0, 'mzone', 'BS 라우트')?.def).toBe(1400);
    noErrors(d);
  });

  it('바이오 코어 H ①: 소환 성공 시 LP 500 회복', async () => {
    const d = await duel({ hand: ['바이오 코어 H'] });
    d.idle('summon', '바이오 코어 H');
    d.auto();
    trigger(d, '바이오 코어 H');
    d.passChains();
    expect(d.lp(0)).toBe(8500);
    noErrors(d);
  });

  it('BS 플래닝: ① 자신 카드 파괴 코스트로 드로우, ② 묘지에서 제외해 같은 이름 서치', async () => {
    const d = await duel({ hand: ['BS 플래닝'], mzone: ['바이오 코어 H'], deck: ['바이오 코어 D', 'BS 플래닝', '바이오 코어 A'] });
    d.idle('activate', 'BS 플래닝');
    d.select(['바이오 코어 H']);
    d.passChains();
    expect(d.names(0, 'hand')).toEqual(['바이오 코어 D']); // 맨 위 카드 드로우
    expect(d.names(0, 'grave').sort()).toEqual(['BS 플래닝', '바이오 코어 H'].sort());
    d.idle('activate', 'BS 플래닝', '②');
    d.passChains();
    d.select(['BS 플래닝']);
    expect(d.names(0, 'hand').sort()).toEqual(['BS 플래닝', '바이오 코어 D'].sort());
    expect(d.names(0, 'banished')).toEqual(['BS 플래닝']);
    noErrors(d);
  });

  it('BS 익스플로젼: LP 차이만큼 상대에게 데미지', async () => {
    const d = await duel({ szone: [{ name: 'BS 익스플로젼', seq: 0, pos: 10 }], deck: ['BS 라우트', '바이오 코어 H'], lp: 3000 }, { lp: 8000 }, { first: 1 });
    for (let i = 0; i < 10; i++) {
      if (d.kind() === 'chain' && d.canChain('BS 익스플로젼')) {
        d.chain('BS 익스플로젼');
        d.select(['BS 라우트']);
        break;
      } else if (d.kind() === 'chain') d.chain();
      else if (d.kind() === 'idle') d.phase('end');
      else d.auto();
    }
    d.passChains();
    expect(d.lp(1)).toBe(3000);
    noErrors(d);
  });

  it('스카이블루 • BC 펜듈럼: 묘지의 "코어" 몬스터도 특수 소환할 수 있다 (효과 무효), 벨로 막을 수 있다', async () => {
    const d = await duel({ hand: ['스카이블루 • BC'], grave: ['바이오 코어 A'], deck: ['바이오 코어 H'] }, { hand: ['벨'] });
    d.idle('activate', '스카이블루 • BC', '펜듈럼 존');
    d.auto();
    d.idle('activate', '스카이블루 • BC', '펜듈럼:');
    // 상대는 묘지에서 특수 소환하는 효과라 벨로 대응할 수 있다
    expect(d.prompt.kind).toBe('chain');
    d.chain();
    d.select(['바이오 코어 A']);
    d.auto();
    expect(d.names(0, 'mzone')).toContain('바이오 코어 A');
    expect(d.names(0, 'hand')).toContain('스카이블루 • BC');
    noErrors(d);
  });

  it('덱에 남은 카드는 자기 화면에만, 순서를 감춘 채(정렬) 보인다', async () => {
    const d = await duel({ deck: ['바이오 코어 H', '바이오 코어 A', '바이오 코어 D'] }, { deck: ['벨', '벨'] });
    const mine = d.s.buildView(0).players;
    expect(mine[0].deckList).toEqual([...mine[0].deckList!].sort((a, b) => a - b));
    expect(mine[0].deckList!.length).toBe(mine[0].deck);
    expect(mine[1].deckList).toBeUndefined();
    expect(d.s.buildView(1).players[0].deckList).toBeUndefined();
  });
});
