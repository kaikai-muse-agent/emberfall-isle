// Campfire — Emberfall Isle building. Top-down draw; size in tiles.
export const Campfire = {
  id: 'campfire',
  name: 'Campfire',
  hp: 100,
  cost: { wood: 4, stone: 3 },
  size: [1, 1],
  blocksMove: false,
  lightRadius: 120,
  warmthRadius: 90,
  desc: 'A ring of stones around a crackling fire. Light, warmth, cooking, and the one place the dark will not follow. lightRadius 120, warmthRadius 90.',
  draw(ctx, x, y, t, level) {
    const flick = Math.sin(t * 7) * 2 + Math.sin(t * 11) * 1.2;
    // glow
    const glow = ctx.createRadialGradient(x, y, 4, x, y, 34);
    glow.addColorStop(0, 'rgba(255,179,71,0.55)'); glow.addColorStop(1, 'rgba(255,179,71,0)');
    ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(x, y, 34, 0, Math.PI * 2); ctx.fill();
    // stone ring
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const sx = x + Math.cos(a) * 18, sy = y + Math.sin(a) * 18;
      ctx.fillStyle = '#8d8d94';
      ctx.beginPath(); ctx.arc(sx, sy, 5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#55555c'; ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = '#b8b8be';
      ctx.beginPath(); ctx.arc(sx - 1.5, sy - 1.5, 2, 0, Math.PI * 2); ctx.fill();
    }
    // crossed logs
    ctx.strokeStyle = '#6b4423'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(x - 11, y - 8); ctx.lineTo(x + 11, y + 8); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 11, y - 8); ctx.lineTo(x - 11, y + 8); ctx.stroke();
    ctx.strokeStyle = '#8a5a2b'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x - 11, y - 8); ctx.lineTo(x + 11, y + 8); ctx.stroke();
    // flame: layered teardrops
    ctx.fillStyle = '#ff5a1f';
    ctx.beginPath(); ctx.ellipse(x + flick * 0.4, y - 2, 8, 11 + flick, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ff9a2e';
    ctx.beginPath(); ctx.ellipse(x, y, 5.5, 8 + flick * 0.6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffd27a';
    ctx.beginPath(); ctx.ellipse(x, y + 2, 3, 5, 0, 0, Math.PI * 2); ctx.fill();
    // sparks
    ctx.fillStyle = '#ffb347';
    ctx.beginPath(); ctx.arc(x - 6, y - 16 - (t * 8 % 8), 1.3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + 5, y - 18 - (t * 6 % 10), 1.3, 0, Math.PI * 2); ctx.fill();
  },
};

// Placement helpers: footprint and repair costs for the core loop.
export function footprintTiles() {
  return Campfire.size[0] * Campfire.size[1];
}
export function repairCost() {
  const cost = {};
  for (const key of Object.keys(Campfire.cost)) cost[key] = Math.max(1, Math.ceil(Campfire.cost[key] / 2));
  return cost;
}
export function maxHpAtLevel(level) {
  const lv = level || 1;
  return Math.round(Campfire.hp * (1 + (lv - 1) * 0.25));
}
export function blocksMovement() { return Campfire.blocksMove; }
export function glowRadius() { return Math.max(Campfire.lightRadius, Campfire.warmthRadius); }
export function costText() {
  const parts = [];
  for (const key of Object.keys(Campfire.cost)) parts.push(Campfire.cost[key] + ' ' + key);
  return parts.join(' + ');
}
export function describe() {
  return Campfire.name + ' — ' + Campfire.desc + ' (HP ' + Campfire.hp + ', cost ' + costText() + ')';
}
export function sizeText() {
  return Campfire.size[0] + 'x' + Campfire.size[1] + ' tiles';
}
export function placementNotes() {
  const notes = [];
  if (Campfire.blocksMove) notes.push('Blocks movement: leave a gap for Ash to pass.');
  else notes.push('Ash can walk over this tile.');
  if (Campfire.lightRadius > 0) notes.push('Casts light at night (radius ' + Campfire.lightRadius + ').');
  if (Campfire.warmthRadius > 0) notes.push('Warms nearby tiles (radius ' + Campfire.warmthRadius + ').');
  if (Campfire.size[0] * Campfire.size[1] > 1) notes.push('Needs a clear ' + sizeText() + ' patch of ground.');
  return notes;
}
export function levelBonus(level) {
  const lv = level || 1;
  return { hp: maxHpAtLevel(lv), light: Campfire.lightRadius + (lv - 1) * 10 };
}
export function isLitAtNight() { return Campfire.lightRadius > 0; }
export function isWarm() { return Campfire.warmthRadius > 0; }
export function givesWarmth() { return true; }
export function givesLight() { return true; }

