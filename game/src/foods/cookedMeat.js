// Cooked Game Meat — Emberfall Isle food. Eaten by Ash; spoilDays counts in-game days.
export const CookedMeat = {
  id: 'cookedMeat',
  name: 'Cooked Game Meat',
  hunger: 34,
  health: 8,
  stamina: 12,
  warmth: 10,
  spoilDays: 2,
  buff: { stat: 'health', amount: 10, seconds: 90 },
  cookable: false,
  desc: 'Thick-cut game meat seared over embers. The heaviest single meal on the isle, saved for nights when the Night Stalker is near.',
  draw(ctx, x, y, t) {

    const sizzle = Math.sin(t * 8) * 0.8;
    // wooden board
    ctx.fillStyle = '#8a5a2b';
    ctx.beginPath(); ctx.ellipse(x, y + 12, 19, 6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#5d3a1a'; ctx.lineWidth = 1; ctx.stroke();
    ctx.fillStyle = '#a06a32';
    ctx.beginPath(); ctx.ellipse(x, y + 10, 19, 5, 0, 0, Math.PI * 2); ctx.fill();
    // meat slab: rounded chunk with fat rim
    ctx.fillStyle = '#c98a5a';
    ctx.beginPath(); ctx.roundRect(x - 13, y - 10, 26, 18, 8); ctx.fill();
    ctx.strokeStyle = '#6b3a1a'; ctx.lineWidth = 1; ctx.stroke();
    ctx.fillStyle = '#a85a30';
    ctx.beginPath(); ctx.roundRect(x - 10, y - 7, 20, 12, 6); ctx.fill();
    // sear lines
    ctx.strokeStyle = '#5d2a10'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x - 8, y - 6); ctx.lineTo(x - 2, y + 4); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 1, y - 6); ctx.lineTo(x + 7, y + 4); ctx.stroke();
    // bone sticking out
    ctx.strokeStyle = '#e8dcc0'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x + 11, y - 8); ctx.lineTo(x + 18, y - 14); ctx.stroke();
    ctx.fillStyle = '#f5ecd8';
    ctx.beginPath(); ctx.arc(x + 18, y - 14, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#8a6f4d'; ctx.lineWidth = 1; ctx.stroke();
    // juice glisten + sizzle sparks
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    ctx.beginPath(); ctx.ellipse(x - 4, y - 3, 4, 2, -0.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ff9a2e';
    ctx.beginPath(); ctx.arc(x + sizzle, y - 14, 1.4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x - 6 - sizzle, y - 16, 1.2, 0, Math.PI * 2); ctx.fill();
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
    hunger: Math.round(34 * factor),
    health: Math.round(8 * factor),
    stamina: Math.round(12 * factor),
    warmth: Math.round(10 * factor),
  };
}

export function mealValue() { return 34; }
export function needsFireToEat() { return false; }
export function buffWindowSeconds() { return 90; }

