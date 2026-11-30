// Emberfall Isle — Ash Slime. An ambient blob that oozes through the marsh.
// It splits the difference between pest and pantry — slow, squishy, edible.
export const SLIME = {
  id: 'slime',
  name: 'Ash Slime',
  kind: 'ambient',
  hp: 18,
  speed: 45,
  damage: 6,
  aggroRange: 50,
  drop: { gel: 2, ash: 1 },
  hostile: false,
  nocturnal: false,
  desc: 'A wobbling grey-green blob left over from the old fires. It oozes, it jiggles, and its gel seals wounds.',
  draw(ctx, x, y, t, state) {
    const wob = Math.sin(t * 3.2) * 0.12;
    const squish = state === 'flee' ? 0.85 : 1 + Math.sin(t * 3.2) * 0.06;
    ctx.save();
    ctx.translate(x, y);
    if (state === 'dead') { ctx.globalAlpha = 0.4; ctx.scale(1.3, 0.35); }
    ctx.fillStyle = 'rgba(0,0,0,0.2)';
    ctx.beginPath(); ctx.ellipse(0, 12, 15, 4.5, 0, 0, Math.PI * 2); ctx.fill();
    // translucent body, squashed and wobbling
    ctx.save(); ctx.scale(1 + wob, squish);
    ctx.fillStyle = 'rgba(125,160,90,0.85)'; ctx.strokeStyle = '#5d7a4a'; ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-13, 10);
    ctx.quadraticCurveTo(-15, -4, -7, -9);
    ctx.quadraticCurveTo(0, -14, 7, -9);
    ctx.quadraticCurveTo(15, -4, 13, 10);
    ctx.quadraticCurveTo(0, 13, -13, 10);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // inner highlight and darker core
    ctx.fillStyle = 'rgba(200,230,160,0.7)';
    ctx.beginPath(); ctx.ellipse(-5, -4, 5, 3.5, -0.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(93,122,74,0.55)';
    ctx.beginPath(); ctx.ellipse(2, 5, 7, 4, 0, 0, Math.PI * 2); ctx.fill();
    // drifting ash motes trapped inside
    ctx.fillStyle = 'rgba(40,40,40,0.6)';
    for (let i = 0; i < 3; i++) {
      const mx = -6 + i * 6 + Math.sin(t * 1.5 + i * 2) * 2;
      ctx.beginPath(); ctx.arc(mx, 0 + (i % 2) * 4, 1.3, 0, Math.PI * 2); ctx.fill();
    }
    // eyes and worried mouth
    if (state === 'sleep') {
      ctx.strokeStyle = '#2e3a22'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(-6, -2); ctx.lineTo(-2, -2); ctx.moveTo(3, -2); ctx.lineTo(7, -2); ctx.stroke();
    } else {
      ctx.fillStyle = '#1d2a16';
      ctx.beginPath(); ctx.arc(-4, -2, 2.2, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(5, -2, 2.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(-3.3, -2.7, 0.7, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(5.7, -2.7, 0.7, 0, Math.PI * 2); ctx.fill();
    }
    ctx.strokeStyle = '#2e3a22'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(0.5, 4, 3, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    ctx.restore();
    // ooze trail behind
    ctx.fillStyle = 'rgba(125,160,90,0.4)';
    ctx.beginPath(); ctx.ellipse(-14, 11, 5, 2, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(-19, 11, 3, 1.5, 0, 0, Math.PI * 2); ctx.fill();
    if (state === 'flee') {
      ctx.fillStyle = '#fff'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('!', 0, -24);
    }
    ctx.restore();
  },
};

