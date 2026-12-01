// EMBERFALL ISLE — bootstrap + game loop + screen routing + creature AI + night events.
// Native JS + single Canvas 2D. No libraries, no network, no build step.
import { createState, addItem, toast, TILE } from './state.js';
import { generateWorld } from './world.js';
import { createInput, consumePress, endFrame } from './input.js';
import { createCamera, updateCamera } from './camera.js';
import { render } from './render.js';
import { drawHUD, scoreOf } from './hud.js';
import { updatePlayer } from './player.js';
import { advanceClock, phaseOf, isNight } from './clock.js';
import { rollWeather, weatherTick } from './weather.js';
import { makeRng } from './rng.js';
import { RESOURCES, FOODS, RECIPES, BUILDINGS, CREATURES, BIOMES, NIGHTS, EVENTS, UPGRADES, FEATS, SCREENS, COUNTS } from './registries.js';
import { TECH_NODES, researchTech, ERAS } from './tech.js';
import { craft, craftableRecipes } from './crafting.js';
import { eatFood } from './inventory.js';
import { parseShotParams, autopilot } from './shots/autopilot.js';
import { ParticlePool } from './feel/particles.js';
import { nextState } from './ai/fsm.js';
import { patrolStep } from './ai/patrol.js';
import { alertStep } from './ai/alert.js';
import { chaseStep } from './ai/chase.js';
import { attackStep } from './ai/attack.js';
import { fleeStep } from './ai/flee.js';
import { returnStep } from './ai/returnHome.js';
import { sensePlayer } from './ai/senses.js';
import { SFX } from './audio/sfx.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');
document.getElementById('loading')?.remove();

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

const params = parseShotParams(window.location.search);
const state = createState(params.seed);
state.world = generateWorld(params.seed);
state.resourcesDef = RESOURCES;
state.foods = FOODS;
state.recipesDef = RECIPES;
state.buildingsDef = BUILDINGS;
state.creaturesDef = CREATURES;
state.biomesDef = BIOMES;
state.nightsDef = NIGHTS;
state.eventsDef = EVENTS;
state.upgradesDef = UPGRADES;
state.featsDef = FEATS;
state.camera = createCamera();
state.input = createInput(canvas);
state.particles = new ParticlePool(1000);
state.rng = makeRng(params.seed + ':run');
state.weather = rollWeather(state.rng, 0, 1);

// Spawn initial creatures from worldgen.
for (const c of state.world.creatures) {
  const def = CREATURES[c.id];
  state.creatures.push({ ...c, hp: def ? def.hp : 20, maxHp: def ? def.hp : 20, speed: def ? def.speed : 40, state: 'patrol', icon: null, flashT: 0, homeX: c.x, homeY: c.y });
}

autopilot(state, params);
if (params.screen === 'title' || (!params.scene && !params.screen)) state.screen = 'title';

let audioCtx = null;
function ensureAudio() {
  if (!audioCtx) {
    try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { audioCtx = null; }
  }
  return audioCtx;
}

// ---- UI buttons: main owns every clickable rect (screens draw the art) ----
let uiButtons = [];
function button(ctx, x, y, w, h, label, action) {
  ctx.fillStyle = 'rgba(16,22,38,0.9)';
  ctx.strokeStyle = '#ffd23e'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 8); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#ffd23e';
  ctx.font = 'bold 15px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(label, x + w / 2, y + h / 2 + 5);
  uiButtons.push({ x, y, w, h, action });
}

function handleClicks() {
  const input = state.input;
  if (!input.clicked) return;
  for (const b of uiButtons) {
    if (input.clickX >= b.x && input.clickX <= b.x + b.w && input.clickY >= b.y && input.clickY <= b.y + b.h) {
      b.action();
      return;
    }
  }
  // World click in play screen: handled by player action (swing) already.
}

