// BLUENOTE scoring. Every point passes through addScore so the tempo
// multiplier, the combo counter and the floating popup stay in one place.
// The multiplier steps UP on aimed hits and steps DOWN only on a whiff —
// never on a timer — so the player, not the clock, sets the tempo.
import { MULTIPLIER_MAX } from './constants.js';

export function addScore(g, base, x, y, label) {
  const mult = g.scoring.multiplier;
  const value = base * mult;
  g.scoring.score += value;
  g.scoring.log.push({ label, value, at: g.time });
  if (g.scoring.log.length > 40) g.scoring.log.shift();
  if (x !== undefined) {
    g.scoring.popups.push({ x, y, text: label, t: 0, ttl: 1.1 });
    if (g.scoring.popups.length > 12) g.scoring.popups.shift();
  }
  return value;
}

// An aimed hit: a note, a bumper, a ramp ride, a rollover. Steps the tempo up.
export function aimedHit(g) {
  if (g.scoring.multiplier < MULTIPLIER_MAX) g.scoring.multiplier++;
  g.scoring.combo++;
  if (g.scoring.combo > g.scoring.bestCombo) g.scoring.bestCombo = g.scoring.combo;
}

// A whiff: the ball reached the flippers without scoring since the last
// flipper contact. Steps the tempo down one rung.
export function whiff(g) {
  if (g.scoring.multiplier > 1) g.scoring.multiplier--;
  g.scoring.combo = 0;
}

export function tickScoring(g, dt) {
  for (const p of g.scoring.popups) p.t += dt;
  g.scoring.popups = g.scoring.popups.filter((p) => p.t < p.ttl);
}
