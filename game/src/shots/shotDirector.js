// EMBERFALL ISLE — shots/ director: deterministic staged scenes for screenshots.
// One function per scene: teleport player, place entities by explicit coordinate tables,
// inject save state {day, inventory, tech, buildings}. Never random, never played-live.
import { TILE } from '../state.js';
import { addItem } from '../state.js';

function campCore(state) {
  // Camp around spawn: fire centre, wall ring, farm, chest, workbench, lanterns.
  const cx = 48, cy = 48;
  const put = (id, dx, dy, level) => state.buildings.push({ id, gx: cx + dx, gy: cy + dy, level: level || 1, hp: 100 });
  put('campfire', 0, 0);
  put('workbench', -2, -1);
  put('chest', 2, -1);
  put('bed', -2, 1);
  put('farmPlot', 2, 1); put('farmPlot', 3, 1); put('farmPlot', 2, 2);
  put('lantern', -3, -2); put('lantern', 3, -2); put('lantern', -3, 2); put('lantern', 3, 2);
  put('wall', -4, -3); put('wall', -3, -3); put('wall', -2, -3); put('wall', -1, -3); put('wall', 0, -3);
  put('wall', 1, -3); put('wall', 2, -3); put('wall', 3, -3); put('wall', 4, -3);
  put('wall', -4, 3); put('wall', 4, 3); put('wall', -4, -2); put('wall', 4, -2);
  put('fence', -4, 0); put('fence', 4, 0);
  put('watchtower', 5, -3);
  state.flags.campfireLit = true;
  state.fireFuel = 100;
  // A lived-in camp has history: seed run stats so the HUD score reads real.
  state.stats.gathered = 128;
  state.stats.crafted = 7;
  state.stats.built = 24;
  state.stats.kills = 4;
  state.stats.nightsSurvived = 2;
}

function seedInventory(state, items) {
  for (const [id, n] of Object.entries(items)) addItem(state, id, n);
}

function placeCreature(state, id, gx, gy, cstate, icon, intent) {
  const c = {
    id, gx, gy, x: gx * TILE + 24, y: gy * TILE + 24,
    state: cstate || 'patrol', hp: 50, t: 1.5, icon: icon || null, flashT: 0,
  };
  // AI-intent staging: the same fields ai/senses.js writes live (canSee /
  // canHear / canSmell / alertLevel / lastSeen + facing). Frozen captures
  // never run the tick, so the scene seeds the exact values live play
  // would have produced for a hunter this close to the player.
  if (intent) {
    if (intent.faceToPlayer) {
      const dx = state.player.x - c.x, dy = state.player.y - c.y;
      const len = Math.hypot(dx, dy) || 1;
      c.faceX = dx / len; c.faceY = dy / len;
    }
    if (intent.canSee !== undefined) c.canSee = intent.canSee;
    if (intent.canHear !== undefined) c.canHear = intent.canHear;
    if (intent.canSmell !== undefined) c.canSmell = intent.canSmell;
    if (intent.alertLevel !== undefined) c.alertLevel = intent.alertLevel;
    if (intent.lastSeenPlayer) { c.lastSeenX = state.player.x; c.lastSeenY = state.player.y; }
  }
  state.creatures.push(c);
}

// Trade-off pair (v6): the same camp at dusk and at night, one choice apart.
// Wood is the game's real dual-use resource: Night 2's step feeds the fire
// with 2 coal or 4 wood (nights/night2.js); Night 3's goal spends 16 wood
// on a wall ring, 2 wood a section (nights/night3.js). Same day, same run,
// same stats (so the score reads identical) — the only differences are the
// choice and its price. Staged with the game's own words only: the banners
// quote Night 2's feed step and Night 3's goalText verbatim, and the night
// banner uses main.js nightEvents' real format ('NIGHT 3 — THEY COME').
// The fire itself does not change size with fuel (campfire.js draws a fixed
// flame; render.js light holes use the static lightRadius) — the fire's
// change of state is carried by the dusk-to-night lighting, not a faked
// bigger flame. Wood reaches the hotbar by the real route: the backpack
// screen's 'R to move to hotbar' (screens/inventory.js).
function tradeCamp(state) {
  const cx = 48, cy = 48;
  const put = (id, dx, dy, level) => state.buildings.push({ id, gx: cx + dx, gy: cy + dy, level: level || 1, hp: 100 });
  put('campfire', 0, 0);
  put('workbench', -2, -1);
  put('chest', 2, -1);
  put('bed', -2, 1);
  put('farmPlot', 2, 1); put('farmPlot', 3, 1); put('farmPlot', 2, 2);
  put('lantern', -3, -2); put('lantern', 3, -2); put('lantern', -3, 2); put('lantern', 3, 2);
  // Full ring with ONE gate facing the meadow (east), as Night 3 asks:
  // 'Raise the ring, leaving one gate facing the meadow.'
  for (let x = -4; x <= 4; x++) { put('wall', x, -3); put('wall', x, 3); }
  for (let y = -2; y <= 2; y++) { put('wall', -4, y); if (y !== 0) put('wall', 4, y); }
  put('watchtower', 5, -3);
  state.flags.campfireLit = true;
  // Same run, same stats in both panels: Day 3, score 1241 like the camp scene.
  state.stats.gathered = 128;
  state.stats.crafted = 7;
  state.stats.built = 24;
  state.stats.kills = 4;
  state.stats.nightsSurvived = 2;
}

