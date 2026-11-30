// Emberfall Isle — attack step. A short wind-up, a lunge, then a cooldown.
// Damage is applied by the combat layer; this step only moves and telegraphs.
const WINDUP = 0.35;
const LUNGE = 0.18;
const COOLDOWN = 0.9;
const LUNGE_DIST = 26;

export function attackStep(c, player, world, dt) {
  if (!c || c.state === 'dead') return;
  if (c.state !== 'attack') c.state = 'attack';
  c.icon = '!';
  c._attackT = (c._attackT || 0) + dt;
  const dx = player.x - c.x;
  const dy = player.y - c.y;
  const d = Math.hypot(dx, dy);
  c.distToPlayer = d;
  if (d > 0.5) {
    c.facing = dx >= 0 ? 1 : -1;
    c.faceX = dx / d;
    c.faceY = dy / d;
  }
  const phase = c._attackT;
  if (phase < WINDUP) {
    // Wind-up: rear back, telegraph the strike so the player can dodge.
    c.windingUp = true;
    c.lunging = false;
    c.moving = false;
    c.x -= (c.faceX || 0) * 12 * dt;
    c.y -= (c.faceY || 0) * 12 * dt;
  } else if (phase < WINDUP + LUNGE) {
    // Lunge: close the gap fast.
    c.windingUp = false;
    c.lunging = true;
    c.moving = true;
    const step = Math.min(d, LUNGE_DIST * dt * 6);
    if (d > 0.5) {
      c.x += (dx / d) * step;
      c.y += (dy / d) * step;
    }
    // Mark the strike frame once, for the combat layer to resolve.
    if (!c._strikeDone) {
      c._strikeDone = true;
      c.strikeReady = true;
    }
  } else if (phase < WINDUP + LUNGE + COOLDOWN) {
    // Cooldown: recover, vulnerable, do not chain attacks.
    c.windingUp = false;
    c.lunging = false;
    c.moving = false;
    c.strikeReady = false;
  } else {
    // Cycle ends: back to chase if the prey is still near, else return.
    c._attackT = 0;
    c._strikeDone = false;
    c.strikeReady = false;
    c.windingUp = false;
    c.lunging = false;
    if (d > 44) c.state = 'chase';
    else if (d > 220) c.state = 'return';
    // Otherwise stay in attack: the FSM re-enters and starts a new cycle.
  }
}