function drawTitleScreen(vw, vh, t) {
  // Main owns the title screen outright: one tagline, one system line, three buttons.
  // (screens/title.js ships as the title module in the dossier; its art is not layered here
  // to avoid doubled buttons and overlapping taglines.)
  const g = ctx.createLinearGradient(0, 0, 0, vh);
  g.addColorStop(0, '#1a2440'); g.addColorStop(0.55, '#4a2a4a'); g.addColorStop(1, '#e86a3c');
  ctx.fillStyle = g; ctx.fillRect(0, 0, vw, vh);
  // Stars.
  ctx.fillStyle = 'rgba(255,255,255,0.8)';
  for (let i = 0; i < 90; i++) {
    const x = (i * 137.5) % vw, y = (i * 89.3) % (vh * 0.5);
    ctx.fillRect(x, y, 2, 2);
  }
  // Ember dots drifting up.
  ctx.fillStyle = 'rgba(255,154,46,0.9)';
  for (let i = 0; i < 24; i++) {
    const x = (i * 211.7 + t * 12) % vw;
    const y = vh * 0.7 - ((i * 53.1 + t * 30) % (vh * 0.6));
    ctx.fillRect(x, y, 3, 3);
  }
  // Hills.
  ctx.fillStyle = '#1d3320';
  ctx.beginPath(); ctx.moveTo(0, vh * 0.82);
  ctx.quadraticCurveTo(vw * 0.3, vh * 0.68, vw * 0.6, vh * 0.82);
  ctx.quadraticCurveTo(vw * 0.85, vh * 0.92, vw, vh * 0.8);
  ctx.lineTo(vw, vh); ctx.lineTo(0, vh); ctx.closePath(); ctx.fill();
  ctx.save();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ff9a2e';
  ctx.font = 'bold 64px sans-serif';
  ctx.fillText('EMBERFALL ISLE', vw / 2, vh * 0.26);
  ctx.fillStyle = '#e8e0c8';
  ctx.font = '17px sans-serif';
  ctx.fillText('Outlast 7 nights on a drowning shore — ' + COUNTS.resources + ' resources · ' + COUNTS.buildings + ' buildables · ' + COUNTS.foods + ' foods · ' + COUNTS.creatures + ' creatures · 6-state stalker AI · ' + COUNTS.upgrades + ' camp upgrades · ' + COUNTS.feats + ' feats · endless mode', vw / 2, vh * 0.26 + 36);
  ctx.font = '14px sans-serif';
  ctx.fillStyle = '#ffd23e';
  ctx.fillText('Ash wakes on a burning shore. Keep the fire lit.', vw / 2, vh * 0.26 + 62);
  ctx.restore();
  button(ctx, vw / 2 - 110, vh * 0.55, 220, 48, 'BEGIN THE FIRST NIGHT', () => { state.screen = 'game'; ensureAudio(); });
  button(ctx, vw / 2 - 110, vh * 0.55 + 60, 220, 48, 'HOW TO SURVIVE', () => { state.screen = 'howto'; });
  button(ctx, vw / 2 - 110, vh * 0.55 + 120, 220, 48, 'ENDLESS MODE', () => { state.mode = 'endless'; state.screen = 'game'; ensureAudio(); });
  button(ctx, vw / 2 - 110, vh * 0.55 + 180, 220, 48, 'BESTIARY', () => { state.screen = 'bestiary'; });
}

function drawHowto(vw, vh) {
  const scr = SCREENS.howto;
  if (scr && scr.draw) scr.draw(ctx, vw, vh, state, 0);
  ctx.save();
  ctx.textAlign = 'left'; ctx.fillStyle = '#e8e0c8'; ctx.font = '15px sans-serif';
  const lines = [
    'WASD / arrows — move · Mouse click / Space — gather & fight',
    '1–5 — hotbar · Tab — backpack · C — crafting · B — build · T — technology',
    'F — feats · J — journal · L — bestiary · Esc — pause · M — mute',
    'Gather by day. Cook before dark. The campfire\'s light is the only safe ground at night.',
    'Survive 7 nights, then light the Dawn Gate. Or keep going in Endless mode.',
  ];
  let y = vh * 0.3;
  for (const l of lines) { ctx.fillText(l, vw / 2 - 320, y); y += 30; }
  ctx.restore();
  button(ctx, vw / 2 - 110, vh * 0.8, 220, 48, 'BACK', () => { state.screen = 'title'; });
}

