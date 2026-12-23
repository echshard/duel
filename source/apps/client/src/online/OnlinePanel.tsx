import { useEffect, useState } from 'react';
import type { Hand } from '@core-duel/engine/online';
import type { Deck } from '@core-duel/shared';
import { useOnline } from './OnlineContext';

function useNow(active: boolean) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    if (!active) return;
    const t = window.setInterval(() => setNow(Date.now()), 500);
    return () => window.clearInterval(t);
  }, [active]);
  return now;
}

/** 로비의 온라인 대전 영역: 서버 주소, 로그인, 랭크 매치, 프라이빗 룸 */
export function OnlinePanel({ deck, decks, canPlay, field }: { deck: Deck | null; decks: Deck[]; canPlay: boolean; field?: 'normal' | 'bs' }) {
  const o = useOnline();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [pw, setPw] = useState('');
  const [busy, setBusy] = useState(false);
  const [authErr, setAuthErr] = useState<string | null>(null);
  const [code, setCode] = useState('');
  const [editing, setEditUrl] = useState(false);
  const editUrl = editing || !o.serverUrl;
  const [urlDraft, setUrlDraft] = useState(o.serverUrl);
  useEffect(() => setUrlDraft(o.serverUrl), [o.serverUrl]);
  const now = useNow(o.queueSince !== null);

  const serverBox = (
    <div className="server-box">
      {editUrl ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            o.setServerUrl(urlDraft);
            setEditUrl(false);
          }}
        >
          <label className="form-field">
            <span>대전 서버 주소</span>
            <input value={urlDraft} onChange={(e) => setUrlDraft(e.target.value)} placeholder="https://내-서버-주소" inputMode="url" />
          </label>
          <button type="submit" className="btn small">
            저장
          </button>
        </form>
      ) : (
        <p className="muted">
          서버: {o.serverUrl}{' '}
          <button type="button" className="link-btn" onClick={() => setEditUrl(true)}>
            바꾸기
          </button>
        </p>
      )}
    </div>
  );

  if (!o.serverUrl || editUrl)
    return (
      <section className="lobby-play" aria-label="온라인 대전">
        <h2>온라인 대전</h2>
        <p className="muted">온라인 대전은 대전 서버가 있어야 합니다. 서버 주소를 넣으세요. 서버가 없으면 아래 ‘한 화면 2인 대전’으로 바로 할 수 있습니다.</p>
        {serverBox}
      </section>
    );

  if (!o.user)
    return (
      <section className="lobby-play" aria-label="온라인 대전">
        <h2>온라인 대전</h2>
        <form
          className="auth-form"
          onSubmit={async (e) => {
            e.preventDefault();
            setBusy(true);
            setAuthErr(await o.auth(mode, name, pw));
            setBusy(false);
          }}
        >
          <div className="seg" role="tablist">
            <button type="button" role="tab" aria-selected={mode === 'login'} className={mode === 'login' ? 'on' : ''} onClick={() => setMode('login')}>
              로그인
            </button>
            <button type="button" role="tab" aria-selected={mode === 'register'} className={mode === 'register' ? 'on' : ''} onClick={() => setMode('register')}>
              가입
            </button>
          </div>
          <label className="form-field">
            <span>닉네임</span>
            <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="username" maxLength={12} required />
          </label>
          <label className="form-field">
            <span>비밀번호</span>
            <input type="password" value={pw} onChange={(e) => setPw(e.target.value)} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} required />
          </label>
          {o.notice && <p className="muted">{o.notice}</p>}
          {authErr && <p className="bad-text">{authErr}</p>}
          <button type="submit" className="btn primary" disabled={busy}>
            {mode === 'login' ? '로그인' : '가입하고 시작'}
          </button>
        </form>
        {serverBox}
      </section>
    );

  const waiting = o.queueSince !== null || o.roomCode !== null;
  return (
    <section className="lobby-play" aria-label="온라인 대전">
      <div className="me-line">
        <span>
          <b>{o.user.name}</b> 레이팅 {o.user.rating} ({o.user.wins}승 {o.user.losses}패)
        </span>
        <button type="button" className="link-btn" onClick={o.logout}>
          로그아웃
        </button>
      </div>
      {o.conn !== 'on' && <p className="muted">{o.conn === 'connecting' ? '서버에 연결하는 중…' : '서버와 연결되어 있지 않습니다. 잠시 뒤 다시 연결합니다.'}</p>}
      {o.queueSince !== null ? (
        <div className="waiting">
          <p>
            상대를 찾는 중… <b>{Math.floor((now - o.queueSince) / 1000)}초</b>
          </p>
          <button type="button" className="btn" onClick={o.queueLeave}>
            매칭 취소
          </button>
        </div>
      ) : o.roomCode ? (
        <div className="waiting">
          <p>친구에게 이 코드를 알려 주세요.</p>
          <p className="room-code" aria-label={`방 코드 ${o.roomCode}`}>
            {o.roomCode}
          </p>
          <button type="button" className="btn" onClick={o.roomLeave}>
            방 닫기
          </button>
        </div>
      ) : (
        <>
          <button type="button" className="play-btn" disabled={!canPlay || o.conn !== 'on'} onClick={() => deck && o.queueJoin(deck.id, decks, field)}>
            <span className="play-title">랭크 매치</span>
            <span className="play-sub">비슷한 레이팅의 상대와 바로 매칭</span>
          </button>
          <button type="button" className="play-btn" disabled={!canPlay || o.conn !== 'on'} onClick={() => deck && o.roomCreate(deck.id, decks, field)}>
            <span className="play-title">프라이빗 룸 만들기</span>
            <span className="play-sub">6자리 코드로 친구와 대전</span>
          </button>
          <form
            className="join-form"
            onSubmit={(e) => {
              e.preventDefault();
              if (deck) o.roomJoin(code, deck.id, decks, field);
            }}
          >
            <label className="form-field">
              <span>방 코드로 들어가기</span>
              <input value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))} inputMode="numeric" placeholder="123456" />
            </label>
            <button type="submit" className="btn" disabled={!canPlay || code.length !== 6 || o.conn !== 'on'}>
              입장
            </button>
          </form>
          {!canPlay && <p className="muted">대전 버튼은 규칙에 맞는 덱을 고르면 켜집니다.</p>}
        </>
      )}
      {o.error && !waiting && (
        <p className="bad-text" role="alert">
          {o.error}{' '}
          <button type="button" className="link-btn" onClick={o.clearError}>
            닫기
          </button>
        </p>
      )}
      {serverBox}
    </section>
  );
}

