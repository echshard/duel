// CPU 상대: 자기 자리에서 보이는 정보(DuelView, 자기 선택지)만 보고 대답한다.
// 확격보 덱이면 "두 장 BA" 루트의 순서를 우선 따르고, 나머지는 일반 판단으로 둔다.
import type { Card } from '@core-duel/shared';
import { LOC, POS, type Answer, type CardRef, type CardView, type DuelView, type Prompt, type PromptCard, type Seat } from './protocol';

/** expert(최상)는 어려움과 같은 판단에, 패 트랩을 꽉 채운 덱을 쓴다 */
export type BotLevel = 'easy' | 'normal' | 'hard' | 'expert' | 'master' | 'transcend';

export interface BotMemory {
  /** 쉬움: 콤보·방해 없이 / 보통: 콤보는 하지만 패 트랩은 안 씀 / 어려움: 전부 */
  level: BotLevel;
  /** 같은 선택지를 몇 번째 대답하는지 (엔진이 거절하면 늘어난다) */
  lastPromptId: number;
  attempt: number;
  /** 이번 턴에 한 행동 횟수 (같은 효과를 끝없이 반복하지 않게) */
  turn: number;
  used: Map<string, number>;
  /** 마지막으로 고른 행동의 카드 (뒤따르는 선택의 문맥) */
  lastCode: number;
  lastAct: string;
}

export function newBotMemory(level: BotLevel = 'hard'): BotMemory {
  return { level, lastPromptId: -1, attempt: 0, turn: -1, used: new Map(), lastCode: 0, lastAct: '' };
}

const N = {
  sky: '스카이블루 · 확격보',
  cat: '플라워캣 · 확격보',
  rout: '확격보 라우트',
  kiya: '확격보 끼야',
  escape: '확격보 - 탈출',
  secure: '확격보 - 확보',
  isolate: '확격보 - 격리',
  protect: '확격보 - 보호',
  lab: '확격보 연구소',
  chaduk: '확격보 · 차덕',
  A: '확격보 · 스카이블루 A',
  B: '확격보 · 스카이블루 B',
  chamong: '확격보 · 차몽',
  BA: '확격보 · 스카이블루 BA',
};
/** BS */
const S = {
  sky: '스카이블루 • BS',
  cat: '플라워캣 • BS',
  rout: 'BS 라우트',
  BC: '스카이블루 • BC',
  bell: 'BS 벨',
  ADH: '바이오 코어 ADH',
  A: '바이오 코어 A',
  D: '바이오 코어 D',
  H: '바이오 코어 H',
  planning: 'BS 플래닝',
};
/** DH */
const D = {
  sky: '스카이블루 · DH',
  cat: '플라워캣 · DH',
  rem: '레밍턴 · DH',
  chaduk: 'DH 차덕',
  sieun: 'DH 시은',
  cat2: 'DH D 고양이',
  scissors: 'DH D 가위',
  fuse: '마인화',
  bug: '버그의 마인',
  sciMa: '가위의 마인',
  sight: 'DH 시선',
  ribbon: 'DH 리본',
  revenge: 'DH 리벤지',
  bugTrap: 'DH 버그',
};
/** DH 서치 기본 순서 */
const DH_WANTS = [D.chaduk, D.fuse, D.rem, D.sight, D.sieun, D.cat];
/** 내 전개를 막는 상대 몬스터 (격리로 먼저 효과를 무효로 할 대상, 앞이 우선) */
const BLOCKERS = ['가위의 마인', '버그의 마인', '확격보 · 스카이블루 BA', '확격보 · 차몽', '바이오 코어 ADH'];
/** 공용 패 트랩 (어려움에서만) */
const HANDTRAPS = ['스카이블루', '플라워캣', '라우트', '벨'];

/** 소환할 때 소재로 먼저 고를 카드 */
const MATERIALS: Record<string, string[]> = {
  // 차덕 ① (묘지의 튜너) / 차덕 펜듈럼 (엑스트라 덱의 자신, 그다음 묘지의 몬스터)
  [N.chaduk]: [N.chaduk, N.sky, N.cat, N.rout, N.kiya],
  [N.A]: [N.sky, N.chaduk],
  [N.B]: [N.cat, N.rout, N.kiya, N.sky],
  [N.chamong]: [N.kiya, N.rout, N.sky, N.cat],
  [N.BA]: [N.chamong, N.A, N.B, N.kiya, N.rout, N.sky, N.cat],
  [S.bell]: [S.A, S.H, S.D, S.sky, S.cat, S.rout],
  [S.ADH]: [S.A, S.D, S.H, S.bell],
  [D.scissors]: [D.cat2, D.cat, D.sky, D.chaduk, D.rem],
  [D.cat2]: [D.cat, D.sky, D.chaduk],
  [D.fuse]: [D.chaduk, D.sky, D.cat2, D.sieun, D.scissors, D.cat, D.rem],
};

/** 지금 고른 효과 다음의 "특수 소환할 카드" 선택에서 먼저 고를 카드 */
const SUMMON_PICK: Record<string, string[]> = {
  [N.escape]: [N.cat, N.rout, N.sky, N.kiya],
  [N.B]: [N.rout, N.sky, N.kiya, N.cat],
  [N.sky]: [N.kiya, N.cat, N.rout],
  [N.secure]: [N.kiya, N.rout, N.cat, N.sky],
  [S.D]: [S.H, S.A, S.D],
  [S.ADH]: [S.BC],
  [S.cat]: [S.sky, S.rout, S.A],
  [D.fuse]: [D.sciMa, D.bug],
  [D.scissors]: [D.sieun, D.rem, D.cat, D.chaduk],
  [D.bug]: [D.rem, D.sieun, D.cat],
  [D.sciMa]: [D.rem, D.cat, D.sieun, D.sky],
  [D.ribbon]: [D.sky, D.cat, D.rem],
  [D.cat2]: [D.chaduk, D.sieun, D.rem, D.cat, D.sky],
  default: [N.rout, N.cat, N.kiya, N.sky, S.A, S.H, S.D, D.rem, D.sieun],
};

/** 서치할 때 고를 카드 (발동한 카드별) */
const SEARCH_PICK: Record<string, string[]> = {
  [S.A]: [S.D, S.H, S.sky, S.cat],
  [S.bell]: [S.BC, S.D, S.H, S.A],
  [S.cat]: [S.A, S.D, S.H, S.planning],
  [S.sky]: [S.cat, S.rout, S.BC, S.planning],
  [S.rout]: [S.A, S.D, S.cat],
  [D.sky]: [D.sight, D.chaduk, D.sieun, D.rem, D.cat],
  [D.sight]: [D.rem, D.chaduk, D.sieun, D.cat],
  [D.chaduk]: [D.fuse],
  [D.sieun]: [D.fuse],
  [N.cat]: [N.sky, N.cat],
};

export interface BotInput {
  prompt: Prompt;
  view: DuelView;
  cards: ReadonlyMap<number, Card>;
  mem: BotMemory;
}

