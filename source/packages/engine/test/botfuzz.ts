// 봇 대전 점검: node --no-warnings --import tsx packages/engine/test/botfuzz.ts [판 수]
import cardsJson from '../../cards/data/cards.json' with { type: 'json' };
import type { Card } from '@core-duel/shared';
import { DuelSession, loadCore, type Seat } from '../src/index';
import { makeNodeScriptReader } from '../src/node';
import { botAnswer, newBotMemory } from '../src/bot';
import type { Answer, Prompt } from '../src/protocol';

const cards = cardsJson as Card[];
const byId = new Map(cards.map((c) => [c.id, c]));
const byName = new Map(cards.map((c) => [c.name, c.id]));
const n = (name: string, k: number) => Array(k).fill(byName.get(name)!);
const CLAUDE = {
  main: [...n('스카이블루 · 확격보', 2), ...n('확격보 라우트', 3), ...n('플라워캣 · 확격보', 3), ...n('확격보 끼야', 3), ...n('확격보 - 탈출', 2), ...n('확격보 - 확보', 3), ...n('확격보 - 격리', 3), ...n('확격보 - 보호', 3), ...n('확보하고, 격리하고, 보호하라!', 1), ...n('확격보 연구소', 3), ...n('스카이블루', 2), ...n('라우트', 2)],
  extra: [...n('확격보 · 차덕', 2), ...n('확격보 · 스카이블루 A', 2), ...n('확격보 · 스카이블루 B', 2), ...n('확격보 · 차몽', 1), ...n('확격보 · 스카이블루 BA', 1)],
};
const isExtra = (c: Card) => c.types.some((t) => ['fusion', 'synchro', 'xyz', 'link'].includes(t));
let seed = 7;
const rnd = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
const pick = <T>(a: T[]): T => a[Math.floor(rnd() * a.length)];
const themeDeck = (theme: string) => {
  const pool = cards.filter((c) => !isExtra(c) && c.theme === theme);
  const main: number[] = [];
  for (let r = 0; r < 3; r++) for (const c of pool) if (main.length < 40) main.push(c.id);
  return { main, extra: cards.filter((c) => isExtra(c) && c.theme === theme).map((c) => c.id) };
};
function randomAnswer(p: Prompt, attempt: number): Answer {
  const passive = attempt > 2;
  switch (p.kind) {
    case 'idle': if (!passive && p.actions.length && rnd() < 0.8) return { kind: 'idle', i: pick(p.actions).i }; return p.canBattle && rnd() < 0.5 ? { kind: 'idle', phase: 'battle' } : p.canEnd ? { kind: 'idle', phase: 'end' } : { kind: 'idle', i: p.actions[0].i };
    case 'battle': if (p.actions.length && !passive && rnd() < 0.7) return { kind: 'battle', i: pick(p.actions).i }; return p.canEnd ? { kind: 'battle', phase: 'end' } : { kind: 'battle', phase: 'main2' };
    case 'chain': if (p.forced) return { kind: 'chain', i: p.options[0].i }; return !passive && p.options.length && rnd() < 0.5 ? { kind: 'chain', i: pick(p.options).i } : { kind: 'chain', i: null };
    case 'effectyn': return { kind: 'effectyn', yes: !passive && rnd() < 0.8 };
    case 'yesno': return { kind: 'yesno', yes: !passive && rnd() < 0.6 };
    case 'option': return { kind: 'option', i: pick(p.options).i };
    case 'select': return passive && p.cancel ? { kind: 'select', picks: null } : { kind: 'select', picks: p.cards.map((_, i) => i).sort(() => rnd() - 0.5).slice(0, Math.max(1, p.min)) };
    case 'unselect': return (p.canFinish || p.canCancel) && (passive || rnd() < 0.3) ? { kind: 'unselect', i: null } : { kind: 'unselect', i: Math.floor(rnd() * p.select.length) };
    case 'sum': { const picks: number[] = []; let t = p.must.reduce((a, c) => a + c.value[0], 0); for (let i = 0; i < p.cards.length && t < p.target; i++) { picks.push(i); t += p.cards[i].value[0]; } return { kind: 'sum', picks }; }
    case 'place': return { kind: 'place', zones: p.zones.slice(0, p.count) };
    case 'position': return { kind: 'position', position: pick(p.positions) };
    case 'number': return { kind: 'number', i: 0 };
  }
}

const core = await loadCore();
const readScript = makeNodeScriptReader();
const G = Number(process.argv[2] ?? 30);
const res = { botWin: 0, botLose: 0, draw: 0, stuck: 0, turns: 0, ba: 0, b: 0, a: 0 };
const errors = new Map<string, number>();
const stuckInfo: string[] = [];
for (let g = 0; g < G; g++) {
  const vsBot = g % 3 === 2;
  const oppDeck = themeDeck(['BS', 'DH', '확격보'][g % 3]);
  const botSeat = (g % 2) as Seat;
  const decks = botSeat === 0 ? [CLAUDE, oppDeck] : [oppDeck, CLAUDE];
  const s = new DuelSession({ core, cards, readScript, decks: decks as any, firstSeat: (Math.floor(g / 2) % 2) as Seat, seed: [BigInt(g + 1), 2n, 3n, 4n] as any });
  s.setChainMode(0, 'always');
  s.setChainMode(1, 'always');
  s.start();
  const mems = [newBotMemory(), newBotMemory()];
  let steps = 0, attempt = 0, lastId = -1;
  const seen = new Set<string>();
  while (!s.ended && steps < 3000) {
    const p = s.currentPrompt;
    if (!p) break;
    attempt = p.id === lastId || p.retry ? attempt + 1 : 0;
    lastId = p.id;
    if (attempt > 15) { res.stuck++; stuckInfo.push(`판 ${g} ${p.kind} ${p.hint} p${p.player}`); s.forceEnd(p.player, 'timeout', 'stuck'); break; }
    const isBot = p.player === botSeat || vsBot;
    const ans = isBot ? botAnswer({ prompt: p, view: s.buildView(p.player), cards: byId, mem: mems[p.player] }) : randomAnswer(p, attempt);
    s.respond(p.player, ans, p.id);
    for (const c of s.buildView(botSeat).players[botSeat].mzone) if (c) seen.add(byId.get(c.code)?.name ?? '');
    steps++;
    if (s.buildView(0).turn > 30) { s.forceEnd(0, 'timeout', 'turn limit'); break; }
  }
  const r = s.duelResult;
  if (!r || r.winner === null) res.draw++;
  else if (r.winner === botSeat) res.botWin++;
  else res.botLose++;
  res.turns += s.buildView(0).turn;
  if (seen.has('확격보 · 스카이블루 BA')) res.ba++;
  if (seen.has('확격보 · 스카이블루 B')) res.b++;
  if (seen.has('확격보 · 스카이블루 A')) res.a++;
  for (const e of s.errors) { const k = e.replace(/\s+/g, ' ').slice(0, 200); errors.set(k, (errors.get(k) ?? 0) + 1); }
  process.stderr.write(`.${g}${r ? (r.winner === botSeat ? 'W' : r.winner === null ? 'D' : 'L') : '?'}`);
  if (process.env.LOSS && r && r.winner !== botSeat) console.log(`\n판 ${g} 패배: ${r.text}\n  ` + s.stateFor(botSeat, { keepEvents: true }).log.slice(-40).map((l) => l.text).join('\n  '));
  s.destroy();
}
console.log('\n', JSON.stringify({ ...res, avgTurns: (res.turns / G).toFixed(1) }));
console.log('오류', [...errors].slice(0, 8));
console.log('멈춤', stuckInfo.slice(0, 8));
