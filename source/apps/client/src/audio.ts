// 효과음·배경음: 파일 없이 Web Audio로 직접 합성한다 (원작 소리는 쓰지 않음)
type Track = 'menu' | 'duel' | null;

let ctx: AudioContext | null = null;
let noiseBuf: AudioBuffer | null = null;
let crunch: WaveShaperNode;
/** 효과음은 배경음보다 훨씬 크게 */
const SFX_BOOST = 1.8;
let master: GainNode;
let sfxBus: GainNode;
let bgmBus: GainNode;
let reverb: ConvolverNode;
let sfxVol = 0.7;
let bgmVol = 0.35;
let wanted: Track = null;
let playing: Track = null;
let bgmTimer = 0;
let nextBar = 0;
let bar = 0;

function ensure(): AudioContext | null {
  if (ctx) return ctx;
  const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = 1;
  // 효과음을 크게 내도 찢어지지 않게 마지막에 리미터
  const limiter = ctx.createDynamicsCompressor();
  limiter.threshold.value = -10;
  limiter.knee.value = 6;
  limiter.ratio.value = 12;
  limiter.attack.value = 0.003;
  limiter.release.value = 0.2;
  master.connect(limiter).connect(ctx.destination);
  // 쾅 소리용 찌그러뜨리기
  crunch = ctx.createWaveShaper();
  const curve = new Float32Array(1024);
  for (let i = 0; i < 1024; i++) {
    const x = (i / 1023) * 2 - 1;
    curve[i] = Math.tanh(x * 4);
  }
  crunch.curve = curve;
  // 짧은 잔향 (무작위 감쇠 잡음으로 만든 임펄스)
  reverb = ctx.createConvolver();
  const len = ctx.sampleRate * 1.8;
  const ir = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = ir.getChannelData(ch);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6);
  }
  reverb.buffer = ir;
  const wet = ctx.createGain();
  wet.gain.value = 0.28;
  reverb.connect(wet).connect(master);
  sfxBus = ctx.createGain();
  sfxBus.gain.value = sfxVol * SFX_BOOST;
  sfxBus.connect(master);
  crunch.connect(sfxBus);
  sfxBus.connect(reverb);
  bgmBus = ctx.createGain();
  bgmBus.gain.value = bgmVol;
  bgmBus.connect(master);
  bgmBus.connect(reverb);
  return ctx;
}

/** 브라우저는 사용자가 한 번 누르기 전까지 소리를 막는다: 첫 입력에서 깨운다 */
export function unlockAudio() {
  const c = ensure();
  if (c && c.state === 'suspended') void c.resume();
  if (wanted && playing !== wanted) startBgm(wanted);
}
if (typeof window !== 'undefined') {
  const wake = () => unlockAudio();
  window.addEventListener('pointerdown', wake, { capture: true });
  window.addEventListener('keydown', wake, { capture: true });
}

export function setVolumes(sfx: number, bgm: number) {
  sfxVol = sfx;
  bgmVol = bgm;
  if (!ctx) return;
  sfxBus.gain.setTargetAtTime(sfx * SFX_BOOST, ctx.currentTime, 0.05);
  bgmBus.gain.setTargetAtTime(bgm, ctx.currentTime, 0.2);
  if (bgm === 0) stopBgm();
  else if (wanted && playing !== wanted) startBgm(wanted);
}

/* ───────── 소리 재료 ───────── */
const midi = (n: number) => 440 * Math.pow(2, (n - 69) / 12);

function tone(o: { f: number; f2?: number; t?: number; dur: number; type?: OscillatorType; vol?: number; a?: number; bus?: AudioNode; detune?: number; q?: number; cutoff?: number }) {
  const c = ensure();
  if (!c || c.state !== 'running') return;
  const t = (o.t ?? c.currentTime) + 0.002;
  const osc = c.createOscillator();
  osc.type = o.type ?? 'sine';
  osc.frequency.setValueAtTime(o.f, t);
  if (o.f2) osc.frequency.exponentialRampToValueAtTime(o.f2, t + o.dur);
  if (o.detune) osc.detune.value = o.detune;
  const g = c.createGain();
  const vol = o.vol ?? 0.3;
  const a = o.a ?? 0.005;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + a);
  g.gain.exponentialRampToValueAtTime(0.0001, t + o.dur);
  let node: AudioNode = osc;
  if (o.cutoff) {
    const f = c.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = o.cutoff;
    f.Q.value = o.q ?? 0.7;
    osc.connect(f);
    node = f;
  }
  node.connect(g).connect(o.bus ?? sfxBus);
  osc.start(t);
  osc.stop(t + o.dur + 0.05);
}

