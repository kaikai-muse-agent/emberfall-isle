// Emberfall Isle — Traps camp upgrade. Deadlier traps around camp.
export const TRAPS = {
  id: 'traps',
  name: 'Traps',
  level: 0,
  maxLevel: 3,
  cost: { wood: 6, stone: 4 },
  effect: 'Deadlier traps around camp per level',
  desc: 'The night will regret visiting. Stakes, snares, and surprises.',
  apply(state) {
    const s = state || {};
    s.camp = s.camp || {};
    const lvl = TRAPS.level;
    s.camp.trapDamage = 10 + lvl * 10;
    s.camp.trapCount = 2 + lvl * 2;
    s.camp.trapRearm = lvl >= 2;
    return s.camp;
  },
};

export function costFor(level) {
  const base = TRAPS.cost;
  const mult = 1 + level;
  const out = {};
  for (const k of Object.keys(base)) out[k] = base[k] * mult;
  return out;
}

export const LEVELS = [
  { level: 1, name: 'Spike Pits', effect: 'Damage 20, 4 traps', desc: 'Hidden stakes in shallow pits.' },
  { level: 2, name: 'Snare Lines', effect: 'Damage 30, 6 traps, auto-rearm', desc: 'Snares that reset themselves by dawn.' },
  { level: 3, name: 'Ember Mines', effect: 'Damage 40, 8 traps, auto-rearm', desc: 'Ember charges that burst underfoot.' },
];

// Damage dealt by one trap trigger.
export function trapDamage(level) {
  return 10 + level * 10;
}

// Traps that can be armed around camp.
export function trapSlots(level) {
  return 2 + level * 2;
}

// Trap types available at this level.
export function trapTypes(level) {
  const list = ['spike-pit'];
  if (level >= 1) list.push('snare');
  if (level >= 2) list.push('deadfall');
  if (level >= 3) list.push('ember-mine');
  return list;
}

// Whether a spent trap rearms itself by dawn.
export function autoRearm(level) {
  return level >= 2;
}

// Chance a trap catches a small grazer for food (percent per night).
export function snareChance(level) {
  return 10 + level * 10;
}

// Seconds a snared creature is held before it breaks free.
export function holdSeconds(level) {
  return 3 + level * 2;
}

// Radius in tiles a trap protects around camp.
export function guardRadius(level) {
  return 4 + level * 2;
}

export function journalLine(level) {
  return [
    'No traps. We hear every footstep ourselves.',
    'Spike pits dug. Something yelped in the dark last night.',
    'Snares reset themselves now. The camp defends itself.',
    'Ember mines buried. The night walks carefully around us.',
  ][level] || 'The traps are set.';
}
