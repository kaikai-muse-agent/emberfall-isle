// Campfire Kit — Emberfall Isle crafting recipe. Station: hand; Ash crafts it by hand at camp.
export const CampfireKit = {
  id: 'campfireKit',
  name: 'Campfire Kit',
  station: 'hand',
  inputs: { wood: 4, stone: 3, fiber: 2 },
  output: { id: 'campfireKit', n: 1 },
  timeSec: 10,
  unlockTech: 'none',
  desc: 'Bundled kindling, stones and dry fiber that unpacks into a campfire. Warmth, light, cooking and safety in one small kit.',
  steps: [
    'Gather dry kindling and fiber.',
    'Ring a circle of flat stones.',
    'Bundle the kit with cord.',
    'Pack it flat for the trail.',
  ],
  tips: [
    'Craft near a campfire: warmth keeps Ash steady while the work takes time.',
    'Check the pack first; missing one input stalls the whole craft.',
    'Better stations cut the craft time and unlock stronger versions later.',
  ],
};

// Crafting helpers used by the core loop: cost checks and progress text.
export function canCraft(inventory) {
  const inputs = CampfireKit.inputs;
  for (const key of Object.keys(inputs)) {
    if ((inventory[key] || 0) < inputs[key]) return false;
  }
  return true;
}
export function missingInputs(inventory) {
  const missing = [];
  const inputs = CampfireKit.inputs;
  for (const key of Object.keys(inputs)) {
    const need = inputs[key] - (inventory[key] || 0);
    if (need > 0) missing.push({ item: key, need });
  }
  return missing;
}
export function craftCostText() {
  const parts = [];
  const inputs = CampfireKit.inputs;
  for (const key of Object.keys(inputs)) parts.push(inputs[key] + ' ' + key);
  return parts.join(' + ');
}
export function craftTimeLeft(elapsedSec) {
  const left = CampfireKit.timeSec - elapsedSec;
  return left > 0 ? left : 0;
}
export function craftSummary() {
  return CampfireKit.name + ' (' + CampfireKit.station + ', ' + CampfireKit.timeSec + 's): ' + craftCostText();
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
  return labels[CampfireKit.station] || 'by hand';
}
export function unlockNote() {
  if (CampfireKit.unlockTech === 'none') return 'Available from the first day.';
  return 'Requires the ' + CampfireKit.unlockTech + ' to be built first.';
}

