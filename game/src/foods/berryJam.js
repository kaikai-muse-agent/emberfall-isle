// Ember Berry Jam — Emberfall Isle food. Eaten by Ash; spoilDays counts in-game days.
export const BerryJam = {
  id: 'berryJam',
  name: 'Ember Berry Jam',
  hunger: 16,
  health: 3,
  stamina: 8,
  warmth: 0,
  spoilDays: 9,
  buff: { stat: 'stamina', amount: 20, seconds: 120 },
  cookable: false,
  desc: 'Berries boiled down with island honey into a jar of jam. It keeps for nine days, which makes it the isle\'s best travel food.',
  draw(ctx, x, y, t) {

    // jar body
    ctx.fillStyle = 'rgba(213,58,68,0.92)';
    ctx.beginPath(); ctx.roundRect(x - 11, y - 8, 22, 22, 6); ctx.fill();
    ctx.strokeStyle = '#5d1a20'; ctx.lineWidth = 1; ctx.stroke();
    // jam highlight column
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.fillRect(x - 8, y - 5, 4, 16);
    // berry lumps inside
    ctx.fillStyle = '#9e2630';
    ctx.beginPath(); ctx.arc(x - 4, y + 2, 3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + 5, y + 7, 3.2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + 3, y - 3, 2.5, 0, Math.PI * 2); ctx.fill();
    // cloth lid tied with twine
    ctx.fillStyle = '#d8c9a3';
    ctx.beginPath(); ctx.moveTo(x - 12, y - 8); ctx.quadraticCurveTo(x, y - 16, x + 12, y - 8);
    ctx.lineTo(x + 10, y - 11); ctx.quadraticCurveTo(x, y - 18, x - 10, y - 11); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#8a6f4d'; ctx.stroke();
    ctx.strokeStyle = '#c47b4a'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(x - 11, y - 9); ctx.lineTo(x + 11, y - 9); ctx.stroke();
    // twine bow
    ctx.beginPath(); ctx.moveTo(x + 6, y - 9); ctx.quadraticCurveTo(x + 14, y - 14, x + 11, y - 6); ctx.stroke();
    // label
    ctx.fillStyle = '#f5ecd8';
    ctx.fillRect(x - 7, y + 1, 14, 8);
    ctx.strokeStyle = '#8a6f4d'; ctx.lineWidth = 1; ctx.strokeRect(x - 7, y + 1, 14, 8);
    ctx.fillStyle = '#b02a30';
    ctx.beginPath(); ctx.arc(x, y + 5, 2.2, 0, Math.PI * 2); ctx.fill();
  },
};

// Shelf-life helpers: the core loop calls these when Ash opens the pack.
export function spoilState(daysOld, spoilDays) {
  if (daysOld < 0) daysOld = 0;
  if (daysOld >= spoilDays) return 'spoiled';
  if (daysOld >= spoilDays * 0.66) return 'stale';
  if (daysOld >= spoilDays * 0.33) return 'aging';
  return 'fresh';
}
export function spoilPenalty(daysOld, spoilDays) {
  const state = spoilState(daysOld, spoilDays);
  if (state === 'spoiled') return 1;
  if (state === 'stale') return 0.5;
  if (state === 'aging') return 0.8;
  return 1;
}
export function eatValue(daysOld, spoilDays) {
  const factor = spoilPenalty(daysOld, spoilDays);
  return {
    hunger: Math.round(16 * factor),
    health: Math.round(3 * factor),
    stamina: Math.round(8 * factor),
    warmth: Math.round(0 * factor),
  };
}

export function shelfLifeDays() { return 9; }
export function jarsFromBerries(berries) { return Math.floor(berries / 4); }
export function travelFoodScore() { return 9; }

