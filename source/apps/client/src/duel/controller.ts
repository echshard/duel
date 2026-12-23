import type { Answer, Seat, SeatState } from '@core-duel/engine/protocol';
import type { ChainMode, ChatLine, FieldSkin } from '@core-duel/engine/online';

/** 듀얼 화면이 보는 상태. 로컬(한 화면 2인)과 온라인이 같은 형식 */
export interface ControllerState {
  mode: 'local' | 'online' | 'replay';
  /** 지금 화면에 보여 줄 자리 */
  seat: Seat;
  names: [string, string];
  /** 온라인: 자리별 필드 꾸미기 (서버가 확인한 값) */
  fields?: [FieldSkin, FieldSkin];
  st: SeatState | null;
  /** 로컬: 다음 사람에게 화면을 넘기기 전 가림막 */
  cover: { nextSeat: Seat } | null;
  /** 온라인: 연결 상태와 안내 */
  status?: string | null;
  /** 상대 접속 끊김 등 */
  notice?: string | null;
  /** 응답 마감 (서버 시계 기준을 로컬 시계로 환산한 ms) */
  deadline?: number | null;
  error?: string | null;
  /** 온라인: 듀얼 시간. at(로컬 ms) 시점의 자리별 남은 ms */
  clock?: { left: [number, number]; running: Seat | null; max: number; at: number; wait?: number } | null;
  /** 온라인: 연결이 끊긴 자리의 재접속 마감 (로컬 ms) */
  away?: [number | null, number | null];
  /** 온라인: 대전 채팅 */
  chat?: ChatLine[];
  /** 온라인: 서버와 연결되어 있는지 */
  online?: boolean;
  /** 튜토리얼: 지금 단계 안내 */
  tutorial?: TutorialView;
}

/** 튜토리얼 안내 상태 */
export interface TutorialView {
  title: string;
  /** 지금 단계 번호 (0부터)와 전체 단계 수 */
  step: number;
  total: number;
  /** 안내 문구 (자동으로 진행 중이면 null) */
  say: string | null;
  /** 반짝일 카드 위치 (refKey) */
  targets: string[];
  /** 고를 카드 (이름이 같은 카드는 어느 것이든 된다) */
  codes: number[];
  /** 눌러야 할 버튼의 응답 (JSON) */
  expect: string | null;
  /** 틀린 것을 누른 횟수 (흔들림 연출용) */
  wrong: number;
  /** 끝났으면 마무리 설명 */
  done: string[] | null;
  /** 진행이 어긋나 자유롭게 두는 중 */
  free: boolean;
}

export interface DuelController {
  get(): ControllerState;
  subscribe(fn: () => void): () => void;
  respond(answer: Answer, promptId: number): void;
  surrender(): void;
  /** 로컬: 가림막을 걷고 다음 사람 화면으로 */
  uncover(): void;
  dispose(): void;
  /** 온라인: 채팅 보내기 */
  chat?(text: string): void;
  /** 듀얼 중에 체인 확인 방식 바꾸기 */
  setChainMode?(mode: ChainMode): void;
  /** 튜토리얼: 끝난 뒤 다음 레슨 / 다시 하기 / 목록 */
  tutorialNav?(to: 'next' | 'retry' | 'list'): void;
  /** 튜토리얼: 다음 레슨이 있는지 */
  tutorialHasNext?: boolean;
}
