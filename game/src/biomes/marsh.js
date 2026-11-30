// Emberfall Isle — Mire Marsh. Low wet ground under permanent fog.
// drawGround paints one 48px tile: mud, reeds, stagnant pools, bubbles.

function hash(x, y, seed) {
  let h = (x * 374761393 + y * 668265263 + seed * 974634211) | 0;
  h = (h ^ (h >> 13)) | 0;
  h = Math.imul(h, 1274126177);
  return ((h ^ (h >> 16)) >>> 0) / 4294967295;
}

export const MARSH = {
  id: 'marsh',
  name: 'Mire Marsh',
  ground: '#5d7a4a',
  groundDark: '#42582f',
  accent: '#7bc96f',
  tempMod: -2,
  resources: ['fiber', 'clay', 'herb', 'mushroom', 'bone'],
  creatures: ['ambient', 'nocturnal'],
  hazard: 'sinking mud',
  desc: 'Low wet ground. Clay, mushrooms and herbs; the fog never lifts.',
  drawGround(ctx, x, y, t, seed) {
    ctx.fillStyle = '#5d7a4a';
    ctx.fillRect(x, y, 48, 48);
    // stagnant pools
    for (let i = 0; i < 3; i++) {
      const px = x + 6 + hash(i, 3, seed) * 36;
      const py = y + 6 + hash(i, 7, seed) * 36;
      ctx.fillStyle = '#42582f';
      ctx.beginPath();
      ctx.ellipse(px, py, 7 + hash(i, 11, seed) * 4, 4 + hash(i, 13, seed) * 3, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(123,201,111,0.25)';
      ctx.beginPath();
      ctx.ellipse(px, py, 5, 2.5, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    // mud clods
    ctx.fillStyle = '#42582f';
    for (let i = 0; i < 6; i++) {
      const mx = x + 3 + hash(i, 21, seed) * 42;
      const my = y + 3 + hash(i, 23, seed) * 42;
      ctx.beginPath();
      ctx.arc(mx, my, 1.5 + hash(i, 25, seed) * 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
    // reed sprigs
    ctx.strokeStyle = '#7bc96f';
    ctx.lineWidth = 1;
    for (let i = 0; i < 8; i++) {
      const rx = x + 3 + hash(i, 1, seed) * 42;
      const ry = y + 4 + hash(i, 5, seed) * 40;
      const sway = Math.sin(t * 1.2 + i * 2) * 1.5;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx + sway, ry - 6);
      ctx.stroke();
    }
    // a bubble rising in a pool, on a slow loop
    const bt = (t * 0.25 + hash(1, 1, seed)) % 1;
    ctx.fillStyle = `rgba(232,240,242,${0.7 * (1 - bt)})`;
    ctx.beginPath();
    ctx.arc(x + 24, y + 30 - bt * 14, 1.5 + bt, 0, Math.PI * 2);
    ctx.fill();
  },
};

// Sinking mud slows Ash and chills the feet.
export function warmthDrain() { return 1.3; }
export function moveSpeedMod() { return 0.85; }
