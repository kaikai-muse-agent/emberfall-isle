// EMBERFALL ISLE — player: movement, gathering, combat swings, needs decay.
// Needs: hunger drains always; stamina drains on sprint/swing, regens idle;
// temperature drifts with weather + night; graded penalties, never instant death.
import { TILE, WORLD_W, WORLD_H, addItem, toast } from './state.js';
import { axis } from './input.js';
import { isNight } from './clock.js';

export function updatePlayer(state, dt) {
  const p = state.player;
  if (p.dead) return;
  const input = state.input;
  const a = axis(input);

  const sprint = (input.keys['ShiftLeft'] || input.keys['ShiftRight']) && p.stamina > 5 && (a.x !== 0 || a.y !== 0);
  const speed = p.speed * (sprint ? 1.45 : 1) * (p.hp < 30 ? 0.85 : 1);
  p.vx = a.x * speed; p.vy = a.y * speed;
  p.x += p.vx * dt; p.y += p.vy * dt;
  p.x = Math.max(24, Math.min(WORLD_W * TILE - 24, p.x));
  p.y = Math.max(24, Math.min(WORLD_H * TILE - 24, p.y));
  p.moving = a.x !== 0 || a.y !== 0;
  if (a.x !== 0) p.facing = a.x > 0 ? 1 : -1;
  if (p.moving) state.stats.distance += speed * dt;

  // Stamina: sprint + swing drain, idle regen.
  if (sprint) p.stamina = Math.max(0, p.stamina - 14 * dt);
  else if (!p.moving) p.stamina = Math.min(100, p.stamina + 9 * dt);
  else p.stamina = Math.min(100, p.stamina + 3 * dt);

  // Hunger: slow drain, faster at night (cold burns calories).
  p.hunger = Math.max(0, p.hunger - dt * (isNight(state.time) ? 0.55 : 0.4));
  if (p.hunger <= 0) p.hp = Math.max(1, p.hp - 1.2 * dt);

  // Temperature: night + weather bite; campfire warmth radius rescues.
  const nearWarmth = nearWarmthSource(state);
  if (isNight(state.time) && !nearWarmth) p.temp = Math.max(0, p.temp - 1.1 * dt);
  else if (nearWarmth) p.temp = Math.min(100, p.temp + 6 * dt);
  else p.temp = Math.min(100, p.temp + 1.5 * dt);
  if (p.temp <= 0) p.hp = Math.max(1, p.hp - 1.5 * dt);
  if (p.temp < 25) p.speed = 150; else p.speed = 170;

  // Buffs tick.
  if (state.buffs) {
    for (const b of state.buffs) b.t += dt;
    state.buffs = state.buffs.filter((b) => b.t < b.seconds);
  }

  // Swing cooldowns.
  p.swingCd = Math.max(0, p.swingCd - dt);
  p.swingT = Math.max(0, p.swingT - dt);
  p.hurtT = Math.max(0, p.hurtT - dt);

  // Gather / attack on click or Space.
  const wantAction = input.clicked || input.keys['Space'];
  if (wantAction && p.swingCd <= 0) {
    p.swingCd = 0.42; p.swingT = 0.22;
    tryAction(state);
  }

  if (p.hp <= 0 && !p.dead) {
    p.dead = true;
    state.screen = 'gameover';
    state.endReason = p.hunger <= 0 ? 'Starved on the drowning shore.' : 'The isle claims another.';
  }
}

function nearWarmthSource(state) {
  for (const b of state.buildings) {
    const def = state.buildingsDef && state.buildingsDef[b.id];
    const radius = def ? (def.warmthRadius || 0) : (b.id === 'campfire' ? 200 : 0);
    if (radius > 0) {
      const dx = b.gx * TILE + 24 - state.player.x, dy = b.gy * TILE + 24 - state.player.y;
      if (dx * dx + dy * dy < radius * radius) return true;
    }
  }
  return false;
}