export const SCENES = {
  // Cover: dusk base defence — 6+ buildings, farm, wall, lanterns, player, HUD,
  // gathered drops, a threat (Night Stalker) closing in with '!' icon.
  camp(state) {
    state.time = 0.66; state.day = 3; state.weather = 'clear';
    campCore(state);
    seedInventory(state, { wood: 24, stone: 18, fiber: 12, cookedMeat: 3, herbStew: 2, torch: 2 });
    state.player.x = (48 - 2) * TILE + 24; state.player.y = (48 + 4) * TILE + 24;
    state.player.hunger = 84; state.player.stamina = 92;
    state.camTarget = { x: 48 * TILE + 24, y: 48 * TILE + 24 };
    // Threats close to the wall (5 tiles out) so they read at contact-sheet size.
    // The stalker is mid-hunt: it sees and smells the player (ai/senses.js
    // fields), so the vision cone, scent trail and HUD intent card all fire.
    placeCreature(state, 'nightStalker', 48 + 5, 48 + 1, 'chase', '!', { faceToPlayer: true, canSee: true, canHear: true, canSmell: true, alertLevel: 1, lastSeenPlayer: true });
    placeCreature(state, 'wolf', 48 + 5, 48 + 4, 'chase', '!');
    placeCreature(state, 'rabbit', 48 - 5, 48 + 5, 'patrol', null);
    state.drops.push({ id: 'wood', gx: 48 - 1, gy: 48 + 3, n: 3 });
    state.drops.push({ id: 'stone', gx: 48 + 1, gy: 48 + 3, n: 2 });
    state.drops.push({ id: 'fiber', gx: 48, gy: 48 + 4, n: 2 });
    // Gather moment: the player just picked fiber — real game feedback
    // (player.js gather path pushes '+N NAME' in #bfe8a0), frozen mid-float.
    state.floats.push({ x: 48 * TILE + 24, y: (48 + 4) * TILE - 12, text: '+2 FIBER', color: '#bfe8a0', t: 0.3, life: 1.0 });
    state.flags.metStalker = true;
  },
  // Night siege: firelight circle, 3+ nocturnal creatures with glowing eyes, trap, moon.
  night(state) {
    state.time = 0.85; state.day = 4; state.weather = 'clear';
    campCore(state);
    // Day 4 score 1470: run totals grow with the day (cover Day 3 = 1241).
    state.stats.gathered = 140; state.stats.crafted = 8; state.stats.built = 26; state.stats.kills = 6; state.stats.nightsSurvived = 3;
    seedInventory(state, { wood: 18, stone: 12, cookedMeat: 2, torch: 3 });
    state.buildings.push({ id: 'spikeTrap', gx: 48 + 5, gy: 48, level: 1, hp: 50 });
    state.player.x = (48 - 1) * TILE + 24; state.player.y = (48 + 1) * TILE + 24;
    state.player.hunger = 80; state.player.stamina = 88;
    state.camTarget = { x: 48 * TILE + 24, y: 48 * TILE + 24 };
    placeCreature(state, 'nightStalker', 48 + 6, 48 - 1, 'chase', '!', { faceToPlayer: true, canSee: true, canHear: true, canSmell: true, alertLevel: 1, lastSeenPlayer: true });
    placeCreature(state, 'caveBat', 48 + 5, 48 + 3, 'chase', '!');
    placeCreature(state, 'spider', 48 + 7, 48 + 2, 'alert', '?');
    placeCreature(state, 'wolf', 48 - 6, 48 + 2, 'chase', '!');
    // Nightfall banner, exactly as the game shows it at dusk (main.js:302-304):
    // 'NIGHT 4 — THEY COME' + Night 4's real goal text.
    state.fx.banner = 'NIGHT 4 — THEY COME';
    state.fx.bannerSub = 'Build a furnace and smelt your first copper ingot.';
    state.fx.bannerT = 999;
  },
  // Biome exploration: snow edge with exclusive creatures + resources + landmark.
  biome(state) {
    state.time = 0.30; state.day = 5; state.weather = 'clear';
    state.stats.gathered = 96; state.stats.crafted = 5; state.stats.built = 9; state.stats.kills = 6; state.stats.nightsSurvived = 4;
    seedInventory(state, { wood: 12, ironOre: 4, crystal: 2, cookedMeat: 2 });
    state.player.x = 30 * TILE + 24; state.player.y = 30 * TILE + 24;
    placeCreature(state, 'deer', 32, 29, 'patrol', null);
    placeCreature(state, 'bear', 34, 32, 'alert', '?');
    placeCreature(state, 'rabbit', 28, 31, 'patrol', null);
    state.world.nodes.push({ resId: 'crystal', gx: 33, gy: 28, amount: 3 });
    state.world.nodes.push({ resId: 'ironOre', gx: 29, gy: 33, amount: 3 });
  },
  // Boss fight: Ember Golem, high-tier player, particles moment.
  boss(state) {
    state.time = 0.62; state.day = 6; state.weather = 'clear';
    campCore(state);
    // Day 6 score 1850: the run's highest so far.
    state.stats.gathered = 160; state.stats.crafted = 10; state.stats.built = 28; state.stats.kills = 9; state.stats.nightsSurvived = 5;
    seedInventory(state, { ironOre: 8, crystal: 4, emberElixir: 2, cookedMeat: 4 });
    state.player.tool = 'copperAxe';
    state.player.x = (48 - 2) * TILE + 24; state.player.y = (48 + 3) * TILE + 24;
    state.player.hunger = 80; state.player.stamina = 90;
    state.camTarget = { x: 48 * TILE + 24, y: 48 * TILE + 24 };
    placeCreature(state, 'emberGolem', 48 + 4, 48 + 1, 'attack', '!', { faceToPlayer: true, canSee: true, canHear: true, canSmell: false, alertLevel: 1, lastSeenPlayer: true });
    placeCreature(state, 'emberWisp', 48 + 6, 48 - 2, 'chase', '!', { faceToPlayer: true, canSee: true, canSmell: false, alertLevel: 0.9, lastSeenPlayer: true });
    state.player.swingT = 0.15;
    // Hit-stop moment: the axe just landed — damage number frozen mid-float,
    // offset left of the golem so it clears the boss health bar.
    // Color #ffd23e = the game's real player-dealt damage color (player.js).
    state.floats.push({ x: (48 + 4) * TILE - 30, y: (48 + 1) * TILE - 40, text: '-16', color: '#ffd23e', t: 0.25, life: 1.1 });
  },
  // Cave layer: glowing ore, cave creatures, light shaft.
  cave(state) {
    state.time = 0.80; state.day = 5; state.weather = 'clear';
    state.stats.gathered = 110; state.stats.crafted = 6; state.stats.built = 12; state.stats.kills = 8; state.stats.nightsSurvived = 4;
    seedInventory(state, { crystal: 6, ironOre: 6, torch: 4 });
    state.player.x = 60 * TILE + 24; state.player.y = 60 * TILE + 24;
    state.torchLit = true;
    placeCreature(state, 'caveCrawler', 62, 59, 'chase', '!');
    placeCreature(state, 'caveBat', 58, 61, 'patrol', null);
    state.world.nodes.push({ resId: 'crystal', gx: 63, gy: 61, amount: 4 });
    state.world.nodes.push({ resId: 'ironOre', gx: 59, gy: 58, amount: 3 });
  },
  // Storm event: storm night, lightning, warning banner.
  storm(state) {
    state.time = 0.75; state.day = 5;
    state.weather = 'storm';
    campCore(state);
    // Day 5 score 1650: between night (Day 4 = 1470) and boss (Day 6 = 1850).
    state.stats.gathered = 150; state.stats.crafted = 9; state.stats.built = 27; state.stats.kills = 7; state.stats.nightsSurvived = 4;
    seedInventory(state, { wood: 20, stone: 14, cookedMeat: 3 });
    state.player.x = (48 - 1) * TILE + 24; state.player.y = (48 + 2) * TILE + 24;
    state.player.hunger = 76; state.player.temp = 82;
    state.camTarget = { x: 48 * TILE + 24, y: 48 * TILE + 24 };
    placeCreature(state, 'wolf', 48 + 6, 48, 'chase', '!', { faceToPlayer: true, canSee: true, canHear: true, canSmell: true, alertLevel: 1, lastSeenPlayer: true });
    placeCreature(state, 'nightStalker', 48 + 7, 48 + 3, 'alert', '?');
    // The axe just caught the wolf mid-charge — real player-damage float (#ffd23e).
    state.floats.push({ x: (48 + 6) * TILE - 20, y: 48 * TILE - 18, text: '-10', color: '#ffd23e', t: 0.25, life: 1.1 });
    state.fx.banner = 'STORM NIGHT';
    state.fx.bannerSub = 'Lightning walks the ridge — stay near the fire.';
    state.fx.bannerT = 999;
  },
  // BEFORE — the choice, dusk: fire hungry (fuel 25), ring open at the gate,
  // 8 wood in the hotbar, the pack circling outside at the treeline.
  tradeBefore(state) {
    state.time = 0.66; state.day = 3; state.weather = 'clear';
    tradeCamp(state);
    state.fireFuel = 25;
    state.hotbar = ['wood', 'stoneAxe', 'cookedMeat', 'torch', 'herbStew'];
    seedInventory(state, { wood: 8, stone: 6, fiber: 4, cookedMeat: 2, torch: 1 });
    state.player.x = (48 + 3) * TILE + 24; state.player.y = (48 + 0) * TILE + 24;
    state.player.hunger = 78; state.player.stamina = 90; state.player.temp = 74;
    state.camTarget = { x: 48 * TILE + 24, y: 48 * TILE + 24 };
    placeCreature(state, 'nightStalker', 48 + 7, 48 + 0, 'alert', '?', { faceToPlayer: true, canSee: false, canHear: true, canSmell: false, alertLevel: 0.5 });
    placeCreature(state, 'wolf', 48 + 8, 48 + 3, 'alert', '?');
    state.drops.push({ id: 'wood', gx: 48 + 2, gy: 48 + 2, n: 3 });
    state.drops.push({ id: 'stone', gx: 48 + 1, gy: 48 + 3, n: 2 });
    state.drops.push({ id: 'fiber', gx: 48, gy: 48 + 4, n: 2 });
    state.fx.banner = 'FEED THE FIRE — 2 COAL OR 4 WOOD';
    state.fx.bannerSub = 'Build a wooden wall ring around the campfire.';
    state.fx.bannerT = 999;
    state.flags.metStalker = true;
  },
  // AFTER — the price, night: 4 wood went into the fire (hotbar x8 -> x4,
  // fuel 100, player warm by the fire), but the gate is still open and the
  // stalker came through it — mid-hunt, intent visible (vision cone, scent
  // trail, HUD intent card), exactly as the game renders a chase.
  tradeAfter(state) {
    state.time = 0.85; state.day = 3; state.weather = 'clear';
    tradeCamp(state);
    state.fireFuel = 100;
    state.hotbar = ['wood', 'stoneAxe', 'cookedMeat', 'torch', 'herbStew'];
    seedInventory(state, { wood: 4, stone: 6, fiber: 4, cookedMeat: 2, torch: 1 });
    state.player.x = (48 - 1) * TILE + 24; state.player.y = (48 + 1) * TILE + 24;
    state.player.hunger = 76; state.player.stamina = 86; state.player.temp = 96;
    state.camTarget = { x: 48 * TILE + 24, y: 48 * TILE + 24 };
    placeCreature(state, 'nightStalker', 48 + 4, 48 + 0, 'chase', '!', { faceToPlayer: true, canSee: true, canHear: true, canSmell: true, alertLevel: 1, lastSeenPlayer: true });
    placeCreature(state, 'wolf', 48 + 6, 48 + 3, 'chase', '!');
    state.drops.push({ id: 'wood', gx: 48 + 2, gy: 48 + 2, n: 3 });
    state.drops.push({ id: 'stone', gx: 48 + 1, gy: 48 + 3, n: 2 });
    state.drops.push({ id: 'fiber', gx: 48, gy: 48 + 4, n: 2 });
    state.fx.banner = 'NIGHT 3 — THEY COME';
    state.fx.bannerSub = 'Build a wooden wall ring around the campfire.';
    state.fx.bannerT = 999;
    state.flags.metStalker = true;
  },
  // Day 7 final-night cover: the late base at its fullest (workstations the
  // camp only earns late: furnace, forge, cookpot, tannery, alchemy), one
  // hunting stalker with its intent on screen, and the real Night 7 banner
  // (nights/night7.js goalText). Camera pulls in close (shoot at zoom 1.3)
  // so the core — fire, player, nearest ring — stays large and legible.
  day7(state) {
    state.time = 0.68; state.day = 7; state.weather = 'clear';
    campCore(state);
    // Late-game density on top of the camp core.
    state.buildings.push({ id: 'furnace', gx: 48 + 6, gy: 48 - 1, level: 1, hp: 100 });
    state.buildings.push({ id: 'forge', gx: 48 + 6, gy: 48 + 1, level: 1, hp: 100 });
    state.buildings.push({ id: 'cookpot', gx: 48 - 5, gy: 48 + 2, level: 1, hp: 100 });
    state.buildings.push({ id: 'tannery', gx: 48 + 5, gy: 48 + 2, level: 1, hp: 100 });
    state.buildings.push({ id: 'alchemy', gx: 48 - 5, gy: 48 - 2, level: 1, hp: 100 });
    state.buildings.push({ id: 'spikeTrap', gx: 48 + 5, gy: 48, level: 1, hp: 50 });
    // Day 7 score 2230: the run's highest, past boss Day 6 = 1850.
    state.stats.gathered = 180; state.stats.crafted = 12; state.stats.built = 34; state.stats.kills = 12; state.stats.nightsSurvived = 6;
    seedInventory(state, { ironOre: 10, crystal: 6, emberElixir: 3, cookedMeat: 5, herbStew: 2 });
    state.player.tool = 'copperAxe';
    state.player.x = (48 - 2) * TILE + 24; state.player.y = (48 + 3) * TILE + 24;
    state.player.hunger = 72; state.player.stamina = 88;
    state.camTarget = { x: 48 * TILE + 24, y: 48 * TILE + 24 };
    // Exactly one threat on screen: the stalker, mid-hunt, intent visible.
    placeCreature(state, 'nightStalker', 48 + 5, 48 + 1, 'chase', '!', { faceToPlayer: true, canSee: true, canHear: true, canSmell: true, alertLevel: 1, lastSeenPlayer: true });
    state.drops.push({ id: 'wood', gx: 48 - 1, gy: 48 + 3, n: 3 });
    state.drops.push({ id: 'stone', gx: 48 + 1, gy: 48 + 3, n: 2 });
    state.drops.push({ id: 'fiber', gx: 48, gy: 48 + 4, n: 2 });
    state.fx.banner = 'NIGHT 7 — THE LAST NIGHT';
    state.fx.bannerSub = 'Hold the camp until dawn on the seventh night. Win.';
    state.fx.bannerT = 999;
    state.flags.metStalker = true;
  },
  // Bestiary screen staging: a full camp behind the log, all 12 creatures
  // met in the wild so the log reads complete.
  bestiary(state) {
    state.time = 0.66; state.day = 7; state.weather = 'clear';
    campCore(state);
    state.stats.gathered = 180; state.stats.crafted = 12; state.stats.built = 34; state.stats.kills = 12; state.stats.nightsSurvived = 6;
    seedInventory(state, { ironOre: 10, crystal: 6, emberElixir: 3, cookedMeat: 5, herbStew: 2 });
    state.player.x = (48 - 2) * TILE + 24; state.player.y = (48 + 3) * TILE + 24;
    state.camTarget = { x: 48 * TILE + 24, y: 48 * TILE + 24 };
    state.creaturesSeen = 12;
  },
  // Tech tree density shot: god mode, everything unlocked (UI screen handled by main).
  tech(state) {
    state.time = 0.30; state.day = 6; state.weather = 'clear';
    campCore(state);
    seedInventory(state, { wood: 40, stone: 40, ironOre: 20, crystal: 10, cookedMeat: 5, herbStew: 3 });
    state.player.x = (48 - 1) * TILE + 24; state.player.y = (48 + 2) * TILE + 24;
    placeCreature(state, 'deer', 48 + 5, 48 + 4, 'patrol', null);
  },
};

export function applyScene(state, name) {
  const fn = SCENES[name];
  if (!fn) return false;
  fn(state);
  return true;
}
