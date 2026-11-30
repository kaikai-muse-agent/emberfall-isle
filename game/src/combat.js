// Emberfall Isle — combat resolution and floating damage numbers.
// resolveHit is pure arithmetic: damage, knockback, crit. The caller applies
// the numbers (subtract hp, move the target, play the sound). Floating text
// is the feedback layer: numbers rise, fade, and vanish on their own.
// Crits roll 10% for 1.5x damage; heavy weapons add a flat bonus instead.
const CRIT_CHANCE = 0.1;
const CRIT_MULT = 1.5;
const KNOCKBACK_BASE = 90;
const KNOCKBACK_CAP = 320;

export function resolveHit(attacker, target, dt) {
  const base = attacker.damage !== undefined ? attacker.damage : 10;
  const weapon = attacker.weaponBonus || 0;
  const armor = target.armor || 0;
  const raw = Math.max(1, base + weapon - armor);
  // Crit roll: the caller may pass a seeded _critRoll; otherwise derive a
  // deterministic roll from the attacker/target positions.
  const roll = attacker._critRoll !== undefined ? attacker._critRoll
    : (((attacker.x * 73856093) ^ (attacker.y * 19349663) ^ ((target.x || 0) * 83492791) ^ ((target.y || 0) * 2971215073)) >>> 0) / 4294967296;
  const crit = roll < CRIT_CHANCE;
  const dmg = Math.round(raw * (crit ? CRIT_MULT : 1));
  // Knockback scales with damage and shrinks for heavy targets.
  const weight = target.weight || 1;
  const knockback = Math.min(KNOCKBACK_CAP, (KNOCKBACK_BASE + dmg * 4) / weight);
  // Direction away from the attacker, in the attacker's facing if known.
  let kx = 0;
  let ky = 0;
  const dx = target.x - attacker.x;
  const dy = target.y - attacker.y;
  const d = Math.hypot(dx, dy);
  if (d > 0.5) {
    kx = (dx / d) * knockback;
    ky = (dy / d) * knockback;
  } else if (attacker.faceX !== undefined) {
    kx = attacker.faceX * knockback;
    ky = attacker.faceY * knockback;
  }
  // Attackers recover a little stamina on a landed hit; the clock (dt)
  // scales the knockback impulse so fast frames do not double-apply it.
  const frame = dt !== undefined ? dt : 1 / 60;
  const impulse = knockback * Math.min(frame * 60, 1.5);
  return {
    dmg,
    crit,
    knockback,
    kx: kx * Math.min(frame * 60, 1.5),
    ky: ky * Math.min(frame * 60, 1.5),
    impulse,
    killed: target.hp !== undefined ? target.hp - dmg <= 0 : false,
  };
}

// Floating damage numbers: spawn on a hit, rise and fade, then recycle.
// One shared instance; the renderer draws it after the world each frame.
export const damageNumbers = {
  list: [],
  max: 48,
  spawn(x, y, value, kind) {
    const colors = { hit: '#fff', crit: '#ffd23c', heal: '#7bc96f', miss: '#b8c0cc', fire: '#ff7a1a' };
    const entry = {
      x: x + ((this.list.length % 5) - 2) * 3,
      y: y - 14,
      text: kind === 'crit' ? `${value}!` : `${value}`,
      color: colors[kind] || colors.hit,
      size: kind === 'crit' ? 17 : 13,
      life: 0.9,
      maxLife: 0.9,
      vy: -42,
    };
    if (this.list.length >= this.max) this.list.shift();
    this.list.push(entry);
    return entry;
  },
  hit(x, y, result) {
    return this.spawn(x, y, result.dmg, result.crit ? 'crit' : 'hit');
  },
  heal(x, y, value) {
    return this.spawn(x, y, `+${value}`, 'heal');
  },
  miss(x, y) {
    return this.spawn(x, y, 'miss', 'miss');
  },
  update(dt) {
    for (let i = this.list.length - 1; i >= 0; i--) {
      const n = this.list[i];
      n.life -= dt;
      n.y += n.vy * dt;
      n.vy *= 0.92;
      if (n.life <= 0) this.list.splice(i, 1);
    }
  },
  draw(ctx) {
    if (!ctx || this.list.length === 0) return;
    ctx.save();
    ctx.textAlign = 'center';
    for (const n of this.list) {
      const alpha = Math.max(0, Math.min(1, n.life / n.maxLife));
      ctx.globalAlpha = alpha;
      ctx.font = `bold ${n.size}px sans-serif`;
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(16,22,38,0.9)';
      ctx.strokeText(n.text, n.x, n.y);
      ctx.fillStyle = n.color;
      ctx.fillText(n.text, n.x, n.y);
    }
    ctx.restore();
  },
  clear() {
    this.list.length = 0;
  },
};
