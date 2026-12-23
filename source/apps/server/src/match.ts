// 한 판의 대전: 가위바위보 → 선후공 선택 → 듀얼 → 결과. 서버 권위로 진행한다.
import { DuelSession, type OcgCoreSync, type Seat } from '@core-duel/engine';
import type { Answer, Prompt } from '@core-duel/engine/protocol';
import { CHAT_MAX, type ChainMode, type ChatLine, type DuelClock, type FieldSkin, type Hand, type PublicUser, type ServerMsg } from '@core-duel/engine/online';
import type { Card } from '@core-duel/shared';

export interface Timers {
  actionSeconds: number;
  responseSeconds: number;
  rpsSeconds: number;
  reconnectSeconds: number;
  timeoutWarnings: number;
  /** 듀얼 시간(체스 시계): 처음 주어지는 시간, 자기 턴·상대 턴 시작에 더해지는 시간, 최대치 */
  clockStartSeconds: number;
  turnBonusSeconds: number;
  oppTurnBonusSeconds: number;
  clockMaxSeconds: number;
}

export interface MatchPlayer {
  user: PublicUser;
  deck: { main: number[]; extra: number[] };
  chainMode: ChainMode;
  field?: FieldSkin;
  send: ((m: ServerMsg) => void) | null;
}

export interface MatchDeps {
  core: OcgCoreSync;
  cards: readonly Card[];
  readScript: (name: string) => string | null;
  timers: Timers;
  onEnd: (m: Match, winner: Seat | null, reason: string) => { ratingChange: [number | null, number | null]; users: [PublicUser | null, PublicUser | null] };
}

// 채팅 번호는 서버 전체에서 계속 커진다 (판이 바뀌어도 '읽음' 표시가 섞이지 않게)
let chatSeq = Date.now() * 1000;

type Phase = 'rps' | 'first' | 'duel' | 'ended';
const HANDS: Hand[] = ['rock', 'paper', 'scissors'];
const beats = (a: Hand, b: Hand) => (a === 'rock' && b === 'scissors') || (a === 'scissors' && b === 'paper') || (a === 'paper' && b === 'rock');

export class Match {
  readonly ranked: boolean;
  readonly players: [MatchPlayer, MatchPlayer];
  private deps: MatchDeps;
  phase: Phase = 'rps';
  session: DuelSession | null = null;
  private rpsRound = 1;
  private rpsHands: [Hand | null, Hand | null] = [null, null];
  private rpsWinner: Seat | null = null;
  private timer: ReturnType<typeof setTimeout> | null = null;
  private deadline: number | null = null;
  private reconnectTimers: [ReturnType<typeof setTimeout> | null, ReturnType<typeof setTimeout> | null] = [null, null];
  private lastPromptId = -1;
  // 듀얼 시간: 자기가 골라야 할 때만 줄어든다. 다 쓰면 패배
  private left: [number, number] = [0, 0];
  private running: Seat | null = null;
  private runSince = 0;
  private clockTurn = 0;
  private awayUntil: [number | null, number | null] = [null, null];
  private chat: ChatLine[] = [];
  private lastChat: [number, number] = [0, 0];

  constructor(ranked: boolean, players: [MatchPlayer, MatchPlayer], deps: MatchDeps) {
    this.ranked = ranked;
    this.players = players;
    this.deps = deps;
  }

  seatOf(userId: number): Seat | null {
    return this.players[0].user.id === userId ? 0 : this.players[1].user.id === userId ? 1 : null;
  }
  private send(seat: Seat, m: ServerMsg) {
    this.players[seat].send?.(m);
  }
  private names(): [string, string] {
    return [this.players[0].user.name, this.players[1].user.name];
  }

  start() {
    for (const s of [0, 1] as Seat[]) {
      const o = this.players[1 - s];
      this.send(s, { t: 'match.found', ranked: this.ranked, opponent: { name: o.user.name, rating: o.user.rating, mainCount: o.deck.main.length, extraCount: o.deck.extra.length } });
    }
    this.askRps();
  }

