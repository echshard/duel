import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { LOC, PHASE, POS, type Answer, type CardRef, type CardView, type DuelEvent, type DuelView, type Prompt, type PromptCard, type Seat } from '@core-duel/engine/protocol';
import { type Card, compareCards, frameKind } from '@core-duel/shared';
import { CARDS_BY_ID } from '../data';
import { CardDetail } from '../components/CardDetail';
import { LinkMarkers } from '../components/CardFrame';
import { type Boss, LiveArt, preloadBossArt, useBosses } from '../components/LiveArt';
import { refKey } from './refKey';
import type { DuelController } from './controller';
import { setBgm, sfx } from '../audio';
import { effectClause } from './effectText';
import { DuelChat } from './DuelChat';
import type { ChainMode } from '@core-duel/engine/online';
import './duel.css';

export type AnimSpeed = 'normal' | 'fast' | 'off';

const PHASE_LABEL: Record<number, string> = {
  [PHASE.DRAW]: '드로우',
  [PHASE.STANDBY]: '스탠바이',
  [PHASE.MAIN1]: '메인 1',
  [PHASE.BATTLE_START]: '배틀',
  [PHASE.BATTLE_STEP]: '배틀',
  [PHASE.DAMAGE]: '배틀',
  [PHASE.DAMAGE_CAL]: '배틀',
  [PHASE.BATTLE]: '배틀',
  [PHASE.MAIN2]: '메인 2',
  [PHASE.END]: '엔드',
};
const LOC_LABEL: Record<number, string> = {
  [LOC.DECK]: '덱',
  [LOC.HAND]: '패',
  [LOC.MZONE]: '몬스터 존',
  [LOC.SZONE]: '마법·함정 존',
  [LOC.GRAVE]: '묘지',
  [LOC.REMOVED]: '제외',
  [LOC.EXTRA]: '엑스트라 덱',
  [LOC.OVERLAY]: '엑시즈 소재',
  [LOC.FZONE]: '필드 존',
  [LOC.PZONE]: '펜듈럼 존',
};
const ACT_LABEL: Record<string, string> = {
  summon: '일반 소환',
  spsummon: '특수 소환',
  repos: '표시 형식 변경',
  mset: '세트',
  sset: '세트',
  activate: '발동',
  attack: '공격',
};
const FIELD_LOC = LOC.MZONE | LOC.SZONE | LOC.FZONE | LOC.PZONE;

const isFaceDown = (pos: number) => (pos & (POS.FACEDOWN_ATTACK | POS.FACEDOWN_DEFENSE)) !== 0;
const isDefense = (pos: number) => (pos & (POS.FACEUP_DEFENSE | POS.FACEDOWN_DEFENSE)) !== 0;
const onField = (r: CardRef) => !(r.l & LOC.OVERLAY) && (r.l & FIELD_LOC) !== 0;
const cardOf = (code: number): Card | undefined => (code ? CARDS_BY_ID.get(code) : undefined);
const nameOf = (code: number) => cardOf(code)?.name ?? (code ? `카드 ${code}` : '뒷면 카드');

type MenuAction = { label: string; answer: Answer };
type FinishStyle = 'bs' | 'dh' | 'hgb';
/** 마무리 공격 연출이 있는 카드: 스카이블루 • BC / 버그의 마인 / 확격보 · 스카이블루 BA */
const FINISHERS: Record<number, FinishStyle> = { 100104: 'bs', 100213: 'dh', 100312: 'hgb' };
type ChainLink = { code: number; seat: Seat; desc: string; ref: CardRef; negated?: boolean };
type Fx = FxBody & {
  /** 이 연출이 도는 동안 보여 줄 필드 (체인을 한 단계씩 보여 주려고 엔진이 그 순간을 찍어 보낸 것) */
  view?: DuelView;
  /** 이 연출이 시작될 때 할 일 (소리, 묘지로 가는 카드 등) */
  run?: (() => void)[];
};
type FxBody =
  /** 체인 2 이상이 쌓일 때: 지금까지의 체인을 가운데에 나란히 */
  | { k: 'chain'; links: ChainLink[] }
  /** 효과 발동 (체인 1 포함): 카드가 아래에서 올라와 무슨 효과인지 보여 준다 */
  | { k: 'act'; link: ChainLink; n: number }
  /** 체인 처리: n번 링크가 처리되는 중 */
  | { k: 'resolve'; links: ChainLink[]; n: number; negated?: boolean }
  /** 전투: 박치기 (필드는 공격 선언 때 모습) */
  | { k: 'lunge' }
  /** 전투: 대미지가 들어가고, 그 다음 파괴된 카드가 부서진다 */
  | { k: 'hit' }
  | { k: 'break' }
  /** 드로우 (같은 때 일어난 드로우는 한데 묶는다). ms: 이 연출 길이 */
  | { k: 'draw'; sets: { seat: Seat; codes: number[]; handLen: number }[]; ms: number }
  /** n번 링크 처리가 끝남: 그 카드가 체인에서 걷히고 필드에 결과가 나타난다 */
  | { k: 'resolved'; links: ChainLink[]; n: number }
  /** 엑스트라 덱에서 소환 */
  | { k: 'xsummon'; code: number; seat: Seat }
  /** 펜듈럼 소환: 양쪽 스케일과 이번에 나온 몬스터들 */
  | { k: 'psummon'; seat: Seat; codes: number[]; scales: ({ code: number; scale: number } | null)[] }
  /** 테마 에이스 몬스터 등장 (라이브 일러스트) */
  | { k: 'boss'; code: number; seat: Seat; how: string }
  | { k: 'turn'; turn: number; mine: boolean }
  /** 페이즈가 바뀜: 가운데를 가로지르는 얇은 바 */
  | { k: 'phase'; name: string; en: string; mine: boolean }
  /** 듀얼이 끝남: 진 쪽의 필드 → 패 카드가 한 장씩 부서진다 (ms: 이 연출 길이) */
  | { k: 'collapse'; losers: Seat[]; ms: number }
  /** 테마 에이스의 마무리 공격 */
  | { k: 'finish'; code: number; seat: Seat; style: FinishStyle; from: CardRef; to: CardRef | null }
  | { k: 'negated'; n: number };

const SPEED: Record<AnimSpeed, number> = { normal: 1, fast: 0.45, off: 0 };
const FX_MS: Record<Fx['k'], number> = { collapse: 2000, finish: 3600, act: 1700, chain: 1700, resolve: 1280, resolved: 1200, draw: 900, phase: 900, lunge: 860, hit: 650, break: 900, xsummon: 1500, psummon: 2900, boss: 4200, turn: 1200, negated: 900 };
/** 소환 방법 이름 (에이스 등장 연출의 작은 글씨) */
const summonWord = (c: Card | undefined, how: string) => {
  if (how === 'pendulum') return '펜듈럼 소환';
  if (how === 'normal') return '일반 소환';
  if (how === 'flip') return '반전 소환';
  const t = c?.types ?? [];
  if (t.includes('ritual')) return '의식 소환';
  if (t.includes('fusion')) return '융합 소환';
  if (t.includes('synchro')) return '싱크로 소환';
  if (t.includes('xyz')) return '엑시즈 소환';
  if (t.includes('link')) return '링크 소환';
  return '특수 소환';
};
const isExtraType = (c?: Card) => !!c && c.types.some((t) => t === 'fusion' || t === 'synchro' || t === 'xyz' || t === 'link');

/* ───────────── 카드 한 장 ───────────── */
/** 필드 몬스터의 공격력/수비력 판과 레벨·랭크·링크 배지. 카드가 수비 표시로 누워도 글자는 바로 선다. */
function StatPlate({ view }: { view: CardView }) {
  const card = cardOf(view.code);
  // 뒷면이어도 내가 아는 카드(내 세트 몬스터)면 공격력/수비력을 보여 준다. 모르는 카드는 code가 0이라 여기서 걸러진다
  if (!card || !card.types.includes('monster')) return null;
  const down = isFaceDown(view.pos);
  const isLink = card.types.includes('link');
  const def = !isLink && isDefense(view.pos);
  const tone = (v?: number, b?: number) => (v === undefined || b === undefined || v === b ? '' : v > b ? ' up' : ' dn');
  const badge = view.link
    ? { cls: 'lk', txt: `LINK-${view.link}` }
    : view.rank
      ? { cls: 'rk', txt: `${view.rank}` }
      : view.level
        ? { cls: 'lv', txt: `${view.level}` }
        : null;
  return (
    <>
      {badge && (
        <span className={`zbadge ${badge.cls}`} title={badge.cls === 'lk' ? '링크' : badge.cls === 'rk' ? '랭크' : '레벨'}>
          {badge.cls !== 'lk' && <i aria-hidden="true">★</i>}
          {badge.txt}
        </span>
      )}
      {view.overlays?.length ? <span className="zov" title={`엑시즈 소재 ${view.overlays.length}장`}>{view.overlays.length}</span> : null}
      <span className={`zplate${down ? ' down' : ''}`}>
        <b className={`${def ? 'off' : 'on'}${tone(view.atk, view.baseAtk)}`}>{view.atk ?? card.atk ?? '?'}</b>
        {!isLink && (
          <>
            <i>/</i>
            <b className={`${def ? 'on' : 'off'}${tone(view.def, view.baseDef)}`}>{view.def ?? card.def ?? '?'}</b>
          </>
        )}
      </span>
    </>
  );
}

/* ───────────── 소환 소재 고르기 ───────────── */
type MatKind = 'L' | 'X' | 'S' | 'F' | 'M';
function matKindOf(hint: string | null | undefined): MatKind | null {
  if (!hint) return null;
  // "제거할 엑시즈 소재" (효과 비용) 같은 건 소환 소재 고르기가 아니다
  if (hint.includes('제거')) return null;
  if (hint.includes('링크 소재')) return 'L';
  if (hint.includes('엑시즈 소재를 선택')) return 'X';
  if (hint.includes('싱크로 소재')) return 'S';
  if (hint.includes('융합 소재')) return 'F';
  if (hint.includes('소재로 할')) return 'M';
  return null;
}
const MAT_TITLE: Record<MatKind, string> = {
  L: '링크 소재로 할 카드를 지정하세요',
  X: '엑시즈 소재로 할 카드를 지정하세요',
  S: '싱크로 소재로 할 카드를 지정하세요',
  F: '융합 소재로 할 카드를 지정하세요',
  M: '소재로 할 카드를 지정하세요',
};
/** 소환에 필요한 소재 수 (카드에 적힌 소재 문장에서) */
function materialCount(kind: MatKind, c: Card | undefined): number | null {
  if (!c) return null;
  if (kind === 'L') return c.types.includes('link') ? (c.link ?? null) : null;
  const want = kind === 'X' ? 'xyz' : kind === 'F' ? 'fusion' : kind === 'S' ? 'synchro' : null;
  if (!want || !c.types.includes(want) || !c.materials) return null;
  let n = 0;
  for (const part of c.materials.replace(/^소재:\s*/, '').split(/\s\+\s/)) {
    const m = part.match(/×\s*(\d+)/) ?? part.match(/(\d+)장/);
    n += m ? Number(m[1]) : 1;
  }
  return n || null;
}
/** 위쪽 띠: 무엇을 고르는지 + 필요한 소재 수만큼 표식, 고른 만큼 켜진다 */
function MatBanner({ kind, prompt, picks, target, view }: { kind: MatKind; prompt: Extract<Prompt, { kind: 'select' | 'unselect' }>; picks: number[]; target: Card | undefined; view: DuelView }) {
  const chosen = prompt.kind === 'unselect' ? prompt.unselect : picks.map((i) => prompt.cards[i]).filter(Boolean);
  const need = materialCount(kind, target);
  // 링크: 링크 몬스터 소재는 그 링크 수만큼 칸을 채운다
  const worth = (pc: PromptCard) => {
    if (kind !== 'L') return 1;
    const v = pc.ref.l & LOC.MZONE && !(pc.ref.l & LOC.OVERLAY) ? view.players[pc.ref.c].mzone[pc.ref.s] : null;
    return Math.max(1, v?.link ?? cardOf(pc.code)?.link ?? 1);
  };
  let filled = chosen.reduce((a, c) => a + worth(c), 0);
  let total: number;
  if (need) {
    total = need;
    if (prompt.kind === 'unselect' && prompt.canFinish && filled < total) filled = total; // 링크 몬스터를 1로 셀지 엔진이 정한 경우
  } else if (prompt.kind === 'select') total = Math.min(8, Math.max(prompt.min, filled + (filled < prompt.max ? 1 : 0)));
  else total = filled + (prompt.canFinish ? 0 : 1);
  const mark = kind === 'M' ? '✦' : kind;
  const title = target && need ? `「${target.name}」 ${MAT_TITLE[kind]}` : MAT_TITLE[kind];
  return (
    <div className={`mat-banner mat-${kind}`} role="status">
      <span className="mb-title">{title}</span>
      <span className="mb-marks">
        {Array.from({ length: Math.max(1, total) }, (_, i) => (
          <span key={i} className={`mb-mark${i < filled ? ' on' : ''}${i === filled - 1 ? ' new' : ''}`}>
            {mark}
          </span>
        ))}
        {filled > total && <span className="mb-over">+{filled - total}</span>}
      </span>
    </div>
  );
}

 type Ghost = { id: number; code: number; destroyed: boolean; pile: 'grave' | 'banished' | 'extra'; delay: number; x1: number; y1: number; x2: number; y2: number };
type LevelInfo = { kind: 'synchro' | 'ritual' | 'sum'; cur: number; target: number | null; atLeast: boolean; name: string | null };
/** 레벨 합계 게이지: 목표 칸 수만큼 칸을 그리고, 고른 레벨만큼 채운다 */
function LevelGauge({ info }: { info: LevelInfo }) {
  const { cur, target, atLeast } = info;
  const ok = target === null ? cur > 0 : atLeast ? cur >= target : cur === target;
  const over = target !== null && !atLeast && cur > target;
  const cells = target !== null && target <= 16 ? target : 0;
  return (
    <span className={`lv-gauge${ok ? ' ok' : ''}${over ? ' over' : ''}`}>
      <span className="lv-num">
        레벨 <b>{cur}</b>
        {target !== null && (
          <>
            {' '}/ {target}
            {atLeast ? ' 이상' : ''}
          </>
        )}
      </span>
      {cells > 0 && (
        <span className="lv-cells">
          {Array.from({ length: cells }, (_, i) => (
            <i key={i} className={i < cur ? 'on' : ''} />
          ))}
          {over && <i className="extra">+{cur - target!}</i>}
        </span>
      )}
    </span>
  );
}
function LevelBanner({ info }: { info: LevelInfo }) {
  const title =
    info.kind === 'synchro'
      ? info.name
        ? `「${info.name}」 싱크로 소환: 소재의 레벨 합계를 ${info.target}로 맞추세요`
        : '싱크로 소재를 고르세요'
      : `의식 소환: 레벨 합계가 ${info.target} 이상이 되도록 릴리스하세요`;
  return (
    <div className={`mat-banner lv-banner lv-${info.kind}`} role="status">
      <span className="mb-title">{title}</span>
      <LevelGauge info={info} />
    </div>
  );
}

function Piece({
  view,
  onClick,
  onHover,
  glow,
  selected,
  chainNo,
  size = 'md',
  dataRef,
  flash,
}: {
  view: CardView | null;
  onClick?: () => void;
  onHover?: () => void;
  glow?: 'act' | 'chain' | 'pick' | null;
  selected?: boolean;
  chainNo?: number;
  size?: 'sm' | 'md' | 'lg' | 'hand';
  dataRef?: string;
  flash?: boolean;
}) {
  if (!view) return null;
  const card = cardOf(view.code);
  const down = !card || isFaceDown(view.pos);
  const kind = card ? frameKind(card) : 'effect';
  const pend = card?.types.includes('pendulum');
  const isLink = card?.types.includes('link');
  const stars = view.link ? `LINK ${view.link}` : view.rank ? `R${view.rank}` : view.level ? `★${view.level}` : '';
  const showDef = !isLink && isDefense(view.pos);
  const stat = view.atk === undefined && view.def === undefined ? null : showDef ? view.def : view.atk;
  const base = showDef ? view.baseDef : view.baseAtk;
  const statCls = stat !== undefined && stat !== null && base !== undefined && stat !== base ? (stat > base ? ' up' : ' dn') : '';
  const art = card?.imagePath;
  return (
    <button
      type="button"
      data-ref={dataRef}
      className={[
        'pc',
        `pc-${size}`,
        `fk-${kind}`,
        pend ? 'pend' : '',
        !card ? 'back' : down ? 'down' : '',
        isDefense(view.pos) ? 'def' : '',
        glow ? `glow-${glow}` : '',
        selected ? 'sel' : '',
        view.disabled ? 'negated' : '',
        onClick ? '' : 'static',
        flash ? 'flash' : '',
        chainNo ? 'in-chain' : '',
      ].join(' ')}
      onClick={onClick}
      onMouseEnter={onHover}
      onFocus={onHover}
      aria-label={card ? `${card.name}${down ? ' (뒷면)' : ''}${view.disabled ? ' (무효)' : ''}` : '뒷면 카드'}
    >
      {view.nameAs && !down && <span className="pc-alias">{nameOf(view.nameAs)}</span>}
      {art && !down ? (
        <span className="pc-face pc-fullart" style={{ backgroundImage: `url(${art})` }}>
          {stat !== null && stat !== undefined && (statCls || size === 'md') && <span className={`pc-stat pill${statCls}`}>{stat}</span>}
          {view.overlays?.length ? <span className="pc-ov">{view.overlays.length}</span> : null}
        </span>
      ) : (
      <span className="pc-face">
        {card ? (
          <>
            <span className="pc-art" style={art ? { backgroundImage: `url(${art})` } : undefined}>
              {!art && <span className="pc-theme">{card.theme}</span>}
            </span>
            <span className={`pc-name${nameFit(card.name).two ? ' two' : ''}`} style={{ ['--nf' as string]: nameFit(card.name).f }}>
              {card.name}
            </span>
            {stars && <span className="pc-star">{stars}</span>}
            {isLink && card.linkMarkers && size !== 'sm' && (
              <span className="pc-link">
                <LinkMarkers markers={card.linkMarkers} size="sm" />
              </span>
            )}
            {view.scaleL !== undefined && <span className="pc-scale">{view.scaleL}</span>}
            {card.types.includes('monster') && (
              <span className="pc-stat">
                <b className={showDef ? 'off' : `on${statCls && !showDef ? statCls : ''}`}>{view.atk ?? card.atk ?? '?'}</b>
                {!isLink && (
                  <>
                    <i>/</i>
                    <b className={showDef ? `on${statCls}` : 'off'}>{view.def ?? card.def ?? '?'}</b>
                  </>
                )}
              </span>
            )}
            {view.overlays?.length ? <span className="pc-ov">{view.overlays.length}</span> : null}
            {down && <span className="pc-downmark">뒷면</span>}
          </>
        ) : null}
      </span>
      )}
      {view.disabled && (
        <span className="pc-neg" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="9" />
            <line x1="5.6" y1="5.6" x2="18.4" y2="18.4" />
          </svg>
        </span>
      )}
      {chainNo ? <span className="pc-chain">{chainNo}</span> : null}
    </button>
  );
}

