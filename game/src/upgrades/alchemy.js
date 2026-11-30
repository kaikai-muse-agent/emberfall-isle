// Emberfall Isle — Alchemy camp upgrade. Brew tonics and ember salves.
export const ALCHEMY = {
  id: 'alchemy',
  name: 'Alchemy',
  level: 0,
  maxLevel: 3,
  cost: { herb: 6, ember: 2 },
  effect: 'Brew tonics, salves, and ember flasks per level',
  desc: 'Old island knowledge in a bottle. Herbs, embers, and patience.',
  apply(state) {
    const s = state || {};
    s.camp = s.camp || {};
    const lvl = ALCHEMY.level;
    s.camp.alchemyTier = lvl;
    s.camp.tonicSlots = 1 + lvl;
    s.camp.brewSpeed = 1 + lvl * 0.3;
    return s.camp;
  },
};

export function costFor(level) {
  const base = ALCHEMY.cost;
  const mult = 1 + level;
  const out = {};
  for (const k of Object.keys(base)) out[k] = base[k] * mult;
  return out;
}

export const LEVELS = [
  { level: 1, name: 'Herb Shelf', effect: 'Healing tonic unlocked, 2 brew slots', desc: 'Dried herbs, clean jars, and a mortar.' },
  { level: 2, name: 'Ember Still', effect: 'Ember flask unlocked, 3 brew slots', desc: 'A still that coaxes fire from herbs.' },
  { level: 3, name: 'Island Alchemy', effect: 'Golem salve unlocked, 4 brew slots', desc: 'The old recipes, whole and working.' },
];

// Brews available at this level.
export function unlockedBrews(level) {
  const list = [];
  if (level >= 1) list.push('healing-tonic', 'stamina-draught', 'warmth-tea');
  if (level >= 2) list.push('ember-flask', 'night-eye-drops', 'antidote');
  if (level >= 3) list.push('golem-salve', 'stalker-ward', 'emberElixir');
  return list;
}

// Health restored by a healing tonic brewed here.
export function tonicHeal(level) {
  return 20 + level * 15;
}

// Brew slots that can work at once.
export function brewSlots(level) {
  return 1 + level;
}

// Brew time multiplier (lower is faster).
export function brewTimeMult(level) {
  return 1 / (1 + level * 0.3);
}

// Herbs consumed per brew (efficient alchemy wastes less).
export function herbsPerBrew(level) {
  return Math.max(1, 3 - Math.floor(level / 2));
}

// Duration in seconds of a brewed buff.
export function buffSeconds(level) {
  return 60 + level * 60;
}

// Whether brews can cure the Stalker's chill.
export function curesChill(level) {
  return level >= 2;
}

export function journalLine(level) {
  return [
    'Herbs dry in the sun, but I know only half their uses.',
    'Herb shelf stocked. The first tonic closed a wound clean.',
    'Ember still hisses. The flasks glow faintly orange.',
    'Island alchemy. The old recipes are mine now.',
  ][level] || 'The still bubbles.';
}
