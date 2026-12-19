// 효과음·배경음: 파일 없이 Web Audio로 직접 합성한다 (원작 소리는 쓰지 않음)
type Track = 'menu' | 'duel' | 'tense' | null;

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
  // 시험용: 최종 출력을 녹음할 수 있게 (화면에는 영향 없음)
  (window as unknown as { __audioTap?: () => MediaStream }).__audioTap = () => {
    const d = ctx!.createMediaStreamDestination();
    limiter.connect(d);
    return d.stream;
  };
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
  /** 카드가 부서짐 (듀얼이 끝날 때) */
  shatter() {
    const t = now();
    noise({ t, dur: 0.25, from: 7000, to: 2000, vol: 0.3, type: 'highpass' });
    for (let i = 0; i < 4; i++) tone({ t: t + i * 0.03, f: 2400 + Math.random() * 2400, dur: 0.12, type: 'triangle', vol: 0.05 });
    tone({ t, f: 160, f2: 60, dur: 0.25, type: 'sine', vol: 0.2 });
  },
  /** 듀얼 시간이 얼마 안 남았을 때 초마다 (마지막 3초는 높게) */
  tick(urgent: boolean) {
    tone({ f: urgent ? 1760 : 1180, dur: 0.05, type: 'square', vol: urgent ? 0.07 : 0.045, cutoff: 3000 });
  },
  /** 수비 표시가 됨: 방패에 부딪히는 묵직한 소리 */
  guard() {
    const t = now();
    tone({ t, f: 220, f2: 140, dur: 0.22, type: 'triangle', vol: 0.28 });
    tone({ t, f: 660, f2: 520, dur: 0.18, type: 'square', vol: 0.05, cutoff: 1800 });
    noise({ t, dur: 0.14, from: 1800, to: 500, vol: 0.2, type: 'bandpass', q: 1.2 });
  },
  /** 공격 표시가 됨: 칼을 뽑는 금속성 소리 */
  blade() {
    const t = now();
    noise({ t, dur: 0.28, from: 2500, to: 9000, vol: 0.16, type: 'bandpass', q: 3, a: 0.06 });
    tone({ t: t + 0.05, f: 2400, f2: 3200, dur: 0.3, type: 'sine', vol: 0.07 });
    tone({ t: t + 0.05, f: 3600, dur: 0.22, type: 'sine', vol: 0.035 });
  },
  /** 채팅 도착 */
  chat() {
    tone({ f: 990, f2: 1320, dur: 0.09, type: 'sine', vol: 0.07 });
  },
  /** 카드를 필드에 놓기 */
  place() {
    noise({ dur: 0.12, from: 2200, to: 600, vol: 0.18, type: 'bandpass', q: 0.8 });
    tone({ f: 180, f2: 90, dur: 0.12, type: 'sine', vol: 0.22 });
  },
  /** 드로우: 덱에서 카드를 뽑아 휙 넘기는 소리 (mine이면 끝에 맑은 소리) */
  draw(mine = true) {
    const t = now();
    noise({ t, dur: 0.22, from: 700, to: 5200, vol: 0.2, type: 'bandpass', q: 1.2, a: 0.05 });
    noise({ t: t + 0.16, dur: 0.08, from: 3000, to: 1500, vol: 0.14, type: 'bandpass', q: 2 });
    if (mine) tone({ t: t + 0.2, f: 1568, f2: 2093, dur: 0.16, type: 'sine', vol: 0.06 });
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

function scheduleMenuBar(t0: number, out: AudioNode) {
  const song = SONGS.menu;
  const beat = 60 / song.bpm;
  const ci = bar % song.chords.length;
  const chord = song.chords[ci];
  for (const n of chord) tone({ t: t0, f: midi(n), dur: beat * 4.1, type: 'sawtooth', vol: 0.018, a: beat * 0.8, cutoff: 900, bus: out, detune: Math.random() * 8 - 4 });
  for (let b = 0; b < 4; b += 2) tone({ t: t0 + b * beat, f: midi(song.bass[ci]), dur: beat * 1.9, type: 'triangle', vol: 0.11, bus: out, cutoff: 600 });
  const pattern = [0, 1, 2, 3, 2, 1, 2, 3];
  for (let k = 0; k < 8; k++) tone({ t: t0 + k * (beat / 2), f: midi(chord[pattern[k]] + 12), dur: beat * 0.45, type: song.arpType, vol: 0.03, bus: out, cutoff: 2000 });
  bar++;
  return beat * 4;
}


/* ───────── 듀얼 배경음 (직접 만든 곡) ─────────
   배틀: D단조 136bpm. 묵직한 저음이 엇박으로 밀고, 16분 아르페지오와 현악 스타카토가 달린다.
         앞 8마디는 D 지속음 위로 Dm·Dsus4·Dm7, 뒤 8마디는 D 위에서 E♭·C♯ 반음이 부딪히며 긴장.
   긴박: 117.5bpm. A 지속음 위로 G♯·A♯ 반음이 맴돌다(8마디), D–G–A로 터지며 금관 선율(8마디).
         저음은 8분 엇박을 두 번씩 끊어 치는 당김 리듬, 큰 북과 합창 같은 패드. */

function sub(t: number, n: number, dur: number, vol: number, out: AudioNode) {
  // 저음: 사인 + 살짝 찌그러뜨린 배음 (작은 스피커에서도 들리게)
  tone({ t, f: midi(n), dur, type: 'sine', vol, bus: out });
  tone({ t, f: midi(n + 12), dur: dur * 0.9, type: 'sawtooth', vol: vol * 0.18, cutoff: 420, q: 3, bus: out });
}
function brassNote(t: number, n: number, dur: number, vol: number, out: AudioNode) {
  const c = ensure();
  if (!c || c.state !== 'running') return;
  for (const det of [-8, 0, 8]) {
    const osc = c.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.value = midi(n);
    osc.detune.value = det;
    const fl = c.createBiquadFilter();
    fl.type = 'lowpass';
    fl.Q.value = 1.5;
    fl.frequency.setValueAtTime(400, t);
    fl.frequency.exponentialRampToValueAtTime(3000, t + 0.09);
    fl.frequency.exponentialRampToValueAtTime(1300, t + dur);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.05);
    g.gain.setValueAtTime(vol * 0.8, t + Math.max(0.06, dur - 0.08));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.08);
    osc.connect(fl).connect(g).connect(out);
    osc.start(t);
    osc.stop(t + dur + 0.12);
  }
}
function choir(t: number, notes: number[], dur: number, vol: number, out: AudioNode) {
  // 합창 같은 패드: 삼각파 여러 겹 + 느린 어택
  for (const n of notes) for (const det of [-6, 6]) tone({ t, f: midi(n), dur, type: 'triangle', vol, a: Math.min(0.6, dur * 0.3), detune: det, cutoff: 2200, bus: out });
}
function kick(t: number, vol: number, out: AudioNode) {
  tone({ t, f: 140, f2: 36, dur: 0.28, type: 'sine', vol, bus: out });
  noise({ t, dur: 0.02, from: 3000, vol: vol * 0.25, type: 'highpass', bus: out });
}
function snare(t: number, vol: number, out: AudioNode) {
  noise({ t, dur: 0.2, from: 1900, vol, type: 'bandpass', q: 0.7, bus: out });
  tone({ t, f: 230, f2: 160, dur: 0.1, type: 'triangle', vol: vol * 0.7, bus: out });
}
function hat(t: number, vol: number, out: AudioNode) {
  noise({ t, dur: 0.035, from: 8500, vol, type: 'highpass', bus: out });
}
function taiko(t: number, vol: number, out: AudioNode) {
  tone({ t, f: 95, f2: 48, dur: 0.5, type: 'sine', vol, bus: out });
  noise({ t, dur: 0.12, from: 600, to: 120, vol: vol * 0.35, type: 'lowpass', bus: out });
}

