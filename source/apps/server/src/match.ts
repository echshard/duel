// 한 판의 대전: 가위바위보 → 선후공 선택 → 듀얼 → 결과. 서버 권위로 진행한다.
import { DuelSession, type OcgCoreSync, type Seat } from '@core-duel/engine';
import type { Answer, Prompt } from '@core-duel/engine/protocol';
import type { ChainMode, Hand, PublicUser, ServerMsg } from '@core-duel/engine/online';
import type { Card } from '@core-duel/shared';

export interface Timers {
  actionSeconds: number;
  responseSeconds: number;
  rpsSeconds: number;
  reconnectSeconds: number;
  timeoutWarnings: number;
}

export interface MatchPlayer {
  user: PublicUser;
  deck: { main: number[]; extra: number[] };
  chainMode: ChainMode;
  send: ((m: ServerMsg) => void) | null;
}

export interface MatchDeps {
  core: OcgCoreSync;
  cards: readonly Card[];
  readScript: (name: string) => string | null;
  timers: Timers;
  onEnd: (m: Match, winner: Seat | null, reason: string) => { ratingChange: [number | null, number | null]; users: [PublicUser | null, PublicUser | null] };
}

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
  private strikes: [number, number] = [0, 0];
  private lastPromptId = -1;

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
    if (s.ended) {
      const r = s.duelResult!;
      this.finish(r.winner, r.reason);
      return;
    }
    const p = s.currentPrompt;
    if (p && p.id !== this.lastPromptId) {
      this.lastPromptId = p.id;
      this.startPromptTimer(p);
    }
    this.pushState(0);
    this.pushState(1);
  }

  private pushState(seat: Seat) {
    if (!this.session || !this.players[seat].send) return;
    const st = this.session.stateFor(seat);
    this.send(seat, { t: 'duel.state', seat, names: this.names(), state: st, deadline: this.deadline, serverNow: Date.now() });
  }

  private startPromptTimer(p: Prompt) {
    this.clearTimer();
    const seat = p.player;
    if (!this.players[seat].send) return; // 접속 끊긴 사람은 재접속 대기 중
    const action = p.kind === 'idle' || p.kind === 'battle';
    const sec = action ? this.deps.timers.actionSeconds : this.deps.timers.responseSeconds;
    this.setTimer(Date.now() + sec * 1000, () => this.onTimeout(p));
  }

  private onTimeout(p: Prompt) {
    const s = this.session;
    if (!s || s.ended || s.currentPrompt?.id !== p.id) return;
    const seat = p.player;
    if (p.kind === 'idle' || p.kind === 'battle') {
      this.strikes[seat]++;
      if (this.strikes[seat] > this.deps.timers.timeoutWarnings) {
        s.forceEnd(seat, 'timeout', `${this.players[seat].user.name}의 시간이 초과되었습니다.`);
        this.afterChange();
        return;
      }
      this.send(seat, { t: 'notice', text: '시간 초과 경고: 다음에 또 초과하면 패배합니다.' });
      this.send((1 - seat) as Seat, { t: 'notice', text: '상대의 시간이 초과되어 턴을 넘깁니다.' });
    }
    const auto = autoAnswer(p);
    if (!auto || s.respond(seat, auto, p.id)) {
      s.forceEnd(seat, 'timeout', `${this.players[seat].user.name}의 시간이 초과되었습니다.`);
    }
    this.afterChange();
  }

  // ───── 접속 끊김 / 재접속 ─────
  disconnect(seat: Seat) {
    this.players[seat].send = null;
    if (this.phase === 'ended') return;
    if (this.session?.currentPrompt?.player === seat) this.clearTimer();
    this.send((1 - seat) as Seat, { t: 'notice', text: `상대의 연결이 끊겼습니다. ${this.deps.timers.reconnectSeconds}초 동안 기다립니다.` });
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
    this.send((1 - seat) as Seat, { t: 'notice', text: '상대가 다시 접속했습니다.' });
    const o = this.players[1 - seat];
    this.send(seat, { t: 'match.found', ranked: this.ranked, opponent: { name: o.user.name, rating: o.user.rating, mainCount: o.deck.main.length, extraCount: o.deck.extra.length } });
    if (this.phase === 'rps') this.send(seat, { t: 'rps.request', round: this.rpsRound, deadline: this.deadline ?? Date.now() });
    else if (this.phase === 'first') this.send(seat, seat === this.rpsWinner ? { t: 'first.request', deadline: this.deadline ?? Date.now() } : { t: 'first.waiting' });
    else if (this.phase === 'duel' && this.session) {
      const p = this.session.currentPrompt;
      if (p && p.player === seat) this.startPromptTimer(p);
      this.pushState(seat);
    }
  }

  // ───── 종료 ─────
  private finish(winner: Seat | null, reason: string) {
    if (this.phase === 'ended') return;
    this.phase = 'ended';
    this.clearTimer();
    for (const t of this.reconnectTimers) if (t) clearTimeout(t);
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
