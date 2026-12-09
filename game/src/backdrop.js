// BLUENOTE backdrop. The club behind the table: deep blue dark ground, red
// velvet curtains parted at the top, a row of warm footlights along the
// stage, and a distant skyline of rooftops with lit windows for depth. The
// backdrop never moves; the playfield sits on top of it.
import { GAME_H, GAME_W, HUD_H } from './constants.js';
import { PALETTE as P } from './palette.js';

export function drawBackdrop(ctx, t) {
  // Deep blue ground.
  const g = ctx.createLinearGradient(0, 0, 0, GAME_H);
  g.addColorStop(0, P.club);
  g.addColorStop(0.55, P.clubDeep);
  g.addColorStop(1, '#04061a');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, GAME_W, GAME_H);

  // Distant rooftops with lit windows, behind the table.
  ctx.fillStyle = '#0d1440';
  const roofs = [[0, 190, 150, 60], [140, 150, 180, 100], [310, 200, 160, 50], [460, 140, 170, 110], [620, 195, 150, 55], [760, 150, 200, 100]];
  for (const [x, y, w, h] of roofs) ctx.fillRect(x, y, w, h);
  ctx.fillStyle = '#ffd97a';
  for (let i = 0; i < 26; i++) {
    const wx = 20 + ((i * 137) % 900);
    const wy = 160 + ((i * 53) % 90);
    if (((i * 7) % 3) === 0) ctx.fillRect(wx, wy, 5, 7);
  }

  // Velvet curtains parted at the top corners.
  ctx.fillStyle = P.curtain;
  ctx.beginPath();
  ctx.moveTo(0, HUD_H);
  ctx.lineTo(210, HUD_H);
  ctx.lineTo(120, 300);
  ctx.lineTo(0, 330);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(GAME_W, HUD_H);
  ctx.lineTo(GAME_W - 210, HUD_H);
  ctx.lineTo(GAME_W - 120, 300);
  ctx.lineTo(GAME_W, 330);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = P.curtainDeep;
  for (let i = 0; i < 6; i++) {
    ctx.fillRect(14 + i * 28, HUD_H, 8, 200 - i * 12);
    ctx.fillRect(GAME_W - 22 - i * 28, HUD_H, 8, 200 - i * 12);
  }

  // Footlights along the top of the stage, gently pulsing.
  for (let i = 0; i < 9; i++) {
    const x = 120 + i * 90;
    const pulse = 0.75 + 0.25 * Math.sin(t * 2 + i);
    ctx.fillStyle = `rgba(255, 217, 122, ${0.5 * pulse})`;
    ctx.beginPath();
    ctx.arc(x, HUD_H + 26, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 217, 122, 0.18)';
    ctx.beginPath();
    ctx.arc(x, HUD_H + 26, 16, 0, Math.PI * 2);
    ctx.fill();
  }
}
