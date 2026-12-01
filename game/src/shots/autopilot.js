// EMBERFALL ISLE — autopilot: programmatic staging for screenshots.
// Drives the game into a scene, waits for settle frames, then freezes time + AI
// (particles keep animating) so the capture is stable and reproducible.
import { applyScene } from './shotDirector.js';

export function parseShotParams(search) {
  const q = new URLSearchParams(search);
  return {
    seed: q.get('seed') || '20261201',
    time: q.get('time') !== null ? parseFloat(q.get('time')) : null,
    scene: q.get('scene') || null,
    god: q.get('god') === '1',
    ui: q.get('ui') !== '0',
    pos: q.get('pos') ? q.get('pos').split(',').map(Number) : null,
    zoom: q.get('zoom') ? parseFloat(q.get('zoom')) : 1,
    freeze: q.get('freeze') === '1',
    screen: q.get('screen') || null,
  };
}

export function autopilot(state, params) {
  if (params.god) {
    state.god = true;
    for (const id of ['wood', 'stone', 'fiber', 'ironOre', 'crystal', 'cookedMeat', 'herbStew', 'emberElixir']) {
      state.inventory[id] = 40;
    }
    state.player.hp = 100; state.player.hunger = 100; state.player.temp = 100;
  }
  if (params.scene) applyScene(state, params.scene);
  // Scene sets defaults; URL params override them (staging protocol: ?time &zoom &pos win).
  if (params.time !== null && !Number.isNaN(params.time)) state.time = params.time;
  if (params.pos) {
    state.player.x = params.pos[0]; state.player.y = params.pos[1];
  }
  if (params.zoom) state.camera.zoom = params.zoom;
  if (params.screen) state.screen = params.screen;
  if (params.freeze) state.frozen = true;
  // Centre camera on the scene target (camp / boss arena) when the scene set one.
  const cx = state.camTarget ? state.camTarget.x : state.player.x;
  const cy = state.camTarget ? state.camTarget.y : state.player.y;
  state.camera.x = cx - 640 / state.camera.zoom;
  state.camera.y = cy - 360 / state.camera.zoom;
  state.screen = params.screen || 'game';
}

export function settleFrames() { return 45; } // frames to let particles + flicker settle
