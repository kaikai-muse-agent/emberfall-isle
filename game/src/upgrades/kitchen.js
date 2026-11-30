// Emberfall Isle — Kitchen camp upgrade. Better meals, more hunger restored.
export const KITCHEN = {
  id: 'kitchen',
  name: 'Kitchen',
  level: 0,
  maxLevel: 3,
  cost: { wood: 6, clay: 4 },
  effect: 'Cooked meals restore more hunger and grant longer buffs per level',
  desc: 'A real hearth for real meals. Good food is half the battle.',
  apply(state) {
    const s = state || {};
    s.camp = s.camp || {};
    const lvl = KITCHEN.level;
    s.camp.kitchenTier = lvl;
    s.camp.mealBonus = lvl * 10;
    s.camp.buffDuration = 1 + lvl * 0.25;
    s.camp.cookSlots = 1 + lvl;
    return s.camp;
  },
};

export function costFor(level) {
  const base = KITCHEN.cost;
  const mult = 1 + level;
  const out = {};
  for (const k of Object.keys(base)) out[k] = base[k] * mult;
  return out;
}

export const LEVELS = [
  { level: 1, name: 'Hearth Pot', effect: 'Meals +10 hunger, buffs x1.25, 2 pots', desc: 'A proper pot over a steady flame.' },
  { level: 2, name: 'Smoke Rack', effect: 'Meals +20 hunger, buffs x1.5, 3 pots', desc: 'Smoked meat keeps for days.' },
  { level: 3, name: 'Island Kitchen', effect: 'Meals +30 hunger, buffs x1.75, 4 pots', desc: 'A full kitchen. Every meal is a feast.' },
];

// Hunger restored by a cooked meal of base value v.
export function mealHunger(level, base) {
  return base + level * 10;
}

// Buff duration multiplier for meals cooked here.
export function buffMult(level) {
  return 1 + level * 0.25;
}

// Cooking pots that can simmer at once.
export function potCount(level) {
  return 1 + level;
}

// Dishes the kitchen unlocks at this level.
export function unlockedDishes(level) {
  const list = ['roast-meat', 'berry-stew'];
  if (level >= 1) list.push('herb-soup', 'fish-skewer');
  if (level >= 2) list.push('smoked-jerky', 'pumpkin-mash');
  if (level >= 3) list.push('ember-feast', 'golem-broth');
  return list;
}

// Spoilage: smoked food lasts this many extra days.
export function smokeBonusDays(level) {
  return level >= 2 ? 3 : 0;
}

// Health restored by a hearty meal at this level.
export function mealHealth(level) {
  return level * 5;
}

// Stamina restored by a hearty meal at this level.
export function mealStamina(level) {
  return 10 + level * 10;
}

export function journalLine(level) {
  return [
    'Cooking over an open flame. It works, barely.',
    'Hearth pot hung. The stew actually tastes like stew.',
    'Smoke rack built. Meat keeps, and the camp smells wonderful.',
    'Island kitchen. Tonight we eat like people, not castaways.',
  ][level] || 'The kitchen smells of dinner.';
}
