// EMBERFALL ISLE — registries: import every content module once and index it by id.
// Each content file exports one descriptor object carrying .id + .name; helpers are ignored.
import * as wood from './resources/wood.js';
import * as stone from './resources/stone.js';
import * as fiber from './resources/fiber.js';
import * as flint from './resources/flint.js';
import * as clay from './resources/clay.js';
import * as copperOre from './resources/copperOre.js';
import * as ironOre from './resources/ironOre.js';
import * as coal from './resources/coal.js';
import * as herb from './resources/herb.js';
import * as berryBush from './resources/berryBush.js';
import * as mushroom from './resources/mushroom.js';
import * as crystal from './resources/crystal.js';
import * as bone from './resources/bone.js';
import * as hide from './resources/hide.js';

import * as rawBerry from './foods/rawBerry.js';
import * as roastMushroom from './foods/roastMushroom.js';
import * as grilledFish from './foods/grilledFish.js';
import * as cookedMeat from './foods/cookedMeat.js';
import * as herbStew from './foods/herbStew.js';
import * as berryJam from './foods/berryJam.js';
import * as travelRation from './foods/travelRation.js';
import * as emberElixir from './foods/emberElixir.js';

import * as stoneAxe from './recipes/stoneAxe.js';
import * as copperAxe from './recipes/copperAxe.js';
import * as stonePickaxe from './recipes/stonePickaxe.js';
import * as campfireKit from './recipes/campfireKit.js';
import * as torch from './recipes/torch.js';
import * as bow from './recipes/bow.js';
import * as leatherArmor from './recipes/leatherArmor.js';
import * as healingSalve from './recipes/healingSalve.js';

import * as wall from './buildings/wall.js';
import * as door from './buildings/door.js';
import * as floor from './buildings/floor.js';
import * as campfire from './buildings/campfire.js';
import * as bed from './buildings/bed.js';
import * as chest from './buildings/chest.js';
import * as farmPlot from './buildings/farmPlot.js';
import * as fence from './buildings/fence.js';
import * as watchtower from './buildings/watchtower.js';
import * as lantern from './buildings/lantern.js';
import * as spikeTrap from './buildings/spikeTrap.js';
import * as workbench from './buildings/workbench.js';
import * as furnace from './buildings/furnace.js';
import * as forge from './buildings/forge.js';
import * as cookpot from './buildings/cookpot.js';
import * as tannery from './buildings/tannery.js';
import * as alchemy from './buildings/alchemy.js';

import * as rabbit from './creatures/rabbit.js';
import * as deer from './creatures/deer.js';
import * as boar from './creatures/boar.js';
import * as wolf from './creatures/wolf.js';
import * as bear from './creatures/bear.js';
import * as caveBat from './creatures/caveBat.js';
import * as spider from './creatures/spider.js';
import * as slime from './creatures/slime.js';
import * as emberWisp from './creatures/emberWisp.js';
import * as caveCrawler from './creatures/caveCrawler.js';
import * as nightStalker from './creatures/nightStalker.js';
import * as emberGolem from './creatures/emberGolem.js';

import * as meadow from './biomes/meadow.js';
import * as forest from './biomes/forest.js';
import * as snow from './biomes/snow.js';
import * as marsh from './biomes/marsh.js';
import * as scorched from './biomes/scorched.js';

import * as night1 from './nights/night1.js';
import * as night2 from './nights/night2.js';
import * as night3 from './nights/night3.js';
import * as night4 from './nights/night4.js';
import * as night5 from './nights/night5.js';
import * as night6 from './nights/night6.js';
import * as night7 from './nights/night7.js';

import * as nightRaid from './events/nightRaid.js';
import * as bossPatrol from './events/bossPatrol.js';
import * as stormNight from './events/stormNight.js';
import * as migration from './events/migration.js';

import * as firepit from './upgrades/firepit.js';
import * as wallsUp from './upgrades/walls.js';
import * as farmUp from './upgrades/farm.js';
import * as storageUp from './upgrades/storage.js';
import * as forgeUp from './upgrades/forge.js';
import * as kitchenUp from './upgrades/kitchen.js';
import * as tanneryUp from './upgrades/tannery.js';
import * as alchemyUp from './upgrades/alchemy.js';
import * as beaconUp from './upgrades/beacon.js';
import * as trapsUp from './upgrades/traps.js';
import * as beddingUp from './upgrades/bedding.js';
import * as wellUp from './upgrades/well.js';

