// Emberfall Isle — Night 1: Build the campfire.
// Ash lands at dusk with nothing. Before dark, gather, craft, light.

export const NIGHT1 = {
  day: 1,
  goal: 'campfire',
  goalText: 'Build a campfire before nightfall.',
  raidSize: 0,
  newUnlock: 'campfire',
  desc: 'Night one is a lesson in light. No raid comes — the dark itself is the enemy.',
  steps: [
    { id: 'gather-wood', text: 'Chop 4 wood from the pines near the landing.', done: false },
    { id: 'gather-stone', text: 'Pick up 4 stone from the grey boulders.', done: false },
    { id: 'gather-fiber', text: 'Cut 3 fiber from the reed grass.', done: false },
    { id: 'craft-kindling', text: 'Twist the fiber into tinder at your hands.', done: false },
    { id: 'light-fire', text: 'Place the campfire and strike flint to light it.', done: false },
  ],
  tips: [
    'Stay inside the Heartland ring: nothing hunts here by day.',
    'The fire is your save point, your stove and your heater.',
    'Eat emberberries before dark; hunger drains twice as fast at night.',
  ],
  raid: { composition: [], warnText: null, warnSec: 0 },
  rewards: { xp: 50, unlocks: ['campfire', 'torch'] },
  failText: 'The dark caught Ash cold and hungry. The island does not forgive twice.',
};

// Campfire recipe, in the shape the crafting layer reads.
export function campfireCost() {
  return { wood: 4, stone: 4, fiber: 3 };
}

// Minutes of daylight left when the night begins, for the HUD clock.
export function daylightMinutes() {
  return 12;
}

// First-night grace: no hostile spawns within this radius of the fire.
export function safeRadius() {
  return 6;
}

// Ash's own words as the sun goes down, shown as intro cards.
export function introDialogue() {
  return [
    { who: 'Ash', line: 'One island. One fire. That is the whole plan.' },
    { who: 'Ash', line: 'Wood, stone, fiber. Then light — before the dark finds me.' },
  ];
}

// What the night teaches, in the journal the player keeps.
export function journalEntry() {
  return 'Day one. The shore gave me pines and reeds. I made fire, and the dark kept its distance. Tomorrow: an edge. I need an axe.';
}

// Weather for the night: clear sky, no wind penalty.
export function weather() {
  return { sky: 'clear', wind: 0, rain: false, visibility: 1.0 };
}

// Prep checklist the core layer shows at dawn.
export function prepChecklist() {
  return [
    { item: 'Campfire lit', need: 1, have: 0 },
    { item: 'Berries eaten', need: 3, have: 0 },
    { item: 'Torch crafted', need: 1, have: 0 },
  ];
}

// Difficulty knobs for this night.
export function difficulty() {
  return { hungerRate: 1.0, coldRate: 1.0, spawnRate: 0 };
}
