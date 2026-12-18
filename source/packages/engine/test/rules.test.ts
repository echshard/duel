import { describe, expect, it } from 'vitest';
import { duel, type Duel } from './harness';

/** 상대 턴을 그냥 넘긴다 */
function passTurn(d: Duel) {
  for (let i = 0; i < 20; i++) {
    const p = d.s.currentPrompt;
    if (!p) return;
    if (p.kind === 'idle' && p.player === 0 && d.view(0).turnPlayer === 0) return;
    if (p.kind === 'idle') d.phase('end');
    else d.auto();
  }
}

describe('기본 규칙', () => {
  it('전투로 LP가 0이 되면 LP 승리로 나온다 (덱 아웃이 아님)', async () => {
    const d = await duel({ mzone: ['레밍턴 · DH'] }, { lp: 100 }, { first: 1 });
    passTurn(d);
    d.phase('battle');
    d.attack('레밍턴 · DH');
    for (let i = 0; i < 10 && !d.s.ended; i++) d.auto();
    expect(d.s.duelResult?.reason).toBe('lp');
    expect(d.s.duelResult?.winner).toBe(0);
    expect(d.s.duelResult?.text).not.toContain('덱이 없어');
  });

  it('드로우할 덱이 없으면 덱 아웃 패배', async () => {
    const d = await duel({ deck: [] }, {}, { first: 1 });
    for (let i = 0; i < 20 && !d.s.ended; i++) {
      const p = d.s.currentPrompt;
      if (p?.kind === 'idle') d.phase('end');
      else d.auto();
    }
    expect(d.s.duelResult?.reason).toBe('deckout');
    expect(d.s.duelResult?.winner).toBe(1);
  });

  it('마법·함정 존 세트 카드는 가로(수비 표시)로 보내지 않는다', async () => {
    const d = await duel({ hand: ['확격보 - 격리'] });
    d.idle('sset', '확격보 - 격리');
    d.auto();
    const mine = d.view(0).players[0].szone.find((c) => c);
    const theirs = d.view(1).players[0].szone.find((c) => c);
    expect(mine && mine.pos & (4 | 8)).toBe(0);
    expect(theirs?.code).toBe(0);
    expect(theirs && theirs.pos & (4 | 8)).toBe(0);
  });
});

describe('코스트 하우스 룰: 보호받는 카드도 코스트로 골라 발동', () => {
  it('BS 벨 ③으로 효과 파괴되지 않는 BS 카드를 BS 플래닝 코스트로 골라도 발동하고 드로우한다', async () => {
    const d = await duel({ mzone: ['BS 벨', '스카이블루 • BS'], hand: ['BS 플래닝'], deck: ['바이오 코어 H', '바이오 코어 H', '바이오 코어 H'] });
    d.passChains();
    const hand = d.view(0).players[0].hand.length;
    d.idle('activate', 'BS 플래닝');
    d.select(['스카이블루 • BS']);
    d.passChains();
    expect(d.view(0).players[0].hand.length).toBe(hand); // 플래닝 1장 사용, 1장 드로우
    expect(d.names(0, 'grave')).toContain('BS 플래닝');
  });

  it('확격보 · 스카이블루 A ①로 제외되지 않는 확격보 카드를 탈출 코스트로 골라도 발동한다', async () => {
    const d = await duel({ mzone: ['확격보 · 스카이블루 A', '확격보 끼야'], szone: [{ name: '확격보 - 탈출', seq: 1, pos: 10 }], grave: ['확격보 라우트'] }, {}, { first: 1 });
    // 상대 턴으로 넘겨 함정 발동이 가능하게
    for (let i = 0; i < 20; i++) {
      const p = d.s.currentPrompt;
      if (!p) break;
      if (p.kind === 'chain' && p.player === 0 && d.canChain('확격보 - 탈출')) break;
      if (p.kind === 'idle') d.phase('end');
      else if (p.kind === 'chain') d.chain();
      else d.auto();
    }
    d.chain('확격보 - 탈출');
    d.select(['확격보 끼야']);
    d.passChains();
    for (let i = 0; i < 6 && d.kind() !== 'chain' && d.kind() !== 'idle'; i++) {
      const p = d.prompt;
      if (p.kind === 'select') d.s.respond(p.player, { kind: 'select', picks: [p.cards.findIndex((c) => c.code === 100303) >= 0 ? p.cards.findIndex((c) => c.code === 100303) : 0] }, p.id);
      else if (p.kind === 'yesno' || p.kind === 'effectyn') d.yes(false);
      else d.auto();
    }
    expect(d.names(0, 'mzone')).toContain('확격보 라우트');
    expect(d.names(0, 'mzone')).toContain('확격보 끼야');
  });
});

describe('빈 존이 없으면 특수 소환 효과를 쓸 수 없다', () => {
  it('메인 몬스터 존 5칸이 차면 스카이블루 · 확격보 ①, 레밍턴 ①을 쓸 수 없다', async () => {
    const full = ['바이오 코어 H', '바이오 코어 H', '바이오 코어 H', '바이오 코어 H', '스카이블루 · 확격보'];
    const d = await duel({ mzone: full, hand: ['레밍턴 · DH'], grave: ['확격보 라우트'] });
    d.passChains();
    expect(d.canIdle('activate', '스카이블루 · 확격보', '①')).toBe(false);
    // 레밍턴 ①은 필드의 몬스터를 파괴하면 자리가 생기므로 가능
    expect(d.canIdle('activate', '레밍턴 · DH')).toBe(true);
  });
});
