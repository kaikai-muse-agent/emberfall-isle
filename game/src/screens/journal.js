// Emberfall Isle — journal screen. Log of days, events, creatures met, tips.
export const JOURNAL = {
  id: 'journal',
  title: 'Journal',
  buttons: [
    { label: 'Close', action: 'resume' },
  ],
  draw(ctx, W, H, state, t) {
    const s = state || {};
    const entries = s.journal || defaultEntries();
    const sel = typeof s.selectedEntry === 'number' ? s.selectedEntry : entries.length - 1;
    ctx.fillStyle = 'rgba(10,14,28,0.72)';
    ctx.fillRect(0, 0, W, H);
    const pw = 680;
    const ph = 500;
    const px = (W - pw) / 2;
    const py = (H - ph) / 2;
    // Journal paper.
    ctx.fillStyle = '#efe3c2';
    ctx.fillRect(px, py, pw, ph);
    ctx.strokeStyle = '#8a6f3f';
    ctx.lineWidth = 3;
    ctx.strokeRect(px, py, pw, ph);
    // Ruled lines.
    ctx.strokeStyle = 'rgba(138,111,63,0.25)';
    ctx.lineWidth = 1;
    for (let y = py + 96; y < py + ph - 70; y += 28) {
      ctx.beginPath();
      ctx.moveTo(px + 24, y);
      ctx.lineTo(px + pw - 24, y);
      ctx.stroke();
    }
    ctx.fillStyle = '#3a2a1a';
    ctx.font = 'bold 30px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText('ASH’S JOURNAL', px + 28, py + 48);
    ctx.fillStyle = '#6a5230';
    ctx.font = 'italic 15px Georgia, serif';
    ctx.fillText('Emberfall Isle — written by firelight.', px + 28, py + 74);

    // Entry list (left column).
    const listX = px + 28;
    const listW = 220;
    const shown = entries.slice(-8);
    shown.forEach((e, i) => {
      const ey = py + 108 + i * 34;
      const realIdx = entries.length - shown.length + i;
      const active = realIdx === sel;
      if (active) {
        ctx.fillStyle = 'rgba(255,154,46,0.25)';
        ctx.fillRect(listX - 6, ey - 20, listW, 28);
      }
      ctx.fillStyle = active ? '#8a4a00' : '#5a4630';
      ctx.font = (active ? 'bold ' : '') + '15px Georgia, serif';
      ctx.fillText('Day ' + (e.day || '?') + ' — ' + e.title, listX, ey);
    });
    // Divider.
    ctx.strokeStyle = 'rgba(138,111,63,0.5)';
    ctx.beginPath();
    ctx.moveTo(px + 268, py + 96);
    ctx.lineTo(px + 268, py + ph - 70);
    ctx.stroke();
    // Selected entry body (right column).
    const e = entries[sel] || entries[entries.length - 1];
    if (e) {
      ctx.fillStyle = '#3a2a1a';
      ctx.font = 'bold 18px Georgia, serif';
      ctx.fillText('Day ' + e.day + ' — ' + e.title, px + 288, py + 116);
      ctx.fillStyle = '#4a3a28';
      ctx.font = '16px Georgia, serif';
      const words = wrapText(ctx, e.text || '', pw - 340);
      words.forEach((ln, i) => {
        ctx.fillText(ln, px + 288, py + 148 + i * 26);
      });
    }
    // Bestiary footer.
    const seen = s.creaturesSeen || 0;
    ctx.fillStyle = '#6a5230';
    ctx.font = 'italic 14px Georgia, serif';
    ctx.fillText('Creatures recorded: ' + seen + ' of 10   ·   Nights survived: ' + (s.nightsSurvived || 0), px + 28, py + ph - 76);
    // Close button.
    const bw = 150;
    const bh = 40;
    const bx = px + pw - bw - 16;
    const by = py + ph - bh - 16;
    ctx.fillStyle = '#3a2a1a';
    ctx.fillRect(bx, by, bw, bh);
    ctx.strokeStyle = '#8a6f3f';
    ctx.lineWidth = 2;
    ctx.strokeRect(bx, by, bw, bh);
    ctx.fillStyle = '#efe3c2';
    ctx.font = 'bold 16px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('Close', bx + bw / 2, by + 26);
    ctx.textAlign = 'left';
  },
};

function wrapText(ctx, text, maxW) {
  const words = String(text).split(' ');
  const lines = [];
  let cur = '';
  words.forEach((w) => {
    const test = cur ? cur + ' ' + w : w;
    if (ctx.measureText(test).width > maxW && cur) {
      lines.push(cur);
      cur = w;
    } else {
      cur = test;
    }
  });
  if (cur) lines.push(cur);
  return lines;
}

function defaultEntries() {
  return [
    { day: 1, title: 'The Shore', text: 'Woke on black sand with the ship gone. The fire on the hill still burns. I will make camp there.' },
    { day: 1, title: 'First Fire', text: 'Wood, stone, and a spark. The flame keeps the cold and the dark at arm’s length.' },
    { day: 2, title: 'Tracks', text: 'Something large walked the beach last night. Three toes, deep prints. It hunts after dark.' },
    { day: 3, title: 'The Stalker', text: 'Eyes in the trees. It watches, it waits. It does not like the light.' },
    { day: 4, title: 'Ember Golem', text: 'A walking rock with a burning heart guards the old mine. Iron lies beyond it.' },
  ];
}
