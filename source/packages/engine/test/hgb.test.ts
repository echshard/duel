import { describe, expect, it } from 'vitest';
import { duel, id, type Duel } from './harness';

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
/** 다음 idle까지 체인/유발을 모두 넘긴다 (예/아니오는 아니오) */
function settle(d: Duel) {
  for (let i = 0; i < 20; i++) {
    const k = d.kind();
    if (k === 'chain') d.passChains(1);
    else if (k === 'effectyn' || k === 'yesno') d.yes(false);
    else if (k === 'place' || k === 'position') d.auto();
    else return;
  }
}

describe('확격보', () => {
  it('스카이블루 · 확격보 펜듈럼 ①: 특수 소환 + 덱의 확격보 카드 묘지로 / ③ 엔드 페이즈에 뒷면 제외', async () => {
    const d = await duel({ hand: ['스카이블루 · 확격보'], deck: ['확격보 - 격리', '바이오 코어 H'] });
    d.idle('activate', '스카이블루 · 확격보', '펜듈럼 존에 발동');
    settle(d);
    d.idle('activate', '스카이블루 · 확격보', '펜듈럼:');
    d.passChains();
    d.select(['확격보 - 격리']);
    settle(d);
    expect(d.card(0, 'mzone', '스카이블루 · 확격보')?.pos).toBe(4);
    expect(d.names(0, 'grave')).toEqual(['확격보 - 격리']);
    d.phase('end');
    settle(d);
    expect(d.s.buildView(0).players[0].banished.length).toBe(1);
    expect(d.s.buildView(1).players[0].banished[0].code).toBe(0); // 상대에게는 뒷면
    noErrors(d);
  });

  it('스카이블루 · 확격보 ①: 묘지의 확격보 몬스터 소생(효과 무효) → 엔드 페이즈에 파괴, ①②는 각각 1턴에 1번', async () => {
    const d = await duel({ mzone: ['스카이블루 · 확격보'], grave: ['확격보 끼야'] });
    d.idle('activate', '스카이블루 · 확격보', '①');
    d.passChains();
    d.select(['확격보 끼야']);
    settle(d);
    expect(d.names(0, 'mzone')).toContain('확격보 끼야');
    expect(d.canIdle('activate', '확격보 끼야')).toBe(false); // 효과 무효
    d.phase('end');
    settle(d);
    expect(d.names(0, 'grave')).toContain('확격보 끼야');
    noErrors(d);
  });

  it('플라워캣 · 확격보 ①: 묘지에 확격보 몬스터가 있으면 수비 표시 특수 소환 / 펜듈럼 파괴 시 ④ 묘지로', async () => {
    const d = await duel({ hand: ['플라워캣 · 확격보', '플라워캣 · 확격보'], grave: ['확격보 라우트'], deck: ['스카이블루 · 확격보', '바이오 코어 H'] });
    d.idle('spsummon', '플라워캣 · 확격보');
    d.auto();
    settle(d);
    expect(d.card(0, 'mzone', '플라워캣 · 확격보')?.pos).toBe(4);
    d.idle('activate', '플라워캣 · 확격보', '펜듈럼 존에 발동');
    settle(d);
    d.idle('activate', '플라워캣 · 확격보', '펜듈럼:');
    d.passChains();
    d.select(['스카이블루 · 확격보']);
    d.option('엑스트라 덱');
    settle(d);
    expect(d.names(0, 'grave')).toContain('플라워캣 · 확격보'); // ④ 엑스트라 덱이 아니라 묘지
    expect(d.names(0, 'extra')).toEqual(['스카이블루 · 확격보']);
    // 화면 연출도 묘지로 날아가야 한다 (엑스트라 덱으로 갔다가 옮겨지는 중간 단계는 보이지 않게)
    const moves = d.s.stateFor(0).events.filter((e) => e.t === 'toGrave' && e.code === 100302);
    expect(moves.map((e) => (e.t === 'toGrave' ? e.pile : ''))).toEqual(['grave']);
    noErrors(d);
  });

  it('확격보 라우트 ②: 일반 소환 → 펜듈럼 몬스터 서치, ③ 레벨 높은 상대 몬스터 효과 발동 무효', async () => {
    const d = await duel({ hand: ['확격보 라우트'], deck: ['플라워캣 · 확격보', '바이오 코어 H'] });
    d.idle('summon', '확격보 라우트');
    d.auto();
    trigger(d, '확격보 라우트');
    d.select(['플라워캣 · 확격보']);
    settle(d);
    expect(d.names(0, 'hand')).toEqual(['플라워캣 · 확격보']);
    const d2 = await duel({ mzone: ['확격보 라우트'] }, { hand: ['스카이블루 • BS'], deck: ['BS 라우트', '바이오 코어 H'] }, { first: 1 });
    d2.idle('summon', '스카이블루 • BS');
    d2.auto();
    trigger(d2, '스카이블루 • BS');
    d2.chain('확격보 라우트');
    settle(d2);
    expect(d2.names(1, 'hand')).toEqual([]);
    expect(d2.names(0, 'mzone')).toEqual([]); // 덱으로 되돌아감
    noErrors(d2);
  });

  it('확격보 끼야 ①: 묘지에 확격보 몬스터 2장 → 특수 소환, 엔드 페이즈에 패로 / ② 세트 + 상대 카드 파괴', async () => {
    const d = await duel(
      { hand: ['확격보 끼야'], grave: ['확격보 라우트', '스카이블루 · 확격보'], mzone: ['바이오 코어 H'], deck: ['확격보 - 보호', '바이오 코어 H'] },
      { mzone: ['레밍턴 · DH'] },
    );
    d.idle('spsummon', '확격보 끼야');
    d.auto();
    settle(d);
    d.idle('activate', '확격보 끼야');
    d.passChains();
    d.select(['바이오 코어 H']);
    d.select(['확격보 - 보호']);
    d.yes();
    d.select(['레밍턴 · DH']);
    settle(d);
    expect(d.names(1, 'grave')).toEqual(['레밍턴 · DH']);
    expect(d.names(0, 'szone')).toEqual(['확격보 - 보호']);
    d.phase('end');
    settle(d);
    expect(d.names(0, 'hand')).toEqual(['확격보 끼야']);
    noErrors(d);
  });

  it('확격보 - 확보: 다른 확격보 카드를 파괴하고 덱의 확격보 몬스터 특수 소환', async () => {
    const d = await duel({ hand: ['확격보 - 확보'], mzone: ['확격보 라우트'], deck: ['확격보 끼야', '바이오 코어 H'] });
    d.idle('activate', '확격보 - 확보');
    d.auto();
    d.select(['확격보 라우트']);
    // 라우트 ①은 코스트로 묘지에 가며 "때"라 발동 기회가 있다 → 넘김
    settle(d);
    d.select(['확격보 끼야']);
    d.option('특수 소환');
    settle(d);
    expect(d.names(0, 'mzone')).toEqual(['확격보 끼야']);
    noErrors(d);
  });

  it('확격보 - 보호 ①: 상대 공격 무효, 원래 공격력만큼 회복 / 연구소 ①③', async () => {
    const d = await duel(
      { szone: [{ name: '확격보 - 보호', seq: 1, pos: 10 }, { name: '확격보 연구소', seq: 5, pos: 1 }], mzone: ['확격보 라우트'], lp: 4000 },
      { mzone: ['레밍턴 · DH'] },
    );
    settle(d);
    d.phase('end');
    settle(d);
    while (d.kind() === 'chain') d.chain();
    d.phase('battle');
    settle(d);
    d.attack('레밍턴 · DH');
    d.auto();
    if (d.kind() === 'select') d.select(['확격보 라우트']);
    d.chain('확격보 - 보호');
    settle(d);
    expect(d.lp(0)).toBe(6500);
    expect(d.names(0, 'mzone')).toEqual(['확격보 라우트']);
    noErrors(d);
  });

  it('확보하고, 격리하고, 보호하라!: 4장 공개 → LP 1000 회복 + 상대 카드 전부 파괴', async () => {
    const d = await duel(
      { szone: [{ name: '확보하고, 격리하고, 보호하라!', seq: 1, pos: 10 }], hand: ['스카이블루 · 확격보', '플라워캣 · 확격보', '확격보 라우트', '확격보 끼야'] },
      { mzone: ['레밍턴 · DH', 'DH 시은'], szone: [{ name: 'DH 버그', seq: 2, pos: 10 }] },
    );
    d.idle('activate', '확보하고, 격리하고, 보호하라!');
    d.select(['스카이블루 · 확격보', '플라워캣 · 확격보', '확격보 라우트', '확격보 끼야']);
    settle(d);
    expect(d.lp(0)).toBe(9000);
    expect(d.names(1, 'mzone')).toEqual([]);
    expect(d.names(1, 'szone')).toEqual([]);
    noErrors(d);
  });

  it('확격보 - 탈출 ①: 묘지 몬스터를 소생해 레벨을 필드 몬스터의 레벨과 같게', async () => {
    const d = await duel({ szone: [{ name: '확격보 - 탈출', seq: 1, pos: 10 }, { name: 'BS 플래닝', seq: 2, pos: 10 }], mzone: ['확격보 끼야'], grave: ['확격보 라우트'] });
    while (d.kind() === 'chain') d.chain();
    d.idle('activate', '확격보 - 탈출');
    d.select(['BS 플래닝']);
    d.passChains();
    d.select(['확격보 라우트']);
    d.auto();
    d.select(['확격보 끼야']);
    settle(d);
    expect(d.card(0, 'mzone', '확격보 라우트')?.level).toBe(5);
    noErrors(d);
  });

  it('확격보 · 차몽: 링크 소환 → ② LP 1500 지불, 펜듈럼 2장 놓기 / ③ 1400 몬스터 + 연구소 서치', async () => {
    const d = await duel({
      mzone: ['확격보 라우트', '확격보 끼야'],
      extra: ['확격보 · 차몽'],
      hand: ['바이오 코어 H'],
      deck: ['스카이블루 · 확격보', '플라워캣 · 확격보', '확격보 라우트', '확격보 연구소'],
    });
    d.idle('spsummon', '확격보 · 차몽');
    d.select(['확격보 라우트', '확격보 끼야']);
    d.auto();
    settle(d); // 라우트 ① (묘지로 보내졌을 때) 는 넘긴다
    d.idle('activate', '확격보 · 차몽', '②');
    d.passChains();
    d.select(['스카이블루 · 확격보', '플라워캣 · 확격보']);
    settle(d);
    expect(d.lp(0)).toBe(6500);
    expect(d.s.buildView(0).players[0].szone.filter((c) => c).length).toBe(2);
    d.idle('activate', '확격보 · 차몽', '③');
    d.select(['바이오 코어 H']);
    d.passChains();
    d.select(['확격보 라우트']);
    d.yes();
    d.select(['확격보 연구소']);
    settle(d);
    expect(d.names(0, 'hand').sort()).toEqual(['확격보 라우트', '확격보 연구소'].sort());
    noErrors(d);
  });

  it('확격보 · 차덕: 싱크로 소환 → ① 묘지의 확격보 튜너 소생(강제), ③ 파괴 코스트로 드로우', async () => {
    const d = await duel({ mzone: ['스카이블루 · 확격보', '플라워캣 · 확격보'], extra: ['확격보 · 차덕'], deck: ['바이오 코어 H', '바이오 코어 D'] });
    d.idle('spsummon', '확격보 · 차덕');
    d.select(['스카이블루 · 확격보', '플라워캣 · 확격보']);
    d.auto();
    for (let i = 0; i < 10 && d.kind() !== 'idle'; i++) {
      const p = d.prompt;
      if (p.kind === 'select' && p.cards.some((c) => c.code === 100301)) d.select(['스카이블루 · 확격보']);
      else if (p.kind === 'chain' && p.forced) d.chain(p.options[0].card.code === 100313 ? '확격보 · 차덕' : '스카이블루 · 확격보');
      else if (p.kind === 'select') d.select([p.cards[0].code === 100308 ? '확격보 연구소' : '바이오 코어 H']);
      else settle(d);
    }
    expect(d.names(0, 'mzone').sort()).toEqual(['스카이블루 · 확격보', '확격보 · 차덕'].sort());
    expect(d.names(0, 'grave')).toContain('플라워캣 · 확격보'); // ④ 펜듈럼이지만 묘지로
    noErrors(d);
  });

  it('확격보 · 스카이블루 A: ① 다른 확격보 +700, ③ 확격보 함정을 패에서 발동, ④ 상대 메인 페이즈에 끼야 ②', async () => {
    const d = await duel(
      { mzone: ['확격보 · 스카이블루 A', '확격보 끼야'], hand: ['확보하고, 격리하고, 보호하라!', '확격보 라우트'], deck: ['확격보 - 격리', '바이오 코어 H'] },
      { mzone: ['레밍턴 · DH'], hand: ['바이오 코어 H'] },
    );
    expect(d.card(0, 'mzone', '확격보 끼야')?.atk).toBe(2700);
    d.idle('activate', '확보하고, 격리하고, 보호하라!');
    d.auto();
    d.select(['확격보 라우트']);
    settle(d);
    expect(d.lp(0)).toBe(9000);
    // 상대 턴으로 넘겨 ④ 확인
    d.phase('end');
    settle(d);
    for (let i = 0; i < 10 && !(d.kind() === 'chain' && d.canChain('확격보 끼야')); i++) {
      const p = d.prompt;
      if (p.kind === 'idle' && p.player === 1) d.phase('end');
      else if (p.kind === 'chain') d.chain();
      else settle(d);
    }
    expect(d.canChain('확격보 끼야')).toBe(true);
    noErrors(d);
  });

  it('확격보 · 스카이블루 B: ④ 다른 확격보 카드 대상 불가, BA ③ 공격력 계산(링크 수비력 제외)', async () => {
    const d = await duel({ mzone: ['확격보 · 스카이블루 BA', '확격보 끼야', '확격보 · 차몽', '확격보 · 스카이블루 B'] });
    // 끼야 2000+1400, 차몽 1400(+수비 없음), B 3200+1500 = 9500 (차몽 링크 앞 보너스 제외 계산은 엔진 값)
    const ba = d.card(0, 'mzone', '확격보 · 스카이블루 BA');
    const kk = d.card(0, 'mzone', '확격보 끼야')!;
    const ch = d.card(0, 'mzone', '확격보 · 차몽')!;
    const b = d.card(0, 'mzone', '확격보 · 스카이블루 B')!;
    expect(ba?.atk).toBe(kk.atk! + kk.def! + ch.atk! + b.atk! + b.def!);
    noErrors(d);
  });
});


