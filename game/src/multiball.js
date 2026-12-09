// BLUENOTE jam session multiball. Locking SAX, BASS and PIANO starts it:
// three balls on the table and the left inlane lights as the JACKPOT lane,
// paying 250,000 on the main stage. Completing the note bank during the jam
// re-lights a spent jackpot lane. The jam ends when only one ball is left.
import { JACKPOT, MULTIBALL_BALLS } from './constants.js';
import { makeBall } from './state.js';
import { addScore, aimedHit } from './scoring.js';

export function maybeStartJam(g) {
  if (g.multiball.active) return;
  if (!g.ladder.encore) return;
  if (g.phase !== 'playing') return;
  g.multiball.active = true;
  g.multiball.jackpotLit = true;
  g.multiball.ballsServed = 0;
  g.banner = { text: 'JAM SESSION', sub: 'THREE BALLS — JACKPOT LANE LIT, 250,000', until: g.time + 3.5 };
  serveJamBall(g);
}

function serveJamBall(g) {
  if (g.multiball.ballsServed >= MULTIBALL_BALLS - 1) return;
  const b = makeBall(880, 1150);
  b.vy = -1750;
  b.vx = -60;
  g.balls.push(b);
  g.multiball.ballsServed++;
}

export function tickMultiball(g, dt) {
  if (!g.multiball.active) return;
  // Feed extra balls until three are live.
  if (g.balls.length < MULTIBALL_BALLS && g.multiball.ballsServed < MULTIBALL_BALLS - 1) {
    serveJamBall(g);
  }
  // The jackpot lane is the left inlane: a ball rolling through it while lit
  // pays the jackpot.
  if (g.multiball.jackpotLit) {
    const lane = g.lanes.inLeft;
    for (const b of g.balls) {
      if (b.rail) continue;
      if (Math.hypot(b.x - lane.x, b.y - lane.y) < 26) {
        g.multiball.jackpotLit = false;
        g.multiball.jackpots++;
        b.scoredSinceFlipper = true;
        aimedHit(g);
        g.ledger.jackpot += addScore(g, JACKPOT, 300, 1000, `JACKPOT +${JACKPOT}`);
        g.banner = { text: 'JACKPOT 250,000', sub: 'LIGHT THE BANK AGAIN TO RE-LIGHT THE LANE', until: g.time + 3.5 };
        break;
      }
    }
  }
  // The jam ends when one ball is left.
  if (g.balls.length <= 1) {
    g.multiball.active = false;
    g.multiball.jackpotLit = false;
  }
}
