// Emberfall Isle — in-game HUD screen. Draws frame only; the world renderer
// paints the island underneath. state: {player, day, timeOfDay, hotbar, banner}.
export const GAME = {
  id: 'game',
  title: 'Emberfall Isle',
  buttons: [
    { label: 'Pause', action: 'pause' },
  ],
  draw(ctx, W, H, state, t) {
    const s = state || {};
    const p = s.player || { health: 100, hunger: 100, stamina: 100, warmth: 100 };
    const day = s.day || 1;
    const tod = typeof s.timeOfDay === 'number' ? s.timeOfDay : 0.35;
    const hotbar = s.hotbar || ['Axe', 'Torch', 'Berry', 'Bandage', '—'];
    const sel = typeof s.selectedSlot === 'number' ? s.selectedSlot : 0;

    // Top-left: four need bars.
    drawPanel(ctx, 16, 14, 250, 118);
    const bars = [
      { label: 'HEALTH', v: p.health, max: 100, color: '#e5484d' },
      { label: 'HUNGER', v: p.hunger, max: 100, color: '#f5a623' },
      { label: 'STAMINA', v: p.stamina, max: 100, color: '#7bc96f' },
      { label: 'WARMTH', v: p.warmth, max: 100, color: '#5ac8fa' },
    ];
    bars.forEach((b, i) => {
      const y = 34 + i * 26;
      ctx.textAlign = 'left';
      ctx.fillStyle = '#d8c9a3';
      ctx.font = 'bold 12px Georgia, serif';
      ctx.fillText(b.label, 28, y);
      ctx.fillStyle = 'rgba(255,255,255,0.16)';
      ctx.fillRect(104, y - 10, 140, 12);
      ctx.fillStyle = b.color;
      const w = 140 * Math.max(0, Math.min(1, b.v / b.max));
      ctx.fillRect(104, y - 10, w, 12);
      ctx.strokeStyle = 'rgba(0,0,0,0.55)';
      ctx.lineWidth = 1;
      ctx.strokeRect(104, y - 10, 140, 12);
      // Low-value pulse.
      if (b.v < 25) {
        ctx.globalAlpha = 0.5 + 0.5 * Math.sin(t * 6);
        ctx.strokeStyle = '#e5484d';
        ctx.strokeRect(103, y - 11, 142, 14);
        ctx.globalAlpha = 1;
      }
    });

    // Top-center: clock + day.
    drawPanel(ctx, W / 2 - 120, 14, 240, 58);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#f2e8d5';
    ctx.font = 'bold 20px Georgia, serif';
    ctx.fillText('DAY ' + day, W / 2, 40);
    ctx.font = '15px Georgia, serif';
    ctx.fillStyle = '#d8c9a3';
    ctx.fillText(clockLabel(tod), W / 2, 62);
    // Clock arc: sun/moon dial.
    ctx.strokeStyle = '#d8c9a3';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(W / 2 + 96, 43, 15, 0, Math.PI * 2);
    ctx.stroke();
    const ang = -Math.PI / 2 + tod * Math.PI * 2;
    const dotX = W / 2 + 96 + Math.cos(ang) * 15;
    const dotY = 43 + Math.sin(ang) * 15;
    ctx.fillStyle = tod > 0.75 || tod < 0.2 ? '#e8f0f2' : '#ff9a2e';
    ctx.beginPath();
    ctx.arc(dotX, dotY, 5, 0, Math.PI * 2);
    ctx.fill();

    // Top-right: pause button.
    ctx.fillStyle = 'rgba(16,22,38,0.82)';
    ctx.fillRect(W - 66, 14, 50, 40);
    ctx.strokeStyle = '#d8c9a3';
    ctx.lineWidth = 2;
    ctx.strokeRect(W - 66, 14, 50, 40);
    ctx.fillStyle = '#f2e8d5';
    ctx.font = 'bold 18px Georgia, serif';
    ctx.fillText('II', W - 41, 41);

    // Bottom-center: hotbar.
    const slot = 56;
    const gap = 8;
    const total = hotbar.length * slot + (hotbar.length - 1) * gap;
    let hx = W / 2 - total / 2;
    const hy = H - slot - 16;
    hotbar.forEach((item, i) => {
      ctx.fillStyle = i === sel ? 'rgba(255,179,71,0.28)' : 'rgba(16,22,38,0.82)';
      ctx.fillRect(hx, hy, slot, slot);
      ctx.strokeStyle = i === sel ? '#ffb347' : '#d8c9a3';
      ctx.lineWidth = i === sel ? 3 : 1.5;
      ctx.strokeRect(hx, hy, slot, slot);
      ctx.fillStyle = '#f2e8d5';
      ctx.font = '11px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(String(item), hx + slot / 2, hy + slot - 10);
      ctx.fillStyle = '#b8a888';
      ctx.font = 'bold 11px Georgia, serif';
      ctx.textAlign = 'left';
      ctx.fillText(String(i + 1), hx + 6, hy + 15);
      hx += slot + gap;
    });

    // Banner (night warnings, unlocks).
    if (s.banner) {
      ctx.textAlign = 'center';
      ctx.globalAlpha = 0.92;
      ctx.fillStyle = 'rgba(16,22,38,0.85)';
      const bw = Math.min(560, W - 80);
      ctx.fillRect(W / 2 - bw / 2, H * 0.2, bw, 64);
      ctx.strokeStyle = '#ff9a2e';
      ctx.lineWidth = 2;
      ctx.strokeRect(W / 2 - bw / 2, H * 0.2, bw, 64);
      ctx.fillStyle = '#ffb347';
      ctx.font = 'bold 22px Georgia, serif';
      ctx.fillText(s.banner, W / 2, H * 0.2 + 28);
      if (s.bannerSub) {
        ctx.fillStyle = '#e8ddc0';
        ctx.font = '15px Georgia, serif';
        ctx.fillText(s.bannerSub, W / 2, H * 0.2 + 50);
      }
      ctx.globalAlpha = 1;
    }
    // Interaction prompt.
    if (s.prompt) {
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(16,22,38,0.8)';
      const pw = ctx.measureText(s.prompt).width + 36;
      ctx.fillRect(W / 2 - pw / 2, H - 132, pw, 30);
      ctx.fillStyle = '#f2e8d5';
      ctx.font = '15px Georgia, serif';
      ctx.fillText(s.prompt, W / 2, H - 111);
    }
  },
};

function drawPanel(ctx, x, y, w, h) {
  ctx.fillStyle = 'rgba(16,22,38,0.82)';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#d8c9a3';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(x, y, w, h);
}

function clockLabel(tod) {
  if (tod < 0.2) return 'Deep Night';
  if (tod < 0.3) return 'Dawn';
  if (tod < 0.55) return 'Morning';
  if (tod < 0.75) return 'Afternoon';
  if (tod < 0.85) return 'Dusk';
  return 'Night';
}

