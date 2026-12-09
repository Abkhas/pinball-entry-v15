// BLUENOTE rollover lanes. Seven rollovers, each a circle the ball passes
// through once per pass. Three of them lock band members — left orbit locks
// SAX, right ramp lane locks BASS, centre piano keys lock PIANO — and locking
// all three lights ENCORE and starts the jam session. The inlanes feed the
// flippers; the outlanes punish a missed save.
import { ROLLOVER_VALUE } from './constants.js';
import { addScore, aimedHit } from './scoring.js';

const RADIUS = 15;

export function tickLanes(g, dt) {
  for (const [key, lane] of Object.entries(g.lanes)) {
    if (lane.cool > 0) lane.cool -= dt;
    if (lane.cool > 0) continue;
    for (const b of g.balls) {
      if (b.rail) continue;
      const d = Math.hypot(b.x - lane.x, b.y - lane.y);
      if (d < RADIUS + b.r) {
        lane.lit = true;
        lane.cool = 0.6;
        b.scoredSinceFlipper = true;
        aimedHit(g);
        addScore(g, ROLLOVER_VALUE, lane.x, lane.y - 22, `LANE +${ROLLOVER_VALUE}`);
        if (key === 'orbitLeft') lockMember(g, 'sax');
        if (key === 'orbitRight') lockMember(g, 'bass');
        if (key === 'piano') lockMember(g, 'piano');
        break;
      }
    }
  }
}

function lockMember(g, id) {
  if (g.locks[id]) return;
  g.locks[id] = true;
  const locked = Object.values(g.locks).filter(Boolean).length;
  if (locked === 3 && !g.ladder.encore) {
    g.ladder.encore = true;
    setBanner(g, 'ENCORE LIT', 'ALL THREE LOCKED — THE JAM SESSION STARTS');
  } else {
    setBanner(g, `${id.toUpperCase()} LOCKED`, `${locked} OF 3 BAND MEMBERS — ${3 - locked} TO GO`);
  }
}

function setBanner(g, text, sub) {
  g.banner = { text, sub, until: g.time + 3.2 };
}
