// Storage Chest — Emberfall Isle building. Top-down draw; size in tiles.
export const Chest = {
  id: 'chest',
  name: 'Storage Chest',
  hp: 90,
  cost: { wood: 5, fiber: 1 },
  size: [1, 1],
  blocksMove: true,
  lightRadius: 0,
  warmthRadius: 0,
  desc: 'A banded wooden chest that holds Ash\'s spare food, tools and loot safe from the rain.',
  draw(ctx, x, y, t, level) {
    // lid (top half, domed from above)
    ctx.fillStyle = '#8a5a2b';
    ctx.beginPath(); ctx.roundRect(x - 18, y - 14, 36, 28, 6); ctx.fill();
    ctx.strokeStyle = '#5d3a1a'; ctx.lineWidth = 1; ctx.stroke();
    // plank seams
    ctx.strokeStyle = '#5d3a1a';
    ctx.beginPath(); ctx.moveTo(x - 18, y - 4); ctx.lineTo(x + 18, y - 4); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x - 18, y + 6); ctx.lineTo(x + 18, y + 6); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x - 6, y - 14); ctx.lineTo(x - 6, y + 14); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 6, y - 14); ctx.lineTo(x + 6, y + 14); ctx.stroke();
    // iron bands
    ctx.fillStyle = '#3a3a3a';
    ctx.fillRect(x - 14, y - 14, 4, 28); ctx.fillRect(x + 10, y - 14, 4, 28);
    ctx.fillStyle = '#b8c0cc';
    ctx.fillRect(x - 14, y - 14, 4, 3); ctx.fillRect(x + 10, y - 14, 4, 3);
    // lock plate + keyhole
    ctx.fillStyle = '#b8c0cc';
    ctx.beginPath(); ctx.roundRect(x - 5, y - 2, 10, 10, 2); ctx.fill();
    ctx.strokeStyle = '#55555c'; ctx.stroke();
    ctx.fillStyle = '#101a33';
    ctx.beginPath(); ctx.arc(x, y + 1, 2, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(x - 1, y + 2, 2, 4);
    // corner studs
    ctx.fillStyle = '#d8dee6';
    for (const [sx, sy] of [[-16, -12], [16, -12], [-16, 12], [16, 12]]) {
      ctx.beginPath(); ctx.arc(x + sx, y + sy, 1.6, 0, Math.PI * 2); ctx.fill();
    }
  },
};

// Placement helpers: footprint and repair costs for the core loop.
export function footprintTiles() {
  return Chest.size[0] * Chest.size[1];
}
export function repairCost() {
  const cost = {};
  for (const key of Object.keys(Chest.cost)) cost[key] = Math.max(1, Math.ceil(Chest.cost[key] / 2));
  return cost;
}
export function maxHpAtLevel(level) {
  const lv = level || 1;
  return Math.round(Chest.hp * (1 + (lv - 1) * 0.25));
}
export function blocksMovement() { return Chest.blocksMove; }
export function glowRadius() { return Math.max(Chest.lightRadius, Chest.warmthRadius); }
export function costText() {
  const parts = [];
  for (const key of Object.keys(Chest.cost)) parts.push(Chest.cost[key] + ' ' + key);
  return parts.join(' + ');
}
export function describe() {
  return Chest.name + ' — ' + Chest.desc + ' (HP ' + Chest.hp + ', cost ' + costText() + ')';
}
export function sizeText() {
  return Chest.size[0] + 'x' + Chest.size[1] + ' tiles';
}
export function placementNotes() {
  const notes = [];
  if (Chest.blocksMove) notes.push('Blocks movement: leave a gap for Ash to pass.');
  else notes.push('Ash can walk over this tile.');
  if (Chest.lightRadius > 0) notes.push('Casts light at night (radius ' + Chest.lightRadius + ').');
  if (Chest.warmthRadius > 0) notes.push('Warms nearby tiles (radius ' + Chest.warmthRadius + ').');
  if (Chest.size[0] * Chest.size[1] > 1) notes.push('Needs a clear ' + sizeText() + ' patch of ground.');
  return notes;
}
export function levelBonus(level) {
  const lv = level || 1;
  return { hp: maxHpAtLevel(lv), light: Chest.lightRadius + (lv - 1) * 10 };
}
export function isLitAtNight() { return Chest.lightRadius > 0; }
export function isWarm() { return Chest.warmthRadius > 0; }
export function storageSlots() { return 24; }

