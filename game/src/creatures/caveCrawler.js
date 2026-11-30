// Emberfall Isle — Cave Crawler. A blind nocturnal skitterer of the deep dark.
// It feels the floor with long antennae and bites whatever it bumps into.
export const CAVE_CRAWLER = {
  id: 'caveCrawler',
  name: 'Cave Crawler',
  kind: 'nocturnal',
  hp: 26,
  speed: 130,
  damage: 11,
  aggroRange: 80,
  drop: { chitin: 2, meat: 1 },
  hostile: true,
  nocturnal: true,
  desc: 'A pale, blind crawler with a hard shell and restless antennae. It hunts by vibration in the pitch dark.',
  draw(ctx, x, y, t, state) {
    const scuttle = state === 'chase' ? Math.sin(t * 16) * 2 : Math.sin(t * 6) * 1;
    const feel = Math.sin(t * 4.5) * 0.2;
    ctx.save();
    ctx.translate(x + scuttle * 0.4, y);
    if (state === 'dead') { ctx.globalAlpha = 0.45; ctx.rotate(1.3); }
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.beginPath(); ctx.ellipse(0, 12, 15, 4.5, 0, 0, Math.PI * 2); ctx.fill();
    // six segmented legs, scuttling
    ctx.strokeStyle = '#8a7a68'; ctx.lineWidth = 2; ctx.lineCap = 'round';
    for (let side = -1; side <= 1; side += 2) {
      for (let leg = 0; leg < 3; leg++) {
        const ax = side * (5 + leg * 3);
        const ay = 2 + leg * 2;
        const kx = side * (14 + leg * 2);
        const ky = -2 + leg * 2 + (leg % 2 === 0 ? scuttle : -scuttle);
        ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(kx, ky); ctx.lineTo(side * 19, 9); ctx.stroke();
      }
    }
    // segmented armoured body, pale cave chitin
    ctx.fillStyle = '#c9bfa8'; ctx.strokeStyle = '#6b5f4a'; ctx.lineWidth = 1;
    for (let seg = 0; seg < 4; seg++) {
      const sx = -12 + seg * 6.5;
      ctx.beginPath(); ctx.ellipse(sx, 1, 5, 7.5 - seg * 0.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.fillStyle = 'rgba(107,95,74,0.5)';
    for (let seg = 0; seg < 3; seg++) {
      ctx.fillRect(-9 + seg * 6.5, -4, 1.4, 10);
    }
    // head plate with mandibles
    ctx.fillStyle = '#b0a488';
    ctx.beginPath(); ctx.ellipse(13, 0, 6, 6, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#2a241c';
    ctx.beginPath(); ctx.moveTo(17, -3); ctx.lineTo(21, -1); ctx.lineTo(17, 1); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(17, 3); ctx.lineTo(21, 5); ctx.lineTo(17, 5); ctx.closePath(); ctx.fill();
    // long probing antennae
    ctx.strokeStyle = '#8a7a68'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(16, -4); ctx.quadraticCurveTo(24, -10 - feel * 8, 30, -8); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(16, 3); ctx.quadraticCurveTo(24, 9 + feel * 8, 30, 7); ctx.stroke();
    ctx.fillStyle = '#ff7a1a';
    ctx.beginPath(); ctx.arc(30, -8, 1.4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(30, 7, 1.4, 0, Math.PI * 2); ctx.fill();
    // blind eye pits, faintly glowing
    ctx.fillStyle = 'rgba(255,122,26,0.7)';
    ctx.beginPath(); ctx.arc(11, -3, 1.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(11, 3, 1.5, 0, Math.PI * 2); ctx.fill();
    // tail spike
    ctx.fillStyle = '#6b5f4a';
    ctx.beginPath(); ctx.moveTo(-16, 0); ctx.lineTo(-22, -3); ctx.lineTo(-22, 3); ctx.closePath(); ctx.fill();
    if (state === 'alert') {
      ctx.fillStyle = '#ff5a1f'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('?', 0, -26);
    }
    ctx.restore();
  },
};

