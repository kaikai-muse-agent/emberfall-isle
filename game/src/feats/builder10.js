// Builder 10 — raise ten structures on Emberfall Isle.
// A campfire is a hope; ten buildings are a home. Walls, beds,
// a workbench and a cookpot turn a clearing into a settlement.
export const BUILDER_10 = {
  id: 'builder-10',
  name: 'Builder 10',
  icon: 'house',
  desc: 'Construct 10 buildings anywhere on Emberfall Isle.',
  check(state) {
    if (!state || typeof state !== 'object') return false;
    const built = state.buildingsBuilt || 0;
    const placed = state.buildingsPlaced || [];
    if (built >= 10) return true;
    if (Array.isArray(placed) && placed.length >= 10) return true;
    // Count distinct standing structures as a fallback.
    const standing = state.standingBuildings || 0;
    if (standing >= 10) return true;
    return false;
  },
  progress(state) {
    if (!state) return 0;
    if (this.check(state)) return 1;
    const n = state.buildingsBuilt || 0;
    return Math.min(1, n / 10);
  },
  reward: { xp: 200, title: 'Settler' },
  secret: false,
  tier: 2,
};

export const BUILDER_MILESTONES = [
  { n: 1, label: 'First shelter' },
  { n: 3, label: 'A real camp' },
  { n: 5, label: 'Halfway home' },
  { n: 10, label: 'Settlement' },
];

export function buildingsBuilt(state) {
  if (!state || typeof state !== 'object') return 0;
  if (typeof state.buildingsBuilt === 'number') return state.buildingsBuilt;
  if (Array.isArray(state.buildingsPlaced)) return state.buildingsPlaced.length;
  return 0;
}

export function builder10Done(state) {
  return BUILDER_10.check(state);
}

export function onBuild(state, buildingId) {
  if (!state || typeof state !== 'object') return state;
  const next = { ...state };
  next.buildingsBuilt = (next.buildingsBuilt || 0) + 1;
  const placed = Array.isArray(next.buildingsPlaced) ? [...next.buildingsPlaced] : [];
  if (buildingId) placed.push(buildingId);
  next.buildingsPlaced = placed;
  next.standingBuildings = (next.standingBuildings || 0) + 1;
  return next;
}

export function builderMilestone(state) {
  const n = buildingsBuilt(state);
  let reached = null;
  for (const m of BUILDER_MILESTONES) {
    if (n >= m.n) reached = m;
  }
  return reached;
}

export function builder10Summary(state) {
  const done = BUILDER_10.check(state);
  const n = buildingsBuilt(state);
  return {
    id: BUILDER_10.id,
    name: BUILDER_10.name,
    done,
    built: n,
    remaining: Math.max(0, 10 - n),
    milestone: builderMilestone(state),
  };
}

