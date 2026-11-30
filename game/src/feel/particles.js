// Particles — a small fixed pool for embers, leaves, sparks,
// splashes and smoke. No allocation in the hot loop: dead slots
// are reused, and the pool caps itself at 256 live particles.
const MAX_PARTICLES = 256;

function makeParticle() {
  return {
    alive: false, x: 0, y: 0, vx: 0, vy: 0,
    life: 0, maxLife: 1, size: 3, color: '#ffffff',
    gravity: 0, drag: 0, shape: 'dot', rot: 0, vr: 0,
  };
}

export class ParticlePool {
  constructor(max) {
    this.max = max || MAX_PARTICLES;
    this.items = [];
    for (let i = 0; i < this.max; i++) this.items.push(makeParticle());
    this.count = 0;
  }

  spawn(x, y, o) {
    const opts = o || {};
    for (let i = 0; i < this.items.length; i++) {
      const p = this.items[i];
      if (p.alive) continue;
      p.alive = true;
      p.x = x || 0;
      p.y = y || 0;
      p.vx = opts.vx || 0;
      p.vy = opts.vy || 0;
      p.life = 0;
      p.maxLife = opts.life || 0.8;
      p.size = opts.size || 3;
      p.color = opts.color || '#ffffff';
      p.gravity = opts.gravity || 0;
      p.drag = opts.drag || 0;
      p.shape = opts.shape || 'dot';
      p.rot = opts.rot || 0;
      p.vr = opts.vr || 0;
      this.count++;
      return p;
    }
    return null;
  }

  burst(x, y, color, n) {
    const total = n || 12;
    for (let i = 0; i < total; i++) {
      const angle = (i / total) * Math.PI * 2;
      const speed = 40 + (i % 5) * 18;
      this.spawn(x, y, {
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 20,
        life: 0.5 + (i % 4) * 0.12,
        size: 2 + (i % 3),
        color: color || '#ff9a2e',
        gravity: 160,
        drag: 1.2,
      });
    }
  }

  embers(x, y, n) {
    for (let i = 0; i < (n || 6); i++) {
      this.spawn(x + (i % 3) * 6 - 6, y, {
        vx: (i % 2 === 0 ? -1 : 1) * 8,
        vy: -28 - (i % 4) * 8,
        life: 0.9 + (i % 3) * 0.2,
        size: 2 + (i % 2),
        color: i % 2 ? '#ff9a2e' : '#ffb347',
        gravity: -12,
      });
    }
  }

  leaves(x, y, n) {
    for (let i = 0; i < (n || 8); i++) {
      this.spawn(x, y, {
        vx: 18 + (i % 4) * 6,
        vy: 12 + (i % 3) * 8,
        life: 1.1,
        size: 3,
        color: i % 2 ? '#6fae4e' : '#4c8a38',
        shape: 'leaf',
        rot: i * 0.7,
        vr: 2,
      });
    }
  }

  update(dt) {
    const step = dt || 0;
    this.count = 0;
    for (const p of this.items) {
      if (!p.alive) continue;
      p.life += step;
      if (p.life >= p.maxLife) {
        p.alive = false;
        continue;
      }
      const dragK = 1 - Math.min(0.9, (p.drag || 0) * step);
      p.vx *= dragK;
      p.vy *= dragK;
      p.vy += (p.gravity || 0) * step;
      p.x += p.vx * step;
      p.y += p.vy * step;
      p.rot += (p.vr || 0) * step;
      this.count++;
    }
  }

  draw(ctx) {
    if (!ctx) return;
    for (const p of this.items) {
      if (!p.alive) continue;
      const k = 1 - p.life / p.maxLife;
      ctx.globalAlpha = Math.max(0, Math.min(1, k));
      ctx.fillStyle = p.color;
      if (p.shape === 'leaf') {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        ctx.restore();
      } else if (p.shape === 'spark') {
        ctx.fillRect(p.x - p.size / 2, p.y - 1, p.size, 2);
        ctx.fillRect(p.x - 1, p.y - p.size / 2, 2, p.size);
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(0.5, p.size * k), 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  }

  clear() {
    for (const p of this.items) p.alive = false;
    this.count = 0;
  }
}

