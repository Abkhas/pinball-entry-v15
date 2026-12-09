// BLUENOTE foreground. The front of the club sits in front of the lowest
// playfield elements: a brass front rail along the bottom, and the heads of
// the crowd in silhouette along the apron, so the table reads as a stage the
// player is looking over.
import { GAME_W, TABLE_LEFT, TABLE_RIGHT } from './constants.js';
import { PALETTE as P } from './palette.js';

export function drawForeground(ctx, g, t) {
  // Crowd heads along the bottom edge, swaying almost imperceptibly.
  ctx.fillStyle = '#05070f';
  for (let i = 0; i < 11; i++) {
    const x = 90 + i * 78;
    const sway = Math.sin(t * 0.8 + i * 1.7) * 2;
    ctx.beginPath();
    ctx.arc(x + sway, 1254, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(x + sway - 20, 1266, 40, 14);
  }
  // The brass front rail.
  ctx.fillStyle = P.brassDark;
  ctx.fillRect(TABLE_LEFT, 1272, TABLE_RIGHT - TABLE_LEFT, 8);
  ctx.fillStyle = P.brass;
  ctx.fillRect(TABLE_LEFT, 1272, TABLE_RIGHT - TABLE_LEFT, 3);
}
