// Feel — hitstop, screen shake, flashes, floating text and banners.
// Every function only touches the `fx` object handed in by the core
// layer ( { particles, shakeT, shakeMag, hitstopT, flash, texts,
// banners } ). Nothing here reads the canvas or the game state.
export function hitstop(fx, ms) {
  if (!fx || typeof fx !== 'object') return;
  const want = Math.max(0, ms || 0) / 1000;
  fx.hitstopT = Math.max(fx.hitstopT || 0, want);
  fx.hitstopMs = Math.max(fx.hitstopMs || 0, ms || 0);
}

export function flashWhite(fx, alpha) {
  if (!fx || typeof fx !== 'object') return;
  fx.flash = 'white';
  fx.flashAlpha = Math.max(fx.flashAlpha || 0, alpha == null ? 0.6 : alpha);
  fx.flashT = 0.18;
}

export function flashRed(fx, alpha) {
  if (!fx || typeof fx !== 'object') return;
  fx.flash = 'red';
  fx.flashAlpha = Math.max(fx.flashAlpha || 0, alpha == null ? 0.45 : alpha);
  fx.flashT = 0.25;
}

export function shake(fx, mag, ms) {
  if (!fx || typeof fx !== 'object') return;
  fx.shakeMag = Math.max(fx.shakeMag || 0, mag || 6);
  fx.shakeT = Math.max(fx.shakeT || 0, (ms || 200) / 1000);
  fx.shakeDur = fx.shakeT;
}

// Small shake for a chop or a pickup; big shake for a boss hit.
export function shakeSmall(fx) {
  shake(fx, 3, 120);
}

export function shakeBig(fx) {
  shake(fx, 12, 350);
}

export function floatText(fx, x, y, text, color) {
  if (!fx || typeof fx !== 'object') return;
  if (!Array.isArray(fx.texts)) fx.texts = [];
  if (fx.texts.length > 24) fx.texts.shift();
  fx.texts.push({
    x: x || 0,
    y: y || 0,
    text: String(text == null ? '' : text),
    color: color || '#ffffff',
    t: 0,
    life: 1.1,
    vy: -34,
  });
}

export function damageText(fx, x, y, amount) {
  floatText(fx, x, y, '-' + Math.round(amount), '#e5484d');
}

export function healText(fx, x, y, amount) {
  floatText(fx, x, y, '+' + Math.round(amount), '#7bc96f');
}

export function banner(fx, text, sub) {
  if (!fx || typeof fx !== 'object') return;
  if (!Array.isArray(fx.banners)) fx.banners = [];
  fx.banners.push({
    text: String(text || ''),
    sub: sub ? String(sub) : '',
    t: 0,
    life: 2.4,
  });
  if (fx.banners.length > 3) fx.banners.shift();
}

export function dawnBanner(fx, day) {
  banner(fx, 'Day ' + day, 'The sun rises over Emberfall Isle.');
}

export function nightBanner(fx, day) {
  banner(fx, 'Night ' + day, 'Something moves in the dark.');
}

// Advance all timed feel state by dt seconds; the core layer calls
// this once per frame and then reads the fields when rendering.
export function updateFeel(fx, dt) {
  if (!fx || typeof fx !== 'object') return;
  const step = dt || 0;
  if (fx.hitstopT > 0) fx.hitstopT = Math.max(0, fx.hitstopT - step);
  if (fx.shakeT > 0) fx.shakeT = Math.max(0, fx.shakeT - step);
  if (fx.shakeT <= 0) fx.shakeMag = 0;
  if (fx.flashT > 0) fx.flashT = Math.max(0, fx.flashT - step);
  if (fx.flashT <= 0) fx.flashAlpha = 0;
  if (Array.isArray(fx.texts)) {
    for (const t of fx.texts) {
      t.t += step;
      t.y += (t.vy || -34) * step;
    }
    fx.texts = fx.texts.filter((t) => t.t < t.life);
  }
  if (Array.isArray(fx.banners)) {
    for (const b of fx.banners) b.t += step;
    fx.banners = fx.banners.filter((b) => b.t < b.life);
  }
}

export function clearFeel(fx) {
  if (!fx || typeof fx !== 'object') return;
  fx.hitstopT = 0;
  fx.shakeT = 0;
  fx.shakeMag = 0;
  fx.flashT = 0;
  fx.flashAlpha = 0;
  fx.texts = [];
  fx.banners = [];
}

export function makeFx() {
  return {
    particles: null,
    shakeT: 0,
    shakeMag: 0,
    shakeDur: 0,
    hitstopT: 0,
    hitstopMs: 0,
    flash: null,
    flashAlpha: 0,
    flashT: 0,
    texts: [],
    banners: [],
  };
}

