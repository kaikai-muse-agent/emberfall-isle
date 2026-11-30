// EMBERFALL ISLE — technology tree: 3 eras x 10 nodes = 30 nodes.
// Four lines: tools / building / food / defense. A node unlock must change play at once.
export const ERAS = ['Stone Age', 'Copper Age', 'Iron Age'];

export const TECH_NODES = [
  // Era 1 — Stone Age (tools)
  { id: 't_stoneTools', era: 0, line: 'tools', name: 'Stone Tools', cost: { stone: 4, wood: 2 }, desc: 'Unlock stone axe + pickaxe. Chop wood and crack rock twice as fast.' },
  { id: 't_fire', era: 0, line: 'tools', name: 'Firekeeping', cost: { wood: 6, fiber: 4 }, desc: 'Unlock campfire kit + torch. Light is safety after dusk.' },
  { id: 't_traps', era: 0, line: 'defense', name: 'Snares', cost: { fiber: 6, wood: 4 }, desc: 'Unlock spike traps. The night comes to you — make it regret it.' },
  { id: 't_foraging', era: 0, line: 'food', name: 'Foraging', cost: { berryBush: 2, herb: 2 }, desc: 'Spot herbs and berries at a distance; gather +1 yield.' },
  { id: 't_walls', era: 0, line: 'building', name: 'Palisade', cost: { wood: 8 }, desc: 'Unlock wall + fence + door. A camp becomes a home.' },
  { id: 't_storage', era: 0, line: 'building', name: 'Storage', cost: { wood: 6, stone: 4 }, desc: 'Unlock chest. Food stops spoiling so fast inside.' },
  { id: 't_cooking', era: 0, line: 'food', name: 'Cooking', cost: { stone: 4, clay: 2 }, desc: 'Unlock cookpot + grilled fish + cooked meat. Raw food is a gamble.' },
  { id: 't_farming', era: 0, line: 'food', name: 'Farming', cost: { fiber: 4, clay: 4 }, desc: 'Unlock farm plots. Plant once, harvest for seasons.' },
  { id: 't_tracking', era: 0, line: 'defense', name: 'Tracking', cost: { bone: 2 }, desc: 'See creature health bars + aggro range. Know before they know.' },
  { id: 't_bedding', era: 0, line: 'building', name: 'Bedding', cost: { fiber: 6, hide: 2 }, desc: 'Unlock bed. Sleep to skip the night — if the night lets you.' },
  // Era 2 — Copper Age
  { id: 't_copper', era: 1, line: 'tools', name: 'Copper Working', cost: { copperOre: 4, coal: 2 }, req: 't_stoneTools', desc: 'Unlock furnace + copper axe. Copper cuts where stone chips.' },
  { id: 't_bow', era: 1, line: 'tools', name: 'Archery', cost: { wood: 6, fiber: 6 }, req: 't_stoneTools', desc: 'Unlock bow. Hunt without letting the hunt touch you.' },
  { id: 't_forge', era: 1, line: 'building', name: 'Forge', cost: { stone: 8, copperOre: 4 }, req: 't_copper', desc: 'Unlock forge. Alloy is the road to iron.' },
  { id: 't_leather', era: 1, line: 'building', name: 'Leatherwork', cost: { hide: 4, wood: 4 }, req: 't_traps', desc: 'Unlock tannery + leather armor. Hide stops being trash.' },
  { id: 't_stew', era: 1, line: 'food', name: 'Stew Pot', cost: { clay: 4, herb: 4 }, req: 't_cooking', desc: 'Unlock herb stew + berry jam. Meals that heal and warm.' },
  { id: 't_watch', era: 1, line: 'defense', name: 'Watchtower', cost: { wood: 10, stone: 4 }, req: 't_walls', desc: 'Unlock watchtower + lantern. See the raid before it sees you.' },
  { id: 't_irrigation', era: 1, line: 'food', name: 'Irrigation', cost: { clay: 6, stone: 4 }, req: 't_farming', desc: 'Farm plots yield double in rain and near water.' },
  { id: 't_medicine', era: 1, line: 'food', name: 'Medicine', cost: { herb: 6, mushroom: 2 }, req: 't_foraging', desc: 'Unlock healing salve. A second health bar, bottled.' },
  { id: 't_reinforce', era: 1, line: 'defense', name: 'Reinforced Walls', cost: { stone: 10, wood: 6 }, req: 't_walls', desc: 'Walls gain +80 HP. The Stalker has to work for it.' },
  { id: 't_lanterns', era: 1, line: 'building', name: 'Lanterns', cost: { copperOre: 2, coal: 2 }, req: 't_copper', desc: 'Unlock lantern. A ring of light the night cannot cross.' },
  // Era 3 — Iron Age
  { id: 't_iron', era: 2, line: 'tools', name: 'Iron Working', cost: { ironOre: 6, coal: 4 }, req: 't_forge', desc: 'Unlock iron tools. The deep ores finally answer.' },
  { id: 't_alloy', era: 2, line: 'tools', name: 'Ember Alloy', cost: { ironOre: 4, crystal: 2 }, req: 't_iron', desc: 'Alloy tools: +50% gather, +50% damage. The isle\'s own metal.' },
  { id: 't_alchemy', era: 2, line: 'building', name: 'Alchemy', cost: { crystal: 2, herb: 6 }, req: 't_medicine', desc: 'Unlock alchemy table + ember elixir. Drink liquid dawn.' },
  { id: 't_golem', era: 2, line: 'defense', name: 'Golem Lore', cost: { crystal: 2, bone: 4 }, req: 't_tracking', desc: 'Learn the Ember Golem\'s weak point: its ember heart.' },
  { id: 't_beacon', era: 2, line: 'building', name: 'Ember Beacon', cost: { crystal: 4, ironOre: 4 }, req: 't_lanterns', desc: 'Unlock beacon. A pillar of light that calls the dawn early.' },
  { id: 't_rations', era: 2, line: 'food', name: 'Travel Rations', cost: { cookedMeat: 2, berryJam: 1 }, req: 't_stew', desc: 'Unlock travel rations. Never spoil, feed for a day.' },
  { id: 't_deepmine', era: 2, line: 'tools', name: 'Deep Mining', cost: { ironOre: 4, coal: 4 }, req: 't_iron', desc: 'Enter the cave layer. Crystals and the things that guard them.' },
  { id: 't_warhorn', era: 2, line: 'defense', name: 'War Horn', cost: { bone: 4, hide: 2 }, req: 't_reinforce', desc: 'Scare raiders once per night. The sound of someone not afraid.' },
  { id: 't_greenhouse', era: 2, line: 'food', name: 'Greenhouse', cost: { crystal: 2, clay: 6 }, req: 't_irrigation', desc: 'Grow food through winter. The cold stops winning.' },
  { id: 't_dawn', era: 2, line: 'building', name: 'Dawn Gate', cost: { crystal: 4, ironOre: 6, wood: 10 }, req: 't_beacon', desc: 'Build the Dawn Gate to win: survive 7 nights, then light it.' },
];

export function techAvailable(state, node) {
  if (state.tech[node.id]) return false;
  if (node.req && !state.tech[node.req]) return false;
  return true;
}

export function researchTech(state, id) {
  const node = TECH_NODES.find((n) => n.id === id);
  if (!node || !techAvailable(state, node)) return false;
  for (const [k, v] of Object.entries(node.cost)) {
    if ((state.inventory[k] || 0) < v) return false;
  }
  for (const [k, v] of Object.entries(node.cost)) state.inventory[k] -= v;
  state.tech[id] = true;
  return true;
}

export function techCount(state) { return Object.keys(state.tech).length; }
