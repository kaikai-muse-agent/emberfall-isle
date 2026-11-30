// EMBERFALL ISLE — crafting: recipe list from recipes/ registry, station gating,
// tech gating. Crafting is the middle link of gather -> craft -> survive.
import { hasItems, spendItems, addItem, toast } from './state.js';

export function craftableRecipes(state) {
  const out = [];
  for (const [id, r] of Object.entries(state.recipesDef || {})) {
    if (!techGate(state, r)) continue;
    if (r.station !== 'hand' && !stationBuilt(state, r.station)) continue;
    out.push({ id, ...r, can: hasItems(state, r.inputs) });
  }
  return out;
}

// unlockTech semantics: 'none'/missing = open; a tech node id = must be researched;
// a station name (workbench/furnace/...) = that station must be built.
export function techGate(state, r) {
  const u = r.unlockTech;
  if (!u || u === 'none') return true;
  if (state.tech && state.tech[u]) return true;
  if (stationBuilt(state, u)) return true;
  return false;
}

export function stationBuilt(state, station) {
  const map = { workbench: 'workbench', furnace: 'furnace', forge: 'forge', cookpot: 'cookpot', tannery: 'tannery', alchemy: 'alchemy' };
  const need = map[station];
  if (!need) return true;
  return state.buildings.some((b) => b.id === need);
}

export function craft(state, recipeId) {
  const r = state.recipesDef && state.recipesDef[recipeId];
  if (!r) return false;
  if (!techGate(state, r)) { toast(state, 'Locked by technology or station.'); return false; }
  if (!hasItems(state, r.inputs)) { toast(state, 'Missing ingredients.'); return false; }
  spendItems(state, r.inputs);
  // Output shape: {id, n} object (recipes) or {id: n} map — accept both.
  if (r.output && typeof r.output.id === 'string') addItem(state, r.output.id, r.output.n || 1);
  else for (const [id, n] of Object.entries(r.output)) addItem(state, id, n);
  state.stats.crafted += 1;
  toast(state, 'Crafted ' + r.name + '.');
  return true;
}

// Cooking: foods with cookable flag convert at a cookpot / campfire.
export function cook(state, foodId) {
  const f = state.foods && state.foods[foodId];
  if (!f || !f.cookable) return false;
  if (!state.buildings.some((b) => b.id === 'campfire' || b.id === 'cookpot')) {
    toast(state, 'Need a campfire or cookpot.');
    return false;
  }
  return true;
}
