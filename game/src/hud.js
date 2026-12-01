// EMBERFALL ISLE — HUD: four need bars, clock, hotbar, toasts, boss bar.
// Same palette + procedural style as the world (palette.js canonical).
import { clockText, phaseOf } from './clock.js';
import { STATES } from './ai/fsm.js';

const BAR = { w: 170, h: 12 };

export function drawHUD(ctx, state, vw, vh, t) {
  // Top-left: needs panel.
  ctx.save();
  ctx.fillStyle = 'rgba(16,22,38,0.82)';
  ctx.strokeStyle = '#d8c9a3'; ctx.lineWidth = 1;
  roundRect(ctx, 12, 12, 200, 116, 8); ctx.fill(); ctx.stroke();
  const p = state.player;
  ctx.fillStyle = '#e8e0c8';
  ctx.font = 'bold 12px sans-serif';
  ctx.fillText('ASH · EMBERFALL ISLE', 24, 28);
  bar(ctx, 24, 36, 'HP', p.hp, p.maxHp, '#e5484d');
  bar(ctx, 24, 58, 'HUNGER', p.hunger, 100, '#f5a623');
  bar(ctx, 24, 80, 'STAMINA', p.stamina, 100, '#7bc96f');
  bar(ctx, 24, 102, 'WARMTH', p.temp, 100, '#5ac8fa');
  ctx.restore();

  // Top-centre: clock + weather + season.
  ctx.save();
  ctx.fillStyle = 'rgba(16,22,38,0.82)';
  roundRect(ctx, vw / 2 - 130, 12, 260, 34, 8); ctx.fill();
  ctx.strokeStyle = '#d8c9a3'; ctx.stroke();
  ctx.fillStyle = '#ffd23e';
  ctx.font = 'bold 14px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(clockText(state), vw / 2, 34);
  ctx.restore();

  // Top-right: weather + mode.
  ctx.save();
  ctx.textAlign = 'right';
  ctx.fillStyle = '#e8e0c8';
  ctx.font = '12px sans-serif';
  const wname = (state.weather || 'clear').toUpperCase();
  ctx.fillText(wname + ' · ' + (state.mode === 'endless' ? 'ENDLESS' : 'STORY'), vw - 16, 28);
  ctx.fillText('Score ' + scoreOf(state), vw - 16, 46);
  ctx.restore();

  // Bottom-centre: hotbar (5 slots).
  ctx.save();
  const slot = 44, gap = 6;
  const total = 5 * slot + 4 * gap;
  let x = vw / 2 - total / 2;
  const y = vh - slot - 14;
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = i === state.hotbarSel ? 'rgba(255,210,62,0.25)' : 'rgba(16,22,38,0.82)';
    ctx.strokeStyle = i === state.hotbarSel ? '#ffd23e' : '#d8c9a3';
    roundRect(ctx, x, y, slot, slot, 6); ctx.fill(); ctx.stroke();
    const id = state.hotbar[i];
    if (id) {
      ctx.fillStyle = '#e8e0c8';
      ctx.font = '9px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(shortName(id), x + slot / 2, y + 22);
      const n = state.inventory[id] || 0;
      if (n > 0) { ctx.fillStyle = '#ffd23e'; ctx.font = 'bold 10px sans-serif'; ctx.fillText('x' + n, x + slot / 2, y + 36); }
    }
    ctx.fillStyle = '#8a93a8';
    ctx.font = '9px sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(String(i + 1), x + slot - 5, y + 11);
    ctx.textAlign = 'center';
    x += slot + gap;
  }
  ctx.restore();

  // Toasts (bottom-left).
  ctx.save();
  ctx.font = '12px sans-serif';
  let ty = vh - 90;
  for (const m of state.messages) {
    ctx.fillStyle = 'rgba(16,22,38,0.75)';
    const w = ctx.measureText(m.text).width + 16;
    roundRect(ctx, 12, ty - 14, w, 20, 5); ctx.fill();
    ctx.fillStyle = '#e8e0c8';
    ctx.fillText(m.text, 20, ty);
    ty -= 24;
  }
  ctx.restore();

  // Buff icons.
  if (state.buffs && state.buffs.length) {
    ctx.save();
    ctx.fillStyle = '#ffd23e';
    ctx.font = 'bold 12px sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('BUFF: ' + state.buffs.map((b) => b.stat + ' +' + b.amount).join(' · '), vw - 16, 66);
    ctx.restore();
  }

  // AI intent card: the nearest hostile creature that is actively hunting,
  // read straight off the same fields the FSM/senses write (ai/fsm.js state,
  // ai/senses.js canSee/canHear/canSmell). Only shows while something is
  // actually tracking the player, so the card itself is proof the AI runs.
  const hunter = nearestHunter(state);
  if (hunter) drawIntentCard(ctx, state, hunter, vw);

  // Banner (night warnings, feats).
  if (state.fx.banner && state.fx.bannerT > 0) {
    ctx.save();
    ctx.globalAlpha = Math.min(1, state.fx.bannerT);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffd23e';
    ctx.font = 'bold 28px sans-serif';
    ctx.fillText(state.fx.banner, vw / 2, vh * 0.3);
    ctx.fillStyle = '#e8e0c8';
    ctx.font = '14px sans-serif';
    if (state.fx.bannerSub) ctx.fillText(state.fx.bannerSub, vw / 2, vh * 0.3 + 24);
    ctx.restore();
  }

  // Screen shake is applied by main via ctx.translate before render; floats drawn in world space.
}

