// Emberfall Isle — title screen. Full-screen menu with the real system list.
export const TITLE = {
  id: 'title',
  title: 'EMBERFALL ISLE',
  buttons: [
    { label: 'New Game', action: 'new-game' },
    { label: 'Continue', action: 'continue' },
    { label: 'How to Play', action: 'howto' },
    { label: 'Feats', action: 'feats' },
  ],
  draw(ctx, W, H, state, t) {
    const cx = W / 2;
    // Dusk sky gradient.
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#101a33');
    sky.addColorStop(0.55, '#5a3a52');
    sky.addColorStop(1, '#e86a3c');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);
    // Stars.
    ctx.fillStyle = '#d8e6f2';
    for (let i = 0; i < 42; i++) {
      const sx = (i * 137.5) % W;
      const sy = (i * 89.3) % (H * 0.45);
      const tw = 0.4 + 0.6 * Math.abs(Math.sin(t * 0.7 + i));
      ctx.globalAlpha = tw * 0.9;
      ctx.fillRect(sx, sy, 2, 2);
    }
    ctx.globalAlpha = 1;
    // Ember drift.
    for (let i = 0; i < 24; i++) {
      const ex = (i * 173.1 + t * 12) % W;
      const ey = H * 0.72 - ((i * 61.7 + t * 26) % (H * 0.6));
      ctx.fillStyle = i % 3 ? '#ff9a2e' : '#ff5a1f';
      ctx.globalAlpha = 0.55 + 0.4 * Math.sin(t * 2 + i);
      ctx.beginPath();
      ctx.arc(ex, ey, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    // Island silhouette.
    ctx.fillStyle = '#1d2f24';
    ctx.beginPath();
    ctx.moveTo(0, H * 0.78);
    ctx.quadraticCurveTo(W * 0.25, H * 0.62, W * 0.5, H * 0.76);
    ctx.quadraticCurveTo(W * 0.78, H * 0.88, W, H * 0.74);
    ctx.lineTo(W, H);
    ctx.lineTo(0, H);
    ctx.closePath();
    ctx.fill();
    // Campfire glow on the island.
    const glow = ctx.createRadialGradient(cx, H * 0.72, 4, cx, H * 0.72, 130);
    glow.addColorStop(0, 'rgba(255,179,71,0.9)');
    glow.addColorStop(1, 'rgba(255,179,71,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(cx, H * 0.72, 130, 0, Math.PI * 2);
    ctx.fill();
    drawFire(ctx, cx, H * 0.72, t);
    // Title.
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffb347';
    ctx.font = 'bold 64px Georgia, serif';
    ctx.fillText('EMBERFALL', cx, H * 0.2);
    ctx.fillStyle = '#f2e8d5';
    ctx.fillText('ISLE', cx, H * 0.2 + 66);
    ctx.fillStyle = '#d8c9a3';
    ctx.font = '20px Georgia, serif';
    ctx.fillText('Seven nights. One fire. Survive the dark.', cx, H * 0.2 + 104);
    // Real system list, two columns.
    const feats = [
      '14 Resources', '12 Buildables', '8 Foods', '10 Creatures',
      '6-State AI', '12 Upgrades', '16 Feats', '7 Nights + Endless',
    ];
    ctx.font = '17px Georgia, serif';
    ctx.fillStyle = '#e8ddc0';
    const colW = 210;
    feats.forEach((f, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const fx = cx - colW + col * colW * 2 - (col ? 0 : 0);
      const fy = H * 0.42 + row * 30;
      ctx.textAlign = 'left';
      ctx.fillStyle = '#ff9a2e';
      ctx.fillText('◆', fx - 24, fy);
      ctx.fillStyle = '#e8ddc0';
      ctx.fillText(f, fx, fy);
    });
    ctx.textAlign = 'center';
    // Buttons.
    const bw = 260;
    const bh = 46;
    const bx = cx - bw / 2;
    let by = H * 0.62;
    TITLE.buttons.forEach((b, i) => {
      const y = by + i * (bh + 12);
      const hover = false;
      ctx.fillStyle = 'rgba(16,22,38,0.82)';
      ctx.fillRect(bx, y, bw, bh);
      ctx.strokeStyle = '#d8c9a3';
      ctx.lineWidth = 2;
      ctx.strokeRect(bx, y, bw, bh);
      ctx.fillStyle = hover ? '#ffb347' : '#f2e8d5';
      ctx.font = 'bold 20px Georgia, serif';
      ctx.fillText(b.label, cx, y + 30);
    });
    // Footer.
    ctx.fillStyle = '#b8a888';
    ctx.font = '14px Georgia, serif';
    ctx.fillText('Ash wakes on a burning shore. Keep the fire lit.', cx, H - 26);
  },
};

function drawFire(ctx, x, y, t) {
  // Logs.
  ctx.strokeStyle = '#5a3a1a';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(x - 14, y + 8);
  ctx.lineTo(x + 14, y - 4);
  ctx.moveTo(x + 14, y + 8);
  ctx.lineTo(x - 14, y - 4);
  ctx.stroke();
  // Flame, flickering with t.
  const fl = 1 + 0.18 * Math.sin(t * 7) + 0.1 * Math.sin(t * 13);
  ctx.fillStyle = '#ff5a1f';
  ctx.beginPath();
  ctx.moveTo(x - 12, y + 4);
  ctx.quadraticCurveTo(x - 10, y - 26 * fl, x, y - 34 * fl);
  ctx.quadraticCurveTo(x + 10, y - 26 * fl, x + 12, y + 4);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ff9a2e';
  ctx.beginPath();
  ctx.moveTo(x - 7, y + 4);
  ctx.quadraticCurveTo(x - 6, y - 16 * fl, x, y - 22 * fl);
  ctx.quadraticCurveTo(x + 6, y - 16 * fl, x + 7, y + 4);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffe08a';
  ctx.beginPath();
  ctx.arc(x, y - 2, 4, 0, Math.PI * 2);
  ctx.fill();
}

