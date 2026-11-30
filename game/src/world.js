// EMBERFALL ISLE — world generation: seeded noise fields -> biomes, poisson scatter,
// landmarks, three-ring resource gradient, one cave layer. Deterministic per seed.
import { makeFields } from './noise.js';
import { makeRng, rangeInt } from './rng.js';
import { WORLD_W, WORLD_H, TILE } from './state.js';

export const BIOME_IDS = ['meadow', 'forest', 'snow', 'marsh', 'scorched'];

export function biomeAtField(elev, moist, temp) {
  if (elev > 0.78) return 'scorched';
  if (temp < 0.32 && moist > 0.4) return 'snow';
  if (moist > 0.68 && elev < 0.5) return 'marsh';
  if (moist > 0.52) return 'forest';
  return 'meadow';
}

export function generateWorld(seedStr) {
  const rng = makeRng(seedStr + ':world');
  const fields = makeFields(seedStr);
  const cx = WORLD_W / 2, cy = WORLD_H / 2;
  const biome = [];
  const nodes = [];
  const landmarks = [];
  const cave = [];

  for (let y = 0; y < WORLD_H; y++) {
    biome[y] = [];
    cave[y] = [];
    for (let x = 0; x < WORLD_W; x++) {
      const e = fields.elevation(x, y), m = fields.moisture(x, y), t = fields.temperature(x, y);
      biome[y][x] = biomeAtField(e, m, t);
      // Cave layer: low elevation pockets under the surface.
      cave[y][x] = e < 0.3 && fields.detail(x, y) > 0.55;
    }
  }

  // Landmarks: 6 prototypes, hand-placed templates at wide spacing.
  const landmarkKinds = ['ruinedShrine', 'standingStones', 'shipwreck', 'hotSpring', 'watchtowerRuin', 'emberVent'];
  const placed = [];
  for (const kind of landmarkKinds) {
    for (let tries = 0; tries < 40; tries++) {
      const gx = rangeInt(rng, 8, WORLD_W - 9), gy = rangeInt(rng, 8, WORLD_H - 9);
      if (Math.hypot(gx - cx, gy - cy) < 14) continue;
      if (placed.some((p) => Math.hypot(p.gx - gx, p.gy - gy) < 16)) continue;
      placed.push({ kind, gx, gy });
      landmarks.push({ kind, gx, gy });
      break;
    }
  }

  // Resource nodes: poisson-ish scatter via jittered grid, density by ring + biome.
  const ringOf = (gx, gy) => {
    const d = Math.hypot(gx - cx, gy - cy);
    return d < 18 ? 0 : d < 34 ? 1 : 2;
  };
  const table = [
    // ring 0: basics
    [['wood', 0.30], ['stone', 0.22], ['fiber', 0.18], ['berryBush', 0.14], ['flint', 0.08], ['herb', 0.08]],
    // ring 1: mid
    [['wood', 0.22], ['stone', 0.18], ['clay', 0.14], ['copperOre', 0.12], ['mushroom', 0.12], ['herb', 0.10], ['coal', 0.06], ['bone', 0.06]],
    // ring 2: advanced / dangerous
    [['ironOre', 0.18], ['crystal', 0.12], ['coal', 0.16], ['copperOre', 0.12], ['bone', 0.10], ['hide', 0.10], ['wood', 0.12], ['stone', 0.10]],
  ];
  for (let gy = 2; gy < WORLD_H - 2; gy += 2) {
    for (let gx = 2; gx < WORLD_W - 2; gx += 2) {
      if (Math.hypot(gx - cx, gy - cy) < 4) continue; // spawn clearing
      if (rng() > 0.42) continue;
      const ring = ringOf(gx, gy);
      const row = table[ring];
      let r = rng(), pick = row[0][0];
      for (const [id, w] of row) { if (r < w) { pick = id; break; } r -= w; }
      const jx = gx + rangeInt(rng, -1, 1), jy = gy + rangeInt(rng, -1, 1);
      nodes.push({ resId: pick, gx: jx, gy: jy, amount: rangeInt(rng, 2, 4) });
    }
  }

  // Creatures: initial population by biome.
  const creatures = [];
  const spawnCreature = (id, gx, gy) => creatures.push({ id, gx, gy, x: gx * TILE + 24, y: gy * TILE + 24, state: 'patrol', hp: 1, t: rng() * 10 });
  const grazerSpots = [[30, 30], [60, 28], [34, 62], [66, 64]];
  for (const [gx, gy] of grazerSpots) { spawnCreature('rabbit', gx, gy); spawnCreature('deer', gx + 2, gy + 1); }
  spawnCreature('boar', 55, 40); spawnCreature('boar', 40, 55);
  spawnCreature('wolf', 70, 30); spawnCreature('wolf', 30, 70);
  spawnCreature('bear', 78, 72);
  spawnCreature('slime', 20, 60); spawnCreature('slime', 75, 50);
  spawnCreature('emberWisp', 80, 20);

  return { biome, nodes, landmarks, cave, creatures, seed: seedStr, ringOf, detail: (x, y) => fields.detail(x, y) };
}

export function tileBiome(world, gx, gy) {
  if (gx < 0 || gy < 0 || gx >= WORLD_W || gy >= WORLD_H) return 'meadow';
  return world.biome[gy][gx];
}
