import { useMemo, useState } from 'react';
import { type Deck, DeckCodeError, decodeDeckCode, encodeDeckCode, validateDeck } from '@core-duel/shared';
import { BANLIST, CARDS_BY_ID, KNOWN_IDS } from '../data';
import { Modal } from './Modal';

/** 덱 코드를 붙인 공유 링크. 열면 덱 화면에서 바로 불러오기 창이 뜬다 */
export function deckLink(deck: Pick<Deck, 'main' | 'extra' | 'name'>): string {
  const { origin, pathname } = window.location;
  return `${origin}${pathname}#deck=${encodeDeckCode(deck)}`;
}

/** 주소의 #deck=… 을 읽고 지운다 */
export function takeDeckFromUrl(): string | null {
  const m = /[#&]deck=([A-Za-z0-9._-]+)/.exec(window.location.hash);
  if (!m) return null;
  history.replaceState(null, '', window.location.pathname + window.location.search);
  return m[1];
}

const copy = (text: string, toast: (m: string) => void, ok: string) =>
  navigator.clipboard
    .writeText(text)
    .then(() => toast(ok))
    .catch(() => toast('복사하지 못했습니다. 글자를 직접 선택해 복사하세요.'));

export function DeckShareModal({ deck, toast, onClose }: { deck: Deck; toast: (m: string) => void; onClose: () => void }) {
  const code = encodeDeckCode(deck);
  const link = deckLink(deck);
  const canShare = typeof navigator.share === 'function';
  return (
    <Modal title="덱 공유" onClose={onClose}>
      <p className="muted">링크를 보내면 받은 사람이 열자마자 이 덱을 불러올 수 있습니다. 코드만 보내도 됩니다.</p>
      <label className="share-field">
        <span>공유 링크</span>
        <input readOnly value={link} onFocus={(e) => e.currentTarget.select()} />
      </label>
      <label className="share-field">
        <span>덱 코드</span>
        <textarea className="code" readOnly value={code} rows={3} onFocus={(e) => e.currentTarget.select()} />
      </label>
      <div className="modal-actions">
        <button type="button" className="btn" onClick={() => copy(code, toast, '덱 코드를 복사했습니다.')}>
          코드 복사
        </button>
        {canShare && (
          <button type="button" className="btn" onClick={() => navigator.share({ title: `코어 듀얼 덱: ${deck.name}`, url: link }).catch(() => {})}>
            보내기
          </button>
        )}
        <button type="button" className="btn primary" onClick={() => copy(link, toast, '공유 링크를 복사했습니다.')}>
          링크 복사
        </button>
      </div>
    </Modal>
  );
}

/** 덱 코드나 공유 링크를 붙여 넣으면 미리 보여 주고, 새 덱으로 저장한다 */
export function DeckImportModal({
  initial = '',
  onImport,
  onClose,
}: {
  initial?: string;
  onImport: (name: string, d: { main: number[]; extra: number[] }, skipped: number) => void;
  onClose: () => void;
}) {
  const [text, setText] = useState(initial);
  const parsed = useMemo(() => {
    if (!text.trim()) return null;
    try {
      return { ok: true as const, d: decodeDeckCode(text, KNOWN_IDS) };
    } catch (e) {
      return { ok: false as const, err: e instanceof DeckCodeError ? e.message : '덱 코드를 읽지 못했습니다.' };
    }
  }, [text]);
  const [name, setName] = useState('');
  const d = parsed?.ok ? parsed.d : null;
  const finalName = name.trim() || d?.name || '불러온 덱';
  const check = d ? validateDeck({ main: d.main, extra: d.extra }, CARDS_BY_ID, BANLIST) : null;
  const top = useMemo(() => {
    if (!d) return [];
    const counts = new Map<number, number>();
    for (const id of [...d.main, ...d.extra]) counts.set(id, (counts.get(id) ?? 0) + 1);
    return [...counts].map(([id, n]) => ({ id, n, name: CARDS_BY_ID.get(id)?.name ?? String(id) }));
  }, [d]);

  return (
    <Modal title="덱 불러오기" onClose={onClose}>
      <p className="muted">덱 코드(CD1.…)나 공유 링크를 붙여 넣으세요. 새 덱으로 저장됩니다.</p>
      <textarea className="code" rows={3} value={text} onChange={(e) => setText(e.target.value)} autoFocus={!initial} aria-label="덱 코드 또는 공유 링크" />
      {parsed && !parsed.ok && <p className="error">{parsed.err}</p>}
      {d && (
        <div className="import-preview">
          <label className="share-field">
            <span>덱 이름</span>
            <input value={name} placeholder={d.name || '불러온 덱'} maxLength={40} onChange={(e) => setName(e.target.value)} />
          </label>
          <p className="ip-count">
            메인 <b>{d.main.length}</b>장 · 엑스트라 <b>{d.extra.length}</b>장
            {check && !check.ok && <span className="ip-bad"> · 지금 규칙으로는 대전에 쓸 수 없음</span>}
            {d.skipped.length > 0 && <span className="ip-bad"> · 없는 카드 {d.skipped.length}종은 빠집니다</span>}
          </p>
          <ul className="ip-list">
            {top.map((c) => (
              <li key={c.id}>
                <span>{c.name}</span>
                <b>×{c.n}</b>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="modal-actions">
        <button type="button" className="btn" onClick={onClose}>
          취소
        </button>
        <button type="button" className="btn primary" disabled={!d} onClick={() => d && onImport(finalName, { main: d.main, extra: d.extra }, d.skipped.length)}>
          새 덱으로 저장
        </button>
      </div>
    </Modal>
  );
}
