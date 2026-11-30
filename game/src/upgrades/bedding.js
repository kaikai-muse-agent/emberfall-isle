// Emberfall Isle — Bedding camp upgrade. Better sleep, more recovery.
export const BEDDING = {
  id: 'bedding',
  name: 'Bedding',
  level: 0,
  maxLevel: 3,
  cost: { hide: 4, fiber: 6 },
  effect: 'Sleep restores more health and stamina per level',
  desc: 'Soft furs, deep sleep. Tomorrow starts in the bed.',
  apply(state) {
    const s = state || {};
    s.camp = s.camp || {};
    const lvl = BEDDING.level;
    s.camp.sleepHeal = 10 + lvl * 15;
    s.camp.sleepStamina = 40 + lvl * 20;
    s.camp.bedCount = 1 + lvl;
    return s.camp;
  },
};

export function costFor(level) {
  const base = BEDDING.cost;
  const mult = 1 + level;
  const out = {};
  for (const k of Object.keys(base)) out[k] = base[k] * mult;
  return out;
}

export const LEVELS = [
  { level: 1, name: 'Fur Bedroll', effect: 'Sleep heals 25, stamina +60', desc: 'A bedroll of cured furs on a pine frame.' },
  { level: 2, name: 'Straw Mattress', effect: 'Sleep heals 40, stamina +80', desc: 'A real mattress, stuffed with dry grass.' },
  { level: 3, name: 'Ember Quilt', effect: 'Sleep heals 55, stamina +100', desc: 'A quilt stitched with ember thread. Warm all night.' },
];

// Health restored by a full night of sleep.
export function sleepHeal(level) {
  return 10 + level * 15;
}

// Stamina restored by a full night of sleep.
export function sleepStamina(level) {
  return 40 + level * 20;
}

// Beds available in camp.
export function bedCount(level) {
  return 1 + level;
}

// Hours of sleep needed for full recovery (fewer with comfort).
export function sleepHours(level) {
  return Math.max(4, 8 - level);
}

// Warmth retained while sleeping outside the fire's glow.
export function sleepWarmth(level) {
  return level * 8;
}

// Whether sleep can be taken during the day for a short rest.
export function allowsNap(level) {
  return level >= 1;
}

// Health restored by a short nap (half a night).
export function napHeal(level) {
  return Math.round(sleepHeal(level) / 2);
}

export function journalLine(level) {
  return [
    'Sleeping on cold ground. Every morning starts stiff.',
    'Fur bedroll. The first night I woke without aching.',
    'Straw mattress. Sleep comes fast and deep now.',
    'Ember quilt. I dream of home, warm and safe.',
  ][level] || 'The bed is made.';
}
