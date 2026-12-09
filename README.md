# BLUENOTE — A Jazz Club at Midnight

[![make.fun](https://make.fun/badge.svg)](https://make.fun/bounty/best-pinball-game-20261208-1600)
[![make.fun](https://make.fun/badge-submissions.svg)](https://make.fun/bounty/best-pinball-game-20261208-1600)
[![make.fun](https://make.fun/badge-reward.svg)](https://make.fun/bounty/best-pinball-game-20261208-1600)

A pinball table set in a jazz club at midnight: a brass saxophone curves
across the top of the table, a drum kit sits in the middle, piano keys run
down the centre, and the ball is a glowing brass note — the brightest object
on the table.

## How it plays

- **Light the notes** — hit the C D E G A bank to build a RIFF, light the
  bank again for the GROOVE.
- **Ride the SAX RUN** — the ball is caught onto a brass rail and ridden
  along the saxophone's curve, banking a note each pass. Three rides pay the
  SOLO bonus. It is a ride with state, not a sensor.
- **Lock the band** — the left orbit locks SAX, the right ramp lane locks
  BASS, the piano keys lock PIANO. All three light the ENCORE and start the
  three-ball JAM SESSION, with a 250,000 JACKPOT on the main stage.
- **Headline it** — landing the jackpot lights HEADLINER, the fifth rung of
  the ladder: RIFF → GROOVE → SOLO → ENCORE → HEADLINER.
- **The riff survives a drain** — notes already lit stay lit when a ball
  drains. The riff pauses; it does not clear.
- **Tempo multiplier** — aimed shots step the tempo up to ×5; a whiff (the
  ball reaching the flippers without scoring) steps it down. Never a timer.

## Controls

- **Z / Slash** — left / right flipper (or tap the left / right half)
- **Space** — hold to charge the plunger, release to launch (FULL lights a
  note: the skill shot)
- **N** — nudge (three quick nudges tilt)
- **P** — proof screen (the exact-arithmetic ledger)
- **Enter** — start / restart

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
