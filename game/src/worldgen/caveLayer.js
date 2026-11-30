// Emberfall Isle — cave layer.
// A second world under the island: a deterministic hash-noise field
// decides where tunnels run, and ore veins sit inside the tunnels.
// Pure functions of (x, y, seed); no state, no randomness source.

// Integer hash -> [0,1). Same input, same output, every run.
function hash2(x, y, seed) {
  let h = (x * 374761393 + y * 668265263 + seed * 974634211) | 0;
  h = (h ^ (h >> 13)) | 0;
  h = Math.imul(h, 1274126177);
  h = (h ^ (h >> 16)) >>> 0;
  return h / 4294967295;
}

// Smooth interpolation between 0 and 1.
function smooth(t) { return t * t * (3 - 2 * t); }

// Value noise: bilinear blend of hashed lattice corners.
function valueNoise(x, y, seed) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const a = hash2(xi, yi, seed);
  const b = hash2(xi + 1, yi, seed);
  const c = hash2(xi, yi + 1, seed);
  const d = hash2(xi + 1, yi + 1, seed);
  const u = smooth(xf), v = smooth(yf);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

// Two-octave noise in [0,1], tuned so tunnels read as ribbons.
function caveNoise(x, y, seed) {
  const n1 = valueNoise(x * 0.08, y * 0.08, seed);
  const n2 = valueNoise(x * 0.22 + 31.7, y * 0.22 + 11.3, seed + 7);
  return n1 * 0.7 + n2 * 0.3;
}

// Is this tile open cave? Tunnels sit where noise hugs the 0.5 line.
export function caveAt(x, y, seed) {
  const n = caveNoise(x, y, seed);
  return Math.abs(n - 0.5) < 0.055;
}

// How "deep" a cave tile is: 0 at the wall, 1 at the tunnel heart.
// Deeper tunnels hold richer ore.
export function caveDepth(x, y, seed) {
  const n = caveNoise(x, y, seed);
  const d = Math.abs(n - 0.5);
  return d >= 0.055 ? 0 : 1 - d / 0.055;
}

export const CAVE_ORES = [
  { id: 'copperOre', chance: 0.34, minDepth: 0.15, vein: [2, 4],
    desc: 'Soft orange seams near the cave mouth.' },
  { id: 'ironOre', chance: 0.26, minDepth: 0.35, vein: [2, 3],
    desc: 'Dull grey bands deeper in, worth the dark.' },
  { id: 'coal', chance: 0.24, minDepth: 0.10, vein: [3, 5],
    desc: 'Black seams that burn hot in the furnace.' },
  { id: 'crystal', chance: 0.10, minDepth: 0.60, vein: [1, 2],
    desc: 'Pale glints at the tunnel heart; rare and bright.' },
  { id: 'flint', chance: 0.06, minDepth: 0.00, vein: [1, 3],
    desc: 'Sharp grey nodules scattered along the walls.' },
];

// Which ore (if any) veins at this cave tile. Rolls on the hash so a
// vein is stable across visits.
export function oreAt(x, y, seed) {
  if (!caveAt(x, y, seed)) return null;
  const depth = caveDepth(x, y, seed);
  const roll = hash2(x + 500, y + 500, seed);
  let acc = 0;
  for (const ore of CAVE_ORES) {
    if (depth < ore.minDepth) continue;
    acc += ore.chance;
    if (roll < acc) return ore.id;
  }
  return null;
}

// Vein size in nodes for an ore at this tile.
export function veinSize(x, y, seed, oreId) {
  const ore = CAVE_ORES.find((o) => o.id === oreId);
  if (!ore) return 0;
  const r = hash2(x + 900, y + 900, seed);
  return ore.vein[0] + Math.floor(r * (ore.vein[1] - ore.vein[0] + 1));
}

// Count cave tiles in a region, for worldgen sanity checks.
export function caveCount(x0, y0, x1, y1, seed) {
  let n = 0;
  for (let y = y0; y < y1; y++) {
    for (let x = x0; x < x1; x++) if (caveAt(x, y, seed)) n++;
  }
  return n;
}

