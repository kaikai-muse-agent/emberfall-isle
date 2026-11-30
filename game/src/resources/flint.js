// Emberfall Isle — Flint. Sharp grey nodules for edges and sparks.
// Shape: rock. Tier 1, found where the old riverbeds run dry.

function poly(ctx, pts, fill) {
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = '#1e1e24';
  ctx.lineWidth = 1;
  ctx.stroke();
}

export const FLINT = {
  id: 'flint',
  name: 'Flint Nodule',
  plural: 'Flint',
  color: '#5f5f66',
  shape: 'rock',
  tier: 1,
  biomes: ['meadow', 'snow', 'scorched'],
  yield: { min: 1, max: 3 },
  respawnDays: 3,
  xp: 6,
  desc: 'A knuckle of dark glass-stone. Strike it right and it throws sparks.',
  draw(ctx, x, y, t) {
    const glint = 0.5 + 0.5 * Math.sin(t * 3 + x);
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.beginPath();
    ctx.ellipse(x, y + 12, 13, 3.5, 0, 0, Math.PI * 2);
    ctx.fill();
    // main nodule, conchoidal facets
    poly(ctx, [
      [x - 12, y + 10], [x - 11, y - 2], [x - 4, y - 11],
      [x + 6, y - 9], [x + 12, y + 1], [x + 9, y + 10],
    ], '#5f5f66');
    // pale struck face
    poly(ctx, [
      [x - 11, y - 2], [x - 4, y - 11], [x + 3, y - 5], [x - 2, y + 3],
    ], '#9a9aa2');
    // dark underside
    poly(ctx, [
      [x + 3, y - 5], [x + 6, y - 9], [x + 12, y + 1], [x + 9, y + 10],
      [x - 1, y + 10],
    ], '#3a3a40');
    // sharp edge highlight
    ctx.strokeStyle = '#d8d8de';
    ctx.beginPath();
    ctx.moveTo(x - 4, y - 11);
    ctx.lineTo(x + 6, y - 9);
    ctx.stroke();
    // companion pebble
    poly(ctx, [[x - 17, y + 11], [x - 13, y + 6], [x - 8, y + 11]], '#4a4a50');
    // spark glint
    ctx.fillStyle = `rgba(255,220,120,${0.3 + 0.6 * glint})`;
    ctx.beginPath();
    ctx.arc(x + 2, y - 4, 1.8, 0, Math.PI * 2);
    ctx.fill();
  },
};

export function gatherFlint(rng) {
  return FLINT.yield.min + Math.floor(rng() * (FLINT.yield.max - FLINT.yield.min + 1));
}

// Flint + wood + fiber = the stone axe that unlocks night two.
export function axeRecipe() {
  return { wood: 2, flint: 2, fiber: 3 };
}

