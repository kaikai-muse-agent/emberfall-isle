// Spike Trap — Emberfall Isle building. Top-down draw; size in tiles.
export const SpikeTrap = {
  id: 'spikeTrap',
  name: 'Spike Trap',
  hp: 60,
  cost: { wood: 3, stone: 1 },
  size: [1, 1],
  blocksMove: false,
  lightRadius: 0,
  warmthRadius: 0,
  desc: 'Sharpened stakes hidden in a shallow pit. Raiders and predators that step on it regret the shortcut.',
  draw(ctx, x, y, t, level) {
    // pit shadow
    ctx.fillStyle = '#2a2019';
    ctx.beginPath(); ctx.ellipse(x, y, 19, 15, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#4a3a32'; ctx.lineWidth = 1; ctx.stroke();
    // dirt rim
    ctx.fillStyle = '#5d4632';
    ctx.beginPath(); ctx.ellipse(x, y, 21, 17, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2a2019';
    ctx.beginPath(); ctx.ellipse(x, y, 17, 13, 0, 0, Math.PI * 2); ctx.fill();
    // spikes: sharpened stakes pointing up (drawn as triangles fanning out)
    const spikes = [[-10, -6, -0.5], [0, -9, 0], [10, -5, 0.5], [-12, 4, -0.9], [0, 0, 0.2], [12, 5, 0.9], [-5, 8, -0.3], [6, 9, 0.4]];
    for (const [sx, sy, ang] of spikes) {
      ctx.save();
      ctx.translate(x + sx, y + sy);
      ctx.rotate(ang);
      ctx.fillStyle = '#d8c9a3';
      ctx.beginPath(); ctx.moveTo(-3, 4); ctx.lineTo(0, -8); ctx.lineTo(3, 4); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#8a6f4d'; ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = '#8a5a2b';
      ctx.beginPath(); ctx.moveTo(-1.5, 0); ctx.lineTo(0, -8); ctx.lineTo(1.5, 0); ctx.closePath(); ctx.fill();
      ctx.restore();
    }
    // camouflage leaves on top
    ctx.fillStyle = '#4c8a38';
    ctx.beginPath(); ctx.ellipse(x - 8, y + 10, 5, 2, 0.4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(x + 9, y - 10, 5, 2, -0.4, 0, Math.PI * 2); ctx.fill();
  },
};

// Placement helpers: footprint and repair costs for the core loop.
export function footprintTiles() {
  return SpikeTrap.size[0] * SpikeTrap.size[1];
}
export function repairCost() {
  const cost = {};
  for (const key of Object.keys(SpikeTrap.cost)) cost[key] = Math.max(1, Math.ceil(SpikeTrap.cost[key] / 2));
  return cost;
}
export function maxHpAtLevel(level) {
  const lv = level || 1;
  return Math.round(SpikeTrap.hp * (1 + (lv - 1) * 0.25));
}
export function blocksMovement() { return SpikeTrap.blocksMove; }
export function glowRadius() { return Math.max(SpikeTrap.lightRadius, SpikeTrap.warmthRadius); }
export function costText() {
  const parts = [];
  for (const key of Object.keys(SpikeTrap.cost)) parts.push(SpikeTrap.cost[key] + ' ' + key);
  return parts.join(' + ');
}
export function describe() {
  return SpikeTrap.name + ' — ' + SpikeTrap.desc + ' (HP ' + SpikeTrap.hp + ', cost ' + costText() + ')';
}
export function sizeText() {
  return SpikeTrap.size[0] + 'x' + SpikeTrap.size[1] + ' tiles';
}
export function placementNotes() {
  const notes = [];
  if (SpikeTrap.blocksMove) notes.push('Blocks movement: leave a gap for Ash to pass.');
  else notes.push('Ash can walk over this tile.');
  if (SpikeTrap.lightRadius > 0) notes.push('Casts light at night (radius ' + SpikeTrap.lightRadius + ').');
  if (SpikeTrap.warmthRadius > 0) notes.push('Warms nearby tiles (radius ' + SpikeTrap.warmthRadius + ').');
  if (SpikeTrap.size[0] * SpikeTrap.size[1] > 1) notes.push('Needs a clear ' + sizeText() + ' patch of ground.');
  return notes;
}
export function levelBonus(level) {
  const lv = level || 1;
  return { hp: maxHpAtLevel(lv), light: SpikeTrap.lightRadius + (lv - 1) * 10 };
}
export function isLitAtNight() { return SpikeTrap.lightRadius > 0; }
export function isWarm() { return SpikeTrap.warmthRadius > 0; }
export function trapDamage() { return 25; }

