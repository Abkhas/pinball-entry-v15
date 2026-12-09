// BLUENOTE controls. The keys that are not flippers: Enter starts the game
// (or restarts after game over), N nudges the table, P shows the proof
// screen. Nudge has a cost: three quick nudges tilt the table and the
// flippers go dead for a few seconds.
import { startGame } from './gameflow.js';

const TILT_WINDOW = 1.2; // seconds in which 3 nudges tilt
const TILT_SECONDS = 4;

export function bindControls(g, input, announce) {
  window.addEventListener('keydown', (e) => {
    if (e.code === 'Enter') {
      if (g.phase === 'attract' || g.phase === 'gameover') {
        startGame(g);
        announce('BLUENOTE — ball one. Light the notes, ride the sax.');
      }
      return;
    }
    if (e.code === 'KeyP' && g.phase === 'playing') {
      g.showProof = !g.showProof;
      return;
    }
    if (e.code === 'KeyN' && g.phase === 'playing') {
      nudge(g, e);
    }
  });
}

function nudge(g, e) {
  const now = g.time;
  if (now < g.nudge.tiltUntil) return;
  if (now - g.nudge.lastAt > TILT_WINDOW) g.nudge.count = 0;
  g.nudge.count++;
  g.nudge.lastAt = now;
  const dir = Math.random() < 0.5 ? -1 : 1;
  for (const b of g.balls) {
    if (b.rail) continue;
    b.vx += dir * 160;
    b.vy -= 60;
  }
  if (g.nudge.count >= 3) {
    g.nudge.tiltUntil = now + TILT_SECONDS;
    g.nudge.count = 0;
    g.banner = { text: 'TILT', sub: 'EASY — THE FLIPPERS ARE DEAD FOR A MOMENT', until: now + TILT_SECONDS };
  }
}

export function tilted(g) {
  return g.time < g.nudge.tiltUntil;
}
