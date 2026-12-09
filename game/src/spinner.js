// BLUENOTE turntable spinner. A vinyl record gate in the upper left: the
// ball passes through it and the record spins, paying per turn. Spin decays
// on its own; a fast ball spins it harder.
import { SPINNER_VALUE } from './constants.js';
import { addScore } from './scoring.js';

const SPINNER = { x: 150, y: 480, r: 30 };

export function tickSpinner(g, dt) {
  const s = g.spinner;
  s.angle += s.vel * dt;
  s.vel *= Math.max(0, 1 - 1.6 * dt);
  if (s.cool > 0) s.cool -= dt;
  for (const b of g.balls) {
    if (b.rail) continue;
    if (s.cool > 0) continue;
    const d = Math.hypot(b.x - SPINNER.x, b.y - SPINNER.y);
    if (d < SPINNER.r + b.r && Math.abs(b.vy) > 60) {
      s.vel = Math.max(4, Math.abs(b.vy) / 90);
      s.spins++;
      s.cool = 0.25;
      b.scoredSinceFlipper = true;
      addScore(g, SPINNER_VALUE, SPINNER.x, SPINNER.y - 40, `SPIN +${SPINNER_VALUE}`);
    }
  }
}

export function spinnerPos() {
  return SPINNER;
}
