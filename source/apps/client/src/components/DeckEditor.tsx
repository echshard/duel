import { useEffect, useMemo, useState } from 'react';
import {
  type Card,
  type Deck,
  type DeckZone,
  type SortMode,
  DECK_RULES,
  DeckCodeError,
  canAdd,
  copyLimit,
  countCopies,
  decodeDeckCode,
  encodeDeckCode,
  sortIds,
  validateDeck,
  zoneFor,
} from '@core-duel/shared';
import { BANLIST, CARDS_BY_ID, KNOWN_IDS } from '../data';
import type { AppActions, AppState } from '../store';
import { CardDetail } from './CardDetail';
import { CardPool } from './CardPool';
import { MiniCard } from './CardFrame';
import { Modal } from './Modal';
import { DeckImportModal, DeckShareModal } from './DeckShare';
import { DRAG_TYPE, type DragPayload } from './dnd';
import './decks.css';

interface Props {
  state: AppState;
  actions: AppActions;
  toast: (msg: string) => void;
  deckId: string | null;
  onBack: () => void;
}

import { hasBsField } from '../achievements';

type Dialog = null | 'export' | 'import' | 'delete' | 'rename';

export function DeckEditor({ state, actions, toast, deckId, onBack }: Props) {
  const [activeId, setActiveId] = useState<string | null>(deckId ?? state.selectedDeckId ?? state.decks[0]?.id ?? null);
  const deck: Deck | undefined = state.decks.find((d) => d.id === activeId) ?? state.decks[0];
  const [selected, setSelected] = useState<Card | null>(null);
  const [dialog, setDialog] = useState<Dialog>(null);
  const [importText, setImportText] = useState('');
  const [importError, setImportError] = useState('');
  const [nameDraft, setNameDraft] = useState('');
  const [dropZone, setDropZone] = useState<DeckZone | null>(null);
  // 휴대폰: 한 번에 한 화면 (덱 / 카드 추가)
  const [mTab, setMTab] = useState<'deck' | 'pool'>('deck');

  const sortMode: SortMode = state.settings.deckSort ?? 'kind';
  const sorted = (ids: number[]) => sortIds(ids, CARDS_BY_ID, sortMode);
  // 덱을 열 때 정렬이 흐트러져 있으면 맞춘다 (예전에 넣은 카드가 끝에 붙어 있던 덱)
  useEffect(() => {
    if (!deck) return;
    const main = sorted(deck.main);
    const extra = sorted(deck.extra);
    if (main.join() !== deck.main.join() || extra.join() !== deck.extra.join()) actions.updateDeck(deck.id, { main, extra });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deck?.id, sortMode]);

  const [bsUnlocked] = useState(hasBsField);
  const validation = useMemo(() => (deck ? validateDeck(deck, CARDS_BY_ID, BANLIST) : null), [deck]);
  const flagged = useMemo(() => new Set(validation?.issues.map((i) => i.cardId).filter((x): x is number => x != null)), [validation]);

  if (!deck || !validation) {
    return (
      <div className="editor-empty">
        <p>저장된 덱이 없습니다.</p>
        <button type="button" className="btn primary" onClick={() => setActiveId(actions.createDeck('새 덱'))}>
          새 덱 만들기
        </button>
      </div>
    );
  }

  const add = (card: Card, zone: DeckZone = zoneFor(card)) => {
    const reason = canAdd(deck, card, zone, BANLIST);
    if (reason) return toast(reason);
    actions.updateDeck(deck.id, zone === 'main' ? { main: sorted([...deck.main, card.id]) } : { extra: sorted([...deck.extra, card.id]) });
  };

  const removeAt = (zone: DeckZone, index: number) => {
    const arr = [...deck[zone]];
    arr.splice(index, 1);
    actions.updateDeck(deck.id, { [zone]: arr });
  };

  /** 그 카드 1장을 덱에서 뺀다 (뒤에 있는 것부터) */
  const removeOne = (card: Card) => {
    const z: DeckZone = zoneFor(card);
    const i = deck[z].lastIndexOf(card.id);
    if (i >= 0) removeAt(z, i);
  };

  const sortDeck = (mode: SortMode) => {
    actions.updateSettings({ deckSort: mode as AppState['settings']['deckSort'] });
    actions.updateDeck(deck.id, { main: sortIds(deck.main, CARDS_BY_ID, mode), extra: sortIds(deck.extra, CARDS_BY_ID, mode) });
  };

  const onZoneDrop = (zone: DeckZone, raw: string) => {
    const p = JSON.parse(raw) as DragPayload;
    const card = CARDS_BY_ID.get(p.id);
    if (!card) return;
    if (p.from === 'pool') return add(card, zone);
    if (p.from === zone) return; // 같은 영역 안 이동은 순서만 바뀌므로 무시
    toast(zone === 'main' ? '엑스트라 덱 카드는 메인 덱에 넣을 수 없습니다.' : '메인 덱 카드는 엑스트라 덱에 넣을 수 없습니다.');
  };

  const zone = (z: DeckZone) => {
    const ids = deck[z];
    const count = ids.length;
    const bad = z === 'main' ? count < DECK_RULES.mainMin || count > DECK_RULES.mainMax : count > DECK_RULES.extraMax;
    const range = z === 'main' ? `${DECK_RULES.mainMin}~${DECK_RULES.mainMax}` : `0~${DECK_RULES.extraMax}`;
    return (
      <section
        className={`zone zone-${z}${dropZone === z ? ' over' : ''}`}
        aria-label={z === 'main' ? '메인 덱' : '엑스트라 덱'}
        onDragOver={(e) => {
          if (e.dataTransfer.types.includes(DRAG_TYPE)) {
            e.preventDefault();
            setDropZone(z);
          }
        }}
        onDragLeave={() => setDropZone(null)}
        onDrop={(e) => {
          setDropZone(null);
          const raw = e.dataTransfer.getData(DRAG_TYPE);
          if (raw) onZoneDrop(z, raw);
        }}
      >
        <header className="zone-head">
          <h2>{z === 'main' ? '메인 덱' : '엑스트라 덱'}</h2>
          <span className={bad ? 'zone-count bad' : 'zone-count'}>
            {count}장 <small>({range})</small>
          </span>
        </header>
        {count === 0 ? (
          <p className="zone-empty">{z === 'main' ? '카드 풀에서 카드를 끌어다 놓거나 +를 눌러 채우세요.' : '융합, 싱크로, 엑시즈, 링크 몬스터가 여기에 들어갑니다.'}</p>
        ) : (
          <ol className="tray-grid">
            {ids.map((id, i) => {
              const card = CARDS_BY_ID.get(id);
              return (
                <li
                  key={`${id}-${i}`}
                  draggable
                  onDragStart={(e) => {
                    e.dataTransfer.setData(DRAG_TYPE, JSON.stringify({ id, from: z, index: i } satisfies DragPayload));
                    e.dataTransfer.effectAllowed = 'move';
                  }}
                >
                  <button
                    type="button"
                    className="tray-card"
                    title={`${card?.name ?? `알 수 없는 카드 ${id}`}\n클릭: 정보 보기 / 우클릭: 빼기`}
                    onClick={() => card && setSelected(card)}
                    onContextMenu={(e) => {
                      e.preventDefault();
                      removeAt(z, i);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Delete' || e.key === 'Backspace') removeAt(z, i);
                    }}
                  >
                    {card ? <MiniCard card={card} flagged={flagged.has(id)} /> : <div className="mini unknown">?</div>}
                  </button>
                </li>
              );
            })}
          </ol>
        )}
      </section>
    );
  };

  const isLobbyDeck = state.selectedDeckId === deck.id;

  return (
    <div className={`editor dk m-${mTab}`}>
      {selected && <div className="ed-scrim" onClick={() => setSelected(null)} aria-hidden="true" />}
      <div className={`ed-detail${selected ? ' open' : ''}`}>
      <button type="button" className="ed-detail-x" onClick={() => setSelected(null)} aria-label="카드 정보 닫기">
        ✕
      </button>
      <CardDetail
        card={selected}
        actions={
          selected && (
            <div className="cd-deck">
              <button type="button" className="cd-btn minus" disabled={countCopies(deck, selected.id) === 0} onClick={() => removeOne(selected)} aria-label={`${selected.name} 1장 빼기`}>
                − 빼기
              </button>
              <span className="cd-count">
                덱에 <b>{countCopies(deck, selected.id)}</b> / {copyLimit(selected.id, BANLIST)}장
              </span>
              <button type="button" className="cd-btn plus" disabled={countCopies(deck, selected.id) >= copyLimit(selected.id, BANLIST)} onClick={() => add(selected)} aria-label={`${selected.name} 1장 넣기`}>
                + 넣기
              </button>
            </div>
          )
        }
      />
      </div>

      <main className="deck-col">
        <div className="deck-bar ed-head">
          <button type="button" className="dl-back" onClick={onBack}>
            ← 덱 목록
          </button>
          <button
            type="button"
            className="ed-name"
            title="눌러서 이름 바꾸기"
            onClick={() => {
              setNameDraft(deck.name);
              setDialog('rename');
            }}
          >
            {deck.name}
            <span aria-hidden="true">✎</span>
          </button>
          <span className={validation.ok ? 'ed-state ok' : 'ed-state bad'}>{validation.ok ? '대전 가능' : `고칠 곳 ${validation.issues.length}개`}</span>
          <div className="seg field-seg" role="group" aria-label="내 필드">
            <span>필드</span>
            <button type="button" className={(state.deckFields?.[deck.id] ?? 'normal') === 'normal' ? 'on' : ''} aria-pressed={(state.deckFields?.[deck.id] ?? 'normal') === 'normal'} onClick={() => actions.setDeckField(deck.id, 'normal')}>
              일반 필드
            </button>
            <button
              type="button"
              className={state.deckFields?.[deck.id] === 'bs' ? 'on' : ''}
              aria-pressed={state.deckFields?.[deck.id] === 'bs'}
              disabled={!bsUnlocked}
              title={bsUnlocked ? '대전에서 내 쪽 필드를 바이오 코어 연구소로 꾸며요' : '업적: 선공 「무작위」로 초월 CPU의 BS·DH·확격보 덱을 각각 한 번씩 이기면 열려요'}
              onClick={() => actions.setDeckField(deck.id, 'bs')}
            >
              {bsUnlocked ? 'BS 필드' : 'BS 필드 🔒'}
            </button>
          </div>
          <div className="deck-actions">
            <div className="seg" role="group" aria-label="정렬">
              <span>정렬</span>
              <button type="button" className={sortMode === 'kind' ? 'on' : ''} aria-pressed={sortMode === 'kind'} onClick={() => sortDeck('kind')}>종류별</button>
              <button type="button" className={sortMode === 'level' ? 'on' : ''} aria-pressed={sortMode === 'level'} onClick={() => sortDeck('level')}>레벨별</button>
              <button type="button" className={sortMode === 'name' ? 'on' : ''} aria-pressed={sortMode === 'name'} onClick={() => sortDeck('name')}>이름순</button>
            </div>
            <button type="button" className="dk-btn" onClick={() => setDialog('export')}>
              공유
            </button>
            <button type="button" className={isLobbyDeck ? 'dk-btn on' : 'dk-btn gold'} disabled={isLobbyDeck} onClick={() => actions.selectDeck(deck.id)}>
              {isLobbyDeck ? '✓ 대전에 쓰는 덱' : '이 덱으로 대전'}
            </button>
          </div>
        </div>

        <div className="tray">
          {zone('main')}
          {zone('extra')}
        </div>

        <div className={validation.ok ? 'verdict ok' : 'verdict bad'} role="status" aria-live="polite">
          {validation.ok ? (
            <p>규칙에 맞는 덱입니다. 대전에 쓸 수 있습니다.</p>
          ) : (
            <>
              <p>이대로는 대전에 쓸 수 없습니다. 아래 {validation.issues.length}가지를 고쳐 주세요.</p>
              <ul>
                {validation.issues.map((i, k) => (
                  <li key={k}>{i.message}</li>
                ))}
              </ul>
            </>
          )}
        </div>
      </main>

      <CardPool
        copiesOf={(id) => countCopies(deck, id)}
        limitOf={(id) => copyLimit(id, BANLIST)}
        selectedId={selected?.id ?? null}
        onSelect={setSelected}
        onAdd={(c) => add(c)}
        onDropFromDeck={(p) => {
          if ((p.from === 'main' || p.from === 'extra') && p.index != null) removeAt(p.from, p.index);
        }}
      />

      <nav className="ed-tabs" aria-label="덱 편집 화면">
        <button type="button" className={mTab === 'deck' ? 'on' : ''} aria-pressed={mTab === 'deck'} onClick={() => setMTab('deck')}>
          내 덱 <b>{deck.main.length + deck.extra.length}</b>
        </button>
        <button type="button" className={mTab === 'pool' ? 'on' : ''} aria-pressed={mTab === 'pool'} onClick={() => setMTab('pool')}>
          카드 넣기
        </button>
      </nav>

      {dialog === 'export' && <DeckShareModal deck={deck} toast={toast} onClose={() => setDialog(null)} />}

      {dialog === 'import' && (
        <DeckImportModal
          onClose={() => setDialog(null)}
          onImport={(name, d, skipped) => {
            const id = actions.createDeck(name, d);
            setActiveId(id);
            setDialog(null);
            toast(skipped ? `불러왔습니다. 없는 카드 ${skipped}종은 건너뛰었습니다.` : '덱을 불러왔습니다.');
          }}
        />
      )}

      {dialog === 'rename' && (
        <Modal title="덱 이름 변경" onClose={() => setDialog(null)}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const n = nameDraft.trim();
              if (!n) return;
              actions.updateDeck(deck.id, { name: n.slice(0, 30) });
              setDialog(null);
            }}
          >
            <input className="text" value={nameDraft} maxLength={30} onChange={(e) => setNameDraft(e.target.value)} autoFocus aria-label="덱 이름" />
            <div className="modal-actions">
              <button type="button" className="btn" onClick={() => setDialog(null)}>
                취소
              </button>
              <button type="submit" className="btn primary" disabled={!nameDraft.trim()}>
                저장
              </button>
            </div>
          </form>
        </Modal>
      )}

      {dialog === 'delete' && (
        <Modal title="덱 삭제" onClose={() => setDialog(null)}>
          <p>「{deck.name}」을(를) 삭제합니다. 되돌릴 수 없습니다.</p>
          <div className="modal-actions">
            <button type="button" className="btn" onClick={() => setDialog(null)}>
              취소
            </button>
            <button
              type="button"
              className="btn danger-solid"
              onClick={() => {
                actions.deleteDeck(deck.id);
                setActiveId(state.decks.find((d) => d.id !== deck.id)?.id ?? null);
                setDialog(null);
              }}
            >
              삭제
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}
