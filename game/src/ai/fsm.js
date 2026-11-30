// Emberfall Isle — creature state machine. Dual-threshold hysteresis so
// creatures do not flicker between chase and patrol at the edge of range.
export const STATES = ['patrol', 'alert', 'chase', 'attack', 'flee', 'return'];

// Hysteresis bands: enter chase inside 160px, give up only past 220px.
// A state must be held at least 0.8s before any exit is allowed.
const CHASE_ENTER = 160;
const CHASE_ABANDON = 220;
const ATTACK_RANGE = 30;
const ATTACK_EXIT = 44;
const MIN_DWELL = 0.8;
const FLEE_HP = 0.25;

function distTo(c, player) {
  const dx = player.x - c.x;
  const dy = player.y - c.y;
  return Math.hypot(dx, dy);
}

function setState(c, next) {
  if (c.state === next) return;
  c.state = next;
  c._dwell = 0;
  if (next === 'alert') c.icon = '?';
  else if (next === 'chase' || next === 'attack') c.icon = '!';
  else if (next === 'sleep') c.icon = 'Zzz';
  else c.icon = null;
}

export function nextState(c, player, dt) {
  if (!c || !player) return;
  if (c.state === 'dead') { c.icon = null; return; }
  if (c.hp !== undefined && c.maxHp !== undefined && c.hp <= 0) {
    setState(c, 'dead'); return;
  }
  c._dwell = (c._dwell || 0) + dt;
  const d = distTo(c, player);
  c.distToPlayer = d;
  const canDwell = c._dwell >= MIN_DWELL;
  // Sleeping creatures only wake to a close, loud approach.
  if (c.state === 'sleep') {
    const wakeRange = (c.aggroRange || 120) * 0.6;
    if (d < wakeRange && canDwell) setState(c, 'alert');
    return;
  }
  // Low health overrides everything: run, unless already fleeing or dead.
  const hpFrac = c.maxHp ? c.hp / c.maxHp : 1;
  if (hpFrac > 0 && hpFrac < FLEE_HP && c.state !== 'flee' && c.kind !== 'boss') {
    setState(c, 'flee');
    return;
  }
  if (c.state === 'flee') {
    // Flee until safely far, then head home.
    if (d > CHASE_ABANDON && canDwell) setState(c, 'return');
    return;
  }
  if (!canDwell) return;
  const aggro = c.aggroRange || 120;
  const hostile = c.hostile !== false;
  switch (c.state) {
    case 'patrol':
      if (hostile && d < aggro) setState(c, 'alert');
      else if (!hostile && d < 60) setState(c, 'flee');
      break;
    case 'alert':
      if (hostile && d < CHASE_ENTER) setState(c, 'chase');
      else if (d > aggro * 1.25) setState(c, 'patrol');
      else if (!hostile && d < 70) setState(c, 'flee');
      break;
    case 'chase':
      if (d < ATTACK_RANGE) setState(c, 'attack');
      else if (d > CHASE_ABANDON) setState(c, 'return');
      break;
    case 'attack':
      if (d > ATTACK_EXIT) setState(c, 'chase');
      else if (d > CHASE_ABANDON) setState(c, 'return');
      break;
    case 'return': {
      const hx = c.homeX !== undefined ? c.homeX : c.spawnX || 0;
      const hy = c.homeY !== undefined ? c.homeY : c.spawnY || 0;
      if (Math.hypot(c.x - hx, c.y - hy) < 12) setState(c, 'patrol');
      else if (hostile && d < aggro * 0.7) setState(c, 'alert');
      break;
    }
    default:
      setState(c, 'patrol');
      break;
  }
}