function drawListScreen(vw, vh, title, rows, onRow) {
  ctx.fillStyle = 'rgba(10,14,28,0.92)';
  ctx.fillRect(0, 0, vw, vh);
  ctx.fillStyle = '#ffd23e'; ctx.font = 'bold 26px sans-serif'; ctx.textAlign = 'center';
  ctx.fillText(title, vw / 2, 70);
  ctx.textAlign = 'left'; ctx.font = '14px sans-serif';
  let y = 120;
  for (const r of rows) {
    ctx.fillStyle = r.dim ? '#8a93a8' : '#e8e0c8';
    ctx.fillText(r.text, vw / 2 - 320, y);
    if (r.action && !r.dim) {
      const bw = 110;
      button(ctx, vw / 2 + 210, y - 18, bw, 26, r.actionLabel || 'USE', () => onRow(r));
    }
    y += 30;
    if (y > vh - 90) break;
  }
  button(ctx, vw / 2 - 110, vh - 60, 220, 44, 'CLOSE  [Esc]', () => { state.screen = 'game'; });
}

function drawInventoryScreen(vw, vh) {
  const rows = Object.entries(state.inventory).map(([id, n]) => {
    const def = RESOURCES[id] || FOODS[id] || RECIPES[id] || { name: id };
    return { text: def.name + '  ×' + n, id, action: !!FOODS[id], actionLabel: 'EAT' };
  });
  if (!rows.length) rows.push({ text: '(empty pack — go gather: click trees, rocks and bushes)', dim: true });
  drawListScreen(vw, vh, 'BACKPACK — ' + Object.keys(state.inventory).length + ' kinds carried', rows, (r) => eatFood(state, r.id));
}

function drawCraftingScreen(vw, vh) {
  const rows = craftableRecipes(state).map((r) => ({
    text: r.name + '  —  ' + Object.entries(r.inputs).map(([k, v]) => k + '×' + v).join(', ') + '  [' + r.station + ']',
    id: r.id, action: r.can, actionLabel: r.can ? 'CRAFT' : 'LOCKED', dim: !r.can,
  }));
  drawListScreen(vw, vh, 'CRAFTING — ' + rows.length + ' recipes known', rows, (r) => craft(state, r.id));
}

function drawBuildingScreen(vw, vh) {
  const rows = Object.entries(BUILDINGS).map(([id, b]) => ({
    text: b.name + '  —  ' + Object.entries(b.cost).map(([k, v]) => k + '×' + v).join(', ') + '  ·  HP ' + b.hp,
    id, action: true, actionLabel: 'PLACE',
  }));
  drawListScreen(vw, vh, 'BUILD — click PLACE, then click the ground', rows, (r) => {
    state.placing = r.id;
    state.screen = 'game';
    toast(state, 'Placing ' + BUILDINGS[r.id].name + ' — click the ground.');
  });
}

function drawTechScreen(vw, vh) {
  const rows = TECH_NODES.map((n) => ({
    text: (state.tech[n.id] ? '✓ ' : '') + '[' + ERAS[n.era] + '] ' + n.name + ' — ' + Object.entries(n.cost).map(([k, v]) => k + '×' + v).join(', ') + ' — ' + n.desc,
    id: n.id, action: !state.tech[n.id], actionLabel: 'LEARN', dim: !!state.tech[n.id],
  }));
  const eras = ['Stone Age', 'Copper Age', 'Iron Age'];
  drawListScreen(vw, vh, 'TECHNOLOGY — ' + Object.keys(state.tech).length + ' / 30 nodes · ' + eras.join(' → '), rows, (r) => {
    if (researchTech(state, r.id)) toast(state, 'Learned: ' + TECH_NODES.find((n) => n.id === r.id).name);
    else toast(state, 'Missing ingredients or requirement.');
  });
}

function drawFeatsScreen(vw, vh) {
  const rows = Object.entries(FEATS).map(([id, f]) => ({
    text: (state.feats[id] ? '✓ ' : '○ ') + f.name + ' — ' + f.desc, id, dim: !state.feats[id],
  }));
  drawListScreen(vw, vh, 'FEATS — ' + Object.keys(state.feats).length + ' / 16 earned', rows, () => {});
}

function drawJournalScreen(vw, vh) {
  const rows = state.log.slice(-14).map((e) => ({ text: 'Day ' + e.day + ' — ' + e.text, dim: e.kind !== 'event' }));
  if (!rows.length) rows.push({ text: 'No entries yet. The isle is waiting.', dim: true });
  drawListScreen(vw, vh, 'SURVIVAL JOURNAL', rows, () => {});
}

function drawBestiaryScreen(vw, vh) {
  const scr = SCREENS.bestiary;
  if (scr && scr.draw) scr.draw(ctx, vw, vh, state, performance.now() / 1000);
}

