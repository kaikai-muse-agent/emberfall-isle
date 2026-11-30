// Emberfall Isle — Tannery camp upgrade. Turn hides into warm armor.
export const TANNERY = {
  id: 'tannery',
  name: 'Tannery',
  level: 0,
  maxLevel: 3,
  cost: { hide: 4, wood: 4 },
  effect: 'Turn hides into warm armor and better gear per level',
  desc: 'Cured leather, stitched strong. Warmth you can wear.',
  apply(state) {
    const s = state || {};
    s.camp = s.camp || {};
    const lvl = TANNERY.level;
    s.camp.tanneryTier = lvl;
    s.camp.armorUnlocked = lvl >= 1;
    s.camp.warmthGear = lvl * 5;
    return s.camp;
  },
};

export function costFor(level) {
  const base = TANNERY.cost;
  const mult = 1 + level;
  const out = {};
  for (const k of Object.keys(base)) out[k] = base[k] * mult;
  return out;
}

export const LEVELS = [
  { level: 1, name: 'Curing Rack', effect: 'Hide armor unlocked, +5 warmth gear', desc: 'Hides stretched and cured in the sun.' },
  { level: 2, name: 'Stitch Bench', effect: 'Leather armor unlocked, +10 warmth gear', desc: 'Needle and thread turn hide into armor.' },
  { level: 3, name: 'Master Tannery', effect: 'Ember-hide armor unlocked, +15 warmth gear', desc: 'Ember-hide: warm, tough, and quiet.' },
];

// Armor pieces craftable at this level.
export function unlockedGear(level) {
  const list = [];
  if (level >= 1) list.push('hide-cloak', 'hide-boots', 'hide-gloves');
  if (level >= 2) list.push('leather-vest', 'leather-helm', 'leather-belt');
  if (level >= 3) list.push('ember-hide-coat', 'ember-hide-hood');
  return list;
}

// Warmth granted by tannery gear at this level.
export function warmthBonus(level) {
  return level * 5;
}

// Damage blocked by armor from this tier.
export function armorBlock(level) {
  return level * 2;
}

// Hides needed per armor piece (fewer with skill).
export function hidesPerPiece(level) {
  return Math.max(1, 3 - Math.floor(level / 2));
}

// Tanning time in seconds for one hide.
export function tanTime(level) {
  return Math.max(4, 12 - level * 2);
}

// Whether the tannery can cure special hides (stalker, golem).
export function curesSpecial(level) {
  return level >= 3;
}

// Extra stamina from light, well-fitted leather gear.
export function staminaBonus(level) {
  return level * 4;
}

export function journalLine(level) {
  return [
    'Hides pile up raw. Without a tannery they are just skins.',
    'Curing rack up. The first cloak is warm and smells of smoke.',
    'Stitch bench busy. Leather armor fits like it was grown on me.',
    'Master tannery. Ember-hide gear — the isle itself, worn as armor.',
  ][level] || 'The tannery hums.';
}
