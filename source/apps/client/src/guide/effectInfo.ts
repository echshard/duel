// 카드 원문에서 효과마다 "언제 쓸 수 있는지 / 무엇을 대가로 내는지 / 1턴에 몇 번인지"를 뽑는다.
// 튜토리얼 레슨에서 그 카드를 실제로 쓰는 단계도 모은다.
import { LESSONS, type Card } from '@core-duel/shared';

export interface EffectInfo {
  /** 언제 쓸 수 있는지 (쉬운 말) */
  when?: string;
  /** 발동할 때 내는 대가 */
  cost?: string;
  /** 1턴에 몇 번 */
  limit?: string;
  /** 발동 없이 계속 적용되는 효과 */
  passive?: boolean;
}

const MARK = '①②③④⑤⑥';

const WHEN: [RegExp, string][] = [
  [/전투로 상대 몬스터를 파괴했을/, '전투로 상대 몬스터를 파괴했을 때'],
  [/엑시즈 몬스터가 필드에서 묘지로 보내졌을/, '묘지에 있을 때, 내 엑시즈 몬스터가 묘지로 가면'],
  [/대신에? 묘지의 이 카드를 제외할 수 있다/, '내 확격보 몬스터가 효과로 파괴될 때, 묘지에서 대신'],
  [/대신 이 카드의 엑시즈 소재를/, '내 엑시즈 몬스터가 파괴될 때 대신'],
  [/장착되어 있는 이 카드를/, 'BC 같은 몬스터에 장착되어 있을 때, 내 턴이든 상대 턴이든'],
  [/자신 \/ 상대 턴에|자신 또는 상대 턴에|상대 턴에도/, '내 턴이든 상대 턴이든'],
  [/자신 또는 상대 메인 페이즈에/, '내 메인 페이즈나 상대 메인 페이즈에'],
  [/상대 메인 페이즈에/, '상대 메인 페이즈에'],
  [/발동했을 때|발동한 때/, '상대(또는 누군가)가 효과를 쓸 때 끼어들어서'],
  [/공격 선언시|공격 선언 시/, '공격 선언 때'],
  [/소환에 성공했을 경우|소환했을 경우|소환했을 때|소환 \/ 특수 소환에 성공/, '소환에 성공했을 때 (발동할지 물어봐요)'],
  [/싱크로 소재로[^.]*묘지로 보내졌을|싱크로 소재로서 묘지로/, '싱크로 재료로 묘지에 갔을 때'],
  [/의식 소환의 소재로 묘지로/, '의식 재료로 묘지에 갔을 때'],
  [/융합 소재로서 제외되었을/, '융합 재료로 제외됐을 때'],
  [/엑시즈 몬스터의 효과를 발동하기 위해 제거되었을/, '엑시즈 재료로 있다가 떼어졌을 때'],
  [/링크 소재로서 필드에서 보내졌을/, '링크 재료로 필드를 떠날 때'],
  [/묘지로 보내졌을|묘지로 보내질|묘지로 보내졌을 때/, '묘지로 갔을 때'],
  [/상대에 의해 파괴되었을/, '상대에게 파괴됐을 때'],
  [/파괴되었을|파괴될 경우/, '파괴됐을 때'],
  [/제외되었을/, '제외됐을 때'],
  [/릴리스되었을/, '릴리스됐을 때'],
  [/드로우 이외의 방법으로 패에 넣어졌을|패에 넣어졌을/, '서치 등으로 패에 들어왔을 때'],
  [/패에서 특수 소환할 수 있다|패에서 수비 표시로 특수 소환할 수 있다/, '조건이 맞으면 내 메인 페이즈에 패에서 바로'],
  [/패에 존재할 경우, 자신의 메인 페이즈에/, '패에 있을 때 내 메인 페이즈에'],
  [/묘지에 존재할 경우|묘지의 이 카드를 제외하고/, '묘지에 있을 때 내 메인 페이즈에'],
  [/자신(의)? 메인 페이즈에|자신 메인 페이즈에/, '내 메인 페이즈에'],
];

const PASSIVE = /존재하는 한|이 카드는 [^.]*받지 않|효과로는 파괴되지 않는다|필드에 1장밖에|공격력은 상승한다|올린다\.$|자신 필드의 몬스터는 전투로 파괴되지 않는다/;

