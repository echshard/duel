import { expect, test } from 'vitest';
import cardsJson from '../../cards/data/cards.json' with { type: 'json' };
import type { Card } from '@core-duel/shared';
import { duel, id, type Duel } from './harness';
import { botAnswer, newBotMemory } from '../src/bot';
import type { Seat } from '../src/protocol';

const CARDS = new Map((cardsJson as Card[]).map((c) => [c.id, c]));
const F = 'DH 차덕';

/** 한 자리는 봇, 다른 자리는 아무것도 하지 않는 상대로 메인 페이즈 1을 끝까지 */
function botTurn(d: Duel, seat: Seat, trace = false) {
  const mem = newBotMemory();
  for (let i = 0; i < 400; i++) {
    const p = d.s.currentPrompt;
    if (!p) break;
    if (p.player !== seat) {
      // 상대: 체인하지 않고 지나간다
      if (p.kind === 'chain') d.s.respond(p.player, { kind: 'chain', i: p.forced ? p.options[0].i : null }, p.id);
      else break;
      continue;
    }
    const ans = botAnswer({ prompt: p, view: d.s.buildView(seat), cards: CARDS, mem });
    if (trace) console.log(p.kind, p.hint ?? '', JSON.stringify(ans).slice(0, 80), p.kind === 'select' && 'picks' in ans && ans.picks ? ans.picks.map((i) => CARDS.get(p.cards[i].code)?.name).join(',') + ' / ' + p.cards.map((c) => CARDS.get(c.code)?.name).join(',') : p.kind === 'unselect' && 'i' in ans && ans.i !== null ? CARDS.get(p.select[ans.i]?.code)?.name : '');
    // 메인 페이즈가 끝나면 멈춘다
    if (p.kind === 'idle' && 'phase' in ans) { if (trace) console.log('IDLE', JSON.stringify(p.actions.map((a) => a.act + ':' + a.card.code + ':' + (a.card.desc ?? '')))); break; }
    if (trace && p.kind === 'idle' && 'i' in ans) console.log('  ->', JSON.stringify(p.actions.find((a) => a.i === ans.i)?.card.code), p.actions.find((a) => a.i === ans.i)?.act, p.actions.find((a) => a.i === ans.i)?.card.desc ?? '');
    const err = d.s.respond(seat, ans, p.id);
    if (err && trace) console.log('ERR', err);
  }
}

test('봇: 스카이블루 · 확격보 + 확격보 라우트 두 장으로 BA까지 간다', async () => {
  const d = await duel(
    {
      hand: ['스카이블루 · 확격보', '확격보 라우트'],
      deck: ['확격보 라우트', '플라워캣 · 확격보', '플라워캣 · 확격보', '확격보 끼야', '확격보 끼야', '스카이블루 · 확격보', '확격보 - 탈출', '확격보 - 확보', ...Array(12).fill(F)],
      extra: ['확격보 · 차덕', '확격보 · 스카이블루 A', '확격보 · 스카이블루 B', '확격보 · 차몽', '확격보 · 스카이블루 BA'],
    },
    { deck: Array(20).fill(F) },
    { first: 0 },
  );
  botTurn(d, 0, !!process.env.BOT_TRACE);
  expect(d.s.errors.filter((e) => !e.includes('c0.lua'))).toEqual([]);
  expect(d.names(0, 'mzone')).toContain('확격보 · 스카이블루 BA');
});

test('봇: 스카이블루 · 확격보 한 장으로 BA까지 간다 (묘지로 보낸 라우트로 라우트를 하나 더)', async () => {
  const d = await duel(
    {
      hand: ['스카이블루 · 확격보'],
      deck: ['확격보 라우트', '확격보 라우트', '확격보 라우트', '플라워캣 · 확격보', '플라워캣 · 확격보', '확격보 끼야', '확격보 끼야', '스카이블루 · 확격보', '확격보 - 탈출', '확격보 - 확보', ...Array(10).fill(F)],
      extra: ['확격보 · 차덕', '확격보 · 스카이블루 A', '확격보 · 스카이블루 B', '확격보 · 차몽', '확격보 · 스카이블루 BA'],
    },
    { deck: Array(20).fill(F) },
    { first: 0 },
  );
  botTurn(d, 0, !!process.env.BOT_TRACE);
  expect(d.s.errors.filter((e) => !e.includes('c0.lua'))).toEqual([]);
  expect(d.names(0, 'mzone')).toContain('확격보 · 스카이블루 BA');
});

test('봇: 확격보 라우트 한 장으로 BA까지 간다 (② 서치로 스카이블루 · 확격보)', async () => {
  const d = await duel(
    {
      hand: ['확격보 라우트'],
      deck: ['확격보 라우트', '확격보 라우트', '스카이블루 · 확격보', '플라워캣 · 확격보', '플라워캣 · 확격보', '확격보 끼야', '확격보 끼야', '스카이블루 · 확격보', '확격보 - 탈출', '확격보 - 확보', ...Array(10).fill(F)],
      extra: ['확격보 · 차덕', '확격보 · 스카이블루 A', '확격보 · 스카이블루 B', '확격보 · 차몽', '확격보 · 스카이블루 BA'],
    },
    { deck: Array(20).fill(F) },
    { first: 0 },
  );
  botTurn(d, 0, !!process.env.BOT_TRACE);
  expect(d.s.errors.filter((e) => !e.includes('c0.lua'))).toEqual([]);
  expect(d.names(0, 'mzone')).toContain('확격보 · 스카이블루 BA');
});

