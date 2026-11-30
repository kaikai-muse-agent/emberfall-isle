// Emberfall Isle — Bone. Old remains picked clean by the island.
// Shape: bonePile. Tier 2, the tannery's raw stock and the forge's flux.

function bonePiece(ctx, x, y, len, ang) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(ang);
  ctx.fillStyle = '#e8e0c8';
  ctx.strokeStyle = '#8a7a55';
  ctx.lineWidth = 1;
  ctx.fillRect(-len / 2, -2, len, 4);
  ctx.strokeRect(-len / 2, -2, len, 4);
  // knuckle ends
  for (const ex of [-len / 2, len / 2]) {
    ctx.beginPath();
    ctx.arc(ex, -2, 2.4, 0, Math.PI * 2);
    ctx.arc(ex, 2, 2.4, 0, Math.PI * 2);
    ctx.fillStyle = '#f2ecd8';
    ctx.fill();
    ctx.strokeStyle = '#8a7a55';
    ctx.stroke();
  }
  ctx.restore();
}

export const BONE = {
  id: 'bone',
  name: 'Old Bones',
  plural: 'Bones',
  color: '#e8e0c8',
  shape: 'bonePile',
  tier: 2,
  biomes: ['scorched', 'marsh', 'forest'],
  yield: { min: 1, max: 3 },
  respawnDays: 4,
  xp: 8,
  desc: 'Sun-bleached ribs and a cracked skull. The island keeps what it kills.',
  draw(ctx, x, y, t) {
    const rattle = Math.sin(t * 1.1) * 0.6;
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.beginPath();
    ctx.ellipse(x, y + 13, 14, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    // skull: rounded dome with eye sockets
    ctx.beginPath();
    ctx.arc(x - 2, y + 2, 8, 0, Math.PI * 2);
    ctx.fillStyle = '#e8e0c8';
    ctx.fill();
    ctx.strokeStyle = '#8a7a55';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#2b2418';
    ctx.beginPath();
    ctx.arc(x - 5, y + 1, 2, 0, Math.PI * 2);
    ctx.arc(x + 1, y + 1, 2, 0, Math.PI * 2);
    ctx.fill();
    // jaw line
    ctx.strokeStyle = '#8a7a55';
    ctx.beginPath();
    ctx.moveTo(x - 8, y + 6);
    ctx.lineTo(x + 4, y + 6);
    ctx.stroke();
    // scattered long bones
    bonePiece(ctx, x + 10, y + 10, 14, 0.5 + rattle * 0.05);
    bonePiece(ctx, x - 11, y + 9, 12, -0.7);
    bonePiece(ctx, x + 6, y - 9, 11, 1.2);
    // a rib arc
    ctx.strokeStyle = '#e8e0c8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x - 9, y - 6, 6, 0.4, 2.4);
    ctx.stroke();
    ctx.strokeStyle = '#8a7a55';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(x - 9, y - 6, 6, 0.4, 2.4);
    ctx.stroke();
  },
};

export function gatherBone(rng) {
  return BONE.yield.min + Math.floor(rng() * (BONE.yield.max - BONE.yield.min + 1));
}

// Bones grind into bonemeal: 2 bones = 1 bonemeal for the farm plots.
export function bonemealYield(n) {
  return Math.floor(n / 2);
}