/* ───────────── 듀얼 화면 ───────────── */
/** 카드 이름이 이름 칸에 다 들어가게: 글자 폭을 어림해 글자 크기(카드 폭 대비)를 정하고, 너무 길면 두 줄로 */
const nameFitCache = new Map<string, { f: number; two: boolean }>();
function nameFit(name: string): { f: number; two: boolean } {
  const hit = nameFitCache.get(name);
  if (hit) return hit;
  let u = 0;
  for (const ch of name) u += /[\u3131-\uD7A3\u4E00-\u9FFF]/.test(ch) ? 1 : ch === ' ' ? 0.3 : /[•·]/.test(ch) ? 0.45 : 0.62;
  const r = u <= 7.6 ? { f: Math.min(0.125, 0.9 / u), two: false } : { f: Math.min(0.11, 1.72 / u), two: true };
  nameFitCache.set(name, r);
  return r;
}

/** 페이즈 바에 띄울 이름 (엔진 페이즈 값 → 한국어, 영어 작은 글씨) */
const PHASE_BAR: Record<number, [string, string]> = {
  0x04: ['메인 페이즈 1', 'MAIN PHASE 1'],
  0x08: ['배틀 페이즈', 'BATTLE PHASE'],
  0x100: ['메인 페이즈 2', 'MAIN PHASE 2'],
  0x200: ['엔드 페이즈', 'END PHASE'],
};

/** 체인 확인 방식 버튼: 자동 → 켜기 → 끄기 순서로 돈다 */
const CHAIN_MODES: Record<ChainMode, { key: string; label: string; next: ChainMode; tip: string }> = {
  'when-possible': { key: 'auto', label: '자동', next: 'always', tip: '체인할 수 있는 카드가 있을 때만 묻습니다' },
  always: { key: 'on', label: '켜기', next: 'auto', tip: '상대가 무엇을 하든 매번 체인할지 묻습니다' },
  auto: { key: 'off', label: '끄기', next: 'when-possible', tip: '체인할지 묻지 않고 넘깁니다' },
};

/** 초 → m:ss */
function clockText(sec: number): string {
  const t = Math.ceil(sec);
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
}

