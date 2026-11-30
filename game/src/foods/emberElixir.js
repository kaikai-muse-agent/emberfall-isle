// Ember Elixir — Emberfall Isle food. Eaten by Ash; spoilDays counts in-game days.
export const EmberElixir = {
  id: 'emberElixir',
  name: 'Ember Elixir',
  hunger: 4,
  health: 25,
  stamina: 20,
  warmth: 20,
  spoilDays: 30,
  buff: { stat: 'health', amount: 30, seconds: 240 },
  cookable: false,
  desc: 'A glowing ember-red tonic brewed at the alchemy bench. It knits wounds fast and warms Ash to the bone. Rare, precious, never wasted.',
  draw(ctx, x, y, t) {

    const pulse = 0.6 + Math.sin(t * 3) * 0.25;
    // glow halo
    const glow = ctx.createRadialGradient(x, y, 2, x, y, 24);
    glow.addColorStop(0, `rgba(255,122,26,${0.45 * pulse})`); glow.addColorStop(1, 'rgba(255,122,26,0)');
    ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(x, y, 24, 0, Math.PI * 2); ctx.fill();
    // flask neck
    ctx.fillStyle = '#b8c0cc';
    ctx.fillRect(x - 4, y - 18, 8, 8);
    ctx.strokeStyle = '#5a6a78'; ctx.lineWidth = 1; ctx.strokeRect(x - 4, y - 18, 8, 8);
    // cork
    ctx.fillStyle = '#c47b4a';
    ctx.fillRect(x - 4, y - 21, 8, 4);
    ctx.strokeStyle = '#6b3a1a'; ctx.strokeRect(x - 4, y - 21, 8, 4);
    // round flask body
    ctx.fillStyle = 'rgba(255,90,31,0.9)';
    ctx.beginPath(); ctx.arc(x, y + 2, 13, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#7a2a08'; ctx.lineWidth = 1; ctx.stroke();
    // liquid shine + bubbles rising
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    ctx.beginPath(); ctx.ellipse(x - 5, y - 3, 3, 5, -0.3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffd27a';
    const b1 = (t * 12) % 14;
    ctx.beginPath(); ctx.arc(x - 2, y + 10 - b1, 1.8, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + 4, y + 8 - ((t * 9 + 5) % 12), 1.4, 0, Math.PI * 2); ctx.fill();
    // ember fleck
    ctx.fillStyle = '#ff5a1f';
    ctx.beginPath(); ctx.arc(x + 1, y + 4, 2.4, 0, Math.PI * 2); ctx.fill();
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
    hunger: Math.round(4 * factor),
    health: Math.round(25 * factor),
    stamina: Math.round(20 * factor),
    warmth: Math.round(20 * factor),
  };
}

export function isRare() { return true; }
export function healOverSeconds() { return 240; }
export function brewStation() { return 'alchemy'; }

