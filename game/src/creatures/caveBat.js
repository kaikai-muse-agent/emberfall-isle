// Emberfall Isle — Cave Bat. A nocturnal flutterer of the deep caves.
// Harmless alone, maddening in a swarm — it dives at lamplight and faces.
export const CAVE_BAT = {
  id: 'caveBat',
  name: 'Cave Bat',
  kind: 'nocturnal',
  hp: 8,
  speed: 190,
  damage: 5,
  aggroRange: 90,
  drop: { wing: 1, guano: 1 },
  hostile: true,
  nocturnal: true,
  desc: 'A soot-grey bat with membrane wings. It sleeps upside down by day and hunts by echo after dark.',
  draw(ctx, x, y, t, state) {
    const flap = state === 'sleep' ? 0.05 : Math.sin(t * 14) * 0.55;
    const hover = state === 'sleep' ? 0 : Math.sin(t * 5) * 3;
    ctx.save();
    ctx.translate(x, y + hover);
    if (state === 'dead') { ctx.globalAlpha = 0.45; ctx.rotate(1.2); }
    // wings: thin membranes, flapping hard
    ctx.fillStyle = '#4a3a52'; ctx.strokeStyle = '#2a2033'; ctx.lineWidth = 1;
    ctx.save(); ctx.rotate(-0.5 - flap);
    ctx.beginPath(); ctx.moveTo(-2, 0); ctx.quadraticCurveTo(-14, -12, -22, -4);
    ctx.quadraticCurveTo(-14, -2, -10, 4); ctx.quadraticCurveTo(-6, 2, -2, 3); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.restore();
    ctx.save(); ctx.rotate(0.5 + flap);
    ctx.beginPath(); ctx.moveTo(2, 0); ctx.quadraticCurveTo(14, -12, 22, -4);
    ctx.quadraticCurveTo(14, -2, 10, 4); ctx.quadraticCurveTo(6, 2, 2, 3); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.restore();
    // wing finger bones
    ctx.strokeStyle = 'rgba(42,32,51,0.8)'; ctx.lineWidth = 0.8;
    ctx.beginPath(); ctx.moveTo(-4, 0); ctx.lineTo(-18, -5); ctx.moveTo(4, 0); ctx.lineTo(18, -5); ctx.stroke();
    // small furry body
    ctx.fillStyle = '#6b5a72';
    ctx.beginPath(); ctx.ellipse(0, 1, 7, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#8a7a92';
    ctx.beginPath(); ctx.ellipse(0, 4, 4.5, 5, 0, 0, Math.PI * 2); ctx.fill();
    // head with big ears
    ctx.fillStyle = '#6b5a72';
    ctx.beginPath(); ctx.arc(0, -8, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-4, -12); ctx.lineTo(-6, -19); ctx.lineTo(-1, -13); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(4, -12); ctx.lineTo(6, -19); ctx.lineTo(1, -13); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#c47b8a';
    ctx.beginPath(); ctx.moveTo(-4.5, -12.5); ctx.lineTo(-5.5, -17); ctx.lineTo(-2, -13); ctx.closePath(); ctx.fill();
    // glowing night eyes, or closed in sleep
    if (state === 'sleep') {
      ctx.strokeStyle = '#1d1410'; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.moveTo(-3, -9); ctx.lineTo(-1, -9); ctx.moveTo(1, -9); ctx.lineTo(3, -9); ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.font = '10px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('Z', 10, -18);
    } else {
      ctx.fillStyle = '#ff5a1f';
      ctx.beginPath(); ctx.arc(-2.5, -9, 1.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(2.5, -9, 1.5, 0, Math.PI * 2); ctx.fill();
    }
    // tiny fangs
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.moveTo(-2, -4); ctx.lineTo(-1, -1.5); ctx.lineTo(0, -4); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(1, -4); ctx.lineTo(2, -1.5); ctx.lineTo(3, -4); ctx.closePath(); ctx.fill();
    // feet gripping nothing in flight
    ctx.strokeStyle = '#2a2033'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(-3, 9); ctx.lineTo(-4, 12); ctx.moveTo(3, 9); ctx.lineTo(4, 12); ctx.stroke();
    ctx.restore();
  },
};

