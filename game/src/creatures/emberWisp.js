// Emberfall Isle — Ember Wisp. A drifting nocturnal flame-spirit.
// It is not quite alive; it hums, it glows, and it burns the careless.
export const EMBER_WISP = {
  id: 'emberWisp',
  name: 'Ember Wisp',
  kind: 'nocturnal',
  hp: 20,
  speed: 95,
  damage: 9,
  aggroRange: 100,
  drop: { ember: 2, ash: 1 },
  hostile: true,
  nocturnal: true,
  desc: 'A floating coal of old fire given a will. It drifts over the scorched ground and flares when approached.',
  draw(ctx, x, y, t, state) {
    const float = Math.sin(t * 2.2) * 4;
    const flare = state === 'attack' || state === 'chase' ? 1.25 : 1;
    const flick = 0.85 + Math.sin(t * 9) * 0.15;
    ctx.save();
    ctx.translate(x, y + float);
    if (state === 'dead') { ctx.globalAlpha = 0.3; }
    // outer glow halo
    const glow = ctx.createRadialGradient(0, 0, 2, 0, 0, 26 * flare);
    glow.addColorStop(0, `rgba(255,154,46,${0.5 * flick})`);
    glow.addColorStop(0.6, 'rgba(255,90,31,0.18)');
    glow.addColorStop(1, 'rgba(255,90,31,0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(0, 0, 26 * flare, 0, Math.PI * 2); ctx.fill();
    // flame body: teardrop that licks upward
    ctx.save(); ctx.scale(flare, flare);
    ctx.fillStyle = '#ff9a2e'; ctx.strokeStyle = '#c43c10'; ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, -16);
    ctx.quadraticCurveTo(9, -6, 9, 2);
    ctx.quadraticCurveTo(9, 11, 0, 11);
    ctx.quadraticCurveTo(-9, 11, -9, 2);
    ctx.quadraticCurveTo(-9, -6, 0, -16);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // hot core
    ctx.fillStyle = '#ffd23c';
    ctx.beginPath();
    ctx.moveTo(0, -8);
    ctx.quadraticCurveTo(5, -1, 5, 4);
    ctx.quadraticCurveTo(5, 9, 0, 9);
    ctx.quadraticCurveTo(-5, 9, -5, 4);
    ctx.quadraticCurveTo(-5, -1, 0, -8);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fff3c4';
    ctx.beginPath(); ctx.ellipse(0, 4, 2.6, 3.4, 0, 0, Math.PI * 2); ctx.fill();
    // eyes inside the flame
    if (state === 'sleep') {
      ctx.strokeStyle = '#3a1a08'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(-5, -1); ctx.lineTo(-1, -1); ctx.moveTo(2, -1); ctx.lineTo(6, -1); ctx.stroke();
    } else {
      ctx.fillStyle = '#2a1204';
      ctx.beginPath(); ctx.arc(-3.5, -1, 1.8, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(4, -1, 1.8, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
    // rising ember sparks
    ctx.fillStyle = '#ff7a1a';
    for (let i = 0; i < 4; i++) {
      const sy = 8 - ((t * 14 + i * 9) % 26);
      const sx = Math.sin(t * 3 + i * 1.7) * (4 + i * 2);
      ctx.globalAlpha = 0.9 - (8 - sy) / 30;
      ctx.beginPath(); ctx.arc(sx, sy, 1.4, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    // scorched wisp-tail trailing below
    ctx.strokeStyle = 'rgba(255,122,26,0.5)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-3, 11); ctx.quadraticCurveTo(-5, 16, -2, 20); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(3, 11); ctx.quadraticCurveTo(5, 16, 2, 19); ctx.stroke();
    if (state === 'alert') {
      ctx.fillStyle = '#ff5a1f'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('?', 0, -32);
    }
    ctx.restore();
  },
};

