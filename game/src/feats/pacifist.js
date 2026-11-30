// Pacifist — reach day three without killing a creature.
// The island is hungry, but Ash proves it can be lived with,
// not only fought: traps avoided, grazers spared, meals gathered.
export const PACIFIST = {
  id: 'pacifist',
  name: 'Pacifist',
  icon: 'dove',
  desc: 'Reach day 3 without killing any creature.',
  check(state) {
    if (!state || typeof state !== 'object') return false;
    const day = state.day || 1;
    const kills = state.kills || 0;
    const hunts = state.hunts || 0;
    const slain = state.creaturesSlain || 0;
    if (day < 3) return false;
    if (kills === 0 && hunts === 0 && slain === 0) return true;
    // A run flagged peaceful by the core layer counts even if a
    // trap kill was logged as an accident with zero intent.
    if (day >= 3 && state.pacifistRun && kills === 0) return true;
    return false;
  },
  progress(state) {
    if (!state) return 0;
    if (this.check(state)) return 1;
    const kills = (state && state.kills) || 0;
    if (kills > 0) return 0;
    return Math.min(1, ((state.day || 1) - 1) / 2);
  },
  reward: { xp: 250, title: 'Gentle Hand' },
  secret: true,
  tier: 2,
};

export function pacifistAlive(state) {
  if (!state || typeof state !== 'object') return false;
  return (state.kills || 0) === 0 && (state.hunts || 0) === 0 && (state.creaturesSlain || 0) === 0;
}

export function pacifistDone(state) {
  return PACIFIST.check(state);
}

// A kill ends the pacifist run; the feat can never be earned on
// this run afterwards, but the run itself continues normally.
export function onKillBreaksPacifist(state) {
  if (!state || typeof state !== 'object') return state;
  const next = { ...state };
  next.pacifistRun = false;
  next.pacifistBrokenDay = next.day || 1;
  return next;
}

export function pacifistSummary(state) {
  const done = PACIFIST.check(state);
  const broken = !pacifistAlive(state);
  return {
    id: PACIFIST.id,
    name: PACIFIST.name,
    done,
    broken,
    day: (state && state.day) || 1,
    hint: broken
      ? 'The pacifist path is closed on this run.'
      : 'Gather, fish and farm — no creature need fall.',
  };
}

