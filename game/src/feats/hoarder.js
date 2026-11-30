// Hoarder — keep a full storehouse against the long night.
// Emberfall rewards the prepared: a chest for every season,
// a shelf for every seed, and never an empty pocket at dusk.
export const HOARDER = {
  id: 'hoarder',
  name: 'Hoarder',
  icon: 'chest',
  desc: 'Store 100 items in chests and storage across your camp.',
  check(state) {
    if (!state || typeof state !== 'object') return false;
    const stored = state.itemsStored || 0;
    const inChests = state.chestItems || 0;
    if (stored >= 100) return true;
    if (inChests >= 100) return true;
    const inv = state.inventory || {};
    const total = Object.values(inv).reduce((a, n) => a + (n || 0), 0);
    if (total >= 100 && (state.chestsBuilt || 0) >= 1) return true;
    return false;
  },
  progress(state) {
    if (!state) return 0;
    if (this.check(state)) return 1;
    const n = Math.max(state.itemsStored || 0, state.chestItems || 0);
    return Math.min(1, n / 100);
  },
  reward: { xp: 150, title: 'Storekeeper' },
  secret: false,
  tier: 2,
};

export function itemsStored(state) {
  if (!state || typeof state !== 'object') return 0;
  return Math.max(state.itemsStored || 0, state.chestItems || 0);
}

export function hoarderDone(state) {
  return HOARDER.check(state);
}

export function onStore(state, count) {
  if (!state || typeof state !== 'object') return state;
  const next = { ...state };
  next.itemsStored = (next.itemsStored || 0) + (count || 1);
  next.chestItems = next.itemsStored;
  return next;
}

export function onTake(state, count) {
  if (!state || typeof state !== 'object') return state;
  const next = { ...state };
  next.itemsStored = Math.max(0, (next.itemsStored || 0) - (count || 1));
  next.chestItems = next.itemsStored;
  return next;
}

export function hoarderSummary(state) {
  const done = HOARDER.check(state);
  const n = itemsStored(state);
  return {
    id: HOARDER.id,
    name: HOARDER.name,
    done,
    stored: n,
    remaining: Math.max(0, 100 - n),
    chests: state.chestsBuilt || 0,
  };
}