function drawEndScreen(vw, vh, win) {
  const scr = SCREENS[win ? 'victory' : 'gameover'];
  if (scr && scr.draw) scr.draw(ctx, vw, vh, state, 0);
  ctx.save();
  ctx.textAlign = 'center';
  ctx.fillStyle = win ? '#ffd23e' : '#e5484d';
  ctx.font = 'bold 44px sans-serif';
  ctx.fillText(win ? 'DAWN BREAKS — YOU ENDURED' : 'THE ISLE CLAIMS YOU', vw / 2, vh * 0.35);
  ctx.fillStyle = '#e8e0c8'; ctx.font = '16px sans-serif';
  ctx.fillText(win ? state.endReason : state.endReason, vw / 2, vh * 0.35 + 34);
  ctx.fillText('Nights survived: ' + state.stats.nightsSurvived + ' · Gathered: ' + state.stats.gathered + ' · Crafted: ' + state.stats.crafted + ' · Built: ' + state.stats.built + ' · Kills: ' + state.stats.kills + ' · Score: ' + scoreOf(state), vw / 2, vh * 0.35 + 64);
  ctx.restore();
  button(ctx, vw / 2 - 110, vh * 0.6, 220, 48, 'PLAY AGAIN', () => window.location.reload());
}

// ---- simulation ----
let lastNightFlag = false;
let nightRaidSpawnedFor = 0;

function updateCreatures(state, dt) {
  const p = state.player;
  for (const c of state.creatures) {
    if (c.hp <= 0) continue;
    c.flashT = Math.max(0, (c.flashT || 0) - dt);
    c.t = (c.t || 0) + dt;
    const sensed = sensePlayer ? sensePlayer(c, p, state.world, dt) : null;
    const ns = nextState(c, p, dt);
    if (ns && ns !== c.state) c.state = ns;
    const def = CREATURES[c.id];
    const step = { patrol: patrolStep, alert: alertStep, chase: chaseStep, attack: attackStep, flee: fleeStep, return: returnStep }[c.state];
    if (step) step(c, p, state.world, dt);
    // Attack contact: creature in range hurts the player.
    const dx = c.x - p.x, dy = c.y - p.y, d = Math.hypot(dx, dy);
    const dmg = def ? def.damage : 5;
    if (c.state === 'attack' && d < 46 && p.hurtT <= 0 && !p.dead) {
      p.hp -= dmg;
      p.hurtT = 0.5;
      state.fx.shakeT = 0.2; state.fx.shakeMag = 6;
      state.floats.push({ x: p.x, y: p.y - 24, text: '-' + dmg, color: '#e5484d', t: 0, life: 0.9 });
    }
    // Sleep icon at day for nocturnal creatures.
    if (def && def.nocturnal && !isNight(state.time)) c.icon = 'Zzz';
    else if (c.state === 'alert') c.icon = '?';
    else if (c.state === 'chase' || c.state === 'attack') c.icon = '!';
    else c.icon = null;
  }
  state.creatures = state.creatures.filter((c) => c.hp > 0 || c.id === 'emberGolem');
}

function nightEvents(state) {
  const night = isNight(state.time);
  if (night && !lastNightFlag) {
    // Nightfall: banner + raid sized by the night's definition.
    const n = NIGHTS['night' + Math.min(7, state.day)];
    const raidSize = n ? n.raidSize : 2 + state.day;
    if (raidSize > 0 && nightRaidSpawnedFor !== state.day) {
      nightRaidSpawnedFor = state.day;
      const rng = state.rng;
      for (let i = 0; i < raidSize; i++) {
        const id = i === 0 && state.day >= 3 ? 'nightStalker' : (rng() < 0.5 ? 'wolf' : 'spider');
        const def = CREATURES[id];
        const ang = rng() * Math.PI * 2;
        const gx = 48 + Math.round(Math.cos(ang) * 10), gy = 48 + Math.round(Math.sin(ang) * 10);
        state.creatures.push({ id, gx, gy, x: gx * TILE + 24, y: gy * TILE + 24, hp: def.hp, maxHp: def.hp, speed: def.speed, state: 'chase', icon: '!', flashT: 0, homeX: gx * TILE, homeY: gy * TILE, t: 0 });
      }
      state.fx.banner = 'NIGHT ' + state.day + ' — THEY COME';
      state.fx.bannerSub = n ? n.goalText : 'Hold the fire until dawn.';
      state.fx.bannerT = 3;
      state.log.push({ day: state.day, text: 'Night raid: ' + raidSize + ' shapes in the dark.', kind: 'event' });
    }
  }
  if (!night && lastNightFlag) {
    // Dawn: survived the night.
    state.log.push({ day: state.day, text: 'Dawn. The fire held.', kind: 'event' });
    if (state.day >= 8 && state.mode === 'story' && !state.flags.won) {
      state.flags.won = true;
      state.screen = 'victory';
      state.endReason = 'Seven nights outlasted. The Dawn Gate burns bright.';
    }
  }
  lastNightFlag = night;
}

