import { useEffect, useRef, useState } from 'react';
import type { Seat } from '@core-duel/engine/protocol';
import { CHAT_MAX, type ChatLine } from '@core-duel/engine/online';
import { sfx } from '../audio';

const MUTE_KEY = 'core-duel-chat-mute';
const READ_KEY = 'core-duel-chat-read';
const readRead = () => {
  try {
    return Number(sessionStorage.getItem(READ_KEY)) || 0;
  } catch {
    return 0;
  }
};
const readMute = () => {
  try {
    return localStorage.getItem(MUTE_KEY) === '1';
  } catch {
    return false;
  }
};

interface Props {
  lines: ChatLine[];
  me: Seat;
  names: [string, string];
  send: (text: string) => void;
}

/** 온라인 대전 채팅: 버튼을 누르면 창이 열리고, 닫혀 있을 때는 상대 말이 말풍선으로 잠깐 뜬다 */
export function DuelChat({ lines, me, send }: Props) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const [mute, setMute] = useState(readMute);
  const [readId, setReadIdState] = useState(readRead);
  const setReadId = (n: number) => {
    setReadIdState(n);
    try {
      sessionStorage.setItem(READ_KEY, String(n));
    } catch {
      /* 무시 */
    }
  };
  const [bubble, setBubble] = useState<ChatLine | null>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const lastSeen = useRef(Math.max(lines.at(-1)?.id ?? 0, readRead()));

  const shown = mute ? lines.filter((l) => l.seat === me) : lines;
  const unread = open ? 0 : shown.filter((l) => l.id > readId && l.seat !== me).length;

  // 새 상대 메시지: 소리 + (창이 닫혀 있으면) 말풍선
  useEffect(() => {
    const fresh = lines.filter((l) => l.id > lastSeen.current);
    if (!fresh.length) return;
    lastSeen.current = fresh.at(-1)!.id;
    const theirs = fresh.filter((l) => l.seat !== me);
    if (!theirs.length || mute) return;
    sfx.chat();
    if (!open) {
      setBubble(theirs.at(-1)!);
      const t = window.setTimeout(() => setBubble(null), 5000);
      return () => window.clearTimeout(t);
    }
  }, [lines, me, mute, open]);

  useEffect(() => {
    if (!open) return;
    setReadId(lines.at(-1)?.id ?? 0);
    setBubble(null);
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [open, lines]);

  useEffect(() => {
    if (open) inputRef.current?.focus({ preventScroll: true });
  }, [open]);

  const submit = () => {
    const t = text.trim();
    if (!t) return;
    send(t);
    setText('');
  };

  const toggleMute = () => {
    const next = !mute;
    setMute(next);
    try {
      localStorage.setItem(MUTE_KEY, next ? '1' : '0');
    } catch {
      /* 저장 못 해도 이번 판에는 적용 */
    }
  };

  return (
    <div className="chat" onClick={(e) => e.stopPropagation()} onKeyDown={(e) => e.stopPropagation()}>
      <button type="button" className={`chat-fab${open ? ' on' : ''}`} onClick={() => setOpen((x) => !x)} aria-expanded={open} aria-label={`채팅${unread ? `, 안 읽은 메시지 ${unread}개` : ''}`}>
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path d="M4 4h12a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />
        </svg>
        채팅
        {unread > 0 && <span className="chat-badge">{unread > 9 ? '9+' : unread}</span>}
      </button>

      {bubble && !open && (
        <button type="button" className="chat-bubble" onClick={() => setOpen(true)}>
          {bubble.text}
        </button>
      )}

      {open && (
        <section className="chat-panel" aria-label="대전 채팅">
          <header>
            <b>채팅</b>
            <label className="chat-mute">
              <input type="checkbox" checked={mute} onChange={toggleMute} />
              상대 채팅 숨기기
            </label>
            <button type="button" className="chat-x" onClick={() => setOpen(false)} aria-label="채팅 닫기">
              ✕
            </button>
          </header>
          <ol ref={listRef} className="chat-list" aria-live="polite">
            {shown.length === 0 && <li className="chat-empty">{mute ? '상대 채팅을 숨기고 있습니다.' : '아직 대화가 없습니다. 인사를 건네 보세요.'}</li>}
            {shown.map((l) => (
              <li key={l.id} className={l.seat === me ? 'mine' : 'theirs'}>
                <span className="chat-name">{l.name}</span>
                <span className="chat-text">{l.text}</span>
              </li>
            ))}
          </ol>
          <form
            className="chat-form"
            onSubmit={(e) => {
              e.preventDefault();
              submit();
            }}
          >
            <input ref={inputRef} value={text} maxLength={CHAT_MAX} onChange={(e) => setText(e.target.value)} placeholder="메시지 입력" aria-label="메시지" enterKeyHint="send" />
            <button type="submit" disabled={!text.trim()}>
              보내기
            </button>
          </form>
        </section>
      )}
    </div>
  );
}