function noise(o: { t?: number; dur: number; vol?: number; from: number; to?: number; type?: BiquadFilterType; q?: number; bus?: AudioNode; a?: number }) {
  const c = ensure();
  if (!c || c.state !== 'running') return;
  const t = (o.t ?? c.currentTime) + 0.002;
  // 잡음 버퍼는 한 번만 만들고 시작 위치를 바꿔 가며 쓴다
  if (!noiseBuf) {
    noiseBuf = c.createBuffer(1, c.sampleRate * 3, c.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const src = c.createBufferSource();
  src.buffer = noiseBuf;
  src.loop = true;
  const f = c.createBiquadFilter();
  f.type = o.type ?? 'bandpass';
  f.Q.value = o.q ?? 1;
  f.frequency.setValueAtTime(o.from, t);
  if (o.to) f.frequency.exponentialRampToValueAtTime(o.to, t + o.dur);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(o.vol ?? 0.3, t + (o.a ?? 0.01));
  g.gain.exponentialRampToValueAtTime(0.0001, t + o.dur);
  src.connect(f).connect(g).connect(o.bus ?? sfxBus);
  src.start(t, Math.random() * 2);
  src.stop(t + o.dur + 0.05);
}

const now = () => ensure()?.currentTime ?? 0;

/** 묵직한 폭발음: 찌그러진 저음 + 잡음 꼬리 */
function boom(t: number, size = 1) {
  tone({ t, f: 150, f2: 28, dur: 0.9 * size, type: 'sine', vol: 0.9, bus: crunch });
  tone({ t, f: 70, f2: 30, dur: 1.4 * size, type: 'triangle', vol: 0.5 });
  noise({ t, dur: 0.12, from: 6000, vol: 0.5, type: 'highpass' });
  noise({ t, dur: 1.3 * size, from: 2500, to: 120, vol: 0.45, type: 'lowpass', bus: crunch });
}

/* ───────── 효과음 ───────── */
export const sfx = {
  /** 버튼 */
  click() {
    tone({ f: 1400, f2: 900, dur: 0.06, type: 'triangle', vol: 0.08 });
  },
  /** 카드를 고르거나 올려 둘 때 */
  pick() {
    tone({ f: 880, f2: 1320, dur: 0.08, type: 'sine', vol: 0.1 });
  },
  /** 소환 소재로 고를 때: 기를 모으는 소리 */
  material(n: number) {
    const t = now();
    noise({ t, dur: 0.45, from: 300, to: 3500, vol: 0.14, type: 'bandpass', q: 2, a: 0.3 });
    tone({ t: t + 0.05, f: midi(62 + n * 2), f2: midi(74 + n * 2), dur: 0.4, type: 'sawtooth', vol: 0.05, cutoff: 2400 });
    tone({ t: t + 0.3, f: midi(86 + n * 2), dur: 0.35, type: 'sine', vol: 0.08 });
  },
  /** 묘지로: (파괴면 부서지는 소리) 슉 하고 내려가는 소리 + 낮은 울림 */
  toGrave(destroyed: boolean) {
    const t = now();
    if (destroyed) {
      noise({ t, dur: 0.18, from: 5000, to: 1200, vol: 0.32, type: 'highpass' });
      tone({ t, f: 220, f2: 70, dur: 0.25, type: 'square', vol: 0.06, cutoff: 1500 });
    }
    const t2 = t + (destroyed ? 0.12 : 0);
    noise({ t: t2, dur: 0.5, from: 2600, to: 300, vol: 0.16, type: 'bandpass', q: 1.2 });
    tone({ t: t2 + 0.45, f: 140, f2: 55, dur: 0.4, type: 'sine', vol: 0.22 });
    tone({ t: t2 + 0.45, f: midi(50), dur: 0.6, type: 'triangle', vol: 0.05 });
  },
  /** 카드를 필드에 놓기 */
  place() {
    noise({ dur: 0.12, from: 2200, to: 600, vol: 0.18, type: 'bandpass', q: 0.8 });
    tone({ f: 180, f2: 90, dur: 0.12, type: 'sine', vol: 0.22 });
  },
  draw() {
    noise({ dur: 0.18, from: 900, to: 4000, vol: 0.12, type: 'bandpass', q: 1.4 });
  },
  /** 일반·특수 소환 */
  summon() {
    const t = now();
    noise({ t, dur: 0.35, from: 400, to: 3200, vol: 0.14, type: 'bandpass', q: 1.2 });
    tone({ t, f: 220, f2: 440, dur: 0.3, type: 'sawtooth', vol: 0.08, cutoff: 1800 });
    tone({ t: t + 0.18, f: 660, dur: 0.35, type: 'triangle', vol: 0.12 });
  },
  /** 엑스트라 덱 소환: 상승음 + 울림 */
  xsummon() {
    const t = now();
    boom(t + 0.5, 0.5);
    noise({ t, dur: 0.8, from: 200, to: 5000, vol: 0.16, type: 'bandpass', q: 1.5, a: 0.4 });
    [0, 4, 7, 12].forEach((n, i) => tone({ t: t + 0.5 + i * 0.06, f: midi(64 + n), dur: 0.9, type: 'triangle', vol: 0.09 }));
    tone({ t: t + 0.5, f: 82, dur: 0.9, type: 'sine', vol: 0.3 });
  },
  /** 에이스 등장: 묵직한 울림 */
  boss() {
    const t = now();
    boom(t, 1.2);
    tone({ t, f: 55, f2: 41, dur: 1.6, type: 'sine', vol: 0.45 });
    noise({ t, dur: 1.2, from: 3000, to: 200, vol: 0.2, type: 'lowpass', q: 0.5 });
    [0, 7, 12, 16].forEach((n, i) => tone({ t: t + 0.1 + i * 0.09, f: midi(57 + n), dur: 1.8, type: 'sawtooth', vol: 0.05, cutoff: 2400 }));
  },
  /** 효과 발동 (체인 1) */
  activate() {
    const t = now();
    tone({ t, f: 1046, dur: 0.25, type: 'triangle', vol: 0.12 });
    tone({ t: t + 0.07, f: 1568, dur: 0.3, type: 'sine', vol: 0.09 });
  },
  /** 체인이 쌓일 때: 번호가 높을수록 높은 음 */
  chain(n: number) {
    const t = now();
    const base = 60 + Math.min(n, 8) * 2;
    tone({ t, f: midi(base), dur: 0.5, type: 'square', vol: 0.05, cutoff: 2500 });
    tone({ t, f: midi(base + 7), dur: 0.5, type: 'triangle', vol: 0.1 });
    tone({ t: t + 0.08, f: midi(base + 12), dur: 0.6, type: 'sine', vol: 0.1 });
    noise({ t, dur: 0.3, from: 6000, to: 1500, vol: 0.06, type: 'highpass' });
  },
  /** 체인 처리 */
  resolve() {
    tone({ f: 784, f2: 523, dur: 0.22, type: 'triangle', vol: 0.1 });
  },
  /** 무효 */
  negate() {
    const t = now();
    tone({ t, f: 330, f2: 110, dur: 0.45, type: 'sawtooth', vol: 0.12, cutoff: 1400 });
    noise({ t, dur: 0.35, from: 1200, to: 300, vol: 0.14, type: 'bandpass', q: 2 });
  },
  /** 공격: 휙 + 쾅 */
  attack() {
    const t = now();
    // 기를 모으는 소리 → 휙 → 쾅
    noise({ t, dur: 0.36, from: 300, to: 5000, vol: 0.3, type: 'bandpass', q: 1.4, a: 0.3 });
    tone({ t, f: 90, f2: 220, dur: 0.35, type: 'sawtooth', vol: 0.12, cutoff: 1400 });
    boom(t + 0.36, 0.6);
  },
  /** LP가 줄 때 */
  damage(amount: number) {
    const t = now();
    const ticks = Math.min(10, Math.max(3, Math.round(amount / 400)));
    for (let i = 0; i < ticks; i++) tone({ t: t + i * 0.045, f: 1200 - i * 40, dur: 0.04, type: 'square', vol: 0.04, cutoff: 3000 });
    tone({ t, f: 90, f2: 50, dur: 0.3, type: 'sine', vol: 0.3 });
  },
  heal() {
    [0, 4, 7].forEach((n, i) => tone({ t: now() + i * 0.06, f: midi(72 + n), dur: 0.3, type: 'sine', vol: 0.08 }));
  },
  /** 턴 시작 */
  turn(mine: boolean) {
    const t = now();
    const r = mine ? 62 : 57;
    [0, 7, 12].forEach((n, i) => tone({ t: t + i * 0.08, f: midi(r + n), dur: 0.5, type: 'triangle', vol: 0.11 }));
    noise({ t, dur: 0.5, from: 300, to: 2500, vol: 0.08, type: 'bandpass', a: 0.2 });
  },
  phase() {
    tone({ f: 660, dur: 0.1, type: 'sine', vol: 0.06 });
  },
  /** 에이스의 끝내기 공격 (3.6초 연출에 맞춤) */
  finish(style: 'bs' | 'dh' | 'hgb') {
    const t = now();
    // 공통: 모이는 소리 → 폭발
    noise({ t, dur: 1.91, from: 200, to: 4000, vol: 0.35, type: 'bandpass', q: 2, a: 1.8 });
    tone({ t, f: 55, f2: 110, dur: 2.0, type: 'sawtooth', vol: 0.15, cutoff: 900, a: 1.6 });
    if (style === 'dh') {
      // 레이저: 높은 톱니파 지잉
      tone({ t: t + 2.0, f: 1800, f2: 400, dur: 0.9, type: 'sawtooth', vol: 0.24, cutoff: 5000 });
      tone({ t: t + 2.0, f: 2400, f2: 600, dur: 0.9, type: 'square', vol: 0.1, cutoff: 4000 });
    } else if (style === 'hgb') {
      // 두 에너지가 합쳐지는 소리 → 돌진
      tone({ t: t + 0.9, f: midi(64), dur: 0.8, type: 'triangle', vol: 0.22 });
      tone({ t: t + 0.9, f: midi(71), dur: 0.8, type: 'triangle', vol: 0.22 });
      noise({ t: t + 2.0, dur: 0.45, from: 500, to: 6000, vol: 0.5, type: 'bandpass', q: 1, a: 0.41 });
    } else {
      // 금 가는 소리 → 깨짐
      for (let i = 0; i < 6; i++) noise({ t: t + 0.9 + i * 0.16, dur: 0.06, from: 5000 - i * 300, vol: 0.32, type: 'highpass' });
      noise({ t: t + 2.06, dur: 0.6, from: 8000, to: 1500, vol: 0.6, type: 'highpass' });
    }
    const hit = style === 'bs' ? 2.09 : style === 'dh' ? 2.16 : 2.45;
    boom(t + hit, 1.6);
    boom(t + hit + 0.18, 1);
  },
  win() {
    const t = now();
    [0, 4, 7, 12, 16, 19, 24].forEach((n, i) => tone({ t: t + i * 0.09, f: midi(60 + n), dur: 0.9, type: 'triangle', vol: 0.1 }));
    tone({ t: t + 0.6, f: midi(48), dur: 1.6, type: 'sawtooth', vol: 0.06, cutoff: 1600 });
  },
  lose() {
    const t = now();
    [12, 8, 5, 0].forEach((n, i) => tone({ t: t + i * 0.18, f: midi(57 + n), dur: 0.7, type: 'triangle', vol: 0.09 }));
    tone({ t: t + 0.7, f: midi(33), dur: 1.4, type: 'sine', vol: 0.3 });
  },
};

/* ───────── 배경음 ───────── */
// 4마디 진행을 반복한다. 마디마다 화음(패드) + 8분 아르페지오 + 베이스 + 북
// 홈 곡: 잔잔한 D장조 D - Bm - G - A
const SONGS = {
  menu: { bpm: 84, chords: [[62, 66, 69, 74], [59, 62, 66, 71], [55, 59, 62, 67], [57, 61, 64, 69]], bass: [38, 35, 31, 33], arpType: 'triangle' as OscillatorType },
};

// 듀얼 곡: D단조 150bpm. 16분 베이스 오스티나토 + 엇박 현악 스타카토 + 달리는 북 + 금관 동기.
// 8마디 한 바퀴: Dm Dm B♭ B♭ C C A A (마지막 A장조로 긴장을 끌어올렸다가 다시 Dm으로)
const DUEL = {
  bpm: 150,
  roots: [38, 38, 34, 34, 36, 36, 33, 33],
  chords: [[62, 65, 69], [62, 65, 69], [58, 62, 65], [58, 62, 65], [60, 64, 67], [60, 64, 67], [57, 61, 64], [57, 61, 64]],
  // 금관 동기 (박 단위 시작, 길이, 음) — 홀수 마디에서 울린다
  motif: [
    [[0, 1.5, 74], [1.5, 0.5, 72], [2, 1, 69], [3, 1, 72]],
    [[0, 1.5, 70], [1.5, 0.5, 69], [2, 2, 65]],
    [[0, 1.5, 72], [1.5, 0.5, 74], [2, 1, 76], [3, 1, 79]],
    [[0, 1, 76], [1, 1, 73], [2, 2, 69]],
  ] as number[][][],
};

function brass(t: number, f: number, dur: number, vol: number) {
  // 톱니파 두 개를 살짝 어긋나게 + 저역 통과 필터 열림으로 금관 느낌
  const c = ensure();
  if (!c || c.state !== 'running') return;
  for (const det of [-7, 7]) {
    const osc = c.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.value = f;
    osc.detune.value = det;
    const fl = c.createBiquadFilter();
    fl.type = 'lowpass';
    fl.Q.value = 2;
    fl.frequency.setValueAtTime(500, t);
    fl.frequency.exponentialRampToValueAtTime(2600, t + 0.08);
    fl.frequency.exponentialRampToValueAtTime(1200, t + dur);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.04);
    g.gain.setValueAtTime(vol * 0.8, t + Math.max(0.05, dur - 0.08));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.06);
    osc.connect(fl).connect(g).connect(bgmBus);
    osc.start(t);
    osc.stop(t + dur + 0.1);
  }
}

