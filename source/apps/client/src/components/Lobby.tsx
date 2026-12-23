import { useEffect, useMemo, useState } from 'react';
import { type Card, validateDeck } from '@core-duel/shared';
import { BANLIST, CARDS_BY_ID } from '../data';
import type { AppActions, AppState, ChainMode } from '../store';
import { CpuSetup, LocalSetup, type LocalStart } from './LocalSetup';
import { CardFrame } from './CardFrame';
import { OnlinePanel } from '../online/OnlinePanel';
import { useOnline } from '../online/OnlineContext';
import { usePresence } from '../online/presence';
import './lobby.css';

interface Props {
  state: AppState;
  actions: AppActions;
  goEdit: () => void;
  goDecks: () => void;
  goHelp: () => void;
  goGuide: () => void;
  goBan: () => void;
  goRecords: () => void;
  goTutorial: () => void;
  toast: (msg: string) => void;
  onLocal: (s: LocalStart) => void;
  localBusy: boolean;
}

const CHAIN_LABEL: Record<ChainMode, string> = {
  'when-possible': '자동 — 체인할 수 있는 카드가 있을 때만 확인',
  always: '켜기 — 항상 확인',
  auto: '끄기 — 묻지 않고 넘김',
};

type Sheet = 'online' | 'local' | 'cpu' | 'settings' | 'deck' | null;

/** 덱의 대표 카드: 그림이 있는 카드 중 엑스트라 덱 → 메인 덱 순, 없으면 메인 덱 첫 카드 */
function keyCardOf(ids: number[]): Card | null {
  const cards = ids.map((id) => CARDS_BY_ID.get(id)).filter((c): c is Card => !!c);
  return cards.find((c) => c.imagePath) ?? cards[0] ?? null;
}

