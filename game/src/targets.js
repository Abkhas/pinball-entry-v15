// BLUENOTE note bank. Five note targets — C D E G A — in a row across the
// mid-table. Lighting all five completes the bank: the first completion in a
// ball lights RIFF, the second lights GROOVE, and every completion re-lights
// the jackpot lane during the jam. A completion banks a bonus and re-arms the
// notes. Progress toward RIFF survives a drain: the fairness rule.
import { GROOVE_BONUS, NOTE_VALUE, RIFF_BONUS } from './constants.js';
import { collideCircle } from './physics.js';
import { addScore, aimedHit } from './scoring.js';

const COOLDOWN = 0.2;

export function tickBank(g, dt) {
  for (const n of g.bank.notes) {
    if (n.cool > 0) n.cool -= dt;
    if (n.lit) continue;
    for (const b of g.balls) {
      if (b.rail) continue;
      if (n.cool > 0) continue;
      if (collideCircle(b, n.x, n.y, 17, 0.55)) {
        n.lit = true;
        n.cool = COOLDOWN;
        g.stats.totalHits++;
        g.stats.noteHits++;
        b.scoredSinceFlipper = true;
        aimedHit(g);
        g.ledger.notes += addScore(g, NOTE_VALUE, n.x, n.y - 24, `${n.name} +${NOTE_VALUE}`);
        if (g.bank.notes.every((m) => m.lit)) completeBank(g);
        break;
      }
    }
  }
}

function completeBank(g) {
  g.bank.completions++;
  const n = g.bank.completions;
  if (n === 1 && !g.ladder.riff) {
    g.ladder.riff = true;
    g.ledger.riff += addScore(g, RIFF_BONUS, 480, 500, `RIFF +${RIFF_BONUS}`);
    setBanner(g, 'RIFF LIT', 'THE GROOVE IS NEXT — LIGHT THE BANK AGAIN');
  } else if (n === 2 && !g.ladder.groove) {
    g.ladder.groove = true;
    g.ledger.groove += addScore(g, GROOVE_BONUS, 480, 500, `GROOVE +${GROOVE_BONUS}`);
    setBanner(g, 'GROOVE LIT', 'NOW RIDE THE SAX RUN FOR THE SOLO');
  } else {
    addScore(g, 25000, 480, 500, 'BANK +25,000');
  }
  if (g.multiball.active) g.multiball.jackpotLit = true;
  g.bank.notes.forEach((m) => { m.lit = false; });
}

function setBanner(g, text, sub) {
  g.banner = { text, sub, until: g.time + 3.2 };
}
