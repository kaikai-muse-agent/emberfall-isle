// Watchtower — Emberfall Isle building. Top-down draw; size in tiles.
export const Watchtower = {
  id: 'watchtower',
  name: 'Watchtower',
  hp: 150,
  cost: { wood: 10, stone: 4 },
  size: [1, 1],
  blocksMove: true,
  lightRadius: 80,
  warmthRadius: 0,
  desc: 'A tall timber tower with a lookout platform. From the top Ash spots raids coming and gains light over the camp. lightRadius 80.',
  draw(ctx, x, y, t, level) {
    const lv = level || 1;
    // four legs splaying outward (top-down: corners)
    ctx.strokeStyle = '#6b4423'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(x - 14, y - 14); ctx.lineTo(x - 20, y - 20); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 14, y - 14); ctx.lineTo(x + 20, y - 20); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x - 14, y + 14); ctx.lineTo(x - 20, y + 20); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 14, y + 14); ctx.lineTo(x + 20, y + 20); ctx.stroke();
    // cross braces
    ctx.strokeStyle = '#8a5a2b'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x - 18, y - 18); ctx.lineTo(x + 18, y + 18); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 18, y - 18); ctx.lineTo(x - 18, y + 18); ctx.stroke();
    // platform deck
    ctx.fillStyle = '#a06a32';
    ctx.fillRect(x - 16, y - 16, 32, 32);
    ctx.strokeStyle = '#5d3a1a'; ctx.lineWidth = 1; ctx.strokeRect(x - 16, y - 16, 32, 32);
    // deck planks
    ctx.strokeStyle = '#5d3a1a';
    ctx.beginPath(); ctx.moveTo(x - 16, y - 5); ctx.lineTo(x + 16, y - 5); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x - 16, y + 6); ctx.lineTo(x + 16, y + 6); ctx.stroke();
    // railing posts
    ctx.fillStyle = '#6b4423';
    for (const [rx, ry] of [[-16, -16], [16, -16], [-16, 16], [16, 16], [0, -16], [0, 16]]) {
      ctx.beginPath(); ctx.arc(x + rx, y + ry, 2.5, 0, Math.PI * 2); ctx.fill();
    }
    // lookout flag waving
    const wave = Math.sin(t * 4) * 2;
    ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - 18); ctx.stroke();
    ctx.fillStyle = '#e5484d';
    ctx.beginPath(); ctx.moveTo(x, y - 18); ctx.lineTo(x + 10 + wave, y - 15); ctx.lineTo(x, y - 12); ctx.closePath(); ctx.fill();
    if (lv >= 2) { ctx.fillStyle = '#ff9a2e'; ctx.beginPath(); ctx.arc(x, y, 3, 0, Math.PI * 2); ctx.fill(); }
  },
};

// Placement helpers: footprint and repair costs for the core loop.
export function footprintTiles() {
  return Watchtower.size[0] * Watchtower.size[1];
}
export function repairCost() {
  const cost = {};
  for (const key of Object.keys(Watchtower.cost)) cost[key] = Math.max(1, Math.ceil(Watchtower.cost[key] / 2));
  return cost;
}
export function maxHpAtLevel(level) {
  const lv = level || 1;
  return Math.round(Watchtower.hp * (1 + (lv - 1) * 0.25));
}
export function blocksMovement() { return Watchtower.blocksMove; }
export function glowRadius() { return Math.max(Watchtower.lightRadius, Watchtower.warmthRadius); }
export function costText() {
  const parts = [];
  for (const key of Object.keys(Watchtower.cost)) parts.push(Watchtower.cost[key] + ' ' + key);
  return parts.join(' + ');
}
export function describe() {
  return Watchtower.name + ' — ' + Watchtower.desc + ' (HP ' + Watchtower.hp + ', cost ' + costText() + ')';
}
export function sizeText() {
  return Watchtower.size[0] + 'x' + Watchtower.size[1] + ' tiles';
}
export function placementNotes() {
  const notes = [];
  if (Watchtower.blocksMove) notes.push('Blocks movement: leave a gap for Ash to pass.');
  else notes.push('Ash can walk over this tile.');
  if (Watchtower.lightRadius > 0) notes.push('Casts light at night (radius ' + Watchtower.lightRadius + ').');
  if (Watchtower.warmthRadius > 0) notes.push('Warms nearby tiles (radius ' + Watchtower.warmthRadius + ').');
  if (Watchtower.size[0] * Watchtower.size[1] > 1) notes.push('Needs a clear ' + sizeText() + ' patch of ground.');
  return notes;
}
export function levelBonus(level) {
  const lv = level || 1;
  return { hp: maxHpAtLevel(lv), light: Watchtower.lightRadius + (lv - 1) * 10 };
}
export function isLitAtNight() { return Watchtower.lightRadius > 0; }
export function isWarm() { return Watchtower.warmthRadius > 0; }
export function spottingRange() { return 220; }

