// EMBERFALL ISLE — seeded RNG (mulberry32) + string hashing. No Math.random in worldgen.
export function hashSeed(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function rng() {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function makeRng(seedStr) { return mulberry32(hashSeed(seedStr)); }

export function pick(rng, arr) { return arr[Math.floor(rng() * arr.length)]; }

export function range(rng, min, max) { return min + rng() * (max - min); }

export function rangeInt(rng, min, max) { return min + Math.floor(rng() * (max - min + 1)); }

export function chance(rng, p) { return rng() < p; }

export function shuffle(rng, arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}
