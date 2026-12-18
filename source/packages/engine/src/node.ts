// Node 전용: 파일에서 Lua 스크립트 읽기
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
export const LIB_DIR = join(here, '../lua/lib');
export const CARD_LUA_DIR = join(here, '../../cards/lua');

/** 라이브러리와 카드 스크립트를 모두 메모리에 올린 읽기 함수 */
export function makeNodeScriptReader(extra?: Record<string, string>): (name: string) => string | null {
  const files = new Map<string, string>();
  for (const dir of [LIB_DIR, CARD_LUA_DIR]) {
    if (!existsSync(dir)) continue;
    for (const f of readdirSync(dir)) if (f.endsWith('.lua')) files.set(f, readFileSync(join(dir, f), 'utf8'));
  }
  if (extra) for (const [k, v] of Object.entries(extra)) files.set(k, v);
  return (name) => {
    const base = name.split('/').pop()!;
    return files.get(base) ?? null;
  };
}
