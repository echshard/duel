import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { LESSONS } from '@core-duel/shared';
import { compileLesson } from './tutorial-build';

// 튜토리얼 응답 목록(compiled.json)이 지금 카드·엔진으로 그대로 재현되는지.
// 실패하면: node --import tsx packages/engine/test/tutorial-build.ts 로 다시 만든다
const compiled = JSON.parse(readFileSync(new URL('../../../apps/client/src/tutorial/compiled.json', import.meta.url), 'utf8'));

for (const l of LESSONS)
  test(`튜토리얼 ${l.id}: 끝까지 진행되고 저장된 응답과 같다`, async () => {
    expect(l.steps.length).toBeGreaterThan(0);
    expect(l.intro.length).toBeGreaterThan(0);
    expect(l.outro.length).toBeGreaterThan(0);
    const c = await compileLesson(l);
    expect(JSON.parse(JSON.stringify(c, (_k, v) => (typeof v === 'bigint' ? Number(v) : v)))).toEqual(compiled[l.id]);
    // 모든 단계가 사람이 직접 하는 응답으로 남아 있다
    const steps = new Set(c.entries.filter((e) => e.k !== undefined).map((e) => e.k));
    expect(steps.size).toBe(l.steps.length);
  }, 60000);
