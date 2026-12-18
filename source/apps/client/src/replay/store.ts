// 리플레이 저장소: 이 브라우저(localStorage)에 최근 대전을 보관한다
import type { DeckList, ReplayEntry, Seat, SeatSetup } from '@core-duel/engine';

export interface ReplayRecord {
  id: string;
  created: number;
  mode: 'cpu' | 'local' | 'online';
  names: [string, string];
  decks: [DeckList, DeckList];
  firstSeat: Seat;
  seed: string[];
  setup?: [SeatSetup, SeatSetup];
  entries: ReplayEntry[];
  /** 기본으로 보여 줄 자리 (CPU 대전이면 사람 쪽) */
  viewSeat: Seat;
  winner: Seat | null;
  resultText: string;
  turns: number;
  cpuLevel?: string;
}

const KEY = 'core-duel.replays';
const MAX = 20;

export function listReplays(): ReplayRecord[] {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as ReplayRecord[]) : [];
  } catch {
    return [];
  }
}

export function saveReplay(r: ReplayRecord): void {
  const all = [r, ...listReplays().filter((x) => x.id !== r.id)].slice(0, MAX);
  // 저장 공간이 모자라면 오래된 것부터 지운다
  for (let n = all.length; n > 0; n--) {
    try {
      localStorage.setItem(KEY, JSON.stringify(all.slice(0, n)));
      return;
    } catch {
      /* 하나 줄여서 다시 */
    }
  }
}

export function deleteReplay(id: string): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(listReplays().filter((x) => x.id !== id)));
  } catch {
    /* 무시 */
  }
}
