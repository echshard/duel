export type CardType =
  | 'monster'
  | 'spell'
  | 'trap'
  | 'normal'
  | 'effect'
  | 'tuner'
  | 'fusion'
  | 'synchro'
  | 'xyz'
  | 'link'
  | 'pendulum'
  | 'ritual'
  | 'quick-play'
  | 'continuous'
  | 'field'
  | 'equip'
  | 'counter';

export type Archetype = 'BS' | 'CORE' | 'DH' | 'HGB';

export interface CardTexts {
  /** 몬스터: 펜듈럼 효과 (없으면 null) */
  pendulum?: string | null;
  /** 몬스터: 몬스터 효과 */
  monster?: string | null;
  /** 마법/함정: 효과 */
  effect?: string | null;
}

export interface Card {
  id: number;
  /** 원문 그대로의 카드명 */
  name: string;
  /** 덱 편집 필터용 테마 (BS / DH / 확격보) */
  theme: string;
  /** 효과 판정용 테마 소속 */
  archetypes: Archetype[];
  setcodes: number[];
  /** 카드명에 테마가 없지만 테마로 취급하는 카드의 시스템 표기 (효과 텍스트와 구분해 표시) */
  treatedAsNote: string | null;
  types: CardType[];
  level: number | null;
  rank: number | null;
  link: number | null;
  atk: number | null;
  def: number | null;
  pendulumScale: number | null;
  /** 링크 마커 방향: 1 2 3 / 4 6 / 7 8 9 (1이 왼쪽 위) */
  linkMarkers: number[] | null;
  /** 원문의 소재 줄 그대로 */
  materials: string | null;
  texts: CardTexts;
  /** 효과 선택지 설명 (aux.Stringid 번호 순) */
  effectLabels?: string[];
  script: string;
  imagePath: string | null;
}

export interface Deck {
  id: string;
  name: string;
  /** 카드 id 목록 (같은 id 반복 = 여러 장) */
  main: number[];
  extra: number[];
  updatedAt: number;
}

export type DeckZone = 'main' | 'extra';

export interface Banlist {
  name: string;
  /** 적용 날짜 (YYYY-MM-DD) */
  date?: string;
  /** 카드 id → 허용 장수 (0 = 금지, 1 = 제한, 2 = 준제한) */
  limits: Record<string, number>;
}

export type DeckIssueCode =
  | 'main-too-few'
  | 'main-too-many'
  | 'extra-too-many'
  | 'copies-exceeded'
  | 'banlist-exceeded'
  | 'extra-card-in-main'
  | 'main-card-in-extra'
  | 'unknown-card';

export interface DeckIssue {
  code: DeckIssueCode;
  message: string;
  cardId?: number;
  zone?: DeckZone;
}

export interface DeckValidation {
  ok: boolean;
  issues: DeckIssue[];
  counts: { main: number; extra: number };
}
