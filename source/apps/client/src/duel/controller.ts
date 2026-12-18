import type { Answer, Seat, SeatState } from '@core-duel/engine/protocol';

/** 듀얼 화면이 보는 상태. 로컬(한 화면 2인)과 온라인이 같은 형식 */
export interface ControllerState {
  mode: 'local' | 'online' | 'replay';
  /** 지금 화면에 보여 줄 자리 */
  seat: Seat;
  names: [string, string];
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
}

export interface DuelController {
  get(): ControllerState;
  subscribe(fn: () => void): () => void;
  respond(answer: Answer, promptId: number): void;
  surrender(): void;
  /** 로컬: 가림막을 걷고 다음 사람 화면으로 */
  uncover(): void;
  dispose(): void;
}
