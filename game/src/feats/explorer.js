// Explorer — walk the whole island and see every biome.
// Emberfall Isle is 96 tiles across, three rings deep, and full
// of places the map does not explain. Ash goes to look anyway.
export const EXPLORER = {
  id: 'explorer',
  name: 'Explorer',
  icon: 'compass',
  desc: 'Visit all 5 biomes and explore at least 800 tiles of the isle.',
  check(state) {
    if (!state || typeof state !== 'object') return false;
    const biomes = state.biomesVisited || [];
    const tiles = state.tilesExplored || 0;
    const seen = Array.isArray(biomes) ? biomes.length : 0;
    if (seen >= 5 && tiles >= 800) return true;
    // A run that reached the outer ring and back has earned it.
    if (seen >= 5 && (state.maxRingReached || 0) >= 3 && tiles >= 500) return true;
    if ((state.exploredPercent || 0) >= 60 && seen >= 5) return true;
    return false;
  },
  progress(state) {
    if (!state) return 0;
    if (this.check(state)) return 1;
    const biomes = Array.isArray(state.biomesVisited) ? state.biomesVisited.length : 0;
    const tilePart = Math.min(1, (state.tilesExplored || 0) / 800);
    const biomePart = Math.min(1, biomes / 5);
    return Math.min(1, (tilePart + biomePart) / 2);
  },
  reward: { xp: 180, title: 'Pathfinder' },
  secret: false,
  tier: 2,
};

export const ISLE_BIOMES = ['meadow', 'forest', 'marsh', 'snowfield', 'scorched'];

export function biomesVisited(state) {
  if (!state || typeof state !== 'object') return [];
  return Array.isArray(state.biomesVisited) ? state.biomesVisited : [];
}

export function explorerDone(state) {
  return EXPLORER.check(state);
}

export function onExplore(state, biomeId, tiles) {
  if (!state || typeof state !== 'object') return state;
  const next = { ...state };
  next.tilesExplored = (next.tilesExplored || 0) + (tiles || 1);
  if (biomeId) {
    const seen = new Set(Array.isArray(next.biomesVisited) ? next.biomesVisited : []);
    seen.add(biomeId);
    next.biomesVisited = [...seen];
  }
  const total = 96 * 96;
  next.exploredPercent = Math.round(((next.tilesExplored || 0) / total) * 100);
  return next;
}

export function explorerSummary(state) {
  const done = EXPLORER.check(state);
  const seen = biomesVisited(state);
  const missing = ISLE_BIOMES.filter((b) => !seen.includes(b));
  return {
    id: EXPLORER.id,
    name: EXPLORER.name,
    done,
    biomes: seen.length,
    tiles: state.tilesExplored || 0,
    missingBiomes: missing,
  };
}

