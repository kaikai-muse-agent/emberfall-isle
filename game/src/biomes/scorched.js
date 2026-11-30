// Emberfall Isle — Scorched Flats. Burnt ground around the ember vents.
// drawGround paints one 48px tile: ash, cracks, glowing seams.

function hash(x, y, seed) {
  let h = (x * 374761393 + y * 668265263 + seed * 974634211) | 0;
  h = (h ^ (h >> 13)) | 0;
  h = Math.imul(h, 1274126177);
  return ((h ^ (h >> 16)) >>> 0) / 4294967295;
}

export const SCORCHED = {
  id: 'scorched',
  name: 'Scorched Flats',
  ground: '#4a3a32',
  groundDark: '#332720',
  accent: '#ff7a1a',
  tempMod: +4,
  resources: ['stone', 'flint', 'coal', 'ironOre', 'crystal', 'bone', 'copperOre'],
  creatures: ['predator', 'nocturnal', 'boss'],
  hazard: 'ember heat',
  desc: 'Burnt ground near the ember vents. Coal, crystal and danger.',
  drawGround(ctx, x, y, t, seed) {
    ctx.fillStyle = '#4a3a32';
    ctx.fillRect(x, y, 48, 48);
    // ash drifts
    for (let i = 0; i < 5; i++) {
      const px = x + hash(i, 3, seed) * 44;
      const py = y + hash(i, 7, seed) * 44;
      ctx.fillStyle = 'rgba(51,39,32,0.7)';
      ctx.beginPath();
      ctx.ellipse(px, py, 6 + hash(i, 11, seed) * 5, 4 + hash(i, 13, seed) * 3, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    // pale ash flecks
    ctx.fillStyle = '#8d8d94';
    for (let i = 0; i < 7; i++) {
      const fx = x + 3 + hash(i, 21, seed) * 42;
      const fy = y + 3 + hash(i, 23, seed) * 42;
      ctx.fillRect(fx, fy, 1.5, 1.5);
    }
    // cracked earth: jagged dark lines
    ctx.strokeStyle = '#332720';
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 3; i++) {
      const cx = x + 4 + hash(i, 1, seed) * 36;
      const cy = y + 4 + hash(i, 5, seed) * 36;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + 6, cy + 4);
      ctx.lineTo(cx + 3, cy + 9);
      ctx.lineTo(cx + 9, cy + 12);
      ctx.stroke();
    }
    // a glowing ember seam pulsing with heat
    const pulse = 0.5 + 0.5 * Math.sin(t * 2 + seed);
    ctx.strokeStyle = `rgba(255,122,26,${0.35 + 0.45 * pulse})`;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x + 8 + hash(9, 9, seed) * 20, y + 30);
    ctx.lineTo(x + 20 + hash(8, 8, seed) * 12, y + 34);
    ctx.lineTo(x + 34, y + 30);
    ctx.stroke();
    // drifting ember mote
    ctx.fillStyle = `rgba(255,154,46,${0.5 + 0.4 * pulse})`;
    ctx.beginPath();
    ctx.arc(x + 24 + Math.sin(t * 0.7) * 3, y + 12, 1.6, 0, Math.PI * 2);
    ctx.fill();
  },
};

// Ember heat warms Ash but the ground itself is hostile at night.
export function warmthDrain() { return 0.7; }
export function nightDangerMod() { return 1.5; }
