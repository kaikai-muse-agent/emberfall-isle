// Emberfall Isle — Firepit camp upgrade. Bigger fire: light, warmth, cooking.
export const FIREPIT = {
  id: 'firepit',
  name: 'Firepit',
  level: 0,
  maxLevel: 3,
  cost: { wood: 6, stone: 4 },
  effect: 'Bigger fire: +2 light, +2 warmth radius, faster cooking per level',
  desc: 'Deepen the pit, ring it with stone, and feed it well. The fire is the camp.',
  apply(state) {
    const s = state || {};
    s.camp = s.camp || {};
    const lvl = FIREPIT.level;
    s.camp.fireLight = 6 + lvl * 2;
    s.camp.fireWarmth = 4 + lvl * 2;
    s.camp.cookSpeed = 1 + lvl * 0.25;
    s.camp.fireFuelMax = 100 + lvl * 50;
    return s.camp;
  },
};

// Cost to buy the next level (level is 0-based: buying level 1 costs base).
export function costFor(level) {
  const base = FIREPIT.cost;
  const mult = 1 + level;
  const out = {};
  for (const k of Object.keys(base)) out[k] = base[k] * mult;
  return out;
}

// Per-level detail, shown by the tech tree screen.
export const LEVELS = [
  { level: 1, name: 'Stone Ring', effect: 'Fire light 8, warmth 6, cook speed x1.25', desc: 'A ring of stones holds the heat in.' },
  { level: 2, name: 'Deep Pit', effect: 'Fire light 10, warmth 8, cook speed x1.5', desc: 'A deep pit burns long through the night.' },
  { level: 3, name: 'Ember Heart', effect: 'Fire light 12, warmth 10, cook speed x1.75', desc: 'The fire burns with an ember heart that never dies.' },
];

// Fuel burn: higher levels burn slower per unit of light.
export function fuelPerMinute(level) {
  return Math.max(1, 6 - level);
}

// Warmth granted to a player standing at distance d from the fire.
export function warmthAt(level, distance) {
  const radius = 4 + level * 2;
  if (distance > radius) return 0;
  return Math.round(10 * (1 - distance / radius) + level * 2);
}

// Light radius at a given level.
export function lightRadius(level) {
  return 6 + level * 2;
}

// Cooking time multiplier (lower is faster).
export function cookTimeMult(level) {
  return 1 / (1 + level * 0.25);
}

// Whether the fire stays lit through a rainy night at this level.
export function survivesRain(level) {
  return level >= 2;
}

// Embers left at dawn: fuel remaining after one night of burning.
export function embersAtDawn(level, fuelStart) {
  const burn = fuelPerMinute(level) * 60 * 8;
  return Math.max(0, fuelStart - burn);
}

// Flavor lines for the journal when the firepit is upgraded.
export function journalLine(level) {
  return [
    'The fire is lit. It is small, but it is ours.',
    'Stone ring done. The flame stands taller now.',
    'Deep pit dug. The fire will outlast the night.',
    'Ember heart. The fire feels alive, and it watches with us.',
  ][level] || 'The fire burns on.';
}
