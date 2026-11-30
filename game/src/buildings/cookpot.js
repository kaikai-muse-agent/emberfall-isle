// Cookpot — an iron pot on a tripod over the fire. Raw food is a gamble;
// the cookpot turns it into meals that heal, warm and last.
export const Cookpot = {
  id: 'cookpot',
  name: 'Cookpot',
  hp: 120,
  cost: { stone: 4, clay: 2, ironOre: 1 },
  size: [1, 1],
  blocksMove: false,
  lightRadius: 40,
  warmthRadius: 70,
  desc: 'An iron pot on a tripod. Stew bubbles, hunger ends, and the night smells like dinner.',
  draw(ctx, x, y, t, level) {
    const bub = Math.sin(t * 3 + x) * 2;
    ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x - 14, y - 14); ctx.lineTo(x - 18, y + 12); ctx.moveTo(x + 14, y - 14); ctx.lineTo(x + 18, y + 12); ctx.stroke();
    ctx.fillStyle = '#2f2f36';
    ctx.strokeStyle = '#16161a'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.ellipse(x, y, 16, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#c47b4a';
    ctx.beginPath(); ctx.ellipse(x, y - 2 + bub * 0.3, 12, 5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    ctx.beginPath(); ctx.arc(x - 4, y - 8 + bub, 2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + 5, y - 11 + bub, 2.5, 0, Math.PI * 2); ctx.fill();
  },
};

export function cookSlots(level) { return 1 + level; }
