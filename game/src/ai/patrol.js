// Emberfall Isle — patrol step. A creature wanders a small beat around its
// home, pauses to graze or sniff, and never strays far from where it lives.
const PAUSE_MIN = 0.8;
const PAUSE_MAX = 2.6;
const BEAT_RADIUS = 90;

function pickTarget(c, world) {
  const hx = c.homeX !== undefined ? c.homeX : c.x;
  const hy = c.homeY !== undefined ? c.homeY : c.y;
  const ang = (c._seed || 0.5) * Math.PI * 2 + (c._patrolTurns || 0) * 1.7;
  const r = BEAT_RADIUS * (0.35 + ((c._seed || 0.5) % 0.65));
  let tx = hx + Math.cos(ang) * r;
  let ty = hy + Math.sin(ang) * r;
  if (world && world.width) tx = Math.max(24, Math.min(world.width - 24, tx));
  if (world && world.height) ty = Math.max(24, Math.min(world.height - 24, ty));
  c._patrolTx = tx;
  c._patrolTy = ty;
  c._patrolTurns = (c._patrolTurns || 0) + 1;
  // Grazers pause longer; predators keep moving.
  c._pauseT = c.kind === 'grazer' ? PAUSE_MAX : PAUSE_MIN;
}

export function patrolStep(c, player, world, dt) {
  if (!c || c.state === 'dead') return;
  if (c.state !== 'patrol') c.state = 'patrol';
  c.icon = null;
  c._seed = c._seed !== undefined ? c._seed : ((c.id ? c.id.length : 3) * 0.37) % 1;
  // Pause timer: stand still, head down, graze or sniff.
  if (c._pauseT > 0) {
    c._pauseT -= dt;
    c.moving = false;
    c.grazing = c.kind === 'grazer';
    return;
  }
  c.grazing = false;
  if (c._patrolTx === undefined) pickTarget(c, world);
  const dx = c._patrolTx - c.x;
  const dy = c._patrolTy - c.y;
  const d = Math.hypot(dx, dy);
  if (d < 8) {
    pickTarget(c, world);
    // Half the time, stop and graze before the next leg.
    if ((c._patrolTurns || 0) % 2 === 0) c._pauseT = PAUSE_MIN + 0.7;
    return;
  }
  // Patrol at a stroll: 35% of top speed, so the walk reads as idle.
  const speed = (c.speed || 80) * 0.35;
  const step = Math.min(d, speed * dt);
  c.x += (dx / d) * step;
  c.y += (dy / d) * step;
  c.facing = dx >= 0 ? 1 : -1;
  c.moving = true;
  c.walkPhase = (c.walkPhase || 0) + dt * 6;
  // Never drift away from home: if pulled far off, turn back.
  const hx = c.homeX !== undefined ? c.homeX : c.x;
  const hy = c.homeY !== undefined ? c.homeY : c.y;
  if (Math.hypot(c.x - hx, c.y - hy) > BEAT_RADIUS * 1.6) {
    c._patrolTx = hx;
    c._patrolTy = hy;
  }
}
