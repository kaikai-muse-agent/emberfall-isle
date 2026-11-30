// EMBERFALL ISLE — keyboard + mouse input. Tracks keys, mouse pos, clicks, wheel.
export function createInput(canvas) {
  const input = {
    keys: {},
    mouseX: 0, mouseY: 0,
    mouseDown: false, clicked: false, clickX: 0, clickY: 0,
    wheel: 0,
    pressed: {}, // edge-triggered keys, consumed by main each frame
  };
  window.addEventListener('keydown', (e) => {
    if (e.repeat) return;
    input.keys[e.code] = true;
    input.pressed[e.code] = true;
    if (['Space', 'Tab', 'ArrowUp', 'ArrowDown'].includes(e.code)) e.preventDefault();
  });
  window.addEventListener('keyup', (e) => { input.keys[e.code] = false; });
  canvas.addEventListener('mousemove', (e) => {
    const r = canvas.getBoundingClientRect();
    input.mouseX = e.clientX - r.left;
    input.mouseY = e.clientY - r.top;
  });
  canvas.addEventListener('mousedown', (e) => {
    input.mouseDown = true;
    input.clicked = true;
    const r = canvas.getBoundingClientRect();
    input.clickX = e.clientX - r.left;
    input.clickY = e.clientY - r.top;
  });
  window.addEventListener('mouseup', () => { input.mouseDown = false; });
  canvas.addEventListener('wheel', (e) => { input.wheel += e.deltaY; e.preventDefault(); }, { passive: false });
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  return input;
}

export function axis(input) {
  let x = 0, y = 0;
  if (input.keys['KeyA'] || input.keys['ArrowLeft']) x -= 1;
  if (input.keys['KeyD'] || input.keys['ArrowRight']) x += 1;
  if (input.keys['KeyW'] || input.keys['ArrowUp']) y -= 1;
  if (input.keys['KeyS'] || input.keys['ArrowDown']) y += 1;
  if (x !== 0 && y !== 0) { x *= 0.7071; y *= 0.7071; }
  return { x, y };
}

export function consumePress(input, code) {
  if (input.pressed[code]) { input.pressed[code] = false; return true; }
  return false;
}

export function endFrame(input) {
  input.pressed = {};
  input.clicked = false;
  input.wheel = 0;
}
