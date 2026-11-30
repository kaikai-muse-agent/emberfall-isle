// Emberfall Isle — Fiber. Tough reed grass for cordage.
// Shape: herbPatch. Tier 1, the quiet backbone of every early craft.

export const FIBER = {
  id: 'fiber',
  name: 'Reed Grass',
  plural: 'Fiber',
  color: '#7bc96f',
  shape: 'herbPatch',
  tier: 1,
  biomes: ['meadow', 'marsh'],
  yield: { min: 2, max: 5 },
  respawnDays: 1,
  xp: 3,
  desc: 'Tall reeds with fibres like twine. Cut, twist, and you have rope.',
  draw(ctx, x, y, t) {
    // shadow
    ctx.fillStyle = 'rgba(0,0,0,0.2)';
    ctx.beginPath();
    ctx.ellipse(x, y + 14, 13, 3.5, 0, 0, Math.PI * 2);
    ctx.fill();
    // seven blades, each swaying on its own phase
    const blades = [
      { dx: -12, h: 22, lean: -6, c: '#5da24e' },
      { dx: -8, h: 30, lean: -3, c: '#7bc96f' },
      { dx: -4, h: 26, lean: -1, c: '#4c8a38' },
      { dx: 0, h: 34, lean: 0, c: '#8fd07f' },
      { dx: 4, h: 27, lean: 2, c: '#7bc96f' },
      { dx: 8, h: 31, lean: 4, c: '#5da24e' },
      { dx: 12, h: 23, lean: 6, c: '#4c8a38' },
    ];
    for (let i = 0; i < blades.length; i++) {
      const b = blades[i];
      const sway = Math.sin(t * 1.6 + i * 0.9) * 2.5;
      const tipX = x + b.dx + b.lean + sway;
      const tipY = y + 14 - b.h;
      ctx.beginPath();
      ctx.moveTo(x + b.dx - 2, y + 14);
      ctx.quadraticCurveTo(x + b.dx + sway * 0.5, y + 14 - b.h * 0.6, tipX, tipY);
      ctx.quadraticCurveTo(x + b.dx + sway * 0.5 + 1.5, y + 14 - b.h * 0.5, x + b.dx + 2, y + 14);
      ctx.closePath();
      ctx.fillStyle = b.c;
      ctx.fill();
      ctx.strokeStyle = '#2c4a22';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    // seed heads on the tallest blades
    ctx.fillStyle = '#d8c9a3';
    for (const [dx, h] of [[-8, 30], [0, 34], [8, 31]]) {
      const sway = Math.sin(t * 1.6) * 2;
      ctx.beginPath();
      ctx.ellipse(x + dx + sway, y + 14 - h - 2, 2, 4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#6b5a33';
      ctx.stroke();
    }
  },
};

export function gatherFiber(rng) {
  return FIBER.yield.min + Math.floor(rng() * (FIBER.yield.max - FIBER.yield.min + 1));
}

// Three fiber twist into one rope; rope is the gate for the workbench.
export function fiberToRope(n) {
  return Math.floor(n / 3);
}

