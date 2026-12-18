import type { Card, CardType } from './types';

/** 레벨 / 랭크 / 링크 중 있는 값 */
export function starValue(card: Card): number | null {
  return card.level ?? card.rank ?? card.link ?? null;
}

const MONSTER_KIND_LABEL: [CardType, string][] = [
  ['fusion', '융합'],
  ['synchro', '싱크로'],
  ['xyz', '엑시즈'],
  ['link', '링크'],
  ['ritual', '의식'],
  ['pendulum', '펜듈럼'],
  ['tuner', '튜너'],
  ['effect', '효과'],
  ['normal', '일반'],
];

const SPELL_TRAP_LABEL: Partial<Record<CardType, string>> = {
  normal: '일반',
  'quick-play': '속공',
  continuous: '지속',
  field: '필드',
  equip: '장착',
  counter: '카운터',
};

/** 예) "의식 / 펜듈럼 / 효과 몬스터", "속공 마법", "카운터 함정" */
export function cardKindLabel(card: Card): string {
  if (card.types.includes('monster')) {
    const parts = MONSTER_KIND_LABEL.filter(([t]) => card.types.includes(t)).map(([, l]) => l);
    return `${parts.join(' / ')} 몬스터`;
  }
  const base = card.types.includes('spell') ? '마법' : '함정';
  const sub = card.types.map((t) => SPELL_TRAP_LABEL[t]).find(Boolean);
  return `${sub ?? '일반'} ${base}`;
}

/** 카드 틀 색 결정용 대표 종류 */
export type FrameKind = 'effect' | 'normal' | 'fusion' | 'synchro' | 'xyz' | 'link' | 'ritual' | 'spell' | 'trap';

export function frameKind(card: Card): FrameKind {
  const t = card.types;
  if (t.includes('spell')) return 'spell';
  if (t.includes('trap')) return 'trap';
  for (const k of ['link', 'xyz', 'synchro', 'fusion', 'ritual'] as const) if (t.includes(k)) return k;
  return t.includes('effect') ? 'effect' : 'normal';
}

/** 필터 UI의 카드 종류 옵션 */
export const KIND_FILTERS = [
  { key: 'normal', label: '일반 몬스터' },
  { key: 'effect', label: '효과 몬스터' },
  { key: 'fusion', label: '융합' },
  { key: 'synchro', label: '싱크로' },
  { key: 'xyz', label: '엑시즈' },
  { key: 'link', label: '링크' },
  { key: 'pendulum', label: '펜듈럼' },
  { key: 'ritual', label: '의식' },
  { key: 'tuner', label: '튜너' },
  { key: 'spell', label: '마법' },
  { key: 'trap', label: '함정' },
] as const;

export type KindFilterKey = (typeof KIND_FILTERS)[number]['key'];

export interface CardFilter {
  name?: string;
  text?: string;
  kinds?: KindFilterKey[];
  themes?: string[];
  starMin?: number | null;
  starMax?: number | null;
  atkMin?: number | null;
  atkMax?: number | null;
  defMin?: number | null;
  defMax?: number | null;
}

function matchesKind(card: Card, k: KindFilterKey): boolean {
  if (k === 'normal') return card.types.includes('monster') && card.types.includes('normal');
  return card.types.includes(k);
}

function inRange(v: number | null, min?: number | null, max?: number | null): boolean {
  if (min == null && max == null) return true;
  if (v == null) return false;
  return (min == null || v >= min) && (max == null || v <= max);
}

export function cardFullText(card: Card): string {
  return [card.materials, card.texts.pendulum, card.texts.monster, card.texts.effect, card.treatedAsNote]
    .filter(Boolean)
    .join('\n');
}

const norm = (s: string) => s.toLowerCase().replace(/\s+/g, '');

/** 종류는 여러 개 고르면 OR, 나머지 조건끼리는 AND */
export function filterCards(cards: readonly Card[], f: CardFilter): Card[] {
  const name = f.name ? norm(f.name) : '';
  const text = f.text ? norm(f.text) : '';
  return cards.filter((c) => {
    if (name && !norm(c.name).includes(name)) return false;
    if (text && !norm(cardFullText(c)).includes(text)) return false;
    if (f.kinds?.length && !f.kinds.some((k) => matchesKind(c, k))) return false;
    if (f.themes?.length && !f.themes.includes(c.theme)) return false;
    if (!inRange(starValue(c), f.starMin, f.starMax)) return false;
    if (!inRange(c.atk, f.atkMin, f.atkMax)) return false;
    if (!inRange(c.def, f.defMin, f.defMax)) return false;
    return true;
  });
}

export type SortMode = 'kind' | 'level' | 'name';

function kindOrder(c: Card): number {
  const t = c.types;
  if (t.includes('monster')) {
    if (t.includes('fusion')) return 10;
    if (t.includes('synchro')) return 11;
    if (t.includes('xyz')) return 12;
    if (t.includes('link')) return 13;
    if (t.includes('ritual')) return 2;
    if (t.includes('effect')) return 1;
    return 0;
  }
  return t.includes('spell') ? 20 : 30;
}

export function compareCards(mode: SortMode) {
  return (a: Card, b: Card): number => {
    if (mode === 'name') return a.name.localeCompare(b.name, 'ko') || a.id - b.id;
    if (mode === 'level') {
      const d = (starValue(b) ?? -1) - (starValue(a) ?? -1);
      if (d) return d;
      return kindOrder(a) - kindOrder(b) || a.name.localeCompare(b.name, 'ko') || a.id - b.id;
    }
    return kindOrder(a) - kindOrder(b) || (starValue(b) ?? -1) - (starValue(a) ?? -1) || a.name.localeCompare(b.name, 'ko') || a.id - b.id;
  };
}

/** 덱의 id 목록을 정렬 */
export function sortIds(ids: number[], cardsById: ReadonlyMap<number, Card>, mode: SortMode): number[] {
  const cmp = compareCards(mode);
  return [...ids].sort((x, y) => {
    const a = cardsById.get(x);
    const b = cardsById.get(y);
    if (!a || !b) return (a ? -1 : 1) - (b ? -1 : 1) || x - y;
    return cmp(a, b);
  });
}