/** 발동 대가: "~하고 발동할 수 있다" 앞의 행동 */
function costOf(t: string): string | undefined {
  const m = t.match(/([^.,]*?(?:버리고|릴리스하고|제외하고|파괴하고|지불하고|보내고|되돌리고|제거하고))\s*발동할 수 있다/) ?? t.match(/([^.,]*?파괴하는 것을) 코스트로/);
  if (!m) return undefined;
  let c = m[1].trim().replace(/^[①-⑥]:?\s*/, '');
  c = c.replace(/^.*?(페이즈에|턴에|경우에?|때)\s*/, '').replace(/^도\s*/, '').trim();
  if (!c || c.length > 60) return undefined;
  return c.replace(/하고$/, '하기').replace(/버리고$/, '버리기').replace(/제외하고$/, '제외하기').replace(/릴리스하고$/, '릴리스하기').replace(/파괴하고$/, '파괴하기').replace(/지불하고$/, '지불하기').replace(/보내고$/, '보내기').replace(/되돌리고$/, '되돌리기').replace(/제거하고$/, '제거하기').replace(/파괴하는 것을$/, '파괴하기');
}

function parseText(text: string | null | undefined, prefix: string, out: Map<string, EffectInfo>, isSpellTrap = false, isField = false) {
  if (!text) return;
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  let limited = '';
  let twice = false;
  let pendLimited = false;
  for (const l of lines) {
    const m = l.match(/이 카드명의 ([①-⑥]+)의? ?효과는 (각각 )?1턴에 1번/);
    if (m) limited += m[1];
    if (/이 카드명의 펜듈럼 효과는 1턴에 1번/.test(l)) pendLimited = true;
    if (/이 카드명의 효과는 1턴에 1번/.test(l)) twice = false;
  }
  const whole = /이 카드명의 효과는 1턴에 1번/.test(text);
  // 효과 덩어리 나누기: ①로 시작하는 줄부터 다음 번호 전까지 (-나 ● 줄은 붙인다)
  const chunks: [string, string][] = [];
  for (const l of lines) {
    const n = MARK.includes(l[0]) ? l[0] : null;
    if (n) chunks.push([n, l]);
    else if (chunks.length && /^[-●]/.test(l)) chunks[chunks.length - 1][1] += ' ' + l;
  }
  // 번호가 없는 한 덩어리 효과 (예: 패 트랩) 는 ①로 본다
  if (!chunks.length) {
    const body = lines.filter((l) => !/^이 카드명의/.test(l)).join(' ');
    if (body) chunks.push(['①', body]);
  }
  for (const [n, t] of chunks) {
    const info: EffectInfo = {};
    // 따옴표 안의 다른 효과 문구는 빼고 본다 (예: "자신 메인 페이즈에 발동할 수 있다"고 쓰여 있는 효과)
    const bare = t.replace(/"[^"]*"/g, '');
    // 마법·함정의 ①은 카드를 발동하는 것 자체가 효과다 (필드 마법은 제외)
    const cardItself = isSpellTrap && !isField && n === '①';
    const activates = cardItself || /수 있다/.test(bare);
    for (const [re, w] of WHEN)
      if (re.test(bare)) {
        info.when = w;
        break;
      }
    info.cost = costOf(t);
    if (/1턴에 2번/.test(t)) info.limit = '1턴에 2번';
    else if (limited.includes(n) || whole || (prefix && pendLimited) || /1턴에 1번/.test(t)) info.limit = '1턴에 1번';
    const perCard = text.match(/이 카드명의 카드는 1턴에 (\d)장/);
    if (cardItself && perCard) info.limit = `이 이름의 카드는 1턴에 ${perCard[1]}장`;
    if (!activates) {
      info.passive = true;
      info.when = /발동했을 때/.test(bare) ? '상대가 효과를 쓸 때마다 자동으로' : /파괴될 경우/.test(bare) ? '파괴될 때 자동으로' : /엔드 페이즈에/.test(bare) ? '내 턴이 끝날 때 자동으로' : /특수 소환했을 경우|싱크로 소환했을 경우/.test(bare) ? '소환되면 자동으로' : undefined;
      delete info.limit;
      if (/1턴에 2번/.test(t)) info.limit = '1턴에 2번';
    }
    out.set(prefix + n, info);
  }
  void twice;
}

