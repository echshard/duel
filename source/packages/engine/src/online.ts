// 온라인 대전 WebSocket 메시지 (클라이언트 ↔ 서버)
import type { Answer, DuelResult, Seat, SeatState } from './protocol';

export type ChainMode = 'auto' | 'when-possible' | 'always';
export type Hand = 'rock' | 'paper' | 'scissors';

export interface PublicUser {
  id: number;
  name: string;
  rating: number;
  wins: number;
  losses: number;
}

export type ClientMsg =
  | { t: 'queue.join'; deckId: string }
  | { t: 'queue.leave' }
  | { t: 'room.create'; deckId: string }
  | { t: 'room.join'; code: string; deckId: string }
  | { t: 'room.leave' }
  | { t: 'rps'; hand: Hand }
  | { t: 'first'; goFirst: boolean }
  | { t: 'duel.respond'; promptId: number; answer: Answer }
  | { t: 'duel.surrender' }
  | { t: 'settings'; chainMode: ChainMode }
  | { t: 'ping' };

export interface OpponentInfo {
  name: string;
  rating: number;
  mainCount: number;
  extraCount: number;
}

export type ServerMsg =
  | { t: 'hello'; user: PublicUser }
  | { t: 'queue.waiting'; since: number }
  | { t: 'queue.left' }
  | { t: 'room.created'; code: string }
  | { t: 'room.left' }
  | { t: 'match.found'; ranked: boolean; opponent: OpponentInfo }
  | { t: 'rps.request'; round: number; deadline: number }
  | { t: 'rps.result'; mine: Hand; theirs: Hand; outcome: 'win' | 'lose' | 'draw' }
  | { t: 'first.request'; deadline: number }
  | { t: 'first.waiting' }
  | { t: 'duel.state'; seat: Seat; names: [string, string]; state: SeatState; deadline: number | null; serverNow: number }
  | { t: 'duel.end'; result: DuelResult; youWon: boolean | null; ratingChange: number | null; user: PublicUser | null }
  | { t: 'notice'; text: string }
  | { t: 'error'; message: string }
  | { t: 'pong' };
