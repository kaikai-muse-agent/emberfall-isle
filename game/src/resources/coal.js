// Emberfall Isle — Coal. Black seams that burn long and hot.
// Shape: rock. Tier 2, the furnace's best friend.

function poly(ctx, pts, fill) {
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = '#14141a';
  ctx.lineWidth = 1;
  ctx.stroke();
}

export const COAL = {
  id: 'coal',
  name: 'Coal Seam',
  plural: 'Coal',
  color: '#2e2e33',
  shape: 'rock',
  tier: 2,
  biomes: ['scorched', 'forest'],
  yield: { min: 2, max: 4 },
  respawnDays: 4,
  xp: 8,
  desc: 'Glossy black seams in the burnt ground. One lump keeps a fire all night.',
  draw(ctx, x, y, t) {
    const ember = 0.5 + 0.5 * Math.sin(t * 2.4 + y);
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    ctx.beginPath();
    ctx.ellipse(x, y + 13, 14, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    // host rock
    poly(ctx, [
      [x - 14, y + 11], [x - 12, y - 4], [x - 4, y - 12],
      [x + 8, y - 11], [x + 13, y - 1], [x + 11, y + 11],
    ], '#5f5f66');
    // coal lumps: near-black with a glossy facet
    const lumps = [
      { cx: -6, cy: -4, r: 4.5 }, { cx: 3, cy: 0, r: 4 }, { cx: 0, cy: -9, r: 3.2 },
      { cx: -10, cy: 5, r: 3 }, { cx: 8, cy: 6, r: 3 },
    ];
    for (const L of lumps) {
      ctx.beginPath();
      ctx.arc(x + L.cx, y + L.cy, L.r, 0, Math.PI * 2);
      ctx.fillStyle = '#232328';
      ctx.fill();
      ctx.strokeStyle = '#0c0c10';
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x + L.cx - 1.2, y + L.cy - 1.2, L.r * 0.4, 0, Math.PI * 2);
      ctx.fillStyle = '#4a4a52';
      ctx.fill();
    }
    // a hot ember crack glowing between lumps
    ctx.strokeStyle = `rgba(255,122,26,${0.35 + 0.5 * ember})`;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x - 6, y - 4);
    ctx.lineTo(x, y - 9);
    ctx.lineTo(x + 3, y);
    ctx.stroke();
  },
};

export function gatherCoal(rng) {
  return COAL.yield.min + Math.floor(rng() * (COAL.yield.max - COAL.yield.min + 1));
}

// One coal keeps the campfire burning for a full night segment.
export function burnSeconds() {
  return 240;
}
