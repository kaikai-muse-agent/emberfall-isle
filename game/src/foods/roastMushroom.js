// Roast Mushroom — Emberfall Isle food. Eaten by Ash; spoilDays counts in-game days.
export const RoastMushroom = {
  id: 'roastMushroom',
  name: 'Roast Mushroom',
  hunger: 18,
  health: 4,
  stamina: 6,
  warmth: 6,
  spoilDays: 2,
  buff: null,
  cookable: false,
  desc: 'A flat-cap mushroom roasted over campfire coals until its edges crisp. Smoky, warm, and far safer than eating it raw.',
  draw(ctx, x, y, t) {

    const sway = Math.sin(t * 1.6) * 1.2;
    // fire glow beneath
    const glow = ctx.createRadialGradient(x, y + 10, 2, x, y + 10, 20);
    glow.addColorStop(0, 'rgba(255,154,46,0.5)'); glow.addColorStop(1, 'rgba(255,154,46,0)');
    ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(x, y + 10, 20, 0, Math.PI * 2); ctx.fill();
    // stem
    ctx.fillStyle = '#e8dcc0';
    ctx.beginPath(); ctx.moveTo(x - 5, y + 12); ctx.quadraticCurveTo(x - 6 + sway, y - 2, x - 3, y - 4);
    ctx.lineTo(x + 4, y - 4); ctx.quadraticCurveTo(x + 6 + sway, y - 2, x + 5, y + 12); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#8a6f4d'; ctx.lineWidth = 1; ctx.stroke();
    // cap: wide dome with toasted spots
    ctx.fillStyle = '#b07a3e';
    ctx.beginPath(); ctx.ellipse(x + sway, y - 6, 16, 9, 0, Math.PI, 0); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#5d3a1a'; ctx.lineWidth = 1; ctx.stroke();
    ctx.fillStyle = '#8a5a2b';
    ctx.beginPath(); ctx.ellipse(x - 7 + sway, y - 9, 4, 2.5, -0.4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(x + 6 + sway, y - 11, 3.5, 2, 0.3, 0, Math.PI * 2); ctx.fill();
    // gills
    ctx.strokeStyle = '#d8c9a3'; ctx.lineWidth = 1;
    for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(x + i * 5 + sway, y - 5); ctx.lineTo(x + i * 5 + sway, y - 1); ctx.stroke(); }
    // rising heat shimmer dots
    ctx.fillStyle = 'rgba(255,154,46,0.8)';
    ctx.beginPath(); ctx.arc(x - 6, y - 18 - (t * 6 % 10), 1.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + 7, y - 20 - (t * 5 % 10), 1.5, 0, Math.PI * 2); ctx.fill();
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
    hunger: Math.round(18 * factor),
    health: Math.round(4 * factor),
    stamina: Math.round(6 * factor),
    warmth: Math.round(6 * factor),
  };
}

export function roastWarmth(secondsSinceCooked) {
  if (secondsSinceCooked < 60) return 6;
  if (secondsSinceCooked < 300) return 3;
  return 0;
}
export function isSafeToEat(raw) { return !raw; }

