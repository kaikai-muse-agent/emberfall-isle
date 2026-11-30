// Tannery — stretching frames and scraping knives. Hide stops being trash
// and becomes leather armor, packs and bedrolls.
export const Tannery = {
  id: 'tannery',
  name: 'Tannery Rack',
  hp: 140,
  cost: { wood: 6, hide: 2, fiber: 2 },
  size: [1, 1],
  blocksMove: true,
  lightRadius: 0,
  warmthRadius: 0,
  desc: 'A stretching frame and a scraping knife. Hide goes in stiff; leather comes out supple.',
  draw(ctx, x, y, t, level) {
    ctx.strokeStyle = '#5d4a36'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x - 16, y - 16); ctx.lineTo(x - 16, y + 14); ctx.moveTo(x + 16, y - 16); ctx.lineTo(x + 16, y + 14); ctx.moveTo(x - 16, y - 16); ctx.lineTo(x + 16, y - 16); ctx.stroke();
    ctx.fillStyle = '#c9a06a';
    ctx.strokeStyle = '#8a6a42'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x - 14, y - 12); ctx.lineTo(x + 14, y - 12); ctx.lineTo(x + 10, y + 10); ctx.lineTo(x - 10, y + 10); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(0,0,0,0.15)';
    ctx.beginPath(); ctx.ellipse(x, y + 2, 6, 4, 0, 0, Math.PI * 2); ctx.fill();
  },
};

export function tanTime(hide) { return 8; }
