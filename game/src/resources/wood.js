// Emberfall Isle — Wood. Tall island pine with a full crown.
// Shape: tree. Tier 1, everywhere a forest or meadow grows.

function shade(ctx, x, y, w, h, c1, c2) {
  const g = ctx.createLinearGradient(x, y, x + w, y + h);
  g.addColorStop(0, c1);
  g.addColorStop(1, c2);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
}

function outlinePath(ctx) {
  ctx.strokeStyle = '#241a10';
  ctx.lineWidth = 1;
  ctx.stroke();
}

export const WOOD = {
  id: 'wood',
  name: 'Island Pine',
  plural: 'Wood',
  color: '#8a5a2b',
  shape: 'tree',
  tier: 1,
  biomes: ['meadow', 'forest'],
  yield: { min: 2, max: 4 },
  respawnDays: 2,
  xp: 5,
  desc: 'A straight pine with resin-sweet bark. Three chops and it falls.',
  draw(ctx, x, y, t) {
    const sway = Math.sin(t * 1.2 + x * 0.05) * 1.5;
    // shadow
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.beginPath();
    ctx.ellipse(x, y + 20, 12, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    // trunk: three-tone bark
    shade(ctx, x - 3, y + 2, 6, 18, '#a06a33', '#5e3a17');
    ctx.fillStyle = '#c98d4e';
    ctx.fillRect(x - 3, y + 2, 2, 18);
    ctx.strokeStyle = '#241a10';
    ctx.strokeRect(x - 3, y + 2, 6, 18);
    // crown: three stacked triangles, light on the left
    const layers = [
      { w: 26, top: -22, base: -6 },
      { w: 20, top: -30, base: -14 },
      { w: 13, top: -37, base: -21 },
    ];
    for (const L of layers) {
      ctx.beginPath();
      ctx.moveTo(x + sway, y + L.top);
      ctx.lineTo(x - L.w / 2, y + L.base);
      ctx.lineTo(x + L.w / 2, y + L.base);
      ctx.closePath();
      ctx.fillStyle = '#2f6b2a';
      ctx.fill();
      outlinePath(ctx);
      ctx.beginPath();
      ctx.moveTo(x + sway, y + L.top);
      ctx.lineTo(x - L.w / 2, y + L.base);
      ctx.lineTo(x, y + L.base);
      ctx.closePath();
      ctx.fillStyle = '#4c8a38';
      ctx.fill();
    }
    // pine cones
    ctx.fillStyle = '#5e3a17';
    ctx.beginPath();
    ctx.arc(x - 5, y - 8, 2, 0, Math.PI * 2);
    ctx.arc(x + 6, y - 12, 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#241a10';
    ctx.stroke();
  },
};

// Roll the chop yield with the caller's seeded rng.
export function gatherWood(rng) {
  return WOOD.yield.min + Math.floor(rng() * (WOOD.yield.max - WOOD.yield.min + 1));
}

// Chops needed before the tree falls (stone axe = 3, hand = 5).
export function chopsNeeded(tool) {
  return tool === 'stoneAxe' ? 3 : tool === 'ironAxe' ? 2 : 5;
}

