// EMBERFALL ISLE — day/night clock + seasons. One day = 360s: day 55%, dusk 15%, night 30%.
// timeOfDay: 0 dawn, 0.25 noon, 0.55 dusk start, 0.70 night start, 1.0 dawn again.
export function phaseOf(t) {
  if (t < 0.05) return 'dawn';
  if (t < 0.55) return 'day';
  if (t < 0.70) return 'dusk';
  return 'night';
}

export function isNight(t) { return t >= 0.70 || t < 0.05; }

export function isDusk(t) { return t >= 0.55 && t < 0.70; }

// Sky tint keyframes: [time, sky, groundMul, light]
// Returns {sky, ambient, sun} where ambient darkens the world at night.
export function skyAt(t) {
  const keys = [
    [0.00, '#e8a06a', 0.75],
    [0.08, '#f2c98a', 0.95],
    [0.25, '#bfd9e8', 1.00],
    [0.50, '#e8c890', 0.95],
    [0.58, '#ff9a4d', 0.85],
    [0.66, '#e86a3c', 0.70],
    [0.72, '#2a2a55', 0.45],
    [0.85, '#101a33', 0.35],
    [0.97, '#1a2440', 0.45],
    [1.00, '#e8a06a', 0.75],
  ];
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i], b = keys[i + 1];
    if (t >= a[0] && t <= b[0]) {
      const f = (t - a[0]) / Math.max(0.0001, b[0] - a[0]);
      return { sky: mixHex(a[1], b[1], f), ambient: a[2] + (b[2] - a[2]) * f };
    }
  }
  return { sky: '#101a33', ambient: 0.4 };
}

export function mixHex(a, b, f) {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
  const r = Math.round(((pa >> 16) & 255) + (((pb >> 16) & 255) - ((pa >> 16) & 255)) * f);
  const g = Math.round(((pa >> 8) & 255) + (((pb >> 8) & 255) - ((pa >> 8) & 255)) * f);
  const bl = Math.round((pa & 255) + ((pb & 255) - (pa & 255)) * f);
  return '#' + ((r << 16) | (g << 8) | bl).toString(16).padStart(6, '0');
}

export function seasonName(s) { return ['Spring', 'Summer', 'Autumn', 'Winter'][s] || 'Spring'; }

export function seasonOf(day) { return Math.floor(((day - 1) % 20) / 5); }

export function seasonDayOf(day) { return ((day - 1) % 5) + 1; }

// Clock text for HUD: "Day 3 — Dusk"
export function clockText(state) {
  const p = phaseOf(state.time);
  const label = p === 'dawn' ? 'Dawn' : p === 'day' ? 'Day' : p === 'dusk' ? 'Dusk' : 'Night';
  return 'Day ' + state.day + ' — ' + label + ' · ' + seasonName(state.season);
}

export function advanceClock(state, dt) {
  state.time += dt / 360;
  if (state.time >= 1) {
    state.time -= 1;
    state.day += 1;
    state.season = seasonOf(state.day);
    state.seasonDay = seasonDayOf(state.day);
    state.stats.nightsSurvived = state.day - 1;
  }
}