const BATTLE = {
  bpm: 136,
  // [저음, 위 화음]
  A: [[38, [62, 65, 69]], [38, [62, 67, 69]], [38, [62, 65, 69]], [38, [60, 65, 69]]] as [number, number[]][],
  B: [[38, [63, 67, 70]], [38, [61, 64, 69]], [38, [62, 65, 69]], [37, [61, 64, 67]]] as [number, number[]][],
  // 뒤 8마디 선율: D–E♭–D–C♯ 반음 맴돌기 (박, 길이, 음)
  motif: [
    [[0, 1, 74], [1, 1, 75], [2, 1.5, 74], [3.5, 0.5, 73]],
    [[0, 2, 74], [2, 1, 77], [3, 1, 76]],
    [[0, 1, 74], [1, 1, 75], [2, 1, 77], [3, 1, 79]],
    [[0, 3, 81], [3, 1, 73]],
  ] as number[][][],
};

function scheduleBattleBar(t0: number, out: AudioNode) {
  const beat = 60 / BATTLE.bpm;
  const s16 = beat / 4;
  const i = bar % 16;
  const sec = i < 8 ? BATTLE.A : BATTLE.B;
  const [root, chord] = sec[Math.floor((i % 8) / 2)];
  const intro = bar < 4; // 처음 4마디는 저음과 북만으로 쌓아 올린다
  // 저음: 16분 펄스(게이트) + 8분 엇박 강세
  for (let k = 0; k < 16; k++) {
    const acc = k % 4 === 2 ? 1 : k % 2 === 0 ? 0.6 : 0.35;
    tone({ t: t0 + k * s16, f: midi(root + 12), dur: s16 * 0.8, type: 'sawtooth', vol: 0.03 * acc, cutoff: 650, q: 5, bus: out });
  }
  for (const k of [0, 2, 6, 8, 10, 14]) sub(t0 + k * s16, root - 12, s16 * (k % 4 === 0 ? 3 : 1.6), 0.16, out);
  // 북: 킥 1·3박 + 엇박, 스네어 2·4박, 16분 하이햇
  for (let b = 0; b < 4; b++) {
    const tb = t0 + b * beat;
    kick(tb, b % 2 === 0 ? 0.42 : 0.3, out);
    if (b % 2 === 1) snare(tb, 0.13, out);
    for (let h = 0; h < 4; h++) hat(tb + h * s16, h === 2 ? 0.05 : 0.028, out);
  }
  kick(t0 + 2.5 * beat, 0.22, out);
  if (intro) {
    noise({ t: t0, dur: beat * 4, from: 300, to: 4000 + bar * 1500, vol: 0.03, type: 'bandpass', q: 1.2, a: beat * 3.5, bus: out });
    bar++;
    return beat * 4;
  }
  // 16분 아르페지오 (A3 근처)
  const arp = [0, 1, 2, 1, 0, 2, 1, 2];
  for (let k = 0; k < 16; k++) tone({ t: t0 + k * s16, f: midi(chord[arp[k % 8]] - 12 + (k % 8 === 7 ? 12 : 0)), dur: s16 * 0.7, type: 'square', vol: 0.036, cutoff: 3600, bus: out });
  // 현악 스타카토 (8분)
  for (let k = 0; k < 8; k++) if (k % 2 === 1 || k === 0) for (const n of chord) tone({ t: t0 + k * beat / 2, f: midi(n), dur: 0.11, type: 'sawtooth', vol: 0.03, cutoff: 5000, bus: out });
  // 패드
  for (const n of chord) tone({ t: t0, f: midi(n), dur: beat * 4.05, type: 'sawtooth', vol: 0.014, a: beat, cutoff: 2200, bus: out, detune: Math.random() * 10 - 5 });
  // 뒤 8마디: 금관 선율
  if (i >= 8 && i % 2 === 0) for (const [b, d, n] of BATTLE.motif[(i - 8) / 2]) brassNote(t0 + b * beat, n - 12, d * beat * 0.95, 0.05, out);
  // 구간 끝: 탐탐 필인과 심벌
  if (i % 8 === 7) {
    [0, 1, 2, 3, 4, 5].forEach((k) => taiko(t0 + 2 * beat + k * (beat / 3), 0.22 + k * 0.02, out));
    noise({ t: t0 + 2 * beat, dur: beat * 2, from: 500, to: 7000, vol: 0.05, type: 'bandpass', q: 1.4, a: beat * 1.9, bus: out });
  }
  if (i % 8 === 0) noise({ t: t0, dur: 1.4, from: 6000, vol: 0.05, type: 'highpass', bus: out });
  bar++;
  return beat * 4;
}

