// Emberfall Isle — pack call. When a wolf (or any pack hunter) spots the
// player, it howls: nearby kin of the same kind turn, alert, and converge.
// The call is the reason one wolf is never really one wolf.
// A howl has a cooldown: a creature that just called cannot call again
// until the pack has had time to answer or the fight has moved on.
const CALL_RANGE = 220;
const CALL_COOLDOWN = 12;
const CALL_MIN_ALLIES = 1;
const ANSWER_DELAY = 0.4;

export function packCall(c, player, world, dt) {
  if (!c || !world || !world.creatures) return;
  // Tick the howl animation and the call cooldown down.
  if (c._howlT > 0) {
    c._howlT -= dt;
    if (c._howlT <= 0) c.howling = false;
  }
  if (c._callCd > 0) c._callCd -= dt;
  // Only pack kinds call: wolves and anything flagged as a pack hunter.
  const isPack = c.kind === 'predator' && (c.id === 'wolf' || c.pack === true);
  if (!isPack) return;
  if (c._callCd > 0) return;
  if (c._calledPack) return;
  if (c.state !== 'chase' && c.state !== 'attack' && c.state !== 'alert') return;
  // The caller must actually see the prey: no blind howls into the dark.
  if (c.canSee === false && c.distToPlayer > (c.aggroRange || 120)) return;
  c._calledPack = true;
  c._callCd = CALL_COOLDOWN;
  c.howling = true;
  c._howlT = 0.8;
  let called = 0;
  for (const ally of world.creatures) {
    if (ally === c) continue;
    if (!ally || ally.state === 'dead') continue;
    // Same kind only: wolves answer wolves, not bears or bats.
    if (ally.id !== c.id && ally.kind !== c.kind) continue;
    const d = Math.hypot(ally.x - c.x, ally.y - c.y);
    if (d > CALL_RANGE) continue;
    // Sleeping allies wake to the howl; patrolling allies turn to alert.
    // Answerers stagger in with a small delay so the pack does not teleport.
    ally._answerDelay = ANSWER_DELAY + (d / CALL_RANGE) * 0.8;
    if (ally.state === 'sleep') {
      ally.state = 'alert';
      ally.icon = '?';
    } else if (ally.state === 'patrol' || ally.state === 'return') {
      ally.state = 'alert';
      ally.icon = '?';
    }
    // Point every answerer at the same prey.
    ally.lastSeenX = player.x;
    ally.lastSeenY = player.y;
    ally.lastSeenT = 0;
    ally.alertLevel = 1;
    ally._calledPack = true;
    called += 1;
  }
  c.packCalled = called;
  // A lone howl with nobody in earshot is just noise: allow a retry later.
  if (called < CALL_MIN_ALLIES) {
    c._calledPack = false;
    c._callCd = 3;
  }
  // The howl itself is a sound event other systems can hear: it carries
  // further than sight at night and may wake things the caller never saw.
  if (world.events) {
    world.events.push({ type: 'howl', x: c.x, y: c.y, range: CALL_RANGE, t: 0 });
  }
  // Reset the flag when the fight ends so the next hunt can call again.
  if (c.state === 'patrol' || c.state === 'return') {
    c._calledPack = false;
  }
}
