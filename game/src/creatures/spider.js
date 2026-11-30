// Emberfall Isle — Ember Spider. A nocturnal ambusher of the outer woods.
// It waits in the dark with ember-lit eyes, then pounces in a single leap.
export const SPIDER = {
  id: 'spider',
  name: 'Ember Spider',
  kind: 'nocturnal',
  hp: 22,
  speed: 140,
  damage: 10,
  aggroRange: 110,
  drop: { silk: 2, venom: 1 },
  hostile: true,
  nocturnal: true,
  desc: 'A black spider the size of a dinner plate, eyes glowing ember-orange. Its silk is strong; its bite is worse.',
  draw(ctx, x, y, t, state) {
    const crouch = state === 'attack' ? -3 : Math.sin(t * 2.5) * 1;
    const pounce = state === 'chase' ? Math.abs(Math.sin(t * 8)) * 3 : 0;
    ctx.save();
    ctx.translate(x, y - pounce);
    if (state === 'dead') { ctx.globalAlpha = 0.45; ctx.rotate(1.3); ctx.translate(0, 6); }
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.beginPath(); ctx.ellipse(0, 13 + pounce, 15, 4.5, 0, 0, Math.PI * 2); ctx.fill();
    // eight jointed legs, raised when alert
    ctx.strokeStyle = '#2a2033'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
    const lift = state === 'alert' || state === 'chase' ? 4 : 0;
    for (let side = -1; side <= 1; side += 2) {
      for (let leg = 0; leg < 4; leg++) {
        const ax = side * (6 + leg * 2.5);
        const ay = -2 + leg * 2.5 + crouch;
        const kneeX = side * (15 + leg * 2);
        const kneeY = -4 - lift + leg * 1.5;
        const footX = side * (21 + leg * 1.5);
        const footY = 10 - lift * 0.5;
        ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(kneeX, kneeY); ctx.lineTo(footX, footY); ctx.stroke();
      }
    }
    // abdomen, big and round with ember markings
    ctx.fillStyle = '#1d1418'; ctx.strokeStyle = '#000'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.ellipse(-6, 2, 11, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ff7a1a';
    ctx.beginPath(); ctx.arc(-10, -1, 1.6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(-4, 3, 1.6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(-8, 6, 1.2, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#ff7a1a'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(-14, 0); ctx.quadraticCurveTo(-6, -5, 2, 0); ctx.stroke();
    // cephalothorax
    ctx.fillStyle = '#2e2430';
    ctx.beginPath(); ctx.ellipse(7, 0, 8, 7, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // fangs
    ctx.fillStyle = '#f2ead8';
    ctx.beginPath(); ctx.moveTo(13, 2); ctx.lineTo(17, 6); ctx.lineTo(15, 7); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(13, -2); ctx.lineTo(17, -5); ctx.lineTo(15, -6); ctx.closePath(); ctx.fill();
    // two rows of glowing eyes
    const glow = 0.7 + Math.sin(t * 4) * 0.3;
    ctx.fillStyle = `rgba(255,122,26,${glow})`;
    for (const [ex, ey, r] of [[9, -4, 2], [12, -2, 1.6], [9, 1, 1.6], [12, 3, 1.3]]) {
      ctx.beginPath(); ctx.arc(ex, ey, r, 0, Math.PI * 2); ctx.fill();
    }
    // spinneret silk thread when idle
    if (state === 'patrol') {
      ctx.strokeStyle = 'rgba(240,240,240,0.6)'; ctx.lineWidth = 0.8;
      ctx.beginPath(); ctx.moveTo(-15, 6); ctx.quadraticCurveTo(-18, 14, -16, 20); ctx.stroke();
    }
    if (state === 'alert') {
      ctx.fillStyle = '#ff5a1f'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('?', 0, -26);
    }
    ctx.restore();
  },
};