const TENSE = {
  bpm: 117.5,
  // A 지속음 위 반음 맴돌기 → D–G–A
  A: [[33, [69, 73, 76]], [33, [68, 72, 76]], [33, [69, 73, 76]], [33, [70, 74, 77]]] as [number, number[]][],
  B: [[38, [62, 66, 69]], [43, [62, 67, 71]], [45, [64, 69, 73]], [45, [64, 67, 69, 73]]] as [number, number[]][],
  ost: [69, 68, 69, 70, 69, 68, 66, 68],
  melody: [
    [[0, 1.5, 74], [1.5, 0.5, 76], [2, 2, 78]],
    [[0, 1, 79], [1, 1, 78], [2, 2, 74]],
    [[0, 1.5, 76], [1.5, 0.5, 78], [2, 1, 79], [3, 1, 81]],
    [[0, 4, 81]],
  ] as number[][][],
};

function scheduleTenseBar(t0: number, out: AudioNode) {
  const beat = 60 / TENSE.bpm;
  const s16 = beat / 4;
  const i = bar % 16;
  const sec = i < 8 ? TENSE.A : TENSE.B;
  const [root, chord] = sec[Math.floor((i % 8) / 2)];
  // 당김 저음: 8분 엇박을 두 번씩 (16분 위치 2,3 / 6,7 / 10,11 / 14,15)
  for (const k of [0, 2, 3, 6, 7, 10, 11, 14, 15]) {
    sub(t0 + k * s16, root - 12, s16 * (k === 0 ? 1.8 : 0.85), k === 0 ? 0.2 : 0.15, out);
    tone({ t: t0 + k * s16, f: midi(root + 12), dur: s16 * 0.8, type: 'sawtooth', vol: 0.032, cutoff: 900, q: 4, bus: out });
  }
  // 큰 북: 1박 킥, 2·4박 스네어, 엇박 태고
  for (let b = 0; b < 4; b++) {
    const tb = t0 + b * beat;
    kick(tb, 0.45, out);
    if (b % 2 === 1) snare(tb, 0.16, out);
    taiko(tb + beat * 0.75, 0.12, out);
    for (let h = 0; h < 4; h++) hat(tb + h * s16, h % 2 ? 0.024 : 0.042, out);
  }
  // 합창 패드 + 현악 트레몰로
  choir(t0, chord, beat * 4.1, 0.024, out);
  for (let k = 0; k < 16; k++) for (const n of chord.slice(0, 2)) tone({ t: t0 + k * s16, f: midi(n + 12), dur: s16 * 0.9, type: 'sawtooth', vol: 0.016, cutoff: 5000, bus: out });
  if (i < 8) {
    // 반음 오스티나토 (8분)
    for (let k = 0; k < 8; k++) tone({ t: t0 + (k * beat) / 2, f: midi(TENSE.ost[k]), dur: beat * 0.45, type: 'square', vol: 0.04, cutoff: 3600, bus: out });
  } else if (i % 2 === 0) {
    for (const [b, d, n] of TENSE.melody[(i - 8) / 2]) {
      brassNote(t0 + b * beat, n - 12, d * beat * 0.95, 0.06, out);
      brassNote(t0 + b * beat, n - 24, d * beat * 0.95, 0.02, out);
    }
  }
  if (i % 4 === 3) {
    [0, 1, 2, 3].forEach((k) => taiko(t0 + 3 * beat + k * (beat / 4), 0.2 + k * 0.05, out));
    noise({ t: t0 + 2 * beat, dur: beat * 2, from: 400, to: 8000, vol: 0.05, type: 'bandpass', q: 1.3, a: beat * 1.9, bus: out });
  }
  if (i % 4 === 0) noise({ t: t0, dur: 1.6, from: 6000, vol: 0.06, type: 'highpass', bus: out });
  bar++;
  return beat * 4;
}