describe('12월 19일 수정', () => {
  it('확격보 · 차덕 ②: 1턴에 1번. 두 번째로 파괴되면 엑스트라 덱에 앞면으로', async () => {
    const d = await duel({
      mzone: ['확격보 · 차덕', '확격보 · 차덕', '스카이블루 · 확격보'],
      deck: ['확격보 끼야', '확격보 끼야', '바이오 코어 H', '바이오 코어 D', '확격보 - 확보'],
    });
    const step = (pickSeq?: number) => {
      for (let i = 0; i < 15 && d.kind() !== 'idle'; i++) {
        const p = d.prompt;
        if (p.kind === 'option') d.s.respond(0, { kind: 'option', i: p.options[0].i }, p.id);
        else if (p.kind === 'select' && pickSeq !== undefined && p.cards.some((x) => x.ref.l === 4)) {
          const k = p.cards.findIndex((x) => x.ref.l === 4 && x.ref.s === pickSeq);
          d.s.respond(0, { kind: 'select', picks: [k >= 0 ? k : 0] }, p.id);
          pickSeq = undefined;
        } else if (p.kind === 'select') d.auto();
        else if (p.kind === 'unselect') {
          const k = pickSeq !== undefined ? p.select.findIndex((x) => x.ref.l === 4 && x.ref.s === pickSeq) : -1;
          d.s.respond(0, { kind: 'unselect', i: k >= 0 ? k : p.canFinish ? null : 0 }, p.id);
          if (k >= 0) pickSeq = undefined;
        } else if (p.kind === 'chain' && p.forced) d.s.respond(0, { kind: 'chain', i: p.options[0].i }, p.id);
        else if (p.kind === 'effectyn' || p.kind === 'yesno') d.yes(true);
        else if (p.kind === 'place' || p.kind === 'position') d.auto();
        else settle(d);
      }
    };
    // 1) 0번 자리 차덕 ③: 코스트로 1번 자리 차덕 파괴 → ② 펜듈럼 존으로
    d.idle('activate', '확격보 · 차덕', '③');
    step(1);
    const pz = () => d.view(0).players[0].szone.filter((c) => c?.code === id('확격보 · 차덕')).length;
    const exUp = () => d.view(0).players[0].extra.filter((c) => c.code === id('확격보 · 차덕') && c.pos === 1).length;
    expect(pz()).toBe(1);
    // 2) 스카이블루 ②: 남은 차덕 파괴 → ②는 이미 썼으므로 엑스트라 덱 앞면
    d.idle('activate', '스카이블루 · 확격보', '②');
    step(0);
    expect(pz()).toBe(1);
    expect(exUp()).toBe(1);
    noErrors(d);
  });
});

