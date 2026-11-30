// Stone Axe — Emberfall Isle crafting recipe. Station: hand; Ash crafts it by hand at camp.
export const StoneAxe = {
  id: 'stoneAxe',
  name: 'Stone Axe',
  station: 'hand',
  inputs: { wood: 2, stone: 2 },
  output: { id: 'stoneAxe', n: 1 },
  timeSec: 6,
  unlockTech: 'none',
  desc: 'Ash\'s first real tool: a sharp stone head lashed to a wooden haft. It chops trees and doubles as a weak weapon in a pinch.',
  steps: [
    'Pick a flat stone with one sharp edge.',
    'Split a haft from a straight branch.',
    'Lash the head tight with fiber cord.',
    'Test the swing on a sapling.',
  ],
  tips: [
    'Craft near a campfire: warmth keeps Ash steady while the work takes time.',
    'Check the pack first; missing one input stalls the whole craft.',
    'Better stations cut the craft time and unlock stronger versions later.',
  ],
};

// Crafting helpers used by the core loop: cost checks and progress text.
export function canCraft(inventory) {
  const inputs = StoneAxe.inputs;
  for (const key of Object.keys(inputs)) {
    if ((inventory[key] || 0) < inputs[key]) return false;
  }
  return true;
}
export function missingInputs(inventory) {
  const missing = [];
  const inputs = StoneAxe.inputs;
  for (const key of Object.keys(inputs)) {
    const need = inputs[key] - (inventory[key] || 0);
    if (need > 0) missing.push({ item: key, need });
  }
  return missing;
}
export function craftCostText() {
  const parts = [];
  const inputs = StoneAxe.inputs;
  for (const key of Object.keys(inputs)) parts.push(inputs[key] + ' ' + key);
  return parts.join(' + ');
}
export function craftTimeLeft(elapsedSec) {
  const left = StoneAxe.timeSec - elapsedSec;
  return left > 0 ? left : 0;
}
export function craftSummary() {
  return StoneAxe.name + ' (' + StoneAxe.station + ', ' + StoneAxe.timeSec + 's): ' + craftCostText();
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
  return labels[StoneAxe.station] || 'by hand';
}
export function unlockNote() {
  if (StoneAxe.unlockTech === 'none') return 'Available from the first day.';
  return 'Requires the ' + StoneAxe.unlockTech + ' to be built first.';
}

