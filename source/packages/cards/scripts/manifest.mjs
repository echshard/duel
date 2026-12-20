// 카드 메타데이터 + 원문(source/orika.txt) 줄 번호.
// 카드명과 효과 텍스트는 build.mjs가 원문 파일에서 그대로 잘라 온다(한 글자도 수정하지 않음).
// name: 카드명 줄 번호 / materials: 소재 줄 / pendulum, monster, effect: 텍스트 줄 범위 [시작, 끝]

export const ARCHETYPES = {
  BS: { code: 0xb51, label: 'BS(바이오 소사이어티)' },
  CORE: { code: 0xb52, label: '코어' },
  DH: { code: 0xd41, label: 'DH(데먼헌터스)' },
  HGB: { code: 0xc31, label: '확격보' },
};

export const THEMES = { BS: 'BS', DH: 'DH', HGB: '확격보', GEN: '공용' };

export const manifest = [
  // ───── BS ─────
  { id: 100101, theme: 'BS', name: 4, archetypes: ['BS'], types: ['monster', 'effect'], level: 2, atk: 0, def: 0, monster: [7, 10] },
  { id: 100102, theme: 'BS', name: 12, archetypes: ['BS'], types: ['monster', 'effect', 'pendulum'], level: 2, atk: 1000, def: 1000, scale: 0, pendulum: [17, 18], monster: [20, 22] },
  { id: 100103, theme: 'BS', name: 24, archetypes: ['BS'], types: ['monster', 'effect'], level: 2, atk: 1400, def: 1400, monster: [27, 29] },
  { id: 100104, theme: 'BS', name: 33, archetypes: ['BS', 'CORE'], types: ['monster', 'effect', 'ritual', 'pendulum'], level: 12, atk: 4000, def: 4000, scale: 0, pendulum: [38, 39], monster: [41, 44] },
  { id: 100105, theme: 'BS', name: 48, archetypes: ['BS'], types: ['monster', 'effect', 'synchro'], level: 4, atk: 1800, def: 1800, materials: 50, monster: [52, 55] },
  { id: 100106, theme: 'BS', name: 57, archetypes: ['CORE'], types: ['monster', 'effect', 'fusion'], level: 8, atk: 2000, def: 3000, materials: 59, monster: [61, 69] },
  { id: 100107, theme: 'BS', name: 73, archetypes: ['CORE'], types: ['monster', 'effect', 'tuner'], level: 2, atk: 1000, def: 1000, monster: [76, 80] },
  { id: 100108, theme: 'BS', name: 82, archetypes: ['CORE'], types: ['monster', 'effect'], level: 2, atk: 0, def: 2000, monster: [85, 88] },
  { id: 100109, theme: 'BS', name: 90, archetypes: ['CORE'], types: ['monster', 'effect'], level: 2, atk: 0, def: 0, monster: [93, 95] },
  { id: 100110, theme: 'BS', name: 99, archetypes: ['BS'], types: ['spell', 'normal'], effect: [101, 102] },
  { id: 100111, theme: 'BS', name: 104, archetypes: ['BS'], types: ['trap', 'normal'], effect: [106, 106] },

  // ───── DH ─────
  { id: 100201, theme: 'DH', name: 111, archetypes: ['DH'], types: ['monster', 'effect'], level: 4, atk: 1750, def: 450, monster: [113, 115] },
  { id: 100202, theme: 'DH', name: 117, archetypes: ['DH'], types: ['monster', 'effect'], level: 3, atk: 1100, def: 1100, monster: [119, 124] },
  { id: 100203, theme: 'DH', name: 126, archetypes: ['DH'], types: ['monster', 'effect'], level: 6, atk: 2500, def: 1700, monster: [128, 130] },
  { id: 100204, theme: 'DH', name: 132, archetypes: ['DH'], types: ['monster', 'effect'], level: 1, atk: 0, def: 1400, monster: [134, 136] },
  { id: 100205, theme: 'DH', name: 138, archetypes: ['DH'], types: ['monster', 'effect'], level: 4, atk: 1400, def: 1200, monster: [140, 142] },
  { id: 100206, theme: 'DH', name: 146, archetypes: ['DH'], types: ['monster', 'effect', 'link'], link: 2, atk: 0, markers: [2, 8], materials: 149, monster: [150, 153] },
  { id: 100207, theme: 'DH', name: 155, archetypes: ['DH'], types: ['monster', 'effect', 'link'], link: 3, atk: 2300, markers: [2, 7, 9], materials: 158, monster: [159, 162] },
  { id: 100208, theme: 'DH', name: 166, archetypes: ['DH'], types: ['spell', 'continuous'], effect: [167, 175] },
  { id: 100209, theme: 'DH', name: 177, archetypes: ['DH'], types: ['trap', 'counter'], effect: [178, 181] },
  { id: 100210, theme: 'DH', name: 183, archetypes: [], types: ['spell', 'normal'], effect: [184, 185] },
  { id: 100211, theme: 'DH', name: 187, archetypes: ['DH'], types: ['spell', 'quick-play'], effect: [188, 191] },
  { id: 100212, theme: 'DH', name: 193, archetypes: ['DH'], types: ['spell', 'normal'], effect: [194, 195] },
  { id: 100213, theme: 'DH', name: 199, archetypes: ['DH'], treatedAs: 'DH', types: ['monster', 'effect', 'fusion'], level: 10, atk: 0, def: 3200, materials: 201, monster: [202, 206] },
  { id: 100214, theme: 'DH', name: 208, archetypes: ['DH'], treatedAs: 'DH', types: ['monster', 'effect', 'fusion'], level: 8, atk: 3000, def: 2000, materials: 210, monster: [211, 215] },

  // ───── 확격보 ─────
  { id: 100301, theme: 'HGB', name: 220, archetypes: ['HGB'], types: ['monster', 'effect', 'tuner', 'pendulum'], level: 3, atk: 1000, def: 800, scale: 0, pendulum: [224, 225], monster: [227, 231] },
  { id: 100302, theme: 'HGB', name: 233, archetypes: ['HGB'], types: ['monster', 'effect', 'pendulum'], level: 3, atk: 2200, def: 0, scale: 6, pendulum: [237, 238], monster: [240, 244] },
  { id: 100303, theme: 'HGB', name: 246, archetypes: ['HGB'], types: ['monster', 'effect'], level: 1, atk: 600, def: 1400, monster: [249, 252] },
  { id: 100304, theme: 'HGB', name: 254, archetypes: ['HGB'], types: ['monster', 'effect'], level: 5, atk: 2000, def: 1400, monster: [257, 260] },
  { id: 100305, theme: 'HGB', name: 264, archetypes: ['HGB'], types: ['spell', 'normal'], effect: [266, 267] },
  { id: 100306, theme: 'HGB', name: 269, archetypes: ['HGB'], types: ['spell', 'quick-play'], effect: [271, 271] },
  { id: 100307, theme: 'HGB', name: 273, archetypes: ['HGB'], types: ['spell', 'quick-play'], effect: [275, 277] },
  { id: 100308, theme: 'HGB', name: 279, archetypes: ['HGB'], types: ['spell', 'field'], effect: [281, 284] },
  { id: 100309, theme: 'HGB', name: 288, archetypes: ['HGB'], types: ['trap', 'normal'], effect: [290, 292] },
  { id: 100310, theme: 'HGB', name: 294, archetypes: ['HGB'], treatedAs: 'HGB', types: ['trap', 'normal'], effect: [296, 301] },
  { id: 100311, theme: 'HGB', name: 305, archetypes: ['HGB'], types: ['monster', 'effect', 'link'], link: 2, atk: 1400, markers: [8, 9], materials: 307, monster: [309, 312] },
  { id: 100312, theme: 'HGB', name: 314, archetypes: ['HGB'], types: ['monster', 'effect', 'link'], link: 5, atk: 0, markers: [4, 6, 7, 8, 9], materials: 316, monster: [318, 322] },
  { id: 100313, theme: 'HGB', name: 324, archetypes: ['HGB'], types: ['monster', 'effect', 'synchro', 'pendulum'], level: 6, atk: 300, def: 2200, scale: 10, materials: 326, pendulum: [329, 330], monster: [332, 337] },
  { id: 100314, theme: 'HGB', name: 339, archetypes: ['HGB'], types: ['monster', 'effect', 'synchro', 'pendulum'], level: 12, atk: 1500, def: 3200, scale: 13, materials: 341, pendulum: [344, 346], monster: [348, 353] },
  { id: 100315, theme: 'HGB', name: 355, archetypes: ['HGB'], types: ['monster', 'effect', 'xyz'], rank: 9, atk: 3200, def: 1500, materials: 357, monster: [359, 366] },

  // ───── 공용 (패 트랩) ─────
  { id: 100401, theme: 'GEN', name: 370, archetypes: [], types: ['monster', 'effect', 'tuner'], level: 3, atk: 0, def: 1800, monster: [373, 377] },
  { id: 100402, theme: 'GEN', name: 379, archetypes: [], types: ['monster', 'effect'], level: 1, atk: 0, def: 0, monster: [382, 383] },
  { id: 100403, theme: 'GEN', name: 385, archetypes: [], types: ['monster', 'effect', 'tuner'], level: 1, atk: 0, def: 0, monster: [388, 388] },
  { id: 100404, theme: 'GEN', name: 390, archetypes: [], types: ['monster', 'effect', 'tuner'], level: 3, atk: 0, def: 1800, monster: [393, 397] },
];
