// BLUENOTE proof screen. The ledger the judge can check: every line with
// its value, and a total that is the exact sum of the lines — no rounding,
// no hidden bonus. Below it, inside the same panel, the five-row high-score
// table with YOU chasing MILES, the house rival. P toggles it during play;
// it shows on game over.
import { PALETTE as P } from './palette.js';

function fmt(n) {
  return n.toLocaleString('en-US');
}

export function drawProofScreen(ctx, g) {
  const cx = 480;
  const top = 300;
  const lineH = 34;
  const ledgerBottom = top + 48 + g.proof.lines.length * lineH;
  const hsTitle = ledgerBottom + 56;
  const hsBottom = hsTitle + 28 + g.highScores.length * 28;
  const panelTop = top - 60;
  const panelBottom = hsBottom + 26;
  ctx.save();
  ctx.fillStyle = 'rgba(4, 6, 20, 0.94)';
  ctx.fillRect(cx - 320, panelTop, 640, panelBottom - panelTop);
  ctx.strokeStyle = P.brass;
  ctx.lineWidth = 3;
  ctx.strokeRect(cx - 320, panelTop, 640, panelBottom - panelTop);

  ctx.textAlign = 'center';
  ctx.fillStyle = P.brassBright;
  ctx.font = '900 30px system-ui, sans-serif';
  ctx.fillText('THE LEDGER', cx, top - 18);
  ctx.fillStyle = P.cream;
  ctx.font = 'bold 14px system-ui, sans-serif';
  ctx.fillText('EVERY LINE ADDS UP — CHECK THE SUM', cx, top + 10);

  ctx.font = 'bold 18px system-ui, sans-serif';
  g.proof.lines.forEach((l, i) => {
    const y = top + 48 + i * lineH;
    ctx.textAlign = 'left';
    ctx.fillStyle = P.cream;
    ctx.fillText(l.label, cx - 290, y);
    ctx.textAlign = 'right';
    ctx.fillStyle = P.brassBright;
    ctx.fillText(fmt(l.value), cx + 290, y);
  });
  const ty = ledgerBottom;
  ctx.strokeStyle = P.brass;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - 290, ty - 14);
  ctx.lineTo(cx + 290, ty - 14);
  ctx.stroke();
  ctx.textAlign = 'left';
  ctx.fillStyle = P.brassBright;
  ctx.font = '900 22px system-ui, sans-serif';
  ctx.fillText('TOTAL', cx - 290, ty + 12);
  ctx.textAlign = 'right';
  ctx.fillText(fmt(g.proof.total), cx + 290, ty + 12);

  // High-score table: YOU chasing MILES.
  ctx.textAlign = 'center';
  ctx.fillStyle = P.brassBright;
  ctx.font = '900 20px system-ui, sans-serif';
  ctx.fillText('HIGH SCORES', cx, hsTitle);
  ctx.font = 'bold 17px system-ui, sans-serif';
  g.highScores.forEach((row, i) => {
    const y = hsTitle + 28 + i * 28;
    const you = row.name === 'YOU';
    ctx.textAlign = 'left';
    ctx.fillStyle = you ? P.brassBright : P.cream;
    ctx.fillText(`${i + 1}. ${row.name}`, cx - 140, y);
    ctx.textAlign = 'right';
    ctx.fillText(fmt(row.score), cx + 140, y);
  });
  ctx.restore();
}
