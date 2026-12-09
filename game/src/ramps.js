// BLUENOTE ramps. The sax mouth is a funnel, not a hole: a ball in the
// approach wedge above the mouth is steered gently toward it, so an aimed
// shot up the right side finds the rail instead of rattling past. The steer
// is weak — a wild ball still misses — and it never touches a ball already
// riding the rail.
import { SAX_RAIL } from './walls.js';

const FUNNEL = { x: 790, y: 260, r: 70 };
const STEER = 420;

export function tickRamps(g, dt) {
  for (const b of g.balls) {
    if (b.rail) continue;
    if (g.phase !== 'playing') continue;
    const d = Math.hypot(b.x - FUNNEL.x, b.y - FUNNEL.y);
    if (d < FUNNEL.r && b.vy < 120) {
      const nx = (FUNNEL.x - b.x) / (d || 1);
      const ny = (FUNNEL.y - b.y) / (d || 1);
      b.vx += nx * STEER * dt;
      b.vy += ny * STEER * dt;
    }
  }
}

export function saxRailPath() {
  return SAX_RAIL;
}
