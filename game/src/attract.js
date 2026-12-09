// BLUENOTE attract and game-over screens. The attract screen is the cover:
// the club name, the ladder, and the invitation to play, over the live
// table. Game over names the final score and the best combo, and invites the
// next game.
import { GAME_W, GAME_H } from './constants.js';
import { PALETTE as P } from './palette.js';

export function drawAttract(ctx, g) {
  ctx.save();
  ctx.fillStyle = 'rgba(4, 6, 20, 0.55)';
  ctx.fillRect(0, 0, GAME_W, GAME_H);
  ctx.textAlign = 'center';
  ctx.fillStyle = P.brassBright;
  ctx.font = '900 52px system-ui, sans-serif';
  ctx.shadowColor = P.rose;
  ctx.shadowBlur = 30;
  ctx.fillText('BLUENOTE', 480, 880);
  ctx.shadowBlur = 0;
  ctx.fillStyle = P.cream;
  ctx.font = 'bold 18px system-ui, sans-serif';
  ctx.fillText('A JAZZ CLUB AT MIDNIGHT', 480, 914);
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.fillStyle = P.brassBright;
  ctx.fillText('LIGHT THE NOTES  •  RIDE THE SAX RUN  •  HEADLINE THE ENCORE', 480, 946);
  ctx.fillStyle = P.cream;
  ctx.font = 'bold 18px system-ui, sans-serif';
  ctx.fillText('PRESS ENTER TO PLAY', 480, 986);
  ctx.restore();
}

export function drawGameOver(ctx, g) {
  ctx.save();
  ctx.fillStyle = 'rgba(4, 6, 20, 0.6)';
  ctx.fillRect(0, 0, GAME_W, GAME_H);
  ctx.textAlign = 'center';
  ctx.fillStyle = P.brassBright;
  ctx.font = '900 44px system-ui, sans-serif';
  ctx.fillText('LAST SET', 480, 260);
  ctx.fillStyle = P.cream;
  ctx.font = 'bold 20px system-ui, sans-serif';
  ctx.fillText(`FINAL SCORE ${g.scoring.score.toLocaleString('en-US')}`, 480, 300);
  ctx.fillText(`BEST COMBO x${g.stats.bestCombo}  •  SAX RIDES ${g.stats.rides}`, 480, 330);
  ctx.fillText('PRESS ENTER FOR AN ENCORE', 480, 380);
  ctx.restore();
}
