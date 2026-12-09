// BLUENOTE drum bumpers. Three drums — SNARE, TOM, CYMBAL — in the upper
// mid-table. A hit kicks the ball away hard, flashes the drum, and pays.
// Cooldowns stop one ball from farming the same drum frame after frame.
import { BUMPER_VALUE } from './constants.js';
import { collideCircle } from './physics.js';
import { addScore } from './scoring.js';

const KICK = 540;
const COOLDOWN = 0.15;

export function tickBumpers(g, dt) {
  for (const bp of g.bumpers) {
    if (bp.cool > 0) bp.cool -= dt;
    if (bp.flash > 0) bp.flash -= dt;
    for (const b of g.balls) {
      if (b.rail) continue;
      if (bp.cool > 0) continue;
      if (collideCircle(b, bp.x, bp.y, bp.r, 0.9)) {
        const d = Math.hypot(b.x - bp.x, b.y - bp.y) || 1;
        b.vx = ((b.x - bp.x) / d) * KICK;
        b.vy = ((b.y - bp.y) / d) * KICK - 120;
        bp.cool = COOLDOWN;
        bp.flash = 0.2;
        bp.hits++;
        g.stats.totalHits++;
        b.scoredSinceFlipper = true;
        addScore(g, BUMPER_VALUE, b.x, b.y, `${bp.name} +${BUMPER_VALUE}`);
      }
    }
  }
}
