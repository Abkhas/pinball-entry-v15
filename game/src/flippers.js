// BLUENOTE flippers. A flipper is a rotating segment: held raises it toward
// its up angle, released lets it fall back. The tip moves fastest, so a ball
// struck near the tip leaves fastest — the skill in aiming. Ball collision
// adds the tip's own velocity, so a rising flipper throws the ball.
import { collideSegment } from './physics.js';

const FLIP_SPEED = 22; // rad/s toward the held angle
const TIP_KICK = 1.15;

export function flipperTip(f) {
  return {
    x: f.pivotX + Math.cos(f.angle) * f.len,
    y: f.pivotY + Math.sin(f.angle) * f.len,
  };
}

export function updateFlipper(f, dt) {
  const target = f.held ? f.upAngle : f.restAngle;
  const prev = f.angle;
  let next = f.angle + Math.sign(target - f.angle) * FLIP_SPEED * dt;
  if (Math.sign(target - f.angle) !== Math.sign(target - next)) next = target;
  f.angle = next;
  f.angVel = (next - prev) / Math.max(dt, 1e-6);
}

export function collideFlipper(b, f) {
  const tip = flipperTip(f);
  const hit = collideSegment(b, f.pivotX, f.pivotY, tip.x, tip.y, 0.2);
  if (hit && Math.abs(f.angVel) > 1) {
    // The rising flipper throws the ball: add the tip velocity along the
    // flipper's perpendicular, scaled by where along the flipper it struck.
    const px = -Math.sin(f.angle);
    const py = Math.cos(f.angle);
    const along = Math.max(0, Math.min(1, ((b.x - f.pivotX) * Math.cos(f.angle) + (b.y - f.pivotY) * Math.sin(f.angle)) / f.len));
    const kick = f.angVel * f.len * along * TIP_KICK;
    b.vx += px * kick * 0.12;
    b.vy += py * kick * 0.12;
    if (b.vy > -60) b.vy -= 60 * along;
  }
  return hit;
}
