import { LOC, type CardRef } from '@core-duel/engine/protocol';

/** 엔진의 위치 표기(펜듈럼 존, 필드 존)를 화면의 칸 번호로 맞춘 키 */
export const refKey = (r: CardRef) => {
  const l = r.l & LOC.OVERLAY ? 'o' : r.l === LOC.FZONE || r.l === LOC.PZONE ? LOC.SZONE : r.l;
  const s = r.l === LOC.FZONE ? 5 : r.l === LOC.PZONE ? (r.s === 0 ? 0 : 4) : r.s;
  return `${r.c}:${l}:${s}${r.o !== undefined ? `:${r.o}` : ''}`;
};
