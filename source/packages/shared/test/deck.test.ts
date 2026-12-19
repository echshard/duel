import { describe, expect, it } from 'vitest';
import cardsJson from '../../cards/data/cards.json';
import {
  type Card,
  type Banlist,
  validateDeck,
  canAdd,
  encodeDeckCode,
  decodeDeckCode,
  DeckCodeError,
  isExtraDeckCard,
  filterCards,
  sortIds,
  cardKindLabel,
} from '../src';

const cards = cardsJson as Card[];
const byId = new Map(cards.map((c) => [c.id, c]));
const byName = (n: string) => {
  const c = cards.find((x) => x.name === n);
  if (!c) throw new Error(`no card ${n}`);
  return c;
};
const mainPool = cards.filter((c) => !isExtraDeckCard(c));
const extraPool = cards.filter(isExtraDeckCard);

/** 메인 카드를 3장씩 채워 n장 만들기 */
function mainOf(n: number): number[] {
  const out: number[] = [];
  for (const c of mainPool) for (let i = 0; i < 3 && out.length < n; i++) out.push(c.id);
  return out;
}

describe('덱 검증', () => {
  it('40장 메인 + 15장 엑스트라는 통과', () => {
    const extra = extraPool.flatMap((c) => [c.id, c.id]).slice(0, 15);
    const v = validateDeck({ main: mainOf(40), extra }, byId);
    expect(v.issues).toEqual([]);
    expect(v.ok).toBe(true);
  });

  it('메인 19장, 41장은 위반, 20장은 통과', () => {
    expect(validateDeck({ main: mainOf(19), extra: [] }, byId).issues.map((i) => i.code)).toContain('main-too-few');
    expect(validateDeck({ main: mainOf(41), extra: [] }, byId).issues.map((i) => i.code)).toContain('main-too-many');
    expect(validateDeck({ main: mainOf(20), extra: [] }, byId).issues.map((i) => i.code)).not.toContain('main-too-few');
  });

  it('엑스트라 16장은 위반', () => {
    const extra = extraPool.flatMap((c) => [c.id, c.id]).slice(0, 16);
    expect(validateDeck({ main: mainOf(40), extra }, byId).issues.map((i) => i.code)).toContain('extra-too-many');
  });

  it('같은 카드명 4장은 위반 (메인+엑스트라 합산)', () => {
    const id = mainPool[0].id;
    const main = [...mainOf(40).filter((x) => x !== id), id, id, id, id];
    const v = validateDeck({ main, extra: [] }, byId);
    expect(v.issues.some((i) => i.code === 'copies-exceeded' && i.cardId === id)).toBe(true);
  });

  it('엑스트라 덱 카드를 메인에, 메인 카드를 엑스트라에 넣으면 위반', () => {
    const ex = extraPool[0].id;
    const mn = mainPool[0].id;
    const v = validateDeck({ main: [...mainOf(40), ex], extra: [mn] }, byId);
    const codes = v.issues.map((i) => i.code);
    expect(codes).toContain('extra-card-in-main');
    expect(codes).toContain('main-card-in-extra');
  });

  it('금지/제한 리스트 반영', () => {
    const id = mainPool[0].id;
    const banlist: Banlist = { name: 't', limits: { [id]: 1 } };
    const v = validateDeck({ main: mainOf(40), extra: [] }, byId, banlist);
    expect(v.issues.some((i) => i.code === 'banlist-exceeded')).toBe(true);
    expect(canAdd({ main: [id], extra: [] }, byId.get(id)!, 'main', banlist)).toMatch(/1장/);
  });

  it('canAdd: 영역이 다르거나 3장이면 거부', () => {
    const ex = extraPool[0];
    expect(canAdd({ main: [], extra: [] }, ex, 'main')).not.toBeNull();
    expect(canAdd({ main: [], extra: [] }, ex, 'extra')).toBeNull();
    expect(canAdd({ main: [], extra: [ex.id, ex.id, ex.id] }, ex, 'extra')).toMatch(/3장/);
  });
});

