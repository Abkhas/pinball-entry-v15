// BLUENOTE modes — the encore ladder. Five rungs in order: RIFF, GROOVE,
// SOLO, ENCORE, HEADLINER. Each rung is lit by a different system, and each
// changes what the table pays. The fairness rule lives here too: when a ball
// drains, the notes already lit toward RIFF stay lit — the riff pauses
// across a drain instead of clearing, so a good ball is never wasted.
import { HEADLINER_BONUS } from './constants.js';
import { addScore } from './scoring.js';

export function ladderLitCount(g) {
  return ['riff', 'groove', 'solo', 'encore', 'headliner'].filter((r) => g.ladder[r]).length;
}

export function nextRung(g) {
  for (const r of ['riff', 'groove', 'solo', 'encore', 'headliner']) {
    if (!g.ladder[r]) return r;
  }
  return null;
}

// Called on drain: keep the note bank and the ladder, reset only the
// per-ball counters. The riff pauses; it does not clear.
export function onDrainKeepProgress(g) {
  g.ladder.riffNotesKept = g.bank.notes.filter((n) => n.lit).length;
  g.bank.completions = 0;
  g.sax.rides = 0;
  g.scoring.combo = 0;
  g.scoring.multiplier = 1;
  g.multiball.active = false;
  g.multiball.jackpotLit = false;
}

// Called when a new ball is served: the kept notes are already lit.
export function onNewBall(g) {
  // Notes stay exactly as the drain left them — nothing to restore.
}

export function tickModes(g, dt) {
  // HEADLINER lights the moment the jackpot lands during the jam.
  if (g.multiball.active && g.multiball.jackpots > 0 && !g.ladder.headliner) {
    g.ladder.headliner = true;
    g.ledger.headliner += addScore(g, HEADLINER_BONUS, 480, 420, `HEADLINER +${HEADLINER_BONUS}`);
    g.banner = { text: 'HEADLINER', sub: 'YOU OWN THE STAGE — THE FULL LADDER IS LIT', until: g.time + 4 };
  }
}
