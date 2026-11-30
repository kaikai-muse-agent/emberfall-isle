// Music Layers — procedural Web Audio music, zero audio files.
// A slow pad, a plucked melody line and a soft bass drone, all
// synthesized live. Mood switches crossfade by retuning the pad
// and changing the scale the melody draws from.
const SCALES = {
  day: [0, 2, 4, 7, 9],
  dusk: [0, 2, 3, 7, 8],
  night: [0, 3, 5, 7, 10],
  boss: [0, 1, 3, 6, 8],
};

const ROOTS = { day: 220, dusk: 196, night: 174.61, boss: 146.83 };

let currentMood = 'day';
let musicTimer = null;
let musicCtx = null;
let padNodes = [];
let musicGain = null;
let stepIndex = 0;

function noteFreq(root, semitones) {
  return root * Math.pow(2, semitones / 12);
}

function makePad(ctx, root) {
  stopPad();
  musicGain = ctx.createGain();
  musicGain.gain.value = 0.05;
  musicGain.connect(ctx.destination);
  const intervals = [0, 7, 12];
  for (const iv of intervals) {
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.value = noteFreq(root / 2, iv);
    const g = ctx.createGain();
    g.gain.value = 0.33;
    osc.connect(g);
    g.connect(musicGain);
    osc.start();
    padNodes.push(osc);
  }
}

function stopPad() {
  for (const osc of padNodes) {
    try { osc.stop(); } catch (e) { /* already stopped */ }
  }
  padNodes = [];
  if (musicGain) {
    try { musicGain.disconnect(); } catch (e) { /* already gone */ }
    musicGain = null;
  }
}

function pluck(ctx, freq, when, dur) {
  const osc = ctx.createOscillator();
  osc.type = 'sine';
  osc.frequency.value = freq;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, when);
  g.gain.linearRampToValueAtTime(0.12, when + 0.02);
  g.gain.exponentialRampToValueAtTime(0.001, when + dur);
  osc.connect(g);
  g.connect(ctx.destination);
  osc.start(when);
  osc.stop(when + dur + 0.05);
}

function melodyStep(ctx) {
  if (!ctx || ctx.state === 'suspended') return;
  const scale = SCALES[currentMood] || SCALES.day;
  const root = ROOTS[currentMood] || ROOTS.day;
  const pick = scale[stepIndex % scale.length];
  const octave = stepIndex % 8 === 6 ? 12 : 0;
  const freq = noteFreq(root, pick + octave);
  pluck(ctx, freq, ctx.currentTime, 1.4);
  // A quiet fifth underneath every fourth note.
  if (stepIndex % 4 === 0) pluck(ctx, noteFreq(root, 7), ctx.currentTime + 0.05, 1.8);
  stepIndex++;
}

export function startMusic(ctx, mood) {
  if (!ctx) return null;
  musicCtx = ctx;
  currentMood = mood || 'day';
  stepIndex = 0;
  makePad(ctx, ROOTS[currentMood] || ROOTS.day);
  if (musicTimer) clearInterval(musicTimer);
  const gap = currentMood === 'boss' ? 420 : 900;
  musicTimer = setInterval(() => melodyStep(ctx), gap);
  return { mood: currentMood, started: true };
}

export function setMood(m) {
  if (!m || !SCALES[m]) return currentMood;
  currentMood = m;
  if (musicCtx) {
    makePad(musicCtx, ROOTS[m]);
    if (musicTimer) {
      clearInterval(musicTimer);
      const gap = m === 'boss' ? 420 : 900;
      musicTimer = setInterval(() => melodyStep(musicCtx), gap);
    }
  }
  return currentMood;
}

export function stopMusic() {
  if (musicTimer) {
    clearInterval(musicTimer);
    musicTimer = null;
  }
  stopPad();
  musicCtx = null;
  return true;
}

export function getMood() {
  return currentMood;
}

export function setMusicVolume(v) {
  if (musicGain) musicGain.gain.value = Math.max(0, Math.min(1, v == null ? 0.05 : v));
}

