// BLUENOTE drain. The drain is the only way a ball ends: below DRAIN_Y it
// is gone. Ball save gets the first say; otherwise the bonus tally runs and
// the next ball is served. The drain never clears the ladder or the notes.
import { startBonus } from './bonus.js';

export function checkDrain(g, b) {
  return b.y > 1204;
}

export function drainBall(g, b) {
  g.balls = g.balls.filter((x) => x !== b);
  if (g.balls.length > 0) return; // multiball: other balls still live
  if (g.phase !== 'playing') return;
  startBonus(g);
}
