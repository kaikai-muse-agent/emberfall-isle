// Survival Log — the running diary of Ash's days on Emberfall
// Isle. Every entry carries the day and the time of day it
// happened, so the log reads like a journal, not a debug dump.
// Entries are capped so the list never grows without bound.
export const LOG_KINDS = {
  gather: 'gather',
  craft: 'craft',
  night: 'night',
  event: 'event',
  hunt: 'hunt',
  build: 'build',
  cook: 'cook',
  explore: 'explore',
  system: 'system',
};

export const LOG_KIND_LABELS = {
  gather: 'Gather',
  craft: 'Craft',
  night: 'Night',
  event: 'Event',
  hunt: 'Hunt',
  build: 'Build',
  cook: 'Cook',
  explore: 'Explore',
  system: 'System',
};

export const LOG_KIND_COLORS = {
  gather: '#7bc96f',
  craft: '#f5a623',
  night: '#5a6ea8',
  event: '#e86a3c',
  hunt: '#e5484d',
  build: '#b8c0cc',
  cook: '#ff9a2e',
  explore: '#5ac8fa',
  system: '#d8c9a3',
};

export const MAX_LOG_ENTRIES = 120;

export function formatLogTime(state) {
  const day = (state && state.day) || 1;
  const tod = (state && state.timeOfDay) || 0;
  const hours = Math.floor(tod * 24);
  const mins = Math.floor((tod * 24 - hours) * 60);
  const hh = String(hours).padStart(2, '0');
  const mm = String(mins).padStart(2, '0');
  return 'Day ' + day + ' ' + hh + ':' + mm;
}

export function addLog(state, text, kind) {
  if (!state || typeof state !== 'object') return null;
  const k = LOG_KINDS[kind] ? kind : 'system';
  const entry = {
    id: (state.logSeq || 0) + 1,
    day: state.day || 1,
    time: formatLogTime(state),
    text: String(text == null ? '' : text),
    kind: k,
    label: LOG_KIND_LABELS[k],
    color: LOG_KIND_COLORS[k],
  };
  state.logSeq = entry.id;
  if (!Array.isArray(state.log)) state.log = [];
  state.log.push(entry);
  if (state.log.length > MAX_LOG_ENTRIES) {
    state.log = state.log.slice(state.log.length - MAX_LOG_ENTRIES);
  }
  return entry;
}

export function logGather(state, text) {
  return addLog(state, text, 'gather');
}

export function logCraft(state, text) {
  return addLog(state, text, 'craft');
}

export function logNight(state, text) {
  return addLog(state, text, 'night');
}

export function logEvent(state, text) {
  return addLog(state, text, 'event');
}

export function logHunt(state, text) {
  return addLog(state, text, 'hunt');
}

export function logBuild(state, text) {
  return addLog(state, text, 'build');
}

export function recentLog(state, n) {
  if (!state || !Array.isArray(state.log)) return [];
  const count = n || 10;
  return state.log.slice(-count);
}

export function logByKind(state, kind) {
  if (!state || !Array.isArray(state.log)) return [];
  return state.log.filter((e) => e.kind === kind);
}

export function clearLog(state) {
  if (!state || typeof state !== 'object') return;
  state.log = [];
  state.logSeq = 0;
}
