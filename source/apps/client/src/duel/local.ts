// 한 화면 2인 대전: 듀얼 엔진(WASM)을 브라우저에서 직접 돌린다
import { DuelSession, botAnswer, loadCore, newBotMemory, noteIdle, type BotLevel, type ChainMode, type DeckList, type OcgCoreSync, type Seat } from '@core-duel/engine';
import type { SearchReply, SearchRequest } from './searchTypes';
import type { Answer } from '@core-duel/engine/protocol';
import wasmUrl from 'ocgcore-wasm/lib/ocgcore.sync.wasm?url';
import { CARDS, CARDS_BY_ID } from '../data';
import type { ControllerState, DuelController } from './controller';
import { saveReplay } from '../replay/store';

const lib = import.meta.glob('../../../../packages/engine/lua/lib/*.lua', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const cardLua = import.meta.glob('../../../../packages/cards/lua/*.lua', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const scripts = new Map<string, string>();
for (const [path, src] of Object.entries({ ...lib, ...cardLua })) scripts.set(path.split('/').pop()!, src);

let corePromise: Promise<OcgCoreSync> | null = null;
function getCore(): Promise<OcgCoreSync> {
  corePromise ??= fetch(wasmUrl)
    .then((r) => {
      if (!r.ok) throw new Error('엔진 파일을 받지 못했습니다');
      return r.arrayBuffer();
    })
    .then((wasmBinary) => loadCore({ wasmBinary }));
  return corePromise;
}

export interface LocalOptions {
  decks: [DeckList, DeckList];
  names: [string, string];
  firstSeat: Seat;
  chainMode: ChainMode;
  /** 차례가 바뀔 때 화면 가리기 */
  hide: boolean;
  /** CPU가 맡는 자리 (없으면 둘 다 사람) */
  cpu?: Seat;
  cpuLevel?: BotLevel;
  /** 업적: 초월 + 선공 무작위로 이 Claude 덱을 이기면 기록 */
  achievementTheme?: string;
  /** 리플레이 재생용 (내부) */
  setup?: [import('@core-duel/engine').SeatSetup, import('@core-duel/engine').SeatSetup];
  replay?: import('@core-duel/engine').ReplayEntry[];
  seed?: [bigint, bigint, bigint, bigint];
}

export async function getEngineCore() {
  return getCore();
}
export const scriptReader = (name: string) => scripts.get(name.split('/').pop()!) ?? null;

export async function createLocalDuel(opts: LocalOptions): Promise<DuelController> {
  const core = await getCore();
  const setup = opts.setup ?? debugSetup();
  const session = new DuelSession({
    core,
    cards: CARDS,
    readScript: (name) => scripts.get(name.split('/').pop()!) ?? null,
    decks: opts.decks,
    // 개발용: localStorage 'core-duel.debugSetup'에 시작 필드(SeatSetup 2개)를 넣으면 그 상태로 시작
    setup,
    replay: opts.replay,
    firstSeat: opts.firstSeat,
    names: opts.names,
    onScriptError: (t) => console.warn('[script]', t),
  });
  session.setChainMode(0, opts.chainMode);
  session.setChainMode(1, opts.chainMode);
  // CPU는 체인할 수 있는 때마다 직접 판단한다
  if (opts.cpu !== undefined) session.setChainMode(opts.cpu, 'when-possible');
  session.start();
  const cpu = opts.cpu;
  const human: Seat = cpu === undefined ? 0 : ((1 - cpu) as Seat);
  const mem = newBotMemory(opts.cpuLevel ?? 'normal');
  let botTimer = 0;
  let disposed = false;
  // 극상: 자기 차례 메인 페이즈 행동은 따로 돌린 일꾼(Web Worker)이 수를 읽어 고른다
  let worker: Worker | null = null;
  let searchId = 0;
  const askSearch = (seat: Seat, kind: 'idle' | 'chain'): Promise<SearchReply> =>
    new Promise((resolve) => {
      worker ??= new Worker(new URL('./searchWorker.ts', import.meta.url), { type: 'module' });
      const id = ++searchId;
      const done = (r: SearchReply) => {
        worker?.removeEventListener('message', onMsg);
        window.clearTimeout(timer);
        resolve(r);
      };
      const onMsg = (e: MessageEvent<SearchReply>) => {
        if (e.data.id === id) done(e.data);
      };
      const timer = window.setTimeout(() => done({ id, error: 'timeout' }), 15000);
      worker.addEventListener('message', onMsg);
      const req: SearchRequest = {
        id,
        kind,
        assumeHandTraps: false,
        deep: mem.level === 'transcend',
        decks: opts.decks,
        firstSeat: opts.firstSeat,
        seed: session.seed.map(String),
        setup,
        responses: session.responses.slice(),
        seat,
        mem: { ...mem, used: [...mem.used] },
      };
      worker.postMessage(req);
    });

  const listeners = new Set<() => void>();
  let seat: Seat = cpu !== undefined ? human : session.currentPrompt?.player ?? opts.firstSeat;
  let cover: ControllerState['cover'] = opts.hide && cpu === undefined ? { nextSeat: seat } : null;
  let error: string | null = null;
  let state: ControllerState;

  let saved = false;
  const rebuild = () => {
    const st = session.stateFor(seat);
    // 화면이 아직 붙기 전이면 (처음 드로우 등) 지난 사건을 버리지 않고 이어 붙인다
    if (listeners.size === 0 && state?.st && state.seat === seat) st.events = [...state.st.events, ...st.events];
    state = { mode: 'local', seat, names: opts.names, st, cover, error };
    // 끝나면 리플레이로 저장 (한 번만)
    if (session.ended && !saved) {
      saved = true;
      const r = session.duelResult;
      if (opts.achievementTheme && cpu !== undefined && r?.winner === human) void import('../achievements').then((m) => m.recordTranscendWin(opts.achievementTheme!));
      saveReplay({
        id: `r${Date.now()}`,
        created: Date.now(),
        mode: cpu !== undefined ? 'cpu' : 'local',
        names: opts.names,
        decks: opts.decks,
        firstSeat: opts.firstSeat,
        seed: session.seed.map(String),
        setup: debugSetup(),
        entries: session.responses.slice(),
        viewSeat: human,
        winner: r?.winner ?? null,
        resultText: r?.text ?? '',
        turns: session.buildView(0).turn,
        cpuLevel: cpu !== undefined ? opts.cpuLevel ?? 'normal' : undefined,
      });
    }
    listeners.forEach((f) => f());
  };
  rebuild();
  if (cpu !== undefined && session.currentPrompt?.player === cpu) window.setTimeout(() => scheduleBot(), 0);

  const afterChange = () => {
    const next = session.currentPrompt?.player;
    if (cpu !== undefined) {
      rebuild();
      if (next === cpu && !session.ended) scheduleBot();
      return;
    }
    if (next !== undefined && next !== seat) {
      if (opts.hide) cover = { nextSeat: next };
      else seat = next;
    }
    rebuild();
  };

  /** CPU 차례: 사람이 따라볼 수 있게 조금 뜸을 들인 뒤 대답한다 */
  function scheduleBot() {
    window.clearTimeout(botTimer);
    const p = session.currentPrompt;
    if (!p || cpu === undefined) return;
    const delay = p.kind === 'idle' || p.kind === 'battle' ? 700 : p.kind === 'chain' ? 350 : 450;
    botTimer = window.setTimeout(() => {
      if (disposed) return;
      const q = session.currentPrompt;
      if (!q || q.player !== cpu || session.ended) return;
      const view = session.buildView(cpu);
      const deep = mem.level === 'master' || mem.level === 'transcend';
      const searchKind =
        deep && !q.retry && q.kind === 'idle' && view.turnPlayer === cpu
          ? 'idle'
          : null;
      if (searchKind) {
        void askSearch(cpu, searchKind).then((r) => {
          if (disposed || session.currentPrompt?.id !== q.id) return;
          try {
            if (r.answer) {
              noteIdle(mem, q, view, r.answer);
              if (session.respond(cpu, r.answer, q.id)) session.respond(cpu, botAnswer({ prompt: session.currentPrompt!, view: session.buildView(cpu), cards: CARDS_BY_ID, mem }), session.currentPrompt!.id);
            } else session.respond(cpu, botAnswer({ prompt: q, view, cards: CARDS_BY_ID, mem }), q.id);
          } catch (e) {
            console.error('[cpu]', e);
            session.surrender(cpu);
          }
          afterChange();
        });
        return;
      }
      try {
        const ans = botAnswer({ prompt: q, view, cards: CARDS_BY_ID, mem });
        session.respond(cpu, ans, q.id);
      } catch (e) {
        console.error('[cpu]', e);
        session.surrender(cpu);
      }
      afterChange();
    }, delay);
  }

  return {
    get: () => state,
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    respond(answer: Answer, promptId: number) {
      error = session.respond(seat, answer, promptId);
      afterChange();
    },
    surrender() {
      session.surrender(seat);
      window.clearTimeout(botTimer);
      rebuild();
    },
    setChainMode(mode: ChainMode) {
      // 사람이 두는 자리에만 적용 (CPU 자리는 그대로)
      for (const s of [0, 1] as Seat[]) if (s !== cpu) session.setChainMode(s, mode);
    },
    uncover() {
      if (cover) seat = cover.nextSeat;
      cover = null;
      rebuild();
    },
    dispose() {
      disposed = true;
      window.clearTimeout(botTimer);
      worker?.terminate();
      session.destroy();
      listeners.clear();
    },
  };
}

function debugSetup() {
  try {
    const raw = localStorage.getItem('core-duel.debugSetup');
    return raw ? JSON.parse(raw) : undefined;
  } catch {
    return undefined;
  }
}
