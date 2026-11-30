// Palette — the single colour source of truth for Emberfall Isle.
// Every value matches the contract table so art, HUD and lighting
// stay consistent across all modules that import this file.
export const PALETTE = {
  grass: '#6fae4e',
  grassDark: '#4c8a38',
  forest: '#2f6b2a',
  snow: '#e8f0f2',
  marsh: '#5d7a4a',
  scorched: '#4a3a32',
  wood: '#8a5a2b',
  stone: '#8d8d94',
  iron: '#b8c0cc',
  copper: '#c47b4a',
  flame: '#ff9a2e',
  flameDeep: '#ff5a1f',
  ember: '#ff7a1a',
  skyDay: '#bfd9e8',
  dusk: '#ff9a4d',
  duskDeep: '#e86a3c',
  skyNight: '#101a33',
  firelight: '#ffb347',
  cloak: '#2e6f8e',
  skin: '#e8b98a',
  hair: '#3a2a1a',
  health: '#e5484d',
  hunger: '#f5a623',
  stamina: '#7bc96f',
  warmth: '#5ac8fa',
  panel: 'rgba(16,22,38,0.82)',
  panelEdge: '#d8c9a3',
  ink: '#101a33',
  paper: '#f2e9d4',
};

export const DAY_PHASES = [
  { name: 'dawn', at: 0.0, tint: '#ffd9a0', sky: '#e8c9a0' },
  { name: 'day', at: 0.25, tint: '#ffffff', sky: '#bfd9e8' },
  { name: 'dusk', at: 0.7, tint: '#ff9a4d', sky: '#ff9a4d' },
  { name: 'night', at: 0.85, tint: '#5a6ea8', sky: '#101a33' },
];

function hexToRgb(hex) {
  const h = String(hex || '#000000').replace('#', '');
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  const n = parseInt(full, 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

function rgbToHex(r, g, b) {
  const pad = (v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0');
  return '#' + pad(r) + pad(g) + pad(b);
}

export function lerpColor(a, b, t) {
  const k = Math.max(0, Math.min(1, t == null ? 0 : t));
  const ca = hexToRgb(a);
  const cb = hexToRgb(b);
  return rgbToHex(
    ca.r + (cb.r - ca.r) * k,
    ca.g + (cb.g - ca.g) * k,
    ca.b + (cb.b - ca.b) * k,
  );
}

export function withAlpha(hex, alpha) {
  const c = hexToRgb(hex);
  return 'rgba(' + c.r + ',' + c.g + ',' + c.b + ',' + alpha + ')';
}

// timeOfDay is 0..1 across one full day (0 = dawn). Returns the
// overlay tint colour and strength the renderer should apply.
export function dayTint(timeOfDay) {
  const t = ((timeOfDay || 0) % 1 + 1) % 1;
  if (t < 0.25) return { color: '#ffd9a0', alpha: 0.12, phase: 'dawn' };
  if (t < 0.7) return { color: '#ffffff', alpha: 0, phase: 'day' };
  if (t < 0.85) {
    const k = (t - 0.7) / 0.15;
    return { color: lerpColor('#ff9a4d', '#e86a3c', k), alpha: 0.18, phase: 'dusk' };
  }
  const k = (t - 0.85) / 0.15;
  return { color: lerpColor('#2a3a66', '#101a33', k), alpha: 0.28 + k * 0.18, phase: 'night' };
}

export function phaseAt(timeOfDay) {
  return dayTint(timeOfDay).phase;
}

export function healthColor(value, max) {
  const k = Math.max(0, Math.min(1, (value || 0) / (max || 100)));
  if (k > 0.5) return lerpColor('#f5a623', '#7bc96f', (k - 0.5) * 2);
  return lerpColor('#e5484d', '#f5a623', k * 2);
}

