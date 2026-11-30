// Boss Slayer — defeat a boss of Emberfall Isle.
// The Night Stalker and the Ember Golem are not ordinary beasts.
// Beating one means Ash has stopped surviving and started winning.
export const BOSS_SLAYER = {
  id: 'boss-slayer',
  name: 'Boss Slayer',
  icon: 'skull',
  desc: 'Defeat a boss: the Night Stalker or the Ember Golem.',
  check(state) {
    if (!state || typeof state !== 'object') return false;
    const bosses = state.bossesSlain || 0;
    const log = state.bossLog || [];
    if (bosses >= 1) return true;
    if (Array.isArray(log) && log.length >= 1) return true;
    const flags = state.bossFlags || {};
    if (flags.nightStalker || flags.emberGolem) return true;
    return false;
  },
  progress(state) {
    if (!state) return 0;
    if (this.check(state)) return 1;
    return Math.min(1, state.bossesSlain || 0);
  },
  reward: { xp: 500, title: 'Boss Slayer' },
  secret: false,
  tier: 3,
};

export const BOSSES = [
  { id: 'night-stalker', name: 'Night Stalker', ring: 'outer' },
  { id: 'ember-golem', name: 'Ember Golem', ring: 'outer' },
];

export function bossesSlain(state) {
  if (!state || typeof state !== 'object') return 0;
  if (typeof state.bossesSlain === 'number') return state.bossesSlain;
  if (Array.isArray(state.bossLog)) return state.bossLog.length;
  return 0;
}

export function bossSlayerDone(state) {
  return BOSS_SLAYER.check(state);
}

export function onBossSlain(state, bossId) {
  if (!state || typeof state !== 'object') return state;
  const next = { ...state };
  next.bossesSlain = (next.bossesSlain || 0) + 1;
  const log = Array.isArray(next.bossLog) ? [...next.bossLog] : [];
  log.push({ id: bossId || 'night-stalker', day: next.day || 1 });
  next.bossLog = log;
  next.bossFlags = { ...(next.bossFlags || {}) };
  if (bossId === 'night-stalker') next.bossFlags.nightStalker = true;
  if (bossId === 'ember-golem') next.bossFlags.emberGolem = true;
  return next;
}

export function bossSlayerSummary(state) {
  const done = BOSS_SLAYER.check(state);
  const log = Array.isArray(state.bossLog) ? state.bossLog : [];
  return {
    id: BOSS_SLAYER.id,
    name: BOSS_SLAYER.name,
    done,
    bosses: bossesSlain(state),
    slain: log.map((b) => b.id),
    hint: done ? 'The isle is quieter now.' : 'Bring fire, food, and a full quiver.',
  };
}

