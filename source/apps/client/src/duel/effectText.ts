// 발동한 효과의 짧은 이름(엔진의 desc: "② BS 마법 카드 서치")으로 카드 텍스트에서 그 효과 문단을 찾는다.
import type { Card } from '@core-duel/shared';

const CIRCLED = '①②③④⑤⑥⑦⑧⑨';

const clauses = (text: string | null | undefined): Map<string, string> => {
  const m = new Map<string, string>();
  if (!text) return m;
  // 번호로 시작하지 않는 줄(●로 시작하는 세부 항목 등)은 바로 앞 효과에 이어 붙인다
  let cur: string | null = null;
  for (const line of text.split('\n')) {
    const t = line.trim();
    if (!t) continue;
    if (CIRCLED.includes(t[0])) {
      cur = t[0];
      m.set(cur, t.slice(1).replace(/^[:：]\s*/, '').trim());
    } else if (cur) m.set(cur, `${m.get(cur)}\n${t}`);
  }
  return m;
};

/** 발동한 효과의 번호와 본문. 못 찾으면 null */
export function effectClause(card: Card | undefined, desc: string | null | undefined): { no: string; text: string } | null {
  if (!card) return null;
  const t = card.texts;
  const d = (desc ?? '').trim();
  if (d.startsWith('펜듈럼')) {
    const p = clauses(t.pendulum);
    const first = [...p.entries()][0];
    return first ? { no: `펜듈럼 ${first[0]}`, text: first[1] } : null;
  }
  const body = t.monster ?? t.effect ?? null;
  const all = clauses(body);
  const no = d && CIRCLED.includes(d[0]) ? d[0] : null;
  if (no && all.has(no)) return { no, text: all.get(no)! };
  // 번호가 없는 짧은 이름: 효과가 하나뿐이면 그 효과, 마법/함정은 본문 전체
  if (all.size === 1) {
    const [k, v] = [...all.entries()][0];
    return { no: k, text: v };
  }
  if (!all.size && body && !card.types.includes('monster')) return { no: '', text: body.trim() };
  return null;
}