test('봇: 스카이블루 · 확격보 한 장으로 B까지 간다', async () => {
  const d = await duel(
    { hand: ['스카이블루 · 확격보'], deck: ['확격보 라우트', '플라워캣 · 확격보', '확격보 끼야', ...Array(15).fill(F)], extra: ['확격보 · 차덕', '확격보 · 스카이블루 A', '확격보 · 스카이블루 B'] },
    { deck: Array(20).fill(F) },
    { first: 0 },
  );
  botTurn(d, 0, !!process.env.BOT_TRACE);
  const m = d.names(0, 'mzone');
  expect(m.some((n) => n === '확격보 · 스카이블루 B' || n === '확격보 · 스카이블루 A')).toBe(true);
});
void id;

test('봇: 바이오 코어 A 한 장으로 스카이블루 • BC 의식 소환까지', async () => {
  const d = await duel(
    { hand: ['바이오 코어 A'], deck: ['바이오 코어 D', '바이오 코어 H', '스카이블루 • BC', '스카이블루 • BS', ...Array(15).fill(F)], extra: ['BS 벨', '바이오 코어 ADH'] },
    { deck: Array(20).fill(F) },
    { first: 0 },
  );
  botTurn(d, 0, !!process.env.BOT_TRACE);
  expect(d.s.errors.filter((e) => !e.includes('c0.lua'))).toEqual([]);
  expect(d.names(0, 'mzone')).toContain('스카이블루 • BC');
});

test('봇: DH 스카이블루 · DH 시작으로 마인화 융합까지', async () => {
  const d = await duel(
    { hand: ['스카이블루 · DH', '플라워캣 · DH', '레밍턴 · DH'], deck: ['DH 차덕', '마인화', 'DH 시은', 'DH 시은', ...Array(10).fill('확격보 - 격리')], extra: ['DH D 가위', '버그의 마인', '가위의 마인'] },
    { deck: Array(20).fill(F) },
    { first: 0 },
  );
  botTurn(d, 0, !!process.env.BOT_TRACE);
  expect(d.s.errors.filter((e) => !e.includes('c0.lua'))).toEqual([]);
  const m = d.names(0, 'mzone');
  expect(m.some((n) => n === '버그의 마인' || n === '가위의 마인' || n === 'DH D 가위')).toBe(true);
});

test('봇: DH 스카이블루 · DH 한 장 전개 (가위의 마인 + 버그의 마인)', async () => {
  const brick = '확격보 - 격리';
  const d = await duel(
    {
      hand: ['스카이블루 · DH', brick, brick, brick, brick],
      deck: [
        'DH 시선', 'DH 시선', '레밍턴 · DH', '레밍턴 · DH', '레밍턴 · DH', '플라워캣 · DH', '플라워캣 · DH', 'DH 리본', 'DH 리본',
        'DH 시은', 'DH 시은', 'DH 차덕', 'DH 차덕', 'DH 차덕', '마인화', '마인화', '마인화', '스카이블루 · DH', '스카이블루 · DH',
        'DH 버그', 'DH 리벤지', ...Array(5).fill(F),
      ],
      extra: ['DH D 고양이', 'DH D 고양이', 'DH D 가위', 'DH D 가위', '버그의 마인', '버그의 마인', '가위의 마인', '가위의 마인'],
    },
    { deck: Array(20).fill(F) },
    { first: 0 },
  );
  botTurn(d, 0, !!process.env.BOT_TRACE);
  expect(d.s.errors.filter((e) => !e.includes('c0.lua'))).toEqual([]);
  const m = d.names(0, 'mzone');
  if (process.env.BOT_TRACE) console.log('FIELD', m);
  expect(m).toContain('가위의 마인');
  expect(m).toContain('버그의 마인');
});

test('봇: DH 시선 한 장 전개 (시선 → 스카이블루 · DH → 같은 필드)', async () => {
  const brick = '확격보 - 격리';
  const d = await duel(
    {
      hand: ['DH 시선', brick, brick, brick, brick],
      deck: [
        'DH 시선', 'DH 시선', '레밍턴 · DH', '레밍턴 · DH', '레밍턴 · DH', '플라워캣 · DH', '플라워캣 · DH', 'DH 리본', 'DH 리본',
        'DH 시은', 'DH 시은', 'DH 차덕', 'DH 차덕', 'DH 차덕', '마인화', '마인화', '마인화', '스카이블루 · DH', '스카이블루 · DH',
        'DH 버그', 'DH 리벤지', ...Array(5).fill(F),
      ],
      extra: ['DH D 고양이', 'DH D 고양이', 'DH D 가위', 'DH D 가위', '버그의 마인', '버그의 마인', '가위의 마인', '가위의 마인'],
    },
    { deck: Array(20).fill(F) },
    { first: 0 },
  );
  botTurn(d, 0, !!process.env.BOT_TRACE);
  expect(d.s.errors.filter((e) => !e.includes('c0.lua'))).toEqual([]);
  const m = d.names(0, 'mzone');
  if (process.env.BOT_TRACE) console.log('FIELD', m);
  expect(m).toContain('가위의 마인');
  expect(m).toContain('버그의 마인');
});