  // ───── 가위바위보 ─────
  private askRps() {
    this.phase = 'rps';
    this.rpsHands = [null, null];
    const deadline = Date.now() + this.deps.timers.rpsSeconds * 1000;
    for (const s of [0, 1] as Seat[]) this.send(s, { t: 'rps.request', round: this.rpsRound, deadline });
    this.setTimer(deadline, () => {
      for (const s of [0, 1] as Seat[]) if (!this.rpsHands[s]) this.rpsHands[s] = HANDS[Math.floor(Math.random() * 3)];
      this.resolveRps();
    });
  }
  rps(seat: Seat, hand: Hand) {
    if (this.phase !== 'rps' || this.rpsHands[seat] || !HANDS.includes(hand)) return;
    this.rpsHands[seat] = hand;
    if (this.rpsHands[0] && this.rpsHands[1]) this.resolveRps();
  }
  private resolveRps() {
    this.clearTimer();
    const [a, b] = this.rpsHands as [Hand, Hand];
    const outcome0 = a === b ? 'draw' : beats(a, b) ? 'win' : 'lose';
    this.send(0, { t: 'rps.result', mine: a, theirs: b, outcome: outcome0 });
    this.send(1, { t: 'rps.result', mine: b, theirs: a, outcome: outcome0 === 'draw' ? 'draw' : outcome0 === 'win' ? 'lose' : 'win' });
    if (outcome0 === 'draw') {
      this.rpsRound++;
      setTimeout(() => this.phase === 'rps' && this.askRps(), 1200);
      return;
    }
    this.rpsWinner = outcome0 === 'win' ? 0 : 1;
    this.phase = 'first';
    const deadline = Date.now() + this.deps.timers.rpsSeconds * 1000;
    this.send(this.rpsWinner, { t: 'first.request', deadline });
    this.send((1 - this.rpsWinner) as Seat, { t: 'first.waiting' });
    this.setTimer(deadline, () => this.chooseFirst(this.rpsWinner!, true));
  }
  chooseFirst(seat: Seat, goFirst: boolean) {
    if (this.phase !== 'first' || seat !== this.rpsWinner) return;
    this.clearTimer();
    this.startDuel(goFirst ? seat : ((1 - seat) as Seat));
  }

  // ───── 듀얼 ─────
  private startDuel(firstSeat: Seat) {
    this.phase = 'duel';
    const s = new DuelSession({
      core: this.deps.core,
      cards: this.deps.cards,
      readScript: this.deps.readScript,
      decks: [this.players[0].deck, this.players[1].deck],
      firstSeat,
      names: this.names(),
      onScriptError: (t) => console.warn('[script]', t),
    });
    s.setChainMode(0, this.players[0].chainMode);
    s.setChainMode(1, this.players[1].chainMode);
    this.session = s;
    const start = this.deps.timers.clockStartSeconds * 1000;
    this.left = [start, start];
    this.running = null;
    this.clockTurn = 0;
    s.start();
    this.afterChange();
  }

  setChainMode(seat: Seat, mode: ChainMode) {
    this.players[seat].chainMode = mode;
    this.session?.setChainMode(seat, mode);
  }

  respond(seat: Seat, promptId: number, answer: Answer): string | null {
    if (this.phase !== 'duel' || !this.session) return '듀얼 중이 아닙니다';
    const err = this.session.respond(seat, answer, promptId);
    if (err) {
      this.pushState(seat);
      return err;
    }
    this.afterChange();
    return null;
  }

  surrender(seat: Seat) {
    if (this.phase === 'ended') return;
    if (this.phase !== 'duel' || !this.session) return this.finish((1 - seat) as Seat, 'surrender');
    this.session.surrender(seat);
    this.afterChange();
  }

  private afterChange() {
    const s = this.session!;
    this.settleClock();
    if (s.ended) {
      const r = s.duelResult!;
      this.finish(r.winner, r.reason);
      return;
    }
    // 새 턴: 턴 주인 +60초, 상대 +30초 (최대치를 넘지 않음)
    if (s.turnNumber !== this.clockTurn) {
      this.clockTurn = s.turnNumber;
      const t = this.deps.timers;
      const max = t.clockMaxSeconds * 1000;
      const ts = s.turnSeat;
      this.left[ts] = Math.min(max, this.left[ts] + t.turnBonusSeconds * 1000);
      this.left[1 - ts] = Math.min(max, this.left[1 - ts] + t.oppTurnBonusSeconds * 1000);
    }
    const p = s.currentPrompt;
    if (p && p.id !== this.lastPromptId) this.lastPromptId = p.id;
    // 체인 연출이 도는 동안은 고를 수 없으니, 그 시간만큼 시계를 늦게 출발시킨다 (최대 15초)
    this.runClock(p ? p.player : null, p ? chainShowMs(s.peekEvents(p.player)) : 0);
    this.pushState(0);
    this.pushState(1);
  }

