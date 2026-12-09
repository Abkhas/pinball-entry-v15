// BLUENOTE end-of-ball bonus. When a ball drains, the bonus counts up on
// screen — notes lit, rides taken, tempo held — then adds to the score and
// the next ball is served. The tally is a plain sum the player can check.
export function startBonus(g) {
  const litNotes = g.bank.notes.filter((n) => n.lit).length;
  const lines = [
    { label: `NOTES LIT ${litNotes} x 5,000`, value: litNotes * 5000 },
    { label: `SAX RIDES ${g.sax.rides} x 10,000`, value: g.sax.rides * 10000 },
    { label: `TEMPO x${g.scoring.multiplier} BONUS`, value: g.scoring.multiplier * 10000 },
    { label: `BANK COMPLETIONS ${g.bank.completions} x 15,000`, value: g.bank.completions * 15000 },
  ];
  const total = lines.reduce((s, l) => s + l.value, 0);
  g.bonus = { t: 0, lines, total, shown: true };
  g.scoring.score += total;
  g.phase = 'bonus';
}

export function tickBonus(g, dt, done) {
  g.bonus.t += dt;
  if (g.bonus.t > 3.2) {
    g.bonus.shown = false;
    g.phase = 'playing';
    done();
  }
}
