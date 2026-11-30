// Emberfall Isle — Well camp upgrade. Fresh water every morning.
export const WELL = {
  id: 'well',
  name: 'Well',
  level: 0,
  maxLevel: 3,
  cost: { stone: 10, wood: 6 },
  effect: 'Fresh water every morning, more per level',
  desc: 'Cold, clean, and always there. Water for crops, cooking, and wounds.',
  apply(state) {
    const s = state || {};
    s.camp = s.camp || {};
    const lvl = WELL.level;
    s.camp.wellTier = lvl;
    s.camp.waterPerDay = 2 + lvl * 2;
    s.camp.waterStored = 0;
    return s.camp;
  },
};

export function costFor(level) {
  const base = WELL.cost;
  const mult = 1 + level;
  const out = {};
  for (const k of Object.keys(base)) out[k] = base[k] * mult;
  return out;
}

export const LEVELS = [
  { level: 1, name: 'Dug Well', effect: '4 water per day', desc: 'A hole in the ground that fills with clean water.' },
  { level: 2, name: 'Stone Well', effect: '6 water per day', desc: 'Stone-lined walls and a proper bucket.' },
  { level: 3, name: 'Deep Well', effect: '8 water per day', desc: 'Deep enough to never run dry, even in drought.' },
];

// Water drawn each morning at this level.
export function waterPerDay(level) {
  return 2 + level * 2;
}

// Water a crop plot needs per day.
export function waterPerPlot() {
  return 1;
}

// Whether the well water is safe to drink raw.
export function safeToDrink(level) {
  return level >= 1;
}

// Water needed to cook one meal.
export function waterPerMeal() {
  return 1;
}

// Water needed to wash a wound clean.
export function waterPerWound() {
  return 1;
}

// Chance the well runs dry during a dry spell (percent, lower with depth).
export function dryChance(level) {
  return Math.max(0, 20 - level * 7);
}

// Extra water stored for a rainy day.
export function storageCap(level) {
  return 4 + level * 4;
}

export function journalLine(level) {
  return [
    'Water comes from the stream, a long walk each morning.',
    'Dug well. Water is a few steps away now.',
    'Stone well with a bucket. The rope never tangles anymore.',
    'Deep well. The water is cold and endless.',
  ][level] || 'The well is full.';
}