function nearestHunter(state) {
  if (!state.creatures) return null;
  const p = state.player;
  let best = null, bestD = Infinity;
  for (const c of state.creatures) {
    if (c.hp <= 0 || c.hostile === false) continue;
    if (c.state !== 'alert' && c.state !== 'chase' && c.state !== 'attack') continue;
    const d = c.distToPlayer !== undefined ? c.distToPlayer : Math.hypot(c.x - p.x, c.y - p.y);
    if (d < bestD) { bestD = d; best = c; }
  }
  return best;
}

function drawIntentCard(ctx, state, c, vw) {
  const def = state.creaturesDef && state.creaturesDef[c.id];
  const name = (def && def.name ? def.name : c.id).toUpperCase();
  const idx = STATES.indexOf(c.state) + 1;
  const senses = [];
  if (c.canSee) senses.push('SEES YOU');
  if (c.canHear) senses.push('HEARS YOU');
  if (c.canSmell) senses.push('SMELLS YOU');
  const senseLine = senses.length ? senses.join(' · ') : 'TRACKING YOU';
  const w = 280, h = 54, x = vw - w - 12, y = 64;
  ctx.save();
  ctx.fillStyle = 'rgba(16,22,38,0.82)';
  ctx.strokeStyle = '#ff5a1f'; ctx.lineWidth = 1.5;
  roundRect(ctx, x, y, w, h, 8); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#ff5a1f';
  ctx.font = 'bold 13px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(name + ' — ' + c.state.toUpperCase() + '  ·  ' + idx + '/' + STATES.length, x + 12, y + 21);
  ctx.fillStyle = '#e8e0c8';
  ctx.font = '11px sans-serif';
  ctx.fillText(senseLine, x + 12, y + 40);
  ctx.restore();
}

function bar(ctx, x, y, label, v, max, color) {
  ctx.fillStyle = '#8a93a8';
  ctx.font = '10px sans-serif';
  ctx.fillText(label, x, y + 9);
  ctx.fillStyle = '#222a3a';
  ctx.fillRect(x + 62, y, BAR.w - 62, BAR.h);
  ctx.fillStyle = color;
  ctx.fillRect(x + 62, y, (BAR.w - 62) * Math.max(0, v / max), BAR.h);
  ctx.strokeStyle = 'rgba(216,201,163,0.5)';
  ctx.strokeRect(x + 62, y, BAR.w - 62, BAR.h);
}

function shortName(id) {
  // Hotbar slots are 44px at 9px font: full names clip ("Cooked Mea…").
  // Short labels are abbreviations of the real item names, never new names.
  const SHORT = {
    stoneAxe: 'Stone Axe', torch: 'Torch', cookedMeat: 'Cooked', herbStew: 'Herb Stew',
    healingSalve: 'Salve', emberElixir: 'Elixir', ironOre: 'Iron Ore', crystal: 'Crystal',
    wood: 'Wood', stone: 'Stone', fiber: 'Fiber', copperAxe: 'Copper Axe',
  };
  if (SHORT[id]) return SHORT[id];
  return id.replace(/([A-Z])/g, ' $1').trim().split(' ').map((w) => w[0].toUpperCase() + w.slice(1)).join(' ').slice(0, 10);
}

export function scoreOf(state) {
  return state.stats.gathered * 2 + state.stats.crafted * 15 + state.stats.built * 25 + state.stats.kills * 20 + state.stats.nightsSurvived * 100;
}

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
