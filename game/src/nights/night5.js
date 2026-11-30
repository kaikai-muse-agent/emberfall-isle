// Emberfall Isle — Night 5: The night raid.
// No new building tonight — the island sends everything it has.

export const NIGHT5 = {
  day: 5,
  goal: 'surviveRaid',
  goalText: 'Survive the night raid: six hunters, no mercy.',
  raidSize: 6,
  newUnlock: 'spikeTrap',
  desc: 'Night five is a siege, not a lesson. Traps, walls and nerve, all at once.',
  steps: [
    { id: 'set-traps', text: 'Set 4 spike traps outside the gate and the weak wall.', done: false },
    { id: 'stock-arrows', text: 'Craft 20 arrows; the bow keeps the pack at range.', done: false },
    { id: 'cook-feast', text: 'Cook a feast: full hunger, full stamina, salve ready.', done: false },
    { id: 'hold-until-dawn', text: 'Hold the camp until the dawn horn sounds.', done: false },
  ],
  tips: [
    'Spike traps wound the first charger and slow the rest.',
    'Stalkers focus the gate; brutes smash the nearest wall.',
    'A torch thrown at a stalker drives it back for ten seconds.',
  ],
  raid: {
    composition: [{ id: 'stalker', n: 4 }, { id: 'brute', n: 2 }],
    warnText: 'The whole treeline is moving. Hold the camp!',
    warnSec: 30,
  },
  rewards: { xp: 220, unlocks: ['spikeTrap', 'bow', 'ironGate'] },
  failText: 'The camp fell in the dark. The fire is out, but Ash still breathes.',
};

// Spike trap recipe: 2 wood, 1 flint each.
export function trapCost() {
  return { wood: 2, flint: 1 };
}

// Traps the goal asks for.
export function trapsNeeded() {
  return 4;
}

// Raid waves: a probe, then the main push.
export function raidWaves() {
  return [{ atSec: 20, n: 2 }, { atSec: 75, n: 4 }];
}

// Arrows the goal asks Ash to have ready.
export function arrowsNeeded() {
  return 20;
}

// Ash's own words as the sun goes down, shown as intro cards.
export function introDialogue() {
  return [
    { who: 'Ash', line: 'Six hunters. No new building tonight — only holding.' },
    { who: 'Ash', line: 'Traps outside, bow in hand, fire at my back.' },
  ];
}

// What the night teaches, in the journal the player keeps.
export function journalEntry() {
  return 'Day five. The island sent six and I sent them back bleeding. The traps sang, the bow sang, and the gate held. I am no longer prey that got lucky — I am a camp that fights back.';
}

// Weather for the night: hard wind, clear sky, bright moon.
export function weather() {
  return { sky: 'clear', wind: 0.8, rain: false, visibility: 0.9 };
}

// Prep checklist the core layer shows at dawn.
export function prepChecklist() {
  return [
    { item: 'Spike traps set', need: 4, have: 0 },
    { item: 'Arrows crafted', need: 20, have: 0 },
    { item: 'Feast cooked', need: 1, have: 0 },
    { item: 'Salve ready', need: 1, have: 0 },
  ];
}

// Difficulty knobs for this night.
export function difficulty() {
  return { hungerRate: 1.3, coldRate: 1.0, spawnRate: 1.8 };
}