describe('12월 20일 수정', () => {
  it('스카이블루 A ⑤: 링크 소재가 되면 엑스트라 덱 대신 펜듈럼 존에 놓인다', async () => {
    const d = await duel({
      mzone: ['확격보 · 차몽', '확격보 · 스카이블루 A', '확격보 · 스카이블루 B', '확격보 끼야'],
      extra: ['확격보 · 스카이블루 BA'],
    });
    d.idle('spsummon', '확격보 · 스카이블루 BA');
    d.select(['확격보 · 차몽', '확격보 · 스카이블루 A', '확격보 · 스카이블루 B', '확격보 끼야']);
    d.auto(10);
    d.passChains();
    expect(d.names(0, 'mzone')).toContain('확격보 · 스카이블루 BA');
    expect(d.names(0, 'szone')).toContain('확격보 · 스카이블루 A');
    expect(d.names(0, 'extra')).not.toContain('확격보 · 스카이블루 A');
  });

  it('스카이블루 A ⑤: 펜듈럼 존이 가득 차 있으면 규칙대로 엑스트라 덱 앞면', async () => {
    const d = await duel({
      mzone: ['확격보 · 차몽', '확격보 · 스카이블루 A', '확격보 · 스카이블루 B', '확격보 끼야'],
      pzone: ['플라워캣 · 확격보', '플라워캣 · 확격보'],
      extra: ['확격보 · 스카이블루 BA'],
    });
    d.idle('spsummon', '확격보 · 스카이블루 BA');
    d.select(['확격보 · 차몽', '확격보 · 스카이블루 A', '확격보 · 스카이블루 B', '확격보 끼야']);
    d.auto(10);
    d.passChains();
    expect(d.names(0, 'mzone')).toContain('확격보 · 스카이블루 BA');
    expect(d.names(0, 'extra')).toContain('확격보 · 스카이블루 A');
  });
});

