// Emberfall Isle — Storm Night. Wind, rain and lightning strip the island
// bare: fires gutter, cold bites, and the dark fills with things that love
// a storm. Survive the night; rebuild in the morning.
// A storm is a condition as much as a spawn: the weather, fire and warmth
// systems all read the same storm record, so the night feels of one piece.
export const STORM_NIGHT = {
  id: 'stormNight',
  name: 'Storm Night',
  minDay: 2,
  warnSec: 25,
  warnText: 'The sky turns black and the wind rises. A storm is coming.',
  spawn(world, day) {
    const d = day || (world && world.day) || 2;
    const out = [];
    // Storms drive the night creatures out of their holes and toward shelter
    // — including, unfortunately, Ash's shelter.
    const bats = Math.min(2 + Math.floor(d / 3), 5);
    for (let i = 0; i < bats; i++) out.push('caveBat');
    // Spiders hunt best in the rain, when prey cannot hear them coming.
    if (d >= 3) out.push('spider');
    if (d >= 4) out.push('spider');
    // Wisps ride the lightning: the storm wakes the old fire in the ground.
    if (d >= 3) {
      const wisps = Math.min(1 + Math.floor((d - 2) / 2), 3);
      for (let i = 0; i < wisps; i++) out.push('emberWisp');
    }
    // On the worst nights the Stalker hunts in the storm's noise.
    if (d >= 6) out.push('nightStalker');
    // The storm itself is a world condition, not a creature: record it so
    // the weather, fire and warmth systems all feel the same night.
    if (world) {
      world.storm = {
        day: d,
        // Storms get longer as the week goes on, but never the whole night.
        durationSec: Math.min(120 + d * 30, 300),
        rain: 0.8,
        wind: 0.7 + d * 0.03,
        lightning: d >= 3,
        // Lightning strikes are seeded by day so replays match.
        strikeEverySec: d >= 3 ? 18 : 0,
      };
      world.lastStormDay = d;
      // Campfires burn half as long in the rain; the core layer reads this.
      world.fireBurnRate = 2;
      if (world.events) {
        world.events.push({ type: 'storm', day: d, t: 0 });
      }
    }
    // Lightning is the storm's clock: each strike briefly lights the
    // whole island, so creatures that fear light scatter and regroup.
    const strikes = d >= 3 ? Math.min(4 + d, 10) : 0;
    if (world && world.storm) {
      world.storm.strikes = strikes;
      // Rain soaks the camp: unroofed fires go out, roofed fires survive.
      world.storm.soaksFire = true;
      world.storm.endsAtDay = d + 1;
    }
    return out;
  },
  desc: 'Rain hammers the roof, the fire gutters, and the dark fills with wings. A storm night tests the camp, not just the hunter.',
};
