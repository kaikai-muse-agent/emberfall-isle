// Furnace — smelts ore into ingots. The second rung of the crafting chain:
// raw ore in, workable metal out. Needs stone and clay; breathes heat.
export const Furnace = {
  id: 'furnace',
  name: 'Stone Furnace',
  hp: 220,
  cost: { stone: 10, clay: 4 },
  size: [1, 1],
  blocksMove: true,
  lightRadius: 60,
  warmthRadius: 90,
  desc: 'A stone furnace: feed it ore and coal and it answers with ingots. The heart of the Copper Age.',
  draw(ctx, x, y, t, level) {
    const flick = 0.85 + 0.15 * Math.sin(t * 5 + x);
    ctx.fillStyle = '#8d8d94';
    ctx.strokeStyle = '#3a3a40'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x - 18, y + 16); ctx.lineTo(x - 14, y - 14); ctx.lineTo(x + 14, y - 14); ctx.lineTo(x + 18, y + 16); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#6e6e75';
    ctx.fillRect(x - 14, y - 18, 28, 6);
    ctx.fillStyle = `rgba(255,122,26,${0.75 * flick})`;
    ctx.beginPath(); ctx.arc(x, y + 4, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffd23e';
    ctx.beginPath(); ctx.arc(x, y + 4, 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#4a4a52';
    ctx.fillRect(x - 6, y - 26, 12, 8);
  },
};

export function smeltTime(ore) { return ore === 'ironOre' ? 14 : 9; }
export function smeltOutput(ore) { return ore === 'ironOre' ? 'ironIngot' : 'copperIngot'; }
