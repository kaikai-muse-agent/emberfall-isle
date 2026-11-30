// Settings — defaults and application for Emberfall Isle.
// Volumes are 0..1. Quality picks the render scale the core
// layer uses. Key bindings are stored as KeyboardEvent.code
// strings so layouts stay stable across keyboard languages.
export const DEFAULT_SETTINGS = {
  master: 0.8,
  music: 0.6,
  sfx: 0.8,
  muted: false,
  quality: 'high',
  showHints: true,
  screenShake: true,
  particles: true,
  autoSave: true,
  language: 'en',
  keys: {
    up: 'KeyW',
    down: 'KeyS',
    left: 'KeyA',
    right: 'KeyD',
    interact: 'KeyE',
    attack: 'Space',
    inventory: 'KeyI',
    craft: 'KeyC',
    build: 'KeyB',
    map: 'KeyM',
    pause: 'Escape',
    sprint: 'ShiftLeft',
    torch: 'KeyF',
    eat: 'KeyQ',
    slot1: 'Digit1',
    slot2: 'Digit2',
    slot3: 'Digit3',
    slot4: 'Digit4',
  },
};

export const QUALITY_LEVELS = {
  low: { scale: 0.5, particles: 0.4, shadows: false },
  medium: { scale: 0.75, particles: 0.7, shadows: false },
  high: { scale: 1, particles: 1, shadows: true },
};

export const SETTINGS_KEY = 'emberfall_save_settings';

export function cloneSettings(settings) {
  const base = JSON.parse(JSON.stringify(DEFAULT_SETTINGS));
  if (!settings || typeof settings !== 'object') return base;
  const next = { ...base, ...settings };
  next.keys = { ...base.keys, ...(settings.keys || {}) };
  return next;
}

export function validateSettings(settings) {
  const s = cloneSettings(settings);
  s.master = Math.max(0, Math.min(1, Number(s.master) || 0.8));
  s.music = Math.max(0, Math.min(1, Number(s.music) || 0.6));
  s.sfx = Math.max(0, Math.min(1, Number(s.sfx) || 0.8));
  if (!QUALITY_LEVELS[s.quality]) s.quality = 'high';
  s.muted = !!s.muted;
  return s;
}

// Apply settings to the live game objects the core layer passes
// in: { mixer, fx, renderer }. Each part is optional, so a
// partial target still applies cleanly.
export function applySettings(settings, targets) {
  const s = validateSettings(settings);
  const t = targets || {};
  if (t.mixer) {
    if (typeof t.mixer.setMaster === 'function') t.mixer.setMaster(s.master);
    if (typeof t.mixer.setMusic === 'function') t.mixer.setMusic(s.music);
    if (typeof t.mixer.setSfx === 'function') t.mixer.setSfx(s.sfx);
    if (s.muted && typeof t.mixer.mute === 'function') t.mixer.mute();
    if (!s.muted && typeof t.mixer.unmute === 'function') t.mixer.unmute();
  }
  if (t.fx) {
    t.fx.shakeEnabled = !!s.screenShake;
    t.fx.particlesEnabled = !!s.particles;
  }
  if (t.renderer) {
    const q = QUALITY_LEVELS[s.quality];
    t.renderer.scale = q.scale;
    t.renderer.shadows = q.shadows;
    t.renderer.particleScale = q.particles;
  }
  return s;
}

export function loadSettings() {
  try {
    if (typeof localStorage === 'undefined') return cloneSettings(null);
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return cloneSettings(null);
    return validateSettings(JSON.parse(raw));
  } catch (e) {
    return cloneSettings(null);
  }
}

export function saveSettings(settings) {
  const s = validateSettings(settings);
  try {
    if (typeof localStorage === 'undefined') return false;
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(s));
    return true;
  } catch (e) {
    return false;
  }
}

export function resetSettings() {
  const s = cloneSettings(null);
  saveSettings(s);
  return s;
}