const OVERRIDE: Record<string, Record<string, EffectInfo>> = {
  '확격보 · 스카이블루 A': { '③': { passive: true, when: undefined, limit: undefined }, '④': { passive: true, when: undefined, limit: undefined } },
};

const cache = new Map<number, Map<string, EffectInfo>>();
/** 카드의 효과별 정보. 열쇠는 가이드의 번호와 같다 ('①', '펜듈럼 ①') */
export function effectInfo(card: Card): Map<string, EffectInfo> {
  const hit = cache.get(card.id);
  if (hit) return hit;
  const out = new Map<string, EffectInfo>();
  const t = card.texts as Record<string, string | null | undefined>;
  parseText(t.pendulum, '펜듈럼 ', out);
  const st = card.types.includes('spell') || card.types.includes('trap');
  parseText(t.monster ?? t.effect, '', out, st, card.types.includes('field'));
  // 문장만으로 알기 어려운 것 바로잡기: A의 ③④는 다른 카드에 주는 계속 효과
  for (const [k, v] of Object.entries(OVERRIDE[card.name] ?? {})) out.set(k, { ...out.get(k), ...v });
  cache.set(card.id, out);
  return out;
}

export interface UsageStep {
  lessonId: string;
  lessonTitle: string;
  step: number;
  total: number;
  kind: 'use' | 'pick';
  say: string;
}

/** 튜토리얼 레슨에서 이 카드를 쓰거나 고르는 단계 */
export function usageOf(card: Card): UsageStep[] {
  const out: UsageStep[] = [];
  for (const l of LESSONS) {
    l.steps.forEach((st, i) => {
      const d = st.do;
      if (!d) return;
      const m = d.match(/^(act|sp|summon|set|sset|chain|pick|attack)\s+(.+)$/);
      if (!m) return;
      const names = m[1] === 'pick' ? m[2].split(',').map((x) => x.trim()) : [m[2].split('|')[0].trim()];
      if (!names.includes(card.name)) return;
      out.push({ lessonId: l.id, lessonTitle: l.title, step: i + 1, total: l.steps.length, kind: m[1] === 'pick' ? 'pick' : 'use', say: st.say });
    });
  }
  return out;
}

/** 대가·타이밍이 문장에 없을 때 카드 종류로 채운다 */
export function fillByKind(card: Card, label: string, info: EffectInfo): EffectInfo {
  if (info.when || info.passive) return info;
  const t = card.types;
  if (label.startsWith('펜듈럼')) return { ...info, when: '펜듈럼 존에 있을 때 내 메인 페이즈에' };
  if (t.includes('trap')) return { ...info, when: t.includes('counter') ? '세트해 두고, 상대가 효과를 쓸 때' : '세트한 다음 턴부터, 내 턴이든 상대 턴이든' };
  if (t.includes('quick-play')) return { ...info, when: '내 턴엔 패에서, 상대 턴엔 세트해 둔 상태에서' };
  if (t.includes('continuous') && label === '①') return { ...info, when: '이 카드를 발동할 때 함께' };
  if (t.includes('spell')) return { ...info, when: '내 메인 페이즈에 패에서' };
  if (t.includes('monster')) return { ...info, when: '필드에 있을 때 내 메인 페이즈에' };
  return info;
}

