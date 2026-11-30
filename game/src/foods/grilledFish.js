// Grilled Shore Fish — Emberfall Isle food. Eaten by Ash; spoilDays counts in-game days.
export const GrilledFish = {
  id: 'grilledFish',
  name: 'Grilled Shore Fish',
  hunger: 26,
  health: 6,
  stamina: 10,
  warmth: 8,
  spoilDays: 2,
  buff: { stat: 'stamina', amount: 15, seconds: 120 },
  cookable: false,
  desc: 'A silvery shore fish grilled whole on a stick. Crisp skin, soft flesh, and enough stamina to carry Ash through a long climb.',
  draw(ctx, x, y, t) {

    const wag = Math.sin(t * 3) * 2;
    // skewer stick
    ctx.strokeStyle = '#8a5a2b'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x - 20, y + 8); ctx.lineTo(x + 20, y - 6); ctx.stroke();
    // fish body: tapered ellipse
    ctx.fillStyle = '#c8d4de';
    ctx.beginPath(); ctx.ellipse(x, y, 15, 7, -0.2, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#5a6a78'; ctx.lineWidth = 1; ctx.stroke();
    // belly shading
    ctx.fillStyle = '#e8f0f2';
    ctx.beginPath(); ctx.ellipse(x + 1, y + 3, 11, 3.5, -0.2, 0, Math.PI * 2); ctx.fill();
    // tail fin
    ctx.fillStyle = '#9fb2c0';
    ctx.beginPath(); ctx.moveTo(x - 14, y - 1); ctx.lineTo(x - 22, y - 7 + wag); ctx.lineTo(x - 22, y + 5 + wag); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#5a6a78'; ctx.stroke();
    // dorsal fin
    ctx.fillStyle = '#8fa2b2';
    ctx.beginPath(); ctx.moveTo(x - 4, y - 6); ctx.lineTo(x + 2, y - 12); ctx.lineTo(x + 7, y - 6); ctx.closePath(); ctx.fill();
    // grill marks
    ctx.strokeStyle = '#6b4a22'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x - 6, y - 5); ctx.lineTo(x - 2, y + 4); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 2, y - 6); ctx.lineTo(x + 6, y + 3); ctx.stroke();
    // eye
    ctx.fillStyle = '#101a33'; ctx.beginPath(); ctx.arc(x + 10, y - 2, 1.8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x + 10.6, y - 2.6, 0.7, 0, Math.PI * 2); ctx.fill();
    // steam curls
    ctx.strokeStyle = 'rgba(232,240,242,0.7)'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(x - 4, y - 12); ctx.quadraticCurveTo(x - 2, y - 18 - (t * 4 % 6), x - 5, y - 22); ctx.stroke();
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
    hunger: Math.round(26 * factor),
    health: Math.round(6 * factor),
    stamina: Math.round(10 * factor),
    warmth: Math.round(8 * factor),
  };
}

export function staminaBuffSeconds() { return 120; }
export function grillQuality(charLevel) {
  if (charLevel < 2) return 'underdone';
  if (charLevel <= 6) return 'perfect';
  return 'burnt';
}

