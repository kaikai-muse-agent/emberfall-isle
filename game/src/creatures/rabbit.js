// Emberfall Isle — Meadow Rabbit. A skittish grazer of the inner meadows.
// Flees at the first footstep; its soft hide and lean meat feed a new camp.
export const RABBIT = {
  id: 'rabbit',
  name: 'Meadow Rabbit',
  kind: 'grazer',
  hp: 12,
  speed: 150,
  damage: 0,
  aggroRange: 0,
  drop: { hide: 1, meat: 1 },
  hostile: false,
  nocturnal: false,
  desc: 'A tawny meadow rabbit, ears high, always one hop from bolting. Easy prey, warm stew.',
  draw(ctx, x, y, t, state) {
    const hop = state === 'flee' ? Math.abs(Math.sin(t * 9)) * 6 : Math.abs(Math.sin(t * 2.2)) * 1.5;
    const ear = Math.sin(t * 3.1) * 0.08;
    ctx.save();
    ctx.translate(x, y - hop);
    if (state === 'dead') { ctx.globalAlpha = 0.45; ctx.rotate(1.35); }
    if (state === 'sleep') ctx.globalAlpha = 0.8;
    // soft ground shadow
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.beginPath(); ctx.ellipse(0, 14 + hop, 15, 5, 0, 0, Math.PI * 2); ctx.fill();
    // hind legs tucked under the body
    ctx.fillStyle = '#8a6a45'; ctx.strokeStyle = '#5d4426'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.ellipse(-9, 9, 6, 4, -0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(9, 9, 6, 4, 0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // body: warm tawny oval, lighter belly
    ctx.fillStyle = '#b98a56';
    ctx.beginPath(); ctx.ellipse(0, 2, 14, 11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#d9b98c';
    ctx.beginPath(); ctx.ellipse(0, 5, 9, 6, 0, 0, Math.PI * 2); ctx.fill();
    // fluffy tail puff
    ctx.fillStyle = '#efe6d4';
    ctx.beginPath(); ctx.arc(-13, -4, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // head, turned up toward the sky
    ctx.fillStyle = '#b98a56';
    ctx.beginPath(); ctx.arc(10, -8, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // long ears, one cocked, one listening
    ctx.fillStyle = '#c99a68';
    ctx.save(); ctx.translate(6, -14); ctx.rotate(-0.35 + ear);
    ctx.beginPath(); ctx.ellipse(0, -7, 3.2, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#e8b9a0'; ctx.beginPath(); ctx.ellipse(0, -7, 1.5, 6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    ctx.fillStyle = '#c99a68';
    ctx.save(); ctx.translate(13, -14); ctx.rotate(0.25 - ear);
    ctx.beginPath(); ctx.ellipse(0, -7, 3.2, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#e8b9a0'; ctx.beginPath(); ctx.ellipse(0, -7, 1.5, 6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    // eye, nose, whiskers
    if (state === 'sleep') {
      ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(11, -9); ctx.lineTo(15, -9); ctx.stroke();
    } else {
      ctx.fillStyle = '#1d1410'; ctx.beginPath(); ctx.arc(13, -10, 1.8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#e8e8e8'; ctx.beginPath(); ctx.arc(13.7, -10.7, 0.6, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#d96a7a'; ctx.beginPath(); ctx.arc(18, -6, 1.6, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(58,42,26,0.7)'; ctx.lineWidth = 0.8;
    ctx.beginPath(); ctx.moveTo(17, -5); ctx.lineTo(22, -7); ctx.moveTo(17, -4); ctx.lineTo(22, -3); ctx.stroke();
    // front paws
    ctx.fillStyle = '#8a6a45';
    ctx.beginPath(); ctx.ellipse(12, 10, 3, 2.4, 0, 0, Math.PI * 2); ctx.fill();
    if (state === 'flee') {
      ctx.fillStyle = '#fff'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('!', 0, -30);
    }
    ctx.restore();
  },
};

