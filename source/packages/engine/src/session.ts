import createCore, {
  OcgDuelMode,
  OcgLocation,
  OcgMessageType,
  OcgPosition,
  OcgProcessResult,
  OcgResponseType,
  SelectBattleCMDAction,
  SelectIdleCMDAction,
  type OcgCoreSync,
  type OcgDuelHandle,
  type OcgMessage,
  type OcgResponse,
} from 'ocgcore-wasm';
import type { Card } from '@core-duel/shared';
import { toEngineCard } from './cardDb';
import { HINT_MSG, LOCATION_NAME, PHASE_NAME, SYSTEM_DESC } from './strings';
import {
  LOC,
  POS,
  type Answer,
  type CardRef,
  type CardView,
  type ChainLinkView,
  type DuelEvent,
  type DuelResult,
  type DuelView,
  type EndReason,
  type IdleAct,
  type LogEntry,
  type PlayerView,
  type Prompt,
  type PromptBody,
  type PromptCard,
  type Seat,
  type SeatState,
} from './protocol';

export type { OcgCoreSync };
export type ChainMode = 'auto' | 'when-possible' | 'always';

export interface DeckList {
  main: number[];
  extra: number[];
}

export interface SessionOptions {
  core: OcgCoreSync;
  /** 결과 문구에 쓸 이름 (없으면 플레이어 1/2) */
  names?: [string, string];
  cards: readonly Card[];
  /** Lua 스크립트 읽기 (라이브러리 + 카드 스크립트) */
  readScript: (name: string) => string | null;
  /** 자리 0, 1의 덱 */
  decks: [DeckList, DeckList];
  /** 선공 자리 */
  firstSeat: Seat;
  seed?: [bigint, bigint, bigint, bigint];
  /** 스크립트 오류 보고 */
  onScriptError?: (text: string) => void;
  startingLP?: number;
  /** 테스트용: 덱을 섞지 않고 카드를 지정한 위치에 바로 놓는다. 시작 패 드로우 없음 */
  setup?: [SeatSetup, SeatSetup];
  /** 리플레이: 기록된 응답. 'auto' 자리는 체인 확인 설정과 상관없이 자동 응답을 재현한다 */
  replay?: ReplayEntry[];
}

export type ReplayEntry = { seat: Seat; answer: Answer | 'auto' };

export interface SeatSetup {
  /** 위에서부터 순서대로 */
  deck?: number[];
  hand?: number[];
  extra?: number[];
  /** 엑스트라 덱에 앞면으로 놓인 펜듈럼 몬스터 */
  extraUp?: number[];
  grave?: number[];
  banished?: number[];
  mzone?: { code: number; seq: number; pos?: number }[];
  szone?: { code: number; seq: number; pos?: number }[];
  /** 펜듈럼 존: seq 0 = 왼쪽, 1 = 오른쪽 */
  pzone?: { code: number; seq: number }[];
  lp?: number;
}

export async function loadCore(init?: { wasmBinary?: ArrayBuffer; locateFile?: (url: string, dir: string) => string }): Promise<OcgCoreSync> {
  return createCore({ sync: true, ...init });
}

export function randomSeed(): [bigint, bigint, bigint, bigint] {
  const a = new BigUint64Array(4);
  crypto.getRandomValues(a);
  for (let i = 0; i < 4; i++) if (a[i] === 0n) a[i] = 1n;
  return [a[0], a[1], a[2], a[3]];
}

