// Emberfall Isle — Poisson disk sampling (Bridson 2007).
// Scatters points no closer than minDist apart, used for trees,
// rocks, bushes and other resource nodes so the island never
// clumps or leaves bald patches.

const TAU = Math.PI * 2;

// Pick a random point in the annulus [minDist, 2*minDist] around p.
function around(rng, p, minDist) {
  const a = rng() * TAU;
  const r = minDist * (1 + rng());
  return { x: p.x + Math.cos(a) * r, y: p.y + Math.sin(a) * r };
}

// Cell size: one point per cell at most when cell = minDist / sqrt(2).
export function poissonDisk(rng, W, H, minDist, tries) {
  const cell = minDist / Math.SQRT2;
  const cols = Math.ceil(W / cell);
  const rows = Math.ceil(H / cell);
  const grid = new Array(cols * rows).fill(-1);
  const points = [];
  const active = [];

  function cellOf(p) {
    return [Math.floor(p.x / cell), Math.floor(p.y / cell)];
  }
  function gridIndex(cx, cy) { return cy * cols + cx; }

  function farEnough(p) {
    const [cx, cy] = cellOf(p);
    for (let gy = cy - 2; gy <= cy + 2; gy++) {
      for (let gx = cx - 2; gx <= cx + 2; gx++) {
        if (gx < 0 || gy < 0 || gx >= cols || gy >= rows) continue;
        const idx = grid[gridIndex(gx, gy)];
        if (idx < 0) continue;
        const q = points[idx];
        const dx = q.x - p.x, dy = q.y - p.y;
        if (dx * dx + dy * dy < minDist * minDist) return false;
      }
    }
    return true;
  }

  function addPoint(p) {
    const idx = points.length;
    points.push(p);
    const [cx, cy] = cellOf(p);
    grid[gridIndex(cx, cy)] = idx;
    active.push(idx);
    return idx;
  }

  // Seed with one random point.
  const first = { x: rng() * W, y: rng() * H };
  addPoint(first);

  while (active.length > 0) {
    const pick = Math.floor(rng() * active.length);
    const base = points[active[pick]];
    let placed = false;
    for (let k = 0; k < tries; k++) {
      const cand = around(rng, base, minDist);
      if (cand.x < 0 || cand.y < 0 || cand.x >= W || cand.y >= H) continue;
      if (!farEnough(cand)) continue;
      addPoint(cand);
      placed = true;
      break;
    }
    if (!placed) active.splice(pick, 1);
  }
  return points;
}

// Convenience: integer tile points for a 96x96 world.
export function poissonTiles(rng, W, H, minDist, tries) {
  return poissonDisk(rng, W, H, minDist, tries).map((p) => ({
    x: Math.floor(p.x), y: Math.floor(p.y),
  }));
}

// Average nearest-neighbour gap, for tuning minDist after a run.
export function meanGap(points) {
  if (points.length < 2) return 0;
  let sum = 0;
  for (let i = 0; i < points.length; i++) {
    let best = Infinity;
    for (let j = 0; j < points.length; j++) {
      if (i === j) continue;
      const dx = points[i].x - points[j].x;
      const dy = points[i].y - points[j].y;
      const d = dx * dx + dy * dy;
      if (d < best) best = d;
    }
    sum += Math.sqrt(best);
  }
  return sum / points.length;
}

