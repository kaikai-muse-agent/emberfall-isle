// Full Tech — unlock every technology in the research tree.
// From a sharpened stone to a forge, a tannery and an alchemy
// bench: Ash rebuilds a whole craft tradition from island scrap.
export const FULL_TECH = {
  id: 'full-tech',
  name: 'Full Tech',
  icon: 'gear',
  desc: 'Unlock all 12 technologies in the research tree.',
  check(state) {
    if (!state || typeof state !== 'object') return false;
    const unlocked = state.techUnlocked || [];
    if (Array.isArray(unlocked) && unlocked.length >= 12) return true;
    const count = state.techCount || 0;
    if (count >= 12) return true;
    const tree = state.techTree || {};
    const done = Object.values(tree).filter((v) => v === true).length;
    if (done >= 12) return true;
    return false;
  },
  progress(state) {
    if (!state) return 0;
    if (this.check(state)) return 1;
    const n = techCount(state);
    return Math.min(1, n / 12);
  },
  reward: { xp: 500, title: 'Master of Craft' },
  secret: false,
  tier: 3,
};

export const TECH_TREE = [
  'stone-tools', 'woodworking', 'cooking', 'weaving',
  'smithing', 'tanning', 'farming', 'fishing',
  'alchemy', 'trapping', 'building', 'ember-craft',
];

export function techCount(state) {
  if (!state || typeof state !== 'object') return 0;
  if (Array.isArray(state.techUnlocked)) return state.techUnlocked.length;
  if (typeof state.techCount === 'number') return state.techCount;
  if (state.techTree && typeof state.techTree === 'object') {
    return Object.values(state.techTree).filter((v) => v === true).length;
  }
  return 0;
}

export function fullTechDone(state) {
  return FULL_TECH.check(state);
}

export function onTechUnlock(state, techId) {
  if (!state || typeof state !== 'object') return state;
  const next = { ...state };
  const set = new Set(Array.isArray(next.techUnlocked) ? next.techUnlocked : []);
  if (techId) set.add(techId);
  next.techUnlocked = [...set];
  next.techCount = next.techUnlocked.length;
  return next;
}

export function fullTechSummary(state) {
  const done = FULL_TECH.check(state);
  const have = new Set(Array.isArray(state.techUnlocked) ? state.techUnlocked : []);
  const missing = TECH_TREE.filter((t) => !have.has(t));
  return {
    id: FULL_TECH.id,
    name: FULL_TECH.name,
    done,
    unlocked: techCount(state),
    missing,
  };
}

