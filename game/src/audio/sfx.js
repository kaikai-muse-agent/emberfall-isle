// SFX — every sound effect synthesized with Web Audio, zero files.
// Each function takes an AudioContext and builds its own tiny
// oscillator/noise envelope, so no assets are ever downloaded.
function tone(ctx, freq, dur, type, vol, slideTo) {
  if (!ctx || ctx.state === 'suspended') return;
  const t0 = ctx.currentTime;
  const osc = ctx.createOscillator();
  osc.type = type || 'sine';
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  const g = ctx.createGain();
  g.gain.setValueAtTime(vol || 0.15, t0);
  g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
  osc.connect(g);
  g.connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

function noise(ctx, dur, vol, filterFreq) {
  if (!ctx || ctx.state === 'suspended') return;
  const t0 = ctx.currentTime;
  const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ctx.createBufferSource();
  src.buffer = buf;
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = filterFreq || 1200;
  const g = ctx.createGain();
  g.gain.setValueAtTime(vol || 0.2, t0);
  g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
  src.connect(filter);
  filter.connect(g);
  g.connect(ctx.destination);
  src.start(t0);
}

export const SFX = {
  chop(ctx) { tone(ctx, 180, 0.08, 'square', 0.2, 90); noise(ctx, 0.06, 0.18, 900); },
  pickup(ctx) { tone(ctx, 520, 0.12, 'sine', 0.15, 780); },
  hit(ctx) { tone(ctx, 140, 0.15, 'sawtooth', 0.22, 60); noise(ctx, 0.1, 0.2, 700); },
  hurt(ctx) { tone(ctx, 220, 0.25, 'sawtooth', 0.2, 110); },
  craft(ctx) {
    tone(ctx, 440, 0.1, 'triangle', 0.15);
    setTimeout(() => tone(ctx, 660, 0.12, 'triangle', 0.15), 90);
  },
  build(ctx) {
    tone(ctx, 160, 0.1, 'square', 0.18, 120);
    setTimeout(() => tone(ctx, 240, 0.12, 'square', 0.15, 180), 110);
  },
  eat(ctx) { tone(ctx, 300, 0.09, 'sine', 0.14, 420); },
  drink(ctx) { tone(ctx, 400, 0.14, 'sine', 0.12, 600); },
  fish(ctx) { noise(ctx, 0.25, 0.2, 2500); tone(ctx, 600, 0.2, 'sine', 0.12, 900); },
  coin(ctx) { tone(ctx, 880, 0.1, 'sine', 0.14); setTimeout(() => tone(ctx, 1320, 0.16, 'sine', 0.12), 80); },
  unlock(ctx) {
    tone(ctx, 523, 0.12, 'triangle', 0.15);
    setTimeout(() => tone(ctx, 784, 0.18, 'triangle', 0.15), 100);
  },
  death(ctx) { tone(ctx, 160, 0.6, 'sawtooth', 0.2, 40); },
  roar(ctx) { tone(ctx, 90, 0.5, 'sawtooth', 0.25, 45); noise(ctx, 0.4, 0.15, 500); },
  fire(ctx) { noise(ctx, 0.4, 0.08, 800); },
  rain(ctx) { noise(ctx, 0.5, 0.06, 3000); },
  step(ctx) { noise(ctx, 0.05, 0.08, 600); },
  uiClick(ctx) { tone(ctx, 700, 0.05, 'sine', 0.1); },
  error(ctx) { tone(ctx, 200, 0.15, 'square', 0.12, 140); },
  heal(ctx) { tone(ctx, 440, 0.3, 'sine', 0.12, 880); },
  levelUp(ctx) {
    tone(ctx, 523, 0.12, 'triangle', 0.15);
    setTimeout(() => tone(ctx, 659, 0.12, 'triangle', 0.15), 100);
    setTimeout(() => tone(ctx, 784, 0.22, 'triangle', 0.15), 200);
  },
  night(ctx) { tone(ctx, 110, 0.8, 'sine', 0.12, 55); },
  dawn(ctx) { tone(ctx, 330, 0.4, 'sine', 0.1, 660); },
};

export function playSfx(ctx, name) {
  if (!ctx || !SFX[name]) return false;
  SFX[name](ctx);
  return true;
}

export const SFX_NAMES = Object.keys(SFX);

