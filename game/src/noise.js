// EMBERFALL ISLE — value noise + fBm for terrain fields (elevation / moisture / temperature).
// Deterministic per seed; lattice hash keeps neighbouring cells coherent.
import { hashSeed } from './rng.js';

function lattice(seed, ix, iy) {
  let h = seed ^ Math.imul(ix, 374761393) ^ Math.imul(iy, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return (((h ^ (h >>> 16)) >>> 0) % 100000) / 100000;
}

function smooth(t) { return t * t * (3 - 2 * t); }

export function valueNoise(seed, x, y) {
  const ix = Math.floor(x), iy = Math.floor(y);
  const fx = x - ix, fy = y - iy;
  const a = lattice(seed, ix, iy), b = lattice(seed, ix + 1, iy);
  const c = lattice(seed, ix, iy + 1), d = lattice(seed, ix + 1, iy + 1);
  const sx = smooth(fx), sy = smooth(fy);
  return (a + (b - a) * sx) + ((c + (d - c) * sx) - (a + (b - a) * sx)) * sy;
}

export function fbm(seed, x, y, octaves) {
  let amp = 0.5, freq = 1, sum = 0, norm = 0;
  for (let o = 0; o < octaves; o++) {
    sum += amp * valueNoise(seed + o * 101, x * freq, y * freq);
    norm += amp; amp *= 0.5; freq *= 2.03;
  }
  return sum / norm;
}

export function makeFields(seedStr) {
  const base = hashSeed(seedStr);
  return {
    elevation(x, y) { return fbm(base + 11, x * 0.045, y * 0.045, 4); },
    moisture(x, y) { return fbm(base + 57, x * 0.06, y * 0.06, 3); },
    temperature(x, y) { return fbm(base + 93, x * 0.03, y * 0.03, 3); },
    detail(x, y) { return valueNoise(base + 131, x * 0.9, y * 0.9); },
  };
}
