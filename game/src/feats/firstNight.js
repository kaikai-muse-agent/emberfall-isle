// First Night — survive the opening night on Emberfall Isle.
// Ash lights the first campfire, hears the Night Stalker circle the
// clearing, and is still standing when the sun comes back up.
export const FIRST_NIGHT = {
  id: 'first-night',
  name: 'First Night',
  icon: 'campfire',
  desc: 'Survive your first night on Emberfall Isle and see the dawn.',
  check(state) {
    if (!state || typeof state !== 'object') return false;
    const nights = state.nightsSurvived || 0;
    const day = state.day || 1;
    const dawns = state.dawnsSeen || 0;
    if (nights >= 1) return true;
    if (day >= 2 && dawns >= 1) return true;
    // A run that reached day 2 without dying has, by definition,
    // lived through night one even if the counter was not yet set.
    if (day >= 2 && (state.deaths || 0) === 0 && state.startedNight) return true;
    return false;
  },
  progress(state) {
    if (!state) return 0;
    if (this.check(state)) return 1;
    const nights = state.nightsSurvived || 0;
    return Math.min(1, nights);
  },
  reward: { xp: 50, title: 'Dawn Watcher' },
  secret: false,
  tier: 1,
};

// Night-one survival tips, kept as data so the feat screen can show
// a hint without reaching into any other module.
export const FIRST_NIGHT_HINTS = [
  'Build a campfire before dusk; its light keeps the dark at bay.',
  'Eat before nightfall so hunger does not drain health overnight.',
  'Stay near the fire and keep a torch ready when you hear howls.',
];

export function nightsSurvived(state) {
  if (!state || typeof state !== 'object') return 0;
  return state.nightsSurvived || 0;
}

export function firstNightDone(state) {
  return FIRST_NIGHT.check(state);
}

// The dawn counter is the source of truth for the HUD banner:
// it only increments when the night clock actually rolls over.
export function onDawn(state) {
  if (!state || typeof state !== 'object') return state;
  const next = { ...state };
  next.dawnsSeen = (next.dawnsSeen || 0) + 1;
  next.nightsSurvived = Math.max(next.nightsSurvived || 0, next.dawnsSeen);
  return next;
}

export function firstNightSummary(state) {
  const done = FIRST_NIGHT.check(state);
  return {
    id: FIRST_NIGHT.id,
    name: FIRST_NIGHT.name,
    done,
    nights: nightsSurvived(state),
    hint: done ? 'The first dawn is yours.' : FIRST_NIGHT_HINTS[0],
  };
}

