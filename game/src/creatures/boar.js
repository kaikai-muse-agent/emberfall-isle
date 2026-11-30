// Emberfall Isle — Tusk Boar. A bristled grazer that charges when cornered.
// Its tusks and thick hide make it the first real fight of the inner ring.
export const BOAR = {
  id: 'boar',
  name: 'Tusk Boar',
  kind: 'grazer',
  hp: 55,
  speed: 120,
  damage: 12,
  aggroRange: 70,
  drop: { hide: 2, meat: 3, tusk: 1 },
  hostile: true,
  nocturnal: false,
  desc: 'A grey-bristled boar with curled white tusks. Leave it alone and it roots; corner it and it charges.',
  draw(ctx, x, y, t, state) {
    const charge = state === 'chase' || state === 'attack';
    const shake = charge ? Math.sin(t * 22) * 1.5 : Math.sin(t * 2.4) * 0.8;
    ctx.save();
    ctx.translate(x + shake * 0.4, y);
    if (state === 'dead') { ctx.globalAlpha = 0.45; ctx.rotate(1.4); }
    if (state === 'sleep') ctx.globalAlpha = 0.8;
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.beginPath(); ctx.ellipse(0, 15, 18, 5, 0, 0, Math.PI * 2); ctx.fill();
    // stubby legs
    ctx.fillStyle = '#4a3428'; ctx.strokeStyle = '#2e2018'; ctx.lineWidth = 1;
    for (const lx of [-10, -3, 4, 11]) {
      ctx.beginPath(); ctx.ellipse(lx, 11, 3.5, 4.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    // bristled body, darker ridge along the spine
    ctx.fillStyle = '#6b5a4a';
    ctx.beginPath(); ctx.ellipse(0, 0, 18, 12, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#3a2c22'; ctx.lineWidth = 1.4;
    for (let i = -3; i <= 3; i++) {
      ctx.beginPath(); ctx.moveTo(i * 5, -11); ctx.lineTo(i * 5 + 2, -6); ctx.stroke();
    }
    ctx.fillStyle = '#8a7663';
    ctx.beginPath(); ctx.ellipse(0, -3, 13, 7, 0, 0, Math.PI * 2); ctx.fill();
    // head low, snout forward
    ctx.fillStyle = '#6b5a4a';
    ctx.beginPath(); ctx.arc(16, 2, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#7d6a58';
    ctx.beginPath(); ctx.ellipse(23, 4, 5, 4, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#c47b8a';
    ctx.beginPath(); ctx.arc(26, 3, 2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2a1c14';
    ctx.beginPath(); ctx.arc(25, 1.5, 0.7, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(27, 4.5, 0.7, 0, Math.PI * 2); ctx.fill();
    // curled white tusks
    ctx.strokeStyle = '#f2ead8'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(20, 8); ctx.quadraticCurveTo(24, 12, 21, 14); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(24, 8); ctx.quadraticCurveTo(28, 12, 25, 14); ctx.stroke();
    // small angry eye
    if (state === 'sleep') {
      ctx.strokeStyle = '#1d1410'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(14, -3); ctx.lineTo(18, -3); ctx.stroke();
    } else {
      ctx.fillStyle = charge ? '#ff5a1f' : '#1d1410';
      ctx.beginPath(); ctx.arc(16, -3, 2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(16.7, -3.7, 0.6, 0, Math.PI * 2); ctx.fill();
    }
    // ear flap
    ctx.fillStyle = '#5d4a3a';
    ctx.beginPath(); ctx.ellipse(11, -7, 4.5, 2.6, -0.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // stub tail
    ctx.strokeStyle = '#4a3428'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-18, 0); ctx.quadraticCurveTo(-23, -3, -21, -7); ctx.stroke();
    if (charge) {
      ctx.fillStyle = '#ff5a1f'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('!', 0, -26);
    }
    ctx.restore();
  },
};

