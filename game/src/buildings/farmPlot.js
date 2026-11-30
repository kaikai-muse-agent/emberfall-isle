// Farm Plot — Emberfall Isle building. Top-down draw; size in tiles.
export const FarmPlot = {
  id: 'farmPlot',
  name: 'Farm Plot',
  hp: 50,
  cost: { wood: 2, fiber: 2 },
  size: [2, 2],
  blocksMove: false,
  lightRadius: 0,
  warmthRadius: 0,
  desc: 'Tilled dark soil in neat rows, ready for seeds. Watered plots grow the food that keeps Ash alive.',
  draw(ctx, x, y, t, level) {
    // soil bed
    ctx.fillStyle = '#4a3a32';
    ctx.fillRect(x - 22, y - 20, 44, 40);
    ctx.strokeStyle = '#2a2019'; ctx.lineWidth = 1; ctx.strokeRect(x - 22, y - 20, 44, 40);
    // tilled rows
    ctx.fillStyle = '#5d4632';
    for (let r = 0; r < 4; r++) ctx.fillRect(x - 20, y - 18 + r * 10, 40, 6);
    // furrow lines
    ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = 1;
    for (let r = 0; r < 4; r++) {
      ctx.beginPath(); ctx.moveTo(x - 20, y - 12 + r * 10); ctx.lineTo(x + 20, y - 12 + r * 10); ctx.stroke();
    }
    // wooden edging
    ctx.fillStyle = '#8a5a2b';
    ctx.fillRect(x - 22, y - 22, 44, 3); ctx.fillRect(x - 22, y + 19, 44, 3);
    ctx.fillRect(x - 24, y - 20, 3, 40); ctx.fillRect(x + 21, y - 20, 3, 40);
    // sprouts: small green shoots swaying with t
    const sway = Math.sin(t * 2) * 1.5;
    ctx.strokeStyle = '#4c8a38'; ctx.lineWidth = 2;
    ctx.fillStyle = '#6fae4e';
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        const px = x - 15 + c * 10, py = y - 15 + r * 10;
        ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + sway, py - 5); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(px + sway, py - 6, 3, 1.8, 0.5, 0, Math.PI * 2); ctx.fill();
      }
    }
    // water sheen on one row
    ctx.fillStyle = 'rgba(90,200,250,0.35)';
    ctx.fillRect(x - 20, y + 2, 40, 3);
  },
};

// Placement helpers: footprint and repair costs for the core loop.
export function footprintTiles() {
  return FarmPlot.size[0] * FarmPlot.size[1];
}
export function repairCost() {
  const cost = {};
  for (const key of Object.keys(FarmPlot.cost)) cost[key] = Math.max(1, Math.ceil(FarmPlot.cost[key] / 2));
  return cost;
}
export function maxHpAtLevel(level) {
  const lv = level || 1;
  return Math.round(FarmPlot.hp * (1 + (lv - 1) * 0.25));
}
export function blocksMovement() { return FarmPlot.blocksMove; }
export function glowRadius() { return Math.max(FarmPlot.lightRadius, FarmPlot.warmthRadius); }
export function costText() {
  const parts = [];
  for (const key of Object.keys(FarmPlot.cost)) parts.push(FarmPlot.cost[key] + ' ' + key);
  return parts.join(' + ');
}
export function describe() {
  return FarmPlot.name + ' — ' + FarmPlot.desc + ' (HP ' + FarmPlot.hp + ', cost ' + costText() + ')';
}
export function sizeText() {
  return FarmPlot.size[0] + 'x' + FarmPlot.size[1] + ' tiles';
}
export function placementNotes() {
  const notes = [];
  if (FarmPlot.blocksMove) notes.push('Blocks movement: leave a gap for Ash to pass.');
  else notes.push('Ash can walk over this tile.');
  if (FarmPlot.lightRadius > 0) notes.push('Casts light at night (radius ' + FarmPlot.lightRadius + ').');
  if (FarmPlot.warmthRadius > 0) notes.push('Warms nearby tiles (radius ' + FarmPlot.warmthRadius + ').');
  if (FarmPlot.size[0] * FarmPlot.size[1] > 1) notes.push('Needs a clear ' + sizeText() + ' patch of ground.');
  return notes;
}
export function levelBonus(level) {
  const lv = level || 1;
  return { hp: maxHpAtLevel(lv), light: FarmPlot.lightRadius + (lv - 1) * 10 };
}
export function isLitAtNight() { return FarmPlot.lightRadius > 0; }
export function isWarm() { return FarmPlot.warmthRadius > 0; }
export function growsFood() { return true; }