export function DuelScreen({
  ctl,
  onExit,
  anim = 'normal',
  autoPlace = false,
  chainMode = 'when-possible',
  onChainMode,
  myField = 'normal',
}: {
  ctl: DuelController;
  onExit: () => void;
  anim?: AnimSpeed;
  autoPlace?: boolean;
  chainMode?: ChainMode;
  onChainMode?: (m: ChainMode) => void;
  /** 내 쪽 필드 꾸미기 (업적 보상) */
  myField?: 'normal' | 'bs';
}) {
  const s = useSyncExternalStore(ctl.subscribe, ctl.get);
  const st = s.st;
  // 필드 꾸미기: 온라인은 서버가 알려 준 두 사람 것, 그 밖엔 내 쪽만
  const fieldOf = (seat: Seat, top: boolean): 'normal' | 'bs' => (s.fields ? s.fields[seat] : top ? 'normal' : myField);
  // 체인 확인 방식: 화면을 열 때 지금 설정을 듀얼에 알리고(온라인은 서버로), 듀얼 중에도 바꿀 수 있다
  useEffect(() => {
    ctl.setChainMode?.(chainMode);
  }, [ctl, chainMode, s.mode === 'online' && s.online]);
  const [detail, setDetail] = useState<number | null>(null);
  /** 아래 행동 창: 고른 카드의 행동, 또는 엑스트라 덱에서 소환할 수 있는 몬스터 목록 */
  const [dock, setDock] = useState<{ key: string; actions: MenuAction[]; code: number } | { tray: 'extra'; seat: Seat } | null>(null);
  /** 오른쪽 세로 창: 묘지 / 제외 / 엑스트라 덱 */
  const [panel, setPanel] = useState<{ seat: Seat; which: 'grave' | 'banished' | 'extra' | 'deck' } | null>(null);
  const [flashKeys, setFlashKeys] = useState<string[]>([]);
  const chainLinks = useRef<ChainLink[]>([]);
  const curFx = useRef<Fx | null>(null);
  // 사건을 읽어 가며 따라가는 '지금 턴의 주인' (한 묶음 안에 턴이 바뀌어도 페이즈 바 색이 맞게)
  const turnSeat = useRef<Seat>(0);
  const turnSeatInit = useRef(false);
  // 체인 링크 하나를 처리하는 동안 모아 둔 일 (그 링크가 걷힐 때 한꺼번에)
  const solvingRun = useRef<(() => void)[] | null>(null);
  const solvingFill = useRef<Fx[] | null>(null);
  const solvingFrom = useRef(0);
  const [picks, setPicks] = useState<number[]>([]);
  const [zonePicks, setZonePicks] = useState<CardRef[]>([]);
  const [reveal, setReveal] = useState<Extract<DuelEvent, { t: 'reveal' }> | null>(null);
  const [fx, setFx] = useState<Fx | null>(null);
  // 연출 중에 보여 줄 필드 (없으면 지금 상태)
  const [fxView, setFxView] = useState<DuelView | null>(null);
  // 체인이 쌓이고 처리되는 연출 중에는 아무것도 고를 수 없다 (카드 정보 보기만)
  const chainBusy = !!fx && (fx.k === 'act' || fx.k === 'chain' || fx.k === 'resolve' || fx.k === 'resolved' || fx.k === 'negated' || fx.k === 'lunge' || fx.k === 'hit' || fx.k === 'break');
  const [floats, setFloats] = useState<{ id: number; seat: Seat; text: string; kind: 'dmg' | 'heal' }[]>([]);
  /** 공격 모션: 공격하는 카드가 직접 날아가 부딪힌다 */
  const [ghosts, setGhosts] = useState<Ghost[]>([]);
  // 드로우: 덱에서 패로 날아가는 카드, 그리고 도착할 때까지 숨겨 둘 패 자리
  const [draws, setDraws] = useState<{ id: number; code: number; mine: boolean; x1: number; y1: number; x2: number; y2: number; delay: number; w: number; s0: number }[]>([]);
  const [incoming, setIncoming] = useState<{ seat: Seat; from: number; until: number; base: number; wait?: boolean }[]>([]);
  // 표시 형식이 바뀔 때 카드 위에 잠깐 뜨는 방패 / 칼
  const [pops, setPops] = useState<{ id: number; to: 'atk' | 'def'; x: number; y: number; mine: boolean }[]>([]);
  const [lunge, setLunge] = useState<{ id: number; key: string; code: number; x1: number; y1: number; x2: number; y2: number; w: number; def: boolean } | null>(null);
  const [phaseOpen, setPhaseOpen] = useState(false);
  const [logOpen, setLogOpen] = useState(false);
  // 휴대폰: 카드 정보·기록 창을 열고 닫는다
  const [infoOpen, setInfoOpen] = useState(false);
  const [now, setNow] = useState(Date.now());
  const arenaRef = useRef<HTMLDivElement>(null);
  // 튜토리얼: 지금 눌러야 할 카드·버튼을 반짝이게 (화면이 다시 그려질 때마다 다시 붙인다)
  const tut = s.tutorial;
  useLayoutEffect(() => {
    document.querySelectorAll('.tut-hi').forEach((el) => el.classList.remove('tut-hi'));
    if (!tut || !tut.say || tut.free) return;
    const mark = (el: Element | null) => el?.classList.add('tut-hi');
    for (const k of tut.targets) {
      if (k === 'extra-pile') mark(document.querySelector('[data-pile="0:extra"]'));
      else document.querySelectorAll(`[data-ref="${k}"] , [data-pref="${k}"]`).forEach(mark);
    }
    if (tut.codes.length) document.querySelectorAll('.pick[data-pcode], .xtray-card[data-pcode]').forEach((el) => {
      if (tut.codes.includes(Number(el.getAttribute('data-pcode')))) mark(el);
    });
    if (tut.expect) {
      document.querySelectorAll('[data-ans]').forEach((el) => {
        if (el.getAttribute('data-ans') === tut.expect) mark(el);
      });
      const ex = JSON.parse(tut.expect) as Answer;
      if ('phase' in ex) mark(document.querySelector('.phase-btn'));
      if (ex.kind === 'select' || ex.kind === 'sum') document.querySelectorAll('[data-ans-select]').forEach(mark);
    }
  });
  const queue = useRef<Fx[]>([]);
  const playing = useRef(false);
  const seenSt = useRef<unknown>(null);
  const logRef = useRef<HTMLOListElement>(null);
  const prompt = st?.prompt ?? null;
  const speed = SPEED[anim];

  useEffect(() => {
    setPicks([]);
    setZonePicks([]);
    setDock(null);
    setPhaseOpen(false);
  }, [prompt?.id]);
  useEffect(() => {
    if (!chainBusy) return;
    setDock(null);
    setPhaseOpen(false);
  }, [chainBusy]);

  // 연출 큐: 한 번에 하나씩 보여 준다
  const fxTimer = useRef<number>(0);
  const lastAct = useRef(0);
  const collapsed = useRef(false);
  // 끌어서 공격
  const [drag, setDrag] = useState<{ key: string; i: number; direct: boolean; x0: number; y0: number; px: number; py: number; x: number; y: number; moved: boolean; over: string | null } | null>(null);
  const pendingAtk = useRef<string | null>(null);
  const suppressClick = useRef(false);
  const pendingFinish = useRef<{ key: string; code: number; def: boolean } | null>(null);
  const playNext = useCallback(() => {
    window.clearTimeout(fxTimer.current);
    const next = queue.current.shift();
    if (!next) {
      playing.current = false;
      setFx(null);
      setFxView(null);
      // 연출이 다 끝났는데 아직 기다리는 패 자리가 있으면 (연출이 버려진 경우) 그냥 보여 준다
      setIncoming((x) => x.filter((y) => !y.wait));
      return;
    }
    playing.current = true;
    setFx(next);
    // 이 연출에 찍힌 필드가 없으면, 뒤에 기다리는 연출의 (더 이른) 필드를 보여 준다. 최종 상태가 먼저 보였다가 되돌아가지 않게
    setFxView(next.view ?? queue.current.find((f) => f.view)?.view ?? null);
    curFx.current = next;
    next.run?.forEach((f) => f());
    fxTimer.current = window.setTimeout(playNext, next.k === 'collapse' ? next.ms : next.k === 'draw' ? next.ms * speed : FX_MS[next.k] * speed);
  }, [speed]);
  const bosses = useBosses();
  useEffect(() => preloadBossArt(), []);

  const me = s.seat;
  useLayoutEffect(() => {
    if (!st || seenSt.current === st) return;
    seenSt.current = st;
    const flash = (k: string) => {
      setFlashKeys((f) => [...f, k]);
      window.setTimeout(() => setFlashKeys((f) => f.filter((x) => x !== k)), 900);
    };
    const bossAfter: Fx[] = [];
    let floatDelay = 0;
    let graveOrder = 0;
    let sawAttack = false;
    let drawOrder = 0;
    if (!turnSeatInit.current) {
      turnSeatInit.current = true;
      turnSeat.current = st.view.turnPlayer;
    }
    // 지금 처리 중인 전투: 박치기 연출, 대미지(hit), 파괴(break) 때 할 일
    let battle: { lunge: Fx; view?: DuelView } | null = null;
    let battleHit: (() => void)[] | null = null;
    let battleBreak: (() => void)[] | null = null;
    const closeBattle = () => {
      if (!battle) return;
      // 대미지 장면: 필드는 아직 공격 때 모습이지만 LP는 깎인 값으로
      const hv = battle.view ? { ...battle.view, players: battle.view.players.map((p, i) => ({ ...p, lp: st.view.players[i].lp })) as typeof battle.view.players } : undefined;
      queue.current.push({ k: 'hit', view: hv, run: [...battleHit!, () => shake(false, 0)] });
      if (battleBreak!.length) queue.current.push({ k: 'break', run: battleBreak! });
      battle = battleHit = battleBreak = null;
    };
    for (const ev of st.events) {
      // 전투가 끝나는 지점 (다음 공격, 페이즈, 효과 발동 등) 에서 전투 연출을 마무리한다
      if (battle && (ev.t === 'attack' || ev.t === 'phase' || ev.t === 'turn' || ev.t === 'activate' || ev.t === 'summon' || ev.t === 'draw')) closeBattle();
      // 효과음 (연출을 꺼도 소리는 난다)
      if (ev.t === 'summon') {
        // 에이스나 엑스트라 덱 몬스터가 나오면 배경음을 긴박한 곡으로 (듀얼이 끝날 때까지)
        if ((bosses?.has(ev.code) && ev.how !== 'flip') || (ev.how === 'special' && isExtraType(cardOf(ev.code)))) setBgm('tense');
        if (bosses?.has(ev.code) && ev.how !== 'flip') sfx.boss();
        else if (ev.how === 'pendulum' || (ev.how === 'special' && isExtraType(cardOf(ev.code)))) sfx.xsummon();
        else sfx.summon();
      } else if (ev.t === 'activate' && !speed) ev.n >= 2 ? sfx.chain(ev.n) : sfx.activate();
      else if (ev.t === 'solving' && !speed) sfx.resolve();
      else if (ev.t === 'negated' && !speed) sfx.negate();
      else if (ev.t === 'attack' && !speed) sfx.attack();
      else if (ev.t === 'damage') {
        const amt = ev.amount;
        if (battleHit) battleHit.push(() => sfx.damage(amt));
        else sfx.damage(amt);
      }
      else if (ev.t === 'recover') sfx.heal();
      else if (ev.t === 'turn') sfx.turn(ev.seat === me);
      else if (ev.t === 'phase') {
        sfx.phase();
        // 드로우·스탠바이는 드로우 연출과 겹치니 빼고, 메인1·배틀·메인2·엔드만
        const ph = PHASE_BAR[ev.phase];
        if (speed && ph) queue.current.push({ k: 'phase', name: ph[0], en: ph[1], mine: turnSeat.current === me });
      }
      if (ev.t === 'reveal') {
        setReveal(ev);
        const r = ev;
        window.setTimeout(() => setReveal((x) => (x === r ? null : x)), 4000);
      } else if (ev.t === 'damage' || ev.t === 'recover') {
        const id = Math.random();
        const e = ev;
        const show = () => {
          setFloats((f) => [...f, { id, seat: e.seat, text: `${e.t === 'damage' ? '−' : '+'}${e.amount}`, kind: e.t === 'damage' ? 'dmg' : 'heal' }]);
          window.setTimeout(() => setFloats((f) => f.filter((x) => x.id !== id)), 1600);
        };
        // 전투 대미지는 박치기가 끝난 뒤에, 끝내기 연출 중이면 공격이 꽂힌 뒤에
        if (battleHit) battleHit.push(show);
        else window.setTimeout(show, floatDelay);
      } else if (ev.t === 'attack') {
        sawAttack = true;
        const atk = st.view.players[ev.from.c].mzone[ev.from.s];
        // 에이스가 끝내기 공격을 할 것 같으면 데미지 계산 때까지 기다렸다가 전용 연출
        if (atk && FINISHERS[atk.code] && speed && lethalNow(st.view, ev.from, ev.to)) pendingFinish.current = { key: refKey(ev.from), code: atk.code, def: isDefense(atk.pos) };
        else if (speed) {
          // 박치기 → 대미지 → 파괴 순서로. 박치기하는 동안 필드는 공격 선언 때 모습
          const e = ev;
          const before = e.view?.players[e.from.c].mzone[e.from.s] ?? atk;
          const lungeFx: Fx = { k: 'lunge', view: e.view, run: [() => sfx.attack(), () => showLunge(e.from, e.to, before?.code ?? 0, !!before && isDefense(before.pos))] };
          queue.current.push(lungeFx);
          battle = { lunge: lungeFx, view: e.view };
          battleHit = [];
          battleBreak = [];
        } else showLunge(ev.from, ev.to, atk?.code ?? 0, !!atk && isDefense(atk.pos));
      } else if (ev.t === 'draw') {
        const e = ev;
        if (!speed) sfx.draw(e.seat === me);
        else {
          // 드로우는 연출 차례에 맞춰 날아온다. 그때까지 새 패 자리는 비워 둔다
          const handLen = st.view.players[e.seat].hand.length;
          const from = Math.max(0, handLen - e.codes.length);
          setIncoming((x) => [...x.filter((y) => y.seat !== e.seat), { seat: e.seat, from, until: handLen, base: 0, wait: true }]);
          const last = queue.current.at(-1);
          const set = { seat: e.seat, codes: e.codes, handLen };
          if (last && last.k === 'draw' && !last.sets.some((x) => x.seat === e.seat)) {
            last.sets.push(set);
            last.ms = Math.max(last.ms, e.codes.length * 140 + 760);
          } else queue.current.push({ k: 'draw', sets: [set], ms: e.codes.length * 140 + 760, run: [] });
          const fx = queue.current.at(-1) as Extract<Fx, { k: 'draw' }>;
          fx.run = fx.sets.map((x) => () => drawFly(x.seat, x.codes, x.handLen, 0));
        }
      } else if (ev.t === 'pos') {
        const e = ev;
        if (!speed) e.to === 'def' ? sfx.guard() : sfx.blade();
        else {
          const pop = () => posPop(e.ref, e.to, e.seat);
          // 체인 처리 중이면 그 링크가 걷힐 때, 공격을 받아 뒤집힌 거면 공격이 꽂힐 즈음
          if (solvingRun.current) solvingRun.current.push(pop);
          else if (battle) battle.lunge.run!.push(() => window.setTimeout(pop, 420));
          else if (sawAttack) window.setTimeout(pop, 420);
          else pop();
        }
      } else if (ev.t === 'toGrave') {
        if (speed) {
          const e = ev;
          const fly = () => graveFly(e.code, e.from, e.seat, e.destroyed, graveOrder++, e.pile ?? 'grave');
          // 체인 처리 중에 묘지로 간 카드는 그 링크가 걷힐 때 날아간다
          if (solvingRun.current) solvingRun.current.push(fly);
          else if (battleBreak) battleBreak.push(fly);
          else fly();
        }
      } else if (ev.t === 'battle') {
        const p = pendingFinish.current;
        if (p && p.key === refKey(ev.from)) {
          pendingFinish.current = null;
          const later = st.events.slice(st.events.indexOf(ev) + 1);
          const hit = later.some((e) => e.t === 'damage' && e.seat !== ev.from.c);
          const lethal = hit ? !!st.result && st.result.winner === ev.from.c : lethalNow(st.view, ev.from, ev.to);
          if (lethal) {
            queue.current.push({ k: 'finish', code: p.code, seat: ev.from.c, style: FINISHERS[p.code], from: ev.from, to: ev.to });
            sfx.finish(FINISHERS[p.code]);
            floatDelay = FX_MS.finish * speed * 0.7;
            const hitAt = { dh: 0.6, hgb: 0.68, bs: 0.58 }[FINISHERS[p.code]];
            // 대기 중인 연출이 있으면 그만큼 늦게 흔든다
            const ahead = queue.current.slice(0, -1).reduce((a, f) => a + FX_MS[f.k] * speed, 0) + (playing.current ? 600 : 0);
            shake(true, ahead + FX_MS.finish * speed * hitAt);
          } else showLunge(ev.from, ev.to, p.code, p.def);
        }
      }
      if (ev.t === 'activate') {
        // 발동한 카드는 언제나 필드에서 반짝인다. 체인 2부터는 체인이 쌓이는 연출
        chainLinks.current = [...chainLinks.current.slice(0, ev.n - 1), { code: ev.code, seat: ev.seat, desc: ev.desc, ref: ev.ref }];
        flash(refKey(ev.ref));
        const n = ev.n;
        if (speed) queue.current.push(n >= 2 ? { k: 'chain', links: chainLinks.current.slice(), view: ev.view, run: [() => sfx.chain(n)] } : { k: 'act', link: chainLinks.current[0], n: 1, view: ev.view, run: [() => sfx.activate()] });
      } else if (ev.t === 'negated') {
        const links = chainLinks.current;
        // 무효가 된 링크에 표시만 해 두고, 그 링크를 처리할 차례에 무효 장면을 보여 준다
        if (links[ev.n - 1]) links[ev.n - 1] = { ...links[ev.n - 1], negated: true };
        if (speed && links.length < 2) queue.current.push({ k: 'negated', n: ev.n, run: [() => sfx.negate()] });
      } else if (ev.t === 'solving') {
        const links = chainLinks.current;
        const l = links[ev.n - 1];
        if (l) flash(refKey(l.ref));
        if (speed) {
          // 처리 시작: 체인이 여러 개면 지금 처리하는 링크를 가운데에 보여 준다. 필드는 아직 처리 전 모습
          const neg = !!links[ev.n - 1]?.negated;
          if (links.length >= 2) queue.current.push({ k: 'resolve', links: links.slice(0, ev.n), n: ev.n, negated: neg, view: ev.view, run: [neg ? () => sfx.negate() : () => sfx.resolve()] });
          solvingRun.current = [];
          solvingFill.current = [];
          solvingFrom.current = queue.current.length;
        }
      } else if (ev.t === 'solved') {
        if (speed && solvingRun.current) {
          const links = chainLinks.current;
          // 처리 중에 끼어든 연출(엑스트라 덱 소환 등)은 처리가 끝난 필드를 보여 준다
          for (const f of queue.current.slice(solvingFrom.current)) if (f.k !== 'resolve') f.view ??= ev.view;
          queue.current.push({ k: 'resolved', links: links.slice(0, ev.n), n: ev.n, view: ev.view, run: solvingRun.current });
        }
        solvingRun.current = null;
        solvingFill.current = null;
      } else if (ev.t === 'chainEnd') chainLinks.current = [];
      if (!speed) continue;
      if (ev.t === 'summon') {
        const boss = bosses?.get(ev.code);
        const how = summonWord(cardOf(ev.code), ev.how);
        if (ev.how === 'pendulum') {
          // 같은 펜듈럼 소환으로 나온 몬스터는 한 연출로 묶는다. 에이스는 그 뒤에 따로
          const last = queue.current.at(-1);
          if (last && last.k === 'psummon' && last.seat === ev.seat) last.codes.push(ev.code);
          else {
            const sz = st.view.players[ev.seat].szone;
            const sc = (c: CardView | null) => (c && c.code && c.scaleL !== undefined ? { code: c.code, scale: c.scaleL } : null);
            queue.current.push({ k: 'psummon', seat: ev.seat, codes: [ev.code], scales: [sc(sz[0]), sc(sz[4])] });
          }
          if (boss) bossAfter.push({ k: 'boss', code: ev.code, seat: ev.seat, how });
        } else if (boss && ev.how !== 'flip') queue.current.push({ k: 'boss', code: ev.code, seat: ev.seat, how });
        else if (ev.how === 'special' && isExtraType(cardOf(ev.code))) queue.current.push({ k: 'xsummon', code: ev.code, seat: ev.seat });
      } else if (ev.t === 'turn') {
        // 새 턴이 오면 밀린 연출은 버린다
        turnSeat.current = ev.seat;
        queue.current = [...queue.current.filter((f) => f.k === 'draw' || f.k === 'lunge' || f.k === 'hit' || f.k === 'break' || f.k === 'phase'), { k: 'turn', turn: ev.turn, mine: ev.seat === me }];
      }
    }
    closeBattle();
    queue.current.push(...bossAfter);
    if (queue.current.length > 40) queue.current = queue.current.slice(-40);
    // 승패가 났으면 (데미지·끝내기 연출 다음에) 진 쪽 카드가 부서지고 나서 결과 화면
    if (st.result && !collapsed.current && speed) {
      collapsed.current = true;
      const losers: Seat[] = st.result.winner === null ? [0, 1] : [(1 - st.result.winner) as Seat];
      const n = losers.reduce<number>((a, l) => a + st.view.players[l].mzone.filter(Boolean).length + st.view.players[l].szone.filter(Boolean).length + st.view.players[l].hand.length, 0);
      queue.current.push({ k: 'collapse', losers, ms: 500 + n * 160 + 1100 });
    }
    if (!playing.current && queue.current.length) playNext();
    // 이미 다른 연출이 돌고 있고 그 연출에 찍힌 필드가 없으면, 새로 쌓인 연출 직전 모습으로 붙잡아 둔다
    else if (playing.current && !curFx.current?.view) {
      const pending = queue.current.find((f) => f.view)?.view;
      if (pending) setFxView(pending);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [st]);

  // 승패 소리
  const resultWinner = st?.result && !fx ? st.result.winner : undefined;
  useEffect(() => {
    if (resultWinner === undefined) return;
    if (resultWinner === me || (s.mode === 'local' && resultWinner !== null)) sfx.win();
    else sfx.lose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resultWinner]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [st?.log.length, logOpen]);
  const ticking = !!s.deadline || s.clock?.running != null || !!s.away?.some((x) => x !== null);
  useEffect(() => {
    if (!ticking) return;
    const t = window.setInterval(() => setNow(Date.now()), 250);
    return () => window.clearInterval(t);
  }, [ticking]);
  // 내 듀얼 시간이 10초 이하로 남으면 초마다 째깍
  const lastTick = useRef(-1);
  useEffect(() => {
    const c = s.clock;
    if (!c || c.running !== s.seat || st?.result) return;
    const sec = Math.ceil((c.left[c.running] - Math.max(0, now - c.at - (c.wait ?? 0))) / 1000);
    if (sec <= 10 && sec > 0 && sec !== lastTick.current) {
      lastTick.current = sec;
      sfx.tick(sec <= 3);
    }
  }, [now, s.clock, s.seat, st?.result]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDock(null);
        setPanel(null);
        setPhaseOpen(false);
        setReveal(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  /** 드로우: 덱에서 한 장씩 패의 제자리로 날아간다. 내 카드는 날아가며 앞면으로 뒤집힌다 */
  function drawFly(seat: Seat, codes: number[], handLen: number, order: number) {
    const n = codes.length;
    const from = Math.max(0, handLen - n);
    const base = order * 140;
    setIncoming((x) => [...x.filter((y) => y.seat !== seat), { seat, from, until: handLen, base }]);
    requestAnimationFrame(() => {
      const arena = arenaRef.current;
      const deck = arena?.querySelector(`[data-pile="${seat}:deck"]`);
      if (!arena || !deck) return;
      const box = arena.getBoundingClientRect();
      const a = deck.getBoundingClientRect();
      const slots = arena.querySelectorAll(seat === me ? '.my-hand .hand-slot' : '.opp-hand .opp-slot');
      const hand = arena.querySelector(seat === me ? '.my-hand' : '.opp-hand')?.getBoundingClientRect();
      const items = codes.map((code, k) => {
        const r = slots[from + k]?.getBoundingClientRect() ?? hand;
        const delay = base + k * 140;
        window.setTimeout(() => sfx.draw(seat === me), delay);
        // 날아가는 카드는 패 카드 크기로 그리고, 덱 크기에서 시작해 커지며 날아간다
        const w = (slots[from + k]?.querySelector('.pc') as HTMLElement | null)?.getBoundingClientRect().width ?? a.width;
        return {
          id: Math.random(),
          code,
          mine: seat === me,
          delay,
          w,
          s0: Math.min(1, a.width / Math.max(1, w)),
          x1: a.left + a.width / 2 - box.left,
          y1: a.top + a.height / 2 - box.top,
          x2: r ? r.left + r.width / 2 - box.left : a.left - box.left,
          y2: r ? r.top + r.height / 2 - box.top : a.top - box.top,
        };
      });
      setDraws((d) => [...d, ...items]);
      const end = base + n * 140 + 760;
      window.setTimeout(() => {
        const ids = new Set(items.map((i) => i.id));
        setDraws((d) => d.filter((x) => !ids.has(x.id)));
        setIncoming((x) => x.filter((y) => !(y.seat === seat && y.from === from)));
      }, end);
    });
  }

  /** 표시 형식 변경: 그 카드 위에 방패(수비) 또는 칼(공격)이 소리와 함께 뜬다 */
  function posPop(ref: CardRef, to: 'atk' | 'def', seat: Seat) {
    to === 'def' ? sfx.guard() : sfx.blade();
    requestAnimationFrame(() => {
      const arena = arenaRef.current;
      const el = arena?.querySelector(`[data-ref="${refKey(ref)}"]`);
      if (!arena || !el) return;
      const box = arena.getBoundingClientRect();
      const r = el.getBoundingClientRect();
      const id = Math.random();
      setPops((p) => [...p, { id, to, x: r.left + r.width / 2 - box.left, y: r.top + r.height / 2 - box.top, mine: seat === me }]);
      window.setTimeout(() => setPops((p) => p.filter((x) => x.id !== id)), 1200);
    });
  }

  /** 묘지로 가는 카드: 나온 자리에서 묘지까지 날아가 사라진다 */
  function graveFly(code: number, from: CardRef, seat: Seat, destroyed: boolean, order: number, pile: 'grave' | 'banished' | 'extra' = 'grave') {
    requestAnimationFrame(() => {
      const arena = arenaRef.current;
      if (!arena) return;
      const box = arena.getBoundingClientRect();
      const l = from.l & ~LOC.OVERLAY;
      const fromEl =
        l & (LOC.MZONE | LOC.SZONE | LOC.FZONE | LOC.PZONE)
          ? arena.querySelector(`[data-ref="${refKey(from.l & LOC.OVERLAY ? { c: from.c, l: LOC.MZONE, s: from.s } : from)}"]`)
          : l & LOC.HAND
            ? arena.querySelector(from.c === me ? '.my-hand' : '.opp-hand')
            : l & LOC.DECK
              ? arena.querySelector(`[data-pile="${from.c}:deck"]`)
              : l & LOC.EXTRA
                ? arena.querySelector(`[data-pile="${from.c}:extra"]`)
                : null;
      const toEl = arena.querySelector(`[data-pile="${seat}:${pile}"]`);
      const a = fromEl?.getBoundingClientRect();
      const b = toEl?.getBoundingClientRect();
      if (!a || !b) return;
      const id = Math.random();
      const delay = order * 110;
      setGhosts((g) => [
        ...g,
        { id, code, destroyed, pile, delay, x1: a.left + a.width / 2 - box.left, y1: a.top + a.height / 2 - box.top, x2: b.left + b.width / 2 - box.left, y2: b.top + b.height / 2 - box.top },
      ]);
      window.setTimeout(() => sfx.toGrave(destroyed), delay + (destroyed ? 120 : 0));
      void pile;
      window.setTimeout(() => setGhosts((g) => g.filter((x) => x.id !== id)), delay + 1300);
    });
  }

  /** 필드를 흔든다 (공격이 꽂힐 때) */
  function shake(big: boolean, delay: number) {
    window.setTimeout(() => {
      const el = arenaRef.current?.querySelector('.board-wrap');
      if (!el) return;
      const cls = big ? 'shake-big' : 'shake';
      el.classList.remove('shake', 'shake-big');
      void (el as HTMLElement).offsetWidth;
      el.classList.add(cls);
      window.setTimeout(() => el.classList.remove(cls), big ? 700 : 400);
    }, delay);
  }

  /** 이 공격으로 상대 LP가 0이 되는지 (지금 보이는 공격력·LP 기준) */
  function lethalNow(view: DuelView, from: CardRef, to: CardRef | null): boolean {
    const a = view.players[from.c].mzone[from.s];
    if (!a || a.atk === undefined) return false;
    const lp = view.players[(1 - from.c) as Seat].lp;
    if (!to) return a.atk >= lp;
    const t = view.players[to.c].mzone[to.s];
    if (!t || isDefense(t.pos) || t.atk === undefined) return false;
    return a.atk - t.atk >= lp;
  }

  function showLunge(from: CardRef, to: CardRef | null, code: number, def: boolean) {
    window.requestAnimationFrame(() => {
      const arena = arenaRef.current;
      if (!arena) return;
      const box = arena.getBoundingClientRect();
      const fromKey = refKey(from);
      const a = arena.querySelector(`[data-ref="${fromKey}"]`)?.getBoundingClientRect();
      // 직접 공격은 상대의 패(플레이어 자리)를 향한다
      const b = (to ? arena.querySelector(`[data-ref="${refKey(to)}"]`) : arena.querySelector(from.c === me ? '.opp-hand' : '.my-hand'))?.getBoundingClientRect();
      if (!a || !b) return;
      const id = Math.random();
      setLunge({
        id,
        key: fromKey,
        code,
        def,
        w: def ? a.height : a.width,
        x1: a.left + a.width / 2 - box.left,
        y1: a.top + a.height / 2 - box.top,
        x2: b.left + b.width / 2 - box.left,
        y2: b.top + b.height / 2 - box.top,
      });
      window.setTimeout(() => setLunge((x) => (x?.id === id ? null : x)), 900);
      shake(false, 360);
    });
  }

  const send = (a: Answer) => {
    if (!prompt) return;
    // 무엇을 소환·발동했는지 기억 (싱크로 레벨, 의식 릴리스 합계를 보여 주려고)
    if (a.kind === 'idle' && 'i' in a && prompt.kind === 'idle') lastAct.current = prompt.actions.find((x) => x.i === a.i)?.card.code ?? 0;
    if (a.kind === 'select' && a.picks && prompt.kind === 'select') {
      const ex = a.picks.map((i) => prompt.cards[i]).find((c) => c && c.ref.l & LOC.EXTRA && !(c.ref.l & LOC.OVERLAY));
      if (ex) lastAct.current = ex.code;
    }
    setDock(null);
    setPhaseOpen(false);
    ctl.respond(a, prompt.id);
  };

  // 카드별로 지금 할 수 있는 행동
  const actionsByKey = useMemo(() => {
    const m = new Map<string, MenuAction[]>();
    if (!prompt) return m;
    const add = (pc: PromptCard, a: MenuAction) => {
      const k = refKey(pc.ref);
      m.set(k, [...(m.get(k) ?? []), a]);
    };
    if (prompt.kind === 'idle')
      for (const a of prompt.actions) add(a.card, { label: a.act === 'activate' ? `발동${a.card.desc ? ` · ${a.card.desc}` : ''}` : a.act === 'spsummon' && a.card.ref.l & (LOC.SZONE | LOC.PZONE) ? '펜듈럼 소환' : ACT_LABEL[a.act], answer: { kind: 'idle', i: a.i } });
    if (prompt.kind === 'battle')
      for (const a of prompt.actions)
        add(a.card, { label: a.act === 'attack' ? (a.direct ? '직접 공격' : '공격') : `발동${a.card.desc ? ` · ${a.card.desc}` : ''}`, answer: { kind: 'battle', i: a.i } });
    if (prompt.kind === 'chain')
      for (const o of prompt.options) add(o.card, { label: `발동${o.card.desc ? ` · ${o.card.desc}` : ''}`, answer: { kind: 'chain', i: o.i } });
    const rank = (a: MenuAction) => (a.label.startsWith('발동') ? 0 : /소환|공격/.test(a.label) ? 1 : a.label === '세트' ? 2 : 3);
    for (const [k, list] of m) m.set(k, [...list].sort((x, y) => rank(x) - rank(y)));
    return m;
  }, [prompt]);

  // 설정에서 '자동'을 고른 경우에만 놓을 자리를 자동으로 정한다. 링크 마커나 엑스트라 몬스터 존 때문에 자리가 중요할 때는 항상 직접 고른다
  useEffect(() => {
    if (!autoPlace || !prompt || prompt.kind !== 'place' || prompt.disable || prompt.count !== 1 || s.cover) return;
    const zs = prompt.zones;
    const allST = zs.every((z) => z.c === prompt.player && z.l === LOC.SZONE && z.s < 5);
    const allMain = zs.every((z) => z.c === prompt.player && z.l === LOC.MZONE && z.s < 5);
    const hasLink = (st?.view.players ?? []).some((pl) => pl.mzone.some((c) => c && cardOf(c.code)?.types.includes('link')));
    if (!(allST || (allMain && !hasLink))) return;
    const order = [2, 1, 3, 0, 4];
    const pick = order.map((i) => zs.find((z) => z.s === i)).find(Boolean) ?? zs[0];
    const t = window.setTimeout(() => ctl.respond({ kind: 'place', zones: [pick] }, prompt.id), 60);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prompt?.id, s.cover]);

  // 필드에서 바로 고르는 선택 (대상 지정 등)
  const fieldPick = useMemo(() => {
    if (!prompt) return null;
    if (prompt.kind === 'select' && prompt.cards.length && prompt.cards.every((c) => onField(c.ref))) return { mode: 'select' as const, cards: prompt.cards };
    if (prompt.kind === 'unselect' && [...prompt.select, ...prompt.unselect].every((c) => onField(c.ref)))
      return { mode: 'unselect' as const, cards: [...prompt.select, ...prompt.unselect] };
    return null;
  }, [prompt]);

  // 소환 소재 고르기면 소재 종류 (링크/엑시즈/싱크로/융합/기타)
  const matKind = useMemo((): MatKind | null => {
    if (!prompt || (prompt.kind !== 'select' && prompt.kind !== 'unselect')) return null;
    // 묘지·제외된 카드를 고르는 건 소환 소재가 아니라 효과 (예: 스카이블루 B ① 묘지의 카드를 소재로)
    const cards = prompt.kind === 'select' ? prompt.cards : [...prompt.unselect, ...prompt.select];
    if (cards.some((c) => c.ref.l & (LOC.GRAVE | LOC.REMOVED | LOC.DECK))) return null;
    return matKindOf(prompt.hint);
  }, [prompt]);
  // 싱크로 소재 / 의식 릴리스: 고른 카드의 레벨 합계와 목표
  const levelInfo = useMemo((): LevelInfo | null => {
    if (!prompt || !st || (prompt.kind !== 'unselect' && prompt.kind !== 'select')) return null;
    const hint = prompt.hint ?? '';
    const lv = (pc: PromptCard) => {
      const v = pc.ref.l & LOC.MZONE && !(pc.ref.l & LOC.OVERLAY) ? st.view.players[pc.ref.c].mzone[pc.ref.s] : null;
      return v?.level ?? cardOf(pc.code)?.level ?? 0;
    };
    const chosen = prompt.kind === 'unselect' ? prompt.unselect : picks.map((i) => prompt.cards[i]).filter(Boolean);
    const cur = chosen.reduce((a, c) => a + lv(c), 0);
    const src = cardOf(lastAct.current);
    if (hint.includes('싱크로 소재')) {
      const target = src && src.types.includes('synchro') ? src.level ?? null : null;
      return { kind: 'synchro', cur, target, atLeast: false, name: target ? src!.name : null };
    }
    if (/릴리스/.test(hint) && src) {
      const m = JSON.stringify(src.texts).match(/레벨의? 합계가 (\d+) 이상/);
      if (m) return { kind: 'ritual', cur, target: Number(m[1]), atLeast: true, name: null };
    }
    return null;
  }, [prompt, st, picks]);
  const matCount = prompt?.kind === 'unselect' ? prompt.unselect.length : prompt?.kind === 'select' ? picks.length : 0;
  const prevMat = useRef(0);
  // 소재를 필드에서 고를 때는 열려 있던 묘지·엑스트라 덱 창을 닫아 필드를 보이게 한다
  useEffect(() => {
    if (matKind && fieldPick) setPanel(null);
  }, [matKind, fieldPick]);
  useEffect(() => {
    if (matKind && matCount > prevMat.current) sfx.material(matCount);
    prevMat.current = matCount;
  }, [matKind, matCount]);

  /** 공격할 수 있는 내 몬스터 → 공격 행동 */
  const attackByKey = useMemo(() => {
    const m = new Map<string, { i: number; direct: boolean }>();
    if (prompt?.kind !== 'battle') return m;
    for (const a of prompt.actions) if (a.act === 'attack') m.set(refKey(a.card.ref), { i: a.i, direct: !!a.direct });
    return m;
  }, [prompt]);

  const startDrag = (e: React.PointerEvent, k: string) => {
    if (chainBusy) return;
    const atk = attackByKey.get(k);
    const box0 = arenaRef.current?.getBoundingClientRect();
    if (!atk || !box0 || e.button > 0) return;
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x0 = r.left + r.width / 2 - box0.left;
    const y0 = r.top + r.height / 2 - box0.top;
    const px = e.clientX;
    const py = e.clientY;
    const oppSeat = (1 - me) as Seat;
    const players = st?.view.players;
    let moved = false;
    setDrag({ key: k, i: atk.i, direct: atk.direct, x0, y0, px, py, x: x0, y: y0, moved: false, over: null });
    const targetAt = (cx: number, cy: number): string | null => {
      const el = document.elementFromPoint(cx, cy) as HTMLElement | null;
      const z = el?.closest('[data-ref]')?.getAttribute('data-ref') ?? null;
      if (z && players && z.startsWith(`${oppSeat}:${LOC.MZONE}:`) && players[oppSeat].mzone[Number(z.split(':')[2])]) return z;
      if (el?.closest('.opp-hand') || el?.closest('.plate-opp')) return 'direct';
      return null;
    };
    const move = (ev: PointerEvent) => {
      const box = arenaRef.current?.getBoundingClientRect();
      if (!box) return;
      moved = moved || Math.hypot(ev.clientX - px, ev.clientY - py) > 14;
      const over = moved ? targetAt(ev.clientX, ev.clientY) : null;
      setDrag((d) => (d ? { ...d, x: ev.clientX - box.left, y: ev.clientY - box.top, moved, over } : d));
    };
    const up = (ev: PointerEvent) => {
      window.removeEventListener('pointermove', move);
      setDrag(null);
      moved = moved || Math.hypot(ev.clientX - px, ev.clientY - py) > 14;
      if (!moved) return; // 그냥 누른 것: 원래 클릭 메뉴
      suppressClick.current = true;
      window.setTimeout(() => (suppressClick.current = false), 0);
      const box = arenaRef.current?.getBoundingClientRect();
      const t = targetAt(ev.clientX, ev.clientY);
      const oppHasMonster = !!players?.[oppSeat].mzone.some(Boolean);
      if (t === 'direct' || (t === null && !oppHasMonster && box && ev.clientY - box.top < y0 - 40)) {
        if (!atk.direct && oppHasMonster) return;
        pendingAtk.current = null;
        send({ kind: 'battle', i: atk.i });
      } else if (t) {
        pendingAtk.current = t;
        send({ kind: 'battle', i: atk.i });
      }
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up, { once: true });
  };

  // 끌어서 고른 공격 대상이 있으면 대상 선택을 자동으로
  useEffect(() => {
    const t = pendingAtk.current;
    if (!t || !prompt) return;
    if (prompt.kind === 'select' && /공격/.test(prompt.hint ?? '')) {
      pendingAtk.current = null;
      const k = prompt.cards.findIndex((c) => refKey(c.ref) === t);
      if (k >= 0) send({ kind: 'select', picks: [k] });
    } else if (prompt.kind !== 'battle') pendingAtk.current = null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prompt?.id]);

  if (!st) return <div className="duel-loading">듀얼을 준비하는 중…</div>;
  // 효과로 카드명이 바뀐 카드(예: BC ③으로 장착)를 보고 있으면 그 사실을 알린다
  const aliased = detail ? st.view.players.flatMap((pl) => [...pl.mzone, ...pl.szone]).find((c) => c && c.code === detail && c.nameAs) : null;
  const detailNote = aliased?.nameAs ? `지금은 카드명이 「${nameOf(aliased.nameAs)}」로 취급됩니다.` : null;

  const opp = (1 - me) as Seat;
  // 체인 연출 중에는 그 순간의 필드를, 끝나면 지금 필드를
  const v = fxView ?? st.view;
  const P = v.players;
  const myTurn = v.turnPlayer === me;
  const clockLeft = (seat: Seat) => {
    const c = s.clock;
    if (!c) return null;
    return Math.max(0, c.left[seat] - (c.running === seat ? Math.max(0, now - c.at - (c.wait ?? 0)) : 0)) / 1000;
  };
  const running = s.clock && !st.result ? s.clock.running : null;
  const remain = s.clock ? (running !== null ? clockLeft(running) : null) : s.deadline ? Math.max(0, (s.deadline - now) / 1000) : null;
  const chainNoByKey = new Map(v.chain.map((c, i) => [refKey(c.ref), i + 1]));

  const pickIndexByKey = new Map<string, number>();
  if (fieldPick) fieldPick.cards.forEach((c, i) => pickIndexByKey.set(refKey(c.ref), i));

  const zoneSelectable = (r: CardRef) => prompt?.kind === 'place' && prompt.zones.some((z) => refKey(z) === refKey(r));
  const zonePicked = (r: CardRef) => zonePicks.some((z) => refKey(z) === refKey(r));
  const clickZone = (r: CardRef) => {
    if (prompt?.kind !== 'place') return;
    const z = prompt.zones.find((x) => refKey(x) === refKey(r));
    if (!z) return;
    const next = zonePicked(r) ? zonePicks.filter((x) => refKey(x) !== refKey(r)) : [...zonePicks, z];
    if (next.length === prompt.count) send({ kind: 'place', zones: next });
    else setZonePicks(next);
  };

  const clickCard = (ref: CardRef, code: number) => {
    if (suppressClick.current) return;
    if (code) setDetail(code);
    // 체인 연출 중에는 카드 정보만 볼 수 있다
    if (chainBusy) return;
    const k = refKey(ref);
    if (fieldPick && pickIndexByKey.has(k)) {
      const i = pickIndexByKey.get(k)!;
      if (prompt?.kind === 'unselect') return send({ kind: 'unselect', i });
      if (prompt?.kind === 'select') {
        if (prompt.max === 1 && prompt.min === 1) return send({ kind: 'select', picks: [i] });
        setPicks((p) => (p.includes(i) ? p.filter((x) => x !== i) : p.length < prompt.max ? [...p, i] : p));
      }
      return;
    }
    const acts = actionsByKey.get(k);
    if (!acts?.length) return setDock(null);
    setDock({ key: k, actions: acts, code });
  };

  const glowFor = (k: string): 'act' | 'chain' | 'pick' | null => {
    if (fieldPick && pickIndexByKey.has(k)) return 'pick';
    if (!actionsByKey.has(k)) return null;
    return prompt?.kind === 'chain' ? 'chain' : 'act';
  };

  const zoneCell = (seat: Seat, l: number, sIdx: number, view: CardView | null, cls = '') => {
    const ref: CardRef = { c: seat, l, s: sIdx };
    const k = refKey(ref);
    const selectable = zoneSelectable(ref);
    const pi = pickIndexByKey.get(k);
    const selected = pi !== undefined && (prompt?.kind === 'unselect' ? pi >= (prompt.select.length ?? 0) : picks.includes(pi));
    return (
      <div
        key={k}
        className={`zone ${cls}${ref.c !== me ? ' theirs-z' : ''}${selectable ? ' selectable' : ''}${zonePicked(ref) ? ' picked' : ''}${lunge?.key === k ? ' attacking' : ''}${view && attackByKey.has(k) ? ' can-attack' : ''}${drag?.over === k ? ' atk-over' : ''}${drag?.key === k ? ' atk-from' : ''}`}
        onClick={selectable ? () => clickZone(ref) : undefined}
        onPointerDown={view && attackByKey.has(k) ? (e) => startDrag(e, k) : undefined}
        data-ref={view ? undefined : k}
      >
        {view && (
          <Piece
            view={view}
            dataRef={k}
            glow={glowFor(k)}
            selected={selected}
            chainNo={chainNoByKey.get(k)}
            flash={flashKeys.includes(k)}
            onHover={() => view.code && setDetail(view.code)}
            onClick={() => clickCard(ref, view.code)}
          />
        )}
        {view && selected && matKind && (
          <span className={`mat-fx mat-${matKind}`} aria-hidden="true">
            <i className="mf-pillar" />
            <i className="mf-orb" />
            <i className="mf-ring" />
          </span>
        )}
        {view && l === LOC.MZONE && <StatPlate view={view} />}
        {view && l !== LOC.MZONE && view.scaleL !== undefined && !isFaceDown(view.pos) && (
          <span className="zplate scale" title="펜듈럼 스케일">
            <i>◀</i>
            <b className="on">{view.scaleL}</b>
            <i>▶</i>
          </span>
        )}
      </div>
    );
  };

  const pileBtn = (seat: Seat, which: 'grave' | 'banished' | 'extra', label: string, count: number, top?: CardView) => {
    const l = which === 'grave' ? LOC.GRAVE : which === 'banished' ? LOC.REMOVED : LOC.EXTRA;
    const has = [...actionsByKey.keys()].some((k) => k.startsWith(`${seat}:${l}:`));
    const faceTop = top && top.code ? top : null;
    return (
      <button
        key={which}
        type="button"
        aria-label={`${label} ${count}장`}
        data-pile={`${seat}:${which}`}
        className={`pile pile-${which}${count ? '' : ' empty'}${has ? ` glow-${prompt?.kind === 'chain' || which === 'extra' ? 'chain' : 'act'}` : ''}${panel?.seat === seat && panel.which === which ? ' open' : ''}`}
        onClick={() => {
          setPanel({ seat, which });
          if (which === 'extra' && has) setDock({ tray: 'extra', seat });
        }}
        onMouseEnter={() => faceTop && setDetail(faceTop.code)}
      >
        <span className="pile-slot">
          {faceTop ? (
            <Piece view={{ ...faceTop, pos: POS.FACEUP_ATTACK }} size="md" />
          ) : count > 0 ? (
            <span className="deck-stack" />
          ) : (
            <span className="pile-ghost">{label}</span>
          )}
        </span>
        {count > 0 && (
          <span className="pile-tag">
            <span className="pt-l">{label}</span>
            <b>{count}</b>
          </span>
        )}
        {which === 'extra' && (() => {
          const up = P[seat].extra.filter((c) => c.code && !isFaceDown(c.pos)).length;
          return up > 0 ? <span className="pile-up">앞면 {up}</span> : null;
        })()}
      </button>
    );
  };

  /** 한쪽 필드. top=true는 상대 (마주 보게 뒤집어 놓음) */
  const side = (seat: Seat, top: boolean) => {
    const p = P[seat];
    const order = top ? [4, 3, 2, 1, 0] : [0, 1, 2, 3, 4];
    const mRow = (
      <div className="row" key="m">
        {order.map((i) => zoneCell(seat, LOC.MZONE, i, p.mzone[i], 'mz'))}
      </div>
    );
    const sRow = (
      <div className="row" key="s">
        {order.map((i) => zoneCell(seat, LOC.SZONE, i, p.szone[i], i === 0 || i === 4 ? 'sz pz' : 'sz'))}
      </div>
    );
    const fz = zoneCell(seat, LOC.SZONE, 5, p.szone[5], 'fz');
    const ex = pileBtn(seat, 'extra', '엑스트라 덱', p.extraCount, p.extra.find((c) => c.code && !isFaceDown(c.pos)));
    const left = <div className="side-col">{top ? [ex, fz] : [fz, ex]}</div>;
    const ban = pileBtn(seat, 'banished', '제외', p.banished.length, p.banished.at(-1));
    const gy = pileBtn(seat, 'grave', '묘지', p.grave.length, p.grave.at(-1));
    const deckInner = (
      <>
        <span className="pile-slot">{p.deck > 0 ? <span className="deck-stack" /> : <span className="pile-ghost">덱</span>}</span>
        {p.deck > 0 && (
          <span className="pile-tag">
            <span className="pt-l">덱</span>
            <b>{p.deck}</b>
          </span>
        )}
      </>
    );
    // 내 덱은 눌러서 남은 카드를 볼 수 있다 (순서는 모른다)
    const deck = p.deckList ? (
      <button
        type="button"
        className={`pile pile-deck${p.deck ? '' : ' empty'}${panel?.seat === seat && panel.which === 'deck' ? ' open' : ''}`}
        aria-label={`덱 ${p.deck}장 · 남은 카드 보기`}
        key="deck"
        data-pile={`${seat}:deck`}
        onClick={(e) => {
          e.stopPropagation();
          setPanel(panel?.seat === seat && panel.which === 'deck' ? null : { seat, which: 'deck' });
        }}
      >
        {deckInner}
      </button>
    ) : (
      <div className={`pile pile-deck${p.deck ? '' : ' empty'}`} aria-label={`덱 ${p.deck}장`} key="deck" data-pile={`${seat}:deck`}>
        {deckInner}
      </div>
    );
    const right = (
      <div className="side-col">
        {top ? [deck, gy, ban] : [ban, gy, deck]}
      </div>
    );
    return (
      <div className={`side ${top ? 'opp' : 'mine'}${fieldOf(seat, top) === 'bs' ? ' field-bs' : ''}`}>
        {fieldOf(seat, top) === 'bs' && <BsFieldDeco />}
        {top ? right : left}
        <div className="side-mid">{top ? [sRow, mRow] : [mRow, sRow]}</div>
        {top ? left : right}
      </div>
    );
  };

  // 엑스트라 몬스터 존: 왼쪽 칸 = 나의 5번 / 상대의 6번
  // 엑스트라 몬스터 존: 메인 몬스터 존 2번·4번 칸과 같은 세로줄. 왼쪽 칸 = 나의 5번 / 상대의 6번
  const exCell = (mine: number) => {
    const theirs = mine === 5 ? 6 : 5;
    const ov = P[opp].mzone[theirs];
    if (ov) return zoneCell(opp, LOC.MZONE, theirs, ov, 'mz ex');
    return zoneCell(me, LOC.MZONE, mine, P[me].mzone[mine], 'mz ex');
  };
  const emz = (
    <div className="side emz-line">
      <span className="emz-gap" />
      <div className="row">
        <span className="emz-gap" />
        {exCell(5)}
        <span className="emz-gap" />
        {exCell(6)}
        <span className="emz-gap" />
      </div>
      <span className="emz-gap" />
    </div>
  );

  const plate = (seat: Seat) => {
    const lp = P[seat].lp;
    const mine = seat === me;
    return (
      <div className={`plate ${mine ? 'plate-me' : 'plate-opp'}${v.turnPlayer === seat ? ' active' : ''}`} data-lp={seat}>
        <span className="plate-name">{s.names[seat]}</span>
        <span className="plate-lp">
          <small>LP</small>
          {lp}
        </span>
        <span className="plate-bar" aria-hidden="true">
          <span style={{ width: `${Math.max(0, Math.min(100, (lp / 8000) * 100))}%` }} />
        </span>
        {s.clock && (() => {
          const sec = clockLeft(seat) ?? 0;
          const on = running === seat;
          return (
            <span className={`plate-clock${on ? ' on' : ''}${sec <= 30 ? ' low' : ''}${sec <= 10 ? ' crit' : ''}`} title="듀얼 시간: 내가 골라야 할 때만 줄어듭니다. 다 쓰면 패배" aria-label={`${mine ? '내' : '상대'} 듀얼 시간 ${clockText(sec)}`}>
              <svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="9" r="6" /><path d="M8 5.5V9l2.2 1.6M6.5 1.5h3" /></svg>
              {clockText(sec)}
            </span>
          );
        })()}
        {s.away?.[seat] != null && <span className="plate-away">연결 끊김 {Math.max(0, Math.ceil(((s.away[seat] as number) - now) / 1000))}초</span>}
        {floats
          .filter((f) => f.seat === seat)
          .map((f) => (
            <span key={f.id} className={`float ${f.kind}`}>
              {f.text}
            </span>
          ))}
      </div>
    );
  };

  const incomingOf = (seat: Seat, i: number) => incoming.find((x) => x.seat === seat && i >= x.from && i < x.until);
  const incomingAt = (seat: Seat, i: number) => {
    const x = incomingOf(seat, i);
    return x ? (x.wait ? ' incoming wait' : ' incoming') : '';
  };
  const incomingDelay = (seat: Seat, i: number) => {
    const x = incomingOf(seat, i);
    return x ? x.base + (i - x.from) * 140 + (seat === me ? 650 : 580) : 0;
  };
  const canPhase = !chainBusy && (prompt?.kind === 'idle' || prompt?.kind === 'battle');
  const ringTotal = s.clock ? s.clock.max / 1000 : prompt && (prompt.kind === 'idle' || prompt.kind === 'battle') ? 90 : 30;
  const oppAway = s.away?.[opp] ?? null;

  return (
    <div className={`duel${chainBusy ? ' chain-busy' : ''}${s.mode === 'replay' ? ' is-replay' : ''}${matKind && fieldPick ? ' mat-mode' : ''}`}>
      {levelInfo ? (
        <LevelBanner info={levelInfo} />
      ) : (
        matKind && prompt && (prompt.kind === 'select' || prompt.kind === 'unselect') && <MatBanner kind={matKind} prompt={prompt} picks={picks} target={cardOf(lastAct.current)} view={st.view} />
      )}
      <div className="m-bar" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="m-btn" onClick={() => setInfoOpen(true)}>
          카드 정보
        </button>
        <button
          type="button"
          className="m-btn"
          onClick={() => {
            setLogOpen(true);
            setInfoOpen(true);
          }}
        >
          기록
        </button>
      </div>
      {infoOpen && <div className="m-scrim" onClick={() => setInfoOpen(false)} aria-hidden="true" />}
      <aside className={`duel-left${infoOpen ? ' open' : ''}`}>
        <button type="button" className="m-close" onClick={() => setInfoOpen(false)} aria-label="닫기">
          ✕
        </button>
        <div className="detail-wrap">
          <CardDetail card={detail ? (cardOf(detail) ?? null) : null} note={detailNote} />
        </div>
        <div className="left-foot">
          <button type="button" className="ghost" onClick={() => setLogOpen((x) => !x)} aria-expanded={logOpen}>
            {logOpen ? '기록 닫기' : '듀얼 기록'}
          </button>
          {s.mode !== 'replay' && (
          <button
            type="button"
            className="ghost danger"
            disabled={!!st.result}
            onClick={() => {
              if (tut) ctl.surrender();
              else if (window.confirm('항복하시겠습니까?')) ctl.surrender();
            }}
          >
            {tut ? '튜토리얼 나가기' : '항복'}
          </button>
          )}
        </div>
        {logOpen && (
          <ol className="duel-log" ref={logRef} aria-label="듀얼 기록">
            {st.log.map((l, i) => (
              <li key={i} className={`log-${l.kind ?? 'info'}`}>
                {l.text}
              </li>
            ))}
          </ol>
        )}
      </aside>

      <div className="arena" ref={arenaRef} onClick={() => setPhaseOpen(false)}>
        <div className="opp-hand" aria-label={`상대 패 ${P[opp].hand.length}장`}>
          {P[opp].hand.map((c, i) => (
            <div key={i} className={`opp-slot${incomingAt(opp, i)}`} style={{ ['--i' as string]: i - (P[opp].hand.length - 1) / 2, ['--dd' as string]: `${incomingDelay(opp, i)}ms` }}>
              <Piece view={c} size="hand" onHover={() => c.code && setDetail(c.code)} />
            </div>
          ))}
        </div>
        {plate(opp)}
        {oppAway !== null && !st.result && (
          <div className="away-banner" role="status">
            <b>상대의 연결이 끊겼습니다</b>
            <span>{Math.max(0, Math.ceil((oppAway - now) / 1000))}초 안에 돌아오지 않으면 승리합니다. 상대의 듀얼 시간도 계속 흐릅니다.</span>
          </div>
        )}
        {s.online === false && s.mode === 'online' && !st.result && (
          <div className="away-banner me" role="status">
            <b>연결이 끊겼습니다</b>
            <span>다시 연결하는 중… 1분 안에 돌아오면 듀얼이 이어집니다.</span>
          </div>
        )}
        {s.mode === 'online' && ctl.chat && <DuelChat lines={s.chat ?? []} me={me} names={s.names} send={(t) => ctl.chat!(t)} />}

        <div className="board-wrap">
          <div className={`board${myTurn ? ' my-turn' : ''}`}>
            {side(opp, true)}
            {emz}
            {side(me, false)}
          </div>
        </div>

        {plate(me)}

        <div className="my-hand" aria-label="내 패" style={{ ['--n' as string]: P[me].hand.length }}>
          {P[me].hand.map((c, i) => {
            const ref: CardRef = { c: me, l: LOC.HAND, s: i };
            const k = refKey(ref);
            const mid = (P[me].hand.length - 1) / 2;
            return (
              <div key={i} className={`hand-slot${incomingAt(me, i)}`} style={{ ['--i' as string]: i - mid, ['--dd' as string]: `${incomingDelay(me, i)}ms` }}>
                <Piece view={c} size="hand" dataRef={k} glow={glowFor(k)} selected={dock !== null && 'key' in dock && dock.key === k} flash={flashKeys.includes(k)} onHover={() => c.code && setDetail(c.code)} onClick={() => clickCard(ref, c.code)} />
              </div>
            );
          })}
        </div>

        {/* 페이즈 버튼 + 남은 시간 */}
        <div className="phase-dock" onClick={(e) => e.stopPropagation()}>
          {s.mode !== 'replay' && onChainMode && !tut && !st.result && (
            <button
              type="button"
              className={`chain-mode cm-${CHAIN_MODES[chainMode].key}`}
              onClick={() => onChainMode(CHAIN_MODES[chainMode].next)}
              title={CHAIN_MODES[chainMode].tip}
              aria-label={`체인 확인: ${CHAIN_MODES[chainMode].label}. 누르면 ${CHAIN_MODES[CHAIN_MODES[chainMode].next].label}(으)로`}
            >
              <span className="cm-k">체인</span>
              <b>{CHAIN_MODES[chainMode].label}</b>
            </button>
          )}
          {phaseOpen && canPhase && (
            <div className="phase-menu" role="menu">
              {prompt.kind === 'idle' && (
                <>
                  <button type="button" role="menuitem" disabled={!prompt.canBattle} onClick={() => send({ kind: 'idle', phase: 'battle' })} data-ans={JSON.stringify({ kind: 'idle', phase: 'battle' })}>
                    배틀 페이즈
                  </button>
                  <button type="button" role="menuitem" disabled={!prompt.canEnd} onClick={() => send({ kind: 'idle', phase: 'end' })} data-ans={JSON.stringify({ kind: 'idle', phase: 'end' })}>
                    엔드 페이즈 (턴 종료)
                  </button>
                </>
              )}
              {prompt.kind === 'battle' && (
                <>
                  <button type="button" role="menuitem" disabled={!prompt.canM2} onClick={() => send({ kind: 'battle', phase: 'main2' })} data-ans={JSON.stringify({ kind: 'battle', phase: 'main2' })}>
                    메인 페이즈 2
                  </button>
                  <button type="button" role="menuitem" disabled={!prompt.canEnd} onClick={() => send({ kind: 'battle', phase: 'end' })} data-ans={JSON.stringify({ kind: 'battle', phase: 'end' })}>
                    엔드 페이즈 (턴 종료)
                  </button>
                </>
              )}
            </div>
          )}
          <button
            type="button"
            className={`phase-btn${myTurn ? ' mine' : ' theirs'}${canPhase ? ' live' : ''}`}
            onClick={() => canPhase && setPhaseOpen((x) => !x)}
            aria-haspopup="menu"
            aria-expanded={phaseOpen}
            aria-label={`${v.turn}턴 ${myTurn ? '나의 턴' : '상대 턴'} ${PHASE_LABEL[v.phase] ?? ''}${canPhase ? ', 눌러서 페이즈 이동' : ''}`}
          >
            {remain !== null && (
              <svg className="ring" viewBox="0 0 100 100" aria-hidden="true">
                <circle cx="50" cy="50" r="46" />
                <circle cx="50" cy="50" r="46" className={`${remain <= (s.clock ? 30 : 10) ? 'low' : ''}${running !== null && running !== me ? ' theirs' : ''}`} style={{ strokeDashoffset: 289 * (1 - Math.min(1, remain / ringTotal)) }} />
              </svg>
            )}
            <span className="pb-turn">{v.turn}턴</span>
            <span className="pb-phase">{PHASE_LABEL[v.phase] ?? ''}</span>
            {remain !== null && <span className="pb-time">{s.clock ? clockText(remain) : Math.ceil(remain)}</span>}
          </button>
        </div>

        {v.chain.length > 0 && (
          <ol className="chain-rail" aria-label="체인">
            {v.chain.map((c, i) => (
              <li key={i} className={c.controller === me ? 'mine' : 'theirs'} onMouseEnter={() => setDetail(c.code)}>
                <span className="cr-no">{i + 1}</span>
                <span className="cr-text">
                  <b>{nameOf(c.code)}</b>
                  {c.desc && c.desc !== '효과' && <small>{c.desc}</small>}
                  {(() => {
                    const cl = effectClause(cardOf(c.code), c.desc);
                    return cl?.text ? <em className="cr-full">{cl.text}</em> : null;
                  })()}
                </span>
              </li>
            ))}
          </ol>
        )}

        {drag?.moved && (
          <svg className={`atk-arrow${drag.over ? ' locked' : ''}`} aria-hidden="true">
            <defs>
              <marker id="atk-head" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                <path d="M0 0 L10 5 L0 10 z" />
              </marker>
            </defs>
            <line x1={drag.x0} y1={drag.y0} x2={drag.x} y2={drag.y} markerEnd="url(#atk-head)" />
          </svg>
        )}
        {draws.map((d) => (
          <div key={d.id} className={`draw-fly${d.mine ? ' mine' : ''}`} aria-hidden="true" style={{ left: d.x1, top: d.y1, ['--dx' as string]: `${d.x2 - d.x1}px`, ['--dy' as string]: `${d.y2 - d.y1}px`, ['--ddl' as string]: `${d.delay}ms`, ['--gw' as string]: `${d.w}px`, ['--s0' as string]: d.s0 }}>
            <div className="df-card">
              <Piece view={d.mine && d.code ? { code: d.code, pos: POS.FACEUP_ATTACK } : { code: 0, pos: POS.FACEDOWN_ATTACK }} size="md" />
            </div>
          </div>
        ))}
        {pops.map((p) => (
          <span key={p.id} className={`pos-pop ${p.to} ${p.mine ? 'mine' : 'theirs'}`} style={{ left: p.x, top: p.y }} aria-hidden="true">
            {p.to === 'def' ? (
              <svg viewBox="0 0 48 56">
                <path d="M24 3 L44 10 V27 C44 40 35 49 24 53 C13 49 4 40 4 27 V10 Z" />
                <path className="pp-in" d="M24 11 L37 15.5 V27 C37 36 31.5 42 24 45 Z" />
              </svg>
            ) : (
              <svg viewBox="0 0 48 56">
                <path d="M24 2 L29 9 V36 H19 V9 Z" />
                <path className="pp-in" d="M24 6 L26.5 10 V34 H24 Z" />
                <path d="M12 36 H36 V41 H12 Z" />
                <path d="M21.5 41 H26.5 V50 H21.5 Z" />
                <circle cx="24" cy="52.5" r="3" />
              </svg>
            )}
          </span>
        ))}
        {ghosts.map((g) => (
          <div
            key={g.id}
            className={`gy-ghost to-${g.pile}${g.destroyed ? ' destroyed' : ''}`}
            aria-hidden="true"
            style={{ left: g.x1, top: g.y1, ['--dx' as string]: `${g.x2 - g.x1}px`, ['--dy' as string]: `${g.y2 - g.y1}px`, ['--gdl' as string]: `${g.delay}ms` }}
          >
            <div className="gy-ghost-body">
              <Piece view={{ code: g.code, pos: g.code ? POS.FACEUP_ATTACK : POS.FACEDOWN_ATTACK }} size="md" />
              {g.destroyed && (
                <svg className="gy-ghost-crack" viewBox="0 0 100 140" preserveAspectRatio="none">
                  <path d="M50 0 L44 40 L60 70 L42 100 L52 140" />
                  <path d="M44 40 L10 58" />
                  <path d="M60 70 L94 82" />
                </svg>
              )}
            </div>
            <span className="gy-ghost-land" />
          </div>
        ))}
        {lunge && (
          <div
            key={lunge.id}
            className="lunge"
            aria-hidden="true"
            style={{
              left: lunge.x1,
              top: lunge.y1,
              ['--dx' as string]: `${(lunge.x2 - lunge.x1) * 0.82}px`,
              ['--dy' as string]: `${(lunge.y2 - lunge.y1) * 0.82}px`,
              ['--lw' as string]: `${lunge.w}px`,
            }}
          >
            <div className={`lunge-body${lunge.key.startsWith(`${1 - me}:`) ? ' theirs' : ''}`}>
              <span className="lunge-aura" />
              <Piece view={{ code: lunge.code, pos: POS.FACEUP_ATTACK }} size="md" />
            </div>
            <span className="impact" style={{ left: `calc(var(--dx) / 0.82)`, top: `calc(var(--dy) / 0.82)` }} />
          </div>
        )}

        <FxLayer fx={fx} me={me} speed={speed} bosses={bosses} onSkip={playNext} />

        {!(dock && !fieldPick) && !chainBusy && <PromptBar
          prompt={prompt}
          fieldPick={!!fieldPick}
          picks={picks}
          waiting={st.waitingFor !== null && !st.result}
          status={s.status ?? s.notice ?? null}
          error={s.error ?? null}
          send={send}
          onInspect={setDetail}
          zonePicks={zonePicks.length}
          chainTop={v.chain.length ? v.chain[v.chain.length - 1] : null}
          me={me}
        />}

        {reveal && (
          <div className="reveal-toast" role="status">
            <div className="rt-head">
              <b>{reveal.title}</b>
              <button type="button" onClick={() => setReveal(null)} aria-label="닫기">
                닫기
              </button>
            </div>
            <div className="rt-cards">
              {reveal.codes.map((c, i) => (
                <div key={i} className="rt-card" onMouseEnter={() => setDetail(c)}>
                  <Piece view={{ code: c, pos: POS.FACEUP_ATTACK }} size="md" />
                  <span>{nameOf(c)}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {prompt && !fieldPick && !chainBusy && !(fx && (fx.k === 'act' || fx.k === 'chain' || fx.k === 'resolve' || fx.k === 'resolved' || fx.k === 'negated' || fx.k === 'xsummon' || fx.k === 'psummon' || fx.k === 'boss')) && <PromptDialog prompt={prompt} picks={picks} setPicks={setPicks} send={send} onInspect={setDetail} />}

      {panel && (
        <SidePanel
          title={
            panel.which === 'deck'
              ? '남은 덱 (순서는 비공개)'
              : `${panel.seat === me ? '나의' : '상대의'} ${panel.which === 'grave' ? '묘지' : panel.which === 'banished' ? '제외' : '엑스트라 덱'}`
          }
          cards={
            panel.which === 'deck'
              ? deckCards(P[panel.seat].deckList ?? [])
              : panel.which === 'extra'
                ? [...P[panel.seat].extra].map((c, i) => ({ c, i })).sort((a, b) => Number(isFaceDown(a.c.pos)) - Number(isFaceDown(b.c.pos))).map((x) => ({ ...x.c, _i: x.i } as CardView))
                : P[panel.seat][panel.which]
          }
          loc={panel.which === 'grave' ? LOC.GRAVE : panel.which === 'banished' ? LOC.REMOVED : panel.which === 'deck' ? LOC.DECK : LOC.EXTRA}
          seat={panel.seat}
          actionsByKey={actionsByKey}
          selectedKey={dock && 'key' in dock ? dock.key : null}
          gold={prompt?.kind === 'chain' || panel.which === 'extra'}
          onPick={(key, code) => {
            setDetail(code);
            const acts = actionsByKey.get(key);
            if (acts?.length) setDock({ key, actions: acts, code });
          }}
          onInspect={setDetail}
          onClose={() => setPanel(null)}
        />
      )}

      {dock && !fieldPick && !chainBusy && (prompt?.kind === 'idle' || prompt?.kind === 'battle' || prompt?.kind === 'chain') && (
        <BottomDock
          dock={dock}
          extraCards={'tray' in dock ? P[dock.seat].extra.map((c, i) => ({ c, key: refKey({ c: dock.seat, l: LOC.EXTRA, s: i }) })).filter((x) => actionsByKey.has(x.key)) : []}
          onChoose={(key, code) => {
            setDetail(code);
            const acts = actionsByKey.get(key);
            if (acts?.length) setDock({ key, actions: acts, code });
          }}
          onPick={send}
          onInspect={setDetail}
          onClose={() => setDock(null)}
        />
      )}

      {tut && <TutorialGuide tut={tut} ctl={ctl} busy={!!fx} />}

      {s.cover && !st.result && (
        <div className="cover">
          <div className="cover-box">
            <h2>{s.names[s.cover.nextSeat]} 차례입니다</h2>
            <p>상대에게 화면이 보이지 않게 한 뒤 누르세요.</p>
            <button type="button" className="btn primary big" onClick={() => ctl.uncover()} autoFocus>
              {s.names[s.cover.nextSeat]} 화면 보기
            </button>
          </div>
        </div>
      )}

      {st.result && !fx && (
        <div className="cover result">
          <div className="cover-box">
            <h2 className={st.result.winner === me || s.mode === 'local' ? 'win' : 'lose'}>
              {st.result.winner === null ? '무승부' : s.mode === 'online' ? (st.result.winner === me ? '승리' : '패배') : `${s.names[st.result.winner]} 승리`}
            </h2>
            <p>{st.result.text}</p>
            {s.notice && <p className="muted">{s.notice}</p>}
            <button type="button" className="btn primary big" onClick={onExit}>
              로비로
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/** 덱에 남은 카드: 몬스터 → 마법 → 함정, 같은 종류는 이름순 */
function deckCards(codes: number[]): CardView[] {
  const kind = (c: number) => {
    const t = CARDS_BY_ID.get(c)?.types ?? [];
    return t.includes('monster') ? 0 : t.includes('spell') ? 1 : 2;
  };
  const nameOf = (c: number) => CARDS_BY_ID.get(c)?.name ?? '';
  // 같은 카드는 한 칸에 ×장수로
  const counts = new Map<number, number>();
  for (const c of codes) counts.set(c, (counts.get(c) ?? 0) + 1);
  return [...counts.keys()].sort((a, b) => kind(a) - kind(b) || nameOf(a).localeCompare(nameOf(b), 'ko')).map((code) => ({ code, pos: POS.FACEUP_ATTACK, _n: counts.get(code) }) as CardView);
}

/* ───────────── 튜토리얼 안내 ───────────── */
/** **굵게** 만 지원하는 짧은 글 */
export function TutText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return <>{parts.map((p, i) => (p.startsWith('**') && p.endsWith('**') ? <b key={i}>{p.slice(2, -2)}</b> : <span key={i}>{p}</span>))}</>;
}

function TutorialGuide({ tut, ctl, busy }: { tut: NonNullable<ReturnType<DuelController['get']>['tutorial']>; ctl: DuelController; busy: boolean }) {
  const [min, setMin] = useState(false);
  // 마지막 연출이 끝나고 완성된 필드를 잠깐 보여 준 뒤 마무리 창
  const [settled, setSettled] = useState(false);
  useEffect(() => {
    if (!tut.done || busy) return setSettled(false);
    const t = window.setTimeout(() => setSettled(true), 1400);
    return () => window.clearTimeout(t);
  }, [tut.done, busy]);
  if (tut.done && !settled) return null;
  if (tut.done)
    return (
      <div className="cover tut-done">
        <div className="cover-box">
          <span className="tut-kicker">완료</span>
          <h2>{tut.title}</h2>
          {tut.done.map((t, i) => (
            <p key={i}>
              <TutText text={t} />
            </p>
          ))}
          <div className="tut-done-btns">
            <button type="button" className="btn" onClick={() => ctl.tutorialNav?.('retry')}>
              다시 하기
            </button>
            <button type="button" className="btn" onClick={() => ctl.tutorialNav?.('list')}>
              목록으로
            </button>
            {ctl.tutorialHasNext && (
              <button type="button" className="btn primary" onClick={() => ctl.tutorialNav?.('next')} autoFocus>
                다음 레슨
              </button>
            )}
          </div>
        </div>
      </div>
    );
  return (
    <div className={`tut-guide${min ? ' min' : ''}${tut.say ? '' : ' auto'}`} key={`w${tut.wrong}`} data-wrong={tut.wrong > 0 ? '1' : undefined}>
      <div className="tut-head">
        <span className="tut-title">{tut.title}</span>
        <span className="tut-count">
          {Math.min(tut.step + 1, tut.total)} / {tut.total}
        </span>
        <button type="button" className="tut-min" onClick={() => setMin((x) => !x)} aria-label={min ? '안내 펼치기' : '안내 접기'}>
          {min ? '펼치기' : '접기'}
        </button>
      </div>
      <div className="tut-bar" aria-hidden="true">
        <i style={{ width: `${(Math.min(tut.step, tut.total) / Math.max(1, tut.total)) * 100}%` }} />
      </div>
      {!min && (
        <p className="tut-say">
          {tut.say ? <TutText text={tut.say} /> : <span className="tut-wait">진행 중…</span>}
        </p>
      )}
      {!min && tut.wrong > 0 && tut.say && <p className="tut-wrong">반짝이는 카드나 버튼을 눌러 주세요.</p>}
    </div>
  );
}

/* ───────────── 연출 ───────────── */
/** 진 쪽 카드를 필드부터, 그다음 패를 한 장씩 부순다 */
function Collapse({ fx, me }: { fx: Extract<Fx, { k: 'collapse' }>; me: Seat }) {
  const layer = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const host = layer.current;
    const arena = document.querySelector('.duel .arena');
    if (!host || !arena) return;
    const box = host.getBoundingClientRect();
    const timers: number[] = [];
    const hidden: HTMLElement[] = [];
    const targets: HTMLElement[] = [];
    for (const l of fx.losers) {
      const field = [...arena.querySelectorAll<HTMLElement>(`.pc[data-ref^="${l}:"]`)].filter((el) => {
        const r = el.getAttribute('data-ref') ?? '';
        return /^\d+:(4|8|256|512|0):/.test(r) || r.split(':')[1] === String(LOC.MZONE) || r.split(':')[1] === String(LOC.SZONE);
      });
      field.sort((a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left);
      const hand = [...arena.querySelectorAll<HTMLElement>(`${l === me ? '.my-hand' : '.opp-hand'} .pc`)];
      hand.sort((a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left);
      targets.push(...field, ...hand);
    }
    // 조각 모양 (카드를 6조각으로)
    const shards = [
      'polygon(0 0, 55% 0, 40% 38%, 0 30%)',
      'polygon(55% 0, 100% 0, 100% 35%, 40% 38%)',
      'polygon(0 30%, 40% 38%, 30% 70%, 0 75%)',
      'polygon(40% 38%, 100% 35%, 100% 68%, 30% 70%)',
      'polygon(0 75%, 30% 70%, 55% 100%, 0 100%)',
      'polygon(30% 70%, 100% 68%, 100% 100%, 55% 100%)',
    ];
    const dirs = [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]];
    targets.forEach((el, i) => {
      timers.push(
        window.setTimeout(() => {
          const r = el.getBoundingClientRect();
          if (!r.width) return;
          // 금이 가며 번쩍
          el.animate([{ filter: 'none' }, { filter: 'brightness(2.2) saturate(0.3)' }], { duration: 140, fill: 'forwards' });
          window.setTimeout(() => {
            sfx.shatter();
            // 카드와 함께 그 칸의 공수판·레벨 표시도 숨긴다
            const zone = el.closest('.zone');
            const parts = zone ? [...zone.children].filter((x): x is HTMLElement => x instanceof HTMLElement) : [el];
            for (const p of parts) {
              p.style.visibility = 'hidden';
              hidden.push(p);
            }
            shards.forEach((clip, k) => {
              const c = el.cloneNode(true) as HTMLElement;
              c.style.cssText += `;position:absolute;left:${r.left - box.left}px;top:${r.top - box.top}px;width:${r.width}px;height:${r.height}px;margin:0;clip-path:${clip};pointer-events:none;visibility:visible;transform:none;`;
              c.classList.add('shard');
              host.appendChild(c);
              const [dx, dy] = dirs[k];
              const dist = 40 + Math.random() * 50;
              c.animate(
                [
                  { transform: 'translate(0,0) rotate(0deg)', opacity: 1, filter: 'brightness(1.6)' },
                  { transform: `translate(${dx * dist}px, ${dy * dist + 30}px) rotate(${(Math.random() - 0.5) * 120}deg)`, opacity: 0, filter: 'brightness(1)' },
                ],
                { duration: 800, easing: 'cubic-bezier(0.2, 0.7, 0.4, 1)', fill: 'forwards' },
              );
            });
            const flash = document.createElement('span');
            flash.className = 'shard-flash';
            flash.style.left = `${r.left - box.left + r.width / 2}px`;
            flash.style.top = `${r.top - box.top + r.height / 2}px`;
            host.appendChild(flash);
          }, 140);
        }, 300 + i * 160),
      );
    });
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      for (const el of hidden) el.style.visibility = '';
      host.replaceChildren();
    };
  }, [fx, me]);
  return <div ref={layer} className="fx fx-collapse" aria-hidden="true" />;
}

function FxLayer({ fx, me, speed, bosses, onSkip }: { fx: Fx | null; me: Seat; speed: number; bosses: Map<number, Boss> | null; onSkip: () => void }) {
  if (!fx || fx.k === 'draw' || fx.k === 'lunge' || fx.k === 'hit' || fx.k === 'break') return null;
  const boss = fx.k === 'boss' ? bosses?.get(fx.code) : undefined;
  return (
    <div key={fxKey(fx)} className={`fx-life fx-life-${fx.k}`} style={{ ['--dur' as string]: `${FX_MS[fx.k] * speed}ms` }}>
      {fx.k === 'boss' && boss ? <BossCutIn fx={fx} boss={boss} me={me} onSkip={onSkip} /> : <FxBody fx={fx} me={me} />}
    </div>
  );
}
let fxSeq = 0;
const fxKeys = new WeakMap<Fx, number>();
const fxKey = (fx: Fx) => {
  if (!fxKeys.has(fx)) fxKeys.set(fx, ++fxSeq);
  return fxKeys.get(fx)!;
};

/** 에이스 몬스터 등장: 레터박스 + 라이브 일러스트 + 이름. 누르면 넘긴다 */
function BossCutIn({ fx, boss, me, onSkip }: { fx: Extract<Fx, { k: 'boss' }>; boss: Boss; me: Seat; onSkip: () => void }) {
  const card = cardOf(fx.code);
  const stat = card?.types.includes('link') ? `ATK ${card.atk ?? '?'}` : `ATK ${card?.atk ?? '?'} / DEF ${card?.def ?? '?'}`;
  const lv = card?.link ? `LINK-${card.link}` : card?.rank ? `랭크 ${card.rank}` : card?.level ? `레벨 ${card.level}` : '';
  return (
    <div className={`fx fx-boss ${fx.seat === me ? 'mine' : 'theirs'}`} style={{ ['--accent' as string]: boss.color }} onClick={onSkip} role="button" aria-label={`${nameOf(fx.code)} 등장 연출, 눌러서 넘기기`}>
      <LiveArt boss={boss} camera />
      <span className="boss-shade" aria-hidden="true" />
      <span className="boss-flash" aria-hidden="true" />
      <span className="boss-bar top" aria-hidden="true" />
      <span className="boss-bar bottom" aria-hidden="true" />
      <div className="boss-title">
        <small>
          {fx.seat === me ? '나' : '상대'} · {fx.how}
        </small>
        <b>{nameOf(fx.code)}</b>
        <span className="boss-stat">
          {lv && <em>{lv}</em>}
          {stat}
        </span>
        {boss.line && <p>{boss.line}</p>}
      </div>
      <span className="boss-skip">눌러서 넘기기</span>
    </div>
  );
}

function FxBody({ fx, me }: { fx: Fx; me: Seat }) {
  if (fx.k === 'draw' || fx.k === 'lunge' || fx.k === 'hit' || fx.k === 'break') return null;
  if (fx.k === 'collapse') return <Collapse fx={fx} me={me} />;
  if (fx.k === 'psummon')
    return (
      <div className={`fx fx-psummon ${fx.seat === me ? 'mine' : 'theirs'}`}>
        <span className="ps-sky" aria-hidden="true" />
        {fx.scales.map((sc, i) =>
          sc ? (
            <div key={i} className={`ps-pillar ${i ? 'r' : 'l'}`}>
              <span className="ps-beam" aria-hidden="true" />
              <Piece view={{ code: sc.code, pos: POS.FACEUP_ATTACK }} size="lg" />
              <b className="ps-scale">{sc.scale}</b>
            </div>
          ) : null,
        )}
        <svg className="ps-pend" viewBox="-110 -12 220 140" aria-hidden="true">
          <path className="ps-arc" d="M -73.5 61.7 A 96 96 0 0 0 73.5 61.7" />
          <g className="ps-swing">
            <line x1="0" y1="0" x2="0" y2="86" />
            <circle className="ps-pivot" cx="0" cy="0" r="4" />
            <path className="ps-gem" d="M 0 82 L 10 96 L 0 114 L -10 96 Z" />
          </g>
        </svg>
        <span className="ps-portal" aria-hidden="true" />
        <div className="ps-cards">
          {fx.codes.map((c, i) => (
            <span key={i} className="ps-drop" style={{ ['--i' as string]: i }}>
              <span className="ps-ray" aria-hidden="true" />
              <Piece view={{ code: c, pos: POS.FACEUP_ATTACK }} size="lg" />
            </span>
          ))}
        </div>
      </div>
    );
  if (fx.k === 'finish') return <Finisher fx={fx} me={me} />;
  if (fx.k === 'act') {
    const l = fx.link;
    return (
      <div className={`fx fx-act ${l.seat === me ? 'mine' : 'theirs'}`}>
        <div className="fa-card">
          <Piece view={{ code: l.code, pos: POS.FACEUP_ATTACK }} size="lg" />
          <span className="cs-no">{fx.n}</span>
        </div>
        <EffectNote link={l} who={l.seat === me ? '나' : '상대'} n={fx.n} />
      </div>
    );
  }
  // 체인 하나짜리는 걷히는 장면 없이 필드만 바뀐다
  if (fx.k === 'resolved' && fx.links.length < 2) return null;
  if (fx.k === 'chain' || fx.k === 'resolve' || fx.k === 'resolved') {
    const newest = fx.k === 'chain' ? fx.links.length : fx.n;
    const negated = fx.k === 'resolve' && fx.negated;
    return (
      <div className={`fx fx-chain-stack ${fx.k}`}>
        <div className="cs-title">{fx.k === 'chain' ? `체인 ${fx.links.length}` : negated ? `체인 ${fx.n} 무효` : fx.k === 'resolved' ? `체인 ${fx.n} 처리 완료` : `체인 ${fx.n} 처리`}</div>
        <div className="cs-row">
          {fx.links.map((l, i) => (
            <div key={i} className={`cs-link ${l.seat === me ? 'mine' : 'theirs'}${i + 1 === newest ? ' now' : ''}`}>
              <Piece view={{ code: l.code, pos: POS.FACEUP_ATTACK }} size="lg" />
              <span className="cs-no">{i + 1}</span>
              {i + 1 === newest && negated && (
                <span className="cs-neg" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="9" />
                    <line x1="5.6" y1="5.6" x2="18.4" y2="18.4" />
                  </svg>
                </span>
              )}
            </div>
          ))}
        </div>
        {fx.k !== 'resolved' && fx.links[newest - 1] && <EffectNote link={fx.links[newest - 1]} who={fx.links[newest - 1].seat === me ? '나' : '상대'} n={newest} compact={fx.k === 'resolve'} />}
      </div>
    );
  }
  if (fx.k === 'xsummon' || fx.k === 'boss')
    return (
      <div className={`fx fx-xsummon ${fx.seat === me ? 'mine' : 'theirs'}`}>
        <span className="xs-ring" aria-hidden="true" />
        <Piece view={{ code: fx.code, pos: POS.FACEUP_ATTACK }} size="lg" />
        <b>{nameOf(fx.code)}</b>
      </div>
    );
  if (fx.k === 'phase')
    return (
      <div className={`fx fx-phase ${fx.mine ? 'mine' : 'theirs'}`} role="status">
        <span className="ph-en" aria-hidden="true">{fx.en}</span>
        <b>{fx.name}</b>
      </div>
    );
  if (fx.k === 'turn')
    return (
      <div className={`fx fx-turn ${fx.mine ? 'mine' : 'theirs'}`}>
        <small>{fx.turn}턴</small>
        <b>{fx.mine ? '나의 턴' : '상대의 턴'}</b>
      </div>
    );
  return (
    <div className="fx fx-negated">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <line x1="5.6" y1="5.6" x2="18.4" y2="18.4" />
      </svg>
      <small>체인 {fx.n} 무효</small>
    </div>
  );
}

/* ───────────── 아래 행동 창 ───────────── */
function BottomDock({
  dock,
  extraCards,
  onChoose,
  onPick,
  onInspect,
  onClose,
}: {
  dock: { key: string; actions: MenuAction[]; code: number } | { tray: 'extra'; seat: Seat };
  extraCards: { c: CardView; key: string }[];
  onChoose: (key: string, code: number) => void;
  onPick: (a: Answer) => void;
  onInspect: (code: number) => void;
  onClose: () => void;
}) {
  if ('tray' in dock) {
    // 같은 카드는 한 칸으로 묶고 장수를 붙인다
    const groups: { c: CardView; key: string; n: number }[] = [];
    for (const x of extraCards) {
      const g = groups.find((y) => y.c.code === x.c.code);
      if (g) g.n++;
      else groups.push({ ...x, n: 1 });
    }
    return (
      <div className="dock dock-extra" role="dialog" aria-label="엑스트라 덱에서 소환">
        <div className="dock-head">
          <div className="dock-title">
            <b>엑스트라 덱</b>
            <span>지금 소환할 수 있는 몬스터 {groups.length}종</span>
          </div>
          <button type="button" className="dock-x" onClick={onClose}>
            닫기
          </button>
        </div>
        <div className="dock-tray">
          {groups.map(({ c, key, n }) => {
            const card = cardOf(c.code);
            const kind = summonWord(card, 'special').replace(' 소환', '');
            const lv = card?.link ? `링크 ${card.link}` : card?.rank ? `랭크 ${card.rank}` : card?.level ? `레벨 ${card.level}` : '';
            return (
              <button key={key} type="button" data-pcode={c.code} className="xtray-card" onClick={() => onChoose(key, c.code)} onMouseEnter={() => onInspect(c.code)} onFocus={() => onInspect(c.code)}>
                <span className="tray-art">
                  <Piece view={{ ...c, pos: POS.FACEUP_ATTACK }} size="md" />
                  {n > 1 && <span className="tray-n">×{n}</span>}
                </span>
                <span className="tray-name">{nameOf(c.code)}</span>
                <span className="tray-meta">
                  <span>{card?.link ? lv : `${kind} · ${lv}`}</span>
                  <b>{card?.link ? `ATK ${card.atk ?? '?'}` : `${card?.atk ?? '?'} / ${card?.def ?? '?'}`}</b>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }
  return (
    <div className="dock" role="dialog" aria-label={`${nameOf(dock.code)} 행동`}>
      <div className="dock-body">
        <div className="dock-card" onMouseEnter={() => onInspect(dock.code)}>
          <Piece view={{ code: dock.code, pos: POS.FACEUP_ATTACK }} size="md" />
        </div>
        <div className="dock-main">
          <b className="dock-name">{nameOf(dock.code)}</b>
          <div className="dock-actions">
            {dock.actions.map((a, i) => (
              <button key={i} type="button" className="dock-btn" data-ans={JSON.stringify(a.answer)} onClick={() => onPick(a.answer)} autoFocus={i === 0}>
                {a.label}
              </button>
            ))}
          </div>
        </div>
        <button type="button" className="dock-x" onClick={onClose}>
          닫기
        </button>
      </div>
    </div>
  );
}

/* ───────────── 화면 아래 안내 띠 (필드를 가리지 않는 선택) ───────────── */
/** 테마 에이스의 끝내기 공격 연출 */
const SPARKS = Array.from({ length: 18 }, (_, i) => ({ a: (360 / 18) * i + ((i * 37) % 13), d: 14 + ((i * 53) % 11), w: 2 + (i % 3) }));
function Finisher({ fx, me }: { fx: Extract<Fx, { k: 'finish' }>; me: Seat }) {
  // 필드에 있는 그 카드가 직접 움직인다: 공격하는 카드(A)와 맞는 곳(T)의 위치를 재서 그 사이에서 연출
  const root = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ ax: number; ay: number; tx: number; ty: number; w: number } | null>(null);
  useLayoutEffect(() => {
    const arena = document.querySelector('.duel .arena') ?? root.current?.closest('.arena');
    const layer = root.current?.offsetParent ?? arena;
    if (!arena || !layer) return;
    const box = layer.getBoundingClientRect();
    const fromEl = arena.querySelector(`[data-ref="${refKey(fx.from)}"]`) as HTMLElement | null;
    // 직접 공격: 상대 패 쪽 (패가 없으면 상대 몬스터 존 가운데 칸 너머)
    const defender = (1 - fx.seat) as Seat;
    const handEl = arena.querySelector(fx.seat === me ? '.opp-hand' : '.my-hand') as HTMLElement | null;
    const toEl = (fx.to ? arena.querySelector(`[data-ref="${refKey(fx.to)}"]`) : handEl && handEl.getBoundingClientRect().width > 0 ? handEl : arena.querySelector(`[data-ref="${defender}:${LOC.MZONE}:2"]`)) as HTMLElement | null;
    const a = fromEl?.getBoundingClientRect();
    const t = toEl?.getBoundingClientRect();
    if (!a || !t) return;
    setPos({ ax: a.left + a.width / 2 - box.left, ay: a.top + a.height / 2 - box.top, tx: t.left + t.width / 2 - box.left, ty: t.top + t.height / 2 - box.top + (fx.to ? 0 : t.height * 0.15), w: a.width });
    // 진짜 카드는 연출 동안 숨긴다 (연출 속 카드가 그 카드)
    const zone = fromEl?.closest('.zone') as HTMLElement | null;
    zone?.classList.add('fin-hide');
    return () => zone?.classList.remove('fin-hide');
  }, [fx, me]);
  const card = <Piece view={{ code: fx.code, pos: POS.FACEUP_ATTACK }} size="md" />;
  const sparks = (
    <span className="fin-sparks" aria-hidden="true">
      {SPARKS.map((p, i) => (
        <i key={i} style={{ ['--a' as string]: `${p.a}deg`, ['--d' as string]: `${p.d}vh`, width: p.w }} />
      ))}
    </span>
  );
  const charge = (
    <span className="fin-charge" aria-hidden="true">
      {SPARKS.map((p, i) => (
        <i key={i} style={{ ['--a' as string]: `${p.a}deg`, ['--d' as string]: `${p.d + 6}vh`, ['--dl' as string]: `${(i % 6) * 0.03}` }} />
      ))}
    </span>
  );
  if (!pos) return <div ref={root} className="fx fx-finish" />;
  // H: 기를 모으는 자리 (공격하는 카드에서 맞는 곳 쪽으로 35%)
  const hx = (pos.tx - pos.ax) * 0.35;
  const hy = (pos.ty - pos.ay) * 0.35;
  const dx = pos.tx - pos.ax;
  const dy = pos.ty - pos.ay;
  const beamLen = Math.hypot(dx - hx, dy - hy);
  const beamAng = (Math.atan2(dy - hy, dx - hx) * 180) / Math.PI;
  const vars = {
    ['--ax' as string]: `${pos.ax}px`,
    ['--ay' as string]: `${pos.ay}px`,
    ['--hx' as string]: `${hx}px`,
    ['--hy' as string]: `${hy}px`,
    ['--tx' as string]: `${dx}px`,
    ['--ty' as string]: `${dy}px`,
    ['--fw' as string]: `${pos.w}px`,
  };
  // 불꽃·번쩍임이 터지는 곳: BC는 모은 자리, 나머지는 맞는 곳
  const hitAt = fx.style === 'bs' ? { left: pos.ax + hx, top: pos.ay + hy } : { left: pos.tx, top: pos.ty };
  return (
    <div ref={root} className={`fx fx-finish fin-${fx.style}`} style={vars}>
      <div className="fin-dim" />
      <div className="fin-at" style={{ left: pos.ax + hx, top: pos.ay + hy }}>
        {charge}
      </div>
      <div className="fin-at" style={hitAt}>
        {sparks}
        <span className="fin-flash" />
        {fx.style !== 'bs' && <span className="fin-hit" />}
        {fx.style === 'bs' && (
          <>
            <span className="fin-burst" />
            <span className="fin-ring" />
            <span className="fin-ring r2" />
          </>
        )}
      </div>
      {fx.style === 'dh' && <span className="fin-beam" style={{ left: pos.ax + hx, top: pos.ay + hy, width: beamLen, transform: `rotate(${beamAng}deg)` }} />}
      {fx.style === 'hgb' && (
        <>
          {/* 파랑·빨강 두 에너지가 카드 둘레를 나선으로 돌며 모여들어 합쳐진다 */}
          <div className="fin-at" style={{ left: pos.ax, top: pos.ay }}>
            <span className="ba-twin" aria-hidden="true">
              <i className="b" />
              <i className="r" />
            </span>
            <span className="ba-merge" />
            <span className="ba-halo b" />
            <span className="ba-halo r" />
          </div>
          {/* 맞는 곳: 엇갈리는 두 줄기 X자 베기, 파랑·빨강 충격파 */}
          <div className="fin-at" style={{ left: pos.tx, top: pos.ty }}>
            <span className="ba-x" aria-hidden="true">
              <i className="b" />
              <i className="r" />
            </span>
            <span className="ba-shock b" />
            <span className="ba-shock r" />
          </div>
          <span className="ba-split" aria-hidden="true" />
          {/* 돌진할 때 남는 잔상 */}
          <div className="fin-card ba-ghost g1" aria-hidden="true">{card}</div>
          <div className="fin-card ba-ghost g2" aria-hidden="true">{card}</div>
          <div className="fin-card ba-ghost g3" aria-hidden="true">{card}</div>
        </>
      )}
      <div className="fin-card">
        {fx.style === 'dh' && <span className="fin-swirl" />}
        {fx.style === 'hgb' && <span className="fin-aura" />}
        {card}
        {fx.style === 'bs' && (
          <svg className="fin-crack" viewBox="0 0 100 140" preserveAspectRatio="none" aria-hidden="true">
            <path d="M50 0 L46 28 L58 46 L44 70 L55 92 L48 140" />
            <path d="M46 28 L20 40 L8 66" />
            <path d="M58 46 L84 52 L96 34" />
            <path d="M44 70 L18 96 L4 104" />
            <path d="M55 92 L80 110 L94 132" />
          </svg>
        )}
      </div>
    </div>
  );
}

/** 발동한 효과 설명판: 누가, 어떤 카드의, 몇 번 효과를, 그 본문 */
function EffectNote({ link, who, n, compact }: { link: { code: number; desc: string }; who: string; n: number; compact?: boolean }) {
  const card = cardOf(link.code);
  const cl = effectClause(card, link.desc);
  const label = link.desc && link.desc !== '효과' ? link.desc : cl?.no ? `${cl.no} 효과` : '효과';
  return (
    <div className={`effect-note${compact ? ' compact' : ''}`}>
      <div className="en-head">
        <span className="en-chain">체인 {n}</span>
        <span className="en-who">{who}</span>
        <b>{nameOf(link.code)}</b>
      </div>
      <div className="en-label">{label}</div>
      {!compact && cl?.text && <p className="en-text">{cl.text}</p>}
    </div>
  );
}

function PromptBar({
  prompt,
  fieldPick,
  picks,
  waiting,
  status,
  error,
  send,
  onInspect,
  zonePicks,
  chainTop,
  me,
}: {
  chainTop?: { code: number; controller: Seat; desc: string } | null;
  me?: Seat;
  prompt: Prompt | null;
  fieldPick: boolean;
  picks: number[];
  waiting: boolean;
  status: string | null;
  error: string | null;
  send: (a: Answer) => void;
  onInspect: (code: number) => void;
  zonePicks: number;
}) {
  let text: string | null = null;
  let actions: React.ReactNode = null;
  let extra: React.ReactNode = null;
  let tone = '';
  if (prompt?.kind === 'place') {
    tone = 'tone-pick';
    text = `${prompt.disable ? '사용할 수 없게 할 존을 누르세요' : '빛나는 칸 중 카드를 놓을 자리를 누르세요'}${prompt.count > 1 ? ` (${zonePicks}/${prompt.count})` : ''}`;
  }
  else if (prompt?.kind === 'chain') {
    tone = 'tone-chain';
    if (prompt.forced) text = '처리할 효과를 고르세요';
    else if (!prompt.options.length) text = chainTop ? `${chainTop.controller === me ? '내가' : '상대가'} 「${nameOf(chainTop.code)}」의 효과를 발동했습니다. 체인할 수 있는 효과는 없습니다 (체인 켜기).` : '체인할 수 있는 효과는 없습니다 (체인 켜기).';
    else if (chainTop) text = `${chainTop.controller === me ? '내가' : '상대가'} 「${nameOf(chainTop.code)}」의 효과를 발동했습니다. 아래 효과로 체인할 수 있습니다.`;
    else text = '지금 발동할 수 있는 효과가 있습니다.';
    // 내가 체인할 수 있는 효과: 카드마다 몇 번 효과인지와 그 본문. 누르면 바로 발동
    extra = (
      <div className="bar-chains">
        {prompt.options
          // 같은 카드의 같은 효과가 여러 장이면 한 줄로 (×2)
          .filter((o, k, all) => all.findIndex((x) => x.card.code === o.card.code && x.card.desc === o.card.desc && x.card.ref.l === o.card.ref.l) === k)
          .map((o) => {
          const same = prompt.options.filter((x) => x.card.code === o.card.code && x.card.desc === o.card.desc && x.card.ref.l === o.card.ref.l).length;
          const cl = effectClause(cardOf(o.card.code), o.card.desc);
          const label = o.card.desc && o.card.desc !== '효과' ? o.card.desc : cl?.no ? `${cl.no} 효과` : '효과';
          return (
            <button key={o.i} type="button" className="bar-chain" onClick={() => send({ kind: 'chain', i: o.i })} data-ans={JSON.stringify({ kind: 'chain', i: o.i })} onMouseEnter={() => onInspect(o.card.code)}>
              <Piece view={{ code: o.card.code, pos: POS.FACEUP_ATTACK }} size="sm" />
              <span className="bc-body">
                <span className="bc-head">
                  <b>{nameOf(o.card.code)}</b>
                  <small>
                    {LOC_LABEL[o.card.ref.l & ~LOC.OVERLAY] ?? ''}
                    {same > 1 ? ` · ${same}장` : ''}
                  </small>
                </span>
                <span className="bc-label">{label}</span>
                {cl?.text && <span className="bc-text">{cl.text}</span>}
              </span>
              <span className="bc-go">발동</span>
            </button>
          );
        })}
      </div>
    );
    if (!prompt.forced)
      actions = (
        <button type="button" className="bar-btn" onClick={() => send({ kind: 'chain', i: null })} data-ans={JSON.stringify({ kind: 'chain', i: null })} autoFocus>
          체인하지 않음
        </button>
      );
  } else if (prompt && fieldPick && prompt.kind === 'select') {
    tone = 'tone-pick';
    text = matKindOf(prompt.hint) ? (picks.length ? '고른 카드를 다시 누르면 뺍니다' : '빛나는 카드를 누르세요') : `${prompt.hint ?? '카드를 고르세요'} (${prompt.min === prompt.max ? prompt.min : `${prompt.min}~${prompt.max}`}장${prompt.max > 1 ? `, ${picks.length}장 고름${picks.length ? ' · 다시 누르면 뺍니다' : ''}` : ''})`;
    const ok = picks.length >= prompt.min && picks.length <= prompt.max;
    actions = (
      <>
        {prompt.cancel && (
          <button type="button" className="bar-btn quiet" onClick={() => send({ kind: 'select', picks: null })} data-ans={JSON.stringify({ kind: 'select', picks: null })}>
            취소
          </button>
        )}
        {!(prompt.max === 1 && prompt.min === 1) && (
          <button type="button" className="bar-btn" disabled={!ok} onClick={() => send({ kind: 'select', picks })} data-ans-select="1">
            결정
          </button>
        )}
      </>
    );
  } else if (prompt && fieldPick && prompt.kind === 'unselect') {
    tone = 'tone-pick';
    text = matKindOf(prompt.hint) ? (prompt.unselect.length ? '고른 카드를 다시 누르면 뺍니다' : '빛나는 카드를 누르세요') : `${prompt.hint ?? '카드를 고르세요'} (${prompt.unselect.length}장 고름${prompt.unselect.length ? ', 고른 카드를 다시 누르면 뺍니다' : ''})`;
    if (prompt.canFinish || prompt.canCancel)
      actions = (
        <button type="button" className="bar-btn" onClick={() => send({ kind: 'unselect', i: null })} data-ans={JSON.stringify({ kind: 'unselect', i: null })}>
          {prompt.canFinish ? '결정' : '취소'}
        </button>
      );
  } else if (waiting) text = '상대가 고르는 중…';
  if (!text && !status && !error) return null;
  return (
    <div className={`prompt-bar ${tone}${prompt?.retry || error ? ' warn' : ''}`} role="status" aria-live="polite">
      <div className="pb-row">
        <span className="pb-text">
          {status && <b>{status} </b>}
          {prompt?.retry ? '그 선택은 할 수 없습니다. 다시 고르세요. ' : error ? `${error} ` : ''}
          {text}
        </span>
        {actions && <span className="pb-actions">{actions}</span>}
      </div>
      {extra}
    </div>
  );
}

/* ───────────── 가운데 창 (필드 밖 카드 고르기, 예/아니오 등) ───────────── */
function PromptDialog({ prompt, picks, setPicks, send, onInspect }: { prompt: Prompt; picks: number[]; setPicks: (p: number[]) => void; send: (a: Answer) => void; onInspect: (code: number) => void }) {
  const cardBtn = (pc: PromptCard, i: number, selected: boolean, onClick: () => void, extra?: string) => (
    <button key={i} type="button" data-pcode={pc.code} data-pref={refKey(pc.ref)} className={`pick${selected ? ' on' : ''}`} onClick={onClick} onMouseEnter={() => pc.code && onInspect(pc.code)}>
      <Piece view={{ code: pc.code, pos: pc.code === 0 && pc.pos ? pc.pos : POS.FACEUP_ATTACK }} size="md" />
      <span className="pick-name">{nameOf(pc.code)}</span>
      <span className="pick-loc">
        {pc.ref.c === prompt.player ? '내' : '상대'} {LOC_LABEL[pc.ref.l & ~LOC.OVERLAY] ?? LOC_LABEL[pc.ref.l] ?? ''}
        {extra ? ` · ${extra}` : ''}
      </span>
      {pc.desc && pc.desc !== '효과' && <span className="pick-desc">{pc.desc}</span>}
    </button>
  );
  /** 카드가 있는 곳 (내 패, 내 필드, 상대 필드, 묘지 …) 별로 나눠 보여 준다 */
  const whereOf = (pc: PromptCard) => {
    const who = pc.ref.c === prompt.player ? '내' : '상대';
    const l = pc.ref.l & ~LOC.OVERLAY;
    if (pc.ref.l & LOC.OVERLAY) return `${who} 엑시즈 소재`;
    if (l & (LOC.MZONE | LOC.SZONE | LOC.FZONE | LOC.PZONE)) return `${who} 필드`;
    return `${who} ${LOC_LABEL[l] ?? ''}`;
  };
  const grouped = (cards: PromptCard[], render: (pc: PromptCard, i: number) => React.ReactNode) => {
    const groups = new Map<string, number[]>();
    cards.forEach((pc, i) => groups.set(whereOf(pc), [...(groups.get(whereOf(pc)) ?? []), i]));
    // 패·덱·묘지·제외·엑스트라 덱은 덱 편집과 같은 순서(종류 → 레벨 → 이름)로. 필드는 자리 순서 그대로
    const cmp = compareCards('kind');
    for (const [g, idx] of groups) {
      if (g.endsWith('필드') || g.endsWith('엑시즈 소재')) continue;
      idx.sort((x, y) => {
        const a = cardOf(cards[x].code);
        const b = cardOf(cards[y].code);
        if (!a || !b) return (a ? -1 : 1) - (b ? -1 : 1) || x - y;
        return cmp(a, b) || x - y;
      });
    }
    // 카드가 많으면 작게 해서 한 화면에 다 보이게 (그래도 넘치면 그때만 스크롤)
    const n = cards.length;
    const density = n > 16 ? ' tiny' : n > 7 ? ' compact' : '';
    return (
      <div className={`pick-groups${density}`}>
        {[...groups].map(([g, idx]) => (
          <section key={g} className="pick-group">
            <h3>
              {g} <small>{idx.length}장</small>
            </h3>
            <div className="picks">{idx.map((i) => render(cards[i], i))}</div>
          </section>
        ))}
      </div>
    );
  };
  const toggle = (i: number, max: number) => {
    if (picks.includes(i)) setPicks(picks.filter((x) => x !== i));
    else if (max === 1) setPicks([i]);
    else if (picks.length < max) setPicks([...picks, i]);
  };

  let body: React.ReactNode = null;
  let title = prompt.hint ?? '';
  let small = false;
  switch (prompt.kind) {
    case 'idle':
    case 'battle':
    case 'place':
    case 'chain':
      return null;
    case 'effectyn': {
      small = true;
      title = '효과 발동';
      body = (
        <>
          <div className="yn-card" onMouseEnter={() => onInspect(prompt.card.code)}>
            <Piece view={{ code: prompt.card.code, pos: POS.FACEUP_ATTACK }} size="md" />
            <div>
              <b>{nameOf(prompt.card.code)}</b>
              {prompt.card.desc && prompt.card.desc !== '효과' && !prompt.card.desc.endsWith('?') && <p className="yn-desc">{prompt.card.desc}</p>}
              {(() => {
                const cl = effectClause(cardOf(prompt.card.code), prompt.card.desc?.endsWith('?') ? '' : prompt.card.desc);
                return cl?.text ? (
                  <p className="yn-text">
                    <b>{cl.no}</b> {cl.text}
                  </p>
                ) : null;
              })()}
              <p>이 효과를 발동하시겠습니까?</p>
            </div>
          </div>
          <div className="dialog-actions">
            <button type="button" className="btn" onClick={() => send({ kind: 'effectyn', yes: false })} data-ans={JSON.stringify({ kind: 'effectyn', yes: false })}>
              발동하지 않음
            </button>
            <button type="button" className="btn primary" onClick={() => send({ kind: 'effectyn', yes: true })} data-ans={JSON.stringify({ kind: 'effectyn', yes: true })} autoFocus>
              발동
            </button>
          </div>
        </>
      );
      break;
    }
    case 'yesno':
      small = true;
      title = prompt.desc;
      body = (
        <div className="dialog-actions">
          <button type="button" className="btn" onClick={() => send({ kind: 'yesno', yes: false })} data-ans={JSON.stringify({ kind: 'yesno', yes: false })}>
            아니오
          </button>
          <button type="button" className="btn primary" onClick={() => send({ kind: 'yesno', yes: true })} data-ans={JSON.stringify({ kind: 'yesno', yes: true })} autoFocus>
            예
          </button>
        </div>
      );
      break;
    case 'option':
      small = true;
      title = prompt.hint ?? '하나를 고르세요';
      body = (
        <div className="options">
          {prompt.options.map((o) => (
            <button key={o.i} type="button" className="btn opt" onClick={() => send({ kind: 'option', i: o.i })} data-ans={JSON.stringify({ kind: 'option', i: o.i })}>
              {o.desc}
            </button>
          ))}
        </div>
      );
      break;
    case 'select': {
      const ok = picks.length >= prompt.min && picks.length <= prompt.max;
      const quick = prompt.min === 1 && prompt.max === 1;
      title = `${prompt.hint ?? '카드를 고르세요'} (${prompt.min === prompt.max ? prompt.min : `${prompt.min}~${prompt.max}`}장)`;
      body = (
        <>
          {grouped(prompt.cards, (c, i) => cardBtn(c, i, picks.includes(i), () => (quick ? send({ kind: 'select', picks: [i] }) : toggle(i, prompt.max))))}
          <div className="dialog-actions">
            {prompt.cancel && (
              <button type="button" className="btn" onClick={() => send({ kind: 'select', picks: null })} data-ans={JSON.stringify({ kind: 'select', picks: null })}>
                취소
              </button>
            )}
            {!quick && (
              <button type="button" className="btn primary" disabled={!ok} onClick={() => send({ kind: 'select', picks })} data-ans-select="1">
                결정 ({picks.length})
              </button>
            )}
          </div>
        </>
      );
      break;
    }
    case 'unselect': {
      const chosen = prompt.unselect.length;
      title = `${prompt.hint ?? '카드를 고르세요'} (${prompt.min === prompt.max ? prompt.min : `${prompt.min}~${prompt.max}`}장, ${chosen}장 고름)`;
      body = (
        <>
          {grouped([...prompt.unselect, ...prompt.select], (c, i) =>
            i < prompt.unselect.length
              ? cardBtn(c, 1000 + i, true, () => send({ kind: 'unselect', i: prompt.select.length + i }))
              : cardBtn(c, i, false, () => send({ kind: 'unselect', i: i - prompt.unselect.length })),
          )}
          <div className="dialog-actions">
            <span className="muted">고른 카드를 다시 누르면 취소됩니다.</span>
            {(prompt.canFinish || prompt.canCancel) && (
              <button type="button" className={prompt.canFinish ? 'btn primary' : 'btn'} onClick={() => send({ kind: 'unselect', i: null })} data-ans={JSON.stringify({ kind: 'unselect', i: null })}>
                {prompt.canFinish ? '결정' : '취소'}
              </button>
            )}
          </div>
        </>
      );
      break;
    }
    case 'sum': {
      const total = picks.reduce((a, i) => a + (prompt.cards[i].value[0] ?? 0), 0) + prompt.must.reduce((a, c) => a + c.value[0], 0);
      title = `${prompt.hint ?? '카드를 고르세요'} (합계 ${prompt.atLeast ? `${prompt.target} 이상` : prompt.target})`;
      body = (
        <>
          <div className="picks">{prompt.cards.map((c, i) => cardBtn(c, i, picks.includes(i), () => toggle(i, 99), `값 ${c.value.join('/')}`))}</div>
          <div className="dialog-actions">
            <LevelGauge info={{ kind: 'sum', cur: total, target: prompt.target, atLeast: prompt.atLeast, name: null }} />
            <button type="button" className="btn primary" onClick={() => send({ kind: 'sum', picks })} data-ans-select="1">
              결정
            </button>
          </div>
        </>
      );
      break;
    }
    case 'position': {
      small = true;
      const label: Record<number, string> = { 1: '앞면 공격 표시', 2: '뒷면 공격 표시', 4: '앞면 수비 표시', 8: '뒷면 수비 표시' };
      title = `「${nameOf(prompt.code)}」 표시 형식`;
      body = (
        <div className="options pos-options">
          {prompt.positions.map((p) => (
            <button key={p} type="button" className="pos-opt" onClick={() => send({ kind: 'position', position: p })} data-ans={JSON.stringify({ kind: 'position', position: p })}>
              <Piece view={{ code: p & (POS.FACEDOWN_ATTACK | POS.FACEDOWN_DEFENSE) ? 0 : prompt.code, pos: p }} size="md" />
              <span>{label[p]}</span>
            </button>
          ))}
        </div>
      );
      break;
    }
    case 'number':
      small = true;
      title = prompt.hint ?? '숫자를 고르세요';
      body = (
        <div className="options">
          {prompt.options.map((n, i) => (
            <button key={i} type="button" className="btn opt" onClick={() => send({ kind: 'number', i })} data-ans={JSON.stringify({ kind: 'number', i })}>
              {n}
            </button>
          ))}
        </div>
      );
      break;
  }
  return (
    <div className="dialog-wrap">
      <div className={`dialog${small ? ' small' : ''}`} role="dialog" aria-label={title}>
        <h2>{title}</h2>
        {prompt.retry && <p className="error">그 선택은 할 수 없습니다. 다시 고르세요.</p>}
        {body}
      </div>
    </div>
  );
}

function SidePanel({
  title,
  cards,
  loc,
  seat,
  actionsByKey,
  selectedKey,
  gold,
  onPick,
  onInspect,
  onClose,
}: {
  title: string;
  cards: CardView[];
  loc: number;
  seat: Seat;
  actionsByKey: Map<string, MenuAction[]>;
  selectedKey: string | null;
  gold: boolean;
  onPick: (key: string, code: number) => void;
  onInspect: (code: number) => void;
  onClose: () => void;
}) {
  return (
    <aside className="side-panel" role="dialog" aria-label={title}>
      <div className="sp-head">
        <b>
          {title} <small>{cards.reduce((n, c) => n + ((c as CardView & { _n?: number })._n ?? 1), 0)}장</small>
        </b>
        <button type="button" className="dock-x" onClick={onClose}>
          닫기
        </button>
      </div>
      {cards.length === 0 && <p className="sp-empty">카드가 없습니다.</p>}
      <div className="sp-list">
        {cards.map((c, i) => {
          const idx = (c as CardView & { _i?: number })._i ?? i;
          const key = refKey({ c: seat, l: loc, s: idx });
          const faceUpEx = loc === LOC.EXTRA && !!c.code && !isFaceDown(c.pos);
          const can = actionsByKey.has(key);
          return (
            <button
              key={i}
              type="button"
              className={`sp-item${can ? (gold ? ' gold' : ' act') : ''}${selectedKey === key ? ' on' : ''}`}
              onClick={() => (can ? onPick(key, c.code) : c.code && onInspect(c.code))}
              onMouseEnter={() => c.code && onInspect(c.code)}
            >
              <Piece view={{ ...c, pos: c.code ? POS.FACEUP_ATTACK : c.pos }} size="md" />
              <span>
                {nameOf(c.code)}
                {(c as CardView & { _n?: number })._n! > 1 && <em className="sp-up">×{(c as CardView & { _n?: number })._n}</em>}
                {faceUpEx && <em className="sp-up">앞면</em>}
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}

/** BS 필드: 바이오 코어 연구소의 설계도 같은 내 쪽 필드 (업적 보상) */
function BsFieldDeco() {
  const u = useId().replace(/:/g, '');
  const id = (n: string) => `${n}-${u}`;
  return (
    <div className="bsf-deco" aria-hidden="true">
      <svg className="bsf-svg" viewBox="0 0 1000 400" preserveAspectRatio="none">
        <defs>
          <pattern id={id('bsf-grid')} width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20 0H0V20" fill="none" stroke="rgba(120,230,255,0.10)" strokeWidth="0.6" />
          </pattern>
          <pattern id={id('bsf-grid2')} width="100" height="100" patternUnits="userSpaceOnUse">
            <path d="M100 0H0V100" fill="none" stroke="rgba(120,230,255,0.18)" strokeWidth="1" />
          </pattern>
          <filter id={id('bsf-glow')} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id={id('bsf-trace')} x1="0" x2="1">
            <stop offset="0" stopColor="#3ff2c6" stopOpacity="0" />
            <stop offset="0.5" stopColor="#3ff2c6" stopOpacity="0.9" />
            <stop offset="1" stopColor="#3ff2c6" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="1000" height="400" fill={`url(#${id('bsf-grid')})`} />
        <rect width="1000" height="400" fill={`url(#${id('bsf-grid2')})`} />
        {/* 회로 배선 */}
        <g className="bsf-wires" fill="none" stroke="rgba(63,242,198,0.5)" strokeWidth="2.5" filter={`url(#${id('bsf-glow')})`}>
          <path d="M0 200 H120 L150 170 H330 L360 200 H640 L670 230 H850 L880 200 H1000" />
          <path d="M60 0 V60 L90 90 V310 L60 340 V400" />
          <path d="M940 0 V60 L910 90 V310 L940 340 V400" />
          <path d="M200 400 V350 L230 320 H770 L800 350 V400" />
        </g>
        <g className="bsf-pulse" fill="none" stroke="#b6fff0" strokeWidth="5" strokeLinecap="round" filter={`url(#${id('bsf-glow')})`}>
          <path d="M0 200 H120 L150 170 H330 L360 200 H640 L670 230 H850 L880 200 H1000" pathLength="100" />
          <path d="M200 400 V350 L230 320 H770 L800 350 V400" pathLength="100" />
          <path d="M60 0 V60 L90 90 V310 L60 340 V400" pathLength="100" />
          <path d="M940 400 V340 L910 310 V90 L940 60 V0" pathLength="100" />
        </g>
        {/* 배선 이음점: 깜박이는 노드 */}
        <g className="bsf-nodes" fill="#3ff2c6" filter={`url(#${id('bsf-glow')})`}>
          {[[150, 170], [330, 170], [360, 200], [640, 200], [670, 230], [850, 230], [90, 90], [90, 310], [910, 90], [910, 310], [230, 320], [770, 320]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="5" style={{ animationDelay: `${(i * 0.37) % 2.2}s` }} />
          ))}
        </g>
        {/* 반응로 고리 */}
        <g className="bsf-core" transform="translate(500 200)">
          <circle r="190" fill="rgba(63,242,198,0.05)" className="bsf-breathe" />
          <circle r="150" fill="none" stroke="rgba(120,230,255,0.35)" strokeWidth="1.5" strokeDasharray="4 6" className="bsf-spin-r" />
          <circle r="118" fill="none" stroke="rgba(63,242,198,0.55)" strokeWidth="4" strokeDasharray="60 14" className="bsf-spin" filter={`url(#${id('bsf-glow')})`} />
          <circle r="86" fill="none" stroke="rgba(120,230,255,0.4)" strokeWidth="1.5" />
          <path d="M-28 -48 L28 -48 L56 0 L28 48 L-28 48 L-56 0 Z" fill="rgba(63,242,198,0.14)" stroke="#3ff2c6" strokeWidth="2.5" filter={`url(#${id('bsf-glow')})`} className="bsf-breathe" />
          <text className="bsf-core-text" y="6" textAnchor="middle" fill="rgba(182,255,240,0.85)" fontSize="18" fontWeight="800" fontFamily="ui-monospace, Menlo, monospace" letterSpacing="3">CORE</text>
        </g>
        {/* 눈금 */}
        <g stroke="rgba(120,230,255,0.35)" strokeWidth="1">
          {Array.from({ length: 51 }, (_, i) => (
            <line key={i} x1={i * 20} y1="0" x2={i * 20} y2={i % 5 === 0 ? 10 : 5} />
          ))}
        </g>
      </svg>
      <span className="bsf-label l1">BS-LAB · BIO CORE REACTOR</span>
      <span className="bsf-label l2">SECTOR 01 · A / D / H</span>
      <span className="bsf-scan" />
      <span className="bsf-hazard" />
      <span className="bsf-rim" />
    </div>
  );
}
