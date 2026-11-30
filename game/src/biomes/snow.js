// Emberfall Isle — Pale Summit. High cold ground under open sky.
// drawGround paints one 48px tile: snow, ice sparkle, wind streaks.

function hash(x, y, seed) {
  let h = (x * 374761393 + y * 668265263 + seed * 974634211) | 0;
  h = (h ^ (h >> 13)) | 0;
  h = Math.imul(h, 1274126177);
  return ((h ^ (h >> 16)) >>> 0) / 4294967295;
}

export const SNOW = {
  id: 'snow',
  name: 'Pale Summit',
  ground: '#e8f0f2',
  groundDark: '#b9cdd6',
  accent: '#5ac8fa',
  tempMod: -6,
  resources: ['stone', 'flint', 'ironOre', 'crystal', 'herb', 'hide'],
  creatures: ['grazer', 'predator'],
  hazard: 'freezing',
  desc: 'High cold ground. Warmth drains fast; crystal and iron hide here.',
  drawGround(ctx, x, y, t, seed) {
    ctx.fillStyle = '#e8f0f2';
    ctx.fillRect(x, y, 48, 48);
    // blue-grey drifts
    for (let i = 0; i < 5; i++) {
      const px = x + hash(i, 3, seed) * 44;
      const py = y + hash(i, 7, seed) * 44;
      ctx.fillStyle = 'rgba(185,205,214,0.7)';
      ctx.beginPath();
      ctx.ellipse(px, py, 7 + hash(i, 11, seed) * 6, 4 + hash(i, 13, seed) * 3, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    // wind streaks
    ctx.strokeStyle = 'rgba(255,255,255,0.8)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 6; i++) {
      const sx = x + hash(i, 1, seed) * 40;
      const sy = y + 4 + hash(i, 5, seed) * 40;
      const len = 6 + hash(i, 9, seed) * 6;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(sx + len, sy + 1);
      ctx.stroke();
    }
    // ice sparkle that twinkles with time
    for (let i = 0; i < 8; i++) {
      const gx = x + 3 + hash(i, 21, seed) * 42;
      const gy = y + 3 + hash(i, 23, seed) * 42;
      const tw = 0.4 + 0.6 * Math.abs(Math.sin(t * 2 + i * 1.7));
      ctx.fillStyle = `rgba(255,255,255,${tw})`;
      ctx.fillRect(gx, gy, 1.5, 1.5);
    }
    // exposed rock poking through
    if (hash(7, 7, seed) > 0.5) {
      ctx.fillStyle = '#8d8d94';
      ctx.beginPath();
      ctx.ellipse(x + 12 + hash(3, 3, seed) * 24, y + 12 + hash(4, 4, seed) * 24, 5, 3.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#5f5f66';
      ctx.stroke();
    }
  },
};

// Freezing ground: warmth drains hard without fire or warm gear.
export function warmthDrain() { return 2.2; }
export function moveSpeedMod() { return 0.9; }