/** 시드 고정 셔플 (덱 섞기용) */
function seededShuffle<T>(arr: T[], seed: bigint): T[] {
  let s = Number(seed & 0xffffffffn) || 1;
  const rnd = () => {
    s |= 0;
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const out = arr.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const Q =
  0x1 /*CODE*/ |
  0x2 /*POSITION*/ |

  0x10 /*LEVEL*/ |
  0x20 /*RANK*/ |
  0x100 /*ATTACK*/ |
  0x200 /*DEFENSE*/ |
  0x400 /*BASE_ATTACK*/ |
  0x800 /*BASE_DEFENSE*/ |
  0x4000 /*EQUIP_CARD*/ |
  0x10000 /*OVERLAY_CARD*/ |
  0x100000 /*IS_PUBLIC*/ |
  0x200000 /*LSCALE*/ |
  0x400000 /*RSCALE*/ |
  0x800000 /*LINK*/ |
  0x80000 /*STATUS*/ |
  0x4 /*ALIAS*/;

const HINT_SELECTMSG = 3;
const HINT_OPSELECTED = 4;
const HINT_EFFECT = 5;
const HINT_CARD = 10;

type SelectMsg = Extract<OcgMessage, { player: number }>;

interface PendingSelect {
  msg: OcgMessage;
  prompt: Prompt;
  /** 응답 변환표 */
  map: (a: Answer) => OcgResponse | string;
}

type CallbackRef = { s: DuelSession | null; cards: Map<number, ReturnType<typeof toEngineCard>> | null };
function engineCallbacks(ref: CallbackRef) {
  return {
    cardReader: (code: number) => ref.cards?.get(code) ?? null,
    scriptReader: (name: string) => ref.s?.readScript(name) ?? null,
    errorHandler: (_type: unknown, text: string) => {
      ref.s?.errors.push(text);
      ref.s?.onScriptError(text);
    },
  };
}

export class DuelSession {
  readonly firstSeat: Seat;
  private core: OcgCoreSync;
  private handle: OcgDuelHandle | null = null;
  private names: Map<number, string>;
  private labels: Map<number, string[]>;
  private cardsById: Map<number, Card>;
  /** @internal */
  readScript: (name: string) => string | null;
  private opts: SessionOptions;
  private logs: [LogEntry[], LogEntry[]] = [[], []];
  private events: [DuelEvent[], DuelEvent[]] = [[], []];
  private pending: PendingSelect | null = null;
  private promptSeq = 0;
  private hintFor: [string | null, string | null] = [null, null];
  /** 지금 진행 중인 특수 소환이 펜듈럼 소환인지 (펜듈럼 존 카드로 고른 특수 소환) */
  private pendSummon = false;
  private pendCodes: { code: number; seat: Seat }[] = [];
  /** 방금 선택지(옵션)를 고른 사람과, 마지막으로 기록한 선택 알림 (같은 알림이 양쪽에 오므로 한 번만 적는다) */
  private lastChooser: Seat | null = null;
  private lastHint: string | null = null;
  private lp: [number, number];
  private turn = 0;
  private turnTeam = 0;
  private phase = 0;
  private result: DuelResult | null = null;
  readonly seed: [bigint, bigint, bigint, bigint];
  readonly chainMode: [ChainMode, ChainMode] = ['when-possible', 'when-possible'];
  /** 리플레이용 응답 기록 */
  readonly responses: ReplayEntry[] = [];
  /** 리플레이에서 다음에 쓸 기록 위치 */
  private replayPos = 0;
  /** 엔진/스크립트 오류 (테스트용) */
  readonly errors: string[] = [];

  constructor(opts: SessionOptions) {
    this.opts = opts;
    this.core = opts.core;
    this.firstSeat = opts.firstSeat;
    this.readScript = opts.readScript;
    this.names = new Map(opts.cards.map((c) => [c.id, c.name]));
    this.labels = new Map(opts.cards.map((c) => [c.id, (c as Card & { effectLabels?: string[] }).effectLabels ?? []]));
    this.cardsById = new Map(opts.cards.map((c) => [c.id, c]));
    this.seed = opts.seed ?? randomSeed();
    const lp = opts.startingLP ?? 8000;
    this.lp = [lp, lp];
  }

  // ───────── 자리 ↔ 엔진 팀 ─────────
  teamOf(seat: Seat): 0 | 1 {
    return seat === this.firstSeat ? 0 : 1;
  }
  seatOf(team: number): Seat {
    return (team === 0 ? this.firstSeat : 1 - this.firstSeat) as Seat;
  }

  // ───────── 시작 ─────────
  start(): void {
    const engineCards = new Map(this.opts.cards.map((c) => [c.id, toEngineCard(c)]));
    const ref: CallbackRef = { s: this, cards: engineCards };
    this.cbRef = ref;
    const setup = this.opts.setup;
    const teamOpt = (seat: Seat) => ({ startingLP: setup?.[seat].lp ?? this.lp[seat], startingDrawCount: setup ? 0 : 5, drawCountPerTurn: 1 });
    if (setup) for (const s of [0, 1] as Seat[]) if (setup[s].lp) this.lp[s] = setup[s].lp!;
    const handle = this.core.createDuel({
      flags: OcgDuelMode.MODE_MR5,
      seed: this.seed,
      team1: teamOpt(this.seatOf(0)),
      team2: teamOpt(this.seatOf(1)),
      // ocgcore-wasm은 이 콜백들을 듀얼을 없앤 뒤에도 놓지 않는다 → destroy()에서 ref를 비워 세션이 메모리에 남지 않게 한다
      // (콜백은 이 함수 밖에서 만들어야 이 함수의 다른 변수·this를 붙잡지 않는다)
      ...engineCallbacks(ref),
    });
    if (!handle) throw new Error('듀얼을 만들지 못했습니다');
    this.handle = handle;
    for (const lib of ['constant.lua', 'utility.lua']) {
      const src = this.readScript(lib);
      if (!src || !this.core.loadScript(handle, lib, src)) throw new Error(`${lib}을(를) 불러오지 못했습니다`);
    }
    if (setup) this.placeSetup(handle, setup);
    for (const seat of [0, 1] as Seat[]) {
      if (setup) break;
      const deck = this.opts.decks[seat];
      const t = this.teamOf(seat);
      const main = seededShuffle(deck.main, this.seed[seat + 1] ^ this.seed[0]);
      for (const code of main)
        this.core.duelNewCard(handle, { team: t, duelist: 0, code, controller: t, location: OcgLocation.DECK, sequence: 0, position: OcgPosition.FACEDOWN_DEFENSE });
      for (const code of deck.extra)
        this.core.duelNewCard(handle, { team: t, duelist: 0, code, controller: t, location: OcgLocation.EXTRA, sequence: 0, position: OcgPosition.FACEDOWN_DEFENSE });
    }
    this.core.startDuel(handle);
    this.pushLog(null, { text: `듀얼 시작. 선공은 ${this.seatLabel(this.firstSeat)}입니다.`, kind: 'info' });
    this.advance();
  }

  private placeSetup(handle: OcgDuelHandle, setup: [SeatSetup, SeatSetup]): void {
    for (const seat of [0, 1] as Seat[]) {
      const t = this.teamOf(seat);
      const st = setup[seat];
      const add = (code: number, location: OcgLocation, sequence: number, position: number) =>
        this.core.duelNewCard(handle, { team: t, duelist: 0, code, controller: t, location, sequence, position: position as OcgPosition });
      // 덱: sequence 0 = 맨 위에 올리므로 역순으로 넣는다
      for (const code of [...(st.deck ?? [])].reverse()) add(code, OcgLocation.DECK, 0, OcgPosition.FACEDOWN_DEFENSE);
      for (const code of st.hand ?? []) add(code, OcgLocation.HAND, 0, OcgPosition.FACEDOWN_DEFENSE);
      for (const code of st.extra ?? []) add(code, OcgLocation.EXTRA, 0, OcgPosition.FACEDOWN_DEFENSE);
      for (const code of st.extraUp ?? []) add(code, OcgLocation.EXTRA, 0, OcgPosition.FACEUP_ATTACK);
      for (const code of st.grave ?? []) add(code, OcgLocation.GRAVE, 0, OcgPosition.FACEUP_ATTACK);
      for (const code of st.banished ?? []) add(code, OcgLocation.REMOVED, 0, OcgPosition.FACEUP_ATTACK);
      for (const z of st.mzone ?? []) add(z.code, OcgLocation.MZONE, z.seq, z.pos ?? OcgPosition.FACEUP_ATTACK);
      for (const z of st.szone ?? []) add(z.code, OcgLocation.SZONE, z.seq, z.pos ?? OcgPosition.FACEDOWN_ATTACK);
      // MR5 펜듈럼 존 = 마법·함정 존 양 끝(0, 4)
      for (const z of st.pzone ?? []) add(z.code, OcgLocation.SZONE, z.seq === 0 ? 0 : 4, OcgPosition.FACEUP_ATTACK);
    }
  }

  private cbRef: CallbackRef | null = null;
  /** @internal 수 읽기용: 진행 중인 게임의 패에 카드를 한 장 넣는다 (가상의 패 트랩 가정) */
  addHandCard(seat: Seat, code: number): void {
    if (!this.handle) return;
    const t = this.teamOf(seat);
    this.core.duelNewCard(this.handle, { team: t, duelist: 0, code, controller: t, location: OcgLocation.HAND, sequence: 0, position: OcgPosition.FACEDOWN_DEFENSE });
  }
  /** @internal */
  onScriptError(text: string) {
    this.opts.onScriptError?.(text);
  }
  destroy(): void {
    if (this.handle) this.core.destroyDuel(this.handle);
    this.handle = null;
    if (this.cbRef) {
      this.cbRef.s = null;
      this.cbRef.cards = null;
    }
  }

  get ended(): boolean {
    return this.result !== null;
  }
  get currentPrompt(): Prompt | null {
    return this.pending?.prompt ?? null;
  }
  get duelResult(): DuelResult | null {
    return this.result;
  }
  /** 아직 가져가지 않은 사건 (지우지 않음) */
  peekEvents(seat: Seat): readonly DuelEvent[] {
    return this.events[seat];
  }
  /** 지금 몇 번째 턴인지 (시작 전 0) */
  get turnNumber(): number {
    return this.turn;
  }
  /** 지금 턴을 진행하는 자리 */
  get turnSeat(): Seat {
    return this.seatOf(this.turnTeam);
  }

  private seatLabel(seat: Seat): string {
    return this.opts.names?.[seat] || (seat === 0 ? '플레이어 1' : '플레이어 2');
  }

  // ───────── 진행 ─────────
  private advance(): void {
    const h = this.handle;
    if (!h || this.result) return;
    for (let guard = 0; guard < 10000; guard++) {
      const status = this.core.duelProcess(h);
      const msgs = this.core.duelGetMessage(h);
      let select: OcgMessage | null = null;
      for (const m of msgs) {
        if (m.type === OcgMessageType.RETRY) {
          if (this.pending) {
            this.pending.prompt = { ...this.pending.prompt, retry: true, id: ++this.promptSeq };
            return;
          }
          continue;
        }
        if (this.isSelect(m)) select = m;
        else this.handleMessage(m);
        if (this.result) return;
      }
      if (status === OcgProcessResult.END) {
        if (!this.result) this.finish(null, 'draw', '듀얼이 끝났습니다.');
        return;
      }
      if (status === OcgProcessResult.CONTINUE) continue;
      if (!select) {
        this.errors.push('응답 대기 중인데 선택 메시지가 없습니다');
        return;
      }
      // 리플레이: 원래 판에서 자동 응답이었던 자리면 그대로 자동 응답
      const rec = this.opts.replay;
      if (rec) {
        if (rec[this.replayPos]?.answer === 'auto') {
          this.replayPos++;
          this.responses.push({ seat: this.seatOf((select as SelectMsg).player), answer: 'auto' });
          this.core.duelSetResponse(h, this.defaultAuto(select));
          continue;
        }
        this.pending = this.buildPending(select);
        return;
      }
      const auto = this.autoResponse(select);
      if (auto) {
        this.responses.push({ seat: this.seatOf((select as SelectMsg).player), answer: 'auto' });
        this.core.duelSetResponse(h, auto);
        continue;
      }
      this.pending = this.buildPending(select);
      return;
    }
    this.errors.push('진행 횟수 초과');
  }

  private isSelect(m: OcgMessage): boolean {
    switch (m.type) {
      case OcgMessageType.SELECT_BATTLECMD:
      case OcgMessageType.SELECT_IDLECMD:
      case OcgMessageType.SELECT_EFFECTYN:
      case OcgMessageType.SELECT_YESNO:
      case OcgMessageType.SELECT_OPTION:
      case OcgMessageType.SELECT_CARD:
      case OcgMessageType.SELECT_CHAIN:
      case OcgMessageType.SELECT_PLACE:
      case OcgMessageType.SELECT_POSITION:
      case OcgMessageType.SELECT_TRIBUTE:
      case OcgMessageType.SORT_CHAIN:
      case OcgMessageType.SELECT_COUNTER:
      case OcgMessageType.SELECT_SUM:
      case OcgMessageType.SELECT_DISFIELD:
      case OcgMessageType.SORT_CARD:
      case OcgMessageType.SELECT_UNSELECT_CARD:
      case OcgMessageType.ANNOUNCE_RACE:
      case OcgMessageType.ANNOUNCE_ATTRIB:
      case OcgMessageType.ANNOUNCE_CARD:
      case OcgMessageType.ANNOUNCE_NUMBER:
      case OcgMessageType.ROCK_PAPER_SCISSORS:
        return true;
      default:
        return false;
    }
  }

  /** 사람에게 묻지 않고 처리하는 선택 */
  /** 자동 응답의 기본값 (체인 건너뛰기, 정렬 생략, 가위바위보) */
  private defaultAuto(m: OcgMessage): OcgResponse {
    switch (m.type) {
      case OcgMessageType.SORT_CHAIN:
      case OcgMessageType.SORT_CARD:
        return { type: OcgResponseType.SORT_CARD, order: null };
      case OcgMessageType.ROCK_PAPER_SCISSORS:
        return { type: OcgResponseType.ROCK_PAPER_SCISSORS, value: 1 };
      default:
        return { type: OcgResponseType.SELECT_CHAIN, index: null };
    }
  }

  /** 리플레이: 기록된 다음 응답 하나를 넣는다. 더 넣을 것이 없거나 끝나면 false */
  replayStep(): boolean {
    const rec = this.opts.replay;
    if (!rec || this.result || !this.pending) return false;
    const e = rec[this.replayPos];
    if (!e || e.answer === 'auto') return false;
    this.replayPos++;
    const err = this.respond(e.seat, e.answer);
    if (err) {
      this.errors.push(`리플레이 응답이 맞지 않습니다: ${err}`);
      return false;
    }
    return true;
  }
  get replayProgress(): { at: number; total: number } {
    return { at: this.replayPos, total: this.opts.replay?.length ?? 0 };
  }

  private autoResponse(m: OcgMessage): OcgResponse | null {
    switch (m.type) {
      case OcgMessageType.SORT_CHAIN:
      case OcgMessageType.SORT_CARD:
        return { type: OcgResponseType.SORT_CARD, order: null };
      case OcgMessageType.SELECT_CHAIN: {
        if (m.forced) return null;
        const seat = this.seatOf(m.player);
        const mode = this.chainMode[seat];
        if (m.selects.length === 0 && mode !== 'always') return { type: OcgResponseType.SELECT_CHAIN, index: null };
        if (mode === 'auto' && m.spe_count === 0 && this.chainLength() === 0) return { type: OcgResponseType.SELECT_CHAIN, index: null };
        return null;
      }
      case OcgMessageType.ROCK_PAPER_SCISSORS:
        return { type: OcgResponseType.ROCK_PAPER_SCISSORS, value: 1 };
      default:
        return null;
    }
  }

  private chainLength(): number {
    if (!this.handle) return 0;
    return this.core.duelQueryField(this.handle).chain.length;
  }

  setChainMode(seat: Seat, mode: ChainMode): void {
    this.chainMode[seat] = mode;
  }

  // ───────── 응답 ─────────
  /** 문자열이 오면 거부 사유 */
  respond(seat: Seat, answer: Answer, promptId?: number): string | null {
    if (this.result) return '듀얼이 이미 끝났습니다';
    const p = this.pending;
    if (!p) return '지금은 고를 것이 없습니다';
    if (p.prompt.player !== seat) return '상대가 고르는 중입니다';
    if (promptId !== undefined && promptId !== p.prompt.id) return '이미 지난 선택입니다';
    if (answer.kind !== p.prompt.kind) return '선택 종류가 맞지 않습니다';
    const res = p.map(answer);
    if (typeof res === 'string') return res;
    this.responses.push({ seat, answer });
    this.pending = null;
    this.core.duelSetResponse(this.handle!, res);
    this.advance();
    return null;
  }

  surrender(seat: Seat): void {
    this.finish((1 - seat) as Seat, 'surrender', `${this.seatLabel(seat)}이(가) 항복했습니다.`);
  }

  /** 시간 초과, 접속 끊김 등 엔진 밖 사유로 끝내기 */
  forceEnd(loser: Seat, reason: EndReason, text: string): void {
    this.finish((1 - loser) as Seat, reason, text);
  }

  private finish(winner: Seat | null, reason: EndReason, text: string): void {
    if (this.result) return;
    this.result = { winner, reason, text };
    this.pending = null;
    this.pushLog(null, { text, kind: 'win' });
  }

  // ───────── 표시용 변환 ─────────
  private name(code: number): string {
    return this.names.get(code) ?? `카드 ${code}`;
  }

  descText(desc: bigint | number): string {
    const d = BigInt(desc);
    if (d === 0n) return '';
    const code = Number(d >> 20n);
    const idx = Number(d & 0xfffffn);
    if (code > 0 && this.labels.has(code)) {
      const l = this.labels.get(code)!;
      return l[idx] ?? `${this.name(code)}의 효과`;
    }
    const n = Number(d);
    return SYSTEM_DESC[n] ?? HINT_MSG[n] ?? '효과';
  }

  private ref(c: { controller: number; location: number; sequence: number; overlay_sequence?: number }): CardRef {
    const r: CardRef = { c: this.seatOf(c.controller), l: c.location, s: c.sequence };
    // 라이브러리는 엑시즈 소재의 OVERLAY 표시를 위치에서 떼어 overlay_sequence로만 준다. 다시 붙여서
    // "몬스터 존의 카드"와 "그 카드의 엑시즈 소재"를 구별할 수 있게 한다
    if (c.overlay_sequence !== undefined) {
      r.l = c.location | LOC.OVERLAY;
      r.o = c.overlay_sequence;
    }
    return r;
  }

  /** 고르는 사람이 볼 수 없는 카드면 코드를 지운다 */
  private visibleCode(code: number, c: { controller: number; location: number; position?: number }, viewer: Seat): number {
    const owner = this.seatOf(c.controller);
    if (owner === viewer) return code;
    const loc = c.location;
    if (loc & (LOC.DECK | LOC.HAND)) return 0;
    if (loc & LOC.EXTRA) return c.position !== undefined && c.position & (POS.FACEUP_ATTACK | POS.FACEUP_DEFENSE) ? code : 0;
    if (c.position !== undefined && c.position & (POS.FACEDOWN_ATTACK | POS.FACEDOWN_DEFENSE)) return 0;
    return code;
  }

  private pcard(c: { code: number; controller: number; location: number; sequence: number; position?: number; overlay_sequence?: number; description?: bigint }, viewer: Seat): PromptCard {
    const pc: PromptCard = { ref: this.ref(c), code: this.visibleCode(c.code, c, viewer) };
    if (c.position !== undefined) pc.pos = c.position;
    if (c.description !== undefined) pc.desc = this.descText(c.description);
    return pc;
  }

  private buildPending(m: OcgMessage): PendingSelect {
    this.lastChooser = null;
    this.lastHint = null;
    const player = this.seatOf((m as SelectMsg).player);
    const hint = this.hintFor[player];
    this.hintFor[player] = null;
    const make = (body: PromptBody, map: PendingSelect['map']): PendingSelect => ({
      msg: m,
      prompt: { ...body, id: ++this.promptSeq, player, hint } as Prompt,
      map,
    });
    const inRange = (i: unknown, n: number) => Number.isInteger(i) && (i as number) >= 0 && (i as number) < n;

    switch (m.type) {
      case OcgMessageType.SELECT_IDLECMD: {
        this.pendSummon = false;
        const groups: [IdleAct, SelectIdleCMDAction, typeof m.summons][] = [
          ['summon', SelectIdleCMDAction.SELECT_SUMMON, m.summons],
          ['spsummon', SelectIdleCMDAction.SELECT_SPECIAL_SUMMON, m.special_summons],
          ['repos', SelectIdleCMDAction.SELECT_POS_CHANGE, m.pos_changes],
          ['mset', SelectIdleCMDAction.SELECT_MONSTER_SET, m.monster_sets],
          ['sset', SelectIdleCMDAction.SELECT_SPELL_SET, m.spell_sets],
          ['activate', SelectIdleCMDAction.SELECT_ACTIVATE, m.activates],
        ];
        const table: { action: SelectIdleCMDAction; index: number }[] = [];
        const actions = groups.flatMap(([act, action, list]) =>
          list.map((c, index) => {
            table.push({ action, index });
            return { i: table.length - 1, act, card: this.pcard(c, player) };
          }),
        );
        return make({ kind: 'idle', actions, canBattle: m.to_bp, canEnd: m.to_ep }, (a) => {
          if (a.kind !== 'idle') return '잘못된 응답';
          if ('phase' in a) {
            if (a.phase === 'battle' && m.to_bp) return { type: OcgResponseType.SELECT_IDLECMD, action: SelectIdleCMDAction.TO_BP, index: null };
            if (a.phase === 'end' && m.to_ep) return { type: OcgResponseType.SELECT_IDLECMD, action: SelectIdleCMDAction.TO_EP, index: null };
            return '지금은 그 페이즈로 넘어갈 수 없습니다';
          }
          if (!inRange(a.i, table.length)) return '없는 선택지입니다';
          const t = table[a.i];
          // 펜듈럼 존의 카드로 하는 특수 소환 = 펜듈럼 소환
          if (t.action === SelectIdleCMDAction.SELECT_SPECIAL_SUMMON) {
            const c = m.special_summons[t.index];
            this.pendSummon = !!c && (c.location & (LOC.SZONE | LOC.PZONE)) !== 0;
          }
          return { type: OcgResponseType.SELECT_IDLECMD, ...t };
        });
      }
      case OcgMessageType.SELECT_BATTLECMD: {
        const table: { action: SelectBattleCMDAction; index: number }[] = [];
        const actions = [
          ...m.chains.map((c, index) => {
            table.push({ action: SelectBattleCMDAction.SELECT_CHAIN, index });
            return { i: table.length - 1, act: 'activate' as const, card: this.pcard(c, player) };
          }),
          ...m.attacks.map((c, index) => {
            table.push({ action: SelectBattleCMDAction.SELECT_BATTLE, index });
            return { i: table.length - 1, act: 'attack' as const, card: this.pcard(c, player), direct: (c as { can_direct?: boolean }).can_direct };
          }),
        ];
        return make({ kind: 'battle', actions, canM2: m.to_m2, canEnd: m.to_ep }, (a) => {
          if (a.kind !== 'battle') return '잘못된 응답';
          if ('phase' in a) {
            if (a.phase === 'main2' && m.to_m2) return { type: OcgResponseType.SELECT_BATTLECMD, action: SelectBattleCMDAction.TO_M2, index: null };
            if (a.phase === 'end' && m.to_ep) return { type: OcgResponseType.SELECT_BATTLECMD, action: SelectBattleCMDAction.TO_EP, index: null };
            return '지금은 그 페이즈로 넘어갈 수 없습니다';
          }
          if (!inRange(a.i, table.length)) return '없는 선택지입니다';
          return { type: OcgResponseType.SELECT_BATTLECMD, ...table[a.i] };
        });
      }
      case OcgMessageType.SELECT_CHAIN: {
        const options = m.selects.map((c, i) => ({ i, card: this.pcard(c, player) }));
        return make({ kind: 'chain', options, forced: m.forced }, (a) => {
          if (a.kind !== 'chain') return '잘못된 응답';
          if (a.i === null) return m.forced ? '반드시 발동해야 하는 효과입니다' : { type: OcgResponseType.SELECT_CHAIN, index: null };
          if (!inRange(a.i, options.length)) return '없는 선택지입니다';
          return { type: OcgResponseType.SELECT_CHAIN, index: a.i };
        });
      }
      case OcgMessageType.SELECT_EFFECTYN: {
        const card = this.pcard({ ...m, description: m.description }, player);
        return make({ kind: 'effectyn', card }, (a) => (a.kind === 'effectyn' ? { type: OcgResponseType.SELECT_EFFECTYN, yes: !!a.yes } : '잘못된 응답'));
      }
      case OcgMessageType.SELECT_YESNO:
        return make({ kind: 'yesno', desc: this.descText(m.description) }, (a) => (a.kind === 'yesno' ? { type: OcgResponseType.SELECT_YESNO, yes: !!a.yes } : '잘못된 응답'));
      case OcgMessageType.SELECT_OPTION: {
        const options = m.options.map((d, i) => ({ i, desc: this.descText(d) }));
        return make({ kind: 'option', options }, (a) => {
          if (a.kind !== 'option' || !inRange(a.i, options.length)) return '없는 선택지입니다';
          this.lastChooser = player;
          return { type: OcgResponseType.SELECT_OPTION, index: a.i };
        });
      }
      case OcgMessageType.SELECT_CARD:
      case OcgMessageType.SELECT_TRIBUTE: {
        const cards = m.selects.map((c) => this.pcard(c, player));
        const tribute = m.type === OcgMessageType.SELECT_TRIBUTE;
        return make({ kind: 'select', min: m.min, max: m.max, cancel: m.can_cancel, cards }, (a) => {
          if (a.kind !== 'select') return '잘못된 응답';
          if (a.picks === null) {
            if (!m.can_cancel) return '취소할 수 없습니다';
            return tribute ? { type: OcgResponseType.SELECT_TRIBUTE, indicies: null } : { type: OcgResponseType.SELECT_CARD, indicies: null };
          }
          const picks = [...new Set(a.picks)];
          if (picks.length !== a.picks.length || !picks.every((i) => inRange(i, cards.length))) return '없는 카드를 골랐습니다';
          if (!tribute && (picks.length < m.min || picks.length > m.max)) return `${m.min}~${m.max}장을 골라야 합니다`;
          return tribute ? { type: OcgResponseType.SELECT_TRIBUTE, indicies: picks } : { type: OcgResponseType.SELECT_CARD, indicies: picks };
        });
      }
      case OcgMessageType.SELECT_UNSELECT_CARD: {
        const select = m.select_cards.map((c) => this.pcard(c, player));
        const unselect = m.unselect_cards.map((c) => this.pcard(c, player));
        return make({ kind: 'unselect', min: m.min, max: m.max, canFinish: m.can_finish, canCancel: m.can_cancel, select, unselect }, (a) => {
          if (a.kind !== 'unselect') return '잘못된 응답';
          if (a.i === null) return m.can_finish || m.can_cancel ? { type: OcgResponseType.SELECT_UNSELECT_CARD, index: null } : '아직 끝낼 수 없습니다';
          if (!inRange(a.i, select.length + unselect.length)) return '없는 카드를 골랐습니다';
          return { type: OcgResponseType.SELECT_UNSELECT_CARD, index: a.i };
        });
      }
      case OcgMessageType.SELECT_SUM: {
        const val = (amount: number) => [amount & 0xffff, amount >>> 16].filter((v, i) => i === 0 || v > 0);
        const must = m.selects_must.map((c) => ({ ...this.pcard(c, player), value: val((c as { amount: number }).amount) }));
        const cards = m.selects.map((c) => ({ ...this.pcard(c, player), value: val((c as { amount: number }).amount) }));
        return make({ kind: 'sum', target: m.amount, atLeast: m.select_max === 1, min: m.min, max: m.max, must, cards }, (a) => {
          if (a.kind !== 'sum') return '잘못된 응답';
          const picks = [...new Set(a.picks)];
          if (picks.length !== a.picks.length || !picks.every((i) => inRange(i, cards.length))) return '없는 카드를 골랐습니다';
          return { type: OcgResponseType.SELECT_SUM, indicies: picks };
        });
      }
      case OcgMessageType.SELECT_PLACE:
      case OcgMessageType.SELECT_DISFIELD: {
        const t = m.player;
        const zones: CardRef[] = [];
        const mask = m.field_mask >>> 0;
        for (const [half, team] of [[0, t], [16, 1 - t]] as const) {
          for (let s = 0; s < 7; s++) if (!(mask & (1 << (half + s)))) zones.push({ c: this.seatOf(team), l: LOC.MZONE, s });
          for (let s = 0; s < 8; s++) if (!(mask & (1 << (half + 8 + s)))) zones.push({ c: this.seatOf(team), l: s === 5 ? LOC.FZONE : s >= 6 ? LOC.PZONE : LOC.SZONE, s: s >= 6 ? (s === 6 ? 0 : 1) : s });
        }
        const disable = m.type === OcgMessageType.SELECT_DISFIELD;
        return make({ kind: 'place', count: m.count, zones, disable }, (a) => {
          if (a.kind !== 'place') return '잘못된 응답';
          if (a.zones.length !== m.count) return `${m.count}곳을 골라야 합니다`;
          const places = [];
          for (const z of a.zones) {
            const ok = zones.find((x) => x.c === z.c && x.l === z.l && x.s === z.s);
            if (!ok) return '고를 수 없는 존입니다';
            const loc = ok.l === LOC.FZONE || ok.l === LOC.PZONE ? LOC.SZONE : ok.l;
            const seq = ok.l === LOC.FZONE ? 5 : ok.l === LOC.PZONE ? (ok.s === 0 ? 0 : 4) : ok.s;
            places.push({ player: this.teamOf(ok.c), location: loc as OcgLocation, sequence: seq });
          }
          return disable ? { type: OcgResponseType.SELECT_DISFIELD, places } : { type: OcgResponseType.SELECT_PLACE, places };
        });
      }
      case OcgMessageType.SELECT_POSITION: {
        const positions = [POS.FACEUP_ATTACK, POS.FACEDOWN_ATTACK, POS.FACEUP_DEFENSE, POS.FACEDOWN_DEFENSE].filter((p) => m.positions & p);
        return make({ kind: 'position', code: m.code, positions }, (a) =>
          a.kind === 'position' && positions.includes(a.position as never) ? { type: OcgResponseType.SELECT_POSITION, position: a.position as OcgPosition } : '고를 수 없는 표시 형식입니다',
        );
      }
      case OcgMessageType.ANNOUNCE_NUMBER: {
        const options = m.options.map((v) => Number(v));
        return make({ kind: 'number', options }, (a) => (a.kind === 'number' && inRange(a.i, options.length) ? { type: OcgResponseType.ANNOUNCE_NUMBER, value: a.i } : '없는 선택지입니다'));
      }
      default: {
        // 이 카드들에서는 나오지 않는 선택(종족/속성/카드명 선언, 카운터). 첫 값으로 처리
        return make({ kind: 'yesno', desc: '지원하지 않는 선택입니다. 계속하려면 예를 누르세요.' }, () => this.fallbackResponse(m));
      }
    }
  }

  private fallbackResponse(m: OcgMessage): OcgResponse {
    switch (m.type) {
      case OcgMessageType.ANNOUNCE_RACE:
        return { type: OcgResponseType.ANNOUNCE_RACE, races: [] };
      case OcgMessageType.ANNOUNCE_ATTRIB:
        return { type: OcgResponseType.ANNOUNCE_ATTRIB, attributes: [] };
      case OcgMessageType.ANNOUNCE_CARD:
        return { type: OcgResponseType.ANNOUNCE_CARD, card: 0 };
      default:
        return { type: OcgResponseType.SELECT_COUNTER, counters: [] };
    }
  }

  // ───────── 메시지 처리 (로그, 상태) ─────────
  private pushLog(seat: Seat | null, e: Omit<LogEntry, 'turn'>): void {
    const entry = { ...e, turn: this.turn };
    if (seat === null || seat === 0) this.logs[0].push(entry);
    if (seat === null || seat === 1) this.logs[1].push(entry);
  }
  /** 체인 연출용: 그 순간의 필드 모습을 자리별로 (숨김 정보는 각자 기준) 함께 담는다 */
  private pushViewEvent(make: (view: DuelView) => DuelEvent): void {
    if (!this.handle) return;
    for (const seat of [0, 1] as Seat[]) this.pushEvent(seat, make(this.buildView(seat)));
  }
  private pushEvent(seat: Seat | null, e: DuelEvent): void {
    if (seat === null || seat === 0) this.events[0].push(e);
    if (seat === null || seat === 1) this.events[1].push(e);
  }
  /** 보는 사람 기준 이름 ("나", "상대") */
  private who(team: number, viewer: Seat): string {
    return this.seatOf(team) === viewer ? '나' : '상대';
  }
  private perSeat(fn: (viewer: Seat) => string | null, kind?: LogEntry['kind']): void {
    for (const v of [0, 1] as Seat[]) {
      const text = fn(v);
      if (text) this.pushLog(v, { text, kind });
    }
  }

  private isPublicPlace(p: { location: number; position: number; controller: number }, viewer: Seat): boolean {
    const loc = p.location;
    if (loc & (LOC.GRAVE)) return true;
    if (loc & (LOC.MZONE | LOC.SZONE | LOC.REMOVED | LOC.EXTRA)) return !!(p.position & (POS.FACEUP_ATTACK | POS.FACEUP_DEFENSE)) || this.seatOf(p.controller) === viewer;
    if (loc & (LOC.HAND)) return this.seatOf(p.controller) === viewer;
    return false;
  }

  private handleMessage(m: OcgMessage): void {
    switch (m.type) {
      case OcgMessageType.HINT: {
        const seat = this.seatOf(m.player);
        if (m.hint_type === HINT_SELECTMSG) {
          const t = this.descText(m.hint);
          // 모르는 번호면 화면의 기본 안내를 쓴다
          this.hintFor[seat] = t && t !== '효과' ? t : null;
        }
        else if (m.hint_type === HINT_OPSELECTED || m.hint_type === HINT_EFFECT) {
          const t = this.descText(m.hint);
          if (t && t !== '효과') {
            // 엔진은 고른 사람에게도, 상대에게도 이 알림을 보낸다. 방금 고른 사람이 있으면 그 사람 기준으로 한 줄만 적는다
            const chooser: Seat = this.lastChooser ?? ((1 - seat) as Seat);
            if (this.lastHint !== t) this.perSeat((v) => `${v === chooser ? '내가' : '상대가'} 고른 것: ${t}`, 'info');
            this.lastHint = t;
          }
        } else if (m.hint_type === HINT_CARD) {
          // 효과를 처리하는 카드 표시
        }
        return;
      }
      case OcgMessageType.NEW_TURN:
        this.turn++;
        this.turnTeam = m.player;
        this.pushEvent(null, { t: 'turn', turn: this.turn, seat: this.seatOf(m.player) });
        this.perSeat((v) => `── ${this.turn}턴: ${this.who(m.player, v) === '나' ? '나의 턴' : '상대의 턴'} ──`, 'turn');
        return;
      case OcgMessageType.NEW_PHASE:
        this.phase = m.phase;
        this.pushLog(null, { text: PHASE_NAME[m.phase] ?? '페이즈', kind: 'phase' });
        this.pushEvent(null, { t: 'phase', phase: m.phase });
        return;
      case OcgMessageType.DRAW:
        this.perSeat((v) => {
          const mine = this.seatOf(m.player) === v;
          if (mine) return `드로우: ${m.drawn.map((d) => this.name(d.code)).join(', ')}`;
          return `상대가 ${m.drawn.length}장 드로우`;
        }, 'move');
        for (const v of [0, 1] as Seat[]) {
          const seat = this.seatOf(m.player);
          // 앞면으로 드로우하는 카드(공개)가 아니면 상대에게는 코드를 숨긴다
          this.pushEvent(v, { t: 'draw', seat, codes: m.drawn.map((d) => (seat === v || d.position & (POS.FACEUP_ATTACK | POS.FACEUP_DEFENSE) ? d.code : 0)) });
        }
        return;
      case OcgMessageType.SUMMONING:
        this.pushEvent(null, { t: 'summon', code: m.code, seat: this.seatOf(m.controller), how: 'normal' });
        this.perSeat((v) => `${this.who(m.controller, v)}: 「${this.name(m.code)}」 일반 소환`, 'summon');
        return;
      case OcgMessageType.SPSUMMONING:
        // 펜듈럼 소환은 한 장씩 자리를 고르므로, 다 놓인 뒤(SPSUMMONED) 한꺼번에 알린다
        if (this.pendSummon) this.pendCodes.push({ code: m.code, seat: this.seatOf(m.controller) });
        else this.pushEvent(null, { t: 'summon', code: m.code, seat: this.seatOf(m.controller), how: 'special' });
        this.perSeat((v) => `${this.who(m.controller, v)}: 「${this.name(m.code)}」 ${this.pendSummon ? '펜듈럼' : '특수'} 소환`, 'summon');
        return;
      case OcgMessageType.SPSUMMONED:
        for (const p of this.pendCodes) this.pushEvent(null, { t: 'summon', code: p.code, seat: p.seat, how: 'pendulum' });
        this.pendCodes = [];
        this.pendSummon = false;
        return;
      case OcgMessageType.FLIPSUMMONING:
        this.pushEvent(null, { t: 'summon', code: m.code, seat: this.seatOf(m.controller), how: 'flip' });
        this.perSeat((v) => `${this.who(m.controller, v)}: 「${this.name(m.code)}」 반전 소환`, 'summon');
        return;
      case OcgMessageType.SET:
        this.perSeat((v) => {
          const mine = this.seatOf(m.controller) === v;
          const where = m.location & LOC.MZONE ? '몬스터' : '마법/함정';
          return mine ? `나: 「${this.name(m.code)}」 세트` : `상대: ${where} 1장 세트`;
        }, 'summon');
        return;
      case OcgMessageType.CHAINING: {
        const ref = this.ref(m);
        const desc = this.descText(m.description);
        this.perSeat((v) => `${this.who(m.controller, v)}: 「${this.name(m.code)}」 발동${desc && desc !== '효과' ? ` (${desc})` : ''} [체인 ${m.chain_size}]`, 'activate');
        const base = { t: 'activate' as const, ref, code: m.code, seat: this.seatOf(m.controller), n: m.chain_size, desc: desc && desc !== '효과' ? desc : '' };
        this.pushViewEvent((view) => ({ ...base, view }));
        return;
      }
      case OcgMessageType.CHAIN_SOLVING:
        this.pushViewEvent((view) => ({ t: 'solving', n: m.chain_size, view }));
        return;
      case OcgMessageType.CHAIN_SOLVED:
        this.pushViewEvent((view) => ({ t: 'solved', n: m.chain_size, view }));
        return;
      case OcgMessageType.CHAIN_END:
        this.pushEvent(null, { t: 'chainEnd' });
        return;
      case OcgMessageType.CHAIN_NEGATED:
        this.pushEvent(null, { t: 'negated', n: m.chain_size });
        this.pushLog(null, { text: `체인 ${m.chain_size}의 발동이 무효가 되었습니다`, kind: 'activate' });
        return;
      case OcgMessageType.CHAIN_DISABLED:
        this.pushEvent(null, { t: 'negated', n: m.chain_size });
        this.pushLog(null, { text: `체인 ${m.chain_size}의 효과가 무효가 되었습니다`, kind: 'activate' });
        return;
      case OcgMessageType.MOVE: {
        const { to: rawTo } = m;
        // 엑시즈 소재는 라이브러리가 OVERLAY 표시를 떼고 주므로 다시 붙인다
        const ov = (x: typeof m.from) => ({ ...x, location: x.location | ((x as { overlay_sequence?: number }).overlay_sequence !== undefined ? LOC.OVERLAY : 0) });
        const from = ov(m.from);
        const to = ov(rawTo);
        {
          const faceUp = !(to.position & (POS.FACEDOWN_ATTACK | POS.FACEDOWN_DEFENSE));
          const pile = to.location & LOC.GRAVE ? 'grave' : to.location & LOC.REMOVED ? 'banished' : to.location & LOC.EXTRA && faceUp ? 'extra' : null;
          const fromPile = from.location & (LOC.GRAVE | LOC.REMOVED | LOC.EXTRA);
          // "엑스트라 덱 대신 묘지로" (확격보 ④): 엑스트라 덱에 앞면으로 갔다가 곧바로 묘지로 옮겨진다.
          // 방금 만든 '엑스트라 덱으로' 연출을 '묘지로'로 바꾼다
          if (pile === 'grave' && from.location & LOC.EXTRA && Number(m.reason ?? 0) & 0x4000000 && m.card) {
            for (const v of [0, 1] as Seat[]) {
              const evs = this.events[v];
              for (let i = evs.length - 1; i >= 0; i--) {
                const e = evs[i];
                if (e.t === 'toGrave' && e.pile === 'extra' && e.code === m.card) {
                  evs[i] = { ...e, pile: 'grave' };
                  break;
                }
              }
            }
          }
          // 필드·패·덱·엑시즈 소재에서 묘지/제외/엑스트라 덱(앞면)으로 갈 때만
          if (pile && !fromPile && m.card) {
            const reason = Number(m.reason ?? 0);
            this.pushEvent(null, { t: 'toGrave', code: pile === 'banished' && !faceUp ? 0 : m.card, from: this.ref(m.from), seat: this.seatOf(to.controller), destroyed: (reason & 0x1) !== 0, pile });
          }
        }
        if (from.location === to.location && from.controller === to.controller) return;
        if (to.location & (LOC.MZONE) && !(from.location & LOC.MZONE)) return; // 소환 로그가 따로 나온다
        if (from.location & LOC.OVERLAY && to.location & LOC.GRAVE) {
          this.perSeat((v) => `${this.who(from.controller, v)}: 엑시즈 소재 「${this.name(m.card)}」 제거`, 'move');
          return;
        }
        if (to.location & LOC.OVERLAY) return;
        this.perSeat((v) => {
          const seen = this.isPublicPlace(from, v) || this.isPublicPlace(to, v);
          const nm = seen && m.card ? `「${this.name(m.card)}」` : '카드 1장';
          const dest = to.location & LOC.GRAVE ? '묘지로' : to.location & LOC.REMOVED ? (to.position & (POS.FACEDOWN_ATTACK | POS.FACEDOWN_DEFENSE) ? '뒷면으로 제외' : '제외') : to.location & LOC.HAND ? '패로' : to.location & LOC.DECK ? '덱으로' : to.location & LOC.EXTRA ? '엑스트라 덱으로' : to.location & LOC.SZONE ? '마법/함정 존으로' : LOCATION_NAME[to.location] ?? '';
          const src = LOCATION_NAME[from.location] ?? '';
          return `${this.who(from.controller, v)}: ${nm} ${src}→${dest}`;
        }, 'move');
        return;
      }
      case OcgMessageType.POS_CHANGE: {
        this.perSeat((v) => `${this.who(m.controller, v)}: 「${this.name(m.code)}」 표시 형식 변경`, 'move');
        const DEF = POS.FACEUP_DEFENSE | POS.FACEDOWN_DEFENSE;
        const DOWN = POS.FACEDOWN_ATTACK | POS.FACEDOWN_DEFENSE;
        const to = m.position & DEF ? 'def' : 'atk';
        const flip = (m.prev_position & DOWN) !== 0 && (m.position & DOWN) === 0;
        if (m.location & LOC.MZONE) this.pushEvent(null, { t: 'pos', ref: { c: this.seatOf(m.controller), l: m.location, s: m.sequence }, seat: this.seatOf(m.controller), to, flip });
        return;
      }
      case OcgMessageType.DAMAGE: {
        const seat = this.seatOf(m.player);
        this.lp[seat] = Math.max(0, this.lp[seat] - m.amount);
        this.perSeat((v) => `${seat === v ? '나' : '상대'}: ${m.amount} 데미지 (LP ${this.lp[seat]})`, 'lp');
        this.pushEvent(null, { t: 'damage', seat, amount: m.amount });
        return;
      }
      case OcgMessageType.PAY_LPCOST: {
        const seat = this.seatOf(m.player);
        this.lp[seat] = Math.max(0, this.lp[seat] - m.amount);
        this.perSeat((v) => `${seat === v ? '나' : '상대'}: LP ${m.amount} 지불 (LP ${this.lp[seat]})`, 'lp');
        this.pushEvent(null, { t: 'damage', seat, amount: m.amount });
        return;
      }
      case OcgMessageType.RECOVER: {
        const seat = this.seatOf(m.player);
        this.lp[seat] += m.amount;
        this.perSeat((v) => `${seat === v ? '나' : '상대'}: LP ${m.amount} 회복 (LP ${this.lp[seat]})`, 'lp');
        this.pushEvent(null, { t: 'recover', seat, amount: m.amount });
        return;
      }
      case OcgMessageType.LPUPDATE: {
        const seat = this.seatOf(m.player);
        this.lp[seat] = m.lp;
        return;
      }
      case OcgMessageType.ATTACK: {
        const from = this.ref(m.card);
        const to = m.target ? this.ref(m.target) : null;
        this.perSeat((v) => `${this.who(m.card.controller, v)}: 공격 선언${to ? '' : ' (직접 공격)'}`, 'battle');
        this.pushViewEvent((view) => ({ t: 'attack', from, to, view }));
        return;
      }
      case OcgMessageType.BATTLE: {
        this.pushEvent(null, { t: 'battle', from: this.ref(m.card), to: m.target && m.target.location ? this.ref(m.target) : null });
        return;
      }
      case OcgMessageType.EQUIP:
        return;
      case OcgMessageType.CONFIRM_CARDS: {
        const viewer = this.seatOf(m.player);
        const codes = m.cards.map((c) => c.code);
        const owners = new Set(m.cards.map((c) => this.seatOf(c.controller)));
        const fromHand = m.cards.some((c) => c.location & LOC.HAND);
        this.pushEvent(viewer, { t: 'reveal', codes, seat: viewer, title: owners.has(viewer) && owners.size === 1 ? '확인한 카드' : '상대의 카드' });
        this.pushLog(viewer, { text: `확인: ${codes.map((c) => `「${this.name(c)}」`).join(', ')}`, kind: 'info' });
        const other = (1 - viewer) as Seat;
        if (owners.has(other)) this.pushLog(other, { text: fromHand ? `상대가 나의 패 ${codes.length}장을 확인했습니다` : `상대가 카드 ${codes.length}장을 확인했습니다`, kind: 'info' });
        return;
      }
      case OcgMessageType.WIN: {
        const winner = this.seatOf(m.player);
        // ocgcore 승리 사유: 1 LP 0, 2 드로우 불가(덱 아웃), 0x10 이상 카드 효과
        const reason: EndReason = m.reason === 2 ? 'deckout' : m.reason === 1 ? 'lp' : 'effect';
        const loser = this.seatLabel((1 - winner) as Seat);
        const text =
          m.player >= 2
            ? '무승부입니다.'
            : m.reason === 2
              ? `${loser}의 덱이 없어 드로우하지 못했습니다. ${this.seatLabel(winner)} 승리.`
              : m.reason === 1
                ? `${loser}의 LP가 0이 되었습니다. ${this.seatLabel(winner)} 승리.`
                : `카드 효과로 ${this.seatLabel(winner)}이(가) 이겼습니다.`;
        this.finish(m.player >= 2 ? null : winner, reason, text);
        return;
      }
      default:
        return;
    }
  }

  // ───────── 화면 상태 ─────────
  private cardView(info: Record<string, unknown> | null, team: number, loc: number, viewer: Seat): CardView | null {
    if (!info || info.code === undefined) return null;
    const q = info as {
      code: number;
      position?: number;
      alias?: number;
      level?: number;
      rank?: number;
      attack?: number;
      defense?: number;
      baseAttack?: number;
      baseDefense?: number;
      overlayCards?: number[];
      equipCard?: { controller: number; location: number; sequence: number } | null;
      isPublic?: boolean;
      leftScale?: number;
      rightScale?: number;
      link?: { rating: number };
      type?: number;
      status?: number;
    };
    const pos = q.position ?? 0;
    const owner = this.seatOf(team);
    const faceup = !!(pos & (POS.FACEUP_ATTACK | POS.FACEUP_DEFENSE));
    let visible: boolean;
    if (owner === viewer) visible = true;
    else if (loc & LOC.HAND) visible = !!q.isPublic;
    else if (loc & LOC.GRAVE) visible = true;
    else visible = faceup;
    if (!visible) return { code: 0, pos: loc & LOC.MZONE ? pos : POS.FACEDOWN_ATTACK };
    const card = this.cardsById.get(q.code);
    // 몬스터 존 밖(마법·함정 존, 펜듈럼 존 포함)은 항상 세로로 표시한다
    const shownPos = loc & LOC.MZONE ? pos : !faceup && loc & (LOC.SZONE | LOC.REMOVED | LOC.EXTRA) ? POS.FACEDOWN_ATTACK : POS.FACEUP_ATTACK;
    const v: CardView = { code: q.code, pos: shownPos };
    const isMonster = card ? card.types.includes('monster') : !!((q.type ?? 0) & 1);
    const onField = !!(loc & (LOC.MZONE));
    if (isMonster && (onField || loc & (LOC.HAND | LOC.GRAVE | LOC.REMOVED | LOC.EXTRA))) {
      v.atk = q.attack;
      v.def = q.defense;
      v.baseAtk = q.baseAttack;
      v.baseDef = q.baseDefense;
      if (q.link && q.link.rating) v.link = q.link.rating;
      else if (q.rank) v.rank = q.rank;
      else if (q.level) v.level = q.level;
    }
    if (q.leftScale !== undefined && card?.types.includes('pendulum')) {
      v.scaleL = q.leftScale;
      v.scaleR = q.rightScale;
    }
    if (q.overlayCards?.length) v.overlays = q.overlayCards;
    if (q.equipCard) v.equipTo = { c: this.seatOf(q.equipCard.controller), l: q.equipCard.location, s: q.equipCard.sequence };
    // CODE = 인쇄된 원래 카드, ALIAS = 지금 취급하는 카드명 (예: BC ③으로 장착되어 「바이오 코어 A」로 취급)
    if (q.alias && q.alias !== q.code) v.nameAs = q.alias;
    // STATUS_DISABLED(0x1): 효과가 무효인 상태
    if (loc & (LOC.MZONE | LOC.SZONE) && (q.status ?? 0) & 0x1) v.disabled = true;
    return v;
  }

  private queryLoc(team: number, loc: number): (Record<string, unknown> | null)[] {
    return this.core.duelQueryLocation(this.handle!, { flags: Q as never, controller: team as 0 | 1, location: loc as OcgLocation }) as (Record<string, unknown> | null)[];
  }

  buildView(viewer: Seat): DuelView {
    const players = [0, 1].map((seat) => {
      const team = this.teamOf(seat as Seat);
      const list = (loc: number) => this.queryLoc(team, loc);
      const cv = (loc: number) => (x: Record<string, unknown> | null) => this.cardView(x, team, loc, viewer);
      const nonNull = (arr: (CardView | null)[]) => arr.filter((x): x is CardView => x !== null);
      const extraAll = list(LOC.EXTRA);
      const extraVisible = nonNull(extraAll.map(cv(LOC.EXTRA))).filter((c) => c.code !== 0);
      const mz = list(LOC.MZONE).map(cv(LOC.MZONE));
      const sz = list(LOC.SZONE).map(cv(LOC.SZONE));
      const pv: PlayerView = {
        lp: this.lp[seat],
        hand: nonNull(list(LOC.HAND).map(cv(LOC.HAND))),
        deck: this.core.duelQueryCount(this.handle!, team, OcgLocation.DECK),
        // 자기 덱에 무엇이 남았는지는 본인이 알 수 있는 정보 (순서는 감추려고 정렬한다)
        ...(seat === viewer ? { deckList: list(LOC.DECK).map((x) => Number(x?.code ?? 0)).filter((c) => c > 0).sort((a, b) => a - b) } : {}),
        extra: extraVisible,
        extraCount: extraAll.length,
        grave: nonNull(list(LOC.GRAVE).map(cv(LOC.GRAVE))),
        banished: nonNull(list(LOC.REMOVED).map(cv(LOC.REMOVED))),
        mzone: Array.from({ length: 7 }, (_, i) => mz[i] ?? null),
        szone: Array.from({ length: 6 }, (_, i) => sz[i] ?? null),
      };
      return pv;
    }) as [PlayerView, PlayerView];
    const chain: ChainLinkView[] = this.core.duelQueryField(this.handle!).chain.map((c) => ({
      code: c.code,
      controller: this.seatOf(c.controller),
      ref: { c: this.seatOf(c.controller), l: c.location, s: c.sequence },
      desc: this.descText(c.description),
    }));
    return { you: viewer, turn: this.turn, turnPlayer: this.seatOf(this.turnTeam), phase: this.phase, players, chain };
  }

  /** 한 자리의 화면 상태. 로그·사건은 가져가면 비워진다 */
  stateFor(seat: Seat, opts?: { keepEvents?: boolean }): SeatState {
    const prompt = this.pending && this.pending.prompt.player === seat ? this.pending.prompt : null;
    const waitingFor = this.pending && this.pending.prompt.player !== seat ? this.pending.prompt.player : null;
    const events = this.events[seat];
    if (!opts?.keepEvents) this.events[seat] = [];
    return { view: this.buildView(seat), prompt, waitingFor, log: this.logs[seat].slice(), events, result: this.result };
  }

  /** 테스트·디버그용: 숨김 없이 엔진 필드 정보 */
  debugField() {
    return this.core.duelQueryField(this.handle!);
  }
}