function checkFeats(state) {
  // Feat modules were written against several field namings; mirror the run stats
  // onto the flat names they read so checks see the real run.
  state.kills = state.stats.kills;
  state.gathered = state.stats.gathered;
  state.crafted = state.stats.crafted;
  state.built = state.stats.built;
  state.nightsSurvived = state.stats.nightsSurvived;
  state.foodEaten = state.stats.foodEaten;
  state.creaturesSlain = state.stats.kills;
  state.distance = state.stats.distance;
  for (const [id, f] of Object.entries(FEATS)) {
    if (state.feats[id] || !f.check) continue;
    try {
      if (f.check(state)) {
        state.feats[id] = true;
        state.fx.banner = 'FEAT EARNED — ' + f.name;
        state.fx.bannerSub = f.desc;
        state.fx.bannerT = 2.5;
      }
    } catch (e) { /* feat check must never break the loop */ }
  }
}

function update(state, dt) {
  if (state.frozen) {
    if (state.particles) state.particles.update(dt);
    return;
  }
  state.stats.playSec += dt;
  advanceClock(state, dt);
  weatherTick(state, dt);
  if (state.screen === 'game') {
    updatePlayer(state, dt);
    updateCreatures(state, dt);
    updateCamera(state.camera, state.player.x, state.player.y, canvas.width, canvas.height, dt);
    nightEvents(state);
    checkFeats(state);
    // Placement mode.
    if (state.placing && state.input.clicked) {
      const b = BUILDINGS[state.placing];
      if (b) {
        const w = state.input.clickX / state.camera.zoom + state.camera.x;
        const h = state.input.clickY / state.camera.zoom + state.camera.y;
        const gx = Math.floor(w / TILE), gy = Math.floor(h / TILE);
        if (b.cost && Object.keys(b.cost).length) {
          const ok = Object.entries(b.cost).every(([k, v]) => (state.inventory[k] || 0) >= v);
          if (!ok) { toast(state, 'Not enough materials for ' + b.name + '.'); }
          else {
            for (const [k, v] of Object.entries(b.cost)) state.inventory[k] -= v;
            state.buildings.push({ id: state.placing, gx, gy, level: 1, hp: b.hp });
            state.stats.built += 1;
            if (state.placing === 'campfire') state.flags.campfireLit = true;
            toast(state, 'Built ' + b.name + '.');
          }
        } else {
          state.buildings.push({ id: state.placing, gx, gy, level: 1, hp: b.hp });
          state.stats.built += 1;
        }
      }
      state.placing = null;
    }
  }
  // FX timers.
  state.fx.shakeT = Math.max(0, state.fx.shakeT - dt);
  state.fx.flashT = Math.max(0, state.fx.flashT - dt);
  state.fx.bannerT = Math.max(0, state.fx.bannerT - dt);
  state.fx.hitstopT = Math.max(0, state.fx.hitstopT - dt);
  if (state.particles) state.particles.update(dt);
  for (const f of state.floats) f.t += dt;
  state.floats = state.floats.filter((f) => f.t < f.life);
  for (const m of state.messages) m.t += dt;
  state.messages = state.messages.filter((m) => m.t < 5);
  // Hotbar keys.
  for (let i = 1; i <= 5; i++) {
    if (consumePress(state.input, 'Digit' + i)) state.hotbarSel = i - 1;
  }
  if (consumePress(state.input, 'KeyE')) {
    const id = state.hotbar[state.hotbarSel];
    if (id && FOODS[id]) eatFood(state, id);
  }
  // Screen keys.
  if (consumePress(state.input, 'Escape')) {
    if (state.screen === 'game') state.screen = 'pause';
    else if (state.screen !== 'title') state.screen = 'game';
  }
  if (consumePress(state.input, 'Tab')) state.screen = state.screen === 'inventory' ? 'game' : 'inventory';
  if (consumePress(state.input, 'KeyC')) state.screen = state.screen === 'crafting' ? 'game' : 'crafting';
  if (consumePress(state.input, 'KeyB')) state.screen = state.screen === 'building' ? 'game' : 'building';
  if (consumePress(state.input, 'KeyT')) state.screen = state.screen === 'techtree' ? 'game' : 'techtree';
  if (consumePress(state.input, 'KeyF')) state.screen = state.screen === 'feats' ? 'game' : 'feats';
  if (consumePress(state.input, 'KeyJ')) state.screen = state.screen === 'journal' ? 'game' : 'journal';
  if (consumePress(state.input, 'KeyL')) state.screen = state.screen === 'bestiary' ? 'game' : 'bestiary';
  if (consumePress(state.input, 'KeyM')) { /* mute toggle placeholder */ }
  if (state.screen === 'pause' && consumePress(state.input, 'Enter')) state.screen = 'game';
}

