// Hanging Lantern — Emberfall Isle building. Top-down draw; size in tiles.
export const Lantern = {
  id: 'lantern',
  name: 'Hanging Lantern',
  hp: 50,
  cost: { wood: 1, fiber: 1, resin: 1 },
  size: [1, 1],
  blocksMove: false,
  lightRadius: 70,
  warmthRadius: 0,
  desc: 'A paper lantern on a wooden post. Soft steady light for paths and doorways through the night. lightRadius 70.',
  draw(ctx, x, y, t, level) {
    const flick = 0.75 + Math.sin(t * 5) * 0.15;
    // light pool
    const glow = ctx.createRadialGradient(x, y, 2, x, y, 26);
    glow.addColorStop(0, `rgba(255,179,71,${0.4 * flick})`); glow.addColorStop(1, 'rgba(255,179,71,0)');
    ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(x, y, 26, 0, Math.PI * 2); ctx.fill();
    // post
    ctx.fillStyle = '#6b4423';
    ctx.fillRect(x - 2, y - 4, 4, 22);
    ctx.strokeStyle = '#3a2410'; ctx.lineWidth = 1; ctx.strokeRect(x - 2, y - 4, 4, 22);
    // hanging arm
    ctx.strokeStyle = '#6b4423'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x, y - 2); ctx.lineTo(x + 10, y - 8); ctx.stroke();
    // lantern body: warm paper globe
    ctx.fillStyle = '#ffb347';
    ctx.beginPath(); ctx.ellipse(x + 10, y - 4, 8, 10, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#8a5a2b'; ctx.stroke();
    // paper ribs
    ctx.strokeStyle = '#c47b4a'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.ellipse(x + 10, y - 4, 5, 10, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 2, y - 4); ctx.lineTo(x + 18, y - 4); ctx.stroke();
    // caps
    ctx.fillStyle = '#3a3a3a';
    ctx.fillRect(x + 7, y - 16, 6, 3); ctx.fillRect(x + 7, y + 4, 6, 3);
    // bright core
    ctx.fillStyle = `rgba(255,240,180,${flick})`;
    ctx.beginPath(); ctx.arc(x + 10, y - 4, 3.5, 0, Math.PI * 2); ctx.fill();
  },
};

// Placement helpers: footprint and repair costs for the core loop.
export function footprintTiles() {
  return Lantern.size[0] * Lantern.size[1];
}
export function repairCost() {
  const cost = {};
  for (const key of Object.keys(Lantern.cost)) cost[key] = Math.max(1, Math.ceil(Lantern.cost[key] / 2));
  return cost;
}
export function maxHpAtLevel(level) {
  const lv = level || 1;
  return Math.round(Lantern.hp * (1 + (lv - 1) * 0.25));
}
export function blocksMovement() { return Lantern.blocksMove; }
export function glowRadius() { return Math.max(Lantern.lightRadius, Lantern.warmthRadius); }
export function costText() {
  const parts = [];
  for (const key of Object.keys(Lantern.cost)) parts.push(Lantern.cost[key] + ' ' + key);
  return parts.join(' + ');
}
export function describe() {
  return Lantern.name + ' — ' + Lantern.desc + ' (HP ' + Lantern.hp + ', cost ' + costText() + ')';
}
export function sizeText() {
  return Lantern.size[0] + 'x' + Lantern.size[1] + ' tiles';
}
export function placementNotes() {
  const notes = [];
  if (Lantern.blocksMove) notes.push('Blocks movement: leave a gap for Ash to pass.');
  else notes.push('Ash can walk over this tile.');
  if (Lantern.lightRadius > 0) notes.push('Casts light at night (radius ' + Lantern.lightRadius + ').');
  if (Lantern.warmthRadius > 0) notes.push('Warms nearby tiles (radius ' + Lantern.warmthRadius + ').');
  if (Lantern.size[0] * Lantern.size[1] > 1) notes.push('Needs a clear ' + sizeText() + ' patch of ground.');
  return notes;
}
export function levelBonus(level) {
  const lv = level || 1;
  return { hp: maxHpAtLevel(lv), light: Lantern.lightRadius + (lv - 1) * 10 };
}
export function isLitAtNight() { return Lantern.lightRadius > 0; }
export function isWarm() { return Lantern.warmthRadius > 0; }
export function givesLight() { return true; }

