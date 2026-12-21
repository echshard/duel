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
  { id: 100106, theme: 'BS', name: 57, archetypes: ['CORE'], types: ['monster', 'effect', 'fusion'], level: 8, atk: 2000, def: 3000, materials: 59, monster: [61, 70] },
  { id: 100107, theme: 'BS', name: 74, archetypes: ['CORE'], types: ['monster', 'effect', 'tuner'], level: 2, atk: 1000, def: 1000, monster: [77, 81] },
  { id: 100108, theme: 'BS', name: 83, archetypes: ['CORE'], types: ['monster', 'effect'], level: 2, atk: 0, def: 2000, monster: [86, 89] },
  { id: 100109, theme: 'BS', name: 91, archetypes: ['CORE'], types: ['monster', 'effect'], level: 2, atk: 0, def: 0, monster: [94, 96] },
  { id: 100110, theme: 'BS', name: 100, archetypes: ['BS'], types: ['spell', 'normal'], effect: [102, 103] },
  { id: 100111, theme: 'BS', name: 105, archetypes: ['BS'], types: ['trap', 'normal'], effect: [107, 107] },

  // ───── DH ─────
  { id: 100201, theme: 'DH', name: 112, archetypes: ['DH'], types: ['monster', 'effect'], level: 4, atk: 1750, def: 450, monster: [114, 116] },
  { id: 100202, theme: 'DH', name: 118, archetypes: ['DH'], types: ['monster', 'effect'], level: 3, atk: 1100, def: 1100, monster: [120, 125] },
  { id: 100203, theme: 'DH', name: 127, archetypes: ['DH'], types: ['monster', 'effect'], level: 6, atk: 2500, def: 1700, monster: [129, 131] },
  { id: 100204, theme: 'DH', name: 133, archetypes: ['DH'], types: ['monster', 'effect'], level: 1, atk: 0, def: 1400, monster: [135, 137] },
  { id: 100205, theme: 'DH', name: 139, archetypes: ['DH'], types: ['monster', 'effect'], level: 4, atk: 1400, def: 1200, monster: [141, 143] },
  { id: 100206, theme: 'DH', name: 147, archetypes: ['DH'], types: ['monster', 'effect', 'link'], link: 2, atk: 0, markers: [2, 8], materials: 150, monster: [151, 154] },
  { id: 100207, theme: 'DH', name: 156, archetypes: ['DH'], types: ['monster', 'effect', 'link'], link: 3, atk: 2300, markers: [2, 7, 9], materials: 159, monster: [160, 163] },
  { id: 100208, theme: 'DH', name: 167, archetypes: ['DH'], types: ['spell', 'continuous'], effect: [168, 176] },
  { id: 100209, theme: 'DH', name: 178, archetypes: ['DH'], types: ['trap', 'counter'], effect: [179, 182] },
  { id: 100210, theme: 'DH', name: 184, archetypes: [], types: ['spell', 'normal'], effect: [185, 186] },
  { id: 100211, theme: 'DH', name: 188, archetypes: ['DH'], types: ['spell', 'quick-play'], effect: [189, 192] },
  { id: 100212, theme: 'DH', name: 194, archetypes: ['DH'], types: ['spell', 'normal'], effect: [195, 196] },
  { id: 100213, theme: 'DH', name: 200, archetypes: ['DH'], treatedAs: 'DH', types: ['monster', 'effect', 'fusion'], level: 10, atk: 0, def: 3200, materials: 202, monster: [203, 207] },
  { id: 100214, theme: 'DH', name: 209, archetypes: ['DH'], treatedAs: 'DH', types: ['monster', 'effect', 'fusion'], level: 8, atk: 3000, def: 2000, materials: 211, monster: [212, 216] },

  // ───── 확격보 ─────
  { id: 100301, theme: 'HGB', name: 221, archetypes: ['HGB'], types: ['monster', 'effect', 'tuner', 'pendulum'], level: 3, atk: 1000, def: 800, scale: 0, pendulum: [225, 226], monster: [228, 232] },
  { id: 100302, theme: 'HGB', name: 234, archetypes: ['HGB'], types: ['monster', 'effect', 'pendulum'], level: 3, atk: 2200, def: 0, scale: 6, pendulum: [238, 239], monster: [241, 245] },
  { id: 100303, theme: 'HGB', name: 247, archetypes: ['HGB'], types: ['monster', 'effect'], level: 1, atk: 600, def: 1400, monster: [250, 253] },
  { id: 100304, theme: 'HGB', name: 255, archetypes: ['HGB'], types: ['monster', 'effect'], level: 5, atk: 2000, def: 1400, monster: [258, 261] },
  { id: 100305, theme: 'HGB', name: 265, archetypes: ['HGB'], types: ['spell', 'normal'], effect: [267, 268] },
  { id: 100306, theme: 'HGB', name: 270, archetypes: ['HGB'], types: ['spell', 'quick-play'], effect: [272, 272] },
  { id: 100307, theme: 'HGB', name: 274, archetypes: ['HGB'], types: ['spell', 'quick-play'], effect: [276, 278] },
  { id: 100308, theme: 'HGB', name: 280, archetypes: ['HGB'], types: ['spell', 'field'], effect: [282, 285] },
  { id: 100309, theme: 'HGB', name: 289, archetypes: ['HGB'], types: ['trap', 'normal'], effect: [291, 293] },
  { id: 100310, theme: 'HGB', name: 295, archetypes: ['HGB'], treatedAs: 'HGB', types: ['trap', 'normal'], effect: [297, 302] },
  { id: 100311, theme: 'HGB', name: 306, archetypes: ['HGB'], types: ['monster', 'effect', 'link'], link: 2, atk: 1400, markers: [8, 9], materials: 308, monster: [310, 313] },
  { id: 100312, theme: 'HGB', name: 315, archetypes: ['HGB'], types: ['monster', 'effect', 'link'], link: 5, atk: 0, markers: [4, 6, 7, 8, 9], materials: 317, monster: [319, 323] },
  { id: 100313, theme: 'HGB', name: 325, archetypes: ['HGB'], types: ['monster', 'effect', 'synchro', 'pendulum'], level: 6, atk: 300, def: 2200, scale: 10, materials: 327, pendulum: [330, 331], monster: [333, 338] },
  { id: 100314, theme: 'HGB', name: 340, archetypes: ['HGB'], types: ['monster', 'effect', 'synchro', 'pendulum'], level: 12, atk: 1500, def: 3200, scale: 13, materials: 342, pendulum: [345, 347], monster: [349, 354] },
  { id: 100315, theme: 'HGB', name: 356, archetypes: ['HGB'], types: ['monster', 'effect', 'xyz'], rank: 9, atk: 3200, def: 1500, materials: 358, monster: [360, 367] },

  // ───── 공용 (패 트랩) ─────
  { id: 100401, theme: 'GEN', name: 371, archetypes: [], types: ['monster', 'effect', 'tuner'], level: 3, atk: 0, def: 1800, monster: [374, 378] },
  { id: 100402, theme: 'GEN', name: 380, archetypes: [], types: ['monster', 'effect'], level: 1, atk: 0, def: 0, monster: [383, 384] },
  { id: 100403, theme: 'GEN', name: 386, archetypes: [], types: ['monster', 'effect', 'tuner'], level: 1, atk: 0, def: 0, monster: [389, 389] },
  { id: 100404, theme: 'GEN', name: 391, archetypes: [], types: ['monster', 'effect', 'tuner'], level: 3, atk: 0, def: 1800, monster: [394, 398] },
];
