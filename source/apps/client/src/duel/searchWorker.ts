// 극상 CPU의 수 읽기를 화면과 따로 돌린다 (복제한 게임을 여러 번 끝까지 두어 보느라 무겁다)
import { cloneSession, loadCore, loadLearnedEval, searchChain, searchIdle, type LearnedEval, type OcgCoreSync, type SearchContext } from '@core-duel/engine';
import wasmUrl from 'ocgcore-wasm/lib/ocgcore.sync.wasm?url';
import { CARDS, CARDS_BY_ID } from '../data';
import type { SearchRequest, SearchReply } from './searchTypes';

const lib = import.meta.glob('../../../../packages/engine/lua/lib/*.lua', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const cardLua = import.meta.glob('../../../../packages/cards/lua/*.lua', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const scripts = new Map<string, string>();
for (const [path, src] of Object.entries({ ...lib, ...cardLua })) scripts.set(path.split('/').pop()!, src);

let core: Promise<OcgCoreSync> | null = null;
// 초월이 쓰는 학습한 승률 예측 (CPU끼리 둔 2만 판으로 학습). 처음 쓸 때 한 번만 읽는다
let learned: Promise<LearnedEval | undefined> | null = null;
const getLearned = () => (learned ??= import('./evalModel.json').then((m) => loadLearnedEval(CARDS, m.default as never)));
const getCore = () =>
  (core ??= fetch(wasmUrl)
    .then((r) => r.arrayBuffer())
    .then((wasmBinary) => loadCore({ wasmBinary })));

self.onmessage = async (ev: MessageEvent<SearchRequest>) => {
  const q = ev.data;
  let reply: SearchReply;
  try {
    const ctx: SearchContext = {
      core: await getCore(),
      cards: CARDS,
      byId: CARDS_BY_ID,
      readScript: (name) => scripts.get(name.split('/').pop()!) ?? null,
      decks: q.decks,
      firstSeat: q.firstSeat,
      seed: q.seed.map((x) => BigInt(x)) as SearchContext['seed'],
      setup: q.setup,
      learned: q.deep ? await getLearned() : undefined,
    };
    const sim = cloneSession(ctx, q.responses);
    try {
      const mem = { ...q.mem, used: new Map(q.mem.used) };
      const deadline = performance.now() + (q.deep ? 8000 : 6000);
      const answer = q.kind === 'chain' ? searchChain(ctx, sim, q.seat, mem, { deadline }) : searchIdle(ctx, sim, q.seat, mem, q.deep ? { maxCandidates: 12, deadline, prior: 0.1, refineTop: 3 } : { maxCandidates: 12, deadline, assumeHandTraps: q.assumeHandTraps });
      reply = { id: q.id, answer };
    } finally {
      sim.destroy();
    }
  } catch (e) {
    reply = { id: q.id, error: String(e) };
  }
  (self as unknown as Worker).postMessage(reply);
};
