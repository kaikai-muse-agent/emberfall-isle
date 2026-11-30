// Plank Floor — Emberfall Isle building. Top-down draw; size in tiles.
export const Floor = {
  id: 'floor',
  name: 'Plank Floor',
  hp: 60,
  cost: { wood: 2 },
  size: [1, 1],
  blocksMove: false,
  lightRadius: 0,
  warmthRadius: 0,
  desc: 'Flat wooden floorboards that keep Ash\'s feet off the damp ground and mark a room as home.',
  draw(ctx, x, y, t, level) {
    // boards running left to right
    for (let r = 0; r < 4; r++) {
      ctx.fillStyle = r % 2 === 0 ? '#a06a32' : '#8a5a2b';
      ctx.fillRect(x - 22, y - 20 + r * 10, 44, 10);
      ctx.strokeStyle = '#5d3a1a'; ctx.lineWidth = 1;
      ctx.strokeRect(x - 22, y - 20 + r * 10, 44, 10);
      // grain lines
      ctx.strokeStyle = 'rgba(93,58,26,0.6)';
      ctx.beginPath(); ctx.moveTo(x - 18, y - 16 + r * 10); ctx.lineTo(x + 16, y - 16 + r * 10); ctx.stroke();
    }
    // staggered joints
    ctx.strokeStyle = '#5d3a1a';
    ctx.beginPath(); ctx.moveTo(x - 4, y - 20); ctx.lineTo(x - 4, y - 10); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 8, y - 10); ctx.lineTo(x + 8, y); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x - 8, y); ctx.lineTo(x - 8, y + 10); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 4, y + 10); ctx.lineTo(x + 4, y + 20); ctx.stroke();
    // nail dots
    ctx.fillStyle = '#3a3a3a';
    for (const [nx, ny] of [[-18, -15], [18, -5], [-18, 5], [18, 15]]) {
      ctx.beginPath(); ctx.arc(x + nx, y + ny, 1.2, 0, Math.PI * 2); ctx.fill();
    }
  },
};

// Placement helpers: footprint and repair costs for the core loop.
export function footprintTiles() {
  return Floor.size[0] * Floor.size[1];
}
export function repairCost() {
  const cost = {};
  for (const key of Object.keys(Floor.cost)) cost[key] = Math.max(1, Math.ceil(Floor.cost[key] / 2));
  return cost;
}
export function maxHpAtLevel(level) {
  const lv = level || 1;
  return Math.round(Floor.hp * (1 + (lv - 1) * 0.25));
}
export function blocksMovement() { return Floor.blocksMove; }
export function glowRadius() { return Math.max(Floor.lightRadius, Floor.warmthRadius); }
export function costText() {
  const parts = [];
  for (const key of Object.keys(Floor.cost)) parts.push(Floor.cost[key] + ' ' + key);
  return parts.join(' + ');
}
export function describe() {
  return Floor.name + ' — ' + Floor.desc + ' (HP ' + Floor.hp + ', cost ' + costText() + ')';
}
export function sizeText() {
  return Floor.size[0] + 'x' + Floor.size[1] + ' tiles';
}
export function placementNotes() {
  const notes = [];
  if (Floor.blocksMove) notes.push('Blocks movement: leave a gap for Ash to pass.');
  else notes.push('Ash can walk over this tile.');
  if (Floor.lightRadius > 0) notes.push('Casts light at night (radius ' + Floor.lightRadius + ').');
  if (Floor.warmthRadius > 0) notes.push('Warms nearby tiles (radius ' + Floor.warmthRadius + ').');
  if (Floor.size[0] * Floor.size[1] > 1) notes.push('Needs a clear ' + sizeText() + ' patch of ground.');
  return notes;
}
export function levelBonus(level) {
  const lv = level || 1;
  return { hp: maxHpAtLevel(lv), light: Floor.lightRadius + (lv - 1) * 10 };
}
export function isLitAtNight() { return Floor.lightRadius > 0; }
export function isWarm() { return Floor.warmthRadius > 0; }
export function isWalkable() { return true; }

