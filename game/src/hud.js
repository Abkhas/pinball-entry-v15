// BLUENOTE HUD. The score, the ball, the tempo multiplier, the five-rung
// ladder pill, and the fairness pill — all drawn over the top of the table
// so the player always sees what the next rung is and that the riff survives
// a drain. The banner names big moments in the middle of the table.
import { GAME_W, HUD_H } from './constants.js';
import { PALETTE as P } from './palette.js';
import { nextRung } from './modes.js';

function fmt(n) {
  return n.toLocaleString('en-US');
}

export function drawHud(ctx, g) {
  // Top bar.
  ctx.fillStyle = 'rgba(6, 10, 34, 0.92)';
  ctx.fillRect(0, 0, GAME_W, HUD_H);
  ctx.fillStyle = P.brass;
  ctx.fillRect(0, HUD_H - 3, GAME_W, 3);

  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillStyle = P.cream;
  ctx.font = 'bold 13px system-ui, sans-serif';
  ctx.fillText('SCORE', 20, 18);
  ctx.font = 'bold 30px system-ui, sans-serif';
  ctx.fillStyle = P.brassBright;
  ctx.fillText(fmt(g.scoring.score), 20, 48);

  // Tempo multiplier: the tempo the player sets, up on aimed shots, down
  // only on a whiff.
  ctx.textAlign = 'center';
  ctx.font = 'bold 13px system-ui, sans-serif';
  ctx.fillStyle = P.cream;
  ctx.fillText('TEMPO', 300, 18);
  ctx.font = 'bold 30px system-ui, sans-serif';
  ctx.fillStyle = g.scoring.multiplier >= 4 ? P.rose : P.brassBright;
  ctx.fillText(`x${g.scoring.multiplier}`, 300, 48);

  // Ball count.
  ctx.font = 'bold 13px system-ui, sans-serif';
  ctx.fillStyle = P.cream;
  ctx.fillText('BALL', 420, 18);
  ctx.font = 'bold 30px system-ui, sans-serif';
  ctx.fillStyle = P.cream;
  ctx.fillText(`${g.ballNumber} / ${g.ballsPerGame}`, 420, 48);

  // Ladder pill: five rungs, lit ones gold, the next one outlined.
  drawLadderPill(ctx, g);

  // Fairness pill, second row right: the rule the player can see.
  ctx.textAlign = 'right';
  ctx.font = 'bold 12px system-ui, sans-serif';
  ctx.fillStyle = P.teal;
  const save = g.ballSave.lit ? 'BALL SAVE LIT' : 'BALL SAVE SPENT';
  ctx.fillText(`RIFF KEEPS ITS NOTES ACROSS A DRAIN  •  ${save}`, GAME_W - 20, 62);
}

function drawLadderPill(ctx, g) {
  const rungs = ['RIFF', 'GROOVE', 'SOLO', 'ENCORE', 'HEADLINER'];
  const lit = [g.ladder.riff, g.ladder.groove, g.ladder.solo, g.ladder.encore, g.ladder.headliner];
  const x0 = 500;
  const y = 8;
  const w = 76;
  ctx.textAlign = 'center';
  ctx.font = 'bold 10px system-ui, sans-serif';
  for (let i = 0; i < 5; i++) {
    const x = x0 + i * (w + 4);
    ctx.fillStyle = lit[i] ? P.brassBright : 'rgba(255, 243, 214, 0.12)';
    ctx.beginPath();
    ctx.roundRect(x, y, w, 24, 12);
    ctx.fill();
    if (!lit[i] && nextRung(g) === rungs[i].toLowerCase()) {
      ctx.strokeStyle = P.brassBright;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(x, y, w, 24, 12);
      ctx.stroke();
    }
    ctx.fillStyle = lit[i] ? P.ink : P.cream;
    ctx.fillText(rungs[i], x + w / 2, y + 13);
  }
  // Lock dots: SAX BASS PIANO under the pill.
  ctx.font = 'bold 11px system-ui, sans-serif';
  const locks = [['SAX', g.locks.sax], ['BASS', g.locks.bass], ['PIANO', g.locks.piano]];
  locks.forEach(([name, locked], i) => {
    const x = x0 + 30 + i * 130;
    ctx.fillStyle = locked ? P.brassBright : 'rgba(255, 243, 214, 0.35)';
    ctx.beginPath();
    ctx.arc(x, y + 40, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = P.cream;
    ctx.textAlign = 'left';
    ctx.fillText(name, x + 12, y + 40);
  });
}

export function drawBanner(ctx, g) {
  if (!g.banner.text || g.time > g.banner.until) return;
  const cx = 480;
  const cy = 700;
  ctx.save();
  ctx.fillStyle = 'rgba(6, 10, 34, 0.88)';
  ctx.fillRect(cx - 330, cy - 52, 660, 104);
  ctx.strokeStyle = P.brass;
  ctx.lineWidth = 3;
  ctx.strokeRect(cx - 330, cy - 52, 660, 104);
  ctx.textAlign = 'center';
  ctx.fillStyle = P.brassBright;
  ctx.font = '900 34px system-ui, sans-serif';
  ctx.fillText(g.banner.text, cx, cy - 16);
  ctx.fillStyle = P.cream;
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.fillText(g.banner.sub, cx, cy + 22);
  ctx.restore();
}

export function drawBonusLine(ctx, g) {
  if (g.phase !== 'bonus' || !g.bonus.shown) return;
  const cx = 480;
  const cy = 560;
  ctx.save();
  ctx.fillStyle = 'rgba(6, 10, 34, 0.92)';
  ctx.fillRect(cx - 280, cy - 120, 560, 240);
  ctx.strokeStyle = P.brass;
  ctx.lineWidth = 3;
  ctx.strokeRect(cx - 280, cy - 120, 560, 240);
  ctx.textAlign = 'center';
  ctx.fillStyle = P.brassBright;
  ctx.font = '900 26px system-ui, sans-serif';
  ctx.fillText('BALL BONUS', cx, cy - 84);
  ctx.font = 'bold 17px system-ui, sans-serif';
  ctx.fillStyle = P.cream;
  g.bonus.lines.forEach((l, i) => {
    ctx.textAlign = 'left';
    ctx.fillText(l.label, cx - 250, cy - 44 + i * 30);
    ctx.textAlign = 'right';
    ctx.fillText(fmt(l.value), cx + 250, cy - 44 + i * 30);
  });
  ctx.textAlign = 'left';
  ctx.fillStyle = P.brassBright;
  ctx.font = '900 20px system-ui, sans-serif';
  ctx.fillText('TOTAL', cx - 250, cy + 84);
  ctx.textAlign = 'right';
  ctx.fillText(fmt(g.bonus.total), cx + 250, cy + 84);
  ctx.restore();
}
