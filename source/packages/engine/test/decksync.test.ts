import { describe, expect, it } from 'vitest';
import type { Deck } from '@core-duel/shared';
import { mergeDecks } from '../../../apps/client/src/online/deckSync';
import { sampleDeck } from '../../../apps/client/src/data';

const d = (id: string, t: number, name = id): Deck => ({ id, name, main: [100101], extra: [], updatedAt: t });

describe('덱 계정 동기화: 합치기', () => {
  it('처음 맞출 때는 양쪽 덱을 모두 남기고, 같은 덱은 나중에 고친 쪽', () => {
    const out = mergeDecks([d('a', 5, '로컬a'), d('b', 1)], [d('a', 9, '서버a'), d('c', 1)], null);
    expect(out.map((x) => x.name)).toEqual(['서버a', 'b', 'c']);
  });
  it('지난번에 맞춘 뒤 다른 기기에서 지운 덱은 지우고, 이 기기에서 지운 덱도 되살리지 않는다', () => {
    const out = mergeDecks([d('a', 1), d('new', 2)], [d('b', 1), d('srvnew', 3)], new Set(['a', 'b']));
    expect(out.map((x) => x.id)).toEqual(['new', 'srvnew']);
  });
  it('새 기기의 손대지 않은 샘플 덱은 계정 덱으로 바뀐다', () => {
    const sample: Deck = { id: 's', name: '샘플 덱', ...sampleDeck(), updatedAt: 1 };
    expect(mergeDecks([sample], [d('mine', 1)], null).map((x) => x.id)).toEqual(['mine']);
    // 계정에 덱이 없으면 샘플 덱을 그대로 둔다
    expect(mergeDecks([sample], [], null).map((x) => x.id)).toEqual(['s']);
  });
});
