// Emberfall Isle — Grey Wolf. The middle ring's pack hunter.
// One wolf is a warning; its howl is the real threat — the pack answers.
export const WOLF = {
  id: 'wolf',
  name: 'Grey Wolf',
  kind: 'predator',
  hp: 45,
  speed: 175,
  damage: 14,
  aggroRange: 170,
  drop: { hide: 2, meat: 2, fang: 1 },
  hostile: true,
  nocturnal: false,
  desc: 'A lean grey wolf, ears forward, tail low. It circles first, then the pack closes in together.',
  draw(ctx, x, y, t, state) {
    const lope = state === 'chase' ? Math.abs(Math.sin(t * 11)) * 4 : Math.sin(t * 3) * 1.2;
    const snarl = state === 'attack' || state === 'chase';
    ctx.save();
    ctx.translate(x, y - lope * 0.5);
    if (state === 'dead') { ctx.globalAlpha = 0.45; ctx.rotate(1.4); }
    if (state === 'sleep') ctx.globalAlpha = 0.8;
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.beginPath(); ctx.ellipse(0, 14 + lope * 0.5, 18, 5, 0, 0, Math.PI * 2); ctx.fill();
    // legs in a loping gait
    ctx.strokeStyle = '#4a4a52'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    const s = state === 'chase' ? Math.sin(t * 11) * 6 : Math.sin(t * 3) * 2;
    ctx.beginPath();
    ctx.moveTo(-9, 5); ctx.lineTo(-11 + s, 14);
    ctx.moveTo(9, 5); ctx.lineTo(11 - s, 14);
    ctx.moveTo(-4, 7); ctx.lineTo(-5 - s, 14);
    ctx.moveTo(5, 7); ctx.lineTo(6 + s, 14);
    ctx.stroke();
    // bushy tail, carried low and straight back
    ctx.strokeStyle = '#6b6b72'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-16, -2); ctx.quadraticCurveTo(-24, 0, -26, 5 + Math.sin(t * 2) * 2); ctx.stroke();
    ctx.strokeStyle = '#8d8d94'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-16, -2); ctx.quadraticCurveTo(-24, 0, -26, 5); ctx.stroke();
    // lean body, darker saddle
    ctx.fillStyle = '#7d7d86'; ctx.strokeStyle = '#3f3f46'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.ellipse(0, -1, 17, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#5d5d66';
    ctx.beginPath(); ctx.ellipse(-2, -5, 12, 5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#b8b8bf';
    ctx.beginPath(); ctx.ellipse(3, 4, 10, 4.5, 0, 0, Math.PI * 2); ctx.fill();
    // head with pointed ears
    ctx.fillStyle = '#7d7d86';
    ctx.beginPath(); ctx.arc(14, -6, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(9, -12); ctx.lineTo(8, -20); ctx.lineTo(13, -13); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(16, -13); ctx.lineTo(18, -21); ctx.lineTo(21, -12); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#c47b8a';
    ctx.beginPath(); ctx.moveTo(11, -12); ctx.lineTo(10.5, -17); ctx.lineTo(12.5, -13); ctx.closePath(); ctx.fill();
    // snout, open when snarling
    ctx.fillStyle = '#8d8d94';
    ctx.beginPath(); ctx.ellipse(21, -3, 5, 3.4, 0.1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1d1410'; ctx.beginPath(); ctx.arc(25, -4, 1.8, 0, Math.PI * 2); ctx.fill();
    if (snarl) {
      ctx.fillStyle = '#7a1a1a';
      ctx.beginPath(); ctx.ellipse(20, 1, 4, 2.4, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.moveTo(17, -0.5); ctx.lineTo(19, 2.5); ctx.lineTo(21, -0.5); ctx.closePath(); ctx.fill();
    }
    // amber eyes, narrowed when hunting
    ctx.fillStyle = snarl ? '#ff9a2e' : '#e8a83c';
    ctx.beginPath(); ctx.arc(13, -8, 2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1d1410'; ctx.beginPath(); ctx.arc(13.6, -8, 1, 0, Math.PI * 2); ctx.fill();
    if (state === 'alert' || snarl) {
      ctx.fillStyle = '#ff5a1f'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(state === 'alert' ? '?' : '!', 0, -30);
    }
    ctx.restore();
  },
};

