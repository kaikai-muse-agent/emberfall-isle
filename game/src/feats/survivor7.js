// Survivor 7 — live through the first week on Emberfall Isle.
// Seven dawns, seven nights, seven raids weathered. The island
// stops feeling like a trap and starts feeling like a home.
export const SURVIVOR_7 = {
  id: 'survivor-7',
  name: 'Survivor 7',
  icon: 'sun',
  desc: 'Survive 7 full days on Emberfall Isle.',
  check(state) {
    if (!state || typeof state !== 'object') return false;
    if ((state.nightsSurvived || 0) >= 7) return true;
    if ((state.day || 1) >= 8) return true;
    if ((state.dawnsSeen || 0) >= 7) return true;
    return false;
  },
  progress(state) {
    if (!state) return 0;
    if (this.check(state)) return 1;
    const n = Math.max(state.nightsSurvived || 0, (state.day || 1) - 1, state.dawnsSeen || 0);
    return Math.min(1, n / 7);
  },
  reward: { xp: 400, title: 'Week Survivor' },
  secret: false,
  tier: 3,
};

export const WEEK_MILESTONES = [
  { day: 1, label: 'Landfall' },
  { day: 3, label: 'Settled in' },
  { day: 5, label: 'Holding on' },
  { day: 7, label: 'One week' },
];

export function daysSurvived(state) {
  if (!state || typeof state !== 'object') return 0;
  return Math.max(state.nightsSurvived || 0, (state.day || 1) - 1, state.dawnsSeen || 0);
}

export function survivor7Done(state) {
  return SURVIVOR_7.check(state);
}

export function weekMilestone(state) {
  const d = (state && state.day) || 1;
  let reached = WEEK_MILESTONES[0];
  for (const m of WEEK_MILESTONES) {
    if (d >= m.day) reached = m;
  }
  return reached;
}

export function survivor7Summary(state) {
  const done = SURVIVOR_7.check(state);
  const n = daysSurvived(state);
  return {
    id: SURVIVOR_7.id,
    name: SURVIVOR_7.name,
    done,
    days: n,
    remaining: Math.max(0, 7 - n),
    milestone: weekMilestone(state),
  };
}