function scheduleDuelBar(t0: number) {
  const beat = 60 / DUEL.bpm;
  const s16 = beat / 4;
  const i = bar % 8;
  const root = DUEL.roots[i];
  const chord = DUEL.chords[i];
  const loop = Math.floor(bar / 8);
  // 베이스: 16분음표로 근음을 두드리고 가끔 옥타브로 튄다
  for (let k = 0; k < 16; k++) {
    const n = k % 4 === 3 || k === 10 ? root + 12 : root;
    tone({ t: t0 + k * s16, f: midi(n), dur: s16 * 0.85, type: 'sawtooth', vol: 0.06, cutoff: 700, q: 4, bus: bgmBus });
  }
  tone({ t: t0, f: midi(root - 12), dur: beat * 2, type: 'sine', vol: 0.12, bus: bgmBus });
  // 현악 스타카토: 8분 엇박
  for (let k = 0; k < 4; k++) for (const n of chord) tone({ t: t0 + k * beat + beat / 2, f: midi(n), dur: 0.12, type: 'sawtooth', vol: 0.016, cutoff: 3200, bus: bgmBus });
  // 아래 깔리는 패드 (긴장 유지)
  for (const n of chord) tone({ t: t0, f: midi(n - 12), dur: beat * 4.05, type: 'sawtooth', vol: 0.012, a: beat, cutoff: 900, bus: bgmBus });
  // 금관 동기: 첫 바퀴는 쉬고 두 번째 바퀴부터
  if (loop > 0 && i % 2 === 0) for (const [b, d, n] of DUEL.motif[i / 2]) brass(t0 + b * beat, midi(n), d * beat * 0.95, 0.03);
  // 북
  for (let b = 0; b < 4; b++) {
    const tb = t0 + b * beat;
    if (b === 0 || b === 2) tone({ t: tb, f: 120, f2: 38, dur: 0.25, type: 'sine', vol: 0.32, bus: bgmBus });
    if (b === 1 || b === 3) {
      noise({ t: tb, dur: 0.18, from: 2200, vol: 0.11, type: 'bandpass', q: 0.6, bus: bgmBus });
      tone({ t: tb, f: 210, f2: 150, dur: 0.1, type: 'triangle', vol: 0.08, bus: bgmBus });
    }
    if (b === 1) tone({ t: tb + beat / 2, f: 120, f2: 38, dur: 0.2, type: 'sine', vol: 0.24, bus: bgmBus });
    for (let h = 0; h < 4; h++) noise({ t: tb + h * s16, dur: 0.03, from: 9000, vol: h % 2 ? 0.012 : 0.022, type: 'highpass', bus: bgmBus });
  }
  // 두 마디마다 심벌, 마지막 마디는 탐탐 필인 + 상승 잡음
  if (i % 2 === 0) noise({ t: t0, dur: 1.2, from: 6000, vol: 0.035, type: 'highpass', bus: bgmBus });
  if (i === 7) {
    [0, 1, 2, 3, 4, 5].forEach((k) => tone({ t: t0 + beat * 2 + k * (beat / 3), f: 180 - k * 18, f2: 70, dur: 0.22, type: 'sine', vol: 0.2, bus: bgmBus }));
    noise({ t: t0 + beat * 2, dur: beat * 2, from: 400, to: 7000, vol: 0.05, type: 'bandpass', q: 1.5, a: beat * 1.9, bus: bgmBus });
  }
  bar++;
  return beat * 4;
}

