// Emberfall Isle — Hide. A shed pelt left on the grass.
// Shape: hideTuft. Tier 2, leather's first step.

export const HIDE = {
  id: 'hide',
  name: 'Shed Pelt',
  plural: 'Hides',
  color: '#a9805a',
  shape: 'hideTuft',
  tier: 2,
  biomes: ['meadow', 'forest', 'snow'],
  yield: { min: 1, max: 2 },
  respawnDays: 3,
  xp: 9,
  desc: 'A soft pelt shed by a grazer. Scrape it, cure it, wear it.',
  draw(ctx, x, y, t) {
    const breathe = Math.sin(t * 1.3) * 1;
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.beginPath();
    ctx.ellipse(x, y + 13, 14, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    // pelt: irregular hide shape, three tones
    ctx.beginPath();
    ctx.moveTo(x - 13, y + 8);
    ctx.quadraticCurveTo(x - 15, y - 6, x - 6, y - 11 + breathe);
    ctx.quadraticCurveTo(x, y - 14, x + 7, y - 10);
    ctx.quadraticCurveTo(x + 14, y - 4, x + 12, y + 7);
    ctx.quadraticCurveTo(x + 4, y + 12, x - 5, y + 11);
    ctx.closePath();
    ctx.fillStyle = '#a9805a';
    ctx.fill();
    ctx.strokeStyle = '#5e3a17';
    ctx.lineWidth = 1;
    ctx.stroke();
    // darker inner hide
    ctx.beginPath();
    ctx.moveTo(x - 9, y + 6);
    ctx.quadraticCurveTo(x - 10, y - 4, x - 4, y - 8);
    ctx.quadraticCurveTo(x + 2, y - 10, x + 7, y - 6);
    ctx.quadraticCurveTo(x + 10, y + 0, x + 8, y + 5);
    ctx.quadraticCurveTo(x + 2, y + 9, x - 4, y + 8);
    ctx.closePath();
    ctx.fillStyle = '#c49a6e';
    ctx.fill();
    // fur tufts along the edge
    ctx.strokeStyle = '#8a5a2b';
    ctx.lineWidth = 1.5;
    for (const [dx, dy, a] of [[-12, -2, -0.9], [-8, -9, -0.4], [2, -11, 0.1], [11, -4, 0.7], [12, 5, 1.2]]) {
      ctx.beginPath();
      ctx.moveTo(x + dx, y + dy);
      ctx.lineTo(x + dx + Math.cos(a) * 4, y + dy + Math.sin(a) * 4);
      ctx.stroke();
    }
    // pale belly patch
    ctx.beginPath();
    ctx.ellipse(x - 1, y + 1, 5, 3.5, 0.2, 0, Math.PI * 2);
    ctx.fillStyle = '#e8d8b8';
    ctx.fill();
  },
};

export function gatherHide(rng) {
  return HIDE.yield.min + Math.floor(rng() * (HIDE.yield.max - HIDE.yield.min + 1));
}

// Two hides cure into one leather at the tannery.
export function leatherYield(n) {
  return Math.floor(n / 2);
}
