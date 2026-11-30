// Emberfall Isle — tech tree screen. Upgrade paths from campfire to beacon.
export const TECHTREE = {
  id: 'techtree',
  title: 'Camp Upgrades',
  buttons: [
    { label: 'Close', action: 'resume' },
    { label: 'Upgrade Selected', action: 'upgrade-selected' },
  ],
  draw(ctx, W, H, state, t) {
    const s = state || {};
    const ups = s.upgrades || defaultUpgrades();
    const sel = typeof s.selectedUpgrade === 'number' ? s.selectedUpgrade : 0;
    ctx.fillStyle = 'rgba(10,14,28,0.72)';
    ctx.fillRect(0, 0, W, H);
    const pw = 720;
    const ph = 500;
    const px = (W - pw) / 2;
    const py = (H - ph) / 2;
    drawPanel(ctx, px, py, pw, ph);
    ctx.fillStyle = '#ffb347';
    ctx.font = 'bold 30px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText('CAMP UPGRADES', px + 28, py + 46);
    ctx.fillStyle = '#d8c9a3';
    ctx.font = '16px Georgia, serif';
    ctx.textAlign = 'right';
    ctx.fillText(ups.length + ' upgrade lines', px + pw - 28, py + 42);
    ctx.textAlign = 'left';

    // Nodes in a 4x3 grid with connector lines.
    const cols = 4;
    const cw = 152;
    const ch = 96;
    const gap = 14;
    const gx = px + 28;
    const gy = py + 70;
    const centers = [];
    ups.slice(0, 12).forEach((u, i) => {
      const bx = gx + (i % cols) * (cw + gap);
      const by = gy + Math.floor(i / cols) * (ch + gap);
      centers.push([bx + cw / 2, by + ch / 2]);
    });
    // Connectors: each node links to the one after it in its row.
    ctx.strokeStyle = 'rgba(216,201,163,0.4)';
    ctx.lineWidth = 2;
    centers.forEach((c, i) => {
      if (i % cols !== cols - 1 && centers[i + 1]) {
        ctx.beginPath();
        ctx.moveTo(c[0], c[1]);
        ctx.lineTo(centers[i + 1][0], centers[i + 1][1]);
        ctx.stroke();
      }
    });
    ups.slice(0, 12).forEach((u, i) => {
      const bx = gx + (i % cols) * (cw + gap);
      const by = gy + Math.floor(i / cols) * (ch + gap);
      const lvl = u.level || 0;
      const maxed = lvl >= (u.maxLevel || 3);
      ctx.fillStyle = i === sel ? 'rgba(255,179,71,0.2)' : 'rgba(255,255,255,0.05)';
      ctx.fillRect(bx, by, cw, ch);
      ctx.strokeStyle = maxed ? '#7bc96f' : (i === sel ? '#ffb347' : 'rgba(216,201,163,0.45)');
      ctx.lineWidth = i === sel ? 2.5 : 1.5;
      ctx.strokeRect(bx, by, cw, ch);
      ctx.textAlign = 'center';
      ctx.fillStyle = '#f2e8d5';
      ctx.font = 'bold 15px Georgia, serif';
      ctx.fillText(u.name, bx + cw / 2, by + 26);
      ctx.fillStyle = '#b8a888';
      ctx.font = '13px Georgia, serif';
      ctx.fillText(levelText(u), bx + cw / 2, by + 48);
      // Level pips.
      const max = u.maxLevel || 3;
      for (let p = 0; p < max; p++) {
        const pipX = bx + cw / 2 - (max * 18) / 2 + p * 18 + 6;
        ctx.fillStyle = p < lvl ? '#ff9a2e' : 'rgba(255,255,255,0.18)';
        ctx.beginPath();
        ctx.arc(pipX, by + 68, 6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = maxed ? '#7bc96f' : '#ffe08a';
      ctx.font = 'bold 12px Georgia, serif';
      ctx.fillText(maxed ? 'MAXED' : 'Lv ' + (lvl + 1) + ' cost: ' + costText(u), bx + cw / 2, by + 88);
      ctx.textAlign = 'left';
    });
    // Detail.
    const u = ups[sel] || ups[0];
    const dy = gy + 3 * (ch + gap) + 12;
    ctx.fillStyle = '#e8ddc0';
    ctx.font = '15px Georgia, serif';
    if (u) {
      ctx.fillText(u.desc || '', px + 28, dy);
      ctx.fillStyle = '#b8a888';
      ctx.font = '14px Georgia, serif';
      ctx.fillText('Effect: ' + (u.effect || '—'), px + 28, dy + 22);
    }
    // Buttons.
    const bw = 190;
    const bh = 40;
    TECHTREE.buttons.forEach((b, i) => {
      const bx = px + pw - (bw + 16) * (TECHTREE.buttons.length - i);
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

function levelText(u) {
  return 'Level ' + (u.level || 0) + ' / ' + (u.maxLevel || 3);
}

function costText(u) {
  const c = u.cost || {};
  const keys = Object.keys(c);
  return keys.length ? keys.map((k) => c[k] + ' ' + k).join(' + ') : 'free';
}

function defaultUpgrades() {
  return [
    { id: 'firepit', name: 'Firepit', level: 0, maxLevel: 3, cost: { wood: 6, stone: 4 }, effect: 'Bigger fire: more light, warmth and cooking speed', desc: 'Deepen the pit and feed it well.' },
    { id: 'walls', name: 'Walls', level: 0, maxLevel: 3, cost: { wood: 10 }, effect: 'Stronger palisade, more hit points', desc: 'Thicker logs, deeper stakes.' },
    { id: 'farm', name: 'Farm', level: 0, maxLevel: 3, cost: { wood: 4, fiber: 6 }, effect: 'More plots, faster harvests', desc: 'Rich soil feeds the camp.' },
    { id: 'storage', name: 'Storage', level: 0, maxLevel: 3, cost: { wood: 8 }, effect: '+20 camp storage slots per level', desc: 'Room for every gathered thing.' },
    { id: 'forge', name: 'Forge', level: 0, maxLevel: 3, cost: { stone: 8, iron: 4 }, effect: 'Unlocks iron tools and better weapons', desc: 'Hot iron, honest work.' },
    { id: 'kitchen', name: 'Kitchen', level: 0, maxLevel: 3, cost: { wood: 6, clay: 4 }, effect: 'Cooked meals restore more hunger', desc: 'A real hearth for real meals.' },
    { id: 'tannery', name: 'Tannery', level: 0, maxLevel: 3, cost: { hide: 4, wood: 4 }, effect: 'Turn hides into warm armor', desc: 'Cured leather, stitched strong.' },
    { id: 'alchemy', name: 'Alchemy', level: 0, maxLevel: 3, cost: { herb: 6, ember: 2 }, effect: 'Brew tonics and ember salves', desc: 'Old island knowledge in a bottle.' },
    { id: 'beacon', name: 'Beacon', level: 0, maxLevel: 3, cost: { iron: 6, ember: 4 }, effect: 'Light the beacon to call the rescue ship', desc: 'The way off this isle.' },
    { id: 'traps', name: 'Traps', level: 0, maxLevel: 3, cost: { wood: 6, stone: 4 }, effect: 'Deadlier traps around camp', desc: 'The night will regret visiting.' },
    { id: 'bedding', name: 'Bedding', level: 0, maxLevel: 3, cost: { hide: 4, fiber: 6 }, effect: 'Sleep restores more health and stamina', desc: 'Soft furs, deep sleep.' },
    { id: 'well', name: 'Well', level: 0, maxLevel: 3, cost: { stone: 10, wood: 6 }, effect: 'Fresh water every morning', desc: 'Cold, clean, and always there.' },
  ];
}

