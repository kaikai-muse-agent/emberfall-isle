// Workbench — Emberfall Isle building. Top-down draw; size in tiles.
export const Workbench = {
  id: 'workbench',
  name: 'Workbench',
  hp: 110,
  cost: { wood: 6, stone: 2 },
  size: [2, 1],
  blocksMove: true,
  lightRadius: 0,
  warmthRadius: 0,
  desc: 'A heavy workbench with a vice and tool rack. Unlocks bows, armor and the finer crafts of the isle.',
  draw(ctx, x, y, t, level) {
    // bench top
    ctx.fillStyle = '#a06a32';
    ctx.fillRect(x - 22, y - 12, 44, 24);
    ctx.strokeStyle = '#5d3a1a'; ctx.lineWidth = 1; ctx.strokeRect(x - 22, y - 12, 44, 24);
    // plank seams on top
    ctx.strokeStyle = '#5d3a1a';
    ctx.beginPath(); ctx.moveTo(x - 22, y - 4); ctx.lineTo(x + 22, y - 4); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x - 22, y + 4); ctx.lineTo(x + 22, y + 4); ctx.stroke();
    // legs
    ctx.fillStyle = '#6b4423';
    ctx.fillRect(x - 20, y - 12, 5, 24); ctx.fillRect(x + 15, y - 12, 5, 24);
    // vice on the left end
    ctx.fillStyle = '#3a3a3a';
    ctx.fillRect(x - 24, y - 8, 6, 12);
    ctx.fillStyle = '#b8c0cc';
    ctx.fillRect(x - 19, y - 5, 4, 6);
    // tools laid on top: hammer, saw, knife
    ctx.strokeStyle = '#3a3a3a'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x - 6, y - 8); ctx.lineTo(x + 2, y - 8); ctx.stroke();
    ctx.fillStyle = '#8d8d94';
    ctx.fillRect(x + 2, y - 11, 6, 6);
    ctx.strokeStyle = '#b8c0cc'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x - 4, y + 8); ctx.lineTo(x + 10, y + 8); ctx.stroke();
    ctx.strokeStyle = '#8a5a2b'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x + 12, y + 2); ctx.lineTo(x + 18, y + 9); ctx.stroke();
    // shavings pile
    ctx.fillStyle = '#d8c9a3';
    ctx.beginPath(); ctx.ellipse(x - 10, y + 8, 5, 2.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(x - 6, y + 9, 4, 2, 0, 0, Math.PI * 2); ctx.fill();
    // lower shelf
    ctx.fillStyle = '#8a5a2b';
    ctx.fillRect(x - 18, y + 8, 36, 4);
    ctx.strokeStyle = '#5d3a1a'; ctx.strokeRect(x - 18, y + 8, 36, 4);
  },
};

// Placement helpers: footprint and repair costs for the core loop.
export function footprintTiles() {
  return Workbench.size[0] * Workbench.size[1];
}
export function repairCost() {
  const cost = {};
  for (const key of Object.keys(Workbench.cost)) cost[key] = Math.max(1, Math.ceil(Workbench.cost[key] / 2));
  return cost;
}
export function maxHpAtLevel(level) {
  const lv = level || 1;
  return Math.round(Workbench.hp * (1 + (lv - 1) * 0.25));
}
export function blocksMovement() { return Workbench.blocksMove; }
export function glowRadius() { return Math.max(Workbench.lightRadius, Workbench.warmthRadius); }
export function costText() {
  const parts = [];
  for (const key of Object.keys(Workbench.cost)) parts.push(Workbench.cost[key] + ' ' + key);
  return parts.join(' + ');
}
export function describe() {
  return Workbench.name + ' — ' + Workbench.desc + ' (HP ' + Workbench.hp + ', cost ' + costText() + ')';
}
export function sizeText() {
  return Workbench.size[0] + 'x' + Workbench.size[1] + ' tiles';
}
export function placementNotes() {
  const notes = [];
  if (Workbench.blocksMove) notes.push('Blocks movement: leave a gap for Ash to pass.');
  else notes.push('Ash can walk over this tile.');
  if (Workbench.lightRadius > 0) notes.push('Casts light at night (radius ' + Workbench.lightRadius + ').');
  if (Workbench.warmthRadius > 0) notes.push('Warms nearby tiles (radius ' + Workbench.warmthRadius + ').');
  if (Workbench.size[0] * Workbench.size[1] > 1) notes.push('Needs a clear ' + sizeText() + ' patch of ground.');
  return notes;
}
export function levelBonus(level) {
  const lv = level || 1;
  return { hp: maxHpAtLevel(lv), light: Workbench.lightRadius + (lv - 1) * 10 };
}
export function isLitAtNight() { return Workbench.lightRadius > 0; }
export function isWarm() { return Workbench.warmthRadius > 0; }
export function unlocksStation() { return 'workbench'; }

