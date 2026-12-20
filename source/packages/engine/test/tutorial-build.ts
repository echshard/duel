// 튜토리얼 만들기: packages/shared/src/tutorials.ts 의 레슨(카드 이름으로 쓴 진행 순서)을
// 실제 엔진으로 끝까지 돌려 보고, 화면이 그대로 따라갈 응답 목록을 apps/client/src/tutorial/compiled.json 으로 쓴다.
//   node --import tsx packages/engine/test/tutorial-build.ts          → 모두 만들기
//   node --import tsx packages/engine/test/tutorial-build.ts trace ID → 봇이 그 레슨 배치에서 두는 수를 보여 주기 (레슨 쓰기용)
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import cardsJson from '../../cards/data/cards.json' with { type: 'json' };
import { LESSONS, type Lesson, type LessonSeat } from '@core-duel/shared';
import type { Card } from '@core-duel/shared';
import { DuelSession, loadCore, type SeatSetup } from '../src/session';
import { makeNodeScriptReader } from '../src/node';
import { botAnswer, newBotMemory } from '../src/bot';
import type { Answer, Prompt, Seat } from '../src/protocol';

const CARDS = cardsJson as Card[];
const BY_ID = new Map(CARDS.map((c) => [c.id, c]));
const idOf = (n: string) => {
  const c = CARDS.find((x) => x.name === n);
  if (!c) throw new Error(`카드 없음: ${n}`);
  return c.id;
};
const nm = (code: number) => BY_ID.get(code)?.name ?? String(code);

export interface CompiledLesson {
  setup: [SeatSetup, SeatSetup];
  first: Seat;
  /** s: 응답하는 자리, a: 응답, k: 사람이 직접 하는 단계 번호 (없으면 자동) */
  entries: { s: Seat; a: Answer; k?: number }[];
}

function toSetup(x: LessonSeat): SeatSetup {
  const zone = (arr?: (string | { name: string; seq: number; pos?: number })[]) =>
    arr?.map((z, i) => (typeof z === 'string' ? { code: idOf(z), seq: i } : { code: idOf(z.name), seq: z.seq, pos: z.pos }));
  return {
    deck: (x.deck ?? Array(10).fill('바이오 코어 H')).map(idOf),
    hand: x.hand?.map(idOf),
    extra: x.extra?.map(idOf),
    grave: x.grave?.map(idOf),
    banished: x.banished?.map(idOf),
    mzone: zone(x.mzone),
    szone: zone(x.szone),
    pzone: x.pzone?.map((n, i) => ({ code: idOf(n), seq: i })),
    lp: x.lp,
  };
}

const SEED: [bigint, bigint, bigint, bigint] = [11n, 22n, 33n, 44n];
let core: Awaited<ReturnType<typeof loadCore>> | null = null;
const reader = makeNodeScriptReader();

export async function openLesson(l: Lesson) {
  core ??= await loadCore();
  const setup: [SeatSetup, SeatSetup] = [toSetup(l.you), toSetup(l.opp)];
  const s = new DuelSession({ core, cards: CARDS, readScript: reader, decks: [{ main: [], extra: [] }, { main: [], extra: [] }], firstSeat: l.first, seed: SEED, setup });
  s.setChainMode(0, 'when-possible');
  s.setChainMode(1, 'when-possible');
  s.start();
  return { s, setup };
}

const describe = (p: Prompt): string => {
  switch (p.kind) {
    case 'idle':
      return 'idle: ' + p.actions.map((a) => `${a.act} ${nm(a.card.code)}${a.card.desc ? '|' + a.card.desc : ''}`).join(' / ');
    case 'battle':
      return 'battle: ' + p.actions.map((a) => `${a.act} ${nm(a.card.code)}`).join(' / ');
    case 'chain':
      return 'chain: ' + p.options.map((o) => `${nm(o.card.code)}|${o.card.desc ?? ''}`).join(' / ');
    case 'select':
      return `select(${p.hint}) ${p.min}-${p.max}: ` + p.cards.map((c) => nm(c.code)).join(', ');
    case 'unselect':
      return `unselect(${p.hint}): ` + p.select.map((c) => nm(c.code)).join(', ') + (p.canFinish ? ' [끝내기 가능]' : '');
    case 'sum':
      return `sum(${p.hint}) ${p.target}: ` + [...p.must, ...p.cards].map((c) => nm(c.code)).join(', ');
    case 'option':
      return 'option: ' + p.options.map((o) => o.desc).join(' / ');
    case 'effectyn':
      return `effectyn ${nm(p.card.code)} ${p.card.desc ?? ''}`;
    default:
      return p.kind + ' ' + (p.hint ?? '');
  }
};

