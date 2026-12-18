// 원문(source/orika.txt)에서 카드명과 텍스트를 그대로 잘라 data/cards.json을 만든다.
// 사용: node packages/cards/scripts/build.mjs
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { manifest, ARCHETYPES, THEMES } from './manifest.mjs';
import { labels } from './labels.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const lines = readFileSync(join(root, 'source/orika.txt'), 'utf8').split(/\r?\n/);
const line = (n) => {
  const s = lines[n - 1];
  if (s === undefined) throw new Error(`줄 ${n} 없음`);
  return s;
};
const range = (r) => (r ? lines.slice(r[0] - 1, r[1]).join('\n') : null);

// 카드명 줄에서 앞 번호("1. ")와 뒤 종류 표기(" [지속 마법]")를 떼어 낸다.
// 카드명 끝의 괄호는 설명일 뿐이라 이름에서 뺀다 (확정: "스카이블루 • BC(바이오코어)" → "스카이블루 • BC").
const cleanName = (s) => s.replace(/^\d+\.\s*/, '').replace(/\s*\[[^\]]*\]\s*$/, '').replace(/\s*\([^)]*\)\s*$/, '');

const TREATED_NOTE = {
  DH: `이 카드는 "${ARCHETYPES.DH.label}" 카드로도 취급한다.`,
  HGB: `이 카드는 "${ARCHETYPES.HGB.label}" 카드로도 취급한다.`,
};

// 카드 그림: apps/client/public/cards/<카드 번호>.webp|jpg|png 가 있으면 자동으로 쓴다 (정사각형 권장)
const imageDir = join(root, '../../apps/client/public/cards');
const findImage = (id) => {
  for (const ext of ['webp', 'jpg', 'jpeg', 'png']) if (existsSync(join(imageDir, `${id}.${ext}`))) return `cards/${id}.${ext}`;
  return null;
};

const errors = [];
const ids = new Set();
const names = new Set();
const cards = manifest.map((m) => {
  const name = cleanName(line(m.name));
  if (ids.has(m.id)) errors.push(`중복 id ${m.id}`);
  if (names.has(name)) errors.push(`중복 카드명 ${name}`);
  ids.add(m.id);
  names.add(name);
  const isMonster = m.types.includes('monster');
  const texts = isMonster
    ? { pendulum: range(m.pendulum), monster: range(m.monster) }
    : { effect: range(m.effect) };
  for (const [k, v] of Object.entries(texts)) {
    if (v !== null && v.trim() === '') errors.push(`${name}: ${k} 텍스트가 비어 있음`);
  }
  const card = {
    id: m.id,
    name,
    theme: THEMES[m.theme],
    archetypes: m.archetypes,
    setcodes: m.archetypes.map((a) => ARCHETYPES[a].code),
    treatedAsNote: m.treatedAs ? TREATED_NOTE[m.treatedAs] : null,
    types: m.types,
    level: m.level ?? null,
    rank: m.rank ?? null,
    link: m.link ?? null,
    atk: m.atk ?? null,
    def: isMonster && !m.types.includes('link') ? m.def ?? null : null,
    pendulumScale: m.scale ?? null,
    linkMarkers: m.markers ?? null,
    materials: m.materials ? line(m.materials) : null,
    texts,
    effectLabels: labels[m.id] ?? [],
    script: `lua/c${m.id}.lua`,
    imagePath: findImage(m.id),
  };
  return card;
});

if (cards.length !== 44) errors.push(`카드 수 ${cards.length} (44여야 함)`);
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
mkdirSync(join(root, 'data'), { recursive: true });
writeFileSync(join(root, 'data/cards.json'), JSON.stringify(cards, null, 2) + '\n');
console.log(`cards.json: ${cards.length}장 생성`);
