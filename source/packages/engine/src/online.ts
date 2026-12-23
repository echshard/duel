// 온라인 대전 WebSocket 메시지 (클라이언트 ↔ 서버)
import type { Answer, DuelResult, Seat, SeatState } from './protocol';

export type ChainMode = 'auto' | 'when-possible' | 'always';
export type Hand = 'rock' | 'paper' | 'scissors';
/** 필드 꾸미기 (BS 필드는 업적 보상, 서버가 계정 업적을 확인한다) */
export type FieldSkin = 'normal' | 'bs';

export interface PublicUser {
  id: number;
  name: string;
  rating: number;
  wins: number;
  losses: number;
}

export type ClientMsg =
  | { t: 'queue.join'; deckId: string; field?: FieldSkin }
  | { t: 'queue.leave' }
  | { t: 'room.create'; deckId: string; field?: FieldSkin }
  | { t: 'room.join'; code: string; deckId: string; field?: FieldSkin }
  | { t: 'room.leave' }
  | { t: 'rps'; hand: Hand }
  | { t: 'first'; goFirst: boolean }
  | { t: 'duel.respond'; promptId: number; answer: Answer }
  | { t: 'duel.surrender' }
  | { t: 'settings'; chainMode: ChainMode }
  | { t: 'chat'; text: string }
  | { t: 'ping' };

export interface OpponentInfo {
  name: string;
  rating: number;
  mainCount: number;
  extraCount: number;
}

export interface DuelClock {
  left: [number, number];
  running: Seat | null;
  max: number;
  /** 돌고 있는 시계가 실제로 줄기 시작할 때까지 남은 ms (체인 연출 시간) */
  wait?: number;
}

export interface ChatLine {
  id: number;
  seat: Seat;
  name: string;
  text: string;
  at: number;
}

/** 채팅 한 줄의 최대 글자 수 */
export const CHAT_MAX = 120;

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
  | {
      t: 'duel.state';
      seat: Seat;
      names: [string, string];
      /** 자리별 필드 꾸미기 */
      fields?: [FieldSkin, FieldSkin];
      state: SeatState;
      deadline: number | null;
      serverNow: number;
      /** 듀얼 시간: serverNow 시점의 자리별 남은 ms와 지금 줄어드는 자리 */
      clock?: DuelClock;
      /** 연결이 끊긴 자리의 재접속 마감 (서버 시각 ms) */
      away?: [number | null, number | null];
    }
  | { t: 'chat'; lines: ChatLine[]; reset?: boolean }
  | { t: 'duel.end'; result: DuelResult; youWon: boolean | null; ratingChange: number | null; user: PublicUser | null }
  | { t: 'notice'; text: string }
  | { t: 'error'; message: string }
  | { t: 'pong' };
