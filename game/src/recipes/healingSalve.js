// Healing Salve — Emberfall Isle crafting recipe. Station: cookpot; Ash crafts it by hand at camp.
export const HealingSalve = {
  id: 'healingSalve',
  name: 'Healing Salve',
  station: 'cookpot',
  inputs: { herb: 3, berry: 2, resin: 1 },
  output: { id: 'healingSalve', n: 1 },
  timeSec: 12,
  unlockTech: 'cookpot',
  desc: 'Pounded herbs and berries simmered into a thick salve. Rubbed on scrapes it closes them before the night raid begins.',
  steps: [
    'Pound herbs and berries to pulp.',
    'Simmer the pulp in the cookpot.',
    'Stir in resin to thicken.',
    'Cool and jar the salve.',
  ],
  tips: [
    'Craft near a campfire: warmth keeps Ash steady while the work takes time.',
    'Check the pack first; missing one input stalls the whole craft.',
    'Better stations cut the craft time and unlock stronger versions later.',
  ],
};

// Crafting helpers used by the core loop: cost checks and progress text.
export function canCraft(inventory) {
  const inputs = HealingSalve.inputs;
  for (const key of Object.keys(inputs)) {
    if ((inventory[key] || 0) < inputs[key]) return false;
  }
  return true;
}
export function missingInputs(inventory) {
  const missing = [];
  const inputs = HealingSalve.inputs;
  for (const key of Object.keys(inputs)) {
    const need = inputs[key] - (inventory[key] || 0);
    if (need > 0) missing.push({ item: key, need });
  }
  return missing;
}
export function craftCostText() {
  const parts = [];
  const inputs = HealingSalve.inputs;
  for (const key of Object.keys(inputs)) parts.push(inputs[key] + ' ' + key);
  return parts.join(' + ');
}
export function craftTimeLeft(elapsedSec) {
  const left = HealingSalve.timeSec - elapsedSec;
  return left > 0 ? left : 0;
}
export function craftSummary() {
  return HealingSalve.name + ' (' + HealingSalve.station + ', ' + HealingSalve.timeSec + 's): ' + craftCostText();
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
  return labels[HealingSalve.station] || 'by hand';
}
export function unlockNote() {
  if (HealingSalve.unlockTech === 'none') return 'Available from the first day.';
  return 'Requires the ' + HealingSalve.unlockTech + ' to be built first.';
}

