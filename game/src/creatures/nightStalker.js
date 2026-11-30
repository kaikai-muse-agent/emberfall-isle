// Emberfall Isle — Night Stalker. The island's number-one threat.
// A tall, silent hunter that only walks after dark and never walks alone.
export const NIGHT_STALKER = {
  id: 'nightStalker',
  name: 'Night Stalker',
  kind: 'nocturnal',
  hp: 110,
  speed: 185,
  damage: 24,
  aggroRange: 240,
  drop: { shadowHide: 3, stalkerClaw: 2, ember: 2 },
  hostile: true,
  nocturnal: true,
  desc: 'Ash wakes to its whisper on the wind. Tall, grey, patient — the Night Stalker hunts the dark, and the dark hunts with it.',
  draw(ctx, x, y, t, state) {
    const stalk = state === 'chase' ? Math.sin(t * 9) * 2 : Math.sin(t * 1.8) * 1;
    const breathe = Math.sin(t * 2.2) * 1.5;
    ctx.save();
    ctx.translate(x, y + stalk * 0.3);
    if (state === 'dead') { ctx.globalAlpha = 0.4; ctx.rotate(1.35); }
    if (state === 'sleep') ctx.globalAlpha = 0.75;
    // cold shadow pooling at its feet
    ctx.fillStyle = 'rgba(0,0,0,0.4)';
    ctx.beginPath(); ctx.ellipse(0, 18, 16, 5, 0, 0, Math.PI * 2); ctx.fill();
    // long cloak-like body, torn at the hem
    ctx.fillStyle = '#2e3448'; ctx.strokeStyle = '#101a33'; ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-9, -14);
    ctx.quadraticCurveTo(-13, 2, -11, 15);
    ctx.lineTo(-5, 11); ctx.lineTo(-1, 16); ctx.lineTo(4, 11); ctx.lineTo(8, 15); ctx.lineTo(11, 12);
    ctx.quadraticCurveTo(13, 0, 9, -14);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // ember seam down the cloak
    ctx.strokeStyle = 'rgba(255,122,26,0.75)'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(0, -12); ctx.lineTo(0, 12); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,122,26,0.35)';
    ctx.beginPath(); ctx.moveTo(-6, -8); ctx.lineTo(-7, 8); ctx.moveTo(6, -8); ctx.lineTo(7, 8); ctx.stroke();
    // long arms with clawed hands
    ctx.strokeStyle = '#2e3448'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    const reach = state === 'attack' ? 6 : 0;
    ctx.beginPath(); ctx.moveTo(-8, -8); ctx.lineTo(-15, 2 + reach); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(8, -8); ctx.lineTo(15, 2 + reach); ctx.stroke();
    ctx.strokeStyle = '#d8d8e0'; ctx.lineWidth = 1.3;
    for (const hx of [-15, 15]) {
      for (let f = -1; f <= 1; f++) {
        ctx.beginPath(); ctx.moveTo(hx, 2 + reach); ctx.lineTo(hx + f * 2.5, 7 + reach); ctx.stroke();
      }
    }
    // hood, deep and faceless
    ctx.fillStyle = '#232839';
    ctx.beginPath(); ctx.arc(0, -18, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#0a0f1e';
    ctx.beginPath(); ctx.ellipse(0, -17, 6.5, 5.5, 0, 0, Math.PI * 2); ctx.fill();
    // two burning eyes in the dark
    const glare = state === 'chase' || state === 'attack' ? 1 : 0.75 + Math.sin(t * 3) * 0.25;
    ctx.fillStyle = `rgba(255,90,31,${glare})`;
    ctx.beginPath(); ctx.arc(-3, -18, 1.8, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(3.5, -18, 1.8, 0, Math.PI * 2); ctx.fill();
    // antler-like crown spikes
    ctx.strokeStyle = '#101a33'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-6, -26); ctx.lineTo(-11, -33); ctx.moveTo(-6, -26); ctx.lineTo(-3, -33); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(6, -26); ctx.lineTo(11, -33); ctx.moveTo(6, -26); ctx.lineTo(3, -33); ctx.stroke();
    // whisper wisps curling off the shoulders
    ctx.strokeStyle = 'rgba(184,192,204,0.5)'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(-10, -10); ctx.quadraticCurveTo(-16, -14 + breathe, -13, -20); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(10, -10); ctx.quadraticCurveTo(16, -14 - breathe, 13, -20); ctx.stroke();
    if (state === 'alert' || state === 'chase') {
      ctx.fillStyle = '#ff5a1f'; ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(state === 'alert' ? '?' : '!', 0, -40);
    }
    ctx.restore();
  },
};

