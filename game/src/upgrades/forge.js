// Emberfall Isle — Forge camp upgrade. Unlocks iron tools and better weapons.
export const FORGE = {
  id: 'forge',
  name: 'Forge',
  level: 0,
  maxLevel: 3,
  cost: { stone: 8, iron: 4 },
  effect: 'Unlocks iron tools, better weapons, and faster smithing per level',
  desc: 'Hot iron, honest work. The forge turns ore into an edge.',
  apply(state) {
    const s = state || {};
    s.camp = s.camp || {};
    const lvl = FORGE.level;
    s.camp.forgeTier = lvl;
    s.camp.smithSpeed = 1 + lvl * 0.3;
    s.camp.ironUnlocked = lvl >= 1;
    s.camp.steelUnlocked = lvl >= 3;
    return s.camp;
  },
};

export function costFor(level) {
  const base = FORGE.cost;
  const mult = 1 + level;
  const out = {};
  for (const k of Object.keys(base)) out[k] = base[k] * mult;
  return out;
}

export const LEVELS = [
  { level: 1, name: 'Stone Forge', effect: 'Iron tools unlocked, smith x1.3', desc: 'A stone hearth hot enough to bend iron.' },
  { level: 2, name: 'Bellows', effect: 'Iron weapons unlocked, smith x1.6', desc: 'Bellows push the fire white-hot.' },
  { level: 3, name: 'Ember Forge', effect: 'Steel unlocked, smith x1.9', desc: 'Ember-fed steel. The finest edge on the isle.' },
];

// Recipes the forge unlocks at this level.
export function unlockedRecipes(level) {
  const list = [];
  if (level >= 1) list.push('iron-axe', 'iron-nails', 'iron-pick');
  if (level >= 2) list.push('iron-sword', 'iron-shield', 'iron-spear');
  if (level >= 3) list.push('steel-blade', 'steel-plate', 'ember-lantern');
  return list;
}

// Smithing time multiplier (lower is faster).
export function smithTimeMult(level) {
  return 1 / (1 + level * 0.3);
}

// Damage bonus of weapons forged at this tier.
export function weaponBonus(level) {
  return level * 4;
}

// Iron ingots produced per ore at this level.
export function ingotsPerOre(level) {
  return level >= 2 ? 2 : 1;
}

// Coal consumed per smithing job.
export function coalPerJob(level) {
  return Math.max(1, 3 - level);
}

// Whether the forge can repair broken tools.
export function canRepair(level) {
  return level >= 1;
}

// Durability restored by a repair job.
export function repairAmount(level) {
  return 25 + level * 25;
}

export function journalLine(level) {
  return [
    'No forge. Stone and wood will have to do.',
    'Stone forge lit. Iron bends to my hammer now.',
    'Bellows roaring. The blades are getting serious.',
    'Ember forge. Steel sings under the hammer.',
  ][level] || 'The forge burns.';
}
