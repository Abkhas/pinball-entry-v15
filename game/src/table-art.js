// BLUENOTE table art. The playfield itself, painted as a place: a smoky
// club stage with a brass saxophone curving across the top, a drum kit in the
// middle, piano keys down the centre, cocktail tables at the sides, and the
// neon BLUENOTE sign. Every target on it is labelled with its name and its
// payoff, so no dot on the table is decoration without a job.
import { HUD_H } from './constants.js';
import { PALETTE as P } from './palette.js';
import { SAX_RAIL } from './walls.js';
import { drawDressing } from './table-dressing.js';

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

export function drawTable(ctx, g, t) {
  // Stage floor inside the dome.
  const floor = ctx.createLinearGradient(0, HUD_H, 0, 1280);
  floor.addColorStop(0, P.stage);
  floor.addColorStop(0.6, P.floor);
  floor.addColorStop(1, '#120e2e');
  ctx.fillStyle = floor;
  ctx.beginPath();
  ctx.ellipse(480, 640, 432, 556, 0, Math.PI, Math.PI * 2);
  ctx.lineTo(912, 1184);
  ctx.lineTo(48, 1184);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = P.brassDark;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(480, 640, 432, 556, 0, Math.PI, Math.PI * 2);
  ctx.stroke();

  // Wood floorboards.
  ctx.strokeStyle = 'rgba(255, 243, 214, 0.06)';
  ctx.lineWidth = 1;
  for (let y = 200; y < 1180; y += 46) {
    ctx.beginPath();
    ctx.moveTo(60, y);
    ctx.lineTo(900, y);
    ctx.stroke();
  }

  drawNeonSign(ctx, t);
  drawSaxophone(ctx, g, t);
  drawDressing(ctx, g, t);
  drawRail(ctx, g, t);
}

function drawNeonSign(ctx, t) {
  const flicker = 0.85 + 0.15 * Math.sin(t * 3.1);
  ctx.save();
  ctx.shadowColor = P.rose;
  ctx.shadowBlur = 22 * flicker;
  label(ctx, 'BLUENOTE', 480, 132, 44, P.rose, '900');
  ctx.restore();
}

function drawSaxophone(ctx, g, t) {
  // The brass saxophone: a big curve across the upper table, drawn as a
  // place the ball rides, with keys and a bell at the low left end.
  ctx.save();
  ctx.lineCap = 'round';
  ctx.strokeStyle = P.brassDark;
  ctx.lineWidth = 26;
  ctx.beginPath();
  SAX_RAIL.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
  ctx.stroke();
  ctx.strokeStyle = g.sax.rideFlash > 0 ? P.brassBright : P.brass;
  ctx.lineWidth = 18;
  ctx.beginPath();
  SAX_RAIL.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
  ctx.stroke();
  // Keys along the body.
  ctx.fillStyle = P.cream;
  for (let i = 1; i < SAX_RAIL.length - 1; i++) {
    const p = SAX_RAIL[i];
    ctx.beginPath();
    ctx.arc(p.x, p.y - 16, 5, 0, Math.PI * 2);
    ctx.fill();
  }
  // The bell, flared at the low left end.
  ctx.fillStyle = P.brassBright;
  ctx.beginPath();
  ctx.ellipse(228, 452, 26, 18, 0.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = P.ink;
  ctx.beginPath();
  ctx.ellipse(228, 452, 16, 11, 0.6, 0, Math.PI * 2);
  ctx.fill();
  band(ctx, 'SAX RUN — RIDE THE RAIL', 480, 232, 250);
}

function drawRail(ctx, g, t) {
  // The rail's guide lights: small brass dots along the curve that chase
  // each other while a ball rides, so the ride reads in motion.
  ctx.fillStyle = P.brassBright;
  for (let i = 0; i < SAX_RAIL.length; i++) {
    const p = SAX_RAIL[i];
    const on = g.sax.rideFlash > 0 || (Math.floor(t * 3) % SAX_RAIL.length) === i;
    ctx.globalAlpha = on ? 1 : 0.35;
    ctx.beginPath();
    ctx.arc(p.x, p.y + 18, 4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}