function draw(state, t) {
  const vw = canvas.width, vh = canvas.height;
  uiButtons = [];
  ctx.clearRect(0, 0, vw, vh);
  // Screen shake.
  ctx.save();
  if (state.fx.shakeT > 0) {
    ctx.translate((Math.random() - 0.5) * state.fx.shakeMag, (Math.random() - 0.5) * state.fx.shakeMag);
  }
  if (state.screen === 'title') drawTitleScreen(vw, vh, t);
  else if (state.screen === 'howto') drawHowto(vw, vh);
  else if (state.screen === 'inventory') { render(ctx, state, vw, vh, t); drawInventoryScreen(vw, vh); }
  else if (state.screen === 'crafting') { render(ctx, state, vw, vh, t); drawCraftingScreen(vw, vh); }
  else if (state.screen === 'building') { render(ctx, state, vw, vh, t); drawBuildingScreen(vw, vh); }
  else if (state.screen === 'techtree') { render(ctx, state, vw, vh, t); drawTechScreen(vw, vh); }
  else if (state.screen === 'feats') { render(ctx, state, vw, vh, t); drawFeatsScreen(vw, vh); }
  else if (state.screen === 'journal') { render(ctx, state, vw, vh, t); drawJournalScreen(vw, vh); }
  else if (state.screen === 'bestiary') { render(ctx, state, vw, vh, t); drawBestiaryScreen(vw, vh); }
  else if (state.screen === 'gameover') drawEndScreen(vw, vh, false);
  else if (state.screen === 'victory') drawEndScreen(vw, vh, true);
  else if (state.screen === 'pause') {
    render(ctx, state, vw, vh, t);
    ctx.fillStyle = 'rgba(10,14,28,0.7)'; ctx.fillRect(0, 0, vw, vh);
    ctx.fillStyle = '#ffd23e'; ctx.font = 'bold 40px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('PAUSED', vw / 2, vh * 0.35);
    button(ctx, vw / 2 - 110, vh * 0.45, 220, 48, 'RESUME', () => { state.screen = 'game'; });
    button(ctx, vw / 2 - 110, vh * 0.45 + 60, 220, 48, 'BESTIARY', () => { state.screen = 'bestiary'; });
    button(ctx, vw / 2 - 110, vh * 0.45 + 120, 220, 48, 'QUIT TO TITLE', () => { state.screen = 'title'; });
  } else {
    render(ctx, state, vw, vh, t);
    drawHUD(ctx, state, vw, vh, t);
  }
  ctx.restore();
  handleClicks();
  endFrame(state.input);
}

// Expose for debugging + the shots harness.
window.__game = state;
window.__emberfall = { state, COUNTS, craft, researchTech, eatFood };
// Deterministic single-step hook (used by the headless smoke test; harmless in play).
window.__emberfall.step = (dt) => { update(state, dt || 1 / 60); draw(state, performance.now() / 1000); };

let last = performance.now();
let elapsed = 0;
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  elapsed += dt;
  if (state.fx.hitstopT > 0) {
    // Hitstop: freeze simulation briefly, keep rendering.
    draw(state, elapsed);
    requestAnimationFrame(frame);
    return;
  }
  update(state, dt);
  draw(state, elapsed);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
