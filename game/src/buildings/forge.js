// Forge — where ingots become tools. Anvil, quench barrel, hammer rack.
// Unlocks the copper axe and everything harder that follows it.
export const Forge = {
  id: 'forge',
  name: 'Forge',
  hp: 260,
  cost: { stone: 8, copperOre: 4, wood: 4 },
  size: [1, 1],
  blocksMove: true,
  lightRadius: 70,
  warmthRadius: 100,
  desc: 'An anvil, a quench barrel and a hammer that has outlived three owners. Ingots go in; tools come out.',
  draw(ctx, x, y, t, level) {
    const flick = 0.85 + 0.15 * Math.sin(t * 4 + x);
    ctx.fillStyle = '#7a5a3a';
    ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = 1;
    ctx.fillRect(x - 20, y - 6, 40, 20); ctx.strokeRect(x - 20, y - 6, 40, 20);
    ctx.fillStyle = '#3f3f46';
    ctx.beginPath(); ctx.moveTo(x - 14, y - 6); ctx.lineTo(x + 14, y - 6); ctx.lineTo(x + 8, y - 14); ctx.lineTo(x - 8, y - 14); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = `rgba(255,122,26,${0.6 * flick})`;
    ctx.beginPath(); ctx.arc(x + 14, y - 2, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#5ac8fa';
    ctx.fillRect(x - 18, y + 2, 8, 10);
    ctx.strokeStyle = '#2a2a30';
    ctx.beginPath(); ctx.moveTo(x - 2, y - 14); ctx.lineTo(x + 2, y - 20); ctx.stroke();
  },
};

export function forgeTier(level) { return level >= 2 ? 'iron' : 'copper'; }
