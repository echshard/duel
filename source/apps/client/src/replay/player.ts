// 리플레이 재생: 기록한 시드·덱·응답으로 엔진을 다시 돌린다. 화면은 듀얼 화면을 그대로 쓴다.
import { DuelSession, type Seat } from '@core-duel/engine';
import { CARDS } from '../data';
import type { ControllerState, DuelController } from '../duel/controller';
import { getEngineCore, scriptReader } from '../duel/local';
import type { ReplayRecord } from './store';

export interface ReplayApi {
  playing: boolean;
  speed: number;
  viewSeat: Seat;
  at: number;
  total: number;
  ended: boolean;
  play(): void;
  pause(): void;
  step(): void;
  restart(): void;
  setSpeed(x: number): void;
  setViewSeat(s: Seat): void;
}

export async function createReplayDuel(rec: ReplayRecord): Promise<DuelController & { replay: ReplayApi }> {
  const core = await getEngineCore();
  let session: DuelSession;
  const listeners = new Set<() => void>();
  let state: ControllerState;
  let timer = 0;
  let disposed = false;

  const api: ReplayApi = {
    playing: false,
    speed: 1,
    viewSeat: rec.viewSeat,
    at: 0,
    total: rec.entries.filter((e) => e.answer !== 'auto').length,
    ended: false,
    play() {
      api.playing = true;
      tick();
      emit();
    },
    pause() {
      api.playing = false;
      window.clearTimeout(timer);
      emit();
    },
    step() {
      api.pause();
      advance();
    },
    restart() {
      api.pause();
      boot();
    },
    setSpeed(x) {
      api.speed = x;
      emit();
    },
    setViewSeat(s) {
      api.viewSeat = s;
      // 다른 자리의 쌓인 연출은 버린다
      session.stateFor(s);
      rebuild();
    },
  };

  function boot() {
    session?.destroy();
    session = new DuelSession({
      core,
      cards: CARDS,
      readScript: scriptReader,
      decks: rec.decks,
      firstSeat: rec.firstSeat,
      names: rec.names,
      seed: rec.seed.map((x) => BigInt(x)) as [bigint, bigint, bigint, bigint],
      setup: rec.setup,
      replay: rec.entries,
    });
    session.setChainMode(0, 'always');
    session.setChainMode(1, 'always');
    session.start();
    api.at = 0;
    api.ended = false;
    session.stateFor((1 - api.viewSeat) as Seat);
    rebuild();
  }

  function advance(): boolean {
    const ok = session.replayStep();
    if (ok) api.at++;
    if (!ok || session.ended) {
      api.ended = true;
      api.playing = false;
    }
    session.stateFor((1 - api.viewSeat) as Seat);
    rebuild();
    return ok;
  }

  function tick() {
    window.clearTimeout(timer);
    if (!api.playing || disposed) return;
    const p = session.currentPrompt;
    // 연출이 있는 선택(행동, 체인)은 조금 더 보여 준다
    const base = p && (p.kind === 'idle' || p.kind === 'battle' || p.kind === 'chain') ? 900 : 380;
    timer = window.setTimeout(() => {
      if (disposed || !api.playing) return;
      if (advance()) tick();
    }, base / api.speed);
  }

  function rebuild() {
    const st = session.stateFor(api.viewSeat);
    state = { mode: 'replay', seat: api.viewSeat, names: rec.names, st: { ...st, prompt: null, waitingFor: null }, cover: null, error: null };
    emit();
  }
  function emit() {
    listeners.forEach((f) => f());
  }

  boot();

  return {
    replay: api,
    get: () => state,
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    respond() {
      /* 리플레이에서는 고를 수 없다 */
    },
    surrender() {
      api.pause();
    },
    uncover() {},
    dispose() {
      disposed = true;
      window.clearTimeout(timer);
      session.destroy();
      listeners.clear();
    },
  };
}
