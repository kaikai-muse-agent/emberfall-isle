// Alchemist — brew five potions at the alchemy bench.
// Ember berries, marsh herbs and scorched crystals do not look
// like medicine, until Ash grinds them, heats them, and drinks.
export const ALCHEMIST = {
  id: 'alchemist',
  name: 'Alchemist',
  icon: 'flask',
  desc: 'Brew 5 potions at the alchemy bench.',
  check(state) {
    if (!state || typeof state !== 'object') return false;
    const brewed = state.potionsBrewed || 0;
    const log = state.potionLog || [];
    if (brewed >= 5) return true;
    if (Array.isArray(log) && log.length >= 5) return true;
    const inv = state.inventory || {};
    if ((inv.healingPotion || 0) + (inv.staminaPotion || 0) + (inv.warmthPotion || 0) >= 5) return true;
    return false;
  },
  progress(state) {
    if (!state) return 0;
    if (this.check(state)) return 1;
    return Math.min(1, (state.potionsBrewed || 0) / 5);
  },
  reward: { xp: 180, title: 'Alchemist' },
  secret: false,
  tier: 2,
};

export const POTIONS = ['healing-potion', 'stamina-potion', 'warmth-potion', 'ember-tonic'];

export function potionsBrewed(state) {
  if (!state || typeof state !== 'object') return 0;
  if (typeof state.potionsBrewed === 'number') return state.potionsBrewed;
  if (Array.isArray(state.potionLog)) return state.potionLog.length;
  return 0;
}

export function alchemistDone(state) {
  return ALCHEMIST.check(state);
}

export function onBrew(state, potionId) {
  if (!state || typeof state !== 'object') return state;
  const next = { ...state };
  next.potionsBrewed = (next.potionsBrewed || 0) + 1;
  const log = Array.isArray(next.potionLog) ? [...next.potionLog] : [];
  log.push({ id: potionId || 'healing-potion', day: next.day || 1 });
  next.potionLog = log;
  next.inventory = { ...(next.inventory || {}) };
  next.inventory[potionId || 'healing-potion'] =
    (next.inventory[potionId || 'healing-potion'] || 0) + 1;
  return next;
}

export function alchemistSummary(state) {
  const done = ALCHEMIST.check(state);
  const n = potionsBrewed(state);
  return {
    id: ALCHEMIST.id,
    name: ALCHEMIST.name,
    done,
    brewed: n,
    remaining: Math.max(0, 5 - n),
    hint: done ? 'The bench bubbles nicely.' : 'Herbs grow in the marsh; crystals in the scorched ring.',
  };
}