/** 진행 순서 한 줄을 지금 선택지에 맞는 응답으로. 맞지 않으면 null */
function resolve(cmd: string, p: Prompt, used: { pick: string[] | null }): Answer | null {
  const [verb, ...rest] = cmd.trim().split(' ');
  const arg = rest.join(' ');
  const [name, desc] = arg.split('|').map((x) => x?.trim());
  const idleAct: Record<string, string> = { summon: 'summon', set: 'mset', sset: 'sset', sp: 'spsummon', act: 'activate' };
  if (verb in idleAct) {
    if (p.kind !== 'idle') return null;
    const a = p.actions.find((x) => x.act === idleAct[verb] && nm(x.card.code) === name && (!desc || (x.card.desc ?? '').includes(desc)));
    if (!a) throw new Error(`행동 없음: "${cmd}"\n  ${describe(p)}`);
    return { kind: 'idle', i: a.i };
  }
  if (verb === 'battle') return p.kind === 'idle' ? { kind: 'idle', phase: 'battle' } : null;
  if (verb === 'end') return p.kind === 'idle' ? { kind: 'idle', phase: 'end' } : p.kind === 'battle' ? { kind: 'battle', phase: 'end' } : null;
  if (verb === 'attack') {
    if (p.kind !== 'battle') return null;
    const a = p.actions.find((x) => x.act === 'attack' && nm(x.card.code) === name);
    if (!a) throw new Error(`공격 없음: "${cmd}"\n  ${describe(p)}`);
    return { kind: 'battle', i: a.i };
  }
  if (verb === 'chain') {
    if (p.kind !== 'chain') return null;
    const o = p.options.find((x) => nm(x.card.code) === name && (!desc || (x.card.desc ?? '').includes(desc)));
    if (!o) throw new Error(`체인 없음: "${cmd}"\n  ${describe(p)}`);
    return { kind: 'chain', i: o.i };
  }
  if (verb === 'yes' || verb === 'no') {
    if (p.kind === 'effectyn') return { kind: 'effectyn', yes: verb === 'yes' };
    if (p.kind === 'yesno') return { kind: 'yesno', yes: verb === 'yes' };
    return null;
  }
  if (verb === 'opt') {
    if (p.kind !== 'option') return null;
    const o = p.options.find((x) => x.desc.includes(arg));
    if (!o) throw new Error(`옵션 없음: "${cmd}"\n  ${describe(p)}`);
    return { kind: 'option', i: o.i };
  }
  if (verb === 'pick') {
    if (p.kind !== 'select' && p.kind !== 'unselect' && p.kind !== 'sum') return null;
    const want = used.pick ?? arg.split(',').map((x) => x.trim());
    if (p.kind === 'select') {
      const picks: number[] = [];
      for (const n of want) {
        const k = p.cards.findIndex((c, i) => nm(c.code) === n && !picks.includes(i));
        if (k < 0) throw new Error(`고를 카드 없음: ${n} ("${cmd}")\n  ${describe(p)}`);
        picks.push(k);
      }
      used.pick = null;
      return { kind: 'select', picks };
    }
    if (p.kind === 'sum') {
      const all = [...p.must, ...p.cards];
      const picks: number[] = [];
      for (const n of want) {
        const k = p.cards.findIndex((c, i) => nm(c.code) === n && !picks.includes(i));
        if (k < 0) {
          if (p.must.some((c) => nm(c.code) === n)) continue;
          throw new Error(`고를 카드 없음: ${n} ("${cmd}")\n  ${describe({ ...p, cards: all } as Prompt)}`);
        }
        picks.push(k);
      }
      used.pick = null;
      return { kind: 'sum', picks };
    }
    // unselect: 한 장씩. 남은 이름은 다음 선택지로
    const n = want[0];
    const k = p.select.findIndex((c) => nm(c.code) === n);
    if (k < 0) throw new Error(`고를 카드 없음: ${n} ("${cmd}")\n  ${describe(p)}`);
    used.pick = want.slice(1).length ? want.slice(1) : null;
    return { kind: 'unselect', i: k };
  }
  throw new Error(`모르는 명령: "${cmd}"`);
}

