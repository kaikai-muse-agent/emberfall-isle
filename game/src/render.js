// EMBERFALL ISLE — renderer: procedural tile ground, nodes, buildings, creatures,
// landmarks, day/night light holes (campfire / torch / lantern), weather overlay.
import { TILE, WORLD_W, WORLD_H } from './state.js';
import { skyAt, isNight } from './clock.js';
import { drawPlayer } from './player.js';

const BIOME_GROUND = {
  meadow: ['#6fae4e', '#6aa848', '#73b252'],
  forest: ['#2f6b2a', '#2d6628', '#31702d'],
  snow: ['#e8f0f2', '#e4edf0', '#ecf3f5'],
  marsh: ['#5d7a4a', '#5a7547', '#607e4e'],
  scorched: ['#4a3a32', '#483830', '#4d3d35'],
};

export function render(ctx, state, vw, vh, t) {
  const cam = state.camera;
  const sky = skyAt(state.time);
  ctx.fillStyle = sky.sky;
  ctx.fillRect(0, 0, vw, vh);
  ctx.save();
  ctx.scale(cam.zoom, cam.zoom);
  ctx.translate(-cam.x, -cam.y);
  drawGround(ctx, state, t);
  drawLandmarks(ctx, state, t);
  drawNodes(ctx, state, t);
  drawBuildings(ctx, state, t);
  ctx.restore();
  // Weather presses the background layer only: rain/snow fall behind
  // creatures, the player and the HUD, so the six readability elements
  // keep full contrast in a storm shot.
  drawWeatherOverlay(ctx, state, vw, vh, t);
  ctx.save();
  ctx.scale(cam.zoom, cam.zoom);
  ctx.translate(-cam.x, -cam.y);
  drawCreatures(ctx, state, t);
  drawDrops(ctx, state, t);
  drawPlayer(ctx, state, t);
  drawParticlesAndFloats(ctx, state, t);
  ctx.restore();
  drawLighting(ctx, state, vw, vh, sky, t);
}

function visibleTiles(state, vw, vh) {
  const cam = state.camera;
  const x0 = Math.max(0, Math.floor(cam.x / TILE) - 1);
  const y0 = Math.max(0, Math.floor(cam.y / TILE) - 1);
  const x1 = Math.min(WORLD_W - 1, Math.ceil((cam.x + vw / cam.zoom) / TILE) + 1);
  const y1 = Math.min(WORLD_H - 1, Math.ceil((cam.y + vh / cam.zoom) / TILE) + 1);
  return { x0, y0, x1, y1 };
}

function drawGround(ctx, state, t) {
  const { x0, y0, x1, y1 } = visibleTiles(state, ctx.canvas.width, ctx.canvas.height);
  const world = state.world;
  for (let gy = y0; gy <= y1; gy++) {
    for (let gx = x0; gx <= x1; gx++) {
      const biome = world.biome[gy][gx];
      const shades = BIOME_GROUND[biome] || BIOME_GROUND.meadow;
      // Low-contrast shade picked by smooth noise detail, never a hash grid.
      const d = world.detail ? world.detail(gx, gy) : 0.5;
      const shadeIdx = d > 0.66 ? 2 : d > 0.4 ? 0 : 1;
      ctx.fillStyle = shades[shadeIdx];
      ctx.fillRect(gx * TILE, gy * TILE, TILE, TILE);
      // Detail speckle to kill the checkerboard feel.
      if (d > 0.72) {
        ctx.fillStyle = 'rgba(0,0,0,0.10)';
        ctx.fillRect(gx * TILE + 8, gy * TILE + 10, 5, 3);
        ctx.fillRect(gx * TILE + 28, gy * TILE + 30, 4, 4);
      }
      if (world.cave[gy][gx]) {
        ctx.fillStyle = 'rgba(20,12,30,0.35)';
        ctx.beginPath(); ctx.arc(gx * TILE + 24, gy * TILE + 24, 8, 0, Math.PI * 2); ctx.fill();
      }
    }
  }
}

