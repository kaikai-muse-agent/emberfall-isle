// Emberfall Isle — Mushroom. Pale caps that glow faintly in the marsh.
// Shape: bush (a low cluster). Tier 2, food with a risky edge.

export const MUSHROOM = {
  id: 'mushroom',
  name: 'Glowcap',
  plural: 'Glowcaps',
  color: '#d8c9a3',
  shape: 'bush',
  tier: 2,
  biomes: ['marsh', 'forest'],
  yield: { min: 1, max: 3 },
  respawnDays: 2,
  xp: 7,
  desc: 'A pale cap that glows soft blue at night. Cook it well; raw it bites back.',
  draw(ctx, x, y, t) {
    const glow = 0.5 + 0.5 * Math.sin(t * 1.8);
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.beginPath();
    ctx.ellipse(x, y + 13, 13, 3.5, 0, 0, Math.PI * 2);
    ctx.fill();
    // soft glow halo under the caps
    ctx.fillStyle = `rgba(90,200,250,${0.08 + 0.1 * glow})`;
    ctx.beginPath();
    ctx.arc(x, y + 2, 16, 0, Math.PI * 2);
    ctx.fill();
    // three caps, tall centre, two small flanks
    const caps = [
      { dx: -10, h: 9, w: 11, stem: 8 },
      { dx: 0, h: 16, w: 15, stem: 12 },
      { dx: 10, h: 10, w: 11, stem: 9 },
    ];
    for (const c of caps) {
      // stem
      ctx.fillStyle = '#e8e0c8';
      ctx.fillRect(x + c.dx - 2, y + 13 - c.stem, 4, c.stem);
      ctx.strokeStyle = '#8a7a55';
      ctx.lineWidth = 1;
      ctx.strokeRect(x + c.dx - 2, y + 13 - c.stem, 4, c.stem);
      // cap dome
      ctx.beginPath();
      ctx.arc(x + c.dx, y + 13 - c.stem, c.w / 2, Math.PI, 0);
      ctx.closePath();
      ctx.fillStyle = '#d8c9a3';
      ctx.fill();
      ctx.strokeStyle = '#5e4a22';
      ctx.stroke();
      // darker cap rim
      ctx.beginPath();
      ctx.arc(x + c.dx, y + 13 - c.stem, c.w / 2, Math.PI, 0);
      ctx.strokeStyle = '#a08a55';
      ctx.lineWidth = 1;
      ctx.stroke();
      // glowing spots
      ctx.fillStyle = `rgba(90,200,250,${0.4 + 0.5 * glow})`;
      ctx.beginPath();
      ctx.arc(x + c.dx - 3, y + 13 - c.stem - 3, 1.4, 0, Math.PI * 2);
      ctx.arc(x + c.dx + 3, y + 13 - c.stem - 2, 1.4, 0, Math.PI * 2);
      ctx.fill();
    }
    // fallen spores drifting
    ctx.fillStyle = `rgba(180,220,255,${0.3 + 0.4 * glow})`;
    ctx.beginPath();
    ctx.arc(x - 13 + Math.sin(t) * 2, y - 2, 1.2, 0, Math.PI * 2);
    ctx.arc(x + 14 - Math.sin(t) * 2, y + 4, 1.2, 0, Math.PI * 2);
    ctx.fill();
  },
};

export function gatherMushroom(rng) {
  return MUSHROOM.yield.min + Math.floor(rng() * (MUSHROOM.yield.max - MUSHROOM.yield.min + 1));
}

// Raw glowcap: +10 hunger, -5 health. Cooked: +18 hunger, +5 health.
export function foodValue(cooked) {
  return cooked
    ? { hunger: 18, health: 5 }
    : { hunger: 10, health: -5 };
}
