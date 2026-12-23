import { useCallback, useEffect, useRef, useState } from "react";
import { setBgm, setVolumes, sfx } from "./audio";
import { useAppState } from "./store";
import { Lobby } from "./components/Lobby";
import { DeckEditor } from "./components/DeckEditor";
import { DeckList } from "./components/DeckList";
import { takeDeckFromUrl } from "./components/DeckShare";
import { Help } from "./components/Help";
import { CardGuide } from "./guide/CardGuide";
import { BanList } from "./components/BanList";
import { Records } from "./components/Records";
import { TutorialScreen, markDone } from "./tutorial/TutorialScreen";
import { LESSONS } from "@core-duel/shared";
import { ReplayBar } from "./replay/ReplayBar";
import type { ReplayApi } from "./replay/player";
import type { ReplayRecord } from "./replay/store";
import type { LocalStart } from "./components/LocalSetup";
import type { DuelController } from "./duel/controller";
import { DuelScreen } from "./duel/DuelScreen";
import { OnlineProvider, useOnline } from "./online/OnlineContext";
import { useDeckSync } from "./online/deckSync";
import { useProfileSync } from "./online/profileSync";
import { PreDuelOverlay } from "./online/OnlinePanel";

// 공유 링크로 들어왔으면 시작할 때 한 번만 읽는다
const SHARED_DECK = takeDeckFromUrl();

type Screen = "lobby" | "decks" | "editor" | "help" | "ban" | "records" | "duel" | "tutorial" | "guide";

export function App() {
  return (
    <OnlineProvider>
      <Shell />
    </OnlineProvider>
  );
}

