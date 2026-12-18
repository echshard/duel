import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import cardsJson from '../../cards/data/cards.json';
import { type Card, isExtraDeckCard } from '../src';

const cards = cardsJson as Card[];
const source = readFileSync(join(__dirname, '../../cards/source/orika.txt'), 'utf8').replace(/\r\n/g, '\n');
const get = (n: string) => cards.find((c) => c.name === n)!;

describe('카드 데이터', () => {
  it('44장, 메인 33 / 엑스트라 11 (공용 패 트랩 4장 포함)', () => {
    expect(cards).toHaveLength(44);
    expect(cards.filter((c) => !isExtraDeckCard(c))).toHaveLength(33);
    expect(cards.filter(isExtraDeckCard)).toHaveLength(11);
  });

  it('카드명과 모든 텍스트가 원문에 그대로 존재 (한 글자도 바뀌지 않음)', () => {
    for (const c of cards) {
      expect(source.includes(c.name), c.name).toBe(true);
      for (const t of [c.materials, c.texts.pendulum, c.texts.monster, c.texts.effect]) {
        if (t) expect(source.includes(t), `${c.name}: ${t.slice(0, 20)}`).toBe(true);
      }
    }
  });

  it('테마 판정: 확정된 룰 해석 반영', () => {
    // 괄호 무시, 카드명 기준
    expect(cards.filter((c) => c.archetypes.includes('BS')).map((c) => c.name).sort()).toEqual(
      ['스카이블루 • BS', '플라워캣 • BS', 'BS 라우트', '스카이블루 • BC', 'BS 벨', 'BS 플래닝', 'BS 익스플로젼'].sort(),
    );
    // 코어: 이름에 "코어" 포함, BC 포함
    expect(cards.filter((c) => c.archetypes.includes('CORE')).map((c) => c.name).sort()).toEqual(
      ['스카이블루 • BC', '바이오 코어 ADH', '바이오 코어 A', '바이오 코어 D', '바이오 코어 H'].sort(),
    );
    // 두 마인은 DH 취급, ADH는 DH 아님
    expect(get('버그의 마인').archetypes).toContain('DH');
    expect(get('가위의 마인').archetypes).toContain('DH');
    expect(get('버그의 마인').treatedAsNote).toContain('데먼헌터스');
    expect(get('바이오 코어 ADH').archetypes).not.toContain('DH');
    // 확보하고... 는 확격보 취급
    expect(get('확보하고, 격리하고, 보호하라!').archetypes).toContain('HGB');
    expect(cards.filter((c) => c.archetypes.includes('DH'))).toHaveLength(13);
    expect(cards.filter((c) => c.archetypes.includes('HGB'))).toHaveLength(15);
  });

  it('DH 몬스터는 모두 효과 몬스터, 비튜너', () => {
    for (const c of cards.filter((x) => x.theme === 'DH' && x.types.includes('monster'))) {
      expect(c.types).toContain('effect');
      expect(c.types).not.toContain('tuner');
    }
  });

  it('링크 몬스터는 수비력이 없고 링크 마커 수 = 링크 수', () => {
    for (const c of cards.filter((x) => x.types.includes('link'))) {
      expect(c.def).toBeNull();
      expect(c.linkMarkers?.length).toBe(c.link);
    }
  });

  it('펜듈럼 몬스터는 스케일과 펜듈럼 텍스트가 있음', () => {
    for (const c of cards.filter((x) => x.types.includes('pendulum'))) {
      expect(c.pendulumScale).not.toBeNull();
      expect(c.texts.pendulum).toBeTruthy();
    }
  });
});
