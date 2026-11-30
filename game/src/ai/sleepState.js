// Emberfall Isle — sleep check. Nocturnal creatures sleep by day and hunt
// by night; day creatures do the opposite. Sleep heals and hides: a
// sleeping creature is easy prey, but only if you find it first.
// The world reports time as world.isNight, world.timeOfDay, or world.hour.
const SLEEP_HEAL = 3;
const WAKE_RANGE = 0.6;

function isNight(world) {
  if (!world) return false;
  if (world.isNight !== undefined) return !!world.isNight;
  if (world.timeOfDay) return world.timeOfDay === 'night';
  if (world.hour !== undefined) return world.hour < 6 || world.hour >= 20;
  return false;
}

export function sleepCheck(c, player, world, dt) {
  if (!c || c.state === 'dead') return;
  const night = isNight(world);
  // Bosses and the Night Stalker never sleep on the job.
  if (c.kind === 'boss') return;
  const shouldSleep = c.nocturnal ? !night : night;
  // Enter sleep only from a calm state, never mid-fight.
  if (shouldSleep && (c.state === 'patrol' || c.state === 'return')) {
    if (c.state !== 'sleep') {
      c.state = 'sleep';
      c.icon = 'Zzz';
      c.moving = false;
      c._sleepT = 0;
    }
  }
  if (c.state === 'sleep') {
    c._sleepT = (c._sleepT || 0) + dt;
    c.moving = false;
    c.icon = 'Zzz';
    // Sleep heals slowly: a full night restores a creature to full health.
    if (c.maxHp && c.hp < c.maxHp) {
      c.hp = Math.min(c.maxHp, c.hp + SLEEP_HEAL * dt);
    }
    if (c.stamina !== undefined && c.maxStamina) {
      c.stamina = Math.min(c.maxStamina, c.stamina + 20 * dt);
    }
    // Wake conditions: the right time of day, or the player getting close.
    const dx = player.x - c.x;
    const dy = player.y - c.y;
    const d = Math.hypot(dx, dy);
    c.distToPlayer = d;
    const wakeRange = (c.aggroRange || 120) * WAKE_RANGE;
    const loud = player.running || player.chopping || player.attacking;
    if (!shouldSleep) {
      c.state = 'patrol';
      c.icon = null;
      c._sleepT = 0;
    } else if (d < wakeRange || (loud && d < wakeRange * 1.8)) {
      // Startled awake: straight to alert, no groggy patrol in between.
      c.state = 'alert';
      c.icon = '?';
      c._sleepT = 0;
    }
  }
}
