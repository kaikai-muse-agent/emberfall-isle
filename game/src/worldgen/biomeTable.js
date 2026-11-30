// Emberfall Isle — biome selection table.
// Five biomes chosen from three normalized noise fields:
// elev (0..1), moist (0..1), temp (0..1). Weights steer how much of
// the island each biome claims; thresholds decide the winner.

export const BIOME_TABLE = [
  {
    id: 'meadow', name: 'Ember Meadow', weight: 0.30,
    elev: [0.25, 0.62], moist: [0.30, 0.75], temp: [0.45, 0.80],
    ground: '#6fae4e', groundDark: '#4c8a38', accent: '#d8c9a3',
    tempMod: 0, desc: 'Open grass where Ash first lands; gentle, forgiving, full of berries.',
  },
  {
    id: 'forest', name: 'Ashwood Forest', weight: 0.28,
    elev: [0.30, 0.70], moist: [0.55, 1.00], temp: [0.35, 0.75],
    ground: '#2f6b2a', groundDark: '#234f20', accent: '#8a5a2b',
    tempMod: -1, desc: 'Dense pine and oak; wood and fiber are plentiful, sightlines short.',
  },
  {
    id: 'snow', name: 'Pale Summit', weight: 0.14,
    elev: [0.68, 1.00], moist: [0.20, 0.90], temp: [0.00, 0.42],
    ground: '#e8f0f2', groundDark: '#b9cdd6', accent: '#5ac8fa',
    tempMod: -6, desc: 'High cold ground. Warmth drains fast; crystal and iron hide here.',
  },
  {
    id: 'marsh', name: 'Mire Marsh', weight: 0.14,
    elev: [0.00, 0.30], moist: [0.70, 1.00], temp: [0.40, 0.85],
    ground: '#5d7a4a', groundDark: '#42582f', accent: '#7bc96f',
    tempMod: -2, desc: 'Low wet ground. Clay, mushrooms and herbs; the fog never lifts.',
  },
  {
    id: 'scorched', name: 'Scorched Flats', weight: 0.14,
    elev: [0.15, 0.60], moist: [0.00, 0.35], temp: [0.70, 1.00],
    ground: '#4a3a32', groundDark: '#332720', accent: '#ff7a1a',
    tempMod: +4, desc: 'Burnt ground near the ember vents. Coal, crystal and danger.',
  },
];

// Score one biome against a sample: 1.0 when the sample sits inside
// every band, fading to 0 at the band edges plus a small margin.
export function biomeScore(b, elev, moist, temp) {
  const band = (v, lo, hi) => {
    const m = 0.12;
    if (v < lo - m || v > hi + m) return 0;
    if (v >= lo && v <= hi) return 1;
    return v < lo ? (v - (lo - m)) / m : ((hi + m) - v) / m;
  };
  const s = band(elev, b.elev[0], b.elev[1])
    * band(moist, b.moist[0], b.moist[1])
    * band(temp, b.temp[0], b.temp[1]);
  return s * b.weight;
}

// Pick the biome for a tile. Falls back to meadow when no band fits,
// which keeps the island walkable instead of leaving holes.
export function biomeAt(elev, moist, temp) {
  let best = BIOME_TABLE[0];
  let bestScore = -1;
  for (const b of BIOME_TABLE) {
    const s = biomeScore(b, elev, moist, temp);
    if (s > bestScore) { bestScore = s; best = b; }
  }
  return bestScore <= 0 ? 'meadow' : best.id;
}

// Return every biome with its score, best first. Useful for blending
// ground textures at borders instead of hard cuts.
export function biomeScores(elev, moist, temp) {
  return BIOME_TABLE
    .map((b) => ({ id: b.id, score: biomeScore(b, elev, moist, temp) }))
    .sort((a, b) => b.score - a.score);
}

// Look a biome up by id; returns the meadow row for unknown ids.
export function biomeById(id) {
  return BIOME_TABLE.find((b) => b.id === id) || BIOME_TABLE[0];
}

// Temperature modifier (degrees) a tile applies to Ash.
export function tempAt(elev, moist, temp) {
  return biomeById(biomeAt(elev, moist, temp)).tempMod;
}

// How much of the island each biome should claim, as a sanity check
// the weights sum to one.
export function weightSum() {
  return BIOME_TABLE.reduce((s, b) => s + b.weight, 0);
}

