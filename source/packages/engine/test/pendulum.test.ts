import { expect, test } from 'vitest';
import { duel } from './harness';

test('펜듈럼 존 카드로 한 특수 소환은 펜듈럼 소환 이벤트로 나온다', async () => {
  const d = await duel(
    { deck: Array(20).fill('DH 차덕'), hand: ['확격보 끼야', '확격보 라우트', '스카이블루 · 확격보', '플라워캣 · 확격보'] },
    { deck: Array(20).fill('DH 차덕') },
    { first: 0 },
  );
  // 실제 플레이처럼 패에서 펜듈럼 존에 발동
  d.idle('activate', '스카이블루 · 확격보', '펜듈럼 존');
  d.passChains();
  d.idle('activate', '플라워캣 · 확격보', '펜듈럼 존');
  d.passChains();
  const p = d.prompt;
  if (p.kind !== 'idle') throw new Error('idle 아님');
  const pend = p.actions.find((a) => a.act === 'spsummon' && a.card.ref.l & (8 | 512));
  expect(pend, '펜듈럼 소환 선택지').toBeTruthy();
  (d as unknown as { send(a: unknown): void }).send({ kind: 'idle', i: pend!.i });
  d.select(['확격보 끼야', '확격보 라우트']);
  d.auto();
  const log = d.log(0).join('\n');
  expect(log).toContain('「확격보 끼야」 펜듈럼 소환');
  expect(log).toContain('「확격보 라우트」 펜듈럼 소환');
  const ev = d.s.stateFor(0, { keepEvents: true }).events.filter((e) => e.t === 'summon' && e.how === 'pendulum');
  expect(ev.map((e) => (e as { code: number }).code).sort()).toEqual([100303, 100304]);
  const names = d.names(0, 'mzone');
  expect(names).toEqual(expect.arrayContaining(['확격보 끼야', '확격보 라우트']));
});

/** 펜듈럼 소환 중 나오는 자리 고르기를 순서대로 모은다 (위치 선택은 첫 번째로) */
function placeZones(d: Awaited<ReturnType<typeof duel>>): { l: number; s: number }[][] {
  const out: { l: number; s: number }[][] = [];
  const send = (a: unknown) => (d as unknown as { send(a: unknown): void }).send(a);
  for (let k = 0; k < 20; k++) {
    const q = d.s.currentPrompt;
    if (!q || q.kind === 'idle') break;
    if (q.kind === 'unselect') send({ kind: 'unselect', i: q.select.length ? 0 : null });
    else if (q.kind === 'place') {
      out.push(q.zones.map((z) => ({ l: z.l, s: z.s })));
      send({ kind: 'place', zones: [q.zones[0]] });
    } else if (q.kind === 'position') send({ kind: 'position', position: q.positions[0] });
    else break;
  }
  return out;
}

test('재정: 패의 몬스터는 링크 몬스터가 있어도 빈 메인 몬스터 존 어디든, 엑덱 앞면 펜듈럼은 링크 마커 앞(또는 엑스트라 몬스터 존)에만', async () => {
  // DH D 가위(마커 2·7·9)가 왼쪽 엑스트라 몬스터 존에 있으면 아래쪽 왼편·오른편 = 메인 0번, 2번을 가리킨다
  const d = await duel(
    {
      deck: ['스카이블루 · 확격보', ...Array(20).fill('DH 차덕')],
      hand: ['스카이블루 · 확격보', '플라워캣 · 확격보', '플라워캣 · 확격보', '확격보 라우트'],
      mzone: [{ name: 'DH D 가위', seq: 5 }],
    },
    { deck: Array(20).fill('DH 차덕') },
    { first: 0 },
  );
  d.idle('activate', '스카이블루 · 확격보', '펜듈럼 존');
  d.passChains();
  d.idle('activate', '플라워캣 · 확격보', '펜듈럼 존');
  d.passChains();
  // 플라워캣 · 확격보 펜듈럼 ①: 자신을 파괴하고 덱의 스카이블루 · 확격보를 엑스트라 덱에 앞면으로
  d.idle('activate', '플라워캣 · 확격보', '파괴하고');
  d.select(['스카이블루 · 확격보']);
  d.option('엑스트라');
  d.passChains();
  expect(d.log(0).join('\n')).toContain('내가 고른 것: 엑스트라 덱에 앞면 표시로 둔다');
  d.idle('activate', '플라워캣 · 확격보', '펜듈럼 존');
  d.passChains();
  const p = d.prompt;
  if (p.kind !== 'idle') throw new Error('idle 아님');
  const pend = p.actions.find((a) => a.act === 'spsummon' && a.card.ref.l & (8 | 512))!;
  (d as unknown as { send(a: unknown): void }).send({ kind: 'idle', i: pend.i });
  const [first, second] = placeZones(d);
  // 엑덱 쪽이 먼저: 링크 마커 앞 0번, 2번만 (엑스트라 몬스터 존은 가위가 이미 쓰고 있다)
  expect(first).toEqual([
    { l: 4, s: 0 },
    { l: 4, s: 2 },
  ]);
  // 패 쪽: 남은 빈 메인 몬스터 존 전부
  expect(second.map((z) => z.s)).toEqual([1, 2, 3, 4]);
});
