// BLUENOTE plunger. Hold Space to charge, release to launch up the lane.
// Three charge tiers — SOFT, MEDIUM, FULL — and a FULL launch lights a note
// directly: the skill shot. The launch must be strong enough to reach the
// orbit: FULL leaves at 1950 px/s, enough to ride the dome around the top.
import { FLIPPER_Y } from './constants.js';

export const PLUNGER_X = 880;
export const PLUNGER_REST_Y = 1150;
const CHARGE_RATE = 1.4; // per second held
const LAUNCH_BASE = 900;
const LAUNCH_TOP = 1950;

export function plungerTier(charge) {
  if (charge > 0.82) return 2; // FULL
  if (charge > 0.45) return 1; // MEDIUM
  return 0; // SOFT
}

// A ball that fell back down the lane is caught by the plunger again: the
// plunger re-arms and the player can launch again, instead of the ball
// resting dead on the apron with no way back into play.
export function rearmPlunger(p, ball) {
  if (p.ballReady || !ball || ball.rail) return;
  if (ball.x > 840 && ball.y > 1080 && ball.vy > -100) {
    p.ballReady = true;
    p.charge = 0;
    p.charging = false;
    p.released = false;
    ball.x = PLUNGER_X;
    ball.y = PLUNGER_REST_Y;
    ball.vx = 0;
    ball.vy = 0;
  }
}

export function tickPlunger(p, dt, spaceDown, ball) {
  if (!p.ballReady || !ball) return;
  if (spaceDown) {
    p.charging = true;
    p.charge = Math.min(1, p.charge + CHARGE_RATE * dt);
    ball.x = PLUNGER_X;
    ball.y = PLUNGER_REST_Y - p.charge * 26;
    ball.vx = 0;
    ball.vy = 0;
    return;
  }
  if (p.charging) {
    p.charging = false;
    const tier = plungerTier(p.charge);
    const v = -(LAUNCH_BASE + (LAUNCH_TOP - LAUNCH_BASE) * p.charge);
    ball.vy = v;
    ball.vx = 0;
    p.released = true;
    p.ballReady = false;
    p.charge = 0;
    return tier;
  }
  return -1;
}

export { FLIPPER_Y };
