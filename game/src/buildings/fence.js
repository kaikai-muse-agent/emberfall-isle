// Stick Fence — Emberfall Isle building. Top-down draw; size in tiles.
export const Fence = {
  id: 'fence',
  name: 'Stick Fence',
  hp: 40,
  cost: { wood: 2 },
  size: [1, 1],
  blocksMove: true,
  lightRadius: 0,
  warmthRadius: 0,
  desc: 'A low fence of crossed sticks. It marks the camp boundary and trips up wandering grazers.',
  draw(ctx, x, y, t, level) {
    // two horizontal rails
    ctx.fillStyle = '#8a5a2b';
    ctx.fillRect(x - 22, y - 10, 44, 5);
    ctx.fillRect(x - 22, y + 5, 44, 5);
    ctx.strokeStyle = '#5d3a1a'; ctx.lineWidth = 1;
    ctx.strokeRect(x - 22, y - 10, 44, 5); ctx.strokeRect(x - 22, y + 5, 44, 5);
    // vertical pickets
    for (let i = 0; i < 5; i++) {
      const px = x - 19 + i * 9;
      ctx.fillStyle = i % 2 === 0 ? '#a06a32' : '#8a5a2b';
      ctx.beginPath(); ctx.moveTo(px - 3, y - 16); ctx.lineTo(px + 3, y - 16); ctx.lineTo(px + 3, y + 14); ctx.lineTo(px - 3, y + 14); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#5d3a1a'; ctx.stroke();
      // pointed top
      ctx.fillStyle = '#c98a4a';
      ctx.beginPath(); ctx.moveTo(px - 3, y - 16); ctx.lineTo(px, y - 20); ctx.lineTo(px + 3, y - 16); ctx.closePath(); ctx.fill();
    }
    // lashing at rail crossings
    ctx.strokeStyle = '#d8c9a3'; ctx.lineWidth = 1.5;
    for (let i = 0; i < 5; i++) {
      const px = x - 19 + i * 9;
      ctx.beginPath(); ctx.moveTo(px - 3, y - 8); ctx.lineTo(px + 3, y - 8); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(px - 3, y + 7); ctx.lineTo(px + 3, y + 7); ctx.stroke();
    }
  },
};

// Placement helpers: footprint and repair costs for the core loop.
export function footprintTiles() {
  return Fence.size[0] * Fence.size[1];
}
export function repairCost() {
  const cost = {};
  for (const key of Object.keys(Fence.cost)) cost[key] = Math.max(1, Math.ceil(Fence.cost[key] / 2));
  return cost;
}
export function maxHpAtLevel(level) {
  const lv = level || 1;
  return Math.round(Fence.hp * (1 + (lv - 1) * 0.25));
}
export function blocksMovement() { return Fence.blocksMove; }
export function glowRadius() { return Math.max(Fence.lightRadius, Fence.warmthRadius); }
export function costText() {
  const parts = [];
  for (const key of Object.keys(Fence.cost)) parts.push(Fence.cost[key] + ' ' + key);
  return parts.join(' + ');
}
export function describe() {
  return Fence.name + ' — ' + Fence.desc + ' (HP ' + Fence.hp + ', cost ' + costText() + ')';
}
export function sizeText() {
  return Fence.size[0] + 'x' + Fence.size[1] + ' tiles';
}
export function placementNotes() {
  const notes = [];
  if (Fence.blocksMove) notes.push('Blocks movement: leave a gap for Ash to pass.');
  else notes.push('Ash can walk over this tile.');
  if (Fence.lightRadius > 0) notes.push('Casts light at night (radius ' + Fence.lightRadius + ').');
  if (Fence.warmthRadius > 0) notes.push('Warms nearby tiles (radius ' + Fence.warmthRadius + ').');
  if (Fence.size[0] * Fence.size[1] > 1) notes.push('Needs a clear ' + sizeText() + ' patch of ground.');
  return notes;
}
export function levelBonus(level) {
  const lv = level || 1;
  return { hp: maxHpAtLevel(lv), light: Fence.lightRadius + (lv - 1) * 10 };
}
export function isLitAtNight() { return Fence.lightRadius > 0; }
export function isWarm() { return Fence.warmthRadius > 0; }
export function isLowBarrier() { return true; }

