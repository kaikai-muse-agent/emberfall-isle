// Emberfall Isle — Walls camp upgrade. Stronger palisade around camp.
export const WALLS = {
  id: 'walls',
  name: 'Walls',
  level: 0,
  maxLevel: 3,
  cost: { wood: 10 },
  effect: 'Stronger palisade: +60 wall hit points and +1 wall row per level',
  desc: 'Thicker logs, deeper stakes. The night will have to work for it.',
  apply(state) {
    const s = state || {};
    s.camp = s.camp || {};
    const lvl = WALLS.level;
    s.camp.wallHp = 120 + lvl * 60;
    s.camp.wallRows = 1 + lvl;
    s.camp.wallRegen = lvl * 2;
    return s.camp;
  },
};

export function costFor(level) {
  const base = WALLS.cost;
  const mult = 1 + level;
  const out = {};
  for (const k of Object.keys(base)) out[k] = base[k] * mult;
  return out;
}

export const LEVELS = [
  { level: 1, name: 'Staked Logs', effect: 'Wall HP 180, 2 rows, regen 2/night', desc: 'Sharpened logs set deep in the earth.' },
  { level: 2, name: 'Double Row', effect: 'Wall HP 240, 3 rows, regen 4/night', desc: 'A second row behind the first. Nothing slips through.' },
  { level: 3, name: 'Iron-Bound', effect: 'Wall HP 300, 4 rows, regen 6/night', desc: 'Iron bands and braced gates. The camp is a small fort.' },
];

// Hit points of a single wall segment at this level.
export function segmentHp(level) {
  return 120 + level * 60;
}

// Damage a wall segment takes from one creature hit.
export function damageTaken(level, attackerDamage) {
  const soak = level * 2;
  return Math.max(1, attackerDamage - soak);
}

// How many wall rows the camp has.
export function rowCount(level) {
  return 1 + level;
}

// Overnight repair: hit points restored to each damaged segment by dawn.
export function overnightRepair(level) {
  return level * 2;
}

// Time in seconds a creature needs to chew through one segment.
export function breachTime(level, dps) {
  return segmentHp(level) / Math.max(1, dps);
}

// Whether a given creature kind can climb over walls at this level.
export function climbableBy(level, kind) {
  if (kind === 'boss') return true;
  if (kind === 'nocturnal') return level < 2;
  return false;
}

// Wood refunded when a wall segment is torn down.
export function salvageWood(level) {
  return 2 + level;
}

export function journalLine(level) {
  return [
    'No walls yet. The dark walks right in.',
    'First stakes in the ground. It feels safer already.',
    'Double row finished. The camp has a spine now.',
    'Iron-bound and braced. Let the night try.',
  ][level] || 'The walls stand.';
}
