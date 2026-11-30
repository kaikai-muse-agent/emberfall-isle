// Emberfall Isle — Herb. Pale green leaves that knit wounds.
// Shape: herbPatch. Tier 1, the island's quiet medicine cabinet.

export const HERB = {
  id: 'herb',
  name: 'Mendleaf',
  plural: 'Herbs',
  color: '#7bc96f',
  shape: 'herbPatch',
  tier: 1,
  biomes: ['meadow', 'marsh', 'snow'],
  yield: { min: 1, max: 3 },
  respawnDays: 2,
  xp: 6,
  desc: 'Soft silver-green leaves. Chew one and a cut stops bleeding.',
  draw(ctx, x, y, t) {
    ctx.fillStyle = 'rgba(0,0,0,0.2)';
    ctx.beginPath();
    ctx.ellipse(x, y + 12, 12, 3.5, 0, 0, Math.PI * 2);
    ctx.fill();
    // five leaves radiating from a centre, each with a midrib
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i - 2) * 0.5;
      const sway = Math.sin(t * 1.5 + i * 1.1) * 1.8;
      const tipX = x + Math.cos(a) * 13 + sway;
      const tipY = y + 12 + Math.sin(a) * 13;
      const side = 0.35;
      const px = Math.cos(a + side) * 4.5;
      const py = Math.sin(a + side) * 4.5;
      const qx = Math.cos(a - side) * 4.5;
      const qy = Math.sin(a - side) * 4.5;
      ctx.beginPath();
      ctx.moveTo(x + px, y + 12 + py);
      ctx.quadraticCurveTo(x + Math.cos(a) * 8, y + 12 + Math.sin(a) * 8, tipX, tipY);
      ctx.quadraticCurveTo(x + Math.cos(a) * 8, y + 12 + Math.sin(a) * 8, x + qx, y + 12 + qy);
      ctx.closePath();
      ctx.fillStyle = i % 2 === 0 ? '#7bc96f' : '#9ed69a';
      ctx.fill();
      ctx.strokeStyle = '#2c4a22';
      ctx.lineWidth = 1;
      ctx.stroke();
      // midrib
      ctx.beginPath();
      ctx.moveTo(x, y + 12);
      ctx.lineTo(tipX, tipY);
      ctx.strokeStyle = '#4c8a38';
      ctx.stroke();
    }
    // pale flower buds in the middle
    ctx.fillStyle = '#e8f0f2';
    for (const [dx, dy] of [[-2, -1], [2, -1], [0, -4]]) {
      ctx.beginPath();
      ctx.arc(x + dx, y + 8 + dy, 1.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#6b7a6b';
      ctx.stroke();
    }
  },
};

export function gatherHerb(rng) {
  return HERB.yield.min + Math.floor(rng() * (HERB.yield.max - HERB.yield.min + 1));
}

// Two herbs brew one salve that restores 25 health.
export function salveRecipe() {
  return { herb: 2 };
}
