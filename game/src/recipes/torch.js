// Pine Torch — Emberfall Isle crafting recipe. Station: hand; Ash crafts it by hand at camp.
export const Torch = {
  id: 'torch',
  name: 'Pine Torch',
  station: 'hand',
  inputs: { wood: 1, fiber: 2, resin: 1 },
  output: { id: 'torch', n: 1 },
  timeSec: 4,
  unlockTech: 'none',
  desc: 'A resin-dipped pine torch. It pushes back the dark around Ash and keeps the Night Stalker at arm\'s length for a while.',
  steps: [
    'Cut a pine branch to arm length.',
    'Wrap the head in dry fiber.',
    'Dip the head in pine resin.',
    'Let it set before lighting.',
  ],
  tips: [
    'Craft near a campfire: warmth keeps Ash steady while the work takes time.',
    'Check the pack first; missing one input stalls the whole craft.',
    'Better stations cut the craft time and unlock stronger versions later.',
  ],
};

// Crafting helpers used by the core loop: cost checks and progress text.
export function canCraft(inventory) {
  const inputs = Torch.inputs;
  for (const key of Object.keys(inputs)) {
    if ((inventory[key] || 0) < inputs[key]) return false;
  }
  return true;
}
export function missingInputs(inventory) {
  const missing = [];
  const inputs = Torch.inputs;
  for (const key of Object.keys(inputs)) {
    const need = inputs[key] - (inventory[key] || 0);
    if (need > 0) missing.push({ item: key, need });
  }
  return missing;
}
export function craftCostText() {
  const parts = [];
  const inputs = Torch.inputs;
  for (const key of Object.keys(inputs)) parts.push(inputs[key] + ' ' + key);
  return parts.join(' + ');
}
export function craftTimeLeft(elapsedSec) {
  const left = Torch.timeSec - elapsedSec;
  return left > 0 ? left : 0;
}
export function craftSummary() {
  return Torch.name + ' (' + Torch.station + ', ' + Torch.timeSec + 's): ' + craftCostText();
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
  return labels[Torch.station] || 'by hand';
}
export function unlockNote() {
  if (Torch.unlockTech === 'none') return 'Available from the first day.';
  return 'Requires the ' + Torch.unlockTech + ' to be built first.';
}

