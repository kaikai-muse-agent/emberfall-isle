// Emberfall Isle — Night 3: Raise the palisade.
// Three stalkers come together. A wall turns a hunt into a siege.

export const NIGHT3 = {
  day: 3,
  goal: 'palisade',
  goalText: 'Build a wooden wall ring around the campfire.',
  raidSize: 3,
  newUnlock: 'woodenWall',
  desc: 'Night three is the first real test: a pack, not a lone hunter. Walls decide it.',
  steps: [
    { id: 'stockpile-wood', text: 'Stockpile 16 wood: the wall eats timber.', done: false },
    { id: 'craft-walls', text: 'Craft 8 wooden wall sections at the workbench.', done: false },
    { id: 'raise-ring', text: 'Raise the ring, leaving one gate facing the meadow.', done: false },
    { id: 'cook-meal', text: 'Cook a full meal: hunger must be full before the raid.', done: false },
    { id: 'hold-the-gate', text: 'Hold the gate until dawn breaks the pack.', done: false },
  ],
  tips: [
    'Walls block movement but not sight: stalkers pace outside until they find the gate.',
    'Repair with wood mid-fight; a broken wall is worse than no wall.',
    'The workbench unlocks once the axe is made — build it beside the fire.',
  ],
  raid: {
    composition: [{ id: 'stalker', n: 3 }],
    warnText: 'Three sets of eyes. The pack is circling.',
    warnSec: 25,
  },
  rewards: { xp: 120, unlocks: ['woodenWall', 'workbench', 'spikeTrap'] },
  failText: 'The pack slipped through the gaps. Build tighter next time.',
};

// One wall section: 2 wood at the workbench.
export function wallCost() {
  return { wood: 2 };
}

// The ring the goal asks for, in sections.
export function wallsNeeded() {
  return 8;
}

// Raid arrives in two waves on night three.
export function raidWaves() {
  return [{ atSec: 30, n: 2 }, { atSec: 90, n: 1 }];
}

// Ash's own words as the sun goes down, shown as intro cards.
export function introDialogue() {
  return [
    { who: 'Ash', line: 'Three of them tonight. One hunter is a test; three is a pack.' },
    { who: 'Ash', line: 'Walls. A ring of wood between me and the treeline.' },
  ];
}

// What the night teaches, in the journal the player keeps.
export function journalEntry() {
  return 'Day three. I raised a ring of pine around the fire and the pack broke against it. Walls do not make me safe — they make me a person with a home.';
}

// Weather for the night: overcast, wind rising.
export function weather() {
  return { sky: 'overcast', wind: 0.5, rain: false, visibility: 0.85 };
}

// Prep checklist the core layer shows at dawn.
export function prepChecklist() {
  return [
    { item: 'Wall sections raised', need: 8, have: 0 },
    { item: 'Wood stockpiled', need: 16, have: 0 },
    { item: 'Meal cooked', need: 1, have: 0 },
  ];
}

// Difficulty knobs for this night.
export function difficulty() {
  return { hungerRate: 1.2, coldRate: 1.0, spawnRate: 1.0 };
}
