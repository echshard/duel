import { describe, expect, it } from 'vitest';
import { duel } from './harness';

const F = 'DH 차덕';
const deck0 = ['확격보 라우트', '스카이블루 · 확격보', '플라워캣 · 확격보', '확격보 끼야', ...Array(16).fill(F)];

describe('공용 패 트랩', () => {
  it('스카이블루: 덱에서 패에 넣는 효과(라우트 ②)를 무효로 한다. 덱을 쓰지 않는 효과에는 쓸 수 없다', async () => {
    const d = await duel({ deck: deck0, hand: ['확격보 라우트'] }, { deck: Array(20).fill(F), hand: ['스카이블루', '스카이블루'] }, { first: 0 });
    d.idle('summon', '확격보 라우트');
    // 라우트 ② 발동 → 상대가 스카이블루로 체인
    d.yes();
    expect(d.canChain('스카이블루')).toBe(true);
    d.chain('스카이블루');
    d.passChains();
    expect(d.names(0, 'hand')).toEqual([]);
    expect(d.names(1, 'grave')).toContain('스카이블루');
    expect(d.log(0).join('\n')).toContain('스카이블루');
  });

  it('스카이블루: 덱에서 묘지로 보내는 효과(스카이블루 · 확격보 펜듈럼)도 무효, 1턴에 1번', async () => {
    const d = await duel({ deck: deck0, hand: ['스카이블루 · 확격보'] }, { deck: Array(20).fill(F), hand: ['스카이블루', '스카이블루'] }, { first: 0 });
    d.idle('activate', '스카이블루 · 확격보', '펜듈럼 존');
    d.passChains();
    d.idle('activate', '스카이블루 · 확격보', '펜듈럼:');
    expect(d.canChain('스카이블루')).toBe(true);
    d.chain('스카이블루');
    d.passChains();
    // 무효가 되어 자신도 특수 소환되지 않고, 덱에서 묘지로 가지도 않는다
    expect(d.names(0, 'mzone')).toEqual([]);
    expect(d.names(0, 'grave')).toEqual([]);
    expect(d.names(1, 'hand')).toEqual(['스카이블루']);
  });

  it('플라워캣: 덱에서 패에 들어간 뒤 발동하면, 그 턴은 서로 덱에서 패에 넣을 수 없다', async () => {
    const d = await duel({ deck: deck0, hand: ['확격보 라우트', '스카이블루 · 확격보'] }, { deck: Array(20).fill(F), hand: ['플라워캣'] }, { first: 0 });
    d.idle('summon', '확격보 라우트');
    d.yes();
    d.select(['플라워캣 · 확격보']);
    // 서치가 끝난 뒤 상대가 플라워캣
    expect(d.canChain('플라워캣')).toBe(true);
    d.chain('플라워캣');
    d.passChains();
    expect(d.names(0, 'hand')).toContain('플라워캣 · 확격보');
    // 이후 스카이블루 · 확격보 펜듈럼으로 라우트를 묘지로 → 라우트 ①은 덱에서 패에 넣을 수 없으니 발동 못 한다
    d.idle('activate', '스카이블루 · 확격보', '펜듈럼 존');
    d.passChains();
    d.idle('activate', '스카이블루 · 확격보', '펜듈럼:');
    d.select(['확격보 라우트']);
    d.auto();
    expect(d.canChain('확격보 라우트')).toBe(false);
    d.passChains();
    expect(d.names(0, 'hand').sort()).toEqual(['플라워캣 · 확격보']);
  });

  it('플라워캣: 제한 1장, 스카이블루: 준제한 2장', async () => {
    const { validateDeck } = await import('@core-duel/shared');
    const cards = (await import('../../cards/data/cards.json', { with: { type: 'json' } })).default as any[];
    const banlist = (await import('../../../config/banlist.json', { with: { type: 'json' } })).default as any;
    const byId = new Map(cards.map((c) => [c.id, c]));
    const filler = cards.filter((c) => c.theme === 'DH' && !c.types.some((t: string) => ['fusion', 'link'].includes(t))).map((c) => c.id);
    const base = [...filler, ...filler, ...filler].slice(0, 20);
    const v1 = validateDeck({ id: 'a', name: 'a', main: [...base, 100402, 100402], extra: [], updatedAt: 0 } as any, byId as any, banlist);
    expect(v1.ok).toBe(false);
    const v2 = validateDeck({ id: 'a', name: 'a', main: [...base, 100401, 100401, 100402, 100403, 100403, 100403], extra: [], updatedAt: 0 } as any, byId as any, banlist);
    expect(v2.ok).toBe(true);
    const v3 = validateDeck({ id: 'a', name: 'a', main: [...base, 100401, 100401, 100401], extra: [], updatedAt: 0 } as any, byId as any, banlist);
    expect(v3.ok).toBe(false);
  });

  it('라우트: 상대 메인 페이즈에 상대 몬스터 효과를 무효 (체인 중인 효과도 처리 때 무효)', async () => {
    const d = await duel({ deck: deck0, hand: ['확격보 라우트'] }, { deck: Array(20).fill(F), hand: ['라우트'] }, { first: 0 });
    d.idle('summon', '확격보 라우트');
    d.yes();
    expect(d.canChain('라우트')).toBe(true);
    d.chain('라우트');
    d.select(['확격보 라우트']);
    d.passChains();
    expect(d.names(0, 'hand')).toEqual([]);
    expect(d.card(0, 'mzone', '확격보 라우트')?.disabled).toBe(true);
  });

  it('라우트: 자신 턴에는 쓸 수 없다', async () => {
    const d = await duel({ deck: deck0, hand: ['라우트', '확격보 라우트'] }, { deck: Array(20).fill(F), mzone: ['확격보 라우트'] }, { first: 0 });
    expect(d.canIdle('activate', '라우트')).toBe(false);
  });

  it('벨: 묘지의 몬스터를 특수 소환하는 효과의 발동을 무효', async () => {
    const d = await duel(
      { deck: deck0, mzone: ['스카이블루 · 확격보'], grave: ['확격보 라우트'] },
      { deck: Array(20).fill(F), hand: ['벨'] },
      { first: 0 },
    );
    d.idle('activate', '스카이블루 · 확격보', '①');
    expect(d.canChain('벨')).toBe(true);
    d.chain('벨');
    d.passChains();
    expect(d.names(0, 'grave')).toContain('확격보 라우트');
    expect(d.names(0, 'mzone')).toEqual(['스카이블루 · 확격보']);
  });

  it('벨: 덱만 쓰는 효과에는 쓸 수 없다', async () => {
    const d = await duel({ deck: deck0, hand: ['확격보 라우트'] }, { deck: Array(20).fill(F), hand: ['벨'] }, { first: 0 });
    d.idle('summon', '확격보 라우트');
    d.yes();
    expect(d.canChain('벨')).toBe(false);
  });
});

