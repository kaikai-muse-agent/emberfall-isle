// Emberfall Isle — chase step. Full-speed pursuit with a little weaving so
// the run reads as hunting, not sliding on rails. Stops short of the target
// and gives up far from home, so a chase is a commitment, not a forever run.
const WEAVE_FREQ = 2.4;
const WEAVE_AMP = 0.35;
const STOP_DIST = 24;
const GIVE_UP_HOME_DIST = 520;
const STAMINA_DRAIN = 6;

export function chaseStep(c, player, world, dt) {
  if (!c || c.state === 'dead') return;
  if (c.state !== 'chase') c.state = 'chase';
  c.icon = '!';
  const dx = player.x - c.x;
  const dy = player.y - c.y;
  const d = Math.hypot(dx, dy);
  c.distToPlayer = d;
  if (d < 0.5) return;
  // Inside striking distance the FSM takes over into attack.
  if (d <= STOP_DIST) {
    c.state = 'attack';
    c.moving = false;
    return;
  }
  // Sprinting costs stamina; a winded hunter slows and may drop the chase.
  if (c.stamina !== undefined) {
    c.stamina = Math.max(0, c.stamina - STAMINA_DRAIN * dt);
    if (c.stamina <= 0 && c.kind !== 'boss') {
      c.state = 'return';
      c.icon = null;
      c.moving = false;
      return;
    }
  }
  // Weave perpendicular to the pursuit line; predators cut corners.
  c._chaseT = (c._chaseT || 0) + dt;
  const weave = Math.sin(c._chaseT * WEAVE_FREQ) * WEAVE_AMP;
  const nx = dx / d;
  const ny = dy / d;
  const mx = nx - ny * weave;
  const my = ny + nx * weave;
  const mLen = Math.hypot(mx, my) || 1;
  const speed = c.speed || 120;
  // Tired creatures slow down: below half stamina, lose a third of speed.
  const tired = c.stamina !== undefined && c.stamina < 30;
  // Bosses never tire; grazers in flight are faster than their patrol walk.
  const step = speed * (c.kind === 'boss' ? 1 : tired ? 0.66 : 1) * dt;
  c.x += (mx / mLen) * step;
  c.y += (my / mLen) * step;
  c.facing = dx >= 0 ? 1 : -1;
  c.faceX = nx;
  c.faceY = ny;
  c.moving = true;
  c.walkPhase = (c.walkPhase || 0) + dt * 11;
  // Remember where the prey was seen, in case line of sight is lost.
  c.lastSeenX = player.x;
  c.lastSeenY = player.y;
  c.lastSeenT = 0;
  // Clamp to the world so a chase never runs off the island edge.
  if (world && world.width) c.x = Math.max(16, Math.min(world.width - 16, c.x));
  if (world && world.height) c.y = Math.max(16, Math.min(world.height - 16, c.y));
  // Lose the trail far from home: very old chases give up on their own.
  const hx = c.homeX !== undefined ? c.homeX : c.x;
  const hy = c.homeY !== undefined ? c.homeY : c.y;
  if (Math.hypot(c.x - hx, c.y - hy) > GIVE_UP_HOME_DIST && c.kind !== 'boss') {
    c.state = 'return';
    c.icon = null;
  }
}
