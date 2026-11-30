// Emberfall Isle — Night 6: The Boss patrols.
// The Ember Golem walks the outer ring tonight. Do not meet it unready.

export const NIGHT6 = {
  day: 6,
  goal: 'bossPatrol',
  goalText: 'Survive the Ember Golem’s patrol — or drive it off.',
  raidSize: 8,
  newUnlock: 'ironGear',
  desc: 'Night six: the ground shakes. The Golem walks, and the pack follows in its wake.',
  steps: [
    { id: 'forge-iron', text: 'Smelt 4 iron ingots for iron gear.', done: false },
    { id: 'craft-iron-sword', text: 'Forge the iron sword: 3 iron, 1 wood, 1 leather.', done: false },
    { id: 'reinforce-walls', text: 'Upgrade 4 walls to iron-banded strength.', done: false },
    { id: 'face-golem', text: 'Face the Ember Golem when it reaches the camp.', done: false },
    { id: 'survive-dawn', text: 'Be standing when the sun comes up.', done: false },
  ],
  tips: [
    'The Golem is slow but unstoppable: kite it through your spike traps.',
    'Its slam breaks one wall section — keep spare wood on hand.',
    'Iron ore hides in the snow heights and the deep caves.',
  ],
  raid: {
    composition: [{ id: 'emberGolem', n: 1 }, { id: 'stalker', n: 5 }, { id: 'brute', n: 2 }],
    warnText: 'The ground shakes. Something enormous is walking this way.',
    warnSec: 40,
  },
  rewards: { xp: 300, unlocks: ['ironGear', 'ironSword', 'emberCrystal'] },
  failText: 'The Golem walked through the camp like a storm through grass.',
};

// Iron sword recipe.
export function ironSwordCost() {
  return { iron: 3, wood: 1, leather: 1 };
}

// The Golem arrives this many seconds after dusk; the pack follows.
export function golemDelaySec() {
  return 60;
}

// Boss health pool for the night-six patrol.
export function golemHp() {
  return 600;
}

// Kiting route: traps the goal expects set along the approach.
export function trapsNeeded() {
  return 6;
}

// Ash's own words as the sun goes down, shown as intro cards.
export function introDialogue() {
  return [
    { who: 'Ash', line: 'The ground is shaking. Something old is walking the outer ring.' },
    { who: 'Ash', line: 'Iron in my hand, traps on the path. Let it come.' },
  ];
}

// What the night teaches, in the journal the player keeps.
export function journalEntry() {
  return 'Day six. I saw the Ember Golem — a walking furnace of stone and fire. It broke a wall with one blow and I broke its patience with six traps and an iron edge. It left. It will be back.';
}

// Weather for the night: ash falling like snow on the scorched side.
export function weather() {
  return { sky: 'ashfall', wind: 0.6, rain: false, visibility: 0.75 };
}

// Prep checklist the core layer shows at dawn.
export function prepChecklist() {
  return [
    { item: 'Iron sword forged', need: 1, have: 0 },
    { item: 'Iron ingots smelted', need: 4, have: 0 },
    { item: 'Walls reinforced', need: 4, have: 0 },
    { item: 'Spike traps set', need: 6, have: 0 },
  ];
}

// Difficulty knobs for this night.
export function difficulty() {
  return { hungerRate: 1.3, coldRate: 1.1, spawnRate: 2.2 };
}