/** 다른 곳(극상 탐색)에서 고른 메인 페이즈 행동을 기억에 남긴다 (botAnswer가 직접 골랐을 때와 같게) */
export function noteIdle(mem: BotMemory, p: Prompt, view: DuelView, a: Answer) {
  if (view.turn !== mem.turn) {
    mem.turn = view.turn;
    mem.used.clear();
  }
  mem.attempt = p.id === mem.lastPromptId || p.retry ? mem.attempt + 1 : 0;
  mem.lastPromptId = p.id;
  if (p.kind !== 'idle' || a.kind !== 'idle' || !('i' in a)) return;
  const ai = a.i;
  const act = p.actions.find((x) => x.i === ai);
  if (!act) return;
  const key = `${act.card.code}:${act.act}:${act.card.desc ?? ''}`;
  mem.used.set(key, (mem.used.get(key) ?? 0) + 1);
  mem.lastCode = act.card.code;
  mem.lastAct = act.act;
}

export function botAnswer({ prompt: p, view, cards, mem }: BotInput): Answer {
  const me = p.player;
  const opp = (1 - me) as Seat;
  if (view.turn !== mem.turn) {
    mem.turn = view.turn;
    mem.used.clear();
  }
  mem.attempt = p.id === mem.lastPromptId || p.retry ? mem.attempt + 1 : 0;
  mem.lastPromptId = p.id;
  // 같은 선택지에서 계속 거절되면 가장 소극적으로 빠져나간다
  if (mem.attempt >= 3) return passive(p, mem.attempt);
  const level = mem.level === 'expert' || mem.level === 'master' || mem.level === 'transcend' ? 'hard' : mem.level ?? 'hard';

  const name = (code: number) => cards.get(code)?.name ?? '';
  const cardOf = (code: number) => cards.get(code);
  const mine = view.players[me];
  const theirs = view.players[opp];
  const onField = (n: string) => mine.mzone.some((c) => c && name(c.code) === n);
  const inHand = (n: string) => mine.hand.some((c) => name(c.code) === n);
  const inExtra = (n: string) => mine.extra.some((c) => name(c.code) === n);
  const fieldView = (r: CardRef): CardView | null => {
    const pl = view.players[r.c];
    if (r.l & LOC.MZONE) return pl.mzone[r.s] ?? null;
    if (r.l & (LOC.SZONE | LOC.PZONE | LOC.FZONE)) return pl.szone[r.l & LOC.PZONE ? (r.s ? 4 : 0) : r.l & LOC.FZONE ? 5 : r.s] ?? null;
    return null;
  };
  const lvl = (c: PromptCard) => fieldView(c.ref)?.level ?? cardOf(c.code)?.level ?? 0;
  const atkOf = (v: CardView | null | undefined) => v?.atk ?? 0;
  /** 덱이 얼마 안 남으면 덱을 쓰는 효과를 아낀다 */
  const lowDeck = mine.deck <= 6;

  const oppFaceUp = () => theirs.mzone.some((c) => c && !(c.pos & (POS.FACEDOWN_DEFENSE | POS.FACEDOWN_ATTACK))) || theirs.szone.some((c) => c && !!c.code && !(c.pos & (POS.FACEDOWN_DEFENSE | POS.FACEDOWN_ATTACK)));
  const normalDone = () => [...mem.used.keys()].some((k) => /:(summon|mset):/.test(k));
  const aIn = () => inHand(S.A) || onField(S.A);
  /* ───── 확격보: 확보의 코스트로 부숴도 되는 내 카드 ───── */
  const isHgb = (code: number) => ((cardOf(code)?.archetypes as string[] | undefined) ?? []).includes('HGB');
  const hgbSkyAnywhere = (n: string = N.sky) => mine.grave.some((c) => name(c.code) === n) || mine.banished.some((c) => name(c.code) === n);
  /** 스카이블루 · 확격보를 아직 손에 넣지 못했고, 덱에서 가져오면 펜듈럼 루트를 시작할 수 있다 */
  const wantSkyHand = () => !inHand(N.sky) && !onField(N.sky) && !mine.szone.some((c) => c && name(c.code) === N.sky) && !hgbSkyAnywhere() && !onField(N.A) && !onField(N.chaduk);
  /** 확보로 부숴도 되는 카드 순위 (작을수록 먼저, 없으면 -1) */
  const fodderRank = (code: number, l: number, s: number, lv?: number): number => {
    const n = name(code);
    if (!isHgb(code)) return -1;
    if (l & LOC.FZONE || (l & LOC.SZONE && s === 5)) return n === N.lab ? 0 : -1;
    if (l & (LOC.SZONE | LOC.PZONE)) {
      const pz = !!(l & LOC.PZONE) || s === 0 || s === 4;
      if (pz) return onField(N.chamong) ? 3 : -1;
      if (n === N.escape || n === N.secure) return -1;
      return n === N.isolate ? 1 : n === N.protect ? 2 : 2.5;
    }
    if (l & LOC.MZONE) {
      if (n === N.rout && (lv ?? 1) < 9) return 4;
      if (n === N.cat && !inHand(N.sky) && !onField(N.sky) && !mine.szone.some((c) => c && name(c.code) === N.sky)) return 5;
      if (n === N.kiya && onField(N.chamong)) return 6;
    }
    return -1;
  };
  const fodder = () => {
    const out: number[] = [];
    mine.mzone.forEach((c, i) => { if (c) { const r = fodderRank(c.code, LOC.MZONE, i, c.level); if (r >= 0) out.push(r); } });
    mine.szone.forEach((c, i) => { if (c && c.code) { const r = fodderRank(c.code, i === 5 ? LOC.FZONE : LOC.SZONE, i); if (r >= 0) out.push(r); } });
    return out;
  };
  /** 스카이블루 ②로 부술 몬스터 (레벨 9가 된 몬스터와 차덕은 B·A 소재라 남긴다) */
  const skyFodderMon = () => mine.mzone.some((c) => c && name(c.code) !== N.chaduk && name(c.code) !== N.sky && (c.level ?? 0) < 9 && isHgb(c.code));

  /** 내 카드의 가치 (낮을수록 버리기 쉽다) */
  const value = (c: PromptCard): number => {
    const n = name(c.code);
    const v = fieldView(c.ref);
    const base: Record<string, number> = {
      [N.BA]: 100, [N.A]: 90, [N.B]: 90, [N.chamong]: 60, [N.chaduk]: 55, [N.kiya]: 35, [N.cat]: 30, [N.sky]: 40, [N.rout]: 20,
      [S.BC]: 100, [S.ADH]: 70, [S.bell]: 55, [S.A]: 50, [S.D]: 45, [S.H]: 40,
      [D.bug]: 95, [D.sciMa]: 90, [D.sight]: 75, [D.scissors]: 65, [D.fuse]: 60, [D.ribbon]: 55, [D.chaduk]: 50, [D.sieun]: 45, [D.rem]: 42, [D.cat]: 38, [D.sky]: 36,
    };
    let s = base[n] ?? (cardOf(c.code)?.types.includes('monster') ? 30 + atkOf(v) / 200 : 25);
    if (n === N.rout && v?.level === 1) s = 5;
    if (c.ref.l & (LOC.SZONE | LOC.PZONE)) s = v?.equipTo ? 60 : Math.min(s, 15); // 장착된 코어는 아낀다
    // 스카이블루 A가 있으면 다른 확격보 필드 카드는 제외되지 않는다 (하우스 룰: 코스트로 골라도 그대로 남음)
    if (onField(N.A) && n !== N.A && (cardOf(c.code)?.archetypes as string[] | undefined)?.includes('HGB') && c.ref.l & (LOC.MZONE | LOC.SZONE)) s -= 40;
    return s;
  };

  const used = (key: string) => mem.used.get(key) ?? 0;
  const remember = (code: number, act: string, desc?: string) => {
    const key = `${code}:${act}:${desc ?? ''}`;
    mem.used.set(key, used(key) + 1);
    mem.lastCode = code;
    mem.lastAct = act;
  };

  switch (p.kind) {
    case 'idle': {
      const pick = chooseIdle();
      if (pick) {
        remember(pick.card.code, pick.act, pick.card.desc);
        return { kind: 'idle', i: pick.i };
      }
      if (p.canBattle && view.turn > 1 && mine.mzone.some((c) => c && !(c.pos & POS.FACEDOWN_DEFENSE) && (c.atk ?? 0) > 0)) return { kind: 'idle', phase: 'battle' };
      if (p.canEnd) return { kind: 'idle', phase: 'end' };
      return p.canBattle ? { kind: 'idle', phase: 'battle' } : { kind: 'idle', i: p.actions[0].i };
    }
    case 'battle': {
      const act = p.actions.find((a) => a.act === 'attack' && worthAttacking(a.card, a.direct));
      if (act) {
        remember(act.card.code, 'attack');
        return { kind: 'battle', i: act.i };
      }
      return p.canM2 ? { kind: 'battle', phase: 'main2' } : { kind: 'battle', phase: 'end' };
    }
    case 'chain': {
      if (p.forced) return { kind: 'chain', i: p.options[0].i };
      const lastLink = view.chain.at(-1);
      const oppActing = !!lastLink && lastLink.controller === opp;
      const myTurn = view.turnPlayer === me;
      const scored = p.options
        .map((o) => {
          const n = name(o.card.code);
          const d = o.card.desc ?? '';
          let s = -1;
          if (HANDTRAPS.includes(n) && level !== 'hard') s = -1;
          else if (/무효/.test(d)) s = oppActing && level !== 'easy' ? 90 : -1;
          else if (n === N.isolate) s = oppActing || (!myTurn && theirs.mzone.some(Boolean)) ? 60 : -1;
          else if (n === N.protect) s = !myTurn && view.phase >= 0x08 && view.phase <= 0x80 ? 70 : -1;
          // 확보하고, 격리하고, 보호하라!: 상대 필드에 부술 카드가 있을 때만 (비었으면 내 카드를 부수게 된다)
          else if (n === '확보하고, 격리하고, 보호하라!') s = theirs.mzone.some(Boolean) || theirs.szone.some(Boolean) ? 55 : -1;
          // DH 리벤지: 상대가 무언가 발동했고 상대 필드에 앞면 카드가 있을 때만 (내 전개 중에 블루를 묘지에서 빼 오지 않게)
          else if (n === D.revenge) s = oppActing && oppFaceUp() ? 72 : -1;
          // 장착된 코어의 특수 소환 효과: 상대 턴에, 상대 몬스터(H는 앞면 카드)가 있을 때
          // ADH ④: 상대 턴에 상대 필드에 카드가 있고, 상대가 무언가 발동했거나 배틀 페이즈일 때
          else if (n === S.ADH && d.includes('④')) s = !myTurn && (theirs.mzone.some(Boolean) || theirs.szone.some(Boolean)) && (oppActing || view.phase === 0x08) ? 74 : -1;
          else if (n === S.A && d.includes('④')) s = !myTurn && theirs.mzone.some((c) => c && (c.atk ?? 0) > 0) && (oppActing || view.phase === 0x08) ? 70 : -1;
          else if (n === S.D && d.includes('③')) s = !myTurn && theirs.mzone.some((c) => c && (c.def ?? 0) > 0) && (oppActing || view.phase === 0x08) ? 65 : -1;
          else if (n === S.H && d.includes('②')) s = !myTurn && oppActing && (theirs.mzone.some((c) => c && !(c.pos & POS.FACEDOWN_DEFENSE)) || theirs.szone.some(Boolean)) ? 78 : -1;
          // 탈출 ②(묘지): BA를 링크 소환할 때는 쓰지 않는다 (엑시즈 몬스터는 BA ②로 다른 확격보 몬스터와 함께 한꺼번에 소생).
          // 그 밖의 상황(예: 상대 턴에 엑시즈 몬스터가 파괴됨)에서는 쓴다
          else if (n === N.escape && d.includes('②')) {
            const baNow = p.options.some((x) => name(x.card.code) === N.BA) || view.chain.some((l) => name(l.code) === N.BA);
            s = baNow ? -1 : 50;
          }
          else if (n === N.escape) s = -1; // 탈출 ①은 메인 페이즈에 직접
          else if (n === N.rout && d.includes('③')) s = oppActing ? 80 : -1;
          // A의 펜듈럼 효과(보호): 상대 턴에 상대가 무언가 발동했을 때만 (BA 등을 지킨다)
          else if (n === N.A && /보호/.test(d)) s = !myTurn && oppActing ? 75 : -1;
          else if (n === '플라워캣') s = myTurn || level !== 'hard' ? -1 : 85; // 상대가 덱에서 패에 넣은 직후
          else if (n === '라우트' || n === '스카이블루' || n === '벨') s = oppActing && level === 'hard' ? 88 : -1;
          else if (level === 'easy' && !myTurn) s = -1;
          else if (myTurn || lastLink) s = 40; // 자신의 유발 효과(서치, 소생 등). 상대 턴의 빈 타이밍에는 쓰지 않는다
          if (s > 0 && s < 80 && lowDeck && /덱/.test(d)) s = -1;
          return { o, s };
        })
        .filter((x) => x.s > 0 && used(`${x.o.card.code}:chain:${x.o.card.desc ?? ''}`) < 3)
        .sort((a, b) => b.s - a.s);
      if (!scored.length) return { kind: 'chain', i: null };
      remember(scored[0].o.card.code, 'chain', scored[0].o.card.desc);
      return { kind: 'chain', i: scored[0].o.i };
    }
    case 'effectyn':
      // 이어지는 선택(특수 소환할 카드 등)이 이 카드 기준으로 고르도록 기억
      remember(p.card.code, 'effectyn', p.card.desc);
      return { kind: 'effectyn', yes: true };
    case 'yesno':
      // "그 후 필드의 카드 1장 무효로 할 수 있다": 상대 필드가 비었으면 하지 않는다
      if (/무효/.test(p.desc) && !theirs.mzone.some(Boolean) && !theirs.szone.some(Boolean)) return { kind: 'yesno', yes: false };
      return { kind: 'yesno', yes: true };
    case 'option': {
      if (name(mem.lastCode) === D.cat) {
        const o = p.options.find((x) => x.desc.includes(theirs.mzone.some(Boolean) || theirs.szone.some(Boolean) ? (inHand(D.ribbon) || mine.szone.some((c) => c && name(c.code) === D.ribbon) ? '파괴' : '세트') : '세트'));
        if (o) return { kind: 'option', i: o.i };
      }
      // 차덕 ③: 확격보 마법 서치 (덱에 있으면)
      if (name(mem.lastCode) === N.chaduk) {
        const o = p.options.find((x) => x.desc.includes('마법'));
        if (o) return { kind: 'option', i: o.i };
      }
      // 연구소 ②: 확보는 패로 (바로 발동), 함정은 세트
      if (name(mem.lastCode) === N.lab) {
        const o = p.options.find((x) => x.desc.includes(inHand(N.secure) ? '세트' : '패에 넣'));
        if (o) return { kind: 'option', i: o.i };
      }
      if (name(mem.lastCode) === D.revenge) {
        const o = p.options.find((x) => x.desc.includes(oppFaceUp() ? '무효' : '패에 넣'));
        if (o) return { kind: 'option', i: o.i };
      }
      // 확보로 스카이블루 · 확격보를 가져올 때는 패로 (펜듈럼 존에 놓아 시작)
      if (name(mem.lastCode) === N.secure && wantSkyHand()) {
        const o = p.options.find((x) => x.desc.includes('패에 넣'));
        if (o) return { kind: 'option', i: o.i };
      }
      // 차몽 ②로 깐 플라워캣의 펜듈럼 효과: 다음 턴을 위해 스카이블루 · 확격보를 패로
      if (name(mem.lastCode) === N.cat && onField(N.chamong)) {
        const o = p.options.find((x) => x.desc.includes('패에 넣는다'));
        if (o) return { kind: 'option', i: o.i };
      }
      const prefs = ['9로', '엑스트라 덱에 앞면', '특수 소환한다', '"확격보" 몬스터 특수 소환', '패에 넣는다', '파괴'];
      for (const t of prefs) {
        const o = p.options.find((x) => x.desc.includes(t));
        if (o) return { kind: 'option', i: o.i };
      }
      return { kind: 'option', i: p.options[0].i };
    }
    case 'select':
      return { kind: 'select', picks: chooseCards(p.cards, p.min, p.max, p.hint ?? '') };
    case 'unselect': {
      const hint = p.hint ?? '';
      // 손해 보는 선택(파괴·제외·릴리스 등 내 카드)은 최소한, 이득(소생·장착 등)은 최대한
      const costly = /파괴|제외|릴리스|버릴|묘지로|되돌릴/.test(hint) && p.select.every((c) => c.ref.c === me);
      if (p.canFinish && (p.select.length === 0 || (!hint.includes('소재') && (costly ? p.unselect.length >= p.min : p.unselect.length >= p.max)))) return { kind: 'unselect', i: null };
      const order = rankCards(p.select, hint);
      if (!order.length) return { kind: 'unselect', i: null };
      // 소재 고르기: 정해 둔 소재가 다 들어가면 끝낸다
      if (p.canFinish && hint.includes('소재')) {
        const pref = MATERIALS[name(mem.lastCode)];
        const next = order[0];
        if (!pref || !pref.includes(name(p.select[next].code))) return { kind: 'unselect', i: null };
      }
      return { kind: 'unselect', i: order[0] };
    }
    case 'sum': {
      const picks: number[] = [];
      let total = p.must.reduce((a, c) => a + c.value[0], 0);
      const idx = p.cards.map((_, k) => k).sort((a, b) => value(p.cards[a]) - value(p.cards[b]));
      for (const i of idx) {
        if (total >= p.target) break;
        picks.push(i);
        total += p.cards[i].value[0];
      }
      return { kind: 'sum', picks };
    }
    case 'place': {
      // 가운데부터 채운다 (링크 마커를 받기 좋게)
      // 마인화로 융합할 때는 엑스트라 몬스터 존에 두어 메인 몬스터 존을 비워 둔다
      const prefer = name(mem.lastCode) === D.fuse ? [5, 6, 2, 1, 3, 0, 4] : [2, 1, 3, 0, 4, 5, 6];
      const zones = [...p.zones].sort((a, b) => prefer.indexOf(a.s) - prefer.indexOf(b.s));
      return { kind: 'place', zones: zones.slice(0, p.count) };
    }
    case 'position': {
      const c = cardOf(p.code);
      const def = (c?.def ?? 0) > (c?.atk ?? 0) && (c?.atk ?? 0) < 1600;
      const want = def ? [POS.FACEUP_DEFENSE, POS.FACEDOWN_DEFENSE] : [POS.FACEUP_ATTACK];
      const pos = want.find((x) => p.positions.includes(x)) ?? p.positions[0];
      return { kind: 'position', position: pos };
    }
    case 'number':
      return { kind: 'number', i: 0 };
  }

  /* ───── 메인 페이즈에 무엇을 할까 ───── */
  function chooseIdle() {
    if (p.kind !== 'idle') return null;
    const acts = p.actions.filter((a) => used(`${a.card.code}:${a.act}:${a.card.desc ?? ''}`) < 2 && !(lowDeck && /덱/.test(a.card.desc ?? '')));
    const find = (act: string, n: string, desc?: string) => acts.find((a) => a.act === act && name(a.card.code) === n && (!desc || (a.card.desc ?? '').includes(desc)));
    const hgbInGrave = mine.grave.filter((c) => (cardOf(c.code)?.archetypes as string[] | undefined)?.includes('HGB') && cardOf(c.code)?.types.includes('monster')).length;
    const level9 = mine.mzone.filter((c) => c && c.level === 9 && name(c.code) !== N.chaduk).length;

    // 쉬움: 정해 둔 순서 없이 그때그때
    if (level === 'easy') {
      const pool = acts.filter((a) => a.act !== 'sset' && a.act !== 'mset' && a.act !== 'repos');
      if (!pool.length || Math.random() < 0.25) return null;
      return pool[Math.floor(Math.random() * pool.length)];
    }
    const oppHasCards = theirs.mzone.some(Boolean) || theirs.szone.some(Boolean);
    // 0) 후공 돌파: 상대 필드에 방해 몬스터가 앞면으로 있으면 전개 전에 격리로 효과를 무효로 한다
    const blocker = theirs.mzone.some((c) => c && !(c.pos & (POS.FACEDOWN_DEFENSE | POS.FACEDOWN_ATTACK)) && BLOCKERS.includes(name(c.code)));
    if (blocker && view.phase !== 0x08) {
      const iso = find('activate', N.isolate);
      if (iso) return iso;
    }
    // 1) BS: 바이오 코어 A(서치) → D 일반 소환 → D ②로 H → A+H로 벨(BC 서치) → A ③으로 A·D·H 소생
    //    → 세 장으로 ADH → ADH ①(ADH+벨 릴리스)로 BC 의식 소환 → BC ②로 코어 장착
    const aReady = inHand(S.A) || onField(S.A);
    const aUsed = mine.grave.some((c) => name(c.code) === S.A) || mine.banished.some((c) => name(c.code) === S.A);
    const nonTuner = mine.mzone.some((c) => c && [S.H, S.D, S.sky, S.cat, S.rout].includes(name(c.code)) && !(c.pos & POS.FACEDOWN_DEFENSE));
    const bsStarter = aReady || inHand(S.cat) || inHand(S.rout) || inHand(S.D) || inHand(S.sky);
    const bs = [
      // A를 구한다: 플라워캣 펜듈럼 → 코어 서치, 라우트 특소 → ② 서치
      !aReady && !aUsed && find('activate', S.cat, '펜듈럼 존'),
      !aReady && !aUsed && find('activate', S.cat, '펜듈럼:'),
      !aReady && !aUsed && !onField(S.D) && find('spsummon', S.rout),
      !aReady && !aUsed && find('activate', S.rout, '②'),
      find('spsummon', S.A),
      // D 일반 소환 → ② (A가 있으면 H, 없으면 A를 덱에서)
      find('summon', S.D),
      onField(S.D) && find('activate', S.D, '②'),
      // 스카이블루 • BS: 라우트·플라워캣을 서치해 이어 간다
      !aReady && !inHand(S.D) && find('summon', S.sky),
      !aReady && find('summon', S.cat),
      // A 옆에 튜너가 아닌 몬스터가 없으면: BC 펜듈럼으로 덱의 코어를 세우거나 H·라우트를 낸다
      onField(S.A) && !nonTuner && inHand(S.BC) && find('activate', S.BC, '펜듈럼 존'),
      onField(S.A) && !nonTuner && find('activate', S.BC, '펜듈럼:'),
      onField(S.A) && !nonTuner && find('summon', S.H),
      onField(S.A) && !nonTuner && find('spsummon', S.rout),
      onField(S.A) && find('spsummon', S.bell),
      find('spsummon', S.ADH),
      inHand(S.BC) && find('activate', S.ADH, '①'),
      // 초동이 없으면 BC를 펜듈럼 존에 두고 덱에서 A를 (효과는 무효지만 튜너)
      !bsStarter && inHand(S.BC) && find('activate', S.BC, '펜듈럼 존'),
      !onField(S.A) && find('activate', S.BC, '펜듈럼:'),
      find('activate', S.sky, '②'),
      find('spsummon', S.rout),
      find('activate', S.rout, '②'),
    ].find((x) => !!x);
    if (bs) return bs;
    // 2) DH (만든 사람이 알려 준 스카이블루 · DH 한 장 전개)
    //    블루 일반 소환 → 시선 서치 → 시선 발동(레밍턴 서치) → 레밍턴으로 블루 파괴하고 특소(블루 ②로 플캣 서치)
    //    → 플캣 특소하며 리본 세트 → 리본으로 블루 소생 → 두 장으로 D 고양이 → 고양이 ① → 고양이 + 한 장으로 D 가위(시은 특소)
    //    → 시은으로 시선 제외(시은 ② 마인화, 시선 ④ 차덕, 차덕 ② 마인화) → 마인화로 가위의 마인(레밍턴·플캣 소생)
    //    → 마인화로 묘지의 블루·고양이 + 패의 차덕으로 버그의 마인(고양이 ②, 버그의 마인 ②로 더 특소)
    const dhMon = mine.mzone.filter((c) => c && (cardOf(c.code)?.archetypes as string[] | undefined)?.includes('DH')).length;
    const sightOnField = mine.szone.some((c) => c && name(c.code) === D.sight);
    // 가위의 마인·버그의 마인이 나온 뒤에는 링크 소환으로 소재를 갈아 넣지 않는다
    const dhBoss = onField(D.sciMa) || onField(D.bug);
    const dh = [
      find('summon', D.sky),
      inHand(D.sight) && !sightOnField && find('activate', D.sight, '①'),
      find('activate', D.rem, '①'),
      find('activate', D.cat, '①'),
      find('activate', D.ribbon),
      !dhBoss && dhMon >= 2 && !onField(D.cat2) && !onField(D.scissors) && find('spsummon', D.cat2),
      onField(D.cat2) && find('activate', D.cat2, '①'),
      !dhBoss && onField(D.cat2) && dhMon >= 2 && find('spsummon', D.scissors),
      (oppHasCards || sightOnField) && find('activate', D.sieun, '①'),
      find('activate', D.fuse),
      find('activate', D.bug, '②'),
      oppHasCards && find('activate', D.sciMa, '②'),
    ].find((x) => !!x);
    if (dh) return dh;
    // 3) 확격보 두 장 BA 루트 (할 수 있는 것부터 순서대로)
    const fromHand = (a: ReturnType<typeof find>) => (a && a.card.ref.l & LOC.HAND ? a : undefined);
    const fieldSpell = !!mine.szone[5];
    const secureUsed = [...mem.used.keys()].some((k) => name(Number(k.split(':')[0])) === N.secure && k.includes(':activate:'));
    const setFodder = acts.find((a) => a.act === 'sset' && [N.isolate, N.protect, '확보하고, 격리하고, 보호하라!'].includes(name(a.card.code)));
    const chadukLv = () => mine.mzone.find((c) => c && name(c.code) === N.chaduk)?.level ?? 0;
    const pzoneFree = () => !mine.szone[0] || !mine.szone[4];
    const plan = [
      // 연구소는 먼저 깔아 둔다 (확보의 코스트, 상대 효과마다 LP 회복)
      !fieldSpell && fromHand(find('activate', N.lab)),
      find('summon', N.rout),
      !onField(N.sky) && !onField(N.A) && !onField(N.BA) && find('activate', N.sky, '펜듈럼 존'),
      find('activate', N.sky, '펜듈럼:'),
      // 초동이 없으면: 확보로 필드의 확격보 카드를 부수고 스카이블루 · 확격보를 패에 (그다음 펜듈럼 루트)
      wantSkyHand() && fodder().length > 0 && find('activate', N.secure),
      wantSkyHand() && inHand(N.secure) && !fodder().length && !find('summon', N.rout) && (setFodder || find('summon', N.cat)),
      find('spsummon', N.cat),
      onField(N.cat) && onField(N.sky) && !onField(N.chaduk) && !onField(N.A) && find('spsummon', N.chaduk),
      // 차덕 ③ 루프: 차덕 자신을 부수고 확격보 마법 서치 → ②로 펜듈럼 존에 → 펜듈럼 효과로 다시 특수 소환 (+ 묘지의 몬스터)
      onField(N.chaduk) && onField(N.sky) && chadukLv() !== 9 && pzoneFree() && find('activate', N.chaduk, '③'),
      find('activate', N.chaduk, '펜듈럼'),
      // 스카이블루 ②로 부술 몬스터가 레벨 9(B 소재)뿐이면: 끼야나 확보로 한 장 더 세워 둔다
      onField(N.chaduk) && onField(N.sky) && !skyFodderMon() && find('activate', N.sky, '②') &&
        (find('spsummon', N.kiya) || find('summon', N.cat) ||
          (fodder().length > 0 && find('activate', N.secure)) ||
          (inHand(N.secure) && !fodder().length && setFodder) ||
          (!inHand(N.secure) && !secureUsed && fodder().length > 0 && find('activate', N.lab, '②'))),
      onField(N.chaduk) && find('activate', N.sky, '②'),
      onField(N.chaduk) && find('spsummon', N.A),
      onField(N.A) && level9 >= 1 && hgbInGrave >= 1 && find('activate', N.escape, '①'),
      find('spsummon', N.B),
      onField(N.B) && find('activate', N.B, '②'),
      onField(N.A) && onField(N.B) && find('spsummon', N.chamong),
      onField(N.chamong) && mine.lp > 3000 && find('activate', N.chamong, '②'),
      // 차몽 ②로 깐 플라워캣: BA 전에 펜듈럼 효과로 스스로 파괴 (스카이블루 서치, 묘지로 가서 BA ②로 부활, A ⑤ 자리도 빈다)
      onField(N.chamong) && find('activate', N.cat, '펜듈럼:'),
      fodder().length > 0 && find('activate', N.secure),
      find('spsummon', N.BA),
      find('activate', N.A, '②'),
      find('activate', N.chaduk, '③'),
    ].find((x) => !!x);
    if (plan) return plan;

    // 2) 일반 판단
    const general = acts
      .map((a) => {
        const c = cardOf(a.card.code);
        const n = c?.name ?? '';
        const types = c?.types ?? [];
        let s = 0;
        if (a.act === 'activate') {
          if (n === N.isolate || n === N.protect) s = -1; // 상대 차례용
          else if (n === D.revenge) s = -1; // 리벤지는 상대가 발동했을 때 체인으로
          else if (n === N.secure) s = fodder().length ? 10 : -1;
          // BS 플래닝 ①: 버려도 되는 내 카드가 있을 때만 (벨·BC·ADH·A는 부수지 않는다)
          else if (n === S.planning && (a.card.desc ?? '').includes('①')) {
            const cheap = [...mine.mzone, ...mine.szone].some((c) => c && c.code && ![S.BC, S.ADH, S.bell, S.A, S.D].includes(name(c.code)) && !c.equipTo);
            s = cheap ? 12 : -1;
          } // 확보: 부숴도 되는 카드가 있을 때만
          else if (n === '확보하고, 격리하고, 보호하라!') s = theirs.mzone.some(Boolean) || theirs.szone.some(Boolean) ? 30 : -1;
          // A의 펜듈럼 효과(내 몬스터 1장 보호)는 상대 턴에 BA를 지킬 때 쓴다
          else if (n === N.A && /보호/.test(a.card.desc ?? '') && view.turnPlayer === view.you) s = -1;
          else if (n === N.escape) s = -1;
          else if (n === N.kiya) s = theirs.mzone.some(Boolean) || theirs.szone.some(Boolean) ? 20 : -1;
          // 의식 몬스터는 패에 남긴다. A가 필드에 있으면 펜듈럼 존 한 칸은 A ⑤ (링크 소재 → 펜듈럼 존) 자리로 비워 둔다
          else if (/펜듈럼 존에 발동/.test(a.card.desc ?? '')) s = n === S.BC || (onField(N.A) && mine.szone.some((c, i) => (i === 0 || i === 4) && c)) ? -1 : 5;
          // 상대 필드가 비어 있으면 파괴·제외 효과는 내 카드에 쓰게 되므로 아낀다
          else if (/제외|파괴/.test(a.card.desc ?? '') && !theirs.mzone.some(Boolean) && !theirs.szone.some(Boolean)) s = -1;
          else s = 30;
        } else if (a.act === 'spsummon') {
          const fromExtra = !!(a.card.ref.l & LOC.EXTRA);
          // 확격보 엑스트라 덱 몬스터는 위의 순서로만 낸다 (B를 소재로 차몽을 만드는 식의 손해를 막는다)
          const planned = Object.values(N).includes(n) && fromExtra;
          // 필드의 중요한 몬스터(엑스트라 덱 출신)가 있으면 아무 엑스트라 덱 소환은 하지 않는다
          const keyOnField = mine.mzone.some((m) => m && (cardOf(m.code)?.types ?? []).some((t) => ['fusion', 'synchro', 'xyz', 'link', 'ritual'].includes(t)) && ((m.atk ?? 0) >= 2500 || (m.def ?? 0) >= 3000 || [D.bug, D.sciMa, S.ADH].includes(name(m.code))));
          s = planned || (fromExtra && keyOnField) ? -1 : 40 + (c?.atk ?? 0) / 100;
        }
        else if (a.act === 'summon') s = (c?.level ?? 0) <= 4 ? 25 + (c?.atk ?? 0) / 200 : -1; // 릴리스가 필요한 일반 소환은 하지 않는다
        else if (a.act === 'sset') s = types.includes('trap') || types.includes('quick-play') ? 8 : -1;
        else if (a.act === 'mset') s = -1;
        else if (a.act === 'repos') {
          const v = fieldView(a.card.ref);
          s = v && v.pos & POS.FACEUP_DEFENSE && (v.atk ?? 0) >= 2000 ? 5 : -1;
        }
        return { a, s };
      })
      .filter((x) => x.s > 0)
      .sort((x, y) => y.s - x.s);
    return general[0]?.a ?? null;
  }

  /* ───── 공격할 만한가 ───── */
  function worthAttacking(card: PromptCard, direct?: boolean): boolean {
    const me1 = fieldView(card.ref);
    const atk = atkOf(me1);
    if (atk <= 0) return false;
    const foes = theirs.mzone.filter((c): c is CardView => !!c);
    if (direct || foes.length === 0) return true;
    return foes.some((f) => beats(atk, f));
  }
  function beats(atk: number, f: CardView): boolean {
    if (f.pos & POS.FACEDOWN_DEFENSE) return atk > 1600;
    if (f.pos & POS.FACEUP_DEFENSE) return atk > (f.def ?? 0);
    return atk > (f.atk ?? 0);
  }

  /* ───── 카드 고르기 ───── */
  function rankCards(list: PromptCard[], hint: string): number[] {
    const idx = list.map((_, k) => k);
    const mineOnly = (k: number) => list[k].ref.c === me;
    if (/공격 대상|공격할/.test(hint)) {
      const atk = Math.max(0, ...mine.mzone.map((c) => atkOf(c)));
      return idx.sort((a, b) => {
        const fa = fieldView(list[a].ref);
        const fb = fieldView(list[b].ref);
        const ka = fa && beats(atk, fa) ? 1 : 0;
        const kb = fb && beats(atk, fb) ? 1 : 0;
        return kb - ka || atkOf(fb) - atkOf(fa);
      });
    }
    if (/장착/.test(hint)) {
      const want = [S.ADH, S.A, S.H, S.D];
      const score = (k: number) => {
        const i = want.indexOf(name(list[k].code));
        return i >= 0 ? i : 50;
      };
      return idx.sort((a, b) => score(a) - score(b));
    }
    if (hint.includes('소재')) {
      const pref = MATERIALS[name(mem.lastCode)] ?? [];
      // 융합 소재는 묘지 → 패 → 필드 순으로 아낀다
      const where = (k: number) => (/융합/.test(hint) ? (list[k].ref.l & LOC.GRAVE ? 0 : list[k].ref.l & LOC.HAND ? 20 : 40) : 0);
      const score = (k: number) => {
        const i = pref.indexOf(name(list[k].code));
        return where(k) + (i >= 0 ? i : 50 + value(list[k]));
      };
      return idx.sort((a, b) => score(a) - score(b));
    }
    // ADH ①: ADH(8)와 벨(4)만 릴리스한다 (벨 ②로 다시 나온다). 패의 카드는 아낀다
    if (/릴리스/.test(hint) && name(mem.lastCode) === S.ADH) {
      const want = [S.ADH, S.bell];
      const score = (k: number) => { const i = want.indexOf(name(list[k].code)); return i >= 0 ? i : (list[k].ref.l & LOC.HAND ? 100 : 10) + value(list[k]); };
      return idx.sort((a, b) => score(a) - score(b));
    }
    // 차덕 ③ 코스트: 펜듈럼 존이 비어 있으면 차덕 자신 (②로 펜듈럼 존에 놓고 다시 꺼낸다)
    if (/파괴할/.test(hint) && name(mem.lastCode) === N.chaduk && list.every((c) => c.ref.c === me)) {
      const self = !mine.szone[0] || !mine.szone[4];
      const score = (k: number) => (self && name(list[k].code) === N.chaduk ? -1 : value(list[k]));
      return idx.sort((a, b) => score(a) - score(b));
    }
    // 차덕 ③ 서치: 확보 (끼야를 하나 더), 없으면 연구소
    if (name(mem.lastCode) === N.chaduk && list.every((c) => c.ref.l & LOC.DECK)) {
      const want = inHand(N.secure) ? [N.lab, N.isolate, N.secure] : [N.secure, N.lab, N.isolate];
      const score = (k: number) => { const i = want.indexOf(name(list[k].code)); return i >= 0 ? i : 50; };
      return idx.sort((a, b) => score(a) - score(b));
    }
    // 확보 코스트: 부숴도 되는 카드부터
    if (/파괴할/.test(hint) && name(mem.lastCode) === N.secure) {
      const score = (k: number) => {
        const c = list[k];
        if (c.ref.c !== me) return 200;
        const r = fodderRank(c.code, c.ref.l, c.ref.s, fieldView(c.ref)?.level);
        return r >= 0 ? r : 100 + value(c);
      };
      return idx.sort((a, b) => score(a) - score(b));
    }
    // 확보: 스카이블루 · 확격보가 없으면 그걸 패로, 아니면 소재가 될 몬스터를 특수 소환
    if (name(mem.lastCode) === N.secure && list.every((c) => c.ref.l & LOC.DECK)) {
      const want = wantSkyHand() ? [N.sky, N.rout, N.cat, N.kiya] : [N.kiya, N.rout, N.cat, N.sky];
      const score = (k: number) => { const i = want.indexOf(name(list[k].code)); return i >= 0 ? i : 50; };
      return idx.sort((a, b) => score(a) - score(b));
    }
    // 연구소 ②: 확보가 없으면 확보 (스카이블루 ② 전에 한 장 더 세우려고), 아니면 탈출·격리
    if (name(mem.lastCode) === N.lab && list.every((c) => c.ref.l & LOC.DECK)) {
      const want = inHand(N.secure) ? [N.escape, N.isolate, N.protect, N.secure] : [N.secure, N.escape, N.isolate, N.protect];
      const score = (k: number) => { const i = want.indexOf(name(list[k].code)); return i >= 0 ? i : 50; };
      return idx.sort((a, b) => score(a) - score(b));
    }
    // 스카이블루 ②: 레벨 9가 된 몬스터(B 소재)와 차덕(A 소재)은 남기고 부순다
    if (/파괴할/.test(hint) && name(mem.lastCode) === N.sky && list.every((c) => c.ref.c === me)) {
      const score = (k: number) => {
        const c = list[k];
        const n = name(c.code);
        const lv = fieldView(c.ref)?.level ?? 0;
        return (n === N.chaduk ? 300 : 0) + (lv >= 9 ? 100 : 0) + value(c);
      };
      return idx.sort((a, b) => score(a) - score(b));
    }
    // 레밍턴 ①: 필드의 스카이블루 · DH를 파괴한다 (블루 ②로 플라워캣 서치)
    if (/파괴할/.test(hint) && name(mem.lastCode) === D.rem) {
      const score = (k: number) => (name(list[k].code) === D.sky ? (list[k].ref.l & LOC.MZONE ? 0 : 1) : 10 + value(list[k]));
      return idx.sort((a, b) => score(a) - score(b));
    }
    // 시은 ①: 상대 필드가 비었으면 내 DH 시선을 제외한다 (시선 ④로 서치)
    if (/제외/.test(hint) && name(mem.lastCode) === D.sieun && !list.some((c) => c.ref.c === opp)) {
      const score = (k: number) => (name(list[k].code) === D.sight ? 0 : 10 + value(list[k]));
      return idx.sort((a, b) => score(a) - score(b));
    }
    if (/세트할/.test(hint)) {
      const want = [D.ribbon, D.revenge, D.bugTrap];
      const score = (k: number) => {
        const i = want.indexOf(name(list[k].code));
        return i >= 0 ? i : 50;
      };
      return idx.sort((a, b) => score(a) - score(b));
    }
    if (/패에 넣을/.test(hint)) {
      let first = SEARCH_PICK[name(mem.lastCode)] ?? [];
      // 시선 ④(제외되었을 때): 레밍턴은 이미 썼으니 차덕 → 마인화 서치로 잇는다
      if (name(mem.lastCode) === D.sight && (mine.grave.some((c) => name(c.code) === D.rem) || onField(D.rem) || inHand(D.rem))) first = [D.chaduk, D.sieun, D.rem];
      // 시선으로 시작했는데 스카이블루 · DH가 아직 없으면: 스카이블루 · DH를 가져와 일반 소환부터
      const skySeen = onField(D.sky) || inHand(D.sky) || mine.grave.some((c) => name(c.code) === D.sky) || mine.banished.some((c) => name(c.code) === D.sky);
      if (name(mem.lastCode) === D.sight && !skySeen) first = [D.sky, ...first];
      // 시선을 이미 발동했으면 (1턴에 1장) 스카이블루 ①은 시선 대신 레밍턴을 가져온다
      const sightUsed = mine.szone.some((c) => c && name(c.code) === D.sight) || mine.grave.some((c) => name(c.code) === D.sight);
      if (name(mem.lastCode) === D.sky && sightUsed) first = [D.rem, ...first.filter((n) => n !== D.sight && n !== D.rem)];
      // 확격보 라우트 ② (일반 소환): 스카이블루 · 확격보가 아직 없으면 그걸 가져와 펜듈럼 존에 놓고 두 장 루트로
      const hgbSkySeen = inHand(N.sky) || onField(N.sky) || mine.szone.some((c) => c && name(c.code) === N.sky);
      if (name(mem.lastCode) === N.rout && !hgbSkySeen) first = [N.sky, N.cat, ...first];
      // 스카이블루 · 확격보 한 장 시작: 묘지로 보낸 라우트 ①로 라우트를 하나 더 가져와 일반 소환까지 쓴다
      else if (name(mem.lastCode) === N.rout && !onField(N.rout) && !inHand(N.rout) && !inHand(N.cat)) first = [N.rout, N.cat, ...first];
      // 바이오 코어 A ②: 일반 소환이 남았으면 D(② → H), 이미 했으면 H 대신 BC (펜듈럼으로 덱의 코어를 세운다)
      if (name(mem.lastCode) === S.A) first = normalDone() ? [S.BC, S.H, S.D] : [S.D, S.H, S.BC];
      // 벨 ①: BC가 없으면 BC
      if (name(mem.lastCode) === S.bell && inHand(S.BC)) first = [S.D, S.H, S.A];
      // BS 라우트 ②: A가 없으면 A
      if (name(mem.lastCode) === S.rout) first = aIn() ? [S.cat, S.sky, S.H] : [S.A, S.cat, S.sky];
      const want = [...first, ...DH_WANTS, ...searchWants()];
      const score = (k: number) => {
        const i = want.indexOf(name(list[k].code));
        return i >= 0 ? i : 50;
      };
      return idx.sort((a, b) => score(a) - score(b));
    }
    if (/특수 소환할|필드에 놓을/.test(hint)) {
      let want = SUMMON_PICK[name(mem.lastCode)] ?? SUMMON_PICK.default;
      if (name(mem.lastCode) === D.fuse && onField(D.sciMa)) want = [D.bug, D.sciMa];
      // 바이오 코어 D ② / BC 펜듈럼: A가 없으면 A(튜너), 있으면 묘지에 없는 코어 (A ③으로 세 종류를 되살리려고)
      if (name(mem.lastCode) === S.D || name(mem.lastCode) === S.BC) {
        const inGy = (n: string) => mine.grave.some((c) => name(c.code) === n);
        want = !onField(S.A) && !inHand(S.A) ? [S.A, S.H, S.D] : [S.H, S.D, S.A].sort((a, b) => Number(inGy(a)) - Number(inGy(b)));
      }
      // 제외된 몬스터를 되살릴 때(고양이 ② 등): 차덕(상대가 DH를 대상으로 못 함)부터
      if (list.every((c) => c.ref.l & LOC.REMOVED) && list.some((c) => (cardOf(c.code)?.archetypes as string[] | undefined)?.includes('DH'))) want = [D.chaduk, D.sieun, D.rem, D.cat, D.sky, ...want];
      const score = (k: number) => {
        const i = want.indexOf(name(list[k].code));
        return i >= 0 ? i : 50 - (cardOf(list[k].code)?.atk ?? 0) / 1000;
      };
      return idx.sort((a, b) => score(a) - score(b));
    }
    if (/레벨/.test(hint)) {
      // 스카이블루 ②: 차덕을 레벨 9로 (스카이블루 A를 노림). 탈출: 레벨/랭크 9인 몬스터에 맞춘다
      const goal = name(mem.lastCode) === N.sky && inExtra(N.A) ? [N.chaduk, N.kiya] : [];
      const score = (k: number) => {
        const i = goal.indexOf(name(list[k].code));
        if (i >= 0) return i;
        const v = fieldView(list[k].ref);
        return v && (v.level === 9 || v.rank === 9) ? 10 : 20;
      };
      return idx.sort((a, b) => score(a) - score(b));
    }
    if (/묘지로 보낼/.test(hint) && list.some((c) => c.ref.l & LOC.DECK)) {
      const want = [N.rout, N.cat, N.kiya];
      const score = (k: number) => {
        const i = want.indexOf(name(list[k].code));
        return i >= 0 ? i : 50;
      };
      return idx.sort((a, b) => score(a) - score(b));
    }
    // 격리 대상: 방해 몬스터부터
    if (name(mem.lastCode) === N.isolate && list.every((c) => c.ref.c !== me)) {
      const score = (k: number) => {
        const i = BLOCKERS.indexOf(name(list[k].code));
        return i >= 0 ? i : 50 - atkOf(fieldView(list[k].ref)) / 1000;
      };
      return idx.sort((a, b) => score(a) - score(b));
    }
    // 파괴/제외/릴리스/버리기 등: 상대 카드는 강한 것부터, 내 카드는 덜 중요한 것부터
    const harm = /파괴|제외|릴리스|버릴|되돌릴|묘지로|대상/.test(hint);
    return idx.sort((a, b) => {
      const oa = mineOnly(a) ? 0 : 1;
      const ob = mineOnly(b) ? 0 : 1;
      if (harm && oa !== ob) return ob - oa;
      if (!mineOnly(a) && !mineOnly(b)) return atkOf(fieldView(list[b].ref)) - atkOf(fieldView(list[a].ref));
      return harm ? value(list[a]) - value(list[b]) : value(list[b]) - value(list[a]);
    });
  }

  function chooseCards(list: PromptCard[], min: number, max: number, hint: string): number[] {
    const order = rankCards(list, hint);
    // 스카이블루 ②의 파괴: 한 장만 (레벨 1 라우트 같은 덜 중요한 카드)
    const revive = /특수 소환할/.test(hint) && list.every((c) => c.ref.c === me && c.ref.l & (LOC.GRAVE | LOC.REMOVED));
    // 묘지의 코어를 장착: 최대한, 이름이 다른 것부터 (A·D·H 각각 효과가 다르다)
    if (/장착할/.test(hint) && list.every((c) => c.ref.c === me && c.ref.l & LOC.GRAVE)) {
      const seen = new Set<string>();
      const first = order.filter((k) => !seen.has(name(list[k].code)) && seen.add(name(list[k].code)));
      const rest = order.filter((k) => !first.includes(k));
      return [...first, ...rest].slice(0, max);
    }
    const n = revive ? max : /파괴할/.test(hint) && list.every((c) => c.ref.c === me) ? Math.max(1, min) : /공격 대상/.test(hint) ? 1 : Math.max(min, 1);
    return order.slice(0, Math.min(Math.max(n, min), max));
  }

  /** 서치할 때 무엇이 필요한가 */
  function searchWants(): string[] {
    const have = (n: string) => inHand(n) || onField(n) || mine.szone.some((c) => c && name(c.code) === n);
    const out: string[] = [];
    if (!have(N.cat)) out.push(N.cat);
    if (!have(N.escape)) out.push(N.escape);
    if (!have(N.sky)) out.push(N.sky);
    out.push(N.secure, N.escape, N.cat, N.sky, N.kiya, N.lab, N.isolate, N.protect, N.rout);
    return out;
  }
}

