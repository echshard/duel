// 판 상태를 숫자 묶음으로 바꾼다: 학습한 점수 기준(승률 예측)에 넣는 값.
// seat 입장에서 보이는 것만 쓴다 (상대 패·덱·세트 카드의 정체는 쓰지 않는다).
import type { Card } from '@core-duel/shared';
import type { CardView, DuelView, PlayerView, Seat } from './protocol';

/** 카드 번호 → 칸 번호 (카드 목록 순서) */
export function makeCardIndex(cards: Card[]): Map<number, number> {
  return new Map(cards.map((c, i) => [c.id, i]));
}

const FACEDOWN = 0xa;

/** 한쪽 플레이어 몫의 칸 수: 몬스터존·마함존(앞면)·묘지·제외 카드별 + 합계 10개 */
const sideLen = (n: number) => n * 4 + 10;
/** 전체 길이 */
export const featureLength = (n: number) => sideLen(n) * 2 + n + 3;

function side(out: Float32Array, off: number, p: PlayerView, idx: Map<number, number>, n: number) {
  let mons = 0;
  let atkSum = 0;
  let atkMax = 0;
  for (const c of p.mzone) {
    if (!c) continue;
    mons++;
    if (c.pos & FACEDOWN) continue;
    const i = idx.get(c.code);
    if (i !== undefined) out[off + i] += 1;
    const a = Math.min(c.atk ?? 0, 8000) / 1000;
    atkSum += a;
    atkMax = Math.max(atkMax, a);
  }
  let sets = 0;
  for (let k = 0; k < p.szone.length; k++) {
    const c: CardView | null = p.szone[k];
    if (!c) continue;
    if (c.pos & FACEDOWN) {
      sets++;
      continue;
    }
    const i = idx.get(c.code);
    if (i !== undefined) out[off + n + i] += 1;
  }
  for (const c of p.grave) {
    const i = idx.get(c.code);
    if (i !== undefined) out[off + 2 * n + i] += 1;
  }
  for (const c of p.banished) {
    const i = idx.get(c.code);
    if (i !== undefined) out[off + 3 * n + i] += 1;
  }
  const a = off + 4 * n;
  out[a] = mons;
  out[a + 1] = atkSum;
  out[a + 2] = atkMax;
  out[a + 3] = sets;
  out[a + 4] = p.hand.length;
  out[a + 5] = p.deck / 10;
  out[a + 6] = p.grave.length / 5;
  out[a + 7] = p.banished.length / 5;
  out[a + 8] = Math.max(0, p.lp) / 1000;
  out[a + 9] = p.extraCount / 5;
}

/** seat 입장의 특징값. nextIsMe: 다음 차례가 seat인지 */
export function extractFeatures(view: DuelView, seat: Seat, cards: Card[], idx: Map<number, number>, nextIsMe: boolean): Float32Array {
  const n = cards.length;
  const out = new Float32Array(featureLength(n));
  side(out, 0, view.players[seat], idx, n);
  side(out, sideLen(n), view.players[1 - seat], idx, n);
  const h = sideLen(n) * 2;
  for (const c of view.players[seat].hand) {
    const i = idx.get(c.code);
    if (i !== undefined) out[h + i] += 1;
  }
  out[h + n] = nextIsMe ? 1 : 0;
  out[h + n + 1] = Math.min(view.turn, 20) / 10;
  out[h + n + 2] = 1; // 상수항
  return out;
}
