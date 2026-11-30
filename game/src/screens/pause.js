// Emberfall Isle — pause screen. Resume, settings shortcuts, save & quit.
export const PAUSE = {
  id: 'pause',
  title: 'Paused',
  buttons: [
    { label: 'Resume', action: 'resume' },
    { label: 'How to Play', action: 'howto' },
    { label: 'Save Game', action: 'save' },
    { label: 'Quit to Title', action: 'title' },
  ],
  draw(ctx, W, H, state, t) {
    const s = state || {};
    const day = s.day || 1;
    const tod = typeof s.timeOfDay === 'number' ? s.timeOfDay : 0.35;
    const p = s.player || { health: 100, hunger: 100, stamina: 100, warmth: 100 };
    // Dim the world behind.
    ctx.fillStyle = 'rgba(10,14,28,0.7)';
    ctx.fillRect(0, 0, W, H);
    const pw = 420;
    const ph = 430;
    const px = (W - pw) / 2;
    const py = (H - ph) / 2;
    ctx.fillStyle = 'rgba(16,22,38,0.92)';
    ctx.fillRect(px, py, pw, ph);
    ctx.strokeStyle = '#d8c9a3';
    ctx.lineWidth = 2;
    ctx.strokeRect(px, py, pw, ph);
    const cx = W / 2;
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffb347';
    ctx.font = 'bold 40px Georgia, serif';
    ctx.fillText('PAUSED', cx, py + 56);
    ctx.fillStyle = '#d8c9a3';
    ctx.font = '16px Georgia, serif';
    ctx.fillText('The isle waits. The fire does not.', cx, py + 84);

    // Run snapshot.
    const rows = [
      ['Day', String(day)],
      ['Time', clockLabel(tod)],
      ['Health', Math.round(p.health) + ' / 100'],
      ['Hunger', Math.round(p.hunger) + ' / 100'],
      ['Warmth', Math.round(p.warmth) + ' / 100'],
    ];
    rows.forEach((r, i) => {
      const ry = py + 120 + i * 26;
      ctx.textAlign = 'left';
      ctx.fillStyle = '#b8a888';
      ctx.font = '16px Georgia, serif';
      ctx.fillText(r[0], px + 48, ry);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#f2e8d5';
      ctx.fillText(r[1], px + pw - 48, ry);
    });
    // Divider.
    ctx.strokeStyle = 'rgba(216,201,163,0.4)';
    ctx.beginPath();
    ctx.moveTo(px + 48, py + 262);
    ctx.lineTo(px + pw - 48, py + 262);
    ctx.stroke();
    // Buttons.
    const bw = 300;
    const bh = 42;
    PAUSE.buttons.forEach((b, i) => {
      const by = py + 278 + i * (bh + 8);
      const bx = cx - bw / 2;
      const primary = i === 0;
      ctx.fillStyle = primary ? 'rgba(255,154,46,0.3)' : 'rgba(255,255,255,0.06)';
      ctx.fillRect(bx, by, bw, bh);
      ctx.strokeStyle = primary ? '#ffb347' : '#d8c9a3';
      ctx.lineWidth = primary ? 2.5 : 1.5;
      ctx.strokeRect(bx, by, bw, bh);
      ctx.fillStyle = '#f2e8d5';
      ctx.font = 'bold 18px Georgia, serif';
      ctx.fillText(b.label, cx, by + 28);
    });
    ctx.fillStyle = '#8a8578';
    ctx.font = '13px Georgia, serif';
    ctx.fillText('Progress saves to this browser automatically.', cx, py + ph - 14);
  },
};

function clockLabel(tod) {
  if (tod < 0.2) return 'Deep Night';
  if (tod < 0.3) return 'Dawn';
  if (tod < 0.55) return 'Morning';
  if (tod < 0.75) return 'Afternoon';
  if (tod < 0.85) return 'Dusk';
  return 'Night';
}
