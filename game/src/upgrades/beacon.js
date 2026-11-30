// Emberfall Isle — Beacon camp upgrade. Light it to call the rescue ship.
export const BEACON = {
  id: 'beacon',
  name: 'Beacon',
  level: 0,
  maxLevel: 3,
  cost: { iron: 6, ember: 4 },
  effect: 'Build and light the beacon to call the rescue ship',
  desc: 'The way off this isle. Stack it high, feed it embers, light it at dawn.',
  apply(state) {
    const s = state || {};
    s.camp = s.camp || {};
    const lvl = BEACON.level;
    s.camp.beaconTier = lvl;
    s.camp.beaconBuilt = lvl >= 1;
    s.camp.beaconLit = lvl >= 3;
    s.camp.beaconRange = lvl * 10;
    return s.camp;
  },
};

export function costFor(level) {
  const base = BEACON.cost;
  const mult = 1 + level;
  const out = {};
  for (const k of Object.keys(base)) out[k] = base[k] * mult;
  return out;
}

export const LEVELS = [
  { level: 1, name: 'Beacon Base', effect: 'Beacon built, range 10', desc: 'A stone base on the high point, waiting for its tower.' },
  { level: 2, name: 'Beacon Tower', effect: 'Beacon raised, range 20', desc: 'Timber and iron climb toward the sky.' },
  { level: 3, name: 'Beacon Lit', effect: 'Beacon lit! Rescue ship called', desc: 'The flame is lit. The ship will see it. Home is coming.' },
];

// Whether the beacon is standing at this level.
export function isBuilt(level) {
  return level >= 1;
}

// Whether the beacon flame is lit.
export function isLit(level) {
  return level >= 3;
}

// Distance in tiles the beacon light can be seen from.
export function sightRange(level) {
  return level * 10;
}

// Embers needed to light the beacon for one night.
export function embersToLight(level) {
  return Math.max(1, 6 - level);
}

// Nights until the rescue ship arrives once lit.
export function rescueInNights(level) {
  return level >= 3 ? 1 : -1;
}

// Light radius the beacon casts over camp at night.
export function nightLight(level) {
  return level >= 2 ? 12 : 0;
}

// Whether the beacon scares off nocturnal creatures.
export function wardsStalker(level) {
  return level >= 2;
}

export function journalLine(level) {
  return [
    'No beacon. No one knows we are here.',
    'Beacon base laid. A tower will rise on this hill.',
    'Tower raised. It only needs embers and a match.',
    'The beacon burns. Somewhere out at sea, a ship turns toward us.',
  ][level] || 'The beacon stands.';
}
