import type { Card } from '@core-duel/shared';

// ocgcore 카드 데이터 비트 값
const T = {
  monster: 0x1,
  spell: 0x2,
  trap: 0x4,
  normal: 0x10,
  effect: 0x20,
  fusion: 0x40,
  ritual: 0x80,
  tuner: 0x1000,
  synchro: 0x2000,
  'quick-play': 0x10000,
  continuous: 0x20000,
  equip: 0x40000,
  field: 0x80000,
  counter: 0x100000,
  xyz: 0x800000,
  pendulum: 0x1000000,
  link: 0x4000000,
} as const;

/** 숫자 패드 방향 → ocgcore 링크 마커 비트 */
/** 링크 마커 번호: 1 2 3 / 4 · 6 / 7 8 9 (위가 1행) */
const MARKER: Record<number, number> = { 1: 0x40, 2: 0x80, 3: 0x100, 4: 0x8, 6: 0x20, 7: 0x1, 8: 0x2, 9: 0x4 };

export interface EngineCardData {
  code: number;
  alias: number;
  setcodes: number[];
  type: number;
  level: number;
  attribute: number;
  race: bigint;
  attack: number;
  defense: number;
  lscale: number;
  rscale: number;
  link_marker: number;
}

export function toEngineCard(card: Card): EngineCardData {
  let type = 0;
  for (const t of card.types) {
    const bit = (T as Record<string, number>)[t];
    // 마법·함정의 'normal'은 몬스터 일반 비트가 아니다
    if (t === 'normal' && !card.types.includes('monster')) continue;
    if (bit) type |= bit;
  }
  const isLink = card.types.includes('link');
  return {
    code: card.id,
    alias: 0,
    setcodes: card.setcodes,
    type,
    level: card.level ?? card.rank ?? card.link ?? 0,
    // 이 카드들에는 속성·종족이 없다
    attribute: 0,
    race: 0n,
    attack: card.atk ?? 0,
    defense: isLink ? (card.linkMarkers ?? []).reduce((m, d) => m | (MARKER[d] ?? 0), 0) : (card.def ?? 0),
    lscale: card.pendulumScale ?? 0,
    rscale: card.pendulumScale ?? 0,
    link_marker: (card.linkMarkers ?? []).reduce((m, d) => m | (MARKER[d] ?? 0), 0),
  };
}