const HAND_LABEL: Record<Hand, string> = { rock: '바위', paper: '보', scissors: '가위' };
const HAND_ICON: Record<Hand, string> = { rock: '✊', paper: '✋', scissors: '✌️' };

/** 매칭 후 듀얼 시작 전: 상대 정보, 가위바위보, 선후공 */
export function PreDuelOverlay() {
  const o = useOnline();
  const p = o.pre;
  const now = useNow(!!p);
  if (!p || o.duel) return null;
  const secs = (d: number | null) => (d ? Math.max(0, Math.ceil((d - now) / 1000)) : null);
  return (
    <div className="cover" role="dialog" aria-modal="true" aria-labelledby="pre-title">
      <div className="cover-box pre-box">
        <p className="muted">{p.ranked ? '랭크 매치' : '프라이빗 룸'}</p>
        <h2 id="pre-title">
          상대: {p.opponent.name} <span className="muted">레이팅 {p.opponent.rating}</span>
        </h2>
        <p className="muted">
          상대 덱: 메인 {p.opponent.mainCount}장, 엑스트라 {p.opponent.extraCount}장
        </p>
        {p.lastRps && (
          <p className="rps-result">
            나 {HAND_ICON[p.lastRps.mine]} {HAND_LABEL[p.lastRps.mine]} : {HAND_LABEL[p.lastRps.theirs]} {HAND_ICON[p.lastRps.theirs]} 상대 ·{' '}
            <b>{p.lastRps.outcome === 'win' ? '이겼습니다' : p.lastRps.outcome === 'lose' ? '졌습니다' : '비겼습니다. 다시!'}</b>
          </p>
        )}
        {p.rps && (
          <>
            <h3>가위바위보로 선후공 선택권을 정합니다 ({secs(p.rps.deadline)}초)</h3>
            <div className="rps-row">
              {(['scissors', 'rock', 'paper'] as Hand[]).map((h) => (
                <button key={h} type="button" className={`rps-btn${p.rps!.picked === h ? ' on' : ''}`} disabled={!!p.rps!.picked} onClick={() => o.pickRps(h)}>
                  <span aria-hidden="true">{HAND_ICON[h]}</span>
                  {HAND_LABEL[h]}
                </button>
              ))}
            </div>
            {p.rps.picked && <p className="muted">상대를 기다리는 중…</p>}
          </>
        )}
        {p.first === 'choose' && (
          <>
            <h3>선공과 후공 중 고르세요 ({secs(p.firstDeadline)}초)</h3>
            <div className="rps-row">
              <button type="button" className="btn primary big" onClick={() => o.chooseFirst(true)}>
                선공
              </button>
              <button type="button" className="btn big" onClick={() => o.chooseFirst(false)}>
                후공
              </button>
            </div>
          </>
        )}
        {p.first === 'waiting' && <p>상대가 선후공을 고르는 중…</p>}
        {p.ended && (
          <>
            <p>
              <b>{p.ended}</b>
            </p>
            <button type="button" className="btn primary" onClick={o.clearPre}>
              로비로
            </button>
          </>
        )}
      </div>
    </div>
  );
}