  /** 지금까지 흐른 시간을 돌고 있던 시계에서 뺀다 */
  private settleClock() {
    if (this.running === null) return;
    const now = Date.now();
    this.left[this.running] = Math.max(0, this.left[this.running] - Math.max(0, now - this.runSince));
    this.runSince = Math.max(now, this.runSince);
  }

  private runClock(seat: Seat | null, graceMs = 0) {
    this.settleClock();
    this.clearTimer();
    this.running = seat;
    this.runSince = Date.now() + graceMs;
    if (seat === null) return;
    this.setTimer(this.runSince + this.left[seat], () => this.onClockOut(seat));
  }

  private onClockOut(seat: Seat) {
    const s = this.session;
    if (!s || s.ended || this.running !== seat) return;
    this.settleClock();
    if (this.left[seat] > 50) return this.runClock(seat); // 타이머가 조금 일찍 깨면 다시 건다
    this.left[seat] = 0;
    this.running = null;
    s.forceEnd(seat, 'timeout', `${this.players[seat].user.name}의 듀얼 시간이 다 되었습니다.`);
    this.afterChange();
  }

  clockView(): DuelClock {
    const now = Date.now();
    const left: [number, number] = [...this.left];
    if (this.running !== null) left[this.running] = Math.max(0, left[this.running] - Math.max(0, now - this.runSince));
    return { left, running: this.running, max: this.deps.timers.clockMaxSeconds * 1000, wait: this.running === null ? 0 : Math.max(0, this.runSince - now) };
  }

  private pushState(seat: Seat) {
    if (!this.session || !this.players[seat].send) return;
    const st = this.session.stateFor(seat);
    const clock = this.clockView();
    const deadline = clock.running === null ? null : Date.now() + (clock.wait ?? 0) + clock.left[clock.running];
    this.send(seat, { t: 'duel.state', seat, names: this.names(), fields: [this.players[0].field ?? 'normal', this.players[1].field ?? 'normal'], state: st, deadline, serverNow: Date.now(), clock, away: [...this.awayUntil] });
  }

  // ───── 채팅 ─────
  sendChat(seat: Seat, raw: string): string | null {
    if (this.phase === 'ended' && !this.session) return null;
    const text = String(raw ?? '')
      .replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, CHAT_MAX);
    if (!text) return null;
    const now = Date.now();
    if (now - this.lastChat[seat] < 800) return '채팅을 너무 빨리 보내고 있습니다.';
    this.lastChat[seat] = now;
    const line: ChatLine = { id: ++chatSeq, seat, name: this.players[seat].user.name, text, at: now };
    this.chat.push(line);
    if (this.chat.length > 60) this.chat.shift();
    for (const s of [0, 1] as Seat[]) this.send(s, { t: 'chat', lines: [line] });
    return null;
  }

  // ───── 접속 끊김 / 재접속 ─────
  disconnect(seat: Seat) {
    this.players[seat].send = null;
    if (this.phase === 'ended') return;
    // 끊겨도 듀얼 시간은 그대로 흐른다. 정해진 시간 안에 돌아오지 않으면 패배
    this.awayUntil[seat] = Date.now() + this.deps.timers.reconnectSeconds * 1000;
    if (this.reconnectTimers[seat]) clearTimeout(this.reconnectTimers[seat]!);
    this.pushState((1 - seat) as Seat);
    this.reconnectTimers[seat] = setTimeout(() => {
      if (this.players[seat].send || this.phase === 'ended') return;
      if (this.session && !this.session.ended) {
        this.session.forceEnd(seat, 'disconnect', `${this.players[seat].user.name}의 연결이 끊겨 듀얼이 끝났습니다.`);
        this.afterChange();
      } else this.finish((1 - seat) as Seat, 'disconnect');
    }, this.deps.timers.reconnectSeconds * 1000);
  }

  reconnect(seat: Seat, send: (m: ServerMsg) => void) {
    this.players[seat].send = send;
    if (this.reconnectTimers[seat]) clearTimeout(this.reconnectTimers[seat]!);
    this.reconnectTimers[seat] = null;
    this.awayUntil[seat] = null;
    this.send((1 - seat) as Seat, { t: 'notice', text: '상대가 다시 접속했습니다.' });
    this.pushState((1 - seat) as Seat);
    const o = this.players[1 - seat];
    this.send(seat, { t: 'match.found', ranked: this.ranked, opponent: { name: o.user.name, rating: o.user.rating, mainCount: o.deck.main.length, extraCount: o.deck.extra.length } });
    if (this.phase === 'rps') this.send(seat, { t: 'rps.request', round: this.rpsRound, deadline: this.deadline ?? Date.now() });
    else if (this.phase === 'first') this.send(seat, seat === this.rpsWinner ? { t: 'first.request', deadline: this.deadline ?? Date.now() } : { t: 'first.waiting' });
    else if (this.phase === 'duel' && this.session) {
      this.pushState(seat);
      if (this.chat.length) this.send(seat, { t: 'chat', lines: this.chat, reset: true });
    }
  }

  // ───── 종료 ─────
  private finish(winner: Seat | null, reason: string) {
    if (this.phase === 'ended') return;
    this.phase = 'ended';
    this.settleClock();
    this.running = null;
    this.clearTimer();
    for (const t of this.reconnectTimers) if (t) clearTimeout(t);
    this.awayUntil = [null, null];
    const { ratingChange, users } = this.deps.onEnd(this, winner, reason);
    const result = this.session?.duelResult ?? { winner, reason: reason as never, text: reason === 'surrender' ? '상대가 항복했습니다.' : reason === 'disconnect' ? '상대의 연결이 끊겼습니다.' : '대전이 끝났습니다.' };
    for (const s of [0, 1] as Seat[]) {
      if (this.session) this.pushState(s);
      this.send(s, { t: 'duel.end', result, youWon: winner === null ? null : winner === s, ratingChange: ratingChange[s], user: users[s] });
    }
    this.session?.destroy();
  }

  get logText(): string[] {
    return this.session ? this.session.stateFor(0, { keepEvents: true }).log.map((l) => l.text) : [];
  }
  get replay() {
    if (!this.session) return null;
    return {
      seed: this.session.seed.map(String),
      firstSeat: this.session.firstSeat,
      decks: [this.players[0].deck, this.players[1].deck],
      responses: this.session.responses,
    };
  }

  private setTimer(deadline: number, fn: () => void) {
    this.clearTimer();
    this.deadline = deadline;
    this.timer = setTimeout(fn, Math.max(0, deadline - Date.now()));
  }
  private clearTimer() {
    if (this.timer) clearTimeout(this.timer);
    this.timer = null;
    this.deadline = null;
  }
}

