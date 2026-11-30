// Emberfall Isle — Ashwood Forest. Dense pine, short sightlines.
// drawGround paints one 48px tile: needle litter, shade, pine cones.

function hash(x, y, seed) {
  let h = (x * 374761393 + y * 668265263 + seed * 974634211) | 0;
  h = (h ^ (h >> 13)) | 0;
  h = Math.imul(h, 1274126177);
  return ((h ^ (h >> 16)) >>> 0) / 4294967295;
}

export const FOREST = {
  id: 'forest',
  name: 'Ashwood Forest',
  ground: '#2f6b2a',
  groundDark: '#234f20',
  accent: '#8a5a2b',
  tempMod: -1,
  resources: ['wood', 'fiber', 'flint', 'copperOre', 'berryBush', 'mushroom', 'bone', 'hide'],
  creatures: ['grazer', 'predator', 'ambient'],
  hazard: 'low light',
  desc: 'Dense pine and oak; wood and fiber are plentiful, sightlines short.',
  drawGround(ctx, x, y, t, seed) {
    ctx.fillStyle = '#2f6b2a';
    ctx.fillRect(x, y, 48, 48);
    // deep shade patches under the canopy
    for (let i = 0; i < 4; i++) {
      const px = x + hash(i, 3, seed) * 44;
      const py = y + hash(i, 7, seed) * 44;
      ctx.fillStyle = 'rgba(35,79,32,0.65)';
      ctx.beginPath();
      ctx.ellipse(px, py, 8 + hash(i, 11, seed) * 6, 5 + hash(i, 13, seed) * 4, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    // fallen pine needles
    ctx.strokeStyle = '#8a5a2b';
    ctx.lineWidth = 1;
    for (let i = 0; i < 16; i++) {
      const nx = x + 2 + hash(i, 1, seed) * 44;
      const ny = y + 2 + hash(i, 5, seed) * 44;
      const a = hash(i, 9, seed) * Math.PI;
      ctx.beginPath();
      ctx.moveTo(nx, ny);
      ctx.lineTo(nx + Math.cos(a) * 4, ny + Math.sin(a) * 4);
      ctx.stroke();
    }
    // pine cones
    ctx.fillStyle = '#5e3a17';
    for (let i = 0; i < 3; i++) {
      if (hash(i, 31, seed) < 0.4) continue;
      const cx = x + 5 + hash(i, 33, seed) * 38;
      const cy = y + 5 + hash(i, 35, seed) * 38;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 2.5, 3.5, hash(i, 37, seed) * 0.8, 0, Math.PI * 2);
      ctx.fill();
    }
    // a shaft of light that drifts slowly
    const lx = x + 10 + (Math.sin(t * 0.2 + seed) * 0.5 + 0.5) * 28;
    ctx.fillStyle = 'rgba(255,240,180,0.10)';
    ctx.beginPath();
    ctx.moveTo(lx - 4, y);
    ctx.lineTo(lx + 4, y);
    ctx.lineTo(lx + 8, y + 48);
    ctx.lineTo(lx, y + 48);
    ctx.closePath();
    ctx.fill();
  },
};

// Forest shade cools slightly and hides stalkers until closer.
export function warmthDrain() { return 1.1; }
export function aggroRangeMod() { return 0.8; }
