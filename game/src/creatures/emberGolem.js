// Emberfall Isle — Ember Golem. Boss Two. A walking furnace of cracked stone.
// It wakes when the island's heart-fire is disturbed, and it does not stop.
export const EMBER_GOLEM = {
  id: 'emberGolem',
  name: 'Ember Golem',
  kind: 'boss',
  hp: 600,
  speed: 70,
  damage: 38,
  aggroRange: 260,
  drop: { golemCore: 1, ember: 8, iron: 6 },
  hostile: true,
  nocturnal: false,
  desc: 'Boss Two: a two-storey giant of scorched basalt, its cracks full of living fire. Bring a full camp, or do not wake it.',
  draw(ctx, x, y, t, state) {
    // Boss drawn at 2x scale inside the 48px cell, per contract.
    const stomp = state === 'chase' ? Math.abs(Math.sin(t * 4)) * 3 : Math.sin(t * 1.4) * 1;
    const pulse = 0.8 + Math.sin(t * 3.5) * 0.2;
    ctx.save();
    ctx.translate(x, y - stomp);
    ctx.scale(2, 2);
    if (state === 'dead') { ctx.globalAlpha = 0.4; ctx.rotate(0.2); }
    if (state === 'sleep') ctx.globalAlpha = 0.75;
    // heavy shadow
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.beginPath(); ctx.ellipse(0, 22, 18, 5, 0, 0, Math.PI * 2); ctx.fill();
    // legs: thick stone pillars
    ctx.fillStyle = '#4a3a32'; ctx.strokeStyle = '#241a14'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.roundRect(-11, 8, 8, 14, 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(3, 8, 8, 14, 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#6b5a4a';
    ctx.beginPath(); ctx.roundRect(-11, 8, 8, 4, 2); ctx.fill();
    ctx.beginPath(); ctx.roundRect(3, 8, 8, 4, 2); ctx.fill();
    // torso: cracked basalt slab, fire glowing through the cracks
    ctx.fillStyle = '#5d4a3e';
    ctx.beginPath(); ctx.roundRect(-14, -10, 28, 20, 4); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = `rgba(255,122,26,${pulse})`; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-8, -10); ctx.lineTo(-4, -2); ctx.lineTo(-9, 6); ctx.lineTo(-5, 10); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(6, -10); ctx.lineTo(9, -1); ctx.lineTo(4, 5); ctx.lineTo(8, 10); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(-6, 1); ctx.lineTo(2, -1); ctx.lineTo(14, 0); ctx.stroke();
    // glowing core in the chest
    const core = ctx.createRadialGradient(0, 0, 1, 0, 0, 7);
    core.addColorStop(0, '#ffd23c');
    core.addColorStop(0.5, '#ff7a1a');
    core.addColorStop(1, 'rgba(255,90,31,0)');
    ctx.fillStyle = core;
    ctx.beginPath(); ctx.arc(0, 0, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ff9a2e';
    ctx.beginPath(); ctx.arc(0, 0, 3, 0, Math.PI * 2); ctx.fill();
    // massive arms with ember fists
    ctx.fillStyle = '#4a3a32';
    ctx.beginPath(); ctx.roundRect(-21, -9, 7, 17, 3); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(14, -9, 7, 17, 3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ff7a1a';
    ctx.beginPath(); ctx.arc(-17.5, 10, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(17.5, 10, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffd23c';
    ctx.beginPath(); ctx.arc(-17.5, 10, 2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(17.5, 10, 2, 0, Math.PI * 2); ctx.fill();
    // head: small, square, burning eyes
    ctx.fillStyle = '#5d4a3e';
    ctx.beginPath(); ctx.roundRect(-7, -21, 14, 11, 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#2a1c14';
    ctx.beginPath(); ctx.roundRect(-5, -19, 10, 3, 1); ctx.fill();
    ctx.fillStyle = '#ff5a1f';
    ctx.beginPath(); ctx.arc(-3, -15.5, 1.6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(3, -15.5, 1.6, 0, Math.PI * 2); ctx.fill();
    // stone crown horns
    ctx.fillStyle = '#8d8d94';
    ctx.beginPath(); ctx.moveTo(-7, -20); ctx.lineTo(-11, -26); ctx.lineTo(-4, -21); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(7, -20); ctx.lineTo(11, -26); ctx.lineTo(4, -21); ctx.closePath(); ctx.fill();
    // embers drifting off the body
    ctx.fillStyle = '#ff9a2e';
    for (let i = 0; i < 3; i++) {
      const ey = -14 - ((t * 8 + i * 7) % 14);
      ctx.globalAlpha = 0.8;
      ctx.beginPath(); ctx.arc(-10 + i * 10, ey, 1.3, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.restore();
    // boss health bar drawn above, in world space
    ctx.save();
    ctx.translate(x, y - 52);
    ctx.fillStyle = 'rgba(16,22,38,0.85)';
    ctx.fillRect(-24, -5, 48, 7);
    ctx.strokeStyle = '#d8c9a3'; ctx.lineWidth = 1; ctx.strokeRect(-24, -5, 48, 7);
    ctx.fillStyle = '#e5484d'; ctx.fillRect(-23, -4, 46, 5);
    ctx.fillStyle = '#fff'; ctx.font = 'bold 8px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('EMBER GOLEM', 0, -9);
    ctx.restore();
  },
};

