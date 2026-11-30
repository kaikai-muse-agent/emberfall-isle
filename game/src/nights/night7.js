// Emberfall Isle — Night 7: Hold until dawn. Victory.
// The final night throws the whole island at the camp. Survive it
// and the sun rises on a home, not a grave.

export const NIGHT7 = {
  day: 7,
  goal: 'surviveDawn',
  goalText: 'Hold the camp until dawn on the seventh night. Win.',
  raidSize: 12,
  newUnlock: 'victory',
  desc: 'The last night. Every stalker, every brute, and the Golem once more. Hold until dawn.',
  steps: [
    { id: 'full-prep', text: 'Full preparation: walls repaired, traps reset, food cooked.', done: false },
    { id: 'crystal-ward', text: 'Set the ember crystal ward: light that burns the dark back.', done: false },
    { id: 'wave-one', text: 'Break the first wave of six.', done: false },
    { id: 'wave-two', text: 'Break the second wave — and the Golem’s return.', done: false },
    { id: 'hold-dawn', text: 'Stand in the dawn light. Emberfall Isle is yours.', done: false },
  ],
  tips: [
    'The crystal ward doubles trap damage inside its light.',
    'Save one salve for the final wave; the Golem hits hardest last.',
    'When the dawn horn sounds, the raid breaks — survive to hear it.',
  ],
  raid: {
    composition: [
      { id: 'stalker', n: 7 }, { id: 'brute', n: 4 }, { id: 'emberGolem', n: 1 },
    ],
    warnText: 'The island itself is coming. This is the last night.',
    warnSec: 45,
  },
  rewards: { xp: 500, unlocks: ['victory', 'endlessMode', 'newGamePlus'] },
  failText: 'Dawn came, but Ash did not see it. The isle keeps its seventh night.',
};

// Victory condition the core layer checks at dawn.
export function victoryCheck(state) {
  return state.day >= 7 && state.alive && state.campIntact;
}

// The final night's waves: probe, push, then the Golem.
export function raidWaves() {
  return [
    { atSec: 20, n: 6 },
    { atSec: 90, n: 5 },
    { atSec: 160, n: 1, boss: true },
  ];
}

// Dawn arrives this many seconds after dusk on night seven.
export function dawnAfterSec() {
  return 240;
}

// What the win screen shows.
export function victoryText() {
  return 'Seven nights. One fire. Emberfall Isle is home now.';
}

// Ash's own words as the sun goes down, shown as intro cards.
export function introDialogue() {
  return [
    { who: 'Ash', line: 'The last night. Everything the island has, all at once.' },
    { who: 'Ash', line: 'I did not come here to survive. I came here to stay.' },
  ];
}

// What the night teaches, in the journal the player keeps.
export function journalEntry() {
  return 'Day seven. The last night came with everything — pack, brutes, and the Golem. The crystal ward burned bright, the traps held, and when the horn sounded the dark broke like a wave. Emberfall Isle is home now.';
}

// Weather for the final night: storm breaking into dawn.
export function weather() {
  return { sky: 'storm', wind: 1.0, rain: true, visibility: 0.7 };
}

// Prep checklist the core layer shows at dawn.
export function prepChecklist() {
  return [
    { item: 'Walls fully repaired', need: 1, have: 0 },
    { item: 'Traps reset', need: 6, have: 0 },
    { item: 'Crystal ward set', need: 1, have: 0 },
    { item: 'Salve in pack', need: 2, have: 0 },
    { item: 'Feast cooked', need: 1, have: 0 },
  ];
}

// Difficulty knobs for this night.
export function difficulty() {
  return { hungerRate: 1.4, coldRate: 1.2, spawnRate: 3.0 };
}

// Endless mode unlocks after the win: nights keep coming, harder.
export function endlessRules() {
  return { raidGrowth: 1.25, startDay: 8, capDay: 30 };
}
