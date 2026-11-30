// Emberfall Isle — inventory screen. Backpack grid, item detail, weight.
export const INVENTORY = {
  id: 'inventory',
  title: 'Backpack',
  buttons: [
    { label: 'Close', action: 'resume' },
    { label: 'Sort', action: 'sort-inventory' },
  ],
  draw(ctx, W, H, state, t) {
    const s = state || {};
    const inv = s.inventory || [];
    const cap = s.capacity || 40;
    const sel = typeof s.selectedItem === 'number' ? s.selectedItem : -1;
    // Dim the world behind.
    ctx.fillStyle = 'rgba(10,14,28,0.72)';
    ctx.fillRect(0, 0, W, H);
    const pw = 640;
    const ph = 480;
    const px = (W - pw) / 2;
    const py = (H - ph) / 2;
    drawPanel(ctx, px, py, pw, ph);
    ctx.textAlign = 'left';
    ctx.fillStyle = '#ffb347';
    ctx.font = 'bold 30px Georgia, serif';
    ctx.fillText('BACKPACK', px + 28, py + 46);
    const used = inv.reduce((a, it) => a + (it.n || 1), 0);
    ctx.fillStyle = '#d8c9a3';
    ctx.font = '16px Georgia, serif';
    ctx.textAlign = 'right';
    ctx.fillText(used + ' / ' + cap + ' slots', px + pw - 28, py + 42);
    ctx.textAlign = 'left';

    // Grid: 8 columns x 4 rows.
    const cols = 8;
    const cell = 58;
    const gap = 8;
    const gx = px + 28;
    const gy = py + 66;
    for (let i = 0; i < cols * 4; i++) {
      const cx = gx + (i % cols) * (cell + gap);
      const cy = gy + Math.floor(i / cols) * (cell + gap);
      ctx.fillStyle = i === sel ? 'rgba(255,179,71,0.25)' : 'rgba(255,255,255,0.07)';
      ctx.fillRect(cx, cy, cell, cell);
      ctx.strokeStyle = i === sel ? '#ffb347' : 'rgba(216,201,163,0.5)';
      ctx.lineWidth = i === sel ? 2.5 : 1;
      ctx.strokeRect(cx, cy, cell, cell);
      const it = inv[i];
      if (it) {
        drawItemGlyph(ctx, cx + cell / 2, cy + cell / 2 - 6, it);
        ctx.fillStyle = '#f2e8d5';
        ctx.font = '11px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText(String(it.name || it.id).slice(0, 10), cx + cell / 2, cy + cell - 6);
        if ((it.n || 1) > 1) {
          ctx.textAlign = 'right';
          ctx.fillStyle = '#ffe08a';
          ctx.font = 'bold 13px Georgia, serif';
          ctx.fillText('x' + it.n, cx + cell - 5, cy + 16);
        }
        ctx.textAlign = 'left';
      }
    }
    // Detail strip for selected item.
    const dy = gy + 4 * (cell + gap) + 14;
    const item = sel >= 0 ? inv[sel] : null;
    ctx.fillStyle = 'rgba(255,255,255,0.05)';
    ctx.fillRect(px + 28, dy, pw - 56, 62);
    ctx.strokeStyle = 'rgba(216,201,163,0.4)';
    ctx.strokeRect(px + 28, dy, pw - 56, 62);
    ctx.fillStyle = '#e8ddc0';
    ctx.font = '16px Georgia, serif';
    if (item) {
      ctx.fillText((item.name || item.id) + '  —  ' + (item.desc || 'A useful find from the isle.'), px + 44, dy + 26);
      ctx.fillStyle = '#b8a888';
      ctx.font = '14px Georgia, serif';
      ctx.fillText('Press E to use · Q to drop · R to move to hotbar', px + 44, dy + 48);
    } else {
      ctx.fillText('Select a slot to see details. Empty slots hold what you gather.', px + 44, dy + 26);
      ctx.fillStyle = '#b8a888';
      ctx.font = '14px Georgia, serif';
      ctx.fillText('Wood, stone, fiber and food all live here.', px + 44, dy + 48);
    }
    // Buttons.
    const bw = 150;
    const bh = 40;
    INVENTORY.buttons.forEach((b, i) => {
      const bx = px + pw - (bw + 16) * (INVENTORY.buttons.length - i);
      const by = py + ph - bh - 16;
      ctx.fillStyle = 'rgba(16,22,38,0.9)';
      ctx.fillRect(bx, by, bw, bh);
      ctx.strokeStyle = '#d8c9a3';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(bx, by, bw, bh);
      ctx.fillStyle = '#f2e8d5';
      ctx.font = 'bold 16px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(b.label, bx + bw / 2, by + 26);
      ctx.textAlign = 'left';
    });
  },
};

function drawPanel(ctx, x, y, w, h) {
  ctx.fillStyle = 'rgba(16,22,38,0.92)';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#d8c9a3';
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);
}

function drawItemGlyph(ctx, x, y, it) {
  // Simple glyph by category id prefix.
  const id = String(it.id || '');
  ctx.save();
  ctx.translate(x, y);
  if (id.indexOf('wood') === 0) {
    ctx.fillStyle = '#8a5a2b';
    ctx.fillRect(-10, -4, 20, 8);
    ctx.fillStyle = '#a9743a';
    ctx.fillRect(-10, -4, 20, 3);
  } else if (id.indexOf('stone') === 0 || id.indexOf('flint') === 0) {
    ctx.fillStyle = '#8d8d94';
    ctx.beginPath();
    ctx.moveTo(-9, 6);
    ctx.lineTo(0, -9);
    ctx.lineTo(9, 6);
    ctx.closePath();
    ctx.fill();
  } else if (id.indexOf('berry') === 0 || id.indexOf('food') === 0 || id.indexOf('meat') === 0) {
    ctx.fillStyle = '#c0392b';
    ctx.beginPath();
    ctx.arc(-4, 0, 5, 0, Math.PI * 2);
    ctx.arc(5, 1, 5, 0, Math.PI * 2);
    ctx.fill();
  } else if (id.indexOf('herb') === 0) {
    ctx.strokeStyle = '#7bc96f';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, 8);
    ctx.lineTo(0, -8);
    ctx.moveTo(0, 0);
    ctx.lineTo(-7, -6);
    ctx.moveTo(0, -2);
    ctx.lineTo(7, -8);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#b8c0cc';
    ctx.beginPath();
    ctx.arc(0, 0, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e8eef4';
    ctx.beginPath();
    ctx.arc(-2, -2, 3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