/** 화면의 체인 연출(보통 속도) 길이를 어림한다: 발동 1.7초, 처리 1.28초 + 걷힘 1.2초, 전투 (박치기·대미지·파괴) 2.4초 */
export function chainShowMs(events: readonly { t: string }[]): number {
  let ms = 0;
  for (const e of events) {
    if (e.t === 'activate') ms += 1700;
    else if (e.t === 'solving') ms += 1280;
    else if (e.t === 'solved') ms += 1200;
    else if (e.t === 'attack') ms += 2400;
  }
  return Math.min(15_000, ms);
}

/** 시간 초과 시 자동 선택: 가장 소극적인 선택 */
export function autoAnswer(p: Prompt): Answer | null {
  switch (p.kind) {
    case 'idle':
      return p.canEnd ? { kind: 'idle', phase: 'end' } : p.canBattle ? { kind: 'idle', phase: 'battle' } : p.actions[0] ? { kind: 'idle', i: p.actions[0].i } : null;
    case 'battle':
      return p.canEnd ? { kind: 'battle', phase: 'end' } : p.canM2 ? { kind: 'battle', phase: 'main2' } : p.actions[0] ? { kind: 'battle', i: p.actions[0].i } : null;
    case 'chain':
      return p.forced ? { kind: 'chain', i: p.options[0]?.i ?? null } : { kind: 'chain', i: null };
    case 'effectyn':
      return { kind: 'effectyn', yes: false };
    case 'yesno':
      return { kind: 'yesno', yes: false };
    case 'option':
      return { kind: 'option', i: p.options[0]?.i ?? 0 };
    case 'select':
      return p.cancel ? { kind: 'select', picks: null } : { kind: 'select', picks: Array.from({ length: p.min }, (_, i) => i) };
    case 'unselect':
      return p.canFinish || p.canCancel ? { kind: 'unselect', i: null } : { kind: 'unselect', i: 0 };
    case 'sum': {
      const picks: number[] = [];
      let total = p.must.reduce((a, c) => a + c.value[0], 0);
      for (let i = 0; i < p.cards.length && total < p.target; i++) {
        picks.push(i);
        total += p.cards[i].value[0];
      }
      return { kind: 'sum', picks };
    }
    case 'place':
      return { kind: 'place', zones: p.zones.slice(0, p.count) };
    case 'position':
      return { kind: 'position', position: p.positions[0] };
    case 'number':
      return { kind: 'number', i: 0 };
  }
}
