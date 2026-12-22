import type { BotLevel, DeckList, ReplayEntry, Seat, SeatSetup } from '@core-duel/engine';
import type { Answer } from '@core-duel/engine/protocol';

export interface SearchRequest {
  id: number;
  /** idle: 자기 차례 행동, chain: 상대 차례 방해 */
  kind: 'idle' | 'chain';
  /** 초월: 상대 패 트랩 가정 */
  assumeHandTraps: boolean;
  /** 초월: 학습한 승률 예측으로 판단하고 더 깊게 읽는다 */
  deep: boolean;
  decks: [DeckList, DeckList];
  firstSeat: Seat;
  seed: string[];
  setup?: [SeatSetup, SeatSetup];
  responses: ReplayEntry[];
  seat: Seat;
  mem: { level: BotLevel; lastPromptId: number; attempt: number; turn: number; used: [string, number][]; lastCode: number; lastAct: string };
}
export type SearchReply = { id: number; answer: Answer; error?: undefined } | { id: number; error: string; answer?: undefined };
