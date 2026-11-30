// Save Slots — three local save slots plus an autosave slot.
// Keys are prefixed `emberfall_save_` so they never collide with
// other games in the same browser. Saves are plain JSON with a
// version stamp, a timestamp and a short human summary for the
// load screen. Nothing here touches the network.
export const SAVE_PREFIX = 'emberfall_save_';
export const SAVE_VERSION = 1;
export const SLOT_COUNT = 3;
export const AUTOSAVE_SLOT = 'auto';

function keyFor(slot) {
  return SAVE_PREFIX + String(slot);
}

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
    const probe = SAVE_PREFIX + '__probe__';
    localStorage.setItem(probe, '1');
    localStorage.removeItem(probe);
    return true;
  } catch (e) {
    return false;
  }
}

function summarise(state) {
  if (!state || typeof state !== 'object') return { day: 1, score: 0 };
  return {
    day: state.day || 1,
    score: state.score || 0,
    nights: state.nightsSurvived || 0,
    endless: !!state.endlessMode,
  };
}

export const SaveSlots = {
  save(slot, state) {
    if (!storageAvailable()) return false;
    if (slot == null || state == null || typeof state !== 'object') return false;
    const record = {
      version: SAVE_VERSION,
      savedAt: Date.now(),
      summary: summarise(state),
      state,
    };
    try {
      localStorage.setItem(keyFor(slot), JSON.stringify(record));
      return true;
    } catch (e) {
      return false;
    }
  },

  load(slot) {
    if (!storageAvailable()) return null;
    let raw = null;
    try {
      raw = localStorage.getItem(keyFor(slot));
    } catch (e) {
      return null;
    }
    if (!raw) return null;
    const record = safeParse(raw);
    if (!record || typeof record !== 'object') return null;
    if (record.version !== SAVE_VERSION) return null;
    return record.state || null;
  },

  list() {
    if (!storageAvailable()) return [];
    const out = [];
    const slots = ['1', '2', '3', AUTOSAVE_SLOT];
    for (const slot of slots) {
      let raw = null;
      try {
        raw = localStorage.getItem(keyFor(slot));
      } catch (e) {
        raw = null;
      }
      if (!raw) continue;
      const record = safeParse(raw);
      if (!record) continue;
      out.push({
        slot,
        savedAt: record.savedAt || 0,
        summary: record.summary || summarise(record.state),
        hasSave: true,
      });
    }
    out.sort((a, b) => b.savedAt - a.savedAt);
    return out;
  },

  has(slot) {
    if (!storageAvailable()) return false;
    try {
      return localStorage.getItem(keyFor(slot)) !== null;
    } catch (e) {
      return false;
    }
  },

  remove(slot) {
    if (!storageAvailable()) return false;
    try {
      localStorage.removeItem(keyFor(slot));
      return true;
    } catch (e) {
      return false;
    }
  },

  autosave(state) {
    return this.save(AUTOSAVE_SLOT, state);
  },

  latest() {
    const all = this.list();
    if (all.length === 0) return null;
    return this.load(all[0].slot);
  },
};

export function saveGame(slot, state) {
  return SaveSlots.save(slot, state);
}

export function loadGame(slot) {
  return SaveSlots.load(slot);
}
