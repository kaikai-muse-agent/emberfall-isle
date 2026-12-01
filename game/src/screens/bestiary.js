// Emberfall Isle — bestiary screen. The in-game creature log: every creature
// on the isle with its real procedural portrait and one true habit line.
// One file, one screen (screens/ pattern). Wired from the title screen,
// the pause screen and the L key (main.js); opened for screenshots with
// ?scene=bestiary&screen=bestiary. The log lists what the game itself
// knows — the portraits are the creatures' own draw() functions, the
// habits are cut from their own desc lines, nothing is staged art.
export const BESTIARY = {
  id: 'bestiary',
  title: 'Bestiary',
  draw(ctx, W, H, state, t) {
    const defs = (state && state.creaturesDef) || {};
    const ids = Object.keys(defs);
    const seen = (state && state.creaturesSeen) || 0;
    ctx.fillStyle = 'rgba(10,14,28,0.88)';
    ctx.fillRect(0, 0, W, H);
    const pw = 1120, ph = 600, px = (W - pw) / 2, py = (H - ph) / 2;
    ctx.fillStyle = '#1a2233';
    ctx.fillRect(px, py, pw, ph);
    ctx.strokeStyle = '#ffd23e';
    ctx.lineWidth = 2;
    ctx.strokeRect(px, py, pw, ph);
    // Header.
    ctx.fillStyle = '#ffd23e';
    ctx.font = 'bold 34px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('BESTIARY', px + 32, py + 52);
    ctx.fillStyle = '#e8e0c8';
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(ids.length + ' CREATURES LOGGED', px + pw - 32, py + 50);
    ctx.fillStyle = '#c9b98a';
    ctx.font = 'italic 14px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('Every shape on the isle — and how it hunts.', px + 32, py + 78);
    // Grid: 4 columns x 3 rows of large portraits + one habit line each.
    const cols = 4, cw = 260, ch = 140, gap = 12;
    const gx0 = px + (pw - (cols * cw + (cols - 1) * gap)) / 2;
    const gy0 = py + 96;
    ids.forEach((id, i) => {
      const def = defs[id];
      const col = i % cols, row = Math.floor(i / cols);
      const x = gx0 + col * (cw + gap), y = gy0 + row * (ch + gap);
      ctx.fillStyle = 'rgba(255,210,62,0.07)';
      ctx.fillRect(x, y, cw, ch);
      ctx.strokeStyle = 'rgba(216,201,163,0.4)';
      ctx.lineWidth = 1;
      ctx.strokeRect(x, y, cw, ch);
      // Living portrait: the creature's own draw(), scaled up and clipped
      // to its cell — the golem's own draw carries a boss bar above its
      // head, which must not bleed into the cell above.
      if (def && def.draw) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(x, y, cw, ch);
        ctx.clip();
        ctx.translate(x + cw / 2, y + 62);
        ctx.scale(1.9, 1.9);
        def.draw(ctx, 0, 0, t, 'patrol');
        ctx.restore();
      }
      ctx.fillStyle = '#e8e0c8';
      ctx.font = 'bold 15px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(def && def.name ? def.name : id, x + cw / 2, y + 110);
      ctx.fillStyle = '#c9b98a';
      ctx.font = 'italic 13px sans-serif';
      ctx.fillText(HABITS[id] || '', x + cw / 2, y + 132);
      ctx.textAlign = 'left';
    });
    // Footer: how many the player has actually met in the wild.
    ctx.fillStyle = '#8a93a8';
    ctx.font = '14px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('Met in the wild: ' + seen + ' / ' + ids.length + '   ·   Press L anywhere to open this log · Esc to close.', px + 32, py + ph - 18);
    ctx.textAlign = 'left';
  },
};

// One habit line per creature, at most four words, cut from its own desc:
// rabbit bolts, deer startles, boar charges when cornered, wolf packs,
// bear angers slow, bat echoes, spider snares, slime seals, wisp flares,
// crawler feels vibration, stalker smells, golem guards the mine.
const HABITS = {
  rabbit: 'flees at once',
  deer: 'flees loud noises',
  boar: 'charges when cornered',
  wolf: 'hunts in packs',
  bear: 'slow to anger',
  caveBat: 'hunts by echo',
  spider: 'silk traps, sharp bite',
  slime: 'oozes, seals wounds',
  emberWisp: 'flares when approached',
  caveCrawler: 'hunts by vibration',
  nightStalker: 'hunts by scent',
  emberGolem: 'guards the old mine',
};
