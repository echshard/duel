import type { Deck } from './types';

/**
 * 덱 코드: "CD1." + Base64URL( "<메인>|<엑스트라>" )
 * 각 영역은 "<카드id>x<장수>"를 쉼표로 이은 것. 예) 100101x3,100103x2|100105x1
 */
export const DECK_CODE_PREFIX = 'CD1.';

export class DeckCodeError extends Error {}

function toBase64Url(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(s: string): string {
  const b64 = s.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (s.length % 4)) % 4);
  let bin: string;
  try {
    bin = atob(b64);
  } catch {
    throw new DeckCodeError('덱 코드 형식이 올바르지 않습니다.');
  }
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

function packZone(ids: number[]): string {
  const counts = new Map<number, number>();
  for (const id of ids) counts.set(id, (counts.get(id) ?? 0) + 1);
  return [...counts].map(([id, n]) => `${id}x${n}`).join(',');
}

function unpackZone(s: string): number[] {
  if (s === '') return [];
  const out: number[] = [];
  for (const part of s.split(',')) {
    const m = /^(\d{1,9})x(\d{1,2})$/.exec(part);
    if (!m) throw new DeckCodeError('덱 코드 형식이 올바르지 않습니다.');
    const id = Number(m[1]);
    const n = Number(m[2]);
    if (n < 1 || n > 60) throw new DeckCodeError('덱 코드의 장수가 올바르지 않습니다.');
    for (let i = 0; i < n; i++) out.push(id);
  }
  return out;
}

export function encodeDeckCode(deck: Pick<Deck, 'main' | 'extra'>): string {
  return DECK_CODE_PREFIX + toBase64Url(`${packZone(deck.main)}|${packZone(deck.extra)}`);
}

export interface DecodedDeck {
  main: number[];
  extra: number[];
  /** 카드 풀에 없어 건너뛴 id */
  skipped: number[];
}

/** knownIds를 주면 없는 카드는 건너뛰고 skipped에 담는다 */
export function decodeDeckCode(code: string, knownIds?: ReadonlySet<number>): DecodedDeck {
  const trimmed = code.trim();
  if (!trimmed.startsWith(DECK_CODE_PREFIX)) throw new DeckCodeError(`덱 코드는 "${DECK_CODE_PREFIX}"로 시작해야 합니다.`);
  const body = fromBase64Url(trimmed.slice(DECK_CODE_PREFIX.length));
  const zones = body.split('|');
  if (zones.length !== 2) throw new DeckCodeError('덱 코드 형식이 올바르지 않습니다.');
  const main = unpackZone(zones[0]);
  const extra = unpackZone(zones[1]);
  if (!knownIds) return { main, extra, skipped: [] };
  const skipped = new Set<number>();
  const keep = (id: number) => (knownIds.has(id) ? true : (skipped.add(id), false));
  return { main: main.filter(keep), extra: extra.filter(keep), skipped: [...skipped] };
}