let trackGain: GainNode | null = null;

function startBgm(track: Exclude<Track, null>) {
  const c = ensure();
  if (!c || c.state !== 'running' || bgmVol === 0) return;
  // 이전 곡은 천천히 줄이며 끝낸다
  window.clearTimeout(bgmTimer);
  if (trackGain) {
    const old = trackGain;
    old.gain.cancelScheduledValues(c.currentTime);
    old.gain.setValueAtTime(old.gain.value, c.currentTime);
    old.gain.linearRampToValueAtTime(0, c.currentTime + 1.2);
    window.setTimeout(() => old.disconnect(), 4000);
  }
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, c.currentTime);
  g.gain.exponentialRampToValueAtTime(1, c.currentTime + (track === 'tense' ? 0.4 : 1));
  g.connect(bgmBus);
  trackGain = g;
  playing = track;
  bar = 0;
  nextBar = c.currentTime + 0.12;
  const loop = () => {
    if (!ctx || playing !== track) return;
    while (nextBar < ctx.currentTime + 1.2) nextBar += track === 'menu' ? scheduleMenuBar(nextBar, g) : track === 'tense' ? scheduleTenseBar(nextBar, g) : scheduleBattleBar(nextBar, g);
    bgmTimer = window.setTimeout(loop, 300);
  };
  loop();
}

function stopBgm() {
  window.clearTimeout(bgmTimer);
  playing = null;
  if (trackGain && ctx) {
    const old = trackGain;
    old.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.6);
    window.setTimeout(() => old.disconnect(), 2000);
    trackGain = null;
  }
}

/** 화면에 맞는 배경음: 홈 / 듀얼(배틀) / 긴박(에이스나 엑스트라 덱 소환 뒤) / 없음 */
export function setBgm(track: Track) {
  wanted = track;
  if (!track) return stopBgm();
  if (playing === track) return;
  if (ctx && ctx.state === 'running') startBgm(track);
}
