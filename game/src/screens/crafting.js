// Emberfall Isle — crafting screen. Recipe list with station filter + cost check.
export const CRAFTING = {
  id: 'crafting',
  title: 'Crafting',
  buttons: [
    { label: 'Close', action: 'resume' },
    { label: 'Craft Selected', action: 'craft-selected' },
  ],
  draw(ctx, W, H, state, t) {
    const s = state || {};
    const recipes = s.recipes || defaultRecipes();
    const inv = s.inventory || [];
    const sel = typeof s.selectedRecipe === 'number' ? s.selectedRecipe : 0;
    const station = s.station || 'hand';
    ctx.fillStyle = 'rgba(10,14,28,0.72)';
    ctx.fillRect(0, 0, W, H);
    const pw = 680;
    const ph = 500;
    const px = (W - pw) / 2;
    const py = (H - ph) / 2;
    drawPanel(ctx, px, py, pw, ph);
    ctx.fillStyle = '#ffb347';
    ctx.font = 'bold 30px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText('CRAFTING', px + 28, py + 46);
    ctx.fillStyle = '#d8c9a3';
    ctx.font = '16px Georgia, serif';
    ctx.textAlign = 'right';
    ctx.fillText('Station: ' + stationName(station), px + pw - 28, py + 42);
    ctx.textAlign = 'left';

    // Station tabs.
    const tabs = ['hand', 'workbench', 'furnace', 'cookpot'];
    tabs.forEach((tab, i) => {
      const tx = px + 28 + i * 132;
      const ty = py + 62;
      const active = tab === station;
      ctx.fillStyle = active ? 'rgba(255,154,46,0.3)' : 'rgba(255,255,255,0.06)';
      ctx.fillRect(tx, ty, 122, 30);
      ctx.strokeStyle = active ? '#ffb347' : 'rgba(216,201,163,0.5)';
      ctx.lineWidth = active ? 2 : 1;
      ctx.strokeRect(tx, ty, 122, 30);
      ctx.fillStyle = active ? '#ffe08a' : '#e8ddc0';
      ctx.font = '14px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(stationName(tab), tx + 61, ty + 20);
    });
    ctx.textAlign = 'left';

    // Recipe rows.
    const listY = py + 108;
    const rowH = 52;
    const shown = recipes.slice(0, 6);
    shown.forEach((r, i) => {
      const ry = listY + i * (rowH + 6);
      const can = canCraft(r, inv);
      ctx.fillStyle = i === sel ? 'rgba(255,179,71,0.18)' : 'rgba(255,255,255,0.05)';
      ctx.fillRect(px + 28, ry, pw - 56, rowH);
      ctx.strokeStyle = i === sel ? '#ffb347' : 'rgba(216,201,163,0.35)';
      ctx.lineWidth = i === sel ? 2 : 1;
      ctx.strokeRect(px + 28, ry, pw - 56, rowH);
      ctx.fillStyle = can ? '#f2e8d5' : '#8a8578';
      ctx.font = 'bold 17px Georgia, serif';
      ctx.fillText(r.name, px + 44, ry + 22);
      ctx.fillStyle = '#b8a888';
      ctx.font = '14px Georgia, serif';
      ctx.fillText(costText(r), px + 44, ry + 42);
      ctx.textAlign = 'right';
      ctx.fillStyle = can ? '#7bc96f' : '#e5484d';
      ctx.font = 'bold 14px Georgia, serif';
      ctx.fillText(can ? 'CAN CRAFT' : 'MISSING', px + pw - 44, ry + 30);
      ctx.textAlign = 'left';
    });
    // Detail line.
    const r = shown[sel] || shown[0];
    const dy = listY + 6 * (rowH + 6) + 6;
    ctx.fillStyle = '#e8ddc0';
    ctx.font = '15px Georgia, serif';
    if (r) {
      ctx.fillText(r.desc || '', px + 28, dy);
      ctx.fillStyle = '#b8a888';
      ctx.font = '14px Georgia, serif';
      ctx.fillText('Time: ' + (r.timeSec || 2) + 's   Output: ' + (r.output ? r.output.n + ' x ' + r.output.id : '—'), px + 28, dy + 22);
    }
    // Buttons.
    const bw = 170;
    const bh = 40;
    CRAFTING.buttons.forEach((b, i) => {
      const bx = px + pw - (bw + 16) * (CRAFTING.buttons.length - i);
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

function stationName(s) {
  return { hand: 'By Hand', workbench: 'Workbench', furnace: 'Furnace', cookpot: 'Cookpot', forge: 'Forge', tannery: 'Tannery', alchemy: 'Alchemy' }[s] || s;
}

function countOf(inv, id) {
  const it = inv.find((x) => x.id === id);
  return it ? it.n || 1 : 0;
}

function canCraft(r, inv) {
  const inputs = r.inputs || {};
  return Object.keys(inputs).every((k) => countOf(inv, k) >= inputs[k]);
}

function costText(r) {
  const inputs = r.inputs || {};
  return Object.keys(inputs).map((k) => inputs[k] + ' ' + k).join('  +  ');
}

function defaultRecipes() {
  return [
    { id: 'torch', name: 'Ember Torch', station: 'hand', inputs: { wood: 1, fiber: 1 }, output: { id: 'torch', n: 1 }, timeSec: 2, desc: 'A wrapped stick that burns steady and long.' },
    { id: 'stoneAxe', name: 'Stone Axe', station: 'hand', inputs: { wood: 2, stone: 2 }, output: { id: 'stoneAxe', n: 1 }, timeSec: 4, desc: 'Chops faster, gathers more from every tree.' },
    { id: 'bandage', name: 'Herb Bandage', station: 'hand', inputs: { herb: 2, fiber: 1 }, output: { id: 'bandage', n: 1 }, timeSec: 3, desc: 'Stops bleeding, restores a little health.' },
    { id: 'roast-meat', name: 'Roast Meat', station: 'cookpot', inputs: { meat: 1, wood: 1 }, output: { id: 'roast-meat', n: 1 }, timeSec: 6, desc: 'Hot, filling, and safe to eat after dark.' },
    { id: 'iron-nails', name: 'Iron Nails', station: 'furnace', inputs: { iron: 1, coal: 1 }, output: { id: 'iron-nails', n: 4 }, timeSec: 8, desc: 'Nails hold walls together through the raids.' },
    { id: 'hide-cloak', name: 'Hide Cloak', station: 'workbench', inputs: { hide: 3, fiber: 2 }, output: { id: 'hide-cloak', n: 1 }, timeSec: 10, desc: 'Warmth for cold nights, quiet for the hunt.' },
  ];
}

