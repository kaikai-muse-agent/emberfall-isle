// Emberfall Isle — Berry Bush. Red emberberries on thorny canes.
// Shape: bush. Tier 1, the first food Ash ever picks.

export const BERRY_BUSH = {
  id: 'berryBush',
  name: 'Emberberry Bush',
  plural: 'Emberberries',
  color: '#e5484d',
  shape: 'bush',
  tier: 1,
  biomes: ['meadow', 'forest'],
  yield: { min: 2, max: 5 },
  respawnDays: 2,
  xp: 4,
  desc: 'Thorny canes hung with red berries. Sweet, tart, and safe to eat raw.',
  draw(ctx, x, y, t) {
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.beginPath();
    ctx.ellipse(x, y + 15, 15, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    // canes: dark stems arching out
    ctx.strokeStyle = '#4a3a22';
    ctx.lineWidth = 2;
    for (const [dx, top] of [[-10, -14], [-4, -20], [3, -18], [10, -13]]) {
      ctx.beginPath();
      ctx.moveTo(x + dx * 0.4, y + 14);
      ctx.quadraticCurveTo(x + dx, y - 2, x + dx + Math.sin(t + dx) * 1.5, y + top);
      ctx.stroke();
    }
    // leaf clusters: three tones of green
    const leaves = [
      { dx: -12, dy: -8, r: 7, c: '#4c8a38' }, { dx: -5, dy: -16, r: 8, c: '#6fae4e' },
      { dx: 4, dy: -14, r: 8, c: '#4c8a38' }, { dx: 11, dy: -7, r: 7, c: '#6fae4e' },
      { dx: 0, dy: -6, r: 9, c: '#2f6b2a' }, { dx: -8, dy: 0, r: 6, c: '#6fae4e' },
      { dx: 8, dy: 1, r: 6, c: '#4c8a38' },
    ];
    for (const L of leaves) {
      ctx.beginPath();
      ctx.arc(x + L.dx, y + L.dy, L.r, 0, Math.PI * 2);
      ctx.fillStyle = L.c;
      ctx.fill();
      ctx.strokeStyle = '#24401c';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    // berries: glossy red with a highlight dot
    const berries = [
      { dx: -9, dy: -4 }, { dx: -2, dy: -11 }, { dx: 6, dy: -9 },
      { dx: 10, dy: -1 }, { dx: -4, dy: 2 }, { dx: 2, dy: 4 },
    ];
    for (const b of berries) {
      const bob = Math.sin(t * 2 + b.dx) * 0.8;
      ctx.beginPath();
      ctx.arc(x + b.dx, y + b.dy + bob, 3, 0, Math.PI * 2);
      ctx.fillStyle = '#e5484d';
      ctx.fill();
      ctx.strokeStyle = '#7a1f22';
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x + b.dx - 1, y + b.dy + bob - 1, 1, 0, Math.PI * 2);
      ctx.fillStyle = '#ff8a8e';
      ctx.fill();
    }
  },
};

export function gatherBerryBush(rng) {
  return BERRY_BUSH.yield.min + Math.floor(rng() * (BERRY_BUSH.yield.max - BERRY_BUSH.yield.min + 1));
}

// Berries spoil fast: 2 days raw, 6 days once cooked into jam.
export function spoilDays(cooked) {
  return cooked ? 6 : 2;
}
