import type { Banlist, Card, Deck, DeckIssue, DeckValidation, DeckZone } from './types';

export const DECK_RULES = {
  mainMin: 20,
  mainMax: 40,
  extraMax: 15,
  maxCopies: 3,
} as const;

/** 융합·싱크로·엑시즈·링크 몬스터는 엑스트라 덱 카드 */
export function isExtraDeckCard(card: Card): boolean {
  return card.types.some((t) => t === 'fusion' || t === 'synchro' || t === 'xyz' || t === 'link');
}

export function zoneFor(card: Card): DeckZone {
  return isExtraDeckCard(card) ? 'extra' : 'main';
}

/** 금지/제한 리스트를 반영한 카드별 최대 장수 */
export function copyLimit(cardId: number, banlist?: Banlist): number {
  const v = banlist?.limits[String(cardId)];
  return v === undefined ? DECK_RULES.maxCopies : Math.min(v, DECK_RULES.maxCopies);
}

export function countCopies(deck: Pick<Deck, 'main' | 'extra'>, cardId: number): number {
  let n = 0;
  for (const id of deck.main) if (id === cardId) n++;
  for (const id of deck.extra) if (id === cardId) n++;
  return n;
}

export function validateDeck(
  deck: Pick<Deck, 'main' | 'extra'>,
  cardsById: ReadonlyMap<number, Card>,
  banlist?: Banlist,
): DeckValidation {
  const issues: DeckIssue[] = [];
  const counts = { main: deck.main.length, extra: deck.extra.length };

  if (counts.main < DECK_RULES.mainMin)
    issues.push({ code: 'main-too-few', zone: 'main', message: `메인 덱이 ${counts.main}장입니다. ${DECK_RULES.mainMin}장 이상이어야 합니다.` });
  if (counts.main > DECK_RULES.mainMax)
    issues.push({ code: 'main-too-many', zone: 'main', message: `메인 덱이 ${counts.main}장입니다. ${DECK_RULES.mainMax}장 이하여야 합니다.` });
  if (counts.extra > DECK_RULES.extraMax)
    issues.push({ code: 'extra-too-many', zone: 'extra', message: `엑스트라 덱이 ${counts.extra}장입니다. ${DECK_RULES.extraMax}장 이하여야 합니다.` });

  const seen = new Set<number>();
  for (const [zone, ids] of [['main', deck.main], ['extra', deck.extra]] as const) {
    for (const id of ids) {
      const card = cardsById.get(id);
      if (!card) {
        if (!seen.has(id)) issues.push({ code: 'unknown-card', zone, cardId: id, message: `존재하지 않는 카드 id ${id}가 들어 있습니다.` });
        seen.add(id);
        continue;
      }
      if (zone === 'main' && isExtraDeckCard(card) && !seen.has(-id)) {
        issues.push({ code: 'extra-card-in-main', zone, cardId: id, message: `「${card.name}」은(는) 엑스트라 덱 카드라 메인 덱에 넣을 수 없습니다.` });
        seen.add(-id);
      }
      if (zone === 'extra' && !isExtraDeckCard(card) && !seen.has(-id)) {
        issues.push({ code: 'main-card-in-extra', zone, cardId: id, message: `「${card.name}」은(는) 메인 덱 카드라 엑스트라 덱에 넣을 수 없습니다.` });
        seen.add(-id);
      }
    }
  }

  const ids = new Set([...deck.main, ...deck.extra]);
  for (const id of ids) {
    const card = cardsById.get(id);
    if (!card) continue;
    const n = countCopies(deck, id);
    const banned = banlist?.limits[String(id)];
    if (banned !== undefined && n > banned) {
      issues.push({
        code: 'banlist-exceeded',
        cardId: id,
        message: banned === 0 ? `「${card.name}」은(는) 금지 카드입니다.` : `「${card.name}」은(는) ${banned}장까지만 넣을 수 있습니다(현재 ${n}장).`,
      });
    } else if (n > DECK_RULES.maxCopies) {
      issues.push({ code: 'copies-exceeded', cardId: id, message: `「${card.name}」이(가) ${n}장입니다. 같은 카드는 ${DECK_RULES.maxCopies}장까지입니다.` });
    }
  }

  return { ok: issues.length === 0, issues, counts };
}

/** 카드를 덱에 넣을 수 있는지 (UI에서 추가 버튼/드롭 허용 판단용). 넣을 수 없으면 사유를 반환 */
export function canAdd(
  deck: Pick<Deck, 'main' | 'extra'>,
  card: Card,
  zone: DeckZone,
  banlist?: Banlist,
): string | null {
  if (zoneFor(card) !== zone)
    return zone === 'main' ? '엑스트라 덱 카드는 메인 덱에 넣을 수 없습니다.' : '메인 덱 카드는 엑스트라 덱에 넣을 수 없습니다.';
  const limit = copyLimit(card.id, banlist);
  if (countCopies(deck, card.id) >= limit)
    return limit === 0 ? '금지 카드입니다.' : `같은 카드는 ${limit}장까지입니다.`;
  if (zone === 'main' && deck.main.length >= DECK_RULES.mainMax) return `메인 덱은 ${DECK_RULES.mainMax}장까지입니다.`;
  if (zone === 'extra' && deck.extra.length >= DECK_RULES.extraMax) return `엑스트라 덱은 ${DECK_RULES.extraMax}장까지입니다.`;
  return null;
}
