// Emberfall Isle — Stone. Grey boulders cracked by frost.
// Shape: rock. Tier 1, the first thing Ash learns to break.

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

export const STONE = {
  id: 'stone',
  name: 'Grey Boulder',
  plural: 'Stone',
  color: '#8d8d94',
  shape: 'rock',
  tier: 1,
  biomes: ['meadow', 'forest', 'snow', 'scorched'],
  yield: { min: 2, max: 3 },
  respawnDays: 3,
  xp: 5,
  desc: 'A frost-cracked boulder. It gives up its stone one chip at a time.',
  draw(ctx, x, y, t) {
    const glint = 0.5 + 0.5 * Math.sin(t * 2 + y);
    // ground shadow
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.beginPath();
    ctx.ellipse(x, y + 14, 15, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    // main body: faceted boulder, light from upper left
    poly(ctx, [
      [x - 15, y + 12], [x - 13, y - 4], [x - 5, y - 14],
      [x + 7, y - 13], [x + 14, y - 2], [x + 12, y + 12],
    ], '#8d8d94');
    // lit face
    poly(ctx, [
      [x - 13, y - 4], [x - 5, y - 14], [x + 2, y - 8], [x - 4, y + 4],
    ], '#b8b8bf');
    // dark face
    poly(ctx, [
      [x + 2, y - 8], [x + 7, y - 13], [x + 14, y - 2], [x + 12, y + 12],
      [x - 2, y + 12],
    ], '#5f5f66');
    // crack line
    ctx.strokeStyle = '#3a3a40';
    ctx.beginPath();
    ctx.moveTo(x - 2, y - 10);
    ctx.lineTo(x + 1, y - 2);
    ctx.lineTo(x - 3, y + 6);
    ctx.stroke();
    // small chips at the base
    poly(ctx, [[x - 18, y + 13], [x - 14, y + 8], [x - 10, y + 13]], '#6f6f76');
    poly(ctx, [[x + 11, y + 13], [x + 15, y + 8], [x + 19, y + 13]], '#6f6f76');
    // mica glint
    ctx.fillStyle = `rgba(255,255,255,${0.35 + 0.45 * glint})`;
    ctx.beginPath();
    ctx.arc(x - 7, y - 6, 1.6, 0, Math.PI * 2);
    ctx.fill();
  },
};

export function gatherStone(rng) {
  return STONE.yield.min + Math.floor(rng() * (STONE.yield.max - STONE.yield.min + 1));
}

// Pickaxe doubles the take; bare hands chip slowly.
export function hitsNeeded(tool) {
  return tool === 'pickaxe' ? 3 : tool === 'stoneAxe' ? 5 : 8;
}