/** 막혔을 때: 가장 소극적인 대답 */
function passive(p: Prompt, attempt: number): Answer {
  const alt = attempt % 2 === 1;
  switch (p.kind) {
    case 'idle':
      return p.canEnd ? { kind: 'idle', phase: 'end' } : p.canBattle ? { kind: 'idle', phase: 'battle' } : { kind: 'idle', i: p.actions[0].i };
    case 'battle':
      return p.canEnd ? { kind: 'battle', phase: 'end' } : p.canM2 ? { kind: 'battle', phase: 'main2' } : { kind: 'battle', i: p.actions[0].i };
    case 'chain':
      return { kind: 'chain', i: p.forced ? p.options[0].i : null };
    case 'effectyn':
      return { kind: 'effectyn', yes: alt };
    case 'yesno':
      return { kind: 'yesno', yes: alt };
    case 'option':
      return { kind: 'option', i: p.options[attempt % p.options.length].i };
    case 'select':
      if (p.cancel && attempt > 4) return { kind: 'select', picks: null };
      return { kind: 'select', picks: p.cards.map((_, i) => i).slice(attempt % Math.max(1, p.cards.length - p.min + 1)).slice(0, Math.max(1, p.min)) };
    case 'unselect':
      if (p.canFinish || p.canCancel) return { kind: 'unselect', i: null };
      return { kind: 'unselect', i: attempt % Math.max(1, p.select.length) };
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
      return { kind: 'place', zones: p.zones.slice(attempt % Math.max(1, p.zones.length - p.count + 1)).slice(0, p.count) };
    case 'position':
      return { kind: 'position', position: p.positions[attempt % p.positions.length] };
    case 'number':
      return { kind: 'number', i: 0 };
  }
}
