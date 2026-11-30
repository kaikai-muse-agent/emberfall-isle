// Emberfall Isle — three concentric rings.
// The island is read from the centre out: the spawn clearing is
// safe, the middle ring teaches, the outer ring punishes.
// Rings gate loot, creatures and difficulty, never the view.

export const RING_DEFS = [
  { ring: 0, name: 'Heartland', rMin: 0, rMax: 18,
    desc: 'Safe ground around the landing. Basic resources, no predators by day.' },
  { ring: 1, name: 'Wilds', rMin: 18, rMax: 34,
    desc: 'The middle wilds. Better ore and herbs; stalkers hunt after dusk.' },
  { ring: 2, name: 'Ember Reaches', rMin: 34, rMax: 68,
    desc: 'Far burnt ground. Rich veins and crystal, patrolled by the worst of the night.' },
];

export const RING_LOOT = {
  0: [
    { id: 'wood', weight: 5 }, { id: 'stone', weight: 4 },
    { id: 'fiber', weight: 4 }, { id: 'berryBush', weight: 3 },
    { id: 'herb', weight: 2 },
  ],
  1: [
    { id: 'flint', weight: 4 }, { id: 'clay', weight: 4 },
    { id: 'copperOre', weight: 3 }, { id: 'mushroom', weight: 3 },
    { id: 'bone', weight: 2 }, { id: 'hide', weight: 2 },
  ],
  2: [
    { id: 'ironOre', weight: 4 }, { id: 'coal', weight: 4 },
    { id: 'crystal', weight: 3 }, { id: 'bone', weight: 2 },
    { id: 'herb', weight: 1 },
  ],
};

const CENTRE = 48;

// Distance in tiles from the island centre.
export function distFromCentre(x, y) {
  const dx = x - CENTRE, dy = y - CENTRE;
  return Math.sqrt(dx * dx + dy * dy);
}

// 0 inner, 1 middle, 2 outer.
export function ringAt(x, y) {
  const r = distFromCentre(x, y);
  return r < 18 ? 0 : r <= 34 ? 1 : 2;
}

export function ringDef(ring) {
  return RING_DEFS[ring] || RING_DEFS[0];
}

export function ringName(ring) {
  return ringDef(ring).name;
}

// Night danger multiplier the core layer applies to spawns.
export function ringDanger(ring) {
  return [0.5, 1.0, 1.8][ring] ?? 1.0;
}

// Weighted loot roll for a ring. rng is the caller's seeded function.
export function rollRingLoot(rng, ring) {
  const table = RING_LOOT[ring] || RING_LOOT[0];
  const total = table.reduce((s, e) => s + e.weight, 0);
  let roll = rng() * total;
  for (const entry of table) {
    roll -= entry.weight;
    if (roll <= 0) return entry.id;
  }
  return table[table.length - 1].id;
}

// Is a tile inside the spawn clearing (no hostile spawns, ever)?
export function isSpawnClearing(x, y) {
  return distFromCentre(x, y) < 10;
}

// How far, as a fraction of the island radius, a tile sits out.
export function outwardness(x, y) {
  return Math.min(1, distFromCentre(x, y) / 68);
}

