// Emberfall Isle — landmark prototypes and placement.
// Six hand-authored landmark types. Each one is a point of interest
// with a footprint (size in tiles) and a loot table the core layer
// rolls when Ash opens it.

export const LANDMARKS = [
  {
    id: 'ruined-shrine', name: 'Ruined Shrine', size: [3, 3],
    biomes: ['meadow', 'forest'], ring: 1,
    loot: [{ id: 'herb', n: 2 }, { id: 'crystal', n: 1 }],
    desc: 'A cracked stone altar. Someone left offerings here long ago.',
  },
  {
    id: 'standing-stones', name: 'Standing Stones', size: [4, 2],
    biomes: ['meadow', 'snow'], ring: 1,
    loot: [{ id: 'stone', n: 3 }, { id: 'flint', n: 2 }],
    desc: 'Three grey monoliths that hum faintly after dusk.',
  },
  {
    id: 'shipwreck', name: 'Shipwreck', size: [5, 3],
    biomes: ['marsh', 'meadow'], ring: 2,
    loot: [{ id: 'wood', n: 4 }, { id: 'hide', n: 2 }, { id: 'ironOre', n: 1 }],
    desc: 'A beached hull, ribs open to the sky. Good planks, bad smell.',
  },
  {
    id: 'hot-spring', name: 'Hot Spring', size: [3, 3],
    biomes: ['snow', 'scorched'], ring: 2,
    loot: [{ id: 'herb', n: 3 }, { id: 'clay', n: 2 }],
    desc: 'Steaming water that warms Ash and soothes cold nights.',
  },
  {
    id: 'watchtower-ruin', name: 'Watchtower Ruin', size: [2, 2],
    biomes: ['forest', 'scorched'], ring: 1,
    loot: [{ id: 'ironOre', n: 2 }, { id: 'coal', n: 2 }],
    desc: 'A collapsed tower. From its top the whole isle is visible.',
  },
  {
    id: 'ember-vent', name: 'Ember Vent', size: [2, 2],
    biomes: ['scorched'], ring: 2,
    loot: [{ id: 'coal', n: 3 }, { id: 'crystal', n: 2 }],
    desc: 'A crack in the ground breathing orange heat. Do not fall in.',
  },
];

export function landmarkById(id) {
  return LANDMARKS.find((l) => l.id === id) || null;
}

// Distance from the island centre (48,48) in tiles.
function distToCentre(x, y) {
  const dx = x - 48, dy = y - 48;
  return Math.sqrt(dx * dx + dy * dy);
}

// Ring of a tile: 0 inner (r<18), 1 middle (18-34), 2 outer (>34).
function ringOf(x, y) {
  const r = distToCentre(x, y);
  return r < 18 ? 0 : r <= 34 ? 1 : 2;
}

// Place landmarks with rejection sampling: keep them apart, keep them
// out of the spawn clearing, and respect each type's home ring.
// Returns placed entries {id, name, x, y, ring, size, loot}.
export function placeLandmarks(rng, W, H) {
  const placed = [];
  const minGap = 12;
  const triesPerType = 60;
  for (const proto of LANDMARKS) {
    let best = null;
    for (let t = 0; t < triesPerType; t++) {
      const x = 4 + Math.floor(rng() * (W - 8));
      const y = 4 + Math.floor(rng() * (H - 8));
      if (distToCentre(x, y) < 10) continue; // spawn clearing
      if (ringOf(x, y) !== proto.ring) continue;
      let ok = true;
      for (const p of placed) {
        const dx = p.x - x, dy = p.y - y;
        if (dx * dx + dy * dy < minGap * minGap) { ok = false; break; }
      }
      if (!ok) continue;
      best = { id: proto.id, name: proto.name, x, y, ring: proto.ring,
        size: proto.size.slice(), loot: proto.loot.map((l) => ({ ...l })) };
      break;
    }
    if (best) placed.push(best);
  }
  return placed;
}

// Count how many landmarks of each ring were placed.
export function landmarkRingCounts(placed) {
  const counts = { 0: 0, 1: 0, 2: 0 };
  for (const p of placed) counts[p.ring] = (counts[p.ring] || 0) + 1;
  return counts;
}