/** 레슨 하나를 끝까지 돌려 응답 목록을 만든다 */
export async function compileLesson(l: Lesson, log = false, cont = false): Promise<CompiledLesson> {
  const { s, setup } = await openLesson(l);
  const entries: CompiledLesson['entries'] = [];
  const mems = [newBotMemory('hard'), newBotMemory('hard')];
  let step = 0;
  let oppStep = 0;
  let justPicked = false;
  const pick = { pick: null as string[] | null };
  const oppPick = { pick: null as string[] | null };
  for (let guard = 0; guard < 2000; guard++) {
    const p = s.currentPrompt;
    // 마지막 단계가 끝나면, 남은 처리(체인 처리 중의 선택 등)를 자동으로 마치고 다음 메인 페이즈 선택지에서 멈춘다
    if (step >= l.steps.length && !pick.pick && (!p || p.kind === 'idle' || p.kind === 'battle')) {
      if (!cont || !p || p.player !== 0) break;
      // 개발용: 남은 전개를 봇에게 맡겨 본다
      const a = botAnswer({ prompt: p, view: s.buildView(0), cards: BY_ID, mem: mems[0] });
      if ('phase' in a) break;
      const x = p.kind === 'idle' && 'i' in a ? p.actions.find((y) => y.i === a.i) : null;
      console.log(`BOT ${x?.act} ${x ? nm(x.card.code) : ''}|${x?.card.desc ?? ''}`);
      s.respond(0, a, p.id);
      cont = true;
      step = l.steps.length;
      continue;
    }
    if (!p) throw new Error(`[${l.id}] 선택지가 없습니다 (${step}단계). ${s.errors.join(' | ')}`);
    let a: Answer | null = null;
    let k: number | undefined;
    if (p.player === 0) {
      if (pick.pick) {
        a = resolve('pick', p, pick);
        k = step - 1;
        if (!a) throw new Error(`[${l.id}] 고르던 중 다른 선택지: ${describe(p)}`);
      } else if (p.kind === 'unselect' && p.canFinish && justPicked) {
        // 레슨이 고른 만큼 골랐으면 더 고르지 않고 끝낸다
        a = { kind: 'unselect', i: null };
      } else if (step < l.steps.length && p.kind === 'unselect' && p.canFinish && l.steps[step].do.startsWith('pick ') && !p.select.some((c) => nm(c.code) === l.steps[step].do.slice(5).split(',')[0].trim())) {
        // 더 고를 수 있지만 다음 단계의 카드가 없으면 여기서 끝낸다 (자동)
        a = { kind: 'unselect', i: null };
      } else if (step < l.steps.length) {
        a = resolve(l.steps[step].do, p, pick);
        if (a) k = step++;
      }
      if (!a) {
        // 레슨이 정하지 않은 선택: 체인은 넘기고, 나머지는 봇이 고른다
        if (p.kind === 'idle' || p.kind === 'battle') throw new Error(`[${l.id}] ${step}단계 "${l.steps[step]?.do}" 를 기다리는데 ${describe(p)}`);
        if (p.kind === 'chain') a = { kind: 'chain', i: p.forced ? p.options[0].i : null };
        else {
          if (log && (p.kind === 'select' || p.kind === 'unselect' || p.kind === 'option')) console.log(`   (자동) ${describe(p)}`);
          a = botAnswer({ prompt: p, view: s.buildView(0), cards: BY_ID, mem: mems[0] });
        }
      }
    } else {
      const oppCmds = l.oppDo ?? [];
      if (oppPick.pick) a = resolve('pick', p, oppPick);
      else if (oppStep < oppCmds.length) {
        a = resolve(oppCmds[oppStep], p, oppPick);
        if (a) oppStep++;
      }
      if (!a) {
        if (p.kind === 'chain') a = { kind: 'chain', i: p.forced ? p.options[0].i : null };
        else if (p.kind === 'idle') a = { kind: 'idle', phase: 'end' };
        else if (p.kind === 'battle') a = { kind: 'battle', phase: 'end' };
        else a = botAnswer({ prompt: p, view: s.buildView(1), cards: BY_ID, mem: mems[1] });
      }
    }
    if (log) console.log(`${p.player === 0 ? '' : '   [상대] '}${k !== undefined ? `#${k} ` : '     '}${describe(p).slice(0, 150)}  → ${JSON.stringify(a)}`);
    // 레슨이 고른 행동도 봇 기억에 남긴다 (봇이 대신 고르는 다음 선택이 그 행동에 맞게: 마인화 → 엑스트라 몬스터 존 등)
    if (p.kind === 'idle' && a.kind === 'idle' && 'i' in a) (mems[p.player] as { lastCode: number }).lastCode = p.actions.find((x) => x.i === a.i)!.card.code;
    if (p.kind === 'chain' && a.kind === 'chain' && a.i !== null) (mems[p.player] as { lastCode: number }).lastCode = p.options.find((x) => x.i === a.i)!.card.code;
    const err = s.respond(p.player as Seat, a, p.id);
    if (err) throw new Error(`[${l.id}] 응답 거부 ${err}: ${JSON.stringify(a)} / ${describe(p)}`);
    if (s.currentPrompt?.retry) throw new Error(`[${l.id}] 엔진이 다시 물음: ${JSON.stringify(a)} / ${describe(s.currentPrompt)}`);
    entries.push(k !== undefined ? { s: p.player as Seat, a, k } : { s: p.player as Seat, a });
    justPicked = p.player === 0 && p.kind === 'unselect' && k !== undefined && !pick.pick;
    if (s.ended) break;
  }
  if (step < l.steps.length) throw new Error(`[${l.id}] ${step}단계에서 멈춤`);
  const errs = s.errors.filter((e) => !e.includes('c0.lua'));
  if (errs.length) throw new Error(`[${l.id}] 스크립트 오류: ${errs.join(' | ')}`);
  if (log) {
    const v = s.buildView(0);
    console.log('필드:', v.players[0].mzone.map((c) => (c ? nm(c.code) : '·')).join(' | '), '// 마함:', v.players[0].szone.map((c) => (c ? nm(c.code) : '·')).join(' | '));
  }
  s.destroy();
  return { setup, first: l.first, entries };
}

/** 봇이 이 배치에서 두는 수 (사람 자리) */
async function trace(l: Lesson) {
  const { s } = await openLesson(l);
  const mem = newBotMemory('hard');
  for (let i = 0; i < 600 && !s.ended; i++) {
    const p = s.currentPrompt;
    if (!p) break;
    let a: Answer;
    if (p.player === 1) a = p.kind === 'chain' ? { kind: 'chain', i: p.forced ? p.options[0].i : null } : p.kind === 'idle' ? { kind: 'idle', phase: 'end' } : p.kind === 'battle' ? { kind: 'battle', phase: 'end' } : botAnswer({ prompt: p, view: s.buildView(1), cards: BY_ID, mem: newBotMemory() });
    else a = botAnswer({ prompt: p, view: s.buildView(0), cards: BY_ID, mem });
    if (p.player === 0 && p.kind !== 'place' && p.kind !== 'position') {
      let pickTxt = '';
      if (p.kind === 'idle' && 'i' in a) { const x = p.actions.find((y) => y.i === a.i)!; pickTxt = `${x.act} ${nm(x.card.code)}|${x.card.desc ?? ''}`; }
      if (p.kind === 'chain' && 'i' in a && a.i !== null) { const x = p.options.find((y) => y.i === a.i)!; pickTxt = `chain ${nm(x.card.code)}|${x.card.desc ?? ''}`; }
      if (p.kind === 'select' && 'picks' in a && a.picks) pickTxt = 'pick ' + a.picks.map((k) => nm(p.cards[k].code)).join(', ');
      if (p.kind === 'unselect' && 'i' in a) pickTxt = a.i === null ? '(끝)' : 'pick ' + nm(p.select[a.i].code);
      if (p.kind === 'option' && 'i' in a) pickTxt = 'opt ' + p.options.find((o) => o.i === a.i)?.desc;
      console.log(`${describe(p).slice(0, 170)}\n      → ${pickTxt || JSON.stringify(a)}`);
      if (p.kind === 'idle' && 'phase' in a) break;
    }
    s.respond(p.player as Seat, a, p.id);
  }
  const v = s.buildView(0);
  console.log('필드:', v.players[0].mzone.filter(Boolean).map((c) => nm(c!.code)).join(', '), '| 마함:', v.players[0].szone.filter(Boolean).map((c) => nm(c!.code)).join(', '));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [mode, id] = process.argv.slice(2);
  if (mode === 'trace') await trace(LESSONS.find((l) => l.id === id)!);
  else if (mode === 'log') await compileLesson(LESSONS.find((l) => l.id === id)!, true);
  else if (mode === 'cont') await compileLesson(LESSONS.find((l) => l.id === id)!, true, true);
  else if (mode === 'check')
    for (const l of LESSONS.filter((x) => x.steps.length && (!id || x.id === id))) {
      try {
        const c = await compileLesson(l);
        console.log(`✓ ${l.id} ${c.entries.length}`);
      } catch (e) {
        console.log(`✗ ${l.id}: ${(e as Error).message.slice(0, 700)}`);
      }
    }
  else {
    const out: Record<string, CompiledLesson> = {};
    for (const l of LESSONS) {
      out[l.id] = await compileLesson(l);
      console.log(`✓ ${l.id}: ${l.steps.length}단계, 응답 ${out[l.id].entries.length}개`);
    }
    const json = JSON.stringify(out, (_k, v) => (typeof v === 'bigint' ? Number(v) : v));
    writeFileSync(new URL('../../../apps/client/src/tutorial/compiled.json', import.meta.url), json + '\n');
  }
}
