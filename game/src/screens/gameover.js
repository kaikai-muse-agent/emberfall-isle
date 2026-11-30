// Emberfall Isle — game over screen. Run summary, cause of death, retry options.
export const GAMEOVER = {
  id: 'gameover',
  title: 'The Fire Went Out',
  buttons: [
    { label: 'Try Again', action: 'new-game' },
    { label: 'Back to Title', action: 'title' },
  ],
  draw(ctx, W, H, state, t) {
    const s = state || {};
    const day = s.day || 1;
    const cause = s.deathCause || 'The cold and the dark claimed Ash.';
    const nights = s.nightsSurvived || 0;
    const kills = s.kills || 0;
    const gathered = s.gathered || 0;
    const best = s.bestDay || day;
    // Cold dark backdrop.
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#0a0f22');
    bg.addColorStop(1, '#1d2f24');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);
    // Faint dying embers.
    for (let i = 0; i < 18; i++) {
      const ex = (i * 211.7) % W;
      const ey = H * 0.6 + ((i * 53.3) % (H * 0.3));
      ctx.globalAlpha = 0.25 + 0.25 * Math.abs(Math.sin(t * 0.8 + i));
      ctx.fillStyle = '#ff5a1f';
      ctx.beginPath();
      ctx.arc(ex, ey, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    const cx = W / 2;
    // Snuffed campfire glyph.
    ctx.strokeStyle = '#5a3a1a';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(cx - 20, H * 0.42 + 14);
    ctx.lineTo(cx + 20, H * 0.42 - 6);
    ctx.moveTo(cx + 20, H * 0.42 + 14);
    ctx.lineTo(cx - 20, H * 0.42 - 6);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(200,200,210,0.5)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, H * 0.42 - 4);
    ctx.quadraticCurveTo(cx - 6, H * 0.42 - 34, cx + 2, H * 0.42 - 52);
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#e5484d';
    ctx.font = 'bold 52px Georgia, serif';
    ctx.fillText('THE FIRE WENT OUT', cx, H * 0.24);
    ctx.fillStyle = '#d8c9a3';
    ctx.font = 'italic 19px Georgia, serif';
    ctx.fillText(cause, cx, H * 0.24 + 36);

    // Run summary panel.
    const pw = 440;
    const ph = 150;
    const px = cx - pw / 2;
    const py = H * 0.5;
    ctx.fillStyle = 'rgba(16,22,38,0.85)';
    ctx.fillRect(px, py, pw, ph);
    ctx.strokeStyle = '#d8c9a3';
    ctx.lineWidth = 2;
    ctx.strokeRect(px, py, pw, ph);
    const rows = [
      ['Days survived', String(day)],
      ['Nights survived', String(nights)],
      ['Creatures defeated', String(kills)],
      ['Resources gathered', String(gathered)],
      ['Best run', 'Day ' + best],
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
    ctx.fillStyle = '#8a8578';
    ctx.font = '15px Georgia, serif';
    ctx.fillText('The isle keeps your best run. The fire can be lit again.', cx, py + ph + 34);

    // Buttons.
    const bw = 220;
    const bh = 48;
    GAMEOVER.buttons.forEach((b, i) => {
      const bx = cx - bw - 12 + i * (bw + 24);
      const by = H * 0.5 + ph + 60;
      ctx.fillStyle = 'rgba(16,22,38,0.85)';
      ctx.fillRect(bx, by, bw, bh);
      ctx.strokeStyle = '#d8c9a3';
      ctx.lineWidth = 2;
      ctx.strokeRect(bx, by, bw, bh);
      ctx.fillStyle = '#f2e8d5';
      ctx.font = 'bold 19px Georgia, serif';
      ctx.fillText(b.label, bx + bw / 2, by + 31);
    });
  },
};
