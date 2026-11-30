// Emberfall Isle — Migration. Twice a week the herds move: deer and boar
// cross the island in a long line, and the predators follow the line.
// A migration is a feast for a hunter who is ready — and a stampede for
// one who stands in the way. The herd moves as a line, not a crowd: the
// core layer spaces spawns along the migration path, head to tail.
export const MIGRATION = {
  id: 'migration',
  name: 'Migration',
  minDay: 2,
  warnSec: 15,
  warnText: 'The ground hums. A herd is on the move across the island.',
  spawn(world, day) {
    const d = day || (world && world.day) || 2;
    const out = [];
    let seed = (d * 31 + 7) >>> 0;
    const next = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    // The herd itself: deer first, in a line that reads as migration.
    const deer = Math.min(3 + Math.floor(d / 2), 7);
    for (let i = 0; i < deer; i++) out.push('deer');
    // Boar travel with the herd, rooting in its wake.
    const boar = Math.min(1 + Math.floor(d / 3), 3);
    for (let i = 0; i < boar; i++) out.push('boar');
    // Rabbits scatter ahead of the herd, flushed out of the grass.
    const rabbits = 2 + Math.floor(next() * 3);
    for (let i = 0; i < rabbits; i++) out.push('rabbit');
    // Predators follow the herd: wolves shadow it from the treeline.
    const wolves = d >= 3 ? Math.min(1 + Math.floor((d - 2) / 2), 3) : 0;
    for (let i = 0; i < wolves; i++) out.push('wolf');
    // Late in the week a bear may follow the herd for the same reason.
    if (d >= 5 && next() < 0.4) out.push('bear');
    // The migration has a direction: north in the first half of the week,
    // south in the second, so the herds genuinely cross the island.
    const direction = d <= 4 ? 'north' : 'south';
    // The path crosses the whole island, east edge to west edge, so the
    // herd is visible from the camp no matter where it is built.
    const path = direction === 'north'
      ? [{ x: 10, y: 80 }, { x: 48, y: 48 }, { x: 86, y: 16 }]
      : [{ x: 86, y: 16 }, { x: 48, y: 48 }, { x: 10, y: 80 }];
    if (world) {
      world.migration = { day: d, direction, path, size: out.length };
      world.lastMigrationDay = d;
      if (world.events) {
        world.events.push({ type: 'migration', direction, t: 0 });
      }
    }
    // Herd spacing: the core layer places each animal along the path in
    // order, deer first and predators trailing, 32px apart, so the line
    // reads as a migration instead of a random crowd.
    const spacing = 32;
    if (world && world.migration) {
      world.migration.spacing = spacing;
      world.migration.leader = out[0];
      // Grazers that survive the crossing stay: a few settle near the camp.
      world.migration.settlers = Math.min(deer, 3);
    }
    return out;
  },
  desc: 'The herds cross the island and the hunters follow. Stand aside, or stand ready — a migration feeds a camp for days.',
};
