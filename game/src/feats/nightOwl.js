// Night Owl — stay out after dark and live to tell it.
// Most survivors barricade themselves at dusk. Ash learns the
// night: its sounds, its shadows, and the paths home by starlight.
export const NIGHT_OWL = {
  id: 'night-owl',
  name: 'Night Owl',
  icon: 'moon',
  desc: 'Spend 3 full nights outside the safety of your camp walls.',
  check(state) {
    if (!state || typeof state !== 'object') return false;
    const outside = state.nightsOutside || 0;
    const log = state.nightLog || [];
    if (outside >= 3) return true;
    if (Array.isArray(log)) {
      const out = log.filter((n) => n && n.outside).length;
      if (out >= 3) return true;
    }
    // Three nights survived with no campfire lit counts as living
    // rough under the stars, even on a save without the counter.
    if ((state.nightsSurvived || 0) >= 3 && (state.campfiresLit || 0) === 0) return true;
    return false;
  },
  progress(state) {
    if (!state) return 0;
    if (this.check(state)) return 1;
    return Math.min(1, (state.nightsOutside || 0) / 3);
  },
  reward: { xp: 200, title: 'Night Owl' },
  secret: false,
  tier: 2,
};

export function nightsOutside(state) {
  if (!state || typeof state !== 'object') return 0;
  if (typeof state.nightsOutside === 'number') return state.nightsOutside;
  if (Array.isArray(state.nightLog)) return state.nightLog.filter((n) => n && n.outside).length;
  return 0;
}

export function nightOwlDone(state) {
  return NIGHT_OWL.check(state);
}

export function onNight(state, outside) {
  if (!state || typeof state !== 'object') return state;
  const next = { ...state };
  next.nightsSurvived = (next.nightsSurvived || 0) + 1;
  if (outside) next.nightsOutside = (next.nightsOutside || 0) + 1;
  const log = Array.isArray(next.nightLog) ? [...next.nightLog] : [];
  log.push({ day: next.day || 1, outside: !!outside });
  next.nightLog = log;
  return next;
}

export function nightOwlSummary(state) {
  const done = NIGHT_OWL.check(state);
  const n = nightsOutside(state);
  return {
    id: NIGHT_OWL.id,
    name: NIGHT_OWL.name,
    done,
    nightsOutside: n,
    remaining: Math.max(0, 3 - n),
    hint: done ? 'The dark holds no fear now.' : 'Carry a torch; the Stalker hunts the unlit.',
  };
}

