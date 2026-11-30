// Copper Axe — Emberfall Isle crafting recipe. Station: forge; Ash crafts it by hand at camp.
export const CopperAxe = {
  id: 'copperAxe',
  name: 'Copper Axe',
  station: 'forge',
  inputs: { wood: 2, copper: 3, hide: 1 },
  output: { id: 'copperAxe', n: 1 },
  timeSec: 20,
  unlockTech: 'forge',
  desc: 'A cast copper head on a haft wrapped in hide. Chops twice as fast as stone and lasts far longer in the outer ring.',
  steps: [
    'Smelt copper ore in the forge.',
    'Pour the head into a stone mould.',
    'Fit the haft and quench the edge.',
    'Wrap the grip in hide strips.',
  ],
  tips: [
    'Craft near a campfire: warmth keeps Ash steady while the work takes time.',
    'Check the pack first; missing one input stalls the whole craft.',
    'Better stations cut the craft time and unlock stronger versions later.',
  ],
};

// Crafting helpers used by the core loop: cost checks and progress text.
export function canCraft(inventory) {
  const inputs = CopperAxe.inputs;
  for (const key of Object.keys(inputs)) {
    if ((inventory[key] || 0) < inputs[key]) return false;
  }
  return true;
}
export function missingInputs(inventory) {
  const missing = [];
  const inputs = CopperAxe.inputs;
  for (const key of Object.keys(inputs)) {
    const need = inputs[key] - (inventory[key] || 0);
    if (need > 0) missing.push({ item: key, need });
  }
  return missing;
}
export function craftCostText() {
  const parts = [];
  const inputs = CopperAxe.inputs;
  for (const key of Object.keys(inputs)) parts.push(inputs[key] + ' ' + key);
  return parts.join(' + ');
}
export function craftTimeLeft(elapsedSec) {
  const left = CopperAxe.timeSec - elapsedSec;
  return left > 0 ? left : 0;
}
export function craftSummary() {
  return CopperAxe.name + ' (' + CopperAxe.station + ', ' + CopperAxe.timeSec + 's): ' + craftCostText();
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
  return labels[CopperAxe.station] || 'by hand';
}
export function unlockNote() {
  if (CopperAxe.unlockTech === 'none') return 'Available from the first day.';
  return 'Requires the ' + CopperAxe.unlockTech + ' to be built first.';
}

