// Herb Stew — Emberfall Isle food. Eaten by Ash; spoilDays counts in-game days.
export const HerbStew = {
  id: 'herbStew',
  name: 'Herb Stew',
  hunger: 22,
  health: 14,
  stamina: 8,
  warmth: 14,
  spoilDays: 1,
  buff: { stat: 'health', amount: 20, seconds: 180 },
  cookable: false,
  desc: 'A cookpot stew of island herbs, root and broth. It mends scrapes and warms Ash from the inside on cold, wet nights.',
  draw(ctx, x, y, t) {

    // bowl
    ctx.fillStyle = '#5d3a1a';
    ctx.beginPath(); ctx.ellipse(x, y + 8, 17, 7, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#3a2410'; ctx.lineWidth = 1; ctx.stroke();
    ctx.fillStyle = '#8a5a2b';
    ctx.beginPath(); ctx.ellipse(x, y + 6, 17, 8, 0, Math.PI, 0); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#3a2410'; ctx.stroke();
    // broth surface, gently rippling
    const ripple = Math.sin(t * 2) * 1;
    ctx.fillStyle = '#c47b4a';
    ctx.beginPath(); ctx.ellipse(x, y + 4 + ripple * 0.3, 14, 4.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e8a86a';
    ctx.beginPath(); ctx.ellipse(x - 3, y + 3, 8, 2.5, 0, 0, Math.PI * 2); ctx.fill();
    // herb leaves floating
    ctx.fillStyle = '#4c8a38';
    ctx.beginPath(); ctx.ellipse(x - 6, y + 4, 4, 2, 0.6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(x + 5, y + 5, 4, 2, -0.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2f6b2a';
    ctx.beginPath(); ctx.ellipse(x + 1, y + 2, 3, 1.8, 0.2, 0, Math.PI * 2); ctx.fill();
    // carrot chunk
    ctx.fillStyle = '#ff7a1a';
    ctx.beginPath(); ctx.arc(x - 1, y + 5, 2.5, 0, Math.PI * 2); ctx.fill();
    // spoon handle
    ctx.strokeStyle = '#b8c0cc'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x + 10, y - 2); ctx.lineTo(x + 19, y - 12); ctx.stroke();
    ctx.fillStyle = '#d8dee6';
    ctx.beginPath(); ctx.ellipse(x + 10, y - 2, 4, 2.5, -0.6, 0, Math.PI * 2); ctx.fill();
    // steam
    ctx.strokeStyle = 'rgba(232,240,242,0.75)'; ctx.lineWidth = 1.5;
    const ph = (t * 10) % 12;
    ctx.beginPath(); ctx.moveTo(x - 5, y - 6); ctx.quadraticCurveTo(x - 7, y - 12 - ph * 0.4, x - 4, y - 16 - ph * 0.5); ctx.stroke();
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
    hunger: Math.round(22 * factor),
    health: Math.round(14 * factor),
    stamina: Math.round(8 * factor),
    warmth: Math.round(14 * factor),
  };
}

export function healingPerBite() { return 7; }
export function bestEatenWhen() { return 'cold or hurt'; }
export function spoonInBowl() { return true; }

