// First Craft — turn raw wood and stone into a tool by hand.
// Every survivor on Emberfall Isle starts here: two sticks, one
// sharp edge, and the realisation that the island can be shaped.
export const FIRST_CRAFT = {
  id: 'first-craft',
  name: 'First Craft',
  icon: 'hammer',
  desc: 'Craft your first item by hand at the crafting menu.',
  check(state) {
    if (!state || typeof state !== 'object') return false;
    const crafted = state.craftedCount || 0;
    const items = state.craftedItems || [];
    if (crafted >= 1) return true;
    if (Array.isArray(items) && items.length >= 1) return true;
    // A workbench, furnace or cookpot in the world proves a craft
    // happened even if the counter was reset by an old save.
    const built = state.buildingsBuilt || 0;
    const stations = state.stationsBuilt || 0;
    if (built >= 1 && stations >= 1) return true;
    return false;
  },
  progress(state) {
    if (!state) return 0;
    if (this.check(state)) return 1;
    return Math.min(1, (state.craftedCount || 0));
  },
  reward: { xp: 25, title: 'Maker' },
  secret: false,
  tier: 1,
};

export const FIRST_CRAFT_HINTS = [
  'Open the crafting menu and make a stone axe first.',
  'Wood and stone are plentiful in the inner ring near spawn.',
  'A workbench unlocks better recipes once you have planks.',
];

export function craftedCount(state) {
  if (!state || typeof state !== 'object') return 0;
  if (typeof state.craftedCount === 'number') return state.craftedCount;
  if (Array.isArray(state.craftedItems)) return state.craftedItems.length;
  return 0;
}

export function firstCraftDone(state) {
  return FIRST_CRAFT.check(state);
}

// Record one completed craft, returning a shallow copy so callers
// never mutate the live state object by accident.
export function onCraft(state, itemId) {
  if (!state || typeof state !== 'object') return state;
  const next = { ...state };
  next.craftedCount = (next.craftedCount || 0) + 1;
  const items = Array.isArray(next.craftedItems) ? [...next.craftedItems] : [];
  if (itemId) items.push(itemId);
  next.craftedItems = items;
  next.lastCraftedId = itemId || null;
  next.lastCraftedAtDay = next.day || 1;
  return next;
}

export function firstCraftSummary(state) {
  const done = FIRST_CRAFT.check(state);
  return {
    id: FIRST_CRAFT.id,
    name: FIRST_CRAFT.name,
    done,
    crafted: craftedCount(state),
    hint: done ? 'Hands that make, survive.' : FIRST_CRAFT_HINTS[0],
  };
}

