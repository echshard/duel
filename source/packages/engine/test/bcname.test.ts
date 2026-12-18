import { expect, test } from 'vitest';
import { duel } from './harness';
test('BC ③으로 장착된 몬스터는 「바이오 코어 A」로 취급되고, 화면 정보에 그 이름이 실린다', async () => {
  const d = await duel(
    { deck: Array(20).fill('DH 차덕'), mzone: ['스카이블루 • BC'] },
    { deck: ['DH 시은', ...Array(19).fill('DH 차덕')], hand: ['스카이블루 · DH'] },
    { first: 1 },
  );
  d.passChains();
  d.idle('summon', '스카이블루 · DH');
  for (let i = 0; i < 20; i++) {
    const p = d.s.currentPrompt as any;
    if (!p || p.kind === 'idle') break;
    if (p.kind === 'chain' && p.player === 0 && d.canChain('스카이블루 • BC')) d.chain('스카이블루 • BC');
    else if (p.kind === 'chain') d.chain();
    else if (p.kind === 'effectyn') d.yes();
    else if (p.kind === 'select') d.s.respond(p.player, { kind: 'select', picks: [0] }, p.id);
    else d.auto();
  }
  const eq = d.view(0).players[0].szone.find((c) => c?.code === 100201);
  expect(eq?.nameAs).toBe(100107);
  expect(d.log(0).join('\n')).toContain('체인 1의 발동이 무효');
});
