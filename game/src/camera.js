// EMBERFALL ISLE — camera: lerp follow with dead zone, never rigid.
import { TILE, WORLD_W, WORLD_H } from './state.js';

export function createCamera() {
  return { x: 0, y: 0, zoom: 1, tx: 0, ty: 0 };
}

export function updateCamera(cam, px, py, vw, vh, dt) {
  const targetX = px - vw / 2 / cam.zoom;
  const targetY = py - vh / 2 / cam.zoom;
  // Dead zone: only chase when the player leaves a 90px box around centre.
  const cx = cam.x + vw / 2 / cam.zoom, cy = cam.y + vh / 2 / cam.zoom;
  const dx = px - cx, dy = py - cy;
  if (Math.abs(dx) > 90 || Math.abs(dy) > 90) {
    const k = 1 - Math.pow(0.0015, dt); // smooth exponential approach
    cam.x += (targetX - cam.x) * k;
    cam.y += (targetY - cam.y) * k;
  }
  const maxX = WORLD_W * TILE - vw / cam.zoom, maxY = WORLD_H * TILE - vh / cam.zoom;
  cam.x = Math.max(0, Math.min(Math.max(0, maxX), cam.x));
  cam.y = Math.max(0, Math.min(Math.max(0, maxY), cam.y));
}

export function worldToScreen(cam, wx, wy, vw, vh) {
  return { x: (wx - cam.x) * cam.zoom, y: (wy - cam.y) * cam.zoom };
}

export function screenToWorld(cam, sx, sy) {
  return { x: sx / cam.zoom + cam.x, y: sy / cam.zoom + cam.y };
}
