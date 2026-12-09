// BLUENOTE table dressing. The labelled furniture on the playfield: the drum
// kit, the piano keys, the cocktail tables, the turntable, the note bank, the
// rollover lanes, the plunger lane and the apron. Each piece is a target with
// a name and a payoff, so no dot on the table is decoration without a job.
import { TABLE_LEFT, TABLE_RIGHT } from './constants.js';
import { PALETTE as P } from './palette.js';
import { spinnerPos } from './spinner.js';

function label(ctx, text, x, y, size, color, weight = 'bold') {
  ctx.font = `${weight} ${size}px system-ui, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
}

function band(ctx, text, x, y, w) {
  ctx.fillStyle = 'rgba(6, 10, 34, 0.85)';
  ctx.fillRect(x - w / 2, y - 11, w, 22);
  label(ctx, text, x, y + 1, 13, P.cream);
}

export function drawDressing(ctx, g, t) {
  drawDrums(ctx, g, t);
  drawPianoKeys(ctx, g, t);
  drawCocktailTables(ctx);
  drawSpinner(ctx, g, t);
  drawBank(ctx, g);
  drawLanes(ctx, g);
  drawPlungerLane(ctx, g);
  drawApron(ctx, g);
}

function drawDrums(ctx, g, t) {
  for (const bp of g.bumpers) {
    const lit = bp.flash > 0;
    ctx.save();
    ctx.shadowColor = lit ? P.brassBright : 'transparent';
    ctx.shadowBlur = lit ? 26 : 0;
    ctx.fillStyle = lit ? '#5a3a10' : '#2c2118';
    ctx.beginPath();
    ctx.arc(bp.x, bp.y, bp.r + 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = lit ? P.brassBright : '#e8dcc0';
    ctx.beginPath();
    ctx.arc(bp.x, bp.y, bp.r - 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = P.ink;
    ctx.beginPath();
    ctx.arc(bp.x, bp.y, bp.r - 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    band(ctx, `${bp.name} 250`, bp.x, bp.y + bp.r + 18, 92);
  }
}

function drawPianoKeys(ctx, g, t) {
  // Piano keys down the centre, framing the rollover.
  const x0 = 420;
  const y0 = 700;
  for (let i = 0; i < 7; i++) {
    ctx.fillStyle = i % 2 === 0 ? P.cream : '#e8e0cc';
    ctx.fillRect(x0 + i * 17, y0, 16, 96);
    ctx.strokeStyle = P.ink;
    ctx.lineWidth = 1;
    ctx.strokeRect(x0 + i * 17, y0, 16, 96);
  }
  ctx.fillStyle = P.ink;
  for (const bx of [437, 471, 505]) ctx.fillRect(bx, y0, 12, 52);
  band(ctx, 'PIANO — LOCK', 480, y0 + 116, 120);
}

function drawCocktailTables(ctx) {
  for (const [x, y] of [[130, 860], [830, 860]]) {
    ctx.fillStyle = P.woodLight;
    ctx.beginPath();
    ctx.ellipse(x, y, 42, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = P.wood;
    ctx.fillRect(x - 3, y + 8, 6, 60);
    ctx.fillStyle = P.rose;
    ctx.beginPath();
    ctx.arc(x - 12, y - 10, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = P.teal;
    ctx.beginPath();
    ctx.arc(x + 12, y - 12, 6, 0, Math.PI * 2);
    ctx.fill();
  }
  label(ctx, 'COCKTAIL TABLES', 130, 940, 11, P.silver);
  label(ctx, 'COCKTAIL TABLES', 830, 940, 11, P.silver);
}

function drawSpinner(ctx, g, t) {
  const s = spinnerPos();
  ctx.save();
  ctx.translate(s.x, s.y);
  ctx.rotate(g.spinner.angle);
  ctx.fillStyle = '#14141c';
  ctx.beginPath();
  ctx.arc(0, 0, 30, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = P.silver;
  ctx.lineWidth = 2;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(0, 0, 10 + i * 8, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = P.rose;
  ctx.beginPath();
  ctx.arc(0, 0, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  band(ctx, 'TURNTABLE 100', s.x - 20, s.y + 48, 110);
}

function drawBank(ctx, g) {
  // The note bank: five note targets in a row, each labelled.
  ctx.fillStyle = 'rgba(6, 10, 34, 0.7)';
  ctx.fillRect(200, 528, 560, 66);
  ctx.strokeStyle = P.brassDark;
  ctx.lineWidth = 2;
  ctx.strokeRect(200, 528, 560, 66);
  for (const n of g.bank.notes) {
    const lit = n.lit;
    ctx.save();
    if (lit) {
      ctx.shadowColor = P.brassBright;
      ctx.shadowBlur = 18;
    }
    ctx.fillStyle = lit ? P.brassBright : '#3a2c14';
    ctx.beginPath();
    ctx.arc(n.x, n.y, 17, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle = P.brass;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(n.x, n.y, 17, 0, Math.PI * 2);
    ctx.stroke();
    label(ctx, n.name, n.x, n.y + 1, 16, lit ? P.ink : P.cream);
  }
  band(ctx, 'NOTES — LIGHT ALL FIVE FOR THE RIFF', 480, 614, 300);
}

function drawLanes(ctx, g) {
  for (const [key, lane] of Object.entries(g.lanes)) {
    ctx.fillStyle = lane.lit ? P.brassBright : 'rgba(255, 243, 214, 0.25)';
    ctx.beginPath();
    ctx.arc(lane.x, lane.y, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = P.brass;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(lane.x, lane.y, 12, 0, Math.PI * 2);
    ctx.stroke();
  }
  label(ctx, 'SAX LOCK', 120, 676, 11, P.silver);
  label(ctx, 'BASS LOCK', 778, 676, 11, P.silver);
  label(ctx, 'JACKPOT LANE', 300, 1086, 11, g.multiball.jackpotLit ? P.brassBright : P.silver);
  label(ctx, 'SAVE LANE', 660, 1086, 11, P.silver);
}


function drawPlungerLane(ctx, g) {
  ctx.fillStyle = 'rgba(255, 243, 214, 0.08)';
  ctx.fillRect(848, 460, 64, 724);
  label(ctx, 'PLUNGER', 880, 1240 - 40, 11, P.silver);
  // Charge meter on the lane wall.
  if (g.plunger.charging) {
    const h = 120 * g.plunger.charge;
    ctx.fillStyle = P.brassBright;
    ctx.fillRect(920, 1160 - h, 8, h);
  }
}

function drawApron(ctx, g) {
  ctx.fillStyle = P.wood;
  ctx.fillRect(TABLE_LEFT, 1184, TABLE_RIGHT - TABLE_LEFT, 96);
  ctx.fillStyle = P.brass;
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('B L U E N O T E', 480, 1206);
  ctx.font = '12px system-ui, sans-serif';
  ctx.fillStyle = P.cream;
  ctx.fillText('Z / SLASH flippers  •  SPACE plunger  •  N nudge  •  P proof', 480, 1228);
}
