// BLUENOTE effects. Screen-space flashes and shake: a jackpot flash, a
// ride flash when the sax rail catches the ball, and a nudge wobble that
// shifts the whole table a few pixels. All of it is drawn, never stored.
import { GAME_H, GAME_W } from './constants.js';
import { PALETTE as P } from './palette.js';

export function drawFlashes(ctx, g) {
  // Sax ride flash: the rail glows gold for a beat after a capture.
  if (g.sax.rideFlash > 0) {
    ctx.fillStyle = `rgba(255, 217, 122, ${0.10 * g.sax.rideFlash * 2})`;
    ctx.fillRect(0, 0, GAME_W, GAME_H);
  }
  // Jackpot flash: a warm bloom while the banner is up.
  if (g.multiball.jackpotLit && g.multiball.active) {
    const pulse = 0.04 + 0.03 * Math.sin(g.time * 5);
    ctx.fillStyle = `rgba(255, 217, 122, ${pulse})`;
    ctx.fillRect(0, 0, GAME_W, GAME_H);
  }
}

export function drawWobble(ctx, g) {
  if (g.time < g.nudge.tiltUntil) {
    ctx.fillStyle = 'rgba(164, 19, 60, 0.12)';
    ctx.fillRect(0, 0, GAME_W, GAME_H);
    ctx.fillStyle = P.rose;
    ctx.font = 'bold 26px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('TILT', 480, 640);
  }
}