function scheduleBar(track: 'menu' | 'duel', t0: number) {
  if (track === 'duel') return scheduleDuelBar(t0);
  const song = SONGS.menu;
  const beat = 60 / song.bpm;
  const ci = bar % song.chords.length;
  const chord = song.chords[ci];
  for (const n of chord) tone({ t: t0, f: midi(n), dur: beat * 4.1, type: 'sawtooth', vol: 0.018, a: beat * 0.8, cutoff: 900, bus: bgmBus, detune: Math.random() * 8 - 4 });
  for (let b = 0; b < 4; b += 2) tone({ t: t0 + b * beat, f: midi(song.bass[ci]), dur: beat * 1.9, type: 'triangle', vol: 0.11, bus: bgmBus, cutoff: 600 });
  const pattern = [0, 1, 2, 3, 2, 1, 2, 3];
  for (let k = 0; k < 8; k++) tone({ t: t0 + k * (beat / 2), f: midi(chord[pattern[k]] + 12), dur: beat * 0.45, type: song.arpType, vol: 0.03, bus: bgmBus, cutoff: 2000 });
  bar++;
  return beat * 4;
}

function startBgm(track: 'menu' | 'duel') {
  const c = ensure();
  if (!c || c.state !== 'running' || bgmVol === 0) return;
  stopBgm();
  playing = track;
  bar = 0;
  nextBar = c.currentTime + 0.1;
  const loop = () => {
    if (!ctx || playing !== track) return;
    while (nextBar < ctx.currentTime + 1.2) nextBar += scheduleBar(track, nextBar);
    bgmTimer = window.setTimeout(loop, 300);
  };
  loop();
}

function stopBgm() {
  window.clearTimeout(bgmTimer);
  playing = null;
}

/** 화면에 맞는 배경음 (홈 / 듀얼 / 없음) */
export function setBgm(track: Track) {
  wanted = track;
  if (!track) return stopBgm();
  if (playing === track) return;
  if (ctx && ctx.state === 'running') startBgm(track);
}
