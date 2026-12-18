import { expect, test } from 'vitest';
import { duel, id, type Duel } from './harness';
const F = 'DH 차덕';
const DEBUG = !!process.env.COMBO_DEBUG;
const P = (d: Duel, tag: string) => {
  if (!DEBUG) return;
  const q = d.s.currentPrompt as any;
  if (!q) return console.log(tag, 'NONE', d.s.errors.slice(-3));
  console.log(tag, q.kind, q.hint ?? '', JSON.stringify(q.actions?.map((a: any) => a.act + ':' + a.card.code + ':' + (a.card.desc ?? '')) ?? q.options?.map((o: any) => o.desc ?? o.card?.code + ':' + (o.card?.desc ?? '')) ?? q.cards?.map((c: any) => c.code + '@' + c.ref.l + (c.ref.l === 4 ? ':' + c.ref.s : '')) ?? q.select?.map((c: any) => c.code + '@' + c.ref.l) ?? q.zones), q.min ?? '', q.max ?? '');
};
/** want: 고를 이름 순서. opt: 옵션 문구. chainOn: 체인할 카드 */
function run(d: Duel, tag: string, want: string[] = [], chainOn: string[] = [], opt: string[] = []) {
  for (let i = 0; i < 30 && d.kind() !== 'idle'; i++) {
    const q = d.prompt as any; P(d, tag + i);
    if (q.kind === 'effectyn') d.yes(true);
    else if (q.kind === 'yesno') d.yes(true);
    else if (q.kind === 'option') { const o = opt.find((t) => q.options.some((x: any) => x.desc.includes(t))); if (o) { opt.splice(opt.indexOf(o), 1); d.option(o); } else d.s.respond(q.player, { kind: 'option', i: 0 }, q.id); }
    else if (q.kind === 'chain') {
      const c = chainOn.find((n) => d.canChain(n));
      if (c) { chainOn.splice(chainOn.indexOf(c), 1); d.chain(c); } else if (q.forced) d.s.respond(q.player, { kind: 'chain', i: q.options[0].i }, q.id); else d.chain();
    } else if (q.kind === 'select') {
      const picks: number[] = [];
      for (const w of want) { const k = q.cards.findIndex((c: any, j: number) => c.code === id(w.split('#')[0]) && !picks.includes(j)); if (k >= 0 && picks.length < q.max) { picks.push(k); } }
      if (picks.length >= Math.max(1, q.min)) { for (const k of picks) want.splice(want.findIndex((w) => id(w.split('#')[0]) === q.cards[k].code), 1); d.s.respond(q.player, { kind: 'select', picks }, q.id); }
      else d.s.respond(q.player, { kind: 'select', picks: [...Array(Math.max(1, q.min)).keys()] }, q.id);
    } else if (q.kind === 'unselect') {
      // want[0]만 본다. "이름#9"면 그 레벨인 카드만
      const [nm, lvStr] = (want[0] ?? '').split('#');
      const lvOf = (c: any) => (d.view(0).players[0] as any).mzone[c.ref.s]?.level;
      const k = want.length ? q.select.findIndex((c: any) => c.code === id(nm) && (!lvStr || (c.ref.l === 4 && lvOf(c) === Number(lvStr)))) : -1;
      if (k >= 0) { want.shift(); d.s.respond(q.player, { kind: 'unselect', i: k }, q.id); }
      else d.s.respond(q.player, { kind: 'unselect', i: q.canFinish ? null : 0 }, q.id);
    } else d.auto();
  }
}
const st = (d: Duel, tag: string) => {
  if (!DEBUG) return;
  const v = d.view(0).players[0] as any;
  console.log('== ' + tag + ' ' + JSON.stringify({ M: v.mzone.map((c: any) => c && `${c.code}:${c.level ?? c.rank ?? c.link}`), S: v.szone.map((c: any) => c?.code ?? null), H: d.names(0, 'hand'), G: d.names(0, 'grave'), EX: v.extra.map((c: any) => c.code + (c.pos === 1 ? 'u' : '')), LP: v.lp, B: d.names(0, 'banished') }));
};
/** 스카이블루 · 확격보 + 확격보 라우트 두 장으로 확격보 · 스카이블루 BA까지 (2026-12-18 확인) */
test('두 장 전개: 스카이블루 · 확격보 + 확격보 라우트 → 스카이블루 A, B, 차몽 → BA', async () => {
  const d = await duel(
    {
      hand: ['스카이블루 · 확격보', '확격보 라우트'],
      deck: ['확격보 라우트', '플라워캣 · 확격보', '플라워캣 · 확격보', '확격보 끼야', '확격보 끼야', '스카이블루 · 확격보', '확격보 - 탈출', '확격보 - 확보', ...Array(12).fill(F)],
      extra: ['확격보 · 차덕', '확격보 · 스카이블루 A', '확격보 · 스카이블루 B', '확격보 · 차몽', '확격보 · 스카이블루 BA'],
    },
    { deck: Array(20).fill(F) },
    { first: 0 },
  );
  // 1. 라우트 일반 소환 → ② 플라워캣 서치
  d.idle('summon', '확격보 라우트'); run(d, 'a', ['플라워캣 · 확격보'], ['확격보 라우트']);
  // 2. 스카이블루 펜듈럼 존 → P①: 자신 특수 소환, 덱의 라우트 묘지로 → 라우트 ① 탈출 서치
  d.idle('activate', '스카이블루 · 확격보', '펜듈럼 존'); d.passChains();
  d.idle('activate', '스카이블루 · 확격보', '펜듈럼:'); run(d, 'b', ['확격보 라우트', '확격보 - 탈출'], ['확격보 라우트']);
  st(d, '2');
  // 3. 플라워캣 ①
  d.idle('spsummon', '플라워캣 · 확격보'); run(d, 'c');
  // 4. 차덕 싱크로: 차덕 ① 스카이블루 소생, 플라워캣 ② 라우트 레벨 9
  d.idle('spsummon', '확격보 · 차덕'); run(d, 'd', ['스카이블루 · 확격보', '플라워캣 · 확격보', '확격보 라우트', '스카이블루 · 확격보'], ['플라워캣 · 확격보']);
  st(d, '4');
  // 5. 스카이블루 ②: 라우트(레벨 1) 파괴 → 덱에서 끼야, 차덕을 레벨 9로
  d.idle('activate', '스카이블루 · 확격보', '②'); run(d, 'e', ['확격보 라우트#1', '확격보 끼야', '확격보 · 차덕'], [], ['9로']);
  st(d, '5');
  // 6. 스카이블루(튜너 3) + 차덕(레벨 9 싱크로) → 스카이블루 A
  d.idle('spsummon', '확격보 · 스카이블루 A'); run(d, 'f', ['스카이블루 · 확격보', '확격보 · 차덕']);
  st(d, '6');
  P(d, 'IDLE6');
  // 7. 탈출 (A ③으로 패에서): 코스트로 끼야(A ①로 제외되지 않음) → 묘지의 플라워캣을 라우트와 같은 레벨 9로 소생 → B
  d.idle('activate', '확격보 - 탈출'); run(d, 'g', ['확격보 끼야', '플라워캣 · 확격보', '확격보 라우트#9', '확격보 · 스카이블루 B', '플라워캣 · 확격보#9', '확격보 라우트#9', '스카이블루 · 확격보'], [], ['같게', '레벨']);
  st(d, '7');
  P(d, 'IDLE7');
  // 8. B ②: 소재 플라워캣 제거 → 묘지의 라우트 레벨 9로 소생. 플라워캣 ③ → 확보 서치
  d.idle('activate', '확격보 · 스카이블루 B', '②'); run(d, 'h', ['플라워캣 · 확격보', '확격보 라우트', '확격보 - 확보'], ['플라워캣 · 확격보'], ['특수 소환', '소생', '묘지']);
  st(d, '8');
  // 9. 차몽: 끼야 + 라우트
  d.idle('spsummon', '확격보 · 차몽'); run(d, 'i', ['확격보 끼야', '확격보 라우트']);
  st(d, '9');
  // 10. 차몽 ②: 1500 LP, 덱의 펜듈럼 2장을 펜듈럼 존에
  d.idle('activate', '확격보 · 차몽', '②'); run(d, 'j', ['스카이블루 · 확격보', '플라워캣 · 확격보']);
  st(d, '10');
  // 11. 확보: 펜듈럼 존의 스카이블루를 파괴 → 덱에서 끼야 특수 소환
  d.idle('activate', '확격보 - 확보'); run(d, 'k', ['스카이블루 · 확격보', '확격보 끼야'], [], ['특수 소환']);
  st(d, '11');
  P(d, 'IDLE11');
  // 12. BA
  d.idle('spsummon', '확격보 · 스카이블루 BA'); run(d, 'l', ['확격보 · 차몽', '확격보 · 스카이블루 A', '확격보 · 스카이블루 B', '확격보 끼야', '확격보 · 스카이블루 B'], ['확격보 · 스카이블루 BA', '확격보 - 탈출']);
  st(d, '12');
  expect(d.s.errors.filter((e) => !e.includes('c0.lua'))).toEqual([]);
  const m = d.names(0, 'mzone');
  expect(m).toContain('확격보 · 스카이블루 BA');
  // 탈출 ②로 B, BA ②로 묘지의 확격보 4장이 돌아온다
  expect(m).toEqual(expect.arrayContaining(['확격보 · 스카이블루 B', '확격보 · 차몽', '확격보 끼야', '확격보 라우트', '스카이블루 · 확격보']));
  expect(d.lp(0)).toBe(6500);
});
