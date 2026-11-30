// EMBERFALL ISLE — weather. Four kinds, each bites at least two systems.
// clear: nothing. rain: puts out campfire light slowly, speeds crops, chills player.
// storm: rain + lightning strikes (can ignite trees, scare creatures), drains warmth fast.
// snow (winter) / heat (summer): temperature pressure + crop effects.
import { pick } from './rng.js';

export const WEATHERS = {
  clear: { name: 'Clear', temp: 0, crop: 1, fire: 0, desc: 'Calm skies over Emberfall Isle.' },
  rain: { name: 'Rain', temp: -6, crop: 1.6, fire: -0.5, desc: 'Rain hisses on the campfire and feeds the farm.' },
  storm: { name: 'Storm', temp: -12, crop: 1.2, fire: -2, desc: 'Lightning walks the ridge. Stay near light.' },
  snow: { name: 'Snow', temp: -18, crop: 0.3, fire: -1, desc: 'Snow hushes the isle. Warmth is life.' },
  heat: { name: 'Heatwave', temp: 14, crop: 0.6, fire: 0.5, desc: 'The scorched wind drinks your water and patience.' },
};

export function rollWeather(rng, season, day) {
  // Season weights: winter leans snow, summer leans heat, others lean rain/storm.
  const table = season === 3
    ? ['snow', 'snow', 'clear', 'rain', 'storm']
    : season === 1
      ? ['heat', 'clear', 'clear', 'rain', 'storm']
      : ['clear', 'clear', 'rain', 'rain', 'storm'];
  return pick(rng, table);
}

export function weatherTick(state, dt) {
  const w = WEATHERS[state.weather];
  if (!w) return;
  // Temperature pressure: standing in the open drifts body temp.
  const nearFire = state.flags.campfireLit && nearLight(state);
  const drift = (w.temp / 100) * dt * (nearFire ? 0.25 : 1);
  state.player.temp = clamp(state.player.temp + drift, 0, 100);
  // Rain/storm slowly starve an untended campfire's light (visual + warmth radius shrink handled in render).
  if (w.fire < 0 && state.flags.campfireLit) {
    state.fireFuel = Math.max(0, (state.fireFuel ?? 100) + w.fire * dt);
  }
  // Lightning in storms.
  if (state.weather === 'storm') {
    state.stormT = (state.stormT || 0) + dt;
    if (state.stormT > 9 + Math.random() * 8) {
      state.stormT = 0;
      state.lightning = { t: 0, x: state.player.x + (Math.random() - 0.5) * 600, y: state.player.y + (Math.random() - 0.5) * 600 };
    }
  }
  if (state.lightning) {
    state.lightning.t += dt;
    if (state.lightning.t > 0.35) state.lightning = null;
  }
}

function nearLight(state) {
  for (const b of state.buildings) {
    if (b.id === 'campfire' || b.id === 'lantern') {
      const dx = b.gx * 48 + 24 - state.player.x, dy = b.gy * 48 + 24 - state.player.y;
      if (dx * dx + dy * dy < 220 * 220) return true;
    }
  }
  return false;
}

function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
