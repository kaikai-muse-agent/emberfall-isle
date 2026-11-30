// Emberfall Isle — Night Raid. On the later nights, the dark sends a party:
// wolves first, then bats and crawlers, and — if Ash is careless — worse.
// The raid targets the camp, not the wilderness: it comes to the firelight.
// Composition scales with the night so night 2 is a scare and night 7 is
// a siege; the cap keeps the raid survivable for a camp that prepared.
export const NIGHT_RAID = {
  id: 'nightRaid',
  name: 'Night Raid',
  minDay: 2,
  warnSec: 20,
  warnText: 'Something is moving in the dark beyond the firelight...',
  spawn(world, day) {
    const d = day || (world && world.day) || 2;
    const out = [];
    // Seeded pick from the day number so the same night replays the same raid.
    let seed = d * 2654435761;
    const next = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    // Core of every raid: a wolf pack, growing with the night count.
    const wolves = Math.min(2 + Math.floor(d / 2), 5);
    for (let i = 0; i < wolves; i++) out.push('wolf');
    // From night 3, bats join from above.
    if (d >= 3) {
      const bats = Math.min(1 + Math.floor((d - 2) / 2), 4);
      for (let i = 0; i < bats; i++) out.push('caveBat');
    }
    // From night 4, crawlers come up out of the dark ground.
    if (d >= 4) {
      const crawlers = Math.min(1 + Math.floor((d - 3) / 2), 3);
      for (let i = 0; i < crawlers; i++) out.push('caveCrawler');
    }
    // From night 5, a spider joins — the raid learns to wait in ambush.
    if (d >= 5) out.push('spider');
    // Night 6 and on, the Night Stalker itself may lead the raid.
    if (d >= 6 && next() < 0.5) out.push('nightStalker');
    // A raid never exceeds what the camp can plausibly survive: cap it.
    const cap = 4 + d;
    const raiders = out.slice(0, cap);
    // Stronger camps draw stronger raids: a lit, walled camp is a beacon.
    if (world && world.campLevel >= 3 && d >= 3) raiders.push('wolf');
    // Raiders approach from the dark side: opposite the campfire, so the
    // player sees silhouettes before the fight starts.
    const approach = world && world.campX !== undefined
      ? { x: world.campX + (next() < 0.5 ? -260 : 260), y: world.campY - 200 }
      : { x: 0, y: 0 };
    // Record the raid on the world so the HUD can count it down.
    if (world) {
      world.activeRaid = { day: d, size: raiders.length, remaining: raiders.length, approach };
      world.lastRaidDay = d;
      if (world.events) {
        world.events.push({ type: 'raid', day: d, size: raiders.length, t: 0 });
      }
    }
    // Stagger the raid's arrival so it does not all spawn in one frame:
    // wolves first, then the night creatures, then the Stalker last.
    const queue = raiders.map((id, i) => ({ id, delaySec: i * 1.5 }));
    if (world && world.activeRaid) world.activeRaid.queue = queue;
    // Raiders that survive the night scatter at dawn; the raid record
    // keeps the count so the morning tally can report what was driven off.
    if (world && world.activeRaid) world.activeRaid.spawnedAt = d;
    return raiders;
  },
  desc: 'A hunting party comes for the campfire after dark. Hold the light, hold the walls, hold the night.',
};
