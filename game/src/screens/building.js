// Emberfall Isle — building screen. Placeable structures, costs, footprint preview.
export const BUILDING = {
  id: 'building',
  title: 'Build',
  buttons: [
    { label: 'Close', action: 'resume' },
    { label: 'Place Selected', action: 'place-selected' },
  ],
  draw(ctx, W, H, state, t) {
    const s = state || {};
    const defs = s.buildables || defaultBuildables();
    const inv = s.inventory || [];
    const sel = typeof s.selectedBuild === 'number' ? s.selectedBuild : 0;
    ctx.fillStyle = 'rgba(10,14,28,0.72)';
    ctx.fillRect(0, 0, W, H);
    const pw = 700;
    const ph = 500;
    const px = (W - pw) / 2;
    const py = (H - ph) / 2;
    drawPanel(ctx, px, py, pw, ph);
    ctx.fillStyle = '#ffb347';
    ctx.font = 'bold 30px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText('BUILD', px + 28, py + 46);
    ctx.fillStyle = '#d8c9a3';
    ctx.font = '16px Georgia, serif';
    ctx.textAlign = 'right';
    ctx.fillText(defs.length + ' structures', px + pw - 28, py + 42);
    ctx.textAlign = 'left';

    // Grid of buildable cards: 4 columns x 3 rows.
    const cols = 4;
    const cw = 150;
    const ch = 118;
    const gap = 12;
    const gx = px + 28;
    const gy = py + 66;
    defs.slice(0, 12).forEach((b, i) => {
      const bx = gx + (i % cols) * (cw + gap);
      const by = gy + Math.floor(i / cols) * (ch + gap);
      const can = canAfford(b, inv);
      ctx.fillStyle = i === sel ? 'rgba(255,179,71,0.2)' : 'rgba(255,255,255,0.05)';
      ctx.fillRect(bx, by, cw, ch);
      ctx.strokeStyle = i === sel ? '#ffb347' : 'rgba(216,201,163,0.45)';
      ctx.lineWidth = i === sel ? 2.5 : 1;
      ctx.strokeRect(bx, by, cw, ch);
      drawBuildGlyph(ctx, bx + cw / 2, by + 40, b);
      ctx.textAlign = 'center';
      ctx.fillStyle = can ? '#f2e8d5' : '#8a8578';
      ctx.font = 'bold 14px Georgia, serif';
      ctx.fillText(b.name, bx + cw / 2, by + 76);
      ctx.fillStyle = '#b8a888';
      ctx.font = '12px Georgia, serif';
      ctx.fillText(costText(b), bx + cw / 2, by + 94);
      ctx.fillStyle = '#7bc96f';
      ctx.font = '12px Georgia, serif';
      ctx.fillText('HP ' + (b.hp || 50) + '  ·  ' + (b.size ? b.size[0] + 'x' + b.size[1] : '1x1'), bx + cw / 2, by + 110);
      ctx.textAlign = 'left';
    });
    // Selected detail.
    const b = defs[sel] || defs[0];
    const dy = gy + 3 * (ch + gap) + 10;
    ctx.fillStyle = '#e8ddc0';
    ctx.font = '15px Georgia, serif';
    if (b) {
      ctx.fillText(b.desc || '', px + 28, dy);
      ctx.fillStyle = '#b8a888';
      ctx.font = '14px Georgia, serif';
      ctx.fillText('Light ' + (b.lightRadius || 0) + '  ·  Warmth ' + (b.warmthRadius || 0) + (b.blocksMove ? '  ·  Blocks movement' : ''), px + 28, dy + 22);
    }
    // Buttons.
    const bw = 170;
    const bh = 40;
    BUILDING.buttons.forEach((btn, i) => {
      const bx = px + pw - (bw + 16) * (BUILDING.buttons.length - i);
      const by = py + ph - bh - 16;
      ctx.fillStyle = 'rgba(16,22,38,0.9)';
      ctx.fillRect(bx, by, bw, bh);
      ctx.strokeStyle = '#d8c9a3';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(bx, by, bw, bh);
      ctx.fillStyle = '#f2e8d5';
      ctx.font = 'bold 16px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(btn.label, bx + bw / 2, by + 26);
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

function countOf(inv, id) {
  const it = inv.find((x) => x.id === id);
  return it ? it.n || 1 : 0;
}

function canAfford(b, inv) {
  const cost = b.cost || {};
  return Object.keys(cost).every((k) => countOf(inv, k) >= cost[k]);
}

function costText(b) {
  const cost = b.cost || {};
  return Object.keys(cost).map((k) => cost[k] + ' ' + k).join(' + ');
}

function drawBuildGlyph(ctx, x, y, b) {
  ctx.save();
  ctx.translate(x, y);
  const id = String(b.id || '');
  if (id.indexOf('fire') !== -1 || id.indexOf('camp') !== -1) {
    ctx.fillStyle = '#ff5a1f';
    ctx.beginPath();
    ctx.moveTo(-9, 8);
    ctx.quadraticCurveTo(-7, -12, 0, -16);
    ctx.quadraticCurveTo(7, -12, 9, 8);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ff9a2e';
    ctx.beginPath();
    ctx.arc(0, 4, 5, 0, Math.PI * 2);
    ctx.fill();
  } else if (id.indexOf('wall') !== -1) {
    ctx.fillStyle = '#8a5a2b';
    ctx.fillRect(-16, -8, 32, 18);
    ctx.strokeStyle = '#5a3a1a';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-16, 1);
    ctx.lineTo(16, 1);
    ctx.moveTo(-5, -8);
    ctx.lineTo(-5, 10);
    ctx.moveTo(6, -8);
    ctx.lineTo(6, 10);
    ctx.stroke();
  } else if (id.indexOf('bed') !== -1) {
    ctx.fillStyle = '#8a5a2b';
    ctx.fillRect(-16, -2, 32, 12);
    ctx.fillStyle = '#e8ddc0';
    ctx.fillRect(-16, -8, 12, 8);
    ctx.fillStyle = '#2e6f8e';
    ctx.fillRect(-4, -6, 20, 8);
  } else if (id.indexOf('farm') !== -1 || id.indexOf('crop') !== -1) {
    ctx.fillStyle = '#5a3a1a';
    ctx.fillRect(-16, -4, 32, 14);
    ctx.strokeStyle = '#7bc96f';
    ctx.lineWidth = 2;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(i * 6, 2);
      ctx.lineTo(i * 6, -10);
      ctx.stroke();
    }
  } else {
    ctx.fillStyle = '#8a5a2b';
    ctx.fillRect(-14, -10, 28, 20);
    ctx.fillStyle = '#a9743a';
    ctx.fillRect(-14, -10, 28, 5);
    ctx.fillStyle = '#3a2a1a';
    ctx.fillRect(-3, -2, 6, 12);
  }
  ctx.restore();
}

function defaultBuildables() {
  return [
    { id: 'campfire', name: 'Campfire', hp: 60, cost: { wood: 4, stone: 2 }, size: [1, 1], lightRadius: 6, warmthRadius: 4, desc: 'The heart of camp. Light, warmth, and a place to cook.' },
    { id: 'wall', name: 'Palisade Wall', hp: 120, cost: { wood: 6 }, size: [1, 1], blocksMove: true, desc: 'Staked logs that slow the night raids.' },
    { id: 'bedroll', name: 'Bedroll', hp: 30, cost: { hide: 2, fiber: 3 }, size: [1, 1], desc: 'Sleep to dawn and wake with full stamina.' },
    { id: 'workbench', name: 'Workbench', hp: 80, cost: { wood: 8, stone: 4 }, size: [2, 1], desc: 'Unlocks better tools and sturdy gear.' },
    { id: 'farmPlot', name: 'Farm Plot', hp: 40, cost: { wood: 2, fiber: 4 }, size: [2, 2], desc: 'Tilled soil that grows food over days.' },
    { id: 'storage', name: 'Storage Crate', hp: 70, cost: { wood: 6 }, size: [1, 1], desc: 'Adds 20 backpack slots to camp storage.' },
    { id: 'furnace', name: 'Stone Furnace', hp: 100, cost: { stone: 10, clay: 4 }, size: [1, 1], desc: 'Smelts ore into iron and burns coal.' },
    { id: 'spikeTrap', name: 'Spike Trap', hp: 40, cost: { wood: 3, stone: 2 }, size: [1, 1], desc: 'Hidden stakes wound anything that steps on them.' },
    { id: 'watchtower', name: 'Watchtower', hp: 110, cost: { wood: 12, stone: 4 }, size: [1, 1], desc: 'See raids coming before they reach the fire.' },
    { id: 'cookpot', name: 'Cookpot', hp: 50, cost: { iron: 2, stone: 4 }, size: [1, 1], desc: 'Slow meals that restore far more hunger.' },
    { id: 'lantern', name: 'Ember Lantern', hp: 30, cost: { iron: 1, ember: 1 }, size: [1, 1], lightRadius: 5, desc: 'A small steady light that never goes out.' },
    { id: 'well', name: 'Well', hp: 90, cost: { stone: 8, wood: 4 }, size: [1, 1], desc: 'Clean water for cooking, crops, and wounds.' },
  ];
}

