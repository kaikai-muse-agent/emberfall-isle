// Emberfall Isle — Night 4: Fire the furnace.
// Copper and iron change the game — but only if the furnace is lit.

export const NIGHT4 = {
  day: 4,
  goal: 'furnace',
  goalText: 'Build a furnace and smelt your first copper ingot.',
  raidSize: 4,
  newUnlock: 'furnace',
  desc: 'Night four: the raid grows teeth, and the island offers metal in return.',
  steps: [
    { id: 'mine-copper', text: 'Mine 3 copper ore from the cave mouths in the forest.', done: false },
    { id: 'gather-clay', text: 'Dig 6 clay from the marsh banks.', done: false },
    { id: 'build-furnace', text: 'Build the furnace: 8 stone, 6 clay, 2 coal.', done: false },
    { id: 'smelt-first', text: 'Smelt your first copper ingot before dusk.', done: false },
    { id: 'survive-four', text: 'Survive the four-stalker raid behind your walls.', done: false },
  ],
  tips: [
    'Copper veins glow orange in the cave mouths — bring a torch.',
    'The furnace eats coal; keep at least 4 lumps in reserve.',
    'A copper axe chops twice as fast and hits twice as hard.',
  ],
  raid: {
    composition: [{ id: 'stalker', n: 3 }, { id: 'brute', n: 1 }],
    warnText: 'A heavier tread joins the pack tonight.',
    warnSec: 25,
  },
  rewards: { xp: 160, unlocks: ['furnace', 'copperAxe', 'copperPickaxe'] },
  failText: 'The furnace went cold. The metal stayed in the ground.',
};

// Furnace recipe.
export function furnaceCost() {
  return { stone: 8, clay: 6, coal: 2 };
}

// Smelting: 1 ore + 1 coal, this many seconds per ingot.
export function smeltTimeSec() {
  return 20;
}

// First copper tools the furnace unlocks.
export function copperUnlocks() {
  return ['copperAxe', 'copperPickaxe', 'copperSword'];
}

// Ash's own words as the sun goes down, shown as intro cards.
export function introDialogue() {
  return [
    { who: 'Ash', line: 'Stone breaks. Copper cuts. The caves are calling.' },
    { who: 'Ash', line: 'Tonight the pack brings a brute. The walls had better hold.' },
  ];
}

// What the night teaches, in the journal the player keeps.
export function journalEntry() {
  return 'Day four. The furnace breathed its first orange breath and gave me copper. A brute threw itself at the wall and the wall answered. Metal changes the arithmetic of survival.';
}

// Weather for the night: cold drizzle on the marsh side.
export function weather() {
  return { sky: 'rain', wind: 0.4, rain: true, visibility: 0.8 };
}

// Prep checklist the core layer shows at dawn.
export function prepChecklist() {
  return [
    { item: 'Furnace built', need: 1, have: 0 },
    { item: 'Copper ingot smelted', need: 1, have: 0 },
    { item: 'Coal in reserve', need: 4, have: 0 },
  ];
}

// Difficulty knobs for this night.
export function difficulty() {
  return { hungerRate: 1.2, coldRate: 1.2, spawnRate: 1.3 };
}
