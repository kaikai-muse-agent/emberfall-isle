// Ashwood Bow — Emberfall Isle crafting recipe. Station: workbench; Ash crafts it by hand at camp.
export const Bow = {
  id: 'bow',
  name: 'Ashwood Bow',
  station: 'workbench',
  inputs: { wood: 4, fiber: 3, hide: 1 },
  output: { id: 'bow', n: 1 },
  timeSec: 25,
  unlockTech: 'workbench',
  desc: 'A flexible ashwood bow strung with twisted fiber. Lets Ash hunt grazers and answer predators from a safe distance.',
  steps: [
    'Season an ashwood stave.',
    'Shape the limbs with a knife.',
    'Twist fiber into a bowstring.',
    'String it and test the draw.',
  ],
  tips: [
    'Craft near a campfire: warmth keeps Ash steady while the work takes time.',
    'Check the pack first; missing one input stalls the whole craft.',
    'Better stations cut the craft time and unlock stronger versions later.',
  ],
};

// Crafting helpers used by the core loop: cost checks and progress text.
export function canCraft(inventory) {
  const inputs = Bow.inputs;
  for (const key of Object.keys(inputs)) {
    if ((inventory[key] || 0) < inputs[key]) return false;
  }
  return true;
}
export function missingInputs(inventory) {
  const missing = [];
  const inputs = Bow.inputs;
  for (const key of Object.keys(inputs)) {
    const need = inputs[key] - (inventory[key] || 0);
    if (need > 0) missing.push({ item: key, need });
  }
  return missing;
}
export function craftCostText() {
  const parts = [];
  const inputs = Bow.inputs;
  for (const key of Object.keys(inputs)) parts.push(inputs[key] + ' ' + key);
  return parts.join(' + ');
}
export function craftTimeLeft(elapsedSec) {
  const left = Bow.timeSec - elapsedSec;
  return left > 0 ? left : 0;
}
export function craftSummary() {
  return Bow.name + ' (' + Bow.station + ', ' + Bow.timeSec + 's): ' + craftCostText();
}
export function stationLabel() {
  const labels = {
    hand: 'by hand at camp',
    workbench: 'at the workbench',
    furnace: 'at the furnace',
    forge: 'at the forge',
    cookpot: 'at the cookpot',
    tannery: 'at the tannery',
    alchemy: 'at the alchemy bench',
  };
  return labels[Bow.station] || 'by hand';
}
export function unlockNote() {
  if (Bow.unlockTech === 'none') return 'Available from the first day.';
  return 'Requires the ' + Bow.unlockTech + ' to be built first.';
}

