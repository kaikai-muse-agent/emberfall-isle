// Travel Ration — Emberfall Isle food. Eaten by Ash; spoilDays counts in-game days.
export const TravelRation = {
  id: 'travelRation',
  name: 'Travel Ration',
  hunger: 20,
  health: 2,
  stamina: 14,
  warmth: 2,
  spoilDays: 14,
  buff: { stat: 'stamina', amount: 25, seconds: 180 },
  cookable: false,
  desc: 'Dried meat, hardtack and jam wrapped in waxed cloth. Built for the outer ring, where the next campfire may be a day away.',
  draw(ctx, x, y, t) {

    // waxed cloth wrap
    ctx.fillStyle = '#d8c9a3';
    ctx.beginPath(); ctx.roundRect(x - 14, y - 7, 28, 16, 4); ctx.fill();
    ctx.strokeStyle = '#8a6f4d'; ctx.lineWidth = 1; ctx.stroke();
    // cloth fold lines
    ctx.strokeStyle = '#a89a72'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x - 5, y - 7); ctx.lineTo(x - 5, y + 9); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 5, y - 7); ctx.lineTo(x + 5, y + 9); ctx.stroke();
    // twine wrap
    ctx.strokeStyle = '#c47b4a'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x - 14, y - 1); ctx.lineTo(x + 14, y - 1); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x, y - 7); ctx.lineTo(x, y + 9); ctx.stroke();
    // knot
    ctx.fillStyle = '#8a5a2b';
    ctx.beginPath(); ctx.arc(x, y - 1, 3, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#5d3a1a'; ctx.lineWidth = 1; ctx.stroke();
    // peeking contents: hardtack corner + dried meat strip
    ctx.fillStyle = '#e8b98a';
    ctx.beginPath(); ctx.roundRect(x - 12, y - 13, 9, 7, 2); ctx.fill();
    ctx.strokeStyle = '#8a6f4d'; ctx.stroke();
    ctx.fillStyle = '#a85a30';
    ctx.fillRect(x + 6, y - 13, 7, 6);
    ctx.strokeStyle = '#5d2a10'; ctx.strokeRect(x + 6, y - 13, 7, 6);
    // stamped leaf mark
    ctx.fillStyle = '#4c8a38';
    ctx.beginPath(); ctx.ellipse(x + 8, y + 5, 4, 2, -0.5, 0, Math.PI * 2); ctx.fill();
    // soft shadow
    ctx.fillStyle = 'rgba(16,22,38,0.2)';
    ctx.beginPath(); ctx.ellipse(x, y + 12, 14, 3, 0, 0, Math.PI * 2); ctx.fill();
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
    hunger: Math.round(20 * factor),
    health: Math.round(2 * factor),
    stamina: Math.round(14 * factor),
    warmth: Math.round(2 * factor),
  };
}

export function packWeight() { return 1; }
export function daysKept() { return 14; }
export function isTrailReady() { return true; }

