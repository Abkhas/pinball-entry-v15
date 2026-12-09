// BLUENOTE pieces. The moving parts drawn between the table and the HUD:
// the flippers, the plunger, the slingshot housings, the floating score
// popups, and the aim guide that shows where a flipper strike will send the
// ball. Flippers and slings are thick and outlined, never thin lines.
import { PALETTE as P } from './palette.js';
import { flipperTip } from './flippers.js';
import { PLUNGER_X, PLUNGER_REST_Y } from './plunger.js';

export function drawFlippers(ctx, g) {
  for (const f of [g.flippers.left, g.flippers.right]) {
    const tip = flipperTip(f);
    ctx.save();
    ctx.lineCap = 'round';
    ctx.strokeStyle = P.brassDark;
    ctx.lineWidth = 22;
    ctx.beginPath();
    ctx.moveTo(f.pivotX, f.pivotY);
    ctx.lineTo(tip.x, tip.y);
    ctx.stroke();
    ctx.strokeStyle = P.brassBright;
    ctx.lineWidth = 16;
    ctx.beginPath();
    ctx.moveTo(f.pivotX, f.pivotY);
    ctx.lineTo(tip.x, tip.y);
    ctx.stroke();
    ctx.fillStyle = P.cream;
    ctx.beginPath();
    ctx.arc(f.pivotX, f.pivotY, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

export function drawPlunger(ctx, g) {
  const p = g.plunger;
  const y = PLUNGER_REST_Y - p.charge * 26;
  ctx.fillStyle = P.brassDark;
  ctx.fillRect(PLUNGER_X - 8, y - 10, 16, 22);
  ctx.fillStyle = P.brassBright;
  ctx.fillRect(PLUNGER_X - 8, y - 10, 16, 8);
  ctx.fillStyle = P.cream;
  ctx.font = 'bold 11px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('HOLD SPACE', PLUNGER_X, y - 32);
}

export function drawSlings(ctx, g) {
  for (const s of g.slings) {
    const lit = s.flash > 0;
    const pts = s.id === 'left'
      ? [[200, 950], [310, 995], [240, 1080]]
      : [[760, 950], [650, 995], [720, 1080]];
    ctx.save();
    if (lit) {
      ctx.shadowColor = P.brassBright;
      ctx.shadowBlur = 20;
    }
    ctx.fillStyle = lit ? P.brass : P.woodLight;
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    ctx.lineTo(pts[1][0], pts[1][1]);
    ctx.lineTo(pts[2][0], pts[2][1]);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle = P.brassDark;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    ctx.lineTo(pts[1][0], pts[1][1]);
    ctx.lineTo(pts[2][0], pts[2][1]);
    ctx.closePath();
    ctx.stroke();
    // The kick face: a bright strip on the lower inner edge.
    ctx.strokeStyle = lit ? '#fff8e0' : P.brassBright;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(pts[1][0], pts[1][1]);
    ctx.lineTo(pts[2][0], pts[2][1]);
    ctx.stroke();
  }
}

export function drawPopups(ctx, popups) {
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (const p of popups) {
    const a = 1 - p.t / p.ttl;
    ctx.globalAlpha = Math.max(0, a);
    ctx.fillStyle = P.brassBright;
    ctx.fillText(p.text, p.x, p.y - p.t * 34);
  }
  ctx.globalAlpha = 1;
}

export function drawAimGuide(ctx, g, input) {
  if (g.phase !== 'playing' || g.balls.length === 0) return;
  const b = g.balls[0];
  if (b.rail || b.y < 900) return;
  // A short dashed line from the ball toward the pointer, so the player can
  // read the next shot before flipping.
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 243, 214, 0.35)';
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 8]);
  ctx.beginPath();
  ctx.moveTo(b.x, b.y);
  ctx.lineTo(input.pointerX, input.pointerY);
  ctx.stroke();
  ctx.restore();
}
