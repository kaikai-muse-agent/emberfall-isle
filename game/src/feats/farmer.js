// Farmer — grow food instead of only taking it.
// A tilled plot, a planted seed and a few days of rain turn
// foraging into farming, and a hungry night into a full belly.
export const FARMER = {
  id: 'farmer',
  name: 'Farmer',
  icon: 'wheat',
  desc: 'Harvest 5 crops from farm plots you planted yourself.',
  check(state) {
    if (!state || typeof state !== 'object') return false;
    const harvested = state.cropsHarvested || 0;
    const planted = state.cropsPlanted || 0;
    const plots = state.farmPlots || 0;
    if (harvested >= 5) return true;
    const log = state.harvestLog || [];
    if (Array.isArray(log) && log.length >= 5) return true;
    // A large tended farm implies harvests even on older saves.
    if (harvested >= 3 && plots >= 4 && planted >= 8) return true;
    return false;
  },
  progress(state) {
    if (!state) return 0;
    if (this.check(state)) return 1;
    return Math.min(1, (state.cropsHarvested || 0) / 5);
  },
  reward: { xp: 120, title: 'Grower' },
  secret: false,
  tier: 2,
};

export const FARM_CROPS = ['ember-berry', 'root-vegetable', 'grain', 'herb'];

export function cropsHarvested(state) {
  if (!state || typeof state !== 'object') return 0;
  if (typeof state.cropsHarvested === 'number') return state.cropsHarvested;
  if (Array.isArray(state.harvestLog)) return state.harvestLog.length;
  return 0;
}

export function farmerDone(state) {
  return FARMER.check(state);
}

export function onPlant(state, cropId) {
  if (!state || typeof state !== 'object') return state;
  const next = { ...state };
  next.cropsPlanted = (next.cropsPlanted || 0) + 1;
  const log = Array.isArray(next.plantLog) ? [...next.plantLog] : [];
  log.push({ id: cropId || 'grain', day: next.day || 1 });
  next.plantLog = log;
  return next;
}

export function onHarvest(state, cropId) {
  if (!state || typeof state !== 'object') return state;
  const next = { ...state };
  next.cropsHarvested = (next.cropsHarvested || 0) + 1;
  const log = Array.isArray(next.harvestLog) ? [...next.harvestLog] : [];
  log.push({ id: cropId || 'grain', day: next.day || 1 });
  next.harvestLog = log;
  next.foodGathered = { ...(next.foodGathered || {}), [cropId || 'grain']: 1 };
  return next;
}

export function farmerSummary(state) {
  const done = FARMER.check(state);
  const n = cropsHarvested(state);
  return {
    id: FARMER.id,
    name: FARMER.name,
    done,
    harvested: n,
    planted: state.cropsPlanted || 0,
    remaining: Math.max(0, 5 - n),
  };
}

