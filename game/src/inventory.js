// EMBERFALL ISLE — inventory: slots, stacking, spoil timers, hotbar use.
import { addItem, takeItem } from './state.js';

export const MAX_STACK = 99;

export function inventoryList(state) {
  return Object.entries(state.inventory).map(([id, n]) => ({ id, n }));
}

export function inventoryCount(state) {
  return Object.values(state.inventory).reduce((a, b) => a + b, 0);
}

// Food spoilage: each stack remembers the day it was picked (state.spoil[id] = day).
export function spoilTick(state) {
  if (!state.spoil) state.spoil = {};
  for (const id of Object.keys(state.inventory)) {
    const def = state.foods && state.foods[id];
    if (!def || !def.spoilDays) continue;
    const picked = state.spoil[id] ?? state.day;
    if (state.day - picked >= def.spoilDays) {
      delete state.inventory[id];
      delete state.spoil[id];
    }
  }
}

export function eatFood(state, foodId) {
  const def = state.foods && state.foods[foodId];
  if (!def || !takeItem(state, foodId, 1)) return false;
  const p = state.player;
  p.hunger = Math.min(100, p.hunger + (def.hunger || 0));
  p.hp = Math.min(p.maxHp, p.hp + (def.health || 0));
  p.stamina = Math.min(100, p.stamina + (def.stamina || 0));
  p.temp = Math.min(100, Math.max(0, p.temp + (def.warmth || 0)));
  if (def.buff) {
    state.buffs = state.buffs || [];
    state.buffs.push({ ...def.buff, t: 0 });
  }
  state.stats.foodEaten += 1;
  return true;
}

export function useHotbar(state, slot) {
  const id = state.hotbar[slot];
  if (!id) return;
  if (state.foods && state.foods[id]) eatFood(state, id);
  else if (id === 'torch') state.torchLit = !state.torchLit;
}

export { addItem, takeItem };
