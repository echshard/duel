// 무작위 대전으로 스크립트 오류 찾기
// 사용: node --no-warnings --import tsx packages/engine/test/fuzz.ts [판 수] [시드]
import cardsJson from '../../cards/data/cards.json' with { type: 'json' };
import type { Card } from '@core-duel/shared';
import { DuelSession, loadCore, type Seat } from '../src/index';
import { makeNodeScriptReader } from '../src/node';
import type { Answer, Prompt } from '../src/protocol';

const cards = cardsJson as Card[];
const isExtra = (c: Card) => c.types.some((t) => ['fusion', 'synchro', 'xyz', 'link'].includes(t));
const N = Number(process.argv[2] ?? 40);
let seed = Number(process.argv[3] ?? 1);
const rnd = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
const pick = <T>(a: T[]): T => a[Math.floor(rnd() * a.length)];
const shuffle = <T>(a: T[]) => a.map((x) => [rnd(), x] as const).sort((p, q) => p[0] - q[0]).map((x) => x[1]);

const THEMES = ['BS', 'DH', '확격보'];
function deckFor(theme: string | null) {
  const pool = cards.filter((c) => !isExtra(c) && (!theme || c.theme === theme || (c.archetypes as string[]).includes(theme)));
  // 테마 카드 3장씩, 모자라면 다른 카드로 채운다
  const main: number[] = [];
  const all = cards.filter((c) => !isExtra(c));
  for (const src of [pool, pool, pool, shuffle(all), shuffle(all), shuffle(all)])
    for (const c of shuffle(src)) if (main.length < 40 && main.filter((x) => x === c.id).length < 3) main.push(c.id);
  const extra = cards.filter((c) => isExtra(c)).map((c) => c.id);
  return { main, extra };
}

function randomAnswer(p: Prompt, attempt: number): Answer {
  const passive = attempt > 2;
  switch (p.kind) {
    case 'idle': {
      if (!passive && p.actions.length && rnd() < 0.8) return { kind: 'idle', i: pick(p.actions).i };
      if (!p.canBattle && !p.canEnd && !p.actions.length) throw new Error('빈 idle: ' + JSON.stringify(p));
      return p.canBattle && (rnd() < 0.5 || !p.canEnd) ? { kind: 'idle', phase: 'battle' } : p.canEnd ? { kind: 'idle', phase: 'end' } : { kind: 'idle', i: p.actions[0].i };
    }
    case 'battle':
      if (p.actions.length && ((!passive && rnd() < 0.7) || (!p.canEnd && !p.canM2))) return { kind: 'battle', i: pick(p.actions).i };
      return p.canEnd ? { kind: 'battle', phase: 'end' } : { kind: 'battle', phase: 'main2' };
    case 'chain':
      if (p.forced) return { kind: 'chain', i: p.options[0].i };
      return !passive && p.options.length && rnd() < 0.6 ? { kind: 'chain', i: pick(p.options).i } : { kind: 'chain', i: null };
    case 'effectyn':
      return { kind: 'effectyn', yes: passive ? false : rnd() < 0.8 };
    case 'yesno':
      return { kind: 'yesno', yes: passive ? false : rnd() < 0.6 };
    case 'option':
      return { kind: 'option', i: pick(p.options).i };
    case 'select': {
      if (passive && p.cancel) return { kind: 'select', picks: null };
      const n = passive ? p.min : p.min + Math.floor(rnd() * (Math.min(p.max, p.cards.length) - p.min + 1));
      return { kind: 'select', picks: shuffle(p.cards.map((_, i) => i)).slice(0, n) };
    }
    case 'unselect':
      if ((p.canFinish || p.canCancel) && (passive || rnd() < 0.3)) return { kind: 'unselect', i: null };
      return { kind: 'unselect', i: Math.floor(rnd() * p.select.length) };
    case 'sum': {
      const picks: number[] = [];
      let total = p.must.reduce((a, c) => a + c.value[0], 0);
      for (const i of attempt > 0 ? p.cards.map((_, k) => k) : shuffle(p.cards.map((_, k) => k))) {
        if (total >= p.target) break;
        picks.push(i);
        total += p.cards[i].value[0];
      }
      return { kind: 'sum', picks };
    }
    case 'place':
      return { kind: 'place', zones: shuffle(p.zones).slice(0, p.count) };
    case 'position':
      return { kind: 'position', position: pick(p.positions) };
    case 'number':
      return { kind: 'number', i: Math.floor(rnd() * p.options.length) };
  }
}

const core = await loadCore();
const readScript = makeNodeScriptReader();
const errors = new Map<string, number>();
const stuck: string[] = [];
let turnsTotal = 0;
for (let g = 0; g < N; g++) {
  const t0 = g % 4 === 3 ? null : THEMES[g % 3];
  const t1 = g % 4 === 3 ? null : THEMES[(g + 1) % 3];
  const s = new DuelSession({ core, cards, readScript, decks: [deckFor(t0), deckFor(t1)], firstSeat: (g % 2) as Seat });
  s.setChainMode(0, 'always');
  s.setChainMode(1, 'always');
  s.start();
  let steps = 0;
  let attempt = 0;
  let lastId = -1;
  const hist: string[] = [];
  while (!s.ended && steps < 1500) {
    const p = s.currentPrompt;
    if (!p) {
      stuck.push(`판 ${g}: 선택지 없음`);
      break;
    }
    attempt = p.id === lastId || p.retry ? attempt + 1 : 0;
    lastId = p.id;
    if (attempt > 12) {
      stuck.push(`판 ${g}: 같은 선택에서 멈춤\n    ` + hist.slice(-30).filter((x, i, a) => i < 18 || x !== a[i - 1]).join('\n    ') + '\n    log: ' + s.stateFor(0, { keepEvents: true }).log.slice(-8).map((l) => l.text).join(' | '));
      s.forceEnd(p.player, 'timeout', 'fuzz');
      break;
    }
    const ans = randomAnswer(p, attempt);
    hist.push(`${p.kind}#${p.id}${p.retry ? 'R' : ''} p${p.player} -> ${JSON.stringify(ans).slice(0, 70)}${p.kind === 'select' || p.kind === 'chain' ? ' ' + JSON.stringify((p as any).cards ?? (p as any).options).slice(0, 160) : ''}`);
    const tA = Date.now();
    const err = s.respond(p.player, ans, p.id);
    if (err) hist[hist.length - 1] += ' ERR ' + err;
    const dt = Date.now() - tA;
    if (dt > 300) console.log('slow', dt, p.kind, JSON.stringify(ans).slice(0,80), err);
    if (process.env.TRACE) console.log(steps, p.kind, JSON.stringify(ans).slice(0,60), err ?? '', dt);
    void err;
    steps++;
    if (steps % 100 === 0 && s.buildView(0).turn > 20) s.forceEnd(0, 'timeout', 'fuzz turn limit');
  }
  turnsTotal += s.buildView(0).turn;
  process.stderr.write(`.${g}`);
  for (const e of s.errors) {
    const key = e.replace(/\s+/g, ' ').slice(0, 220);
    errors.set(key, (errors.get(key) ?? 0) + 1);
  }
  s.destroy();
}
console.log(`판 ${N}, 평균 턴 ${(turnsTotal / N).toFixed(1)}`);
console.log(`스크립트 오류 ${errors.size}종`);
for (const [k, v] of errors) console.log(`  [${v}] ${k}`);
console.log(`멈춤 ${stuck.length}건`);
for (const x of stuck.slice(0, 10)) console.log('  ' + x);
