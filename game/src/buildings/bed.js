// Straw Bed — Emberfall Isle building. Top-down draw; size in tiles.
export const Bed = {
  id: 'bed',
  name: 'Straw Bed',
  hp: 70,
  cost: { wood: 3, fiber: 4, hide: 1 },
  size: [1, 2],
  blocksMove: false,
  lightRadius: 0,
  warmthRadius: 0,
  desc: 'A wooden frame stuffed with dry straw and a hide blanket. Sleeping here heals Ash and saves the day.',
  draw(ctx, x, y, t, level) {
    // frame
    ctx.fillStyle = '#6b4423';
    ctx.fillRect(x - 16, y - 22, 32, 44);
    ctx.strokeStyle = '#3a2410'; ctx.lineWidth = 1; ctx.strokeRect(x - 16, y - 22, 32, 44);
    // straw mattress
    ctx.fillStyle = '#d8c9a3';
    ctx.fillRect(x - 13, y - 19, 26, 38);
    ctx.strokeStyle = '#8a6f4d'; ctx.strokeRect(x - 13, y - 19, 26, 38);
    // straw strands
    ctx.strokeStyle = '#b8a86a'; ctx.lineWidth = 1;
    for (let i = 0; i < 6; i++) {
      const sy = y - 16 + i * 6;
      ctx.beginPath(); ctx.moveTo(x - 12, sy); ctx.lineTo(x + 12, sy + 2); ctx.stroke();
    }
    // pillow
    ctx.fillStyle = '#f5ecd8';
    ctx.beginPath(); ctx.roundRect(x - 11, y - 18, 22, 8, 3); ctx.fill();
    ctx.strokeStyle = '#8a6f4d'; ctx.stroke();
    // hide blanket over lower half
    ctx.fillStyle = '#2e6f8e';
    ctx.beginPath(); ctx.roundRect(x - 13, y + 2, 26, 17, 3); ctx.fill();
    ctx.strokeStyle = '#1e4d63'; ctx.stroke();
    ctx.fillStyle = '#3a8ab0';
    ctx.beginPath(); ctx.ellipse(x, y + 8, 8, 4, 0, 0, Math.PI * 2); ctx.fill();
    // bedposts
    ctx.fillStyle = '#8a5a2b';
    for (const [px, py] of [[-16, -22], [16, -22], [-16, 22], [16, 22]]) {
      ctx.beginPath(); ctx.arc(x + px, y + py, 3, 0, Math.PI * 2); ctx.fill();
    }
  },
};

// Placement helpers: footprint and repair costs for the core loop.
export function footprintTiles() {
  return Bed.size[0] * Bed.size[1];
}
export function repairCost() {
  const cost = {};
  for (const key of Object.keys(Bed.cost)) cost[key] = Math.max(1, Math.ceil(Bed.cost[key] / 2));
  return cost;
}
export function maxHpAtLevel(level) {
  const lv = level || 1;
  return Math.round(Bed.hp * (1 + (lv - 1) * 0.25));
}
export function blocksMovement() { return Bed.blocksMove; }
export function glowRadius() { return Math.max(Bed.lightRadius, Bed.warmthRadius); }
export function costText() {
  const parts = [];
  for (const key of Object.keys(Bed.cost)) parts.push(Bed.cost[key] + ' ' + key);
  return parts.join(' + ');
}
export function describe() {
  return Bed.name + ' — ' + Bed.desc + ' (HP ' + Bed.hp + ', cost ' + costText() + ')';
}
export function sizeText() {
  return Bed.size[0] + 'x' + Bed.size[1] + ' tiles';
}
export function placementNotes() {
  const notes = [];
  if (Bed.blocksMove) notes.push('Blocks movement: leave a gap for Ash to pass.');
  else notes.push('Ash can walk over this tile.');
  if (Bed.lightRadius > 0) notes.push('Casts light at night (radius ' + Bed.lightRadius + ').');
  if (Bed.warmthRadius > 0) notes.push('Warms nearby tiles (radius ' + Bed.warmthRadius + ').');
  if (Bed.size[0] * Bed.size[1] > 1) notes.push('Needs a clear ' + sizeText() + ' patch of ground.');
  return notes;
}
export function levelBonus(level) {
  const lv = level || 1;
  return { hp: maxHpAtLevel(lv), light: Bed.lightRadius + (lv - 1) * 10 };
}
export function isLitAtNight() { return Bed.lightRadius > 0; }
export function isWarm() { return Bed.warmthRadius > 0; }
export function restoresHealth() { return true; }

