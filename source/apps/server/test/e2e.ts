// 온라인 E2E: 가입 → 덱 저장 → 프라이빗 룸 → 가위바위보 → 선후공 → 듀얼 몇 턴 → 재접속 → 항복
// 사용: PORT=3101 node --no-warnings --import tsx test/e2e.ts
import WebSocket from 'ws';
import cardsJson from '@core-duel/cards/cards.json' with { type: 'json' };
import type { Card } from '@core-duel/shared';
import type { ServerMsg } from '@core-duel/engine/online';
import type { SeatState } from '@core-duel/engine/protocol';
import { autoAnswer } from '../src/match';

const BASE = `http://localhost:${process.env.PORT ?? 3101}`;
const cards = cardsJson as Card[];
const isExtra = (c: Card) => c.types.some((t) => ['fusion', 'synchro', 'xyz', 'link'].includes(t));
const main: number[] = [];
for (const c of cards.filter((x) => !isExtra(x))) for (let i = 0; i < 2 && main.length < 40; i++) main.push(c.id);
const extra = cards.filter(isExtra).map((c) => c.id);
const deck = { id: 'd1', name: '테스트 덱', main, extra, updatedAt: Date.now() };

const post = async (path: string, body: unknown, token?: string) => {
  const r = await fetch(BASE + path, { method: 'POST', headers: { 'content-type': 'application/json', ...(token ? { authorization: `Bearer ${token}` } : {}) }, body: JSON.stringify(body) });
  return r.json() as Promise<Record<string, any>>;
};
const put = async (path: string, body: unknown, token: string) =>
  (await fetch(BASE + path, { method: 'PUT', headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` }, body: JSON.stringify(body) })).json();

function fail(msg: string): never {
  console.error('FAIL:', msg);
  process.exit(1);
}

class Bot {
  ws!: WebSocket;
  name: string;
  token = '';
  last: Extract<ServerMsg, { t: 'duel.state' }> | null = null;
  chat: { id: number; text: string; seat: number }[] = [];
  chatResets = 0;
  idle = false;
  ended: Extract<ServerMsg, { t: 'duel.end' }> | null = null;
  seat = 0;
  states = 0;
  leaks = 0;
  summoned = 0;
  constructor(name: string) {
    this.name = name;
  }
  async auth() {
    let r = await post('/api/register', { name: this.name, password: 'pass1234' });
    if (r.error) r = await post('/api/login', { name: this.name, password: 'pass1234' });
    if (!r.token) fail(`로그인 실패 ${JSON.stringify(r)}`);
    this.token = r.token;
    await put('/api/decks', { decks: [deck] }, this.token);
  }
  connect(onMsg: (m: ServerMsg) => void): Promise<void> {
    return new Promise((resolve) => {
      this.ws = new WebSocket(`${BASE.replace('http', 'ws')}/ws?token=${this.token}`);
      this.ws.on('message', (raw) => {
        const m = JSON.parse(String(raw)) as ServerMsg;
        if (m.t === 'hello') resolve();
        if (m.t === 'duel.state') this.onState(m);
        if (m.t === 'duel.end') this.ended = m;
        if (m.t === 'chat') {
          if (m.reset) (this.chat = []), this.chatResets++;
          this.chat.push(...m.lines);
        }
        if (m.t === 'error' && !/지난 선택|상대가 고르는/.test(m.message)) console.log(`[${this.name}] error:`, m.message);
        onMsg(m);
      });
    });
  }
  send(m: unknown) {
    this.ws.send(JSON.stringify(m));
  }
  onState(m: Extract<ServerMsg, { t: 'duel.state' }>) {
    this.last = m;
    this.seat = m.seat;
    this.states++;
    // 숨김 정보 확인: 상대 패와 덱은 코드가 0이어야 한다
    const opp = m.state.view.players[1 - m.seat];
    if (opp.hand.some((c) => c.code !== 0 && !c.pos)) this.leaks++;
    if (JSON.stringify(m.state.view.players[1 - m.seat]).includes('"deck":[')) this.leaks++;
    this.act(m.state);
  }
  act(st: SeatState) {
    const p = st.prompt;
    if (!p || this.idle) return;
    // 일반 소환을 우선하고, 나머지는 소극적으로
    if (p.kind === 'idle') {
      const s = p.actions.find((a) => a.act === 'summon');
      if (s && this.summoned < 3) {
        this.summoned++;
        return this.send({ t: 'duel.respond', promptId: p.id, answer: { kind: 'idle', i: s.i } });
      }
    }
    if (p.kind === 'battle') {
      const a = p.actions.find((x) => x.act === 'attack');
      if (a) return this.send({ t: 'duel.respond', promptId: p.id, answer: { kind: 'battle', i: a.i } });
    }
    const ans = autoAnswer(p);
    if (p.kind === 'effectyn') return this.send({ t: 'duel.respond', promptId: p.id, answer: { kind: 'effectyn', yes: true } });
    this.send({ t: 'duel.respond', promptId: p.id, answer: ans });
  }
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
async function until(cond: () => boolean, ms: number, what: string) {
  const t0 = Date.now();
  while (!cond()) {
    if (Date.now() - t0 > ms) fail(`시간 초과: ${what}`);
    await wait(50);
  }
}

const a = new Bot('봇에이');
const b = new Bot('봇비');
await a.auth();
await b.auth();
let code = '';
let rpsA = 0;
let firstReq: Bot | null = null;
const handler = (bot: Bot) => (m: ServerMsg) => {
  if (m.t === 'room.created') code = m.code;
  if (m.t === 'rps.request') {
    if (bot === a) rpsA++;
    bot.send({ t: 'rps', hand: bot === a ? 'rock' : rpsA < 2 ? 'rock' : 'scissors' });
  }
  if (m.t === 'first.request') {
    firstReq = bot;
    bot.send({ t: 'first', goFirst: true });
  }
};
await a.connect(handler(a));
await b.connect(handler(b));
a.send({ t: 'room.create', deckId: 'd1' });
await until(() => !!code, 3000, '방 코드');
b.send({ t: 'room.join', code, deckId: 'd1' });
await until(() => a.states > 0 && b.states > 0, 8000, '듀얼 시작');
console.log('가위바위보 라운드:', rpsA, '선택권:', firstReq === a ? 'A' : 'B');
if (firstReq !== a) fail('가위바위보 승자(A)가 선후공을 골라야 합니다');

await until(() => (a.last?.state.view.turn ?? 0) >= 4, 30000, '4턴 진행');
console.log('4턴 도달. A 로그 마지막:', a.last!.state.log.slice(-3).map((l) => l.text));
if (a.last!.deadline === null && b.last!.deadline === null) fail('제한 시간이 없습니다');
// 듀얼 시간: 두 자리 모두 있고, 최대 5분을 넘지 않는다
const ck = a.last!.clock;
if (!ck || ck.max !== 300_000) fail(`듀얼 시간 정보가 없습니다 ${JSON.stringify(ck)}`);
if (ck.left.some((x) => x <= 0 || x > 300_000)) fail(`듀얼 시간 범위 이상 ${ck.left}`);
console.log('듀얼 시간(초):', ck.left.map((x) => Math.round(x / 1000)), '돌고 있는 자리', ck.running);

// 채팅: 제어 문자는 지우고, 길이는 120자로 자른다
a.send({ t: 'chat', text: '안녕\u0000하세요\u202e  잘 부탁해요' });
await until(() => b.chat.length >= 1, 3000, '채팅 도착');
if (b.chat[0].text !== '안녕 하세요 잘 부탁해요') fail(`채팅 정리 실패: ${JSON.stringify(b.chat[0].text)}`);
await wait(900);
a.send({ t: 'chat', text: 'x'.repeat(500) });
await until(() => b.chat.length >= 2, 3000, '긴 채팅');
if (b.chat[1].text.length !== 120) fail('채팅 길이 제한 실패');
console.log('채팅 OK:', b.chat[0].text);

// 재접속: B 연결을 끊었다가 다시 붙는다
const beforeTurn = b.last!.state.view.turn;
b.ws.close();
await until(() => a.last?.away?.[b.seat] != null, 3000, '상대에게 끊김 표시');
console.log('A가 본 B 재접속 마감까지(초):', Math.round((a.last!.away![b.seat]! - a.last!.serverNow) / 1000));
const bStatesBefore = b.states;
await b.connect(handler(b));
await until(() => b.states > bStatesBefore, 5000, '재접속 후 상태 수신');
await until(() => b.chatResets > 0 && b.chat.length === 2, 3000, '재접속 후 채팅 기록');
await until(() => a.last?.away?.[b.seat] === null, 3000, '끊김 표시 해제');
console.log('재접속 성공. 턴', beforeTurn, '→', b.last!.state.view.turn, '채팅 기록', b.chat.length);

await wait(1500);
a.send({ t: 'duel.surrender' });
await until(() => !!a.ended && !!b.ended, 5000, '항복 처리');
console.log('결과:', a.ended!.result.text, 'A 승리?', a.ended!.youWon, 'B 승리?', b.ended!.youWon);
if (a.ended!.youWon !== false || b.ended!.youWon !== true) fail('항복 결과가 맞지 않음');
if (a.leaks + b.leaks > 0) fail(`숨김 정보 노출 ${a.leaks + b.leaks}건`);

// 전적 저장 확인
const ms = await (await fetch(BASE + '/api/matches', { headers: { authorization: `Bearer ${b.token}` } })).json();
if (!ms.matches?.length) fail('전적이 저장되지 않음');
console.log('전적:', ms.matches[0].result, ms.matches[0].log.length, '줄 로그');

// 시간 초과: 듀얼 시간을 다 쓰면 패배 (TIMERS로 짧게 띄운 서버에서만)
if (process.env.CLOCK_TEST) {
  a.ended = b.ended = null;
  a.states = b.states = 0;
  code = '';
  a.send({ t: 'room.create', deckId: 'd1' });
  await until(() => !!code, 3000, '방 코드 2');
  b.send({ t: 'room.join', code, deckId: 'd1' });
  await until(() => a.states > 0 && b.states > 0, 8000, '듀얼 2 시작');
  a.idle = b.idle = true; // 아무도 고르지 않는다
  await until(() => !!a.ended && !!b.ended, 15000, '시간 초과 패배');
  console.log('시간 초과 결과:', a.ended!.result.text, a.ended!.result.reason);
  if (a.ended!.result.reason !== 'timeout') fail('시간 초과로 끝나지 않음');
}
console.log('E2E 통과');
process.exit(0);
