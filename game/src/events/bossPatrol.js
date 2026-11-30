// Emberfall Isle — Boss Patrol. The Ember Golem walks its old rounds on the
// outer ring, and the Night Stalker crosses the middle ring after midnight.
// These are not raids: they are warnings with footsteps.
// A patrol follows a fixed route, so a player who watches it can plan
// around it — or lay an ambush on the road it always takes.
export const BOSS_PATROL = {
  id: 'bossPatrol',
  name: 'Boss Patrol',
  minDay: 3,
  warnSec: 30,
  warnText: 'The ground trembles. Something enormous is walking its rounds.',
  spawn(world, day) {
    const d = day || (world && world.day) || 3;
    const out = [];
    let seed = (d * 97 + 13) >>> 0;
    const next = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    // The Golem patrols from day 3: one giant, walking the scorched ring.
    if (d >= 3) out.push('emberGolem');
    // The Night Stalker joins the patrol from day 4, circling the camp.
    if (d >= 4) out.push('nightStalker');
    // A patrol is never alone: the boss drags lesser creatures in its wake.
    if (d >= 4) {
      out.push('emberWisp');
      out.push('emberWisp');
    }
    if (d >= 5) out.push('caveCrawler');
    // On the final night the patrol doubles: both bosses walk at once.
    if (d >= 7) {
      out.push('nightStalker');
      out.push('emberWisp');
    }
    // The patrol's route depends on the night: odd nights take the east
    // road past the ruins, even nights the west road past the marsh.
    const route = d % 2 === 1 ? 'east-ruins' : 'west-marsh';
    // Waypoints along the route, in world tiles, so the core layer can
    // march the patrol instead of dropping it on top of the player.
    const waypoints = route === 'east-ruins'
      ? [{ x: 70, y: 48 }, { x: 78, y: 60 }, { x: 70, y: 72 }]
      : [{ x: 26, y: 48 }, { x: 18, y: 60 }, { x: 26, y: 72 }];
    if (world) {
      world.activePatrol = { day: d, route, waypoints, size: out.length };
      world.lastPatrolDay = d;
      // The ground tremor is a world event the feel layer can shake with.
      if (world.events) {
        world.events.push({ type: 'tremor', route, t: 0, strength: 0.6 });
      }
    }
    // A patrol boss that is ignored wanders off; one that is fought stays.
    // The spawn list is the patrol itself — the core layer places it on
    // the route, far from the camp, so Ash chooses whether to engage.
    // Escorts walk behind the boss, not beside it: the core layer reads
    // this spacing so the patrol reads as a procession, not a pile.
    const escortGap = 48;
    if (world && world.activePatrol) {
      world.activePatrol.escortGap = escortGap;
      world.activePatrol.leader = out[0];
    }
    // Patrols do not respawn the same night: mark the day as used.
    if (world) world.patrolDoneDays = [...(world.patrolDoneDays || []), d];
    return out.slice(0, 6);
  },
  desc: 'A boss walks its rounds through the outer ring. It is not coming for you — yet. Choose whether to meet it.',
};
