// Ember Berry — Emberfall Isle food. Eaten by Ash; spoilDays counts in-game days.
export const RawBerry = {
  id: 'rawBerry',
  name: 'Ember Berry',
  hunger: 12,
  health: 2,
  stamina: 4,
  warmth: 0,
  spoilDays: 3,
  buff: null,
  cookable: true,
  desc: 'A tart red berry that grows along the inner-ring hedges of Emberfall Isle. Ash eats them straight off the stem when the trail runs long.',
  draw(ctx, x, y, t) {

    const bob = Math.sin(t * 2.2) * 1.5;
    // leafy stem
    ctx.strokeStyle = '#2f6b2a'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x, y - 6 + bob); ctx.quadraticCurveTo(x + 3, y - 12 + bob, x + 8, y - 14 + bob); ctx.stroke();
    ctx.fillStyle = '#4c8a38';
    ctx.beginPath(); ctx.ellipse(x + 4, y - 12 + bob, 7, 3.5, -0.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#1e4d1c'; ctx.lineWidth = 1; ctx.stroke();
    // berry cluster: three round berries
    const berries = [[-9, 2, 8, '#e5484d', '#b02a30'], [2, 5, 9, '#ff5a4d', '#c23a30'], [9, -3, 7, '#d63a44', '#9e2630']];
    for (const [bx, by, r, fill, dark] of berries) {
      ctx.fillStyle = fill;
      ctx.beginPath(); ctx.arc(x + bx, y + by + bob, r, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = dark; ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.55)';
      ctx.beginPath(); ctx.arc(x + bx - r * 0.3, y + by - r * 0.35 + bob, r * 0.28, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = dark;
      ctx.beginPath(); ctx.arc(x + bx, y + by - r + bob, 1.6, 0, Math.PI * 2); ctx.fill();
    }
    // tiny juice shine on the ground shadow
    ctx.fillStyle = 'rgba(16,22,38,0.25)';
    ctx.beginPath(); ctx.ellipse(x, y + 15, 13, 3, 0, 0, Math.PI * 2); ctx.fill();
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
    hunger: Math.round(12 * factor),
    health: Math.round(2 * factor),
    stamina: Math.round(4 * factor),
    warmth: Math.round(0 * factor),
  };
}

export function berryFreshness(daysOld) {
  if (daysOld <= 0) return 'fresh';
  if (daysOld < 2) return 'ripe';
  if (daysOld < 3) return 'soft';
  return 'spoiled';
}
export function effectiveHunger(daysOld) {
  if (daysOld >= 3) return 0;
  return Math.max(2, 12 - Math.floor(daysOld * 3));
}

