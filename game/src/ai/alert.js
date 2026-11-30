// Emberfall Isle — alert step. The creature has noticed something: it stops,
// turns toward the sound, and decides whether to chase, flee, or ignore it.
// Alert is a thinking state, not a pause: the head sweeps, the ears work,
// and the creature remembers where it last saw the player.
const ALERT_HOLD = 0.9;
const SCAN_SWEEP = 0.6;

export function alertStep(c, player, world, dt) {
  if (!c || c.state === 'dead') return;
  if (c.state !== 'alert') c.state = 'alert';
  c.icon = '?';
  c.moving = false;
  c._alertT = (c._alertT || 0) + dt;
  // Face the player while deciding.
  const dx = player.x - c.x;
  const dy = player.y - c.y;
  const d = Math.hypot(dx, dy);
  c.distToPlayer = d;
  if (d > 0.5) {
    c.facing = dx >= 0 ? 1 : -1;
    c.faceX = dx / d;
    c.faceY = dy / d;
  }
  // Head sweep: look left and right while listening, so the pose reads.
  c._scanT = (c._scanT || 0) + dt;
  const sweep = Math.sin(c._scanT * 2.2) * SCAN_SWEEP;
  c.lookOffset = sweep;
  // Ears up, head up: a visible listening pose for the renderer.
  c.listening = true;
  c.grazing = false;
  // Remember the last seen position; other systems use it to investigate.
  if (d < (c.aggroRange || 120) * 1.2) {
    c.lastSeenX = player.x;
    c.lastSeenY = player.y;
    c.lastSeenT = 0;
  } else if (c.lastSeenT !== undefined) {
    c.lastSeenT += dt;
  }
  // A grazer that is cornered close will bolt without waiting out the hold.
  if (c.kind === 'grazer' && d < 55) {
    c._alertT = 0;
    c._scanT = 0;
    c.listening = false;
    c.state = 'flee';
    c.icon = '!';
    return;
  }
  // Nocturnal hunters are bolder in the dark and warier by day.
  const night = world && (world.isNight || world.timeOfDay === 'night');
  const bold = c.nocturnal && night ? 0.6 : 1;
  // Predators size the player up; the FSM promotes alert to chase.
  if (c.hostile && d < 160 * bold + 40 && c._alertT >= ALERT_HOLD) {
    c._alertT = 0;
    c._scanT = 0;
    c.listening = false;
    c.state = 'chase';
    c.icon = '!';
    return;
  }
  // A wounded creature reconsiders: it may flee instead of engaging.
  if (c.hostile && c.maxHp && c.hp < c.maxHp * 0.3 && c._alertT >= ALERT_HOLD) {
    c._alertT = 0;
    c.listening = false;
    c.state = 'flee';
    c.icon = '!';
    return;
  }
  // If nothing is close enough to care about, settle back down.
  const aggro = c.aggroRange || 120;
  if (d > aggro * 1.4 && c._alertT >= ALERT_HOLD) {
    c._alertT = 0;
    c._scanT = 0;
    c.listening = false;
    c.state = 'patrol';
    c.icon = null;
  }
}
