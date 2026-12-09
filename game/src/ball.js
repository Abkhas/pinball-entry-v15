// BLUENOTE ball. A glowing brass note — the BRIGHTEST object on the table,
// findable in under a second at thumbnail size in every shot. A warm halo,
// a five-ghost trail, and a music-note glyph at its centre, so it reads as a
// note even when it is small.
import { PALETTE as P } from './palette.js';

export function drawBall(ctx, b, i = 0) {
  // Trail ghosts, oldest faintest.
  for (let k = b.trail.length - 1; k >= 1; k--) {
    const p = b.trail[k];
    ctx.fillStyle = `rgba(255, 217, 122, ${0.05 * (7 - k)})`;
    ctx.beginPath();
    ctx.arc(p.x, p.y, b.r * (1 - k * 0.06), 0, Math.PI * 2);
    ctx.fill();
  }
  // Halo.
  const halo = ctx.createRadialGradient(b.x, b.y, 2, b.x, b.y, b.r + 16);
  halo.addColorStop(0, 'rgba(255, 217, 122, 0.85)');
  halo.addColorStop(0.5, 'rgba(242, 193, 78, 0.28)');
  halo.addColorStop(1, 'rgba(242, 193, 78, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(b.x, b.y, b.r + 16, 0, Math.PI * 2);
  ctx.fill();
  // Body: brass with a hot centre.
  const body = ctx.createRadialGradient(b.x - 3, b.y - 4, 1, b.x, b.y, b.r);
  body.addColorStop(0, '#fff8e0');
  body.addColorStop(0.55, P.brassBright);
  body.addColorStop(1, P.brassDark);
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#fff8e0';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  // Note glyph.
  ctx.fillStyle = P.ink;
  ctx.font = 'bold 13px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('♪', b.x, b.y + 1);
}
