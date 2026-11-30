// Emberfall Isle — return step. After a chase or a flight, walk home at a
// calm pace, recover a little health, and resume patrolling on arrival.
// Nothing here is urgent: the creature has already decided the fight is over.
const ARRIVE_DIST = 12;
const HEAL_RATE = 2;

export function returnStep(c, player, world, dt) {
  if (!c || c.state === 'dead') return;
  if (c.state !== 'return') c.state = 'return';
  c.icon = null;
  c.panicked = false;
  c.listening = false;
  const hx = c.homeX !== undefined ? c.homeX : c.spawnX !== undefined ? c.spawnX : c.x;
  const hy = c.homeY !== undefined ? c.homeY : c.spawnY !== undefined ? c.spawnY : c.y;
  const dx = hx - c.x;
  const dy = hy - c.y;
  const d = Math.hypot(dx, dy);
  // Arrived: clear the patrol target so a fresh beat is picked, then patrol.
  if (d < ARRIVE_DIST) {
    c._patrolTx = undefined;
    c._patrolTy = undefined;
    c._pauseT = 0.6;
    c.moving = false;
    c.state = 'patrol';
    return;
  }
  // Slow walk home: half speed, head down, no hurry.
  const speed = (c.speed || 80) * 0.5;
  const step = Math.min(d, speed * dt);
  c.x += (dx / d) * step;
  c.y += (dy / d) * step;
  c.facing = dx >= 0 ? 1 : -1;
  c.faceX = dx / d;
  c.faceY = dy / d;
  c.moving = true;
  c.walkPhase = (c.walkPhase || 0) + dt * 5;
  // Walking home heals: out of combat, creatures slowly recover.
  if (c.maxHp && c.hp < c.maxHp) {
    c.hp = Math.min(c.maxHp, c.hp + HEAL_RATE * dt);
  }
  // Stamina recovers faster while walking home than while standing still.
  if (c.stamina !== undefined && c.maxStamina) {
    c.stamina = Math.min(c.maxStamina, c.stamina + 12 * dt);
  }
  // If the player presses the pursuit again, the FSM will re-alert us;
  // this step only yields when the player is uncomfortably close.
  const pdx = player.x - c.x;
  const pdy = player.y - c.y;
  const pd = Math.hypot(pdx, pdy);
  c.distToPlayer = pd;
  if (c.hostile && pd < (c.aggroRange || 120) * 0.6) {
    c.state = 'alert';
    c.icon = '?';
    return;
  }
  if (!c.hostile && pd < 50) {
    c.state = 'flee';
    c.icon = '!';
  }
}
