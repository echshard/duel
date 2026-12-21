import cardsJson from '@core-duel/cards/cards.json';
import banlistJson from '../../../config/banlist.json';
import { type Banlist, type Card, CPU_DECKS, CPU_DECKS_EXPERT, compareCards, copyLimit, cpuDeckIds, isExtraDeckCard } from '@core-duel/shared';

export const CARDS: Card[] = (cardsJson as Card[]).slice().sort(compareCards('kind'));
export const CARDS_BY_ID: ReadonlyMap<number, Card> = new Map(CARDS.map((c) => [c.id, c]));
export const KNOWN_IDS: ReadonlySet<number> = new Set(CARDS.map((c) => c.id));
export const BANLIST: Banlist = banlistJson as Banlist;
export const THEMES = ['BS', 'DH', '확격보', '공용'] as const;

/** 처음 실행할 때 넣어 두는 샘플 덱 (메인 40, 엑스트라 11) */
export function sampleDeck(): { main: number[]; extra: number[] } {
  const main: number[] = [];
  for (const c of CARDS.filter((x) => !isExtraDeckCard(x))) {
    for (let i = 0; i < Math.min(c.types.includes('monster') ? 2 : 1, copyLimit(c.id, BANLIST)) && main.length < 40; i++) main.push(c.id);
  }
  for (const c of CARDS.filter((x) => !isExtraDeckCard(x))) {
    if (main.length >= 40) break;
    if (main.filter((id) => id === c.id).length < copyLimit(c.id, BANLIST)) main.push(c.id);
  }
  return { main, extra: CARDS.filter(isExtraDeckCard).map((c) => c.id) };
}

/** CPU 덱 (테마별). 정의는 @core-duel/shared 의 CPU_DECKS */
export const CPU_DECK_LIST = CPU_DECKS.map((def) => ({ ...def, ...cpuDeckIds(def, (n) => CARDS.find((c) => c.name === n)?.id) }));
/** 최상 난이도에서 쓰는 패 트랩 덱 */
export const CPU_DECK_LIST_EXPERT = CPU_DECKS_EXPERT.map((def) => ({ ...def, ...cpuDeckIds(def, (n) => CARDS.find((c) => c.name === n)?.id) }));
/** 예전 이름: 기본 CPU 덱(확격보) */
export const CPU_DECK = CPU_DECK_LIST[0];