function Shell() {
  const { state, ...actions } = useAppState();
  const online = useOnline();
  // 로그인하면 덱을 계정에 저장·불러오기
  const deckSync = useDeckSync({ decks: state.decks, replaceDecks: actions.replaceDecks, serverUrl: online.serverUrl, token: online.token, userId: online.user?.id ?? null });
  useProfileSync({ deckFields: state.deckFields, replaceDeckFields: actions.replaceDeckFields, serverUrl: online.serverUrl, token: online.token, userId: online.user?.id ?? null });
  // 공유 링크(#deck=…)로 들어오면 덱 화면에서 불러오기 창을 연다
  const [sharedDeck, setSharedDeck] = useState<string | null>(SHARED_DECK);
  // 대전에서 내 쪽 필드 꾸미기
  const [duelField, setDuelField] = useState<"normal" | "bs">("normal");
  // 업적 알림
  useEffect(() => {
    const on = (e: Event) => {
      const d = (e as CustomEvent<{ theme: string; unlocked: boolean }>).detail;
      void import("./achievements").then((m) => {
        const a = m.loadAchievements();
        const n = m.TRANSCEND_THEMES.filter((t) => a.transcendWins[t]).length;
        toast(d.unlocked ? "업적 달성! 「BS 필드」를 얻었어요. 덱 편집에서 고를 수 있어요." : `초월 ${d.theme} 덱 승리! 업적까지 ${n}/3`);
      });
    };
    window.addEventListener("core-duel:achievement", on);
    return () => window.removeEventListener("core-duel:achievement", on);
  });
  const [screen, setScreen] = useState<Screen>(() => (sharedDeck ? "decks" : "lobby"));
  const [editId, setEditId] = useState<string | null>(null);
  const editDeck = (id: string | null) => {
    setEditId(id);
    setScreen("editor");
  };
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [duel, setDuel] = useState<DuelController | null>(null);
  const [busy, setBusy] = useState(false);
  const timer = useRef<number>();

  const toast = useCallback((msg: string) => {
    setToastMsg(msg);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToastMsg(null), 2600);
  }, []);

  const startLocal = async (s: LocalStart) => {
    setBusy(true);
    try {
      const { createLocalDuel } = await import("./duel/local");
      const firstSeat =
        s.first === "random" ? (Math.random() < 0.5 ? 0 : 1) : s.first;
      const ctl = await createLocalDuel({
        decks: [
          { main: s.decks[0].main, extra: s.decks[0].extra },
          { main: s.decks[1].main, extra: s.decks[1].extra },
        ],
        names: s.names,
        firstSeat,
        chainMode: state.settings.chainMode,
        hide: s.hide,
        cpu: s.cpu,
        cpuLevel: s.cpuLevel,
        // 업적: 선공 「무작위」 + 초월 + Claude 덱
        achievementTheme: s.cpu !== undefined && s.cpuLevel === 'transcend' && s.first === 'random' ? s.cpuTheme : undefined,
      });
      setDuelField(s.myField ?? 'normal');
      setDuel(ctl);
      setScreen("duel");
    } catch (e) {
      console.error(e);
      toast("듀얼 엔진을 불러오지 못했습니다. 새로고침 후 다시 시도하세요.");
    } finally {
      setBusy(false);
    }
  };

  // 튜토리얼: 고른 레슨과, 듀얼에서 돌아올 때 보여 줄 레슨
  const [tutSel, setTutSel] = useState<string | null>(null);
  const [inTutorial, setInTutorial] = useState(false);
  const startTutorial = async (id: string) => {
    const idx = LESSONS.findIndex((l) => l.id === id);
    const lesson = LESSONS[idx];
    if (!lesson) return;
    setBusy(true);
    try {
      const [{ createTutorialDuel }, compiled] = await Promise.all([import("./tutorial/controller"), import("./tutorial/compiled.json")]);
      const data = (compiled.default as unknown as Record<string, import("./tutorial/controller").CompiledLesson>)[id];
      const next = LESSONS[idx + 1];
      let ctl: DuelController | null = null;
      ctl = await createTutorialDuel(lesson, data, {
        hasNext: !!next,
        onDone: () => markDone(id),
        onNav: (to) => {
          ctl?.dispose();
          setDuel(null);
          if (to === "retry") return void startTutorial(id);
          setTutSel(to === "next" && next ? next.id : id);
          setInTutorial(false);
          setScreen("tutorial");
        },
      });
      setDuel(ctl);
      setInTutorial(true);
      setScreen("duel");
    } catch (e) {
      console.error(e);
      toast("튜토리얼을 열지 못했습니다. 새로고침 후 다시 시도하세요.");
    } finally {
      setBusy(false);
    }
  };

  const startOnline = (ctl: DuelController) => {
    setDuelField(state.selectedDeckId ? state.deckFields?.[state.selectedDeckId] ?? 'normal' : 'normal');
    setDuel(ctl);
    setScreen("duel");
  };

  const [replayCtl, setReplayCtl] = useState<(DuelController & { replay: ReplayApi }) | null>(null);
  const exitDuel = () => {
    duel?.dispose();
    setDuel(null);
    setScreen(replayCtl ? "records" : inTutorial ? "tutorial" : "lobby");
    setInTutorial(false);
    setReplayCtl(null);
  };
  const watchReplay = async (r: ReplayRecord) => {
    setBusy(true);
    try {
      const { createReplayDuel } = await import("./replay/player");
      const ctl = await createReplayDuel(r);
      setReplayCtl(ctl);
      setDuel(ctl);
      setScreen("duel");
      ctl.replay.play();
    } catch (e) {
      console.error(e);
      toast("리플레이를 열지 못했습니다.");
    } finally {
      setBusy(false);
    }
  };

  // 소리: 볼륨, 화면별 배경음, 버튼 클릭음
  const sv = state.settings.sfxVolume ?? 0.7;
  const bv = state.settings.bgmVolume ?? 0.35;
  useEffect(() => setVolumes(sv, bv), [sv, bv]);
  useEffect(() => setBgm(screen === "duel" ? "duel" : "menu"), [screen]);
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const b = (e.target as HTMLElement | null)?.closest("button");
      if (b && !b.disabled) {
        if (b.closest(".pc, .hand-slot, .zone, .pick")) sfx.pick();
        else sfx.click();
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  // 온라인 듀얼이 서버에서 시작되면 자동으로 듀얼 화면으로
  if (online.duel && duel !== online.duel) {
    window.setTimeout(() => startOnline(online.duel!), 0);
  }

  return (
    <div className="app">
      {screen === "lobby" && (
        <Lobby
          state={state}
          actions={actions}
          goEdit={() => editDeck(state.selectedDeckId)}
          goDecks={() => setScreen("decks")}
          goHelp={() => setScreen("help")}
          goGuide={() => setScreen("guide")}
          goBan={() => setScreen("ban")}
          goRecords={() => setScreen("records")}
          goTutorial={() => setScreen("tutorial")}
          toast={toast}
          onLocal={startLocal}
          localBusy={busy}
        />
      )}
      {screen === "help" && <Help onBack={() => setScreen("lobby")} onGuide={() => setScreen("guide")} onTutorial={() => setScreen("tutorial")} />}
      {screen === "guide" && <CardGuide onBack={() => setScreen("lobby")} onLesson={(id) => !busy && startTutorial(id)} />}
      {screen === "tutorial" && <TutorialScreen key={tutSel ?? "none"} initial={tutSel} onBack={() => setScreen("lobby")} onStart={(id) => !busy && startTutorial(id)} />}
      {screen === "ban" && <BanList onBack={() => setScreen("lobby")} />}
      {screen === "records" && <Records onBack={() => setScreen("lobby")} onWatch={watchReplay} />}
      {screen === "duel" && replayCtl && <ReplayBar ctl={replayCtl} onClose={exitDuel} />}
      {screen === "decks" && (
        <DeckList importCode={sharedDeck} onImportShown={() => setSharedDeck(null)} state={state} actions={actions} toast={toast} onBack={() => setScreen("lobby")} onEdit={editDeck} sync={{ status: deckSync.status, user: online.user?.name ?? null, retry: deckSync.retry }} />
      )}
      {screen === "editor" && (
        <DeckEditor key={editId ?? "none"} state={state} actions={actions} toast={toast} deckId={editId} onBack={() => setScreen("decks")} />
      )}
      {screen === "duel" && duel && (
        <DuelScreen
          ctl={duel}
          onExit={exitDuel}
          anim={state.settings.animation}
          autoPlace={!!state.settings.autoPlace}
          chainMode={state.settings.chainMode}
          onChainMode={(m) => actions.updateSettings({ chainMode: m })}
          myField={replayCtl || tutSel ? 'normal' : duelField}
        />
      )}
      {screen !== "duel" && <PreDuelOverlay />}
      <div
        className={toastMsg ? "toast show" : "toast"}
        role="status"
        aria-live="polite"
      >
        {toastMsg}
      </div>
    </div>
  );
}