function drawLandmarks(ctx, state, t) {
  for (const lm of state.world.landmarks) {
    const x = lm.gx * TILE + 24, y = lm.gy * TILE + 24;
    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = '#2c241c'; ctx.lineWidth = 2;
    if (lm.kind === 'standingStones') {
      ctx.fillStyle = '#9aa0a8';
      for (let i = -1; i <= 1; i++) {
        ctx.fillRect(i * 26 - 8, -34 + Math.abs(i) * 6, 16, 46 - Math.abs(i) * 6);
        ctx.strokeRect(i * 26 - 8, -34 + Math.abs(i) * 6, 16, 46 - Math.abs(i) * 6);
      }
    } else if (lm.kind === 'ruinedShrine') {
      ctx.fillStyle = '#7a6a55';
      ctx.fillRect(-26, -8, 52, 22); ctx.strokeRect(-26, -8, 52, 22);
      ctx.beginPath(); ctx.moveTo(-30, -8); ctx.lineTo(0, -30); ctx.lineTo(30, -8); ctx.closePath();
      ctx.fillStyle = '#8d7d63'; ctx.fill(); ctx.stroke();
    } else if (lm.kind === 'shipwreck') {
      ctx.fillStyle = '#6b4a2f';
      ctx.beginPath(); ctx.moveTo(-40, 0); ctx.lineTo(40, -6); ctx.lineTo(28, 16); ctx.lineTo(-28, 16); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#4a3220'; ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(0, -40); ctx.stroke();
    } else if (lm.kind === 'hotSpring') {
      ctx.fillStyle = '#7fd4c0';
      ctx.beginPath(); ctx.ellipse(0, 0, 34, 20, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.35)';
      ctx.beginPath(); ctx.ellipse(-8, -4, 14, 6, 0, 0, Math.PI * 2); ctx.fill();
    } else if (lm.kind === 'watchtowerRuin') {
      ctx.fillStyle = '#5d4a36';
      ctx.fillRect(-16, -40, 32, 54); ctx.strokeRect(-16, -40, 32, 54);
      ctx.fillStyle = '#3a2e22'; ctx.fillRect(-20, -48, 40, 10);
    } else { // emberVent
      const flick = 0.8 + 0.2 * Math.sin(t * 3 + lm.gx);
      ctx.fillStyle = '#2a2018';
      ctx.beginPath(); ctx.ellipse(0, 6, 26, 12, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = `rgba(255,122,26,${0.55 * flick})`;
      ctx.beginPath(); ctx.ellipse(0, 2, 16, 7, 0, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }
}

function drawNodes(ctx, state, t) {
  const defs = state.resourcesDef || {};
  for (const n of state.world.nodes) {
    const def = defs[n.resId];
    if (!def) continue;
    const x = n.gx * TILE + 24, y = n.gy * TILE + 24;
    ctx.save();
    if (def.draw) def.draw(ctx, x, y, t);
    else { ctx.fillStyle = def.color || '#888'; ctx.beginPath(); ctx.arc(x, y, 12, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
  }
}

function drawBuildings(ctx, state, t) {
  const defs = state.buildingsDef || {};
  for (const b of state.buildings) {
    const def = defs[b.id];
    if (!def) continue;
    const x = b.gx * TILE + 24, y = b.gy * TILE + 24;
    ctx.save();
    if (def.draw) def.draw(ctx, x, y, t, b.level || 1);
    else { ctx.fillStyle = '#8a5a2b'; ctx.fillRect(x - 18, y - 18, 36, 36); }
    ctx.restore();
  }
}

function drawCreatures(ctx, state, t) {
  const defs = state.creaturesDef || {};
  for (const c of state.creatures) {
    if (c.hp <= 0) continue;
    const def = defs[c.id];
    // AI intent, drawn from the same fields the FSM/senses write every tick
    // (ai/senses.js: canSee/canHear/canSmell/alertLevel; ai/fsm.js: state).
    // Vision cone: only while the creature is actively hunting and its
    // senses say it can see the player. Scent trail: only while it is
    // following a real last-seen position. Both stay faint so the player,
    // the fire and the six readability elements keep the frame.
    if ((c.state === 'alert' || c.state === 'chase' || c.state === 'attack') && c.canSee !== false) {
      drawVisionCone(ctx, c, state);
    }
    if ((c.state === 'chase' || c.state === 'attack') && c.lastSeenX !== undefined && c.lastSeenY !== undefined && (c.canSmell || (c.alertLevel || 0) >= 0.5)) {
      drawScentTrail(ctx, c);
    }
    ctx.save();
    if (c.flashT > 0) ctx.globalAlpha = 0.55;
    if (def && def.draw) def.draw(ctx, c.x, c.y, t + (c.t || 0), c.state);
    else {
      ctx.fillStyle = '#888';
      ctx.beginPath(); ctx.arc(c.x, c.y, 14, 0, Math.PI * 2); ctx.fill();
    }
    // State icon: ! alert, ? suspicious, Zzz sleeping.
    if (c.icon) {
      ctx.globalAlpha = 1;
      ctx.font = 'bold 16px sans-serif';
      ctx.fillStyle = c.icon === '!' ? '#ff5a1f' : '#ffd23e';
      ctx.fillText(c.icon, c.x - 5, c.y - 22);
    }
    ctx.restore();
  }
}

// Translucent sight wedge in the direction the creature is facing
// (faceX/faceY from senses, else straight at the player it hunts).
function drawVisionCone(ctx, c, state) {
  const p = state.player;
  let dx = (c.faceX !== undefined ? c.faceX : p.x - c.x);
  let dy = (c.faceY !== undefined ? c.faceY : p.y - c.y);
  const len = Math.hypot(dx, dy) || 1;
  dx /= len; dy /= len;
  const ang = Math.atan2(dy, dx);
  const half = 0.6;
  const radius = c.aggroRange || 200;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(c.x, c.y);
  ctx.arc(c.x, c.y, radius, ang - half, ang + half);
  ctx.closePath();
  ctx.fillStyle = 'rgba(255,90,31,0.10)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,90,31,0.28)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();
}

// Dotted scent line from the hunter to the player's last-seen spot.
function drawScentTrail(ctx, c) {
  const x0 = c.x, y0 = c.y, x1 = c.lastSeenX, y1 = c.lastSeenY;
  ctx.save();
  ctx.strokeStyle = 'rgba(255,210,62,0.25)';
  ctx.setLineDash([2, 10]);
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x1, y1);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = 'rgba(255,210,62,0.35)';
  for (let i = 1; i <= 7; i++) {
    const px = x0 + (x1 - x0) * (i / 8);
    const py = y0 + (y1 - y0) * (i / 8);
    ctx.beginPath();
    ctx.arc(px, py, 3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawDrops(ctx, state, t) {
  for (const d of state.drops) {
    const bob = Math.sin(t * 3 + d.gx) * 2;
    ctx.fillStyle = '#ffd23e';
    ctx.strokeStyle = '#7a5a00'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(d.gx * TILE + 24, d.gy * TILE + 24 + bob, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }
}

function drawParticlesAndFloats(ctx, state, t) {
  if (state.particles) state.particles.draw(ctx);
  for (const f of state.floats) {
    ctx.globalAlpha = Math.max(0, 1 - f.t / f.life);
    ctx.font = 'bold 13px sans-serif';
    ctx.fillStyle = f.color;
    ctx.fillText(f.text, f.x, f.y - f.t * 30);
  }
  ctx.globalAlpha = 1;
}

function drawLighting(ctx, state, vw, vh, sky, t) {
  const night = isNight(state.time);
  const dusk = state.time >= 0.55 && state.time < 0.70;
  // Golden-hour wash: a warm orange veil at dusk sells the light before the dark.
  if (dusk) {
    ctx.fillStyle = 'rgba(255,138,42,0.10)';
    ctx.fillRect(0, 0, vw, vh);
  }
  const alpha = night ? 0.55 : dusk ? 0.25 : 0;
  if (alpha <= 0 && !state.lightning) return;
  // Darkness overlay with light holes erased around fires / torch.
  const off = document.createElement('canvas');
  off.width = vw; off.height = vh;
  const octx = off.getContext('2d');
  octx.fillStyle = `rgba(8,12,30,${alpha})`;
  octx.fillRect(0, 0, vw, vh);
  octx.globalCompositeOperation = 'destination-out';
  const holes = [];
  for (const b of state.buildings) {
    const def = state.buildingsDef && state.buildingsDef[b.id];
    const r = def ? (def.lightRadius || 0) : 0;
    if (r > 0) holes.push({ x: (b.gx * TILE + 24 - state.camera.x) * state.camera.zoom, y: (b.gy * TILE + 24 - state.camera.y) * state.camera.zoom, r: r * state.camera.zoom * (1 + 0.08 * Math.sin(t * 6 + b.gx)) });
  }
  if (state.torchLit) holes.push({ x: (state.player.x - state.camera.x) * state.camera.zoom, y: (state.player.y - state.camera.y) * state.camera.zoom, r: 130 * state.camera.zoom });
  for (const h of holes) {
    const g = octx.createRadialGradient(h.x, h.y, 10, h.x, h.y, h.r);
    g.addColorStop(0, 'rgba(0,0,0,1)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    octx.fillStyle = g;
    octx.beginPath(); octx.arc(h.x, h.y, h.r, 0, Math.PI * 2); octx.fill();
  }
  ctx.drawImage(off, 0, 0);
  // Lightning flash.
  if (state.lightning) {
    ctx.fillStyle = `rgba(255,255,220,${0.35 * (1 - state.lightning.t / 0.35)})`;
    ctx.fillRect(0, 0, vw, vh);
  }
}

function drawWeatherOverlay(ctx, state, vw, vh, t) {
  if (state.weather === 'rain' || state.weather === 'storm') {
    ctx.strokeStyle = 'rgba(180,200,230,0.5)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = 0; i < 40; i++) {
      const x = ((i * 173 + t * 900) % (vw + 40)) - 20;
      const y = (i * 97 + t * 1200) % (vh + 40) - 20;
      ctx.moveTo(x, y); ctx.lineTo(x - 6, y + 16);
    }
    ctx.stroke();
  } else if (state.weather === 'snow') {
    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    for (let i = 0; i < 50; i++) {
      const x = (i * 211 + t * 40) % vw;
      const y = (i * 131 + t * 60) % vh;
      ctx.fillRect(x, y, 2, 2);
    }
  }
}