/** 게임 화면에서 이 효과를 쓰는 법 (누를 곳) */
export function howTo(card: Card, label: string, info: EffectInfo, fetchWhat?: string): string {
  const parts: string[] = [];
  const w = info.when ?? '';
  const isSpell = card.types.includes('spell');
  const isTrap = card.types.includes('trap');
  if (info.passive) parts.push(w.includes('자동') ? '따로 누를 건 없어요. 조건이 되면 저절로 적용돼요.' : '필드에 두기만 하면 계속 적용돼요. 누를 건 없어요.');
  else if ((isSpell || isTrap) && label !== '①' && !/묘지|갔을 때|됐을 때|가면|대신/.test(w))
    parts.push(/상대/.test(w) ? `필드에 있을 때, 상대 턴에 아래 띠에 이 카드가 뜨면 눌러요 (또는 카드를 누르고 「발동 · ${label}」).` : `필드에 앞면으로 있는 이 카드를 누르고 「발동 · ${label}」.`);
  else if (label.startsWith('펜듈럼')) parts.push('먼저 패의 이 카드를 누르고 「펜듈럼 존에 발동」으로 양 끝 칸에 놓아요. 그다음 그 카드를 누르고 「발동 · 펜듈럼」.');
  else if (/장착되어 있을 때/.test(w)) parts.push('장착된 이 카드(마법·함정 칸)를 누르고 「발동」. 상대 턴이면 아래 띠에서 이 카드를 눌러요.');
  else if (/끼어들어서|상대 메인 페이즈|내 턴이든 상대 턴이든|상대 메인 페이즈에/.test(w) && !isSpell && !isTrap) parts.push('상대가 움직일 때 아래 띠에 이 카드가 뜨면 눌러요. 내 턴이면 카드를 누르고 「발동」.');
  else if (/갔을 때|됐을 때|들어왔을 때|성공했을 때|떠날 때|가면/.test(w)) parts.push('그 일이 일어나면 발동할지 묻는 창이 떠요. 이 효과를 고르거나 「예」를 눌러요.');
  else if (/패에서 바로/.test(w)) parts.push('패의 이 카드를 누르고 「특수 소환」.');
  else if (/패에 있을 때/.test(w)) parts.push(`패의 이 카드를 누르고 「발동 · ${label}」.`);
  else if (/묘지에 있을 때/.test(w)) parts.push('묘지 칸을 열고 이 카드를 누른 뒤 「발동」.');
  else if (isTrap) parts.push('먼저 패에서 「세트」해 두고, 다음 턴부터 그 카드를 누르거나 아래 띠에서 「발동」.');
  else if (card.types.includes('quick-play')) parts.push('내 턴엔 패의 카드를 누르고 「발동」. 상대 턴에 쓰려면 미리 「세트」해 두세요.');
  else if (isSpell) parts.push('패의 이 카드를 누르고 「발동」.');
  else parts.push(`필드의 이 카드를 누르고 「발동 · ${label}」.`);
  if (info.cost) parts.push(`먼저 대가로 ${info.cost.replace(/기$/, '기를')} 해요.`.replace('하기를 해요', '해요').replace(/기를 해요$/, '기 해요'));
  if (fetchWhat) parts.push(`그다음 가져올 카드(${fetchWhat})를 골라요.`);
  return parts.join(' ');
}

/** 카드 원문에서 그 번호 효과의 문장 (가이드 번호: '①', '펜듈럼 ①', '소환', '발동', 확격보하라의 '2장' 등) */
export function originalEffect(card: Card, label: string): string | undefined {
  const t = card.texts as Record<string, string | null | undefined>;
  const pend = label.startsWith('펜듈럼');
  const text = pend ? t.pendulum : t.monster ?? t.effect;
  if (!text) return undefined;
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  const n = pend ? label.replace('펜듈럼', '').trim() : label;
  if (label === '소환') {
    const pre = lines.filter((l) => !MARK.includes(l[0]) && !/^이 카드명의/.test(l)).filter((_, i, a) => a.indexOf(_) === i);
    const head = [] as string[];
    for (const l of lines) {
      if (MARK.includes(l[0]) || /^이 카드명의 [①-⑥]/.test(l)) break;
      head.push(l);
    }
    void pre;
    const out = head.join('\n');
    return [card.materials ? `소재: ${card.materials.replace(/^(융합 )?소재:\s*/, '')}` : '', out].filter(Boolean).join('\n') || undefined;
  }
  if (label === '발동') return lines.filter((l) => /^이 카드명의 카드는/.test(l)).join('\n') || undefined;
  if (!MARK.includes(n[0])) {
    // 번호 없는 이름(예: '2장')은 그 줄을 찾는다
    return lines.find((l) => l.includes(`-${label}`) || l.startsWith(label)) ?? lines.find((l) => l.startsWith('①'));
  }
  const out: string[] = [];
  for (const l of lines) {
    if (MARK.includes(l[0])) {
      if (out.length) break;
      if (l[0] === n[0]) out.push(l);
    } else if (out.length && /^[-●]/.test(l)) out.push(l);
  }
  if (!out.length && n === '①') {
    const body = lines.filter((l) => !/^이 카드명의/.test(l));
    return body.join('\n') || undefined;
  }
  return out.join('\n') || undefined;
}
