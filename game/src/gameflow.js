// BLUENOTE game flow. Starting a game, serving balls, and the per-ball
// tick: move each ball, collide it, watch for the drain, and watch for a
// whiff — a ball reaching the flippers without scoring since the last flipper
// contact steps the tempo down.
import { DRAIN_Y, FLIPPER_Y } from './constants.js';
import { collideFlipper, updateFlipper } from './flippers.js';
import { moveBall } from './physics.js';
import { collidePosts } from './collisions.js';
import { buildWalls } from './walls.js';
import { whiff } from './scoring.js';
import { armBallSave, tryBallSave } from './ballsave.js';
import { onDrainKeepProgress } from './modes.js';
import { makeBall } from './state.js';

const WALLS = buildWalls();

export function startGame(g) {
  g.phase = 'playing';
  g.ballNumber = 1;
  g.scoring.score = 0;
  g.scoring.multiplier = 1;
  g.scoring.combo = 0;
  g.stats.ballsPlayed = 0;
  serveBall(g);
}

export function serveBall(g) {
  const b = makeBall(880, 1150);
  g.balls = [b];
  g.plunger.ballReady = true;
  g.plunger.charge = 0;
  g.plunger.charging = false;
  g.plunger.released = false;
  armBallSave(g);
  g.stats.ballsPlayed++;
}

// One ball, one fixed step. Returns 'drained' when this ball is lost.
export function tickBall(g, b, dt) {
  if (b.rail) return null; // the rail module moves riding balls
  // A ball resting on the plunger stays put until launched.
  if (g.plunger.ballReady && b.y > 1100 && b.x > 848) {
    b.vx = 0;
    b.vy = 0;
    return null;
  }
  moveBall(b, WALLS, dt);
  collidePosts(b);
  // A flipper strike starts a fresh approach: nothing scored since contact.
  for (const f of [g.flippers.left, g.flippers.right]) {
    if (collideFlipper(b, f) && Math.abs(f.angVel) > 1) b.scoredSinceFlipper = false;
  }
  // Whiff check: the ball crossed into the flipper zone without scoring
  // since the last flipper contact.
  if (b.y > FLIPPER_Y - 60 && !b.scoredSinceFlipper && b.vy > 0) {
    whiff(g);
    b.scoredSinceFlipper = true; // one step down per approach, not per frame
  }
  if (b.y > DRAIN_Y) {
    if (tryBallSave(g, b)) return null;
    return 'drained';
  }
  return null;
}

export function nextBallOrGameOver(g) {
  onDrainKeepProgress(g);
  g.balls = [];
  if (g.ballNumber >= g.ballsPerGame) {
    g.phase = 'gameover';
    g.showProof = true;
    buildProof(g);
    return;
  }
  g.ballNumber++;
  g.phase = 'playing';
  serveBall(g);
}

export function buildProof(g) {
  const L = g.ledger;
  const lines = [
    { label: `NOTES ${g.stats.noteHits} HITS`, value: L.notes },
    { label: 'RIFF BONUS', value: L.riff },
    { label: 'GROOVE BONUS', value: L.groove },
    { label: 'SOLO BONUS', value: L.solo },
    { label: 'JACKPOT', value: L.jackpot },
    { label: 'HEADLINER BONUS', value: L.headliner },
  ].filter((l) => l.value > 0);
  const listed = lines.reduce((s, l) => s + l.value, 0);
  const other = g.scoring.score - listed;
  if (other > 0) lines.push({ label: 'OTHER PLAY', value: other });
  g.proof = { lines, total: g.scoring.score };
}

export function tickFlippers(g, dt) {
  updateFlipper(g.flippers.left, dt);
  updateFlipper(g.flippers.right, dt);
}
