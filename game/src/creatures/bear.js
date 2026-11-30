// Emberfall Isle — Ember Bear. The outer ring's heavyweight.
// It guards the richest berry thickets and does not bluff — it charges.
export const BEAR = {
  id: 'bear',
  name: 'Ember Bear',
  kind: 'predator',
  hp: 140,
  speed: 105,
  damage: 26,
  aggroRange: 130,
  drop: { hide: 4, meat: 5, claw: 2 },
  hostile: true,
  nocturnal: false,
  desc: 'A huge brown bear with ember-red shoulder fur. Slow to anger, impossible to outrun once it is angry.',
  draw(ctx, x, y, t, state) {
    const sway = state === 'chase' ? Math.sin(t * 7) * 2 : Math.sin(t * 1.6) * 1;
    const rear = state === 'attack';
    ctx.save();
    ctx.translate(x, y);
    if (state === 'dead') { ctx.globalAlpha = 0.45; ctx.rotate(1.4); }
    if (state === 'sleep') ctx.globalAlpha = 0.8;
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.beginPath(); ctx.ellipse(0, 17, 20, 6, 0, 0, Math.PI * 2); ctx.fill();
    // hind legs, thick and planted
    ctx.fillStyle = '#5d3a22'; ctx.strokeStyle = '#3a2412'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.ellipse(-11, 11, 6, 6, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(11, 11, 6, 6, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // massive body with ember shoulder hump
    ctx.fillStyle = '#7a4a28';
    ctx.beginPath(); ctx.ellipse(0, 0, 20, 14, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#a05a30';
    ctx.beginPath(); ctx.ellipse(-2, -8, 11, 7, -0.2, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ff7a1a';
    ctx.beginPath(); ctx.ellipse(-2, -9, 6, 3.5, -0.2, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#c98a5a';
    ctx.beginPath(); ctx.ellipse(2, 6, 12, 6, 0, 0, Math.PI * 2); ctx.fill();
    // front paws, raised when attacking
    ctx.fillStyle = '#5d3a22';
    if (rear) {
      ctx.beginPath(); ctx.ellipse(-8, -2, 5.5, 7, -0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(14, -8, 5.5, 7, 0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#f2ead8'; ctx.lineWidth = 1.6;
      for (const px of [-10, -7, -4]) { ctx.beginPath(); ctx.moveTo(px, -8); ctx.lineTo(px, -12); ctx.stroke(); }
    } else {
      ctx.beginPath(); ctx.ellipse(-9, 10, 5.5, 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(13, 9, 5.5, 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    // head, broad muzzle
    ctx.fillStyle = '#7a4a28';
    ctx.beginPath(); ctx.arc(15, -8, 9.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(8, -16, 3.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(17, -17, 3.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#c98a5a';
    ctx.beginPath(); ctx.arc(8.5, -16.5, 1.6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(17.5, -17.5, 1.6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#a05a30';
    ctx.beginPath(); ctx.ellipse(22, -5, 5.5, 4.2, 0.1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1d1410'; ctx.beginPath(); ctx.arc(26, -6, 2.2, 0, Math.PI * 2); ctx.fill();
    if (rear) {
      ctx.fillStyle = '#7a1a1a'; ctx.beginPath(); ctx.ellipse(21, -1, 4.5, 2.6, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.moveTo(18, -2.5); ctx.lineTo(20, 1); ctx.lineTo(22, -2.5); ctx.closePath(); ctx.fill();
    }
    // small dark eyes under a heavy brow
    if (state === 'sleep') {
      ctx.strokeStyle = '#1d1410'; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(12, -11); ctx.lineTo(16, -11); ctx.stroke();
    } else {
      ctx.fillStyle = '#1d1410'; ctx.beginPath(); ctx.arc(14, -11, 2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ff9a2e'; ctx.beginPath(); ctx.arc(14.7, -11.7, 0.7, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#8a5a2b';
    ctx.beginPath(); ctx.arc(-19, 2, 3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    if (state === 'chase' || rear) {
      ctx.fillStyle = '#ff5a1f'; ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('!', 0, -32);
    }
    ctx.restore();
  },
};

