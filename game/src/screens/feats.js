// Emberfall Isle — feats screen. 16 achievements with earned / locked states.
export const FEATS = {
  id: 'feats',
  title: 'Feats',
  buttons: [
    { label: 'Back', action: 'back' },
  ],
  draw(ctx, W, H, state, t) {
    const s = state || {};
    const feats = s.feats || defaultFeats();
    const earned = s.earnedFeats || [];
    const sel = typeof s.selectedFeat === 'number' ? s.selectedFeat : 0;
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
    ctx.fillText('FEATS', px + 28, py + 46);
    ctx.fillStyle = '#d8c9a3';
    ctx.font = '16px Georgia, serif';
    ctx.textAlign = 'right';
    ctx.fillText(earned.length + ' / ' + feats.length + ' earned', px + pw - 28, py + 42);
    ctx.textAlign = 'left';

    // Grid 4x4.
    const cols = 4;
    const cw = 150;
    const ch = 88;
    const gap = 12;
    const gx = px + 28;
    const gy = py + 66;
    feats.slice(0, 16).forEach((f, i) => {
      const bx = gx + (i % cols) * (cw + gap);
      const by = gy + Math.floor(i / cols) * (ch + gap);
      const got = earned.indexOf(f.id) !== -1;
      ctx.fillStyle = i === sel ? 'rgba(255,179,71,0.2)' : 'rgba(255,255,255,0.05)';
      ctx.fillRect(bx, by, cw, ch);
      ctx.strokeStyle = got ? '#7bc96f' : (i === sel ? '#ffb347' : 'rgba(216,201,163,0.4)');
      ctx.lineWidth = got || i === sel ? 2 : 1;
      ctx.strokeRect(bx, by, cw, ch);
      ctx.textAlign = 'center';
      ctx.font = '26px Georgia, serif';
      ctx.fillStyle = got ? '#ffe08a' : '#5a5a55';
      ctx.fillText(got ? (f.icon || '★') : '?', bx + cw / 2, by + 34);
      ctx.fillStyle = got ? '#f2e8d5' : '#8a8578';
      ctx.font = 'bold 13px Georgia, serif';
      const name = f.name.length > 18 ? f.name.slice(0, 17) + '…' : f.name;
      ctx.fillText(name, bx + cw / 2, by + 58);
      ctx.fillStyle = got ? '#7bc96f' : '#6a655c';
      ctx.font = '12px Georgia, serif';
      ctx.fillText(got ? 'EARNED' : 'LOCKED', bx + cw / 2, by + 76);
      ctx.textAlign = 'left';
    });
    // Detail.
    const f = feats[sel] || feats[0];
    const dy = gy + 4 * (ch + gap) + 10;
    ctx.fillStyle = '#e8ddc0';
    ctx.font = '15px Georgia, serif';
    if (f) {
      ctx.fillText(f.name + ' — ' + (f.desc || ''), px + 28, dy);
      ctx.fillStyle = '#b8a888';
      ctx.font = '14px Georgia, serif';
      const got = earned.indexOf(f.id) !== -1;
      ctx.fillText(got ? 'Earned. The isle remembers this.' : 'Not yet earned. Keep playing.', px + 28, dy + 22);
    }
    // Back button.
    const bw = 150;
    const bh = 40;
    const bx = px + pw - bw - 16;
    const by = py + ph - bh - 16;
    ctx.fillStyle = 'rgba(16,22,38,0.9)';
    ctx.fillRect(bx, by, bw, bh);
    ctx.strokeStyle = '#d8c9a3';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(bx, by, bw, bh);
    ctx.fillStyle = '#f2e8d5';
    ctx.font = 'bold 16px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('Back', bx + bw / 2, by + 26);
    ctx.textAlign = 'left';
  },
};

function drawPanel(ctx, x, y, w, h) {
  ctx.fillStyle = 'rgba(16,22,38,0.92)';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#d8c9a3';
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);
}

function defaultFeats() {
  return [
    { id: 'first-flame', name: 'First Flame', icon: '🔥', desc: 'Light your first campfire.' },
    { id: 'first-night', name: 'First Night', icon: '🌙', desc: 'Survive Night 1.' },
    { id: 'gatherer', name: 'Gatherer', icon: '🌿', desc: 'Gather 100 resources.' },
    { id: 'hunter', name: 'Hunter', icon: '🏹', desc: 'Defeat 10 creatures.' },
    { id: 'builder', name: 'Builder', icon: '🔨', desc: 'Raise 6 structures.' },
    { id: 'cook', name: 'Camp Cook', icon: '🍲', desc: 'Cook 10 meals.' },
    { id: 'farmer', name: 'Farmer', icon: '🌾', desc: 'Harvest your first crop.' },
    { id: 'smith', name: 'Smith', icon: '⚒️', desc: 'Forge your first iron tool.' },
    { id: 'stalker-slayer', name: 'Stalker Slayer', icon: '🗡️', desc: 'Drive off the Night Stalker.' },
    { id: 'golem-bane', name: 'Golem Bane', icon: '🪨', desc: 'Defeat the Ember Golem.' },
    { id: 'seven-nights', name: 'Seven Nights', icon: '⭐', desc: 'Survive all seven nights.' },
    { id: 'beacon-lit', name: 'Beacon Lit', icon: '🗼', desc: 'Light the rescue beacon.' },
    { id: 'full-belly', name: 'Full Belly', icon: '🍖', desc: 'Keep hunger full for a whole day.' },
    { id: 'warm-heart', name: 'Warm Heart', icon: '❤️', desc: 'Never let warmth drop below half.' },
    { id: 'endless-ten', name: 'Endless Ten', icon: '♾️', desc: 'Reach Night 10 in Endless mode.' },
    { id: 'master-survivor', name: 'Master Survivor', icon: '👑', desc: 'Earn every other feat.' },
  ];
}

