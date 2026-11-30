// Emberfall Isle — Farm camp upgrade. More plots, faster harvests.
export const FARM = {
  id: 'farm',
  name: 'Farm',
  level: 0,
  maxLevel: 3,
  cost: { wood: 4, fiber: 6 },
  effect: 'More farm plots and faster harvests per level',
  desc: 'Rich soil feeds the camp. Plant in the morning, eat by nightfall.',
  apply(state) {
    const s = state || {};
    s.camp = s.camp || {};
    const lvl = FARM.level;
    s.camp.farmPlots = 2 + lvl * 2;
    s.camp.growSpeed = 1 + lvl * 0.3;
    s.camp.cropYield = 1 + lvl * 0.5;
    return s.camp;
  },
};

export function costFor(level) {
  const base = FARM.cost;
  const mult = 1 + level;
  const out = {};
  for (const k of Object.keys(base)) out[k] = base[k] * mult;
  return out;
}

export const LEVELS = [
  { level: 1, name: 'Tilled Beds', effect: '4 plots, grow x1.3, yield x1.5', desc: 'Two beds of turned earth, ready for seed.' },
  { level: 2, name: 'Watered Rows', effect: '6 plots, grow x1.6, yield x2', desc: 'Furrows carry water to every root.' },
  { level: 3, name: 'Ember Compost', effect: '8 plots, grow x1.9, yield x2.5', desc: 'Ash-rich compost makes the island soil sing.' },
];

// Plots available at this level.
export function plotCount(level) {
  return 2 + level * 2;
}

// Days for a crop to mature (base 2 days, faster with level).
export function growDays(level) {
  return Math.max(0.5, 2 / (1 + level * 0.3));
}

// Food units harvested from one mature plot.
export function yieldPerPlot(level) {
  return 1 + level * 0.5;
}

// Crops that can be planted at this farm level.
export function plantable(level) {
  const crops = ['root-veg', 'berry-bush'];
  if (level >= 1) crops.push('grain');
  if (level >= 2) crops.push('pumpkin');
  if (level >= 3) crops.push('ember-melon');
  return crops;
}

// Water a plot needs per day.
export function waterPerDay(level) {
  return Math.max(1, 2 - Math.floor(level / 2));
}

// Chance a crop spoils overnight (percent, lower with level).
export function spoilChance(level) {
  return Math.max(0, 15 - level * 5);
}

// Bonus hunger from farm meals at this level.
export function mealBonus(level) {
  return level * 5;
}

export function journalLine(level) {
  return [
    'No farm yet. We eat what the island offers.',
    'First seeds in the ground. Something to look forward to.',
    'Rows are watered and green. The camp will eat well.',
    'Ember compost works wonders. The harvest is plenty.',
  ][level] || 'The farm grows.';
}
