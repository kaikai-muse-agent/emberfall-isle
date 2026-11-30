// Emberfall Isle — victory screen. Seven nights survived, beacon lit, rescue.
export const VICTORY = {
  id: 'victory',
  title: 'Dawn Breaks',
  buttons: [
    { label: 'Keep Playing (Endless)', action: 'endless' },
    { label: 'Back to Title', action: 'title' },
  ],
  draw(ctx, W, H, state, t) {
    const s = state || {};
    const kills = s.kills || 0;
    const gathered = s.gathered || 0;
    const feats = (s.earnedFeats || []).length;
    // Dawn sky.
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#bfd9e8');
    sky.addColorStop(0.6, '#ffd9a0');
    sky.addColorStop(1, '#ff9a4d');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);
    // Rising sun.
    const sunY = H * 0.34 - Math.sin(Math.min(t * 0.2, 1) * 1.2) * 20;
    const sun = ctx.createRadialGradient(W / 2, sunY, 10, W / 2, sunY, 160);
    sun.addColorStop(0, 'rgba(255,240,180,0.95)');
    sun.addColorStop(1, 'rgba(255,240,180,0)');
    ctx.fillStyle = sun;
    ctx.beginPath();
    ctx.arc(W / 2, sunY, 160, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff2c0';
    ctx.beginPath();
    ctx.arc(W / 2, sunY, 44, 0, Math.PI * 2);
    ctx.fill();
    // Sea and shore.
    ctx.fillStyle = '#2e6f8e';
    ctx.fillRect(0, H * 0.68, W, H * 0.32);
    ctx.fillStyle = '#e8ddc0';
    ctx.fillRect(0, H * 0.68, W, 10);
    // Rescue ship silhouette.
    const shipX = W / 2;
    const shipY = H * 0.62;
    ctx.fillStyle = '#1d2f24';
    ctx.beginPath();
    ctx.moveTo(shipX - 60, shipY);
    ctx.lineTo(shipX + 60, shipY);
    ctx.lineTo(shipX + 44, shipY + 18);
    ctx.lineTo(shipX - 44, shipY + 18);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(shipX - 3, shipY - 44, 6, 44);
    ctx.beginPath();
    ctx.moveTo(shipX + 3, shipY - 44);
    ctx.lineTo(shipX + 34, shipY - 20);
    ctx.lineTo(shipX + 3, shipY - 16);
    ctx.closePath();
    ctx.fill();

    const cx = W / 2;
    ctx.textAlign = 'center';
    ctx.fillStyle = '#3a2a1a';
    ctx.font = 'bold 52px Georgia, serif';
    ctx.fillText('DAWN BREAKS', cx, H * 0.16);
    ctx.fillStyle = '#5a3a1a';
    ctx.font = 'italic 20px Georgia, serif';
    ctx.fillText('Seven nights survived. The beacon burned. The ship has come.', cx, H * 0.16 + 36);

    // Summary panel.
    const pw = 440;
    const ph = 126;
    const px = cx - pw / 2;
    const py = H * 0.42;
    ctx.fillStyle = 'rgba(16,22,38,0.85)';
    ctx.fillRect(px, py, pw, ph);
    ctx.strokeStyle = '#d8c9a3';
    ctx.lineWidth = 2;
    ctx.strokeRect(px, py, pw, ph);
    const rows = [
      ['Nights survived', '7'],
      ['Creatures defeated', String(kills)],
      ['Resources gathered', String(gathered)],
      ['Feats earned', feats + ' / 16'],
    ];
    rows.forEach((r, i) => {
      const ry = py + 30 + i * 24;
      ctx.textAlign = 'left';
      ctx.fillStyle = '#b8a888';
      ctx.font = '16px Georgia, serif';
      ctx.fillText(r[0], px + 24, ry);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#f2e8d5';
      ctx.fillText(r[1], px + pw - 24, ry);
    });
    ctx.textAlign = 'center';
    ctx.fillStyle = '#5a3a1a';
    ctx.font = '15px Georgia, serif';
    ctx.fillText('Or stay: Endless mode keeps the nights coming.', cx, py + ph + 30);

    // Buttons.
    const bw = 260;
    const bh = 48;
    VICTORY.buttons.forEach((b, i) => {
      const bx = cx - bw - 12 + i * (bw + 24);
      const by = H * 0.42 + ph + 56;
      ctx.fillStyle = 'rgba(16,22,38,0.85)';
      ctx.fillRect(bx, by, bw, bh);
      ctx.strokeStyle = '#d8c9a3';
      ctx.lineWidth = 2;
      ctx.strokeRect(bx, by, bw, bh);
      ctx.fillStyle = '#f2e8d5';
      ctx.font = 'bold 18px Georgia, serif';
      ctx.fillText(b.label, bx + bw / 2, by + 31);
    });
  },
};
