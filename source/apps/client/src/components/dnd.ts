export const DRAG_TYPE = 'application/x-core-duel-card';

export interface DragPayload {
  id: number;
  from: 'pool' | 'main' | 'extra';
  /** 덱에서 끌 때 그 영역 안의 위치 */
  index?: number;
}
