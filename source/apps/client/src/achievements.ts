// 업적: 이 기기에 저장한다.
// 「BS 필드」: 선공을 「무작위」로 두고, 초월 난이도 CPU의 Claude 덱 세 개(BS·DH·확격보)를 각각 한 번씩 이기면 열린다.

const KEY = 'core-duel.achievements';
export const TRANSCEND_THEMES = ['BS', 'DH', '확격보'] as const;

export interface Achievements {
  /** 초월 + 선공 무작위로 이긴 CPU 덱 (테마 → 이긴 시각) */
  transcendWins: Partial<Record<(typeof TRANSCEND_THEMES)[number], number>>;
  /** BS 필드를 연 시각 */
  bsField?: number;
}

export function loadAchievements(): Achievements {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const a = JSON.parse(raw) as Partial<Achievements>;
      return { ...a, transcendWins: a.transcendWins ?? {} };
    }
  } catch {
    /* 못 읽으면 처음부터 */
  }
  return { transcendWins: {} };
}

function save(a: Achievements) {
  try {
    localStorage.setItem(KEY, JSON.stringify(a));
  } catch {
    /* 저장 못 해도 진행 */
  }
}

/** 초월 CPU를 선공 무작위로 이겼을 때 부른다. 이번에 업적이 새로 깨졌으면 true */
export function recordTranscendWin(theme: string): boolean {
  if (!(TRANSCEND_THEMES as readonly string[]).includes(theme)) return false;
  const a = loadAchievements();
  a.transcendWins[theme as (typeof TRANSCEND_THEMES)[number]] ??= Date.now();
  let unlocked = false;
  if (!a.bsField && TRANSCEND_THEMES.every((t) => a.transcendWins[t])) {
    a.bsField = Date.now();
    unlocked = true;
  }
  save(a);
  window.dispatchEvent(new CustomEvent('core-duel:achievement', { detail: { theme, unlocked } }));
  return unlocked;
}

export const hasBsField = () => !!loadAchievements().bsField;
