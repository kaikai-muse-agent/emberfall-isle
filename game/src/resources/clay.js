// Emberfall Isle — Clay. Wet red-brown earth from the marsh banks.
// Shape: rock (a low mound). Tier 2, the potter's gate to the cookpot.

function blob(ctx, cx, cy, rx, ry, fill) {
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = '#3a2415';
  ctx.lineWidth = 1;
  ctx.stroke();
}

export const CLAY = {
  id: 'clay',
  name: 'Marsh Clay',
  plural: 'Clay',
  color: '#a05a3c',
  shape: 'rock',
  tier: 2,
  biomes: ['marsh', 'meadow'],
  yield: { min: 2, max: 4 },
  respawnDays: 2,
  xp: 7,
  desc: 'Smooth red clay that holds a shape. Fire it and it holds soup.',
  draw(ctx, x, y, t) {
    const wet = 0.5 + 0.5 * Math.sin(t * 1.4 + y * 0.1);
    // damp ground ring
    blob(ctx, x, y + 12, 16, 5, '#42582f');
    // clay mound, three tones
    blob(ctx, x, y + 6, 14, 8, '#a05a3c');
    blob(ctx, x - 4, y + 3, 8, 5, '#c47b4a');
    blob(ctx, x + 5, y + 8, 7, 4, '#7a3f26');
    // finger-scoop dimples
    ctx.fillStyle = '#5e2f1a';
    ctx.beginPath();
    ctx.arc(x - 5, y + 4, 2.2, 0, Math.PI * 2);
    ctx.arc(x + 2, y + 7, 2.2, 0, Math.PI * 2);
    ctx.arc(x + 7, y + 3, 1.8, 0, Math.PI * 2);
    ctx.fill();
    // wet sheen
    ctx.fillStyle = `rgba(255,235,200,${0.15 + 0.3 * wet})`;
    ctx.beginPath();
    ctx.ellipse(x - 5, y + 1, 6, 2.5, -0.3, 0, Math.PI * 2);
    ctx.fill();
    // a cracked dry flake at the edge
    ctx.strokeStyle = '#5e2f1a';
    ctx.beginPath();
    ctx.moveTo(x + 11, y + 9);
    ctx.lineTo(x + 14, y + 6);
    ctx.lineTo(x + 16, y + 10);
    ctx.stroke();
  },
};

export function gatherClay(rng) {
  return CLAY.yield.min + Math.floor(rng() * (CLAY.yield.max - CLAY.yield.min + 1));
}

// Clay fires into one pot; pots are the cookpot station's fuel.
export function clayToPot(n) {
  return Math.floor(n / 3);
}

