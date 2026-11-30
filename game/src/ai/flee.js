// Emberfall Isle — flee step. Run directly away from the threat, with a
// zig-zag so the escape reads as panic, and steer back toward home ground.
// Grazers flee the player; wounded predators flee the same way.
const ZIGZAG_FREQ = 5.5;
const ZIGZAG_AMP = 0.45;
const SAFE_DIST = 260;
const HOME_PULL = 0.35;

export function fleeStep(c, player, world, dt) {
  if (!c || c.state === 'dead') return;
  if (c.state !== 'flee') c.state = 'flee';
  c.icon = '!';
  const dx = c.x - player.x;
  const dy = c.y - player.y;
  const d = Math.hypot(dx, dy);
  c.distToPlayer = d;
  // Safe at last: stop running, catch breath, head home.
  if (d > SAFE_DIST) {
    c.state = 'return';
    c.icon = null;
    c.moving = false;
    return;
  }
  // If the threat is on top of us, run in the facing direction, not nowhere.
  let ax = d > 0.5 ? dx / d : c.faceX || 1;
  let ay = d > 0.5 ? dy / d : c.faceY || 0;
  // Zig-zag: alternate sideways to shake a pursuer.
  c._fleeT = (c._fleeT || 0) + dt;
  const zag = Math.sin(c._fleeT * ZIGZAG_FREQ) * ZIGZAG_AMP;
  let mx = ax - ay * zag;
  let my = ay + ax * zag;
  // Gentle pull toward home so the animal does not flee off the map.
  const hx = c.homeX !== undefined ? c.homeX : c.x;
  const hy = c.homeY !== undefined ? c.homeY : c.y;
  const hdx = hx - c.x;
  const hdy = hy - c.y;
  const hd = Math.hypot(hdx, hdy);
  if (hd > 120) {
    mx += (hdx / hd) * HOME_PULL;
    my += (hdy / hd) * HOME_PULL;
  }
  const mLen = Math.hypot(mx, my) || 1;
  // Fleeing is the fastest gait: 120% of top speed, adrenaline included.
  const speed = (c.speed || 100) * 1.2;
  const step = speed * dt;
  c.x += (mx / mLen) * step;
  c.y += (my / mLen) * step;
  c.facing = mx >= 0 ? 1 : -1;
  c.faceX = mx / mLen;
  c.faceY = my / mLen;
  c.moving = true;
  c.panicked = true;
  c.walkPhase = (c.walkPhase || 0) + dt * 13;
  // Stay on the island; bounce off the edge back toward the middle.
  if (world && world.width) {
    if (c.x < 20) c.x = 20;
    if (c.x > world.width - 20) c.x = world.width - 20;
  }
  if (world && world.height) {
    if (c.y < 20) c.y = 20;
    if (c.y > world.height - 20) c.y = world.height - 20;
  }
  // A grazer that recovers health mid-flight stops sooner than a wounded one.
  if (c.maxHp && c.hp > c.maxHp * 0.6 && d > 160) {
    c.panicked = false;
    c.state = 'return';
    c.icon = null;
  }
}
