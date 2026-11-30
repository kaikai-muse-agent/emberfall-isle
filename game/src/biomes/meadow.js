// Emberfall Isle — Ember Meadow. Open grass, the landing ground.
// drawGround paints one 48px tile: grass base, blades, clover flecks.

function hash(x, y, seed) {
  let h = (x * 374761393 + y * 668265263 + seed * 974634211) | 0;
  h = (h ^ (h >> 13)) | 0;
  h = Math.imul(h, 1274126177);
  return ((h ^ (h >> 16)) >>> 0) / 4294967295;
}

export const MEADOW = {
  id: 'meadow',
  name: 'Ember Meadow',
  ground: '#6fae4e',
  groundDark: '#4c8a38',
  accent: '#d8c9a3',
  tempMod: 0,
  resources: ['wood', 'stone', 'fiber', 'berryBush', 'herb', 'hide'],
  creatures: ['grazer', 'ambient'],
  hazard: 'none',
  desc: 'Open grass where Ash first lands. Gentle, forgiving, full of berries.',
  drawGround(ctx, x, y, t, seed) {
    ctx.fillStyle = '#6fae4e';
    ctx.fillRect(x, y, 48, 48);
    // darker patches
    for (let i = 0; i < 5; i++) {
      const px = x + hash(i, 3, seed) * 44;
      const py = y + hash(i, 7, seed) * 44;
      ctx.fillStyle = 'rgba(76,138,56,0.5)';
      ctx.beginPath();
      ctx.ellipse(px, py, 6 + hash(i, 11, seed) * 5, 4 + hash(i, 13, seed) * 3, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    // grass blades, swaying with time
    ctx.strokeStyle = '#4c8a38';
    ctx.lineWidth = 1;
    for (let i = 0; i < 14; i++) {
      const bx = x + 3 + hash(i, 1, seed) * 42;
      const by = y + 4 + hash(i, 5, seed) * 40;
      const sway = Math.sin(t * 1.5 + i) * 1.5;
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.lineTo(bx + sway, by - 5 - hash(i, 9, seed) * 3);
      ctx.stroke();
    }
    // pale clover flecks
    ctx.fillStyle = '#d8e8a3';
    for (let i = 0; i < 4; i++) {
      const fx = x + 4 + hash(i, 21, seed) * 40;
      const fy = y + 4 + hash(i, 23, seed) * 40;
      ctx.beginPath();
      ctx.arc(fx, fy, 1.4, 0, Math.PI * 2);
      ctx.fill();
    }
    // a tiny emberberry sprout now and then
    if (hash(99, 99, seed) > 0.7) {
      ctx.fillStyle = '#e5484d';
      ctx.beginPath();
      ctx.arc(x + 24, y + 24, 2, 0, Math.PI * 2);
      ctx.fill();
    }
  },
};

// Meadow tiles never chill Ash; warmth drain stays at base rate.
export function warmthDrain() { return 1.0; }

// Berries and fiber regrow fastest here.
export function regrowBonus(resourceId) {
  return resourceId === 'berryBush' || resourceId === 'fiber' ? 0.5 : 1.0;
}
