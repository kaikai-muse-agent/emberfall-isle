// Endless 10 — last ten days in Endless Mode.
// After day seven the story ends and the island does not. The
// raids keep coming, the nights keep getting colder, and Ash
// keeps standing. Ten endless days is a legend in the making.
export const ENDLESS_10 = {
  id: 'endless-10',
  name: 'Endless 10',
  icon: 'infinity',
  desc: 'Survive 10 days in Endless Mode after completing day 7.',
  check(state) {
    if (!state || typeof state !== 'object') return false;
    const endless = state.endlessDays || 0;
    if (endless >= 10) return true;
    // Endless day is counted from day 8 onward.
    const day = state.day || 1;
    if (state.endlessMode && day >= 18) return true;
    if (state.endlessMode && (state.nightsSurvived || 0) >= 17) return true;
    return false;
  },
  progress(state) {
    if (!state) return 0;
    if (this.check(state)) return 1;
    const n = state.endlessDays || 0;
    if (n > 0) return Math.min(1, n / 10);
    if (state.endlessMode) return Math.min(1, Math.max(0, (state.day || 1) - 8) / 10);
    return 0;
  },
  reward: { xp: 600, title: 'Endless Legend' },
  secret: false,
  tier: 3,
};

export function endlessDays(state) {
  if (!state || typeof state !== 'object') return 0;
  if (typeof state.endlessDays === 'number') return state.endlessDays;
  if (state.endlessMode) return Math.max(0, (state.day || 1) - 7);
  return 0;
}

export function endless10Done(state) {
  return ENDLESS_10.check(state);
}

export function onEndlessDay(state) {
  if (!state || typeof state !== 'object') return state;
  const next = { ...state };
  next.endlessMode = true;
  next.endlessDays = (next.endlessDays || 0) + 1;
  next.day = (next.day || 1) + 1;
  return next;
}

export function endless10Summary(state) {
  const done = ENDLESS_10.check(state);
  const n = endlessDays(state);
  return {
    id: ENDLESS_10.id,
    name: ENDLESS_10.name,
    done,
    endlessDays: n,
    remaining: Math.max(0, 10 - n),
    endlessMode: !!(state && state.endlessMode),
  };
}

