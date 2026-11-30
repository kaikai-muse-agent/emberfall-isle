// Stone Pickaxe — Emberfall Isle crafting recipe. Station: hand; Ash crafts it by hand at camp.
export const StonePickaxe = {
  id: 'stonePickaxe',
  name: 'Stone Pickaxe',
  station: 'hand',
  inputs: { wood: 2, stone: 3 },
  output: { id: 'stonePickaxe', n: 1 },
  timeSec: 8,
  unlockTech: 'none',
  desc: 'A pointed stone pick for cracking boulders and ore veins. Without it, the isle\'s copper and crystal stay locked in rock.',
  steps: [
    'Knapp a pointed stone head.',
    'Notch the haft for the head.',
    'Bind it with fiber cord.',
    'Strike a boulder to test the point.',
  ],
  tips: [
    'Craft near a campfire: warmth keeps Ash steady while the work takes time.',
    'Check the pack first; missing one input stalls the whole craft.',
    'Better stations cut the craft time and unlock stronger versions later.',
  ],
};

// Crafting helpers used by the core loop: cost checks and progress text.
export function canCraft(inventory) {
  const inputs = StonePickaxe.inputs;
  for (const key of Object.keys(inputs)) {
    if ((inventory[key] || 0) < inputs[key]) return false;
  }
  return true;
}
export function missingInputs(inventory) {
  const missing = [];
  const inputs = StonePickaxe.inputs;
  for (const key of Object.keys(inputs)) {
    const need = inputs[key] - (inventory[key] || 0);
    if (need > 0) missing.push({ item: key, need });
  }
  return missing;
}
export function craftCostText() {
  const parts = [];
  const inputs = StonePickaxe.inputs;
  for (const key of Object.keys(inputs)) parts.push(inputs[key] + ' ' + key);
  return parts.join(' + ');
}
export function craftTimeLeft(elapsedSec) {
  const left = StonePickaxe.timeSec - elapsedSec;
  return left > 0 ? left : 0;
}
export function craftSummary() {
  return StonePickaxe.name + ' (' + StonePickaxe.station + ', ' + StonePickaxe.timeSec + 's): ' + craftCostText();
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
  return labels[StonePickaxe.station] || 'by hand';
}
export function unlockNote() {
  if (StonePickaxe.unlockTech === 'none') return 'Available from the first day.';
  return 'Requires the ' + StonePickaxe.unlockTech + ' to be built first.';
}

