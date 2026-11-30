// Emberfall Isle — how to play screen. Controls, loop, survival rules.
export const HOWTO = {
  id: 'howto',
  title: 'How to Play',
  buttons: [
    { label: 'Back to Title', action: 'title' },
    { label: 'Start Game', action: 'new-game' },
  ],
  draw(ctx, W, H, state, t) {
    const cx = W / 2;
    ctx.fillStyle = '#101a33';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#6fae4e';
    ctx.fillRect(0, H - 90, W, 90);
    ctx.fillStyle = '#4c8a38';
    for (let i = 0; i < 24; i++) {
      const gx = (i * 97.3) % W;
      ctx.fillRect(gx, H - 96, 3, 10);
    }
    drawPanel(ctx, 60, 40, W - 120, H - 160);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffb347';
    ctx.font = 'bold 40px Georgia, serif';
    ctx.fillText('HOW TO PLAY', cx, 96);
    ctx.fillStyle = '#d8c9a3';
    ctx.font = '17px Georgia, serif';
    ctx.fillText('Ash must keep the fire lit for seven nights.', cx, 126);

    const sections = [
      {
        head: 'MOVE & ACT',
        lines: [
          'WASD / Arrow keys — walk the island',
          'E — gather, chop, mine, pick up',
          'Space — swing axe / attack',
          '1-5 — hotbar slots, Tab — backpack',
        ],
      },
      {
        head: 'STAY ALIVE',
        lines: [
          'Health, Hunger, Stamina, Warmth — watch all four bars',
          'Eat cooked food, rest by the fire, stay warm at night',
          'Cold nights drain warmth; the dark hides the Stalker',
        ],
      },
      {
        head: 'BUILD & GROW',
        lines: [
          'Gather wood, stone, fiber — raise walls and a firepit',
          'Craft tools at the workbench, cook at the cookpot',
          'Spend camp upgrades to unlock farms, forge and traps',
          'Survive Night 7 to win — then keep going in Endless mode',
        ],
      },
    ];
    let y = 168;
    sections.forEach((s) => {
      ctx.textAlign = 'left';
      ctx.fillStyle = '#ff9a2e';
      ctx.font = 'bold 19px Georgia, serif';
      ctx.fillText(s.head, 110, y);
      y += 26;
      ctx.fillStyle = '#e8ddc0';
      ctx.font = '16px Georgia, serif';
      s.lines.forEach((ln) => {
        ctx.fillText('•  ' + ln, 130, y);
        y += 24;
      });
      y += 14;
    });
    // Tip strip.
    ctx.fillStyle = 'rgba(255,154,46,0.14)';
    ctx.fillRect(110, y + 4, W - 220, 44);
    ctx.strokeStyle = '#ff9a2e';
    ctx.strokeRect(110, y + 4, W - 220, 44);
    ctx.fillStyle = '#ffe08a';
    ctx.font = 'italic 16px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('Tip: the Night Stalker hunts by sound — crouch to move quiet.', cx, y + 32);
    // Buttons.
    const bw = 220;
    const bh = 46;
    HOWTO.buttons.forEach((b, i) => {
      const bx = cx - bw - 12 + i * (bw + 24);
      const by = H - 104;
      ctx.fillStyle = 'rgba(16,22,38,0.82)';
      ctx.fillRect(bx, by, bw, bh);
      ctx.strokeStyle = '#d8c9a3';
      ctx.lineWidth = 2;
      ctx.strokeRect(bx, by, bw, bh);
      ctx.fillStyle = '#f2e8d5';
      ctx.font = 'bold 19px Georgia, serif';
      ctx.fillText(b.label, bx + bw / 2, by + 30);
    });
  },
};

function drawPanel(ctx, x, y, w, h) {
  ctx.fillStyle = 'rgba(16,22,38,0.82)';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#d8c9a3';
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);
  ctx.strokeStyle = 'rgba(216,201,163,0.35)';
  ctx.lineWidth = 1;
  ctx.strokeRect(x + 6, y + 6, w - 12, h - 12);
}

