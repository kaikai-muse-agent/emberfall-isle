// Emberfall Isle — Ember Doe. A gentle grazer that browses the forest edge.
// Its antlered mate is bolder; the doe herself only ever runs.
export const DEER = {
  id: 'deer',
  name: 'Ember Doe',
  kind: 'grazer',
  hp: 30,
  speed: 165,
  damage: 4,
  aggroRange: 0,
  drop: { hide: 2, meat: 2, antler: 1 },
  hostile: false,
  nocturnal: false,
  desc: 'A russet doe with ember-flecked flanks. She feeds at dawn and dusk and vanishes at a snapped twig.',
  draw(ctx, x, y, t, state) {
    const bob = state === 'flee' ? Math.abs(Math.sin(t * 8)) * 5 : Math.sin(t * 1.8) * 1.2;
    const graze = state === 'patrol' ? Math.sin(t * 0.9) * 0.12 : 0;
    ctx.save();
    ctx.translate(x, y - bob);
    if (state === 'dead') { ctx.globalAlpha = 0.45; ctx.rotate(1.4); }
    if (state === 'sleep') ctx.globalAlpha = 0.8;
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.beginPath(); ctx.ellipse(0, 16 + bob, 18, 5, 0, 0, Math.PI * 2); ctx.fill();
    // four long legs, mid-stride when fleeing
    ctx.strokeStyle = '#7a4a26'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    const stride = state === 'flee' ? Math.sin(t * 10) * 5 : Math.sin(t * 2) * 1.5;
    ctx.beginPath();
    ctx.moveTo(-8, 6); ctx.lineTo(-10 + stride, 16);
    ctx.moveTo(8, 6); ctx.lineTo(10 - stride, 16);
    ctx.moveTo(-5, 8); ctx.lineTo(-6 - stride, 16);
    ctx.moveTo(5, 8); ctx.lineTo(6 + stride, 16);
    ctx.stroke();
    // body: russet with pale ember speckles
    ctx.fillStyle = '#a05a30'; ctx.strokeStyle = '#5d3418'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.ellipse(0, 0, 17, 11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ff9a2e';
    for (let i = 0; i < 5; i++) {
      ctx.beginPath(); ctx.arc(-10 + i * 5, -4 + (i % 2) * 5, 1.2, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#d9b98c';
    ctx.beginPath(); ctx.ellipse(2, 5, 10, 5, 0, 0, Math.PI * 2); ctx.fill();
    // neck and head, lowered to graze
    ctx.save(); ctx.translate(13, -6); ctx.rotate(0.5 + graze);
    ctx.fillStyle = '#a05a30';
    ctx.beginPath(); ctx.ellipse(4, -8, 5, 10, 0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(8, -16, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // muzzle
    ctx.fillStyle = '#c98a5a';
    ctx.beginPath(); ctx.ellipse(13, -14, 4.5, 3, 0.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2a1a12'; ctx.beginPath(); ctx.arc(17, -15, 1.6, 0, Math.PI * 2); ctx.fill();
    // ears
    ctx.fillStyle = '#8a4a26';
    ctx.beginPath(); ctx.ellipse(3, -21, 4.5, 2.4, -0.6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(11, -22, 4.5, 2.4, 0.6, 0, Math.PI * 2); ctx.fill();
    // eye
    if (state === 'sleep') {
      ctx.strokeStyle = '#2a1a12'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(7, -17); ctx.lineTo(11, -17); ctx.stroke();
    } else {
      ctx.fillStyle = '#1d1410'; ctx.beginPath(); ctx.arc(9, -17, 1.9, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(9.7, -17.7, 0.6, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
    // short tail
    ctx.fillStyle = '#e8d9b0';
    ctx.beginPath(); ctx.arc(-17, -3, 3.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    if (state === 'flee') {
      ctx.fillStyle = '#fff'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('!', 0, -32);
    }
    ctx.restore();
  },
};

