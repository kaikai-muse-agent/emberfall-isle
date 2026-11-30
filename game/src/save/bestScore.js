// Best Score — the best single run on this browser, kept in
// localStorage under the `emberfall_save_` prefix. A run record
// is { score, day, nights, endlessDays, feats, savedAt }. Only a
// strictly higher score replaces the stored best; ties keep the
// earlier run so the first legend stands.
export const BEST_KEY = 'emberfall_save_best';
export const BEST_VERSION = 1;

function safeParse(text) {
  try {
    return JSON.parse(text);
  } catch (e) {
    return null;
  }
}

function storageAvailable() {
  try {
    if (typeof localStorage === 'undefined') return false;
    localStorage.setItem(BEST_KEY + '__probe__', '1');
    localStorage.removeItem(BEST_KEY + '__probe__');
    return true;
  } catch (e) {
    return false;
  }
}

function scoreOf(run) {
  if (!run || typeof run !== 'object') return 0;
  if (typeof run.score === 'number') return run.score;
  // Fall back to a fair estimate from days and feats.
  const days = run.day || run.nights || 0;
  const feats = Array.isArray(run.feats) ? run.feats.length : 0;
  return days * 100 + feats * 50 + (run.endlessDays || 0) * 150;
}

export const Best = {
  record(run) {
    if (!run || typeof run !== 'object') return null;
    const current = this.read();
    const entry = {
      version: BEST_VERSION,
      score: scoreOf(run),
      day: run.day || 1,
      nights: run.nightsSurvived || run.nights || 0,
      endlessDays: run.endlessDays || 0,
      feats: Array.isArray(run.feats) ? [...run.feats] : [],
      savedAt: Date.now(),
    };
    if (current && current.score >= entry.score) return current;
    if (!storageAvailable()) return entry;
    try {
      localStorage.setItem(BEST_KEY, JSON.stringify(entry));
    } catch (e) {
      return entry;
    }
    return entry;
  },

  read() {
    if (!storageAvailable()) return null;
    let raw = null;
    try {
      raw = localStorage.getItem(BEST_KEY);
    } catch (e) {
      return null;
    }
    if (!raw) return null;
    const entry = safeParse(raw);
    if (!entry || typeof entry !== 'object') return null;
    if (entry.version !== BEST_VERSION) return null;
    return entry;
  },

  isBest(run) {
    const current = this.read();
    if (!current) return true;
    return scoreOf(run) > current.score;
  },

  clear() {
    if (!storageAvailable()) return false;
    try {
      localStorage.removeItem(BEST_KEY);
      return true;
    } catch (e) {
      return false;
    }
  },
};

export function recordBest(run) {
  return Best.record(run);
}

export function readBest() {
  return Best.read();
}
