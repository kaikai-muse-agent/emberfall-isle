// Leather Armor — Emberfall Isle crafting recipe. Station: tannery; Ash crafts it by hand at camp.
export const LeatherArmor = {
  id: 'leatherArmor',
  name: 'Leather Armor',
  station: 'tannery',
  inputs: { hide: 5, fiber: 3 },
  output: { id: 'leatherArmor', n: 1 },
  timeSec: 30,
  unlockTech: 'tannery',
  desc: 'Cured hide stitched over a fiber backing. It turns a predator\'s glancing bite into a bruise instead of a wound.',
  steps: [
    'Cure the hides at the tannery.',
    'Cut panels to Ash measure.',
    'Stitch fiber backing inside.',
    'Fit straps and buckles.',
  ],
  tips: [
    'Craft near a campfire: warmth keeps Ash steady while the work takes time.',
    'Check the pack first; missing one input stalls the whole craft.',
    'Better stations cut the craft time and unlock stronger versions later.',
  ],
};

// Crafting helpers used by the core loop: cost checks and progress text.
export function canCraft(inventory) {
  const inputs = LeatherArmor.inputs;
  for (const key of Object.keys(inputs)) {
    if ((inventory[key] || 0) < inputs[key]) return false;
  }
  return true;
}
export function missingInputs(inventory) {
  const missing = [];
  const inputs = LeatherArmor.inputs;
  for (const key of Object.keys(inputs)) {
    const need = inputs[key] - (inventory[key] || 0);
    if (need > 0) missing.push({ item: key, need });
  }
  return missing;
}
export function craftCostText() {
  const parts = [];
  const inputs = LeatherArmor.inputs;
  for (const key of Object.keys(inputs)) parts.push(inputs[key] + ' ' + key);
  return parts.join(' + ');
}
export function craftTimeLeft(elapsedSec) {
  const left = LeatherArmor.timeSec - elapsedSec;
  return left > 0 ? left : 0;
}
export function craftSummary() {
  return LeatherArmor.name + ' (' + LeatherArmor.station + ', ' + LeatherArmor.timeSec + 's): ' + craftCostText();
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
  return labels[LeatherArmor.station] || 'by hand';
}
export function unlockNote() {
  if (LeatherArmor.unlockTech === 'none') return 'Available from the first day.';
  return 'Requires the ' + LeatherArmor.unlockTech + ' to be built first.';
}

