// Hunter 5 — bring down five creatures for meat and hide.
// The island feeds those who hunt it. Ash learns the spear,
// the trap, and the patience to wait for the right moment.
export const HUNTER_5 = {
  id: 'hunter-5',
  name: 'Hunter 5',
  icon: 'spear',
  desc: 'Hunt and defeat 5 creatures on Emberfall Isle.',
  check(state) {
    if (!state || typeof state !== 'object') return false;
    const hunts = state.hunts || 0;
    const kills = state.kills || 0;
    const creatures = state.creaturesSlain || 0;
    if (hunts >= 5) return true;
    if (kills >= 5) return true;
    if (creatures >= 5) return true;
    const log = state.huntLog || [];
    if (Array.isArray(log) && log.length >= 5) return true;
    return false;
  },
  progress(state) {
    if (!state) return 0;
    if (this.check(state)) return 1;
    const n = Math.max(state.hunts || 0, state.kills || 0, state.creaturesSlain || 0);
    return Math.min(1, n / 5);
  },
  reward: { xp: 150, title: 'Hunter' },
  secret: false,
  tier: 2,
};

export const HUNT_PREY = ['hare', 'deer', 'boar', 'fox', 'stalker'];

export function huntsDone(state) {
  if (!state || typeof state !== 'object') return 0;
  const log = state.huntLog;
  if (Array.isArray(log)) return log.length;
  return Math.max(state.hunts || 0, state.kills || 0, state.creaturesSlain || 0);
}

export function hunter5Done(state) {
  return HUNTER_5.check(state);
}

export function onHunt(state, creatureId) {
  if (!state || typeof state !== 'object') return state;
  const next = { ...state };
  next.hunts = (next.hunts || 0) + 1;
  next.kills = (next.kills || 0) + 1;
  next.creaturesSlain = (next.creaturesSlain || 0) + 1;
  const log = Array.isArray(next.huntLog) ? [...next.huntLog] : [];
  log.push({ id: creatureId || 'unknown', day: next.day || 1 });
  next.huntLog = log;
  next.meatGathered = (next.meatGathered || 0) + 1;
  return next;
}

export function hunter5Summary(state) {
  const done = HUNTER_5.check(state);
  const n = huntsDone(state);
  return {
    id: HUNTER_5.id,
    name: HUNTER_5.name,
    done,
    hunts: n,
    remaining: Math.max(0, 5 - n),
    hint: done ? 'The island provides.' : 'Track grazers at dawn; they are slower then.',
  };
}

