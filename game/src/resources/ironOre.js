// Emberfall Isle — Iron Ore. Cold grey bands deep in the caves.
// Shape: ore. Tier 3, the metal that holds a wall against the night.

function poly(ctx, pts, fill) {
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = '#22222a';
  ctx.lineWidth = 1;
  ctx.stroke();
}

function band(ctx, x, y, w, h, t, phase) {
  const sheen = 0.5 + 0.5 * Math.sin(t * 1.8 + phase);
  ctx.fillStyle = '#b8c0cc';
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = `rgba(255,255,255,${0.25 + 0.35 * sheen})`;
  ctx.fillRect(x, y, w, 1.5);
  ctx.fillStyle = '#7d8590';
  ctx.fillRect(x, y + h - 2, w, 2);
  ctx.strokeStyle = '#22222a';
  ctx.strokeRect(x, y, w, h);
}

export const IRON_ORE = {
  id: 'ironOre',
  name: 'Iron Seam',
  plural: 'Iron Ore',
  color: '#b8c0cc',
  shape: 'ore',
  tier: 3,
  biomes: ['snow', 'scorched'],
  yield: { min: 1, max: 2 },
  respawnDays: 5,
  xp: 14,
  desc: 'A cold silver band in the deep rock. Heavy, honest, worth the climb.',
  draw(ctx, x, y, t) {
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    ctx.beginPath();
    ctx.ellipse(x, y + 13, 14, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    // host rock, darker and sharper than copper's
    poly(ctx, [
      [x - 14, y + 11], [x - 11, y - 7], [x - 3, y - 15],
      [x + 9, y - 13], [x + 14, y - 2], [x + 10, y + 11],
    ], '#6f6f76');
    poly(ctx, [
      [x - 11, y - 7], [x - 3, y - 15], [x + 3, y - 8], [x - 2, y + 1],
    ], '#9a9aa2');
    poly(ctx, [
      [x + 3, y - 8], [x + 9, y - 13], [x + 14, y - 2], [x + 10, y + 11],
      [x - 1, y + 11],
    ], '#4a4a50');
    // silver iron bands cutting across the face
    band(ctx, x - 9, y - 6, 18, 3, t, 0);
    band(ctx, x - 7, y + 1, 15, 3, t, 1.7);
    band(ctx, x - 4, y + 7, 10, 2.5, t, 3.1);
    // sparkle flecks
    ctx.fillStyle = '#e8ecf2';
    ctx.beginPath();
    ctx.arc(x - 6, y - 4, 1.2, 0, Math.PI * 2);
    ctx.arc(x + 6, y + 3, 1.2, 0, Math.PI * 2);
    ctx.fill();
  },
};

export function gatherIronOre(rng) {
  return IRON_ORE.yield.min + Math.floor(rng() * (IRON_ORE.yield.max - IRON_ORE.yield.min + 1));
}

// Iron needs a hot furnace: 1 ore + 1 coal per ingot.
export function smeltCost() {
  return { ironOre: 1, coal: 1 };
}

