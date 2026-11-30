// Log Wall — Emberfall Isle building. Top-down draw; size in tiles.
export const Wall = {
  id: 'wall',
  name: 'Log Wall',
  hp: 120,
  cost: { wood: 4 },
  size: [1, 1],
  blocksMove: true,
  lightRadius: 0,
  warmthRadius: 0,
  desc: 'A stout wall of upright logs lashed together. It holds back grazers and slows the Night Stalker\'s raid.',
  draw(ctx, x, y, t, level) {
    const lv = level || 1;
    // log ends: three vertical logs seen from above
    for (let i = -1; i <= 1; i++) {
      ctx.fillStyle = i === 0 ? '#a06a32' : '#8a5a2b';
      ctx.beginPath(); ctx.arc(x + i * 14, y, 9, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#5d3a1a'; ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = '#c98a4a';
      ctx.beginPath(); ctx.arc(x + i * 14, y, 5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#8a6f4d'; ctx.stroke();
      ctx.fillStyle = '#5d3a1a';
      ctx.beginPath(); ctx.arc(x + i * 14, y, 1.5, 0, Math.PI * 2); ctx.fill();
    }
    // lashing ropes between logs
    ctx.strokeStyle = '#d8c9a3'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x - 7, y - 8); ctx.lineTo(x - 7, y + 8); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 7, y - 8); ctx.lineTo(x + 7, y + 8); ctx.stroke();
    // level: iron bands at higher levels
    if (lv >= 2) { ctx.strokeStyle = '#b8c0cc'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - 22, y - 9); ctx.lineTo(x + 22, y - 9); ctx.stroke(); }
    if (lv >= 3) { ctx.strokeStyle = '#b8c0cc'; ctx.beginPath(); ctx.moveTo(x - 22, y + 9); ctx.lineTo(x + 22, y + 9); ctx.stroke(); }
  },
};

// Placement helpers: footprint and repair costs for the core loop.
export function footprintTiles() {
  return Wall.size[0] * Wall.size[1];
}
export function repairCost() {
  const cost = {};
  for (const key of Object.keys(Wall.cost)) cost[key] = Math.max(1, Math.ceil(Wall.cost[key] / 2));
  return cost;
}
export function maxHpAtLevel(level) {
  const lv = level || 1;
  return Math.round(Wall.hp * (1 + (lv - 1) * 0.25));
}
export function blocksMovement() { return Wall.blocksMove; }
export function glowRadius() { return Math.max(Wall.lightRadius, Wall.warmthRadius); }
export function costText() {
  const parts = [];
  for (const key of Object.keys(Wall.cost)) parts.push(Wall.cost[key] + ' ' + key);
  return parts.join(' + ');
}
export function describe() {
  return Wall.name + ' — ' + Wall.desc + ' (HP ' + Wall.hp + ', cost ' + costText() + ')';
}
export function sizeText() {
  return Wall.size[0] + 'x' + Wall.size[1] + ' tiles';
}
export function placementNotes() {
  const notes = [];
  if (Wall.blocksMove) notes.push('Blocks movement: leave a gap for Ash to pass.');
  else notes.push('Ash can walk over this tile.');
  if (Wall.lightRadius > 0) notes.push('Casts light at night (radius ' + Wall.lightRadius + ').');
  if (Wall.warmthRadius > 0) notes.push('Warms nearby tiles (radius ' + Wall.warmthRadius + ').');
  if (Wall.size[0] * Wall.size[1] > 1) notes.push('Needs a clear ' + sizeText() + ' patch of ground.');
  return notes;
}
export function levelBonus(level) {
  const lv = level || 1;
  return { hp: maxHpAtLevel(lv), light: Wall.lightRadius + (lv - 1) * 10 };
}
export function isLitAtNight() { return Wall.lightRadius > 0; }
export function isWarm() { return Wall.warmthRadius > 0; }
export function isDefensive() { return true; }

