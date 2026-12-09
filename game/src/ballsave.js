// BLUENOTE ball save. The first five seconds of a ball are guarded: a
// ball that drains inside the window is bounced back up the right inlane
// instead of being lost. The save is lit on the table so the player can see
// it, and it goes dark once spent.
import { BALL_SAVE_MS } from './constants.js';

export function armBallSave(g) {
  g.ballSave.until = g.time + BALL_SAVE_MS / 1000;
  g.ballSave.lit = true;
}

export function ballSaveActive(g) {
  return g.ballSave.lit && g.time < g.ballSave.until;
}

export function tickBallSave(g, now) {
  if (g.ballSave.lit && now > g.ballSave.until) g.ballSave.lit = false;
}

export function tryBallSave(g, b) {
  if (!ballSaveActive(g)) return false;
  g.ballSave.lit = false;
  b.x = 660;
  b.y = 1040;
  b.vx = -120;
  b.vy = -720;
  b.saveBounced = true;
  g.banner = { text: 'BALL SAVED', sub: 'THE HOUSE GIVES IT BACK — ONCE', until: g.time + 2.4 };
  return true;
}