export function Lobby({ state, actions, goEdit, goDecks, goHelp, goGuide, goBan, goRecords, goTutorial, onLocal, localBusy }: Props) {
  const online = useOnline();
  const presence = usePresence(online.serverUrl);
  const [sheet, setSheet] = useState<Sheet>(null);
  const deck = state.decks.find((d) => d.id === state.selectedDeckId) ?? null;
  const v = deck ? validateDeck(deck, CARDS_BY_ID, BANLIST) : null;
  const canPlay = !!v?.ok;
  const key = deck ? keyCardOf([...deck.extra, ...deck.main]) : null;
  const waiting = online.queueSince !== null || online.roomCode !== null;
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    if (online.queueSince === null) return;
    const t = window.setInterval(() => setNow(Date.now()), 500);
    return () => window.clearInterval(t);
  }, [online.queueSince]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setSheet(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  // 매칭이 잡히거나 방이 만들어지면 창을 닫고 홈에서 상태를 보여 준다
  useEffect(() => {
    if (waiting || online.pre) setSheet(null);
  }, [waiting, online.pre]);

  // 기초 튜토리얼을 하나도 안 했으면 홈에서 안내한다
  const showTutorialHint = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem('core-duel.tutorial.done') ?? '[]').length === 0;
    } catch {
      return true;
    }
  }, []);

  return (
    <div className="home">
      <header className="home-top">
        <div className="home-mark" aria-label="코어 듀얼">
          <span className="hm-core">CORE</span>
          <span className="hm-duel">듀얼</span>
        </div>
        {presence !== null && (
          <span className="presence" title="지금 코어 듀얼을 열어 둔 사람 수">
            <i aria-hidden="true" />
            접속 중 <b>{presence}</b>명
          </span>
        )}
        <button type="button" className="me-chip" onClick={() => setSheet('online')}>
          <span className="me-avatar" aria-hidden="true">
            {(online.user?.name ?? '게').slice(0, 1)}
          </span>
          <span className="me-text">
            <b>{online.user?.name ?? '게스트'}</b>
            <small>{online.user ? `레이팅 ${online.user.rating} · ${online.user.wins}승 ${online.user.losses}패` : '온라인 대전은 로그인 필요'}</small>
          </span>
        </button>
      </header>

      <main className="home-main">
        <section className="duel-hub" aria-label="대전">
          <button
            type="button"
            className={`tile tile-hero${waiting ? ' busy' : ''}`}
            onClick={() => setSheet('online')}
          >
            <span className="tile-art" aria-hidden="true" />
            {key && (
              <span className="hero-card" aria-hidden="true">
                <CardFrame card={key} />
              </span>
            )}
            <span className="tile-body">
              <span className="tile-title">랭크 매치</span>
              <span className="tile-sub">비슷한 실력의 상대와 온라인 대전</span>
            </span>
            {online.queueSince !== null && (
              <span className="tile-status">
                상대를 찾는 중 <b>{Math.floor((now - online.queueSince) / 1000)}초</b>
              </span>
            )}
            {online.roomCode && (
              <span className="tile-status">
                프라이빗 룸 대기 중 · 코드 <b>{online.roomCode}</b>
              </span>
            )}
          </button>
          <div className="tile-pair">
            <button type="button" className="tile tile-room" onClick={() => setSheet('online')}>
              <span className="tile-art" aria-hidden="true" />
              <span className="tile-body">
                <span className="tile-title">프라이빗 룸</span>
                <span className="tile-sub">6자리 코드로 친구와 대전</span>
              </span>
            </button>
            <button type="button" className="tile tile-cpu" onClick={() => setSheet('cpu')}>
              <span className="tile-art" aria-hidden="true" />
              <span className="tile-body">
                <span className="tile-title">CPU 대전</span>
                <span className="tile-sub">테마와 난이도를 골라 컴퓨터와 대전</span>
              </span>
            </button>
            <button type="button" className="tile tile-local" onClick={() => setSheet('local')}>
              <span className="tile-art" aria-hidden="true" />
              <span className="tile-body">
                <span className="tile-title">한 화면 2인 대전</span>
                <span className="tile-sub">서버 없이 한 컴퓨터에서 번갈아</span>
              </span>
            </button>
          </div>
          {showTutorialHint && (
            <button type="button" className="tut-hint" onClick={goTutorial}>
              <b>처음이세요?</b>
              <span>소환부터 덱 전개까지, 직접 따라 하며 배우는 튜토리얼</span>
              <i aria-hidden="true">→</i>
            </button>
          )}
        </section>

        <aside className="deck-card" aria-label="대전에 쓸 덱">
          <div className="dc-head">
            <span className="dc-label">대전에 쓸 덱</span>
            {state.decks.length > 1 && (
              <button type="button" className="dc-link" onClick={() => setSheet('deck')}>
                덱 바꾸기
              </button>
            )}
          </div>
          {deck ? (
            <>
              <div className="dc-key">{key && <CardFrame card={key} />}</div>
              <h2 className="dc-name">{deck.name}</h2>
              {v && (
                <p className="dc-counts">
                  메인 <b>{v.counts.main}</b> · 엑스트라 <b>{v.counts.extra}</b>
                </p>
              )}
              {v && !v.ok && (
                <p className="dc-bad">
                  대전할 수 없는 덱입니다: {v.issues[0].message}
                  {v.issues.length > 1 ? ` 외 ${v.issues.length - 1}건` : ''}
                </p>
              )}
            </>
          ) : (
            <p className="dc-empty">아직 덱이 없습니다. 덱 화면에서 첫 덱을 만드세요.</p>
          )}
          <button type="button" className="dc-edit" onClick={deck ? goEdit : goDecks}>
            {deck ? '덱 편집' : '덱 만들기'}
          </button>
        </aside>
      </main>

      <nav className="home-nav" aria-label="메뉴">
        <button type="button" className="hn on" aria-current="page">
          홈
        </button>
        <button type="button" className="hn" onClick={goTutorial}>
          튜토리얼
        </button>
        <button type="button" className="hn" onClick={goDecks}>
          덱
        </button>
        <button type="button" className="hn" onClick={goGuide}>
          카드 가이드
        </button>
        <button type="button" className="hn" onClick={goRecords}>
          기록
        </button>
        <button type="button" className="hn" onClick={goBan}>
          금제
        </button>
        <button type="button" className="hn" onClick={goHelp}>
          도움말
        </button>
        <button type="button" className="hn" onClick={() => setSheet('settings')}>
          설정
        </button>
      </nav>

      {sheet && (
        <div className="sheet-wrap" onClick={() => setSheet(null)}>
          <div className={`sheet sheet-${sheet}`} role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="sheet-x" onClick={() => setSheet(null)}>
              닫기
            </button>
            {sheet === 'online' && <OnlinePanel deck={deck} decks={state.decks} canPlay={canPlay} field={deck ? state.deckFields?.[deck.id] : undefined} />}
            {sheet === 'local' && <LocalSetup state={state} onStart={onLocal} busy={localBusy} />}
            {sheet === 'cpu' && <CpuSetup state={state} onStart={onLocal} busy={localBusy} myName={online.user?.name ?? '나'} />}
            {sheet === 'deck' && (
              <section className="deck-pick">
                <h2>덱 고르기</h2>
                <div className="deck-pick-list">
                  {state.decks.map((d) => {
                    const k = keyCardOf([...d.extra, ...d.main]);
                    const ok = validateDeck(d, CARDS_BY_ID, BANLIST).ok;
                    return (
                      <button
                        key={d.id}
                        type="button"
                        className={`dp-item${d.id === state.selectedDeckId ? ' on' : ''}`}
                        onClick={() => {
                          actions.selectDeck(d.id);
                          setSheet(null);
                        }}
                      >
                        <span className="dp-key">{k && <CardFrame card={k} />}</span>
                        <b>{d.name}</b>
                        <small>{ok ? `메인 ${d.main.length} · 엑스트라 ${d.extra.length}` : '규칙에 맞지 않음'}</small>
                      </button>
                    );
                  })}
                </div>
              </section>
            )}
            {sheet === 'settings' && (
              <section className="settings">
                <h2>설정</h2>
                <fieldset>
                  <legend>상대가 발동했을 때 체인 확인</legend>
                  {(Object.keys(CHAIN_LABEL) as ChainMode[]).map((m) => (
                    <label key={m} className="radio">
                      <input
                        type="radio"
                        name="chain"
                        checked={state.settings.chainMode === m}
                        onChange={() => {
                          actions.updateSettings({ chainMode: m });
                          online.setChainMode(m);
                        }}
                      />
                      {CHAIN_LABEL[m]}
                    </label>
                  ))}
                </fieldset>
                <fieldset>
                  <legend>연출</legend>
                  {(['normal', 'fast', 'off'] as const).map((a) => (
                    <label key={a} className="radio">
                      <input type="radio" name="anim" checked={state.settings.animation === a} onChange={() => actions.updateSettings({ animation: a })} />
                      {a === 'normal' ? '보통' : a === 'fast' ? '빠르게' : '끄기'}
                    </label>
                  ))}
                </fieldset>
                <fieldset>
                  <legend>소리</legend>
                  <label className="vol">
                    <span>효과음</span>
                    <input type="range" min={0} max={1} step={0.05} value={state.settings.sfxVolume ?? 0.7} onChange={(e) => actions.updateSettings({ sfxVolume: Number(e.target.value) })} />
                    <b>{Math.round((state.settings.sfxVolume ?? 0.7) * 100)}</b>
                  </label>
                  <label className="vol">
                    <span>배경음</span>
                    <input type="range" min={0} max={1} step={0.05} value={state.settings.bgmVolume ?? 0.35} onChange={(e) => actions.updateSettings({ bgmVolume: Number(e.target.value) })} />
                    <b>{Math.round((state.settings.bgmVolume ?? 0.35) * 100)}</b>
                  </label>
                </fieldset>
                <fieldset>
                  <legend>카드를 놓을 자리</legend>
                  <label className="radio">
                    <input type="radio" name="place" checked={!state.settings.autoPlace} onChange={() => actions.updateSettings({ autoPlace: false })} />
                    직접 고르기
                  </label>
                  <label className="radio">
                    <input type="radio" name="place" checked={!!state.settings.autoPlace} onChange={() => actions.updateSettings({ autoPlace: true })} />
                    자동 (가운데부터)
                  </label>
                </fieldset>
              </section>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
