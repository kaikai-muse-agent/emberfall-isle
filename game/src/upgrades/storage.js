// Emberfall Isle — Storage camp upgrade. More camp storage slots.
export const STORAGE = {
  id: 'storage',
  name: 'Storage',
  level: 0,
  maxLevel: 3,
  cost: { wood: 8 },
  effect: '+20 camp storage slots per level',
  desc: 'Room for every gathered thing. A tidy camp is a ready camp.',
  apply(state) {
    const s = state || {};
    s.camp = s.camp || {};
    const lvl = STORAGE.level;
    s.camp.storageSlots = 20 + lvl * 20;
    s.camp.storageCrates = 1 + lvl;
    return s.camp;
  },
};

export function costFor(level) {
  const base = STORAGE.cost;
  const mult = 1 + level;
  const out = {};
  for (const k of Object.keys(base)) out[k] = base[k] * mult;
  return out;
}

export const LEVELS = [
  { level: 1, name: 'First Crate', effect: '40 slots, 2 crates', desc: 'One sturdy crate by the fire.' },
  { level: 2, name: 'Store Shed', effect: '60 slots, 3 crates', desc: 'A small roofed shed keeps the rain off the stores.' },
  { level: 3, name: 'Full Larder', effect: '80 slots, 4 crates', desc: 'Crates, shelves, and a larder. Nothing goes to waste.' },
];

// Total camp storage slots at this level.
export function slotCount(level) {
  return 20 + level * 20;
}

// Crates standing in camp.
export function crateCount(level) {
  return 1 + level;
}

// Whether an item stack of size n fits in the remaining space.
export function fits(level, used, n) {
  return used + n <= slotCount(level);
}

// Spoilage protection: stored food lasts longer with better storage.
export function spoilMult(level) {
  return 1 - level * 0.15;
}

// Sorting: storage keeps one slot per item kind free at higher levels.
export function reservedSlots(level) {
  return level;
}

// Space freed by stacking same-kind items (percent).
export function stackBonus(level) {
  return level * 10;
}

// Weight a full camp store can carry without slowing Ash.
export function carryCap(level) {
  return 40 + level * 20;
}

export function journalLine(level) {
  return [
    'Everything we own fits in a pack. It will not stay that way.',
    'First crate built. The pack finally has somewhere to empty.',
    'Store shed up. The camp looks lived in now.',
    'Full larder. We could weather a storm in here.',
  ][level] || 'The stores are full.';
}
