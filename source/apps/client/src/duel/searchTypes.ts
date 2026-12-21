import type { BotLevel, DeckList, ReplayEntry, Seat, SeatSetup } from '@core-duel/engine';
import type { Answer } from '@core-duel/engine/protocol';

export interface SearchRequest {
  id: number;
  decks: [DeckList, DeckList];
  firstSeat: Seat;
  seed: string[];
  setup?: [SeatSetup, SeatSetup];
  responses: ReplayEntry[];
  seat: Seat;
  mem: { level: BotLevel; lastPromptId: number; attempt: number; turn: number; used: [string, number][]; lastCode: number; lastAct: string };
}
export type SearchReply = { id: number; answer: Answer; error?: undefined } | { id: number; error: string; answer?: undefined };