import * as firstNight from './feats/firstNight.js';
import * as firstCraft from './feats/firstCraft.js';
import * as builder10 from './feats/builder10.js';
import * as hunter5 from './feats/hunter5.js';
import * as fisher from './feats/fisher.js';
import * as farmer from './feats/farmer.js';
import * as explorer from './feats/explorer.js';
import * as bossSlayer from './feats/bossSlayer.js';
import * as hoarder from './feats/hoarder.js';
import * as chef from './feats/chef.js';
import * as alchemist from './feats/alchemist.js';
import * as nightOwl from './feats/nightOwl.js';
import * as survivor7 from './feats/survivor7.js';
import * as endless10 from './feats/endless10.js';
import * as fullTech from './feats/fullTech.js';
import * as pacifist from './feats/pacifist.js';

import * as titleScreen from './screens/title.js';
import * as howtoScreen from './screens/howto.js';
import * as gameScreen from './screens/game.js';
import * as inventoryScreen from './screens/inventory.js';
import * as craftingScreen from './screens/crafting.js';
import * as buildingScreen from './screens/building.js';
import * as techtreeScreen from './screens/techtree.js';
import * as featsScreen from './screens/feats.js';
import * as journalScreen from './screens/journal.js';
import * as bestiaryScreen from './screens/bestiary.js';
import * as gameoverScreen from './screens/gameover.js';
import * as victoryScreen from './screens/victory.js';
import * as pauseScreen from './screens/pause.js';

function desc(mod) {
  for (const v of Object.values(mod)) {
    if (!v || typeof v !== 'object') continue;
    if (typeof v.id === 'string' && (typeof v.name === 'string' || typeof v.title === 'string')) {
      if (!v.name && v.title) return { ...v, name: v.title };
      return v;
    }
    // Nights export {day, goal, ...} with no id/name — synthesize them.
    if (typeof v.day === 'number' && typeof v.goal === 'string') {
      return { ...v, id: 'night' + v.day, name: 'Night ' + v.day };
    }
  }
  return null;
}

function index(mods) {
  const out = {};
  for (const m of mods) {
    const d = desc(m);
    if (d) out[d.id] = d;
  }
  return out;
}

export const RESOURCES = index([wood, stone, fiber, flint, clay, copperOre, ironOre, coal, herb, berryBush, mushroom, crystal, bone, hide]);
export const FOODS = index([rawBerry, roastMushroom, grilledFish, cookedMeat, herbStew, berryJam, travelRation, emberElixir]);
export const RECIPES = index([stoneAxe, copperAxe, stonePickaxe, campfireKit, torch, bow, leatherArmor, healingSalve]);
export const BUILDINGS = index([wall, door, floor, campfire, bed, chest, farmPlot, fence, watchtower, lantern, spikeTrap, workbench, furnace, forge, cookpot, tannery, alchemy]);
export const CREATURES = index([rabbit, deer, boar, wolf, bear, caveBat, spider, slime, emberWisp, caveCrawler, nightStalker, emberGolem]);
export const BIOMES = index([meadow, forest, snow, marsh, scorched]);
export const NIGHTS = index([night1, night2, night3, night4, night5, night6, night7]);
export const EVENTS = index([nightRaid, bossPatrol, stormNight, migration]);
export const UPGRADES = index([firepit, wallsUp, farmUp, storageUp, forgeUp, kitchenUp, tanneryUp, alchemyUp, beaconUp, trapsUp, beddingUp, wellUp]);
export const FEATS = index([firstNight, firstCraft, builder10, hunter5, fisher, farmer, explorer, bossSlayer, hoarder, chef, alchemist, nightOwl, survivor7, endless10, fullTech, pacifist]);
export const SCREENS = index([titleScreen, howtoScreen, gameScreen, inventoryScreen, craftingScreen, buildingScreen, techtreeScreen, featsScreen, journalScreen, bestiaryScreen, gameoverScreen, victoryScreen, pauseScreen]);

export const COUNTS = {
  resources: Object.keys(RESOURCES).length,
  foods: Object.keys(FOODS).length,
  recipes: Object.keys(RECIPES).length,
  buildings: Object.keys(BUILDINGS).length,
  creatures: Object.keys(CREATURES).length,
  biomes: Object.keys(BIOMES).length,
  nights: Object.keys(NIGHTS).length,
  events: Object.keys(EVENTS).length,
  upgrades: Object.keys(UPGRADES).length,
  feats: Object.keys(FEATS).length,
  screens: Object.keys(SCREENS).length,
};
