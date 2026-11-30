// Emberfall Isle — Night 2: Craft the stone axe.
// Wood alone will not cut it anymore. Flint, fiber and a sharp edge.

export const NIGHT2 = {
  day: 2,
  goal: 'stoneAxe',
  goalText: 'Craft a stone axe and fell three pines.',
  raidSize: 1,
  newUnlock: 'stoneAxe',
  desc: 'The second night brings a single stalker to test the firelight. An axe is the answer.',
  steps: [
    { id: 'find-flint', text: 'Find 2 flint in the dry riverbeds of the meadow.', done: false },
    { id: 'craft-axe', text: 'Bind flint to a haft: 2 wood, 2 flint, 3 fiber.', done: false },
    { id: 'fell-three', text: 'Fell 3 pines with the new axe.', done: false },
    { id: 'feed-fire', text: 'Feed the campfire 2 coal or 4 wood before dusk.', done: false },
    { id: 'survive-stalker', text: 'Drive off the lone stalker with fire and axe.', done: false },
  ],
  tips: [
    'A stone axe chops in 3 swings where bare hands took 5.',
    'The stalker fears firelight: keep it between you and the dark.',
    'Cooked berries at the fire restore twice the hunger of raw ones.',
  ],
  raid: {
    composition: [{ id: 'stalker', n: 1 }],
    warnText: 'Something moves at the edge of the firelight…',
    warnSec: 20,
  },
  rewards: { xp: 80, unlocks: ['stoneAxe', 'woodenWall'] },
  failText: 'The axe was half-made when the dark came calling.',
};

// Stone axe recipe.
export function stoneAxeCost() {
  return { wood: 2, flint: 2, fiber: 3 };
}

// How many pines the goal demands.
export function treesToFell() {
  return 3;
}

// The night-two raider arrives this many seconds after dusk.
export function raidDelaySec() {
  return 45;
}

// Ash's own words as the sun goes down, shown as intro cards.
export function introDialogue() {
  return [
    { who: 'Ash', line: 'The fire held last night. Tonight something will test it.' },
    { who: 'Ash', line: 'Flint on wood. An edge changes everything.' },
  ];
}

// What the night teaches, in the journal the player keeps.
export function journalEntry() {
  return 'Day two. I bound flint to a haft and the pines fell faster. One stalker came at the firelight and left hungry. The axe is not a tool — it is a promise.';
}

// Weather for the night: light wind, no rain.
export function weather() {
  return { sky: 'clear', wind: 0.3, rain: false, visibility: 0.95 };
}

// Prep checklist the core layer shows at dawn.
export function prepChecklist() {
  return [
    { item: 'Stone axe crafted', need: 1, have: 0 },
    { item: 'Pines felled', need: 3, have: 0 },
    { item: 'Fire fed', need: 1, have: 0 },
  ];
}

// Difficulty knobs for this night.
export function difficulty() {
  return { hungerRate: 1.1, coldRate: 1.0, spawnRate: 0.5 };
}
