// Wooden Door — Emberfall Isle building. Top-down draw; size in tiles.
export const Door = {
  id: 'door',
  name: 'Wooden Door',
  hp: 80,
  cost: { wood: 3, fiber: 1 },
  size: [1, 1],
  blocksMove: true,
  lightRadius: 0,
  warmthRadius: 0,
  desc: 'A hinged plank door set in the wall line. Ash slips through; raiders must break it down first.',
  draw(ctx, x, y, t, level) {
    const lv = level || 1;
    // frame
    ctx.fillStyle = '#6b4423';
    ctx.fillRect(x - 22, y - 20, 44, 40);
    ctx.strokeStyle = '#3a2410'; ctx.lineWidth = 1; ctx.strokeRect(x - 22, y - 20, 44, 40);
    // door planks (vertical, top-down = planks across)
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#8a5a2b' : '#a06a32';
      ctx.fillRect(x - 18 + i * 12, y - 16, 11, 32);
      ctx.strokeStyle = '#5d3a1a'; ctx.strokeRect(x - 18 + i * 12, y - 16, 11, 32);
    }
    // cross brace
    ctx.fillStyle = '#6b4423';
    ctx.fillRect(x - 18, y - 3, 36, 6);
    ctx.strokeStyle = '#3a2410'; ctx.strokeRect(x - 18, y - 3, 36, 6);
    // handle ring
    ctx.strokeStyle = '#b8c0cc'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(x + 11, y, 4, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#2e6f8e';
    ctx.beginPath(); ctx.arc(x + 11, y, 1.5, 0, Math.PI * 2); ctx.fill();
    // hinges
    ctx.fillStyle = '#3a3a3a';
    ctx.fillRect(x - 22, y - 14, 4, 6); ctx.fillRect(x - 22, y + 8, 4, 6);
    if (lv >= 2) { ctx.fillStyle = '#b8c0cc'; ctx.fillRect(x - 20, y - 14, 3, 6); ctx.fillRect(x - 20, y + 8, 3, 6); }
  },
};

// Placement helpers: footprint and repair costs for the core loop.
export function footprintTiles() {
  return Door.size[0] * Door.size[1];
}
export function repairCost() {
  const cost = {};
  for (const key of Object.keys(Door.cost)) cost[key] = Math.max(1, Math.ceil(Door.cost[key] / 2));
  return cost;
}
export function maxHpAtLevel(level) {
  const lv = level || 1;
  return Math.round(Door.hp * (1 + (lv - 1) * 0.25));
}
export function blocksMovement() { return Door.blocksMove; }
export function glowRadius() { return Math.max(Door.lightRadius, Door.warmthRadius); }
export function costText() {
  const parts = [];
  for (const key of Object.keys(Door.cost)) parts.push(Door.cost[key] + ' ' + key);
  return parts.join(' + ');
}
export function describe() {
  return Door.name + ' — ' + Door.desc + ' (HP ' + Door.hp + ', cost ' + costText() + ')';
}
export function sizeText() {
  return Door.size[0] + 'x' + Door.size[1] + ' tiles';
}
export function placementNotes() {
  const notes = [];
  if (Door.blocksMove) notes.push('Blocks movement: leave a gap for Ash to pass.');
  else notes.push('Ash can walk over this tile.');
  if (Door.lightRadius > 0) notes.push('Casts light at night (radius ' + Door.lightRadius + ').');
  if (Door.warmthRadius > 0) notes.push('Warms nearby tiles (radius ' + Door.warmthRadius + ').');
  if (Door.size[0] * Door.size[1] > 1) notes.push('Needs a clear ' + sizeText() + ' patch of ground.');
  return notes;
}
export function levelBonus(level) {
  const lv = level || 1;
  return { hp: maxHpAtLevel(lv), light: Door.lightRadius + (lv - 1) * 10 };
}
export function isLitAtNight() { return Door.lightRadius > 0; }
export function isWarm() { return Door.warmthRadius > 0; }
export function openable() { return true; }