describe('덱 코드', () => {
  it('내보내기 → 불러오기 왕복', () => {
    const deck = { main: mainOf(45), extra: extraPool.slice(0, 5).map((c) => c.id) };
    const code = encodeDeckCode(deck);
    expect(code.startsWith('CD1.')).toBe(true);
    const back = decodeDeckCode(code, new Set(byId.keys()));
    expect([...back.main].sort()).toEqual([...deck.main].sort());
    expect(back.extra).toEqual(deck.extra);
    expect(back.skipped).toEqual([]);
  });

  it('없는 카드는 건너뛰고 알려 줌', () => {
    const code = encodeDeckCode({ main: [999999, mainPool[0].id], extra: [] });
    const back = decodeDeckCode(code, new Set(byId.keys()));
    expect(back.main).toEqual([mainPool[0].id]);
    expect(back.skipped).toEqual([999999]);
  });

  it('덱 이름과 공유 링크', () => {
    const deck = { name: '내 BS|덱', main: mainOf(40), extra: [] as number[] };
    const code = encodeDeckCode(deck);
    const back = decodeDeckCode(`https://example.com/duel/#deck=${code}`, new Set(byId.keys()));
    expect(back.name).toBe('내 BS 덱');
    expect(back.main.length).toBe(40);
    // 이름 없는 옛 코드도 읽힌다
    expect(decodeDeckCode(encodeDeckCode({ main: deck.main, extra: [] })).name).toBe('');
  });

  it('잘못된 코드는 오류', () => {
    expect(() => decodeDeckCode('hello')).toThrow(DeckCodeError);
    expect(() => decodeDeckCode('CD1.!!!')).toThrow(DeckCodeError);
    expect(() => decodeDeckCode('CD1.' + btoa('abc'))).toThrow(DeckCodeError);
  });
});

describe('필터와 정렬', () => {
  it('이름, 테마, 종류, 레벨, 텍스트 필터', () => {
    expect(filterCards(cards, { name: '코어' }).map((c) => c.name)).toEqual(
      expect.arrayContaining(['바이오 코어 A', '바이오 코어 D', '바이오 코어 H', '바이오 코어 ADH']),
    );
    expect(filterCards(cards, { themes: ['DH'] })).toHaveLength(14);
    expect(filterCards(cards, { kinds: ['link'] }).map((c) => c.name).sort()).toEqual(
      ['DH D 가위', 'DH D 고양이', '확격보 · 스카이블루 BA', '확격보 · 차몽'].sort(),
    );
    expect(filterCards(cards, { kinds: ['tuner'] }).map((c) => c.name).sort()).toEqual(['바이오 코어 A', '스카이블루 · 확격보', '스카이블루', '라우트', '벨'].sort());
    expect(filterCards(cards, { starMin: 12, starMax: 12 }).length).toBe(2);
    expect(filterCards(cards, { text: '메인 페이즈 2를 스킵' }).map((c) => c.name)).toEqual(['확격보 · 스카이블루 B']);
    expect(filterCards(cards, { atkMin: 3000 }).map((c) => c.name).sort()).toEqual(
      ['가위의 마인', '스카이블루 • BC', '확격보 · 스카이블루 B'].sort(),
    );
  });

  it('종류별 정렬은 몬스터 → 마법 → 함정', () => {
    const ids = sortIds(mainPool.map((c) => c.id).reverse(), byId, 'kind');
    const kinds = ids.map((id) => (byId.get(id)!.types.includes('monster') ? 0 : byId.get(id)!.types.includes('spell') ? 1 : 2));
    expect(kinds).toEqual([...kinds].sort());
  });

  it('종류 표기', () => {
    expect(cardKindLabel(byName('스카이블루 • BC'))).toBe('의식 / 펜듈럼 / 효과 몬스터');
    expect(cardKindLabel(byName('DH 버그'))).toBe('카운터 함정');
    expect(cardKindLabel(byName('확격보 - 격리'))).toBe('속공 마법');
  });
});
