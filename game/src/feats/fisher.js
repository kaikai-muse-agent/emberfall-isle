// Fisher — catch your first fish from the island waters.
// Emberfall's rivers and shore pools hide silver flashes. A line,
// a hook, and still water are all Ash needs to eat well tonight.
export const FISHER = {
  id: 'fisher',
  name: 'Fisher',
  icon: 'fish',
  desc: 'Catch your first fish from the rivers or shore of the isle.',
  check(state) {
    if (!state || typeof state !== 'object') return false;
    const caught = state.fishCaught || 0;
    const log = state.fishLog || [];
    if (caught >= 1) return true;
    if (Array.isArray(log) && log.length >= 1) return true;
    const food = state.foodGathered || {};
    if (food.fish >= 1 || food.rawFish >= 1) return true;
    return false;
  },
  progress(state) {
    if (!state) return 0;
    if (this.check(state)) return 1;
    return Math.min(1, state.fishCaught || 0);
  },
  reward: { xp: 60, title: 'Angler' },
  secret: false,
  tier: 1,
};

export const FISHING_SPOTS = ['river', 'shore', 'pond', 'marsh'];

export const FISH_TYPES = [
  { id: 'silverfin', name: 'Silverfin', weight: 1 },
  { id: 'mudcat', name: 'Mudcat', weight: 2 },
  { id: 'ember-trout', name: 'Ember Trout', weight: 3 },
];

export function fishCaught(state) {
  if (!state || typeof state !== 'object') return 0;
  if (typeof state.fishCaught === 'number') return state.fishCaught;
  if (Array.isArray(state.fishLog)) return state.fishLog.length;
  return 0;
}

export function fisherDone(state) {
  return FISHER.check(state);
}

export function onFish(state, fishId, spot) {
  if (!state || typeof state !== 'object') return state;
  const next = { ...state };
  next.fishCaught = (next.fishCaught || 0) + 1;
  const log = Array.isArray(next.fishLog) ? [...next.fishLog] : [];
  log.push({ id: fishId || 'silverfin', spot: spot || 'river', day: next.day || 1 });
  next.fishLog = log;
  return next;
}

export function fisherSummary(state) {
  const done = FISHER.check(state);
  return {
    id: FISHER.id,
    name: FISHER.name,
    done,
    caught: fishCaught(state),
    hint: done ? 'Fresh from the water.' : 'Fish near dawn and dusk, where the water ripples.',
  };
}

