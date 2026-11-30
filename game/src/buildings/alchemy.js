// Alchemy Table — alembics, crystal dust and herb bundles. The late-game station:
// ember elixir, the drink that tastes like liquid dawn.
export const Alchemy = {
  id: 'alchemy',
  name: 'Alchemy Table',
  hp: 150,
  cost: { crystal: 2, herb: 6, wood: 4 },
  size: [1, 1],
  blocksMove: true,
  lightRadius: 50,
  warmthRadius: 0,
  desc: 'Alembics, crystal dust, herb bundles. Late-game craft: ember elixir and the stranger brews.',
  draw(ctx, x, y, t, level) {
    const glow = 0.6 + 0.4 * Math.sin(t * 2.5 + x);
    ctx.fillStyle = '#6b4a2f';
    ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = 1;
    ctx.fillRect(x - 18, y - 2, 36, 16); ctx.strokeRect(x - 18, y - 2, 36, 16);
    ctx.fillStyle = `rgba(90,200,250,${0.5 * glow})`;
    ctx.beginPath(); ctx.arc(x - 8, y - 10, 6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + 8, y - 12, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = `rgba(255,122,26,${0.5 * glow})`;
    ctx.beginPath(); ctx.arc(x, y - 8, 4, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#c9c9d1'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x - 8, y - 16); ctx.lineTo(x - 8, y - 10); ctx.moveTo(x + 8, y - 17); ctx.lineTo(x + 8, y - 12); ctx.stroke();
  },
};

export function brewSlots(level) { return 1 + level; }
