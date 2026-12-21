// 엔진 세션 ↔ 화면 사이에서 주고받는 데이터. 로컬 대전과 온라인 대전이 같은 형식을 쓴다.
// 숨겨진 정보(상대 패, 덱, 뒷면 카드)는 view/prompt를 만들 때 이미 지워진 상태로만 나간다.

export type Seat = 0 | 1;

/** 위치 코드 (ocgcore와 같은 값) */
export const LOC = {
  DECK: 1,
  HAND: 2,
  MZONE: 4,
  SZONE: 8,
  GRAVE: 16,
  REMOVED: 32,
  EXTRA: 64,
  OVERLAY: 128,
  FZONE: 256,
  PZONE: 512,
} as const;

export const POS = {
  FACEUP_ATTACK: 1,
  FACEDOWN_ATTACK: 2,
  FACEUP_DEFENSE: 4,
  FACEDOWN_DEFENSE: 8,
} as const;

export const PHASE = {
  DRAW: 1,
  STANDBY: 2,
  MAIN1: 4,
  BATTLE_START: 8,
  BATTLE_STEP: 16,
  DAMAGE: 32,
  DAMAGE_CAL: 64,
  BATTLE: 128,
  MAIN2: 256,
  END: 512,
} as const;

/** 카드 위치. c = 그 카드를 조종하는 자리 */
export interface CardRef {
  c: Seat;
  l: number;
  s: number;
  /** 엑시즈 소재 순서 (location이 OVERLAY일 때) */
  o?: number;
}

export interface CardView {
  /** 0이면 이 화면에서는 알 수 없는 카드 */
  code: number;
  pos: number;
  atk?: number;
  def?: number;
  baseAtk?: number;
  baseDef?: number;
  level?: number;
  rank?: number;
  link?: number;
  scaleL?: number;
  scaleR?: number;
  /** 엑시즈 소재 카드 코드 */
  overlays?: number[];
  /** 장착 대상 */
  equipTo?: CardRef | null;
  /** 효과로 카드명이 바뀌었을 때, 지금 취급하는 카드의 코드 (code는 그대로 원래 카드) */
  nameAs?: number;
  /** 효과가 무효인 상태 (필드만) */
  disabled?: boolean;
}

export interface PlayerView {
  lp: number;
  hand: CardView[];
  deck: number;
  /** 내 덱에 남은 카드 (코드 순으로 정렬: 순서는 알려 주지 않는다). 내 자리에만 */
  deckList?: number[];
  extra: CardView[];
  extraCount: number;
  grave: CardView[];
  banished: CardView[];
  /** 0~4 메인 몬스터 존, 5~6 엑스트라 몬스터 존 */
  mzone: (CardView | null)[];
  /** 0~4 마법/함정 존(0, 4는 펜듈럼 존 겸용), 5 필드 존 */
  szone: (CardView | null)[];
}

export interface ChainLinkView {
  code: number;
  controller: Seat;
  ref: CardRef;
  desc: string;
}

export interface DuelView {
  /** 이 화면의 주인 */
  you: Seat;
  turn: number;
  turnPlayer: Seat;
  phase: number;
  players: [PlayerView, PlayerView];
  chain: ChainLinkView[];
}

export interface PromptCard {
  ref: CardRef;
  code: number;
  pos?: number;
  /** 이 선택지가 고르는 효과 설명 */
  desc?: string;
}

export type IdleAct = 'summon' | 'spsummon' | 'repos' | 'mset' | 'sset' | 'activate';
export type BattleAct = 'activate' | 'attack';

export type PromptBody =
  | { kind: 'idle'; actions: { i: number; act: IdleAct; card: PromptCard }[]; canBattle: boolean; canEnd: boolean }
  | { kind: 'battle'; actions: { i: number; act: BattleAct; card: PromptCard; direct?: boolean }[]; canM2: boolean; canEnd: boolean }
  | { kind: 'chain'; options: { i: number; card: PromptCard }[]; forced: boolean }
  | { kind: 'effectyn'; card: PromptCard }
  | { kind: 'yesno'; desc: string }
  | { kind: 'option'; options: { i: number; desc: string }[] }
  | { kind: 'select'; min: number; max: number; cancel: boolean; cards: PromptCard[] }
  | { kind: 'unselect'; min: number; max: number; canFinish: boolean; canCancel: boolean; select: PromptCard[]; unselect: PromptCard[] }
  | { kind: 'sum'; target: number; atLeast: boolean; min: number; max: number; must: (PromptCard & { value: number[] })[]; cards: (PromptCard & { value: number[] })[] }
  | { kind: 'place'; count: number; zones: CardRef[]; disable: boolean }
  | { kind: 'position'; code: number; positions: number[] }
  | { kind: 'number'; options: number[] };

