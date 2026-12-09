// BLUENOTE slingshots. The two triangular housings above the flippers: a
// ball striking the kick face is thrown across the table with a thud. A
// cooldown stops one ball from re-triggering the same sling every frame.
import { SLING_VALUE } from './constants.js';
import { collideSegment } from './physics.js';
import { addScore } from './scoring.js';

const KICK = 620;
const COOLDOWN = 0.12;

// Kick faces: left sling throws down-right, right sling down-left.
const FACES = {
  left: { x1: 310, y1: 995, x2: 240, y2: 1080, nx: 0.77, ny: 0.64 },
  right: { x1: 650, y1: 995, x2: 720, y2: 1080, nx: -0.77, ny: 0.64 },
};

export function tickSlings(g, dt) {
  for (const s of g.slings) {
    if (s.cool > 0) s.cool -= dt;
    if (s.flash > 0) s.flash -= dt;
    const face = FACES[s.id];
    for (const b of g.balls) {
      if (b.rail) continue;
      if (s.cool > 0) continue;
      if (collideSegment(b, face.x1, face.y1, face.x2, face.y2, 0.3)) {
        b.vx += face.nx * KICK;
        b.vy += face.ny * KICK;
        s.cool = COOLDOWN;
        s.flash = 0.18;
        s.hits++;
        g.stats.totalHits++;
        b.scoredSinceFlipper = true;
        g.scoring.combo = 0; // a sling hit breaks the aimed combo
        addScore(g, SLING_VALUE, b.x, b.y, `SLING +${SLING_VALUE}`);
      }
    }
  }
}
