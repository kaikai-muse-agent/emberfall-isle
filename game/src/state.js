// EMBERFALL ISLE — central game state. One object, plain data, owned by main.js.
export const TILE = 48;
export const WORLD_W = 96;
export const WORLD_H = 96;
export const DAY_LENGTH_SEC = 360; // one full day = 6 minutes

export function createState(seedStr) {
  return {
    seed: seedStr,
    mode: 'story', // 'story' | 'endless' | 'showcase'
    screen: 'title', // title | howto | game | inventory | crafting | building | techtree | feats | journal | pause | gameover | victory
    prevScreen: 'game',
    time: 0.08, // 0..1 within the day; 0.08 = early morning
    day: 1,
    season: 0, // 0 spring, 1 summer, 2 autumn, 3 winter; 5 days each
    seasonDay: 1,
    weather: 'clear', // clear | rain | storm | snow | heat
    weatherT: 0,
    paused: false,
    frozen: false, // shots freeze: time + AI stop, particles keep going
    god: false,
    player: {
      name: 'Ash',
      x: WORLD_W / 2 * TILE, y: WORLD_H / 2 * TILE,
      vx: 0, vy: 0, speed: 170,
      hp: 100, maxHp: 100,
      hunger: 100, stamina: 100, temp: 100,
      facing: 1, moving: false, swingT: 0, swingCd: 0,
      hurtT: 0, dead: false,
      tool: 'hands', armor: 0,
    },
    inventory: {}, // id -> count
    hotbar: ['stoneAxe', 'torch', 'cookedMeat', 'herbStew', 'healingSalve'],
    hotbarSel: 0,
    tech: {}, // node id -> true
    buildings: [], // {id, gx, gy, level, hp}
    creatures: [], // live creature instances
    nodes: [], // resource node instances {resId, gx, gy, amount}
    drops: [], // {id, gx, gy, n}
    particles: null, // ParticlePool, wired by main
    fx: { shakeT: 0, shakeMag: 0, flashT: 0, flashColor: '#fff', hitstopT: 0, banner: null, bannerT: 0 },
    floats: [], // damage numbers {x,y,text,color,t,life}
    log: [], // survival journal entries
    stats: {
      gathered: 0, crafted: 0, built: 0, kills: 0, nightsSurvived: 0,
      damageDealt: 0, foodEaten: 0, distance: 0, playSec: 0,
    },
    feats: {}, // feat id -> true
    upgrades: {}, // upgrade id -> level
    flags: { campfireLit: false, metStalker: false, bossDown: false, won: false },
    camera: { x: 0, y: 0, zoom: 1 },
    input: null, // wired by main
    world: null, // generated map {biome[][], elev, landmarks, cave}
    messages: [], // toast lines {text, t}
    endReason: '',
    best: { nights: 0, score: 0 },
  };
}

export function addItem(state, id, n) {
  state.inventory[id] = (state.inventory[id] || 0) + n;
}

export function takeItem(state, id, n) {
  const have = state.inventory[id] || 0;
  if (have < n) return false;
  state.inventory[id] = have - n;
  if (state.inventory[id] <= 0) delete state.inventory[id];
  return true;
}

export function hasItems(state, cost) {
  for (const k of Object.keys(cost)) if ((state.inventory[k] || 0) < cost[k]) return false;
  return true;
}

export function spendItems(state, cost) {
  if (!hasItems(state, cost)) return false;
  for (const k of Object.keys(cost)) takeItem(state, k, cost[k]);
  return true;
}

export function toast(state, text) {
  state.messages.push({ text, t: 0 });
  if (state.messages.length > 4) state.messages.shift();
}