export type Prompt = PromptBody & {
  id: number;
  player: Seat;
  /** "파괴할 카드를 선택하세요" 같은 안내 */
  hint: string | null;
  /** 직전 응답이 엔진에서 거부되었을 때 */
  retry?: boolean;
  /** 응답 마감 시각 (ms, 서버 시계). 로컬 대전은 null */
  deadline?: number | null;
};

export type Answer =
  | { kind: 'idle'; i: number }
  | { kind: 'idle'; phase: 'battle' | 'end' }
  | { kind: 'battle'; i: number }
  | { kind: 'battle'; phase: 'main2' | 'end' }
  | { kind: 'chain'; i: number | null }
  | { kind: 'effectyn'; yes: boolean }
  | { kind: 'yesno'; yes: boolean }
  | { kind: 'option'; i: number }
  | { kind: 'select'; picks: number[] | null }
  /** i: select 목록의 위치, 또는 select.length + unselect 목록의 위치. null = 완료/취소 */
  | { kind: 'unselect'; i: number | null }
  | { kind: 'sum'; picks: number[] }
  | { kind: 'place'; zones: CardRef[] }
  | { kind: 'position'; position: number }
  | { kind: 'number'; i: number };

export interface LogEntry {
  turn: number;
  text: string;
  /** 표시 강조용 */
  kind?: 'turn' | 'phase' | 'activate' | 'summon' | 'battle' | 'lp' | 'move' | 'info' | 'win';
}

/** 화면 연출용 사건 */
export type DuelEvent =
  /** view: 공격 선언 때의 필드 (박치기가 끝날 때까지 이 모습으로 보여 준다) */
  | { t: 'attack'; from: CardRef; to: CardRef | null; view?: DuelView }
  /** 데미지 계산 (전투가 실제로 일어남) */
  | { t: 'battle'; from: CardRef; to: CardRef | null }
  /** view: 그 순간의 필드 (체인을 한 단계씩 보여 주는 데 쓴다) */
  | { t: 'activate'; ref: CardRef; code: number; seat: Seat; n: number; desc: string; view?: DuelView }
  | { t: 'solving'; n: number; view?: DuelView }
  /** 체인 n 처리가 끝난 직후 */
  | { t: 'solved'; n: number; view?: DuelView }
  | { t: 'negated'; n: number }
  | { t: 'chainEnd' }
  | { t: 'summon'; code: number; seat: Seat; how: 'normal' | 'special' | 'flip' | 'pendulum' }
  | { t: 'turn'; turn: number; seat: Seat }
  /** 드로우. codes는 드로우한 사람에게만 보이고 상대에게는 0 */
  | { t: 'draw'; seat: Seat; codes: number[] }
  /** 표시 형식이 바뀜 (공격 받아 뒤집힌 경우 포함). to: 'def' 수비 / 'atk' 공격, flip: 뒷면에서 앞면으로 */
  | { t: 'pos'; ref: CardRef; seat: Seat; to: 'atk' | 'def'; flip: boolean }
  | { t: 'phase'; phase: number }
  | { t: 'damage'; seat: Seat; amount: number }
  | { t: 'recover'; seat: Seat; amount: number }
  | { t: 'reveal'; codes: number[]; seat: Seat; title: string }
  /** 카드가 묘지 / 제외 / 엑스트라 덱(앞면)으로 갔다. seat = 그 더미의 주인. 뒷면 제외는 code 0 */
  | { t: 'toGrave'; code: number; from: CardRef; seat: Seat; destroyed: boolean; pile: 'grave' | 'banished' | 'extra' };

export type EndReason = 'lp' | 'deckout' | 'surrender' | 'timeout' | 'disconnect' | 'effect' | 'draw';

export interface DuelResult {
  winner: Seat | null;
  reason: EndReason;
  text: string;
}

/** 한 자리에서 보는 듀얼 화면 전체 */
export interface SeatState {
  view: DuelView;
  prompt: Prompt | null;
  /** 상대가 무언가를 고르는 중인지 */
  waitingFor: Seat | null;
  log: LogEntry[];
  events: DuelEvent[];
  result: DuelResult | null;
}
