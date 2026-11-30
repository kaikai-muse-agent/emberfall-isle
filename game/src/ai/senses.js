// Emberfall Isle — senses. Vision, hearing and smell, computed every tick
// and written onto the creature: canSee, canHear, alertLevel, distToPlayer.
// No decision is made here; the FSM reads these fields and decides.
// Sight is a cone in daylight and a short radius at night, unless nocturnal.
const DAY_SIGHT = 1.0;
const NIGHT_SIGHT = 0.55;
const NOCTURNAL_NIGHT_SIGHT = 1.25;
const HEAR_RANGE = 90;
const SMELL_RANGE = 60;
const CONE_COS = 0.25;

export function sensePlayer(c, player, world, dt) {
  if (!c || !player) return;
  const dx = player.x - c.x;
  const dy = player.y - c.y;
  const d = Math.hypot(dx, dy);
  c.distToPlayer = d;
  const night = world && (world.isNight || world.timeOfDay === 'night');
  const dusk = world && world.timeOfDay === 'dusk';
  // Sight range scales with light; nocturnal eyes love the dark.
  let sight = c.aggroRange || 120;
  if (night) sight *= c.nocturnal ? NOCTURNAL_NIGHT_SIGHT : NIGHT_SIGHT;
  else if (dusk) sight *= 0.8;
  else sight *= DAY_SIGHT;
  // Sight cone: creatures mostly notice what is in front of them.
  let inCone = true;
  if (c.faceX !== undefined && c.faceY !== undefined && d > 1) {
    const dot = (dx / d) * c.faceX + (dy / d) * c.faceY;
    inCone = dot > CONE_COS;
  }
  // Very close is always noticed, cone or not.
  const canSee = d < sight && (inCone || d < 40);
  c.canSee = canSee;
  // Hearing: the player running or chopping is loud; sneaking is quiet.
  const loud = player.running || player.chopping || player.attacking;
  const hearRange = loud ? HEAR_RANGE * 1.6 : HEAR_RANGE;
  c.canHear = d < hearRange && (loud || d < HEAR_RANGE * 0.6);
  // Smell: downwind and close. A campfire masks scent entirely.
  const nearFire = world && world.playerNearFire;
  c.canSmell = !nearFire && d < SMELL_RANGE;
  // Alert level accumulates while sensed and decays when hidden.
  c.alertLevel = c.alertLevel || 0;
  if (canSee || c.canHear || c.canSmell) {
    const gain = canSee ? 1.6 : 0.9;
    c.alertLevel = Math.min(1, c.alertLevel + gain * dt);
    c.lastSeenX = player.x;
    c.lastSeenY = player.y;
    c.lastSeenT = 0;
  } else {
    c.alertLevel = Math.max(0, c.alertLevel - 0.5 * dt);
    if (c.lastSeenT !== undefined) c.lastSeenT += dt;
  }
  // Full alert is a fact the FSM can trust; half alert is only suspicion.
  c.fullyAlerted = c.alertLevel >= 1;
  c.suspicious = c.alertLevel >= 0.4 && c.alertLevel < 1;
  // Nocturnal creatures also sense heat: a lit player is visible further.
  if (night && player.hasLight) {
    c.canSee = d < sight * 1.3;
    if (c.canSee) c.alertLevel = Math.min(1, c.alertLevel + 0.5 * dt);
  }
}
