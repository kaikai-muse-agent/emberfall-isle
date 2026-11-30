// Chef — cook ten real meals at the cookpot.
// Raw berries keep you alive; a cooked meal keeps you strong.
// Ash learns that fire is not only for warmth, but for flavour.
export const CHEF = {
  id: 'chef',
  name: 'Chef',
  icon: 'pot',
  desc: 'Cook 10 meals at a cookpot or campfire.',
  check(state) {
    if (!state || typeof state !== 'object') return false;
    const meals = state.mealsCooked || 0;
    const log = state.mealLog || [];
    if (meals >= 10) return true;
    if (Array.isArray(log) && log.length >= 10) return true;
    const food = state.foodGathered || {};
    if ((food.cookedMeal || 0) >= 10) return true;
    return false;
  },
  progress(state) {
    if (!state) return 0;
    if (this.check(state)) return 1;
    return Math.min(1, (state.mealsCooked || 0) / 10);
  },
  reward: { xp: 150, title: 'Camp Chef' },
  secret: false,
  tier: 2,
};

export const CHEF_RECIPES = ['roast-meat', 'fish-stew', 'berry-porridge', 'herb-soup'];

export function mealsCooked(state) {
  if (!state || typeof state !== 'object') return 0;
  if (typeof state.mealsCooked === 'number') return state.mealsCooked;
  if (Array.isArray(state.mealLog)) return state.mealLog.length;
  return 0;
}

export function chefDone(state) {
  return CHEF.check(state);
}

export function onCook(state, mealId) {
  if (!state || typeof state !== 'object') return state;
  const next = { ...state };
  next.mealsCooked = (next.mealsCooked || 0) + 1;
  const log = Array.isArray(next.mealLog) ? [...next.mealLog] : [];
  log.push({ id: mealId || 'roast-meat', day: next.day || 1 });
  next.mealLog = log;
  next.hunger = Math.min(100, (next.hunger || 50) + 10);
  return next;
}

export function chefSummary(state) {
  const done = CHEF.check(state);
  const n = mealsCooked(state);
  return {
    id: CHEF.id,
    name: CHEF.name,
    done,
    meals: n,
    remaining: Math.max(0, 10 - n),
    hint: done ? 'The camp smells of dinner.' : 'Cook meat and fish; raw food fills less.',
  };
}

