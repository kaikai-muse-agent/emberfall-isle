// Emberfall Isle — Copper Ore. Orange seams in the cave mouths.
// Shape: ore. Tier 2, the first true metal of the island.

function poly(ctx, pts, fill) {
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = '#2b2b30';
  ctx.lineWidth = 1;
  ctx.stroke();
}

function nugget(ctx, x, y, r, t, phase) {
  const glow = 0.5 + 0.5 * Math.sin(t * 2 + phase);
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = '#c47b4a';
  ctx.fill();
  ctx.strokeStyle = '#5e2f1a';
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x - r * 0.3, y - r * 0.3, r * 0.45, 0, Math.PI * 2);
  ctx.fillStyle = `rgba(255,190,130,${0.5 + 0.4 * glow})`;
  ctx.fill();
}

export const COPPER_ORE = {
  id: 'copperOre',
  name: 'Copper Vein',
  plural: 'Copper Ore',
  color: '#c47b4a',
  shape: 'ore',
  tier: 2,
  biomes: ['forest', 'scorched'],
  yield: { min: 1, max: 3 },
  respawnDays: 4,
  xp: 10,
  desc: 'Warm orange seams in grey rock. Smelt it and the island opens up.',
  draw(ctx, x, y, t) {
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.beginPath();
    ctx.ellipse(x, y + 13, 14, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    // host rock
    poly(ctx, [
      [x - 14, y + 11], [x - 12, y - 5], [x - 4, y - 13],
      [x + 8, y - 12], [x + 13, y - 1], [x + 11, y + 11],
    ], '#8d8d94');
    poly(ctx, [
      [x - 12, y - 5], [x - 4, y - 13], [x + 2, y - 7], [x - 3, y + 2],
    ], '#b8b8bf');
    poly(ctx, [
      [x + 2, y - 7], [x + 8, y - 12], [x + 13, y - 1], [x + 11, y + 11],
      [x - 1, y + 11],
    ], '#5f5f66');
    // copper nuggets set into the face
    nugget(ctx, x - 5, y - 4, 3.5, t, 0);
    nugget(ctx, x + 4, y + 1, 3, t, 1.3);
    nugget(ctx, x + 1, y - 9, 2.4, t, 2.6);
    nugget(ctx, x - 9, y + 5, 2.2, t, 3.9);
    // vein crack joining them
    ctx.strokeStyle = '#c47b4a';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x - 9, y + 5);
    ctx.lineTo(x - 5, y - 4);
    ctx.lineTo(x + 1, y - 9);
    ctx.lineTo(x + 4, y + 1);
    ctx.stroke();
  },
};

export function gatherCopperOre(rng) {
  return COPPER_ORE.yield.min + Math.floor(rng() * (COPPER_ORE.yield.max - COPPER_ORE.yield.min + 1));
}

// One ore smelts to one copper ingot in the furnace.
export function smeltYield(n) {
  return n;
}

