// CPU가 쓰는 테마별 덱 (카드 이름과 장수). 금제를 지키는지는 테스트로 검사한다.
export type CpuTheme = '확격보' | 'BS' | 'DH';
export interface CpuDeckDef {
  theme: CpuTheme;
  name: string;
  /** 홈의 설명 한 줄 */
  blurb: string;
  main: [string, number][];
  extra: [string, number][];
}

export const CPU_DECKS: CpuDeckDef[] = [
  {
    theme: '확격보',
    name: 'Claude 확격보',
    blurb: '스카이블루 · 확격보와 라우트로 B, BA까지 전개',
    main: [
      ['스카이블루 · 확격보', 2],
      ['확격보 라우트', 3],
      ['플라워캣 · 확격보', 3],
      ['확격보 끼야', 3],
      ['확격보 - 탈출', 2],
      ['확격보 - 확보', 3],
      ['확격보 - 격리', 3],
      ['확격보 - 보호', 3],
      ['확보하고, 격리하고, 보호하라!', 1],
      ['확격보 연구소', 3],
      ['스카이블루', 2],
      ['라우트', 2],
    ],
    extra: [
      ['확격보 · 차덕', 2],
      ['확격보 · 스카이블루 A', 2],
      ['확격보 · 스카이블루 B', 2],
      ['확격보 · 차몽', 1],
      ['확격보 · 스카이블루 BA', 1],
    ],
  },
  {
    theme: 'BS',
    name: 'Claude BS',
    blurb: '바이오 코어 A·D·H로 ADH를 만들고 스카이블루 • BC를 의식 소환',
    main: [
      ['바이오 코어 A', 1],
      ['바이오 코어 D', 3],
      ['바이오 코어 H', 3],
      ['플라워캣 • BS', 3],
      ['스카이블루 • BS', 3],
      ['BS 라우트', 3],
      ['스카이블루 • BC', 3],
      ['BS 플래닝', 3],
      ['확격보 - 격리', 2],
      ['스카이블루', 2],
      ['라우트', 3],
      ['벨', 1],
    ],
    extra: [
      ['BS 벨', 3],
      ['바이오 코어 ADH', 2],
      ['확격보 · 차몽', 1],
    ],
  },
  {
    theme: 'DH',
    name: 'Claude DH',
    blurb: '마인화로 버그의 마인·가위의 마인을 융합하고 D 가위로 전개',
    main: [
      ['스카이블루 · DH', 2],
      ['플라워캣 · DH', 3],
      ['레밍턴 · DH', 3],
      ['DH 차덕', 3],
      ['DH 시은', 3],
      ['마인화', 3],
      ['DH 시선', 3],
      ['DH 버그', 2],
      ['확격보 - 격리', 2],
      ['DH 리본', 2],
      ['스카이블루', 2],
      ['라우트', 2],
    ],
    extra: [
      ['DH D 고양이', 2],
      ['DH D 가위', 2],
      ['버그의 마인', 2],
      ['가위의 마인', 2],
      ['확격보 · 차몽', 1],
    ],
  },
];

/**
 * 최상 난이도용 덱: 엔진을 줄이고 공용 패 트랩을 꽉 채운 빌드.
 * CPU 어려움끼리 테마마다 여러 빌드를 200판씩 돌려 가장 많이 이긴 것 (2026-12-21).
 */
export const CPU_DECKS_EXPERT: CpuDeckDef[] = [
  {
    theme: '확격보',
    name: 'Claude 확격보 (패 트랩)',
    blurb: '엔진 21장에 패 트랩 4장. 펜듈럼으로 BA까지 가고, 상대 전개는 패에서 끊는다',
    main: [
      ['스카이블루 · 확격보', 2],
      ['확격보 라우트', 3],
      ['플라워캣 · 확격보', 3],
      ['확격보 끼야', 3],
      ['확격보 - 탈출', 2],
      ['확격보 - 확보', 3],
      ['확격보 연구소', 3],
      ['확격보 - 격리', 2],
      ['스카이블루', 2],
      ['라우트', 2],
    ],
    extra: CPU_DECKS[0].extra,
  },
  {
    theme: 'BS',
    name: 'Claude BS (패 트랩)',
    blurb: '코어 엔진에 공용 패 트랩 9장. BC를 세우고 상대 턴엔 패에서 방해',
    main: [
      ['바이오 코어 A', 1],
      ['바이오 코어 D', 3],
      ['바이오 코어 H', 3],
      ['플라워캣 • BS', 3],
      ['스카이블루 • BS', 3],
      ['BS 라우트', 3],
      ['스카이블루 • BC', 3],
      ['BS 플래닝', 2],
      ['스카이블루', 2],
      ['라우트', 3],
      ['벨', 3],
      ['플라워캣', 1],
    ],
    extra: CPU_DECKS[1].extra,
  },
  {
    theme: 'DH',
    name: 'Claude DH (패 트랩)',
    blurb: '버그·리벤지를 빼고 패 트랩 4장. 25장으로 초동을 더 자주 잡는다',
    main: [
      ['스카이블루 · DH', 2],
      ['플라워캣 · DH', 3],
      ['레밍턴 · DH', 3],
      ['DH 차덕', 3],
      ['DH 시은', 3],
      ['마인화', 3],
      ['DH 시선', 3],
      ['DH 리본', 1],
      ['스카이블루', 2],
      ['라우트', 2],
    ],
    extra: CPU_DECKS[2].extra,
  },
];

/** 카드 이름 → id 로 바꾼 덱 */
export function cpuDeckIds(def: CpuDeckDef, idOf: (name: string) => number | undefined): { main: number[]; extra: number[] } {
  const expand = (list: [string, number][]) =>
    list.flatMap(([n, k]) => {
      const id = idOf(n);
      if (id === undefined) throw new Error(`CPU 덱: 없는 카드 ${n}`);
      return Array<number>(k).fill(id);
    });
  return { main: expand(def.main), extra: expand(def.extra) };
}
