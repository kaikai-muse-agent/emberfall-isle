// Emberfall Isle — Crystal. Pale shards humming with stored light.
// Shape: crystal. Tier 4, the rarest mineral on the island.

function shard(ctx, x, y, w, h, tilt, fill, edge) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(tilt);
  ctx.beginPath();
  ctx.moveTo(0, -h);
  ctx.lineTo(w / 2, -h * 0.25);
  ctx.lineTo(w / 2, 0);
  ctx.lineTo(-w / 2, 0);
  ctx.lineTo(-w / 2, -h * 0.25);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = edge;
  ctx.lineWidth = 1;
  ctx.stroke();
  // bright facet
  ctx.beginPath();
  ctx.moveTo(0, -h);
  ctx.lineTo(w / 2, -h * 0.25);
  ctx.lineTo(0, 0);
  ctx.closePath();
  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  ctx.fill();
  ctx.restore();
}

export const CRYSTAL = {
  id: 'crystal',
  name: 'Ember Crystal',
  plural: 'Ember Crystals',
  color: '#9fd8e8',
  shape: 'crystal',
  tier: 4,
  biomes: ['snow', 'scorched'],
  yield: { min: 1, max: 2 },
  respawnDays: 7,
  xp: 25,
  desc: 'A shard of frozen daylight. It powers the alchemy bench and the best gear.',
  draw(ctx, x, y, t) {
    const pulse = 0.5 + 0.5 * Math.sin(t * 2.2);
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.beginPath();
    ctx.ellipse(x, y + 14, 14, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    // glow halo
    ctx.fillStyle = `rgba(159,216,232,${0.10 + 0.14 * pulse})`;
    ctx.beginPath();
    ctx.arc(x, y - 4, 20, 0, Math.PI * 2);
    ctx.fill();
    // base rock
    ctx.fillStyle = '#5f5f66';
    ctx.beginPath();
    ctx.ellipse(x, y + 11, 13, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#2b2b30';
    ctx.stroke();
    // shard cluster: tall centre, leaning flanks
    shard(ctx, x, y + 12, 9, 30, 0.08, '#9fd8e8', '#3a6a7a');
    shard(ctx, x - 9, y + 12, 7, 19, -0.35, '#7bc8dc', '#2f5a68');
    shard(ctx, x + 9, y + 12, 7, 21, 0.32, '#b8e4f0', '#3a6a7a');
    shard(ctx, x - 3, y + 12, 5, 13, -0.12, '#cfeef8', '#3a6a7a');
    // sparkle motes
    ctx.fillStyle = `rgba(255,255,255,${0.4 + 0.5 * pulse})`;
    ctx.beginPath();
    ctx.arc(x + 2, y - 22, 1.5, 0, Math.PI * 2);
    ctx.arc(x - 11, y - 12, 1.2, 0, Math.PI * 2);
    ctx.arc(x + 12, y - 14, 1.2, 0, Math.PI * 2);
    ctx.fill();
  },
};

export function gatherCrystal(rng) {
  return CRYSTAL.yield.min + Math.floor(rng() * (CRYSTAL.yield.max - CRYSTAL.yield.min + 1));
}

// Crystals only break with an iron pickaxe or better.
export function requiredTool() {
  return 'ironPickaxe';
}
