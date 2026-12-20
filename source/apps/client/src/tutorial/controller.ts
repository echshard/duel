// 튜토리얼 듀얼: 미리 만들어 둔 응답 목록(compiled.json)을 따라간다.
// 사람이 할 단계에서는 정해진 응답만 받고, 나머지(상대, 놓을 자리 등)는 자동으로 넘긴다.
import { DuelSession, botAnswer, newBotMemory, type SeatSetup } from '@core-duel/engine';
import { LOC, type Answer, type Prompt, type Seat } from '@core-duel/engine/protocol';
import type { Lesson } from '@core-duel/shared';
import { CARDS, CARDS_BY_ID } from '../data';
import type { ControllerState, DuelController, TutorialView } from '../duel/controller';
import { getEngineCore, scriptReader } from '../duel/local';
import { refKey } from '../duel/refKey';

export interface CompiledLesson {
  setup: [SeatSetup, SeatSetup];
  first: Seat;
  entries: { s: Seat; a: Answer; k?: number }[];
}

/** tutorial-build.ts 와 같은 시드 (같은 결과가 나오게) */
const SEED: [bigint, bigint, bigint, bigint] = [11n, 22n, 33n, 44n];

/** 같은 응답인지 (여러 장 고르기는 순서 상관없이) */
export function sameAnswer(a: Answer, b: Answer): boolean {
  if (a.kind !== b.kind) return false;
  if ((a.kind === 'select' || a.kind === 'sum') && (b.kind === 'select' || b.kind === 'sum')) {
    const x = [...((a as { picks: number[] | null }).picks ?? [])].sort((p, q) => p - q);
    const y = [...((b as { picks: number[] | null }).picks ?? [])].sort((p, q) => p - q);
    return x.length === y.length && x.every((v, i) => v === y[i]);
  }
  return JSON.stringify(a) === JSON.stringify(b);
}

/** 응답의 뜻 (같은 이름의 다른 카드를 골라도 같은 것으로 본다) */
function meaning(p: Prompt, a: Answer): string {
  const c = (pc: { code: number; ref: { l: number; c: number }; desc?: string } | undefined) => (pc ? `${pc.code}@${pc.ref.c}:${pc.ref.l & ~LOC.OVERLAY}:${pc.desc ?? ''}` : '?');
  if (p.kind === 'idle' && a.kind === 'idle' && 'i' in a) { const x = p.actions.find((y) => y.i === a.i); return `idle:${x?.act}:${c(x?.card)}`; }
  if (p.kind === 'battle' && a.kind === 'battle' && 'i' in a) { const x = p.actions.find((y) => y.i === a.i); return `battle:${x?.act}:${c(x?.card)}`; }
  if (p.kind === 'chain' && a.kind === 'chain' && a.i !== null) return `chain:${c(p.options.find((y) => y.i === a.i)?.card)}`;
  if (p.kind === 'select' && a.kind === 'select') return 'select:' + (a.picks ?? []).map((k) => c(p.cards[k])).sort().join(',');
  if (p.kind === 'unselect' && a.kind === 'unselect' && a.i !== null) return `unselect:${c(p.select[a.i])}`;
  if (p.kind === 'sum' && a.kind === 'sum') return 'sum:' + a.picks.map((k) => c(p.cards[k])).sort().join(',');
  return JSON.stringify(a);
}

/** 정답 응답이 가리키는 카드 (이름) */
function codesOf(p: Prompt, a: Answer): number[] {
  if (p.kind === 'idle' && a.kind === 'idle' && 'i' in a) return [p.actions.find((y) => y.i === a.i)?.card.code ?? 0];
  if (p.kind === 'select' && a.kind === 'select') return (a.picks ?? []).map((k) => p.cards[k].code);
  if (p.kind === 'unselect' && a.kind === 'unselect' && a.i !== null) return [p.select[a.i].code];
  if (p.kind === 'sum' && a.kind === 'sum') return a.picks.map((k) => p.cards[k].code);
  return [];
}

/** 정답 응답이 가리키는 카드 위치 */
function targetsOf(p: Prompt, a: Answer): string[] {
  if (p.kind === 'idle' && a.kind === 'idle' && 'i' in a) {
    const x = p.actions.find((y) => y.i === a.i);
    return x ? [refKey(x.card.ref)] : [];
  }
  if (p.kind === 'battle' && a.kind === 'battle' && 'i' in a) {
    const x = p.actions.find((y) => y.i === a.i);
    return x ? [refKey(x.card.ref)] : [];
  }
  if (p.kind === 'chain' && a.kind === 'chain' && a.i !== null) {
    const x = p.options.find((y) => y.i === a.i);
    return x ? [refKey(x.card.ref)] : [];
  }
  if (p.kind === 'select' && a.kind === 'select') return (a.picks ?? []).map((k) => refKey(p.cards[k].ref));
  if (p.kind === 'unselect' && a.kind === 'unselect' && a.i !== null) return [refKey(p.select[a.i].ref)];
  if (p.kind === 'sum' && a.kind === 'sum') return a.picks.map((k) => refKey(p.cards[k].ref));
  return [];
}

/** 엑스트라 덱 카드는 화면에서 엑스트라 덱 묶음을 눌러 고른다 */
const needsExtra = (p: Prompt, a: Answer) => p.kind === 'idle' && a.kind === 'idle' && 'i' in a && !!(p.actions.find((y) => y.i === a.i)!.card.ref.l & LOC.EXTRA);