function tryAction(state) {
  const p = state.player;
  // 1) Nearest creature in swing range -> attack.
  let best = null, bestD = 70 * 70;
  for (const c of state.creatures) {
    if (c.hp <= 0) continue;
    const dx = c.x - p.x, dy = c.y - p.y, d = dx * dx + dy * dy;
    if (d < bestD) { bestD = d; best = c; }
  }
  if (best) {
    const dmg = state.combat ? state.combat.resolveHit({ damage: toolDamage(state) }, best, 0).dmg : toolDamage(state);
    best.hp -= dmg;
    best.state = 'flee';
    best.flashT = 0.12;
    state.stats.damageDealt += dmg;
    if (state.fx) {
      state.fx.hitstopT = 0.05;
      state.floats.push({ x: best.x, y: best.y - 20, text: '-' + dmg, color: '#ffd23e', t: 0, life: 0.9 });
    }
    if (best.hp <= 0) {
      state.stats.kills += 1;
      const def = state.creaturesDef && state.creaturesDef[best.id];
      if (def && def.drop) for (const [id, n] of Object.entries(def.drop)) addItem(state, id, n);
      toast(state, 'Downed a ' + (def ? def.name : best.id) + '.');
    }
    return;
  }
  // 2) Nearest resource node in range -> gather.
  let node = null, nd = 80 * 80;
  for (const n of state.world.nodes) {
    if (n.amount <= 0) continue;
    const dx = n.gx * TILE + 24 - p.x, dy = n.gy * TILE + 24 - p.y, d = dx * dx + dy * dy;
    if (d < nd) { nd = d; node = n; }
  }
  if (node) {
    const def = state.resourcesDef && state.resourcesDef[node.resId];
    const yieldN = def ? def.yield.min + Math.floor(Math.random() * (def.yield.max - def.yield.min + 1)) : 1;
    node.amount -= 1;
    addItem(state, node.resId, yieldN);
    state.stats.gathered += yieldN;
    if (state.fx) state.floats.push({ x: node.gx * TILE + 24, y: node.gy * TILE, text: '+' + yieldN + ' ' + (def ? def.name : node.resId), color: '#bfe8a0', t: 0, life: 1.0 });
    if (node.amount <= 0) state.world.nodes = state.world.nodes.filter((n) => n !== node);
  }
}

function toolDamage(state) {
  const tool = state.player.tool;
  if (tool === 'copperAxe') return 14;
  if (tool === 'stoneAxe') return 10;
  if (tool === 'bow') return 12;
  return 6;
}

export function drawPlayer(ctx, state, t) {
  const p = state.player;
  const x = p.x, y = p.y;
  // Fake shadow, offset by sun.
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath(); ctx.ellipse(x + 4, y + 16, 16, 6, 0, 0, Math.PI * 2); ctx.fill();
  // Body: teal cloak, skin face, hair; swing animates the arm/tool.
  ctx.save();
  ctx.translate(x, y);
  if (p.hurtT > 0) ctx.globalAlpha = 0.6 + 0.4 * Math.sin(t * 40);
  ctx.fillStyle = '#2e6f8e';
  ctx.strokeStyle = '#1d4a61'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(-11, 14); ctx.lineTo(-9, -6); ctx.lineTo(9, -6); ctx.lineTo(11, 14); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath(); ctx.arc(0, -12, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#3a2a1a';
  ctx.beginPath(); ctx.arc(0, -14, 8, Math.PI, 0); ctx.fill();
  // Tool arm.
  const swing = p.swingT > 0 ? Math.sin((0.22 - p.swingT) / 0.22 * Math.PI) * -1.2 : 0;
  ctx.save();
  ctx.translate(10 * p.facing, 0);
  ctx.rotate(swing * p.facing);
  ctx.strokeStyle = '#8a5a2b'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(10 * p.facing, -12); ctx.stroke();
  ctx.fillStyle = '#b8c0cc';
  ctx.beginPath(); ctx.moveTo(10 * p.facing, -16); ctx.lineTo(16 * p.facing, -8); ctx.lineTo(6 * p.facing, -8); ctx.closePath(); ctx.fill();
  ctx.restore();
  ctx.restore();
}
