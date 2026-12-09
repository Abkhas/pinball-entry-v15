// BLUENOTE rails — the SAX RUN. A REAL rail-riding ramp capture, not a
// gate sensor. When the ball enters the sax mouth it is caught onto the brass
// rail and RIDDEN along the saxophone's curve: the ride has entry, progress
// and exit, the ball follows the rail while gravity lets go, and each
// completed ride banks a NOTE. The third ride in a ball pays the SOLO bonus
// and lights the SOLO rung. A sensor would only notice the ball passing;
// this carries it.
import { RAMP_RIDE_VALUE, SAX_RIDES_FOR_SOLO, SOLO_BONUS } from './constants.js';
import { SAX_RAIL } from './walls.js';
import { addScore, aimedHit } from './scoring.js';

const MOUTH = { x: 802, y: 322, r: 44 };
const MIN_CAPTURE_SPEED = 200;
const RIDE_SPEED = 620;

// Cumulative lengths along the rail, for sampling a point by distance.
const SEGMENTS = [];
let railLength = 0;
for (let i = 0; i < SAX_RAIL.length - 1; i++) {
  const a = SAX_RAIL[i];
  const b = SAX_RAIL[i + 1];
  const len = Math.hypot(b.x - a.x, b.y - a.y);
  SEGMENTS.push({ a, b, len, start: railLength });
  railLength += len;
}

// Point and tangent at distance d along the rail.
export function railPoint(d) {
  const clamped = Math.max(0, Math.min(railLength, d));
  for (const s of SEGMENTS) {
    if (clamped <= s.start + s.len || s === SEGMENTS[SEGMENTS.length - 1]) {
      const t = s.len === 0 ? 0 : (clamped - s.start) / s.len;
      return {
        x: s.a.x + (s.b.x - s.a.x) * t,
        y: s.a.y + (s.b.y - s.a.y) * t,
        tx: (s.b.x - s.a.x) / (s.len || 1),
        ty: (s.b.y - s.a.y) / (s.len || 1),
      };
    }
  }
  const last = SAX_RAIL[SAX_RAIL.length - 1];
  return { x: last.x, y: last.y, tx: 0, ty: 1 };
}

export function railLengthTotal() {
  return railLength;
}

export function tickRails(g, dt) {
  for (const b of g.balls) {
    if (b.rail) {
      // Riding: advance along the rail; gravity does not apply up here.
      b.rail.s += (b.rail.speed * dt) / railLength;
      const p = railPoint(b.rail.s * railLength);
      b.x = p.x;
      b.y = p.y;
      b.vx = p.tx * b.rail.speed;
      b.vy = p.ty * b.rail.speed;
      b.trail.unshift({ x: b.x, y: b.y });
      if (b.trail.length > 7) b.trail.pop();
      if (b.rail.s >= 1) finishRide(g, b);
      continue;
    }
    // Capture: a ball entering the sax mouth with speed is caught onto the
    // rail. The mouth guides funnel it in; the dome orbit passes below the
    // mouth, so only a real entry is caught.
    const d = Math.hypot(b.x - MOUTH.x, b.y - MOUTH.y);
    const speed = Math.hypot(b.vx, b.vy);
    if (d < MOUTH.r && speed > MIN_CAPTURE_SPEED && g.phase === 'playing') {
      b.rail = { path: 'sax', s: 0, speed: Math.max(RIDE_SPEED, speed * 0.9) };
      b.vx = 0;
      b.vy = 0;
      g.sax.rideFlash = 0.5;
    }
  }
  if (g.sax.rideFlash > 0) g.sax.rideFlash -= dt;
}

function finishRide(g, b) {
  const p = railPoint(railLength);
  b.rail = null;
  b.x = p.x;
  b.y = p.y;
  b.vx = p.tx * 520;
  b.vy = p.ty * 520 + 80;
  g.sax.rides++;
  g.sax.notesBanked++;
  g.stats.rides++;
  b.scoredSinceFlipper = true;
  aimedHit(g);
  addScore(g, RAMP_RIDE_VALUE, b.x, b.y, `SAX RUN +${RAMP_RIDE_VALUE}`);
  if (g.sax.rides >= SAX_RIDES_FOR_SOLO && !g.ladder.solo) {
    g.ladder.solo = true;
    g.ledger.solo += addScore(g, SOLO_BONUS, 480, 300, `SOLO +${SOLO_BONUS}`);
    g.banner = { text: 'SOLO LIT', sub: 'THREE RIDES — NOW LOCK THE BAND FOR THE ENCORE', until: g.time + 3.2 };
  } else {
    g.banner = { text: `SAX RUN — RIDE ${g.sax.rides} OF 3`, sub: 'THE RAIL BANKS A NOTE EACH PASS', until: g.time + 2.4 };
  }
}