export async function createTutorialDuel(
  lesson: Lesson,
  data: CompiledLesson,
  opts: { onNav: (to: 'next' | 'retry' | 'list') => void; hasNext: boolean; onDone?: () => void },
): Promise<DuelController> {
  const core = await getEngineCore();
  const session = new DuelSession({
    core,
    cards: CARDS,
    readScript: scriptReader,
    decks: [{ main: [], extra: [] }, { main: [], extra: [] }],
    setup: data.setup,
    firstSeat: data.first,
    seed: SEED,
    names: ['나', '연습 상대'],
    onScriptError: (t) => console.warn('[script]', t),
  });
  session.setChainMode(0, 'when-possible');
  session.setChainMode(1, 'when-possible');
  session.start();

  const listeners = new Set<() => void>();
  const mem = newBotMemory('normal');
  let ptr = 0;
  let wrong = 0;
  let free = false;
  let disposed = false;
  let timer = 0;
  let state: ControllerState;
  const total = lesson.steps.length;
  let lastStep = 0;
  let finished = false;

  const view = (): TutorialView => {
    const p = session.currentPrompt;
    const e = data.entries[ptr];
    const done = ptr >= data.entries.length ? lesson.outro : null;
    const guided = !free && !done && p && e && e.k !== undefined && e.s === p.player ? e : null;
    if (guided) lastStep = guided.k!;
    const targets = guided && p ? targetsOf(p, guided.a) : [];
    if (guided && p && needsExtra(p, guided.a)) targets.push('extra-pile');
    return {
      title: lesson.title,
      step: done ? total : lastStep,
      total,
      say: free ? '연습 흐름에서 벗어났어요. 남은 것은 자유롭게 해 보세요.' : guided ? lesson.steps[guided.k!].say : null,
      targets,
      // 여러 장 고르기는 정확히 그 카드들만 반짝인다 (같은 이름이 여러 장이면 헷갈리니까)
      codes: guided && p && !(p.kind === 'select' && p.max > 1) && p.kind !== 'sum' ? codesOf(p, guided.a) : [],
      expect: guided ? JSON.stringify(guided.a) : null,
      wrong,
      done,
      free,
    };
  };

  const rebuild = () => {
    const st = session.stateFor(0);
    if (listeners.size === 0 && state?.st) st.events = [...state.st.events, ...st.events];
    state = { mode: 'local', seat: 0, names: ['나', '연습 상대'], st, cover: null, error: null, tutorial: view() };
    listeners.forEach((f) => f());
  };

  /** 상대(또는 어긋난 뒤)의 자동 응답 */
  const fallback = (p: Prompt): Answer => {
    if (p.player === 1) {
      if (p.kind === 'chain') return { kind: 'chain', i: p.forced ? p.options[0].i : null };
      if (p.kind === 'idle') return { kind: 'idle', phase: 'end' };
      if (p.kind === 'battle') return { kind: 'battle', phase: 'end' };
    }
    return botAnswer({ prompt: p, view: session.buildView(p.player as Seat), cards: CARDS_BY_ID, mem });
  };

  const step = () => {
    window.clearTimeout(timer);
    rebuild();
    const p = session.currentPrompt;
    if (!p || session.ended || disposed) return;
    const e = data.entries[ptr];
    if (!free && ptr >= data.entries.length) {
      // 끝: 마무리 화면
      if (!finished) {
        finished = true;
        opts.onDone?.();
      }
      return;
    }
    if (!free && (!e || e.s !== p.player)) free = true;
    if (free) {
      // 사람 차례는 사람이 고른다. 상대는 아무것도 하지 않는다
      if (p.player === 1) timer = window.setTimeout(() => answer(fallback(p), true), 500);
      return;
    }
    if (e.k !== undefined) return; // 사람이 고를 차례
    const delay = p.player === 1 ? (p.kind === 'idle' ? 900 : 650) : p.kind === 'place' || p.kind === 'position' ? 200 : 450;
    timer = window.setTimeout(() => answer(e.a, true), delay);
  };

  const answer = (a: Answer, auto: boolean) => {
    if (disposed) return;
    const p = session.currentPrompt;
    if (!p) return;
    const err = session.respond(p.player as Seat, a, p.id);
    if (err) {
      if (auto && !free) {
        // 자동 응답이 거부되면 더 따라갈 수 없다
        console.warn('[tutorial] 자동 응답 거부', err, a);
        free = true;
      }
      rebuild();
      return;
    }
    if (!free) ptr++;
    step();
  };

  rebuild();
  step();

  return {
    get: () => state,
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    respond(a: Answer, promptId: number) {
      const p = session.currentPrompt;
      if (!p || p.id !== promptId || p.player !== 0) return;
      if (free) return answer(a, false);
      const e = data.entries[ptr];
      if (!e) return;
      if (e.k === undefined) {
        // 자동으로 넘길 선택지 (놓을 자리 등): 사람이 먼저 골라도 정답이면 받는다
        if (sameAnswer(a, e.a) || p.kind === 'place' || p.kind === 'position') {
          window.clearTimeout(timer);
          return answer(e.a, false);
        }
        return;
      }
      if (!sameAnswer(a, e.a) && meaning(p, a) !== meaning(p, e.a)) {
        wrong++;
        rebuild();
        return;
      }
      wrong = 0;
      answer(e.a, false);
    },
    surrender() {
      disposed = true;
      window.clearTimeout(timer);
      opts.onNav('list');
    },
    uncover() {},
    dispose() {
      disposed = true;
      window.clearTimeout(timer);
      session.destroy();
      listeners.clear();
    },
    setChainMode() {
      // 튜토리얼은 정해진 흐름대로 (바꾸지 않는다)
    },
    tutorialNav: opts.onNav,
    tutorialHasNext: opts.hasNext,
  };
}