describe('금제 (2026년 12월)', () => {
  it('준제한 2장, 제한 1장 (12월 19일 개정)', async () => {
    const banlist = (await import('../../../config/banlist.json', { with: { type: 'json' } })).default as { limits: Record<string, number> };
    expect(banlist.limits).toMatchObject({ '100107': 1, '100309': 2, '100311': 2, '100401': 2, '100201': 2, '100402': 1, '100301': 2 });
    expect(banlist.limits['100208']).toBeUndefined();
  });
  it('CPU 덱 3개가 모두 금제를 지키고 30장이다', async () => {
    const { validateDeck, CPU_DECKS, cpuDeckIds } = await import('@core-duel/shared');
    const cards = (await import('../../cards/data/cards.json', { with: { type: 'json' } })).default as any[];
    const banlist = (await import('../../../config/banlist.json', { with: { type: 'json' } })).default as any;
    const byId = new Map(cards.map((c) => [c.id, c]));
    const byName = new Map(cards.map((c) => [c.name, c.id]));
    for (const def of CPU_DECKS) {
      const d = cpuDeckIds(def, (n) => byName.get(n));
      const v = validateDeck({ id: 'c', name: def.name, ...d, updatedAt: 0 } as any, byId as any, banlist);
      expect(v.issues, def.name).toEqual([]);
      expect(d.main.length, def.name).toBe(30);
    }
    // 최상 난이도 덱도 금제를 지킨다 (장수는 20~40)
    const { CPU_DECKS_EXPERT } = await import('@core-duel/shared');
    for (const def of CPU_DECKS_EXPERT) {
      const d = cpuDeckIds(def, (n) => byName.get(n));
      const v = validateDeck({ id: 'c', name: def.name, ...d, updatedAt: 0 } as any, byId as any, banlist);
      expect(v.issues, def.name).toEqual([]);
    }
  });
});
