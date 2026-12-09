// BLUENOTE state. One object every module reads and writes; makeGame builds
// a fresh table, applyStagedState poses it for a screenshot (?shot=...).
import {
  BALLS_PER_GAME, BALL_RADIUS, FLIPPER_Y, HIGH_SCORES, LADDER, NOTES,
} from './constants.js';

export function makeBall(x, y) {
  return {
    x, y, vx: 0, vy: 0, r: BALL_RADIUS,
    rail: null, // { path, s, speed } while riding the SAX RUN rail
    trail: [], // last positions, for the glow trail
    scoredSinceFlipper: false,
    saveBounced: false,
  };
}

export function makeFlipper(side) {
  const pivotX = side === 'left' ? 352 : 608;
  return {
    side, pivotX, pivotY: FLIPPER_Y, len: 96, angle: side === 'left' ? 0.52 : Math.PI - 0.52,
    restAngle: side === 'left' ? 0.52 : Math.PI - 0.52,
    upAngle: side === 'left' ? -0.5 : Math.PI + 0.5,
    held: false, wasDown: false, angVel: 0,
  };
}

export function makeGame() {
  return {
    time: 0,
    phase: 'attract', // attract | playing | bonus | gameover
    frozen: false,
    frozenT: 0,
    showProof: false,
    ballNumber: 1,
    ballsPerGame: BALLS_PER_GAME,
    balls: [],
    flippers: { left: makeFlipper('left'), right: makeFlipper('right') },
    plunger: { charge: 0, charging: false, ballReady: false, released: false },
    scoring: {
      score: 0, multiplier: 1, combo: 0, bestCombo: 0,
      popups: [], // {x, y, text, t, ttl}
      log: [], // last scored events, newest last
    },
    // The note bank: five note targets across the mid-table.
    bank: {
      notes: NOTES.map((name, i) => ({
        id: `note-${name}`, name, x: 240 + i * 120, y: 560, lit: false, cool: 0,
      })),
      completions: 0, // bank completions this ball
    },
    // The encore ladder: five rungs, lit in order. Riff progress survives a
    // drain — the fairness rule the player can see on the HUD pill.
    ladder: {
      riff: false, groove: false, solo: false, encore: false, headliner: false,
      riffNotesKept: 0,
    },
    // The SAX RUN: a rail-riding ramp capture, not a sensor.
    sax: { rides: 0, notesBanked: 0, rideFlash: 0 },
    // Band-member locks for the jam session.
    locks: { sax: false, bass: false, piano: false },
    multiball: { active: false, ballsServed: 0, jackpotLit: false, jackpots: 0 },
    skill: { earned: false, tiersLit: [false, false, false] },
    ballSave: { until: 0, lit: false },
    nudge: { count: 0, lastAt: -999, tiltUntil: 0, dx: 0, dy: 0 },
    spinner: { angle: 0, vel: 0, spins: 0, cool: 0 },
    bumpers: [
      { id: 'snare', name: 'SNARE', x: 330, y: 380, r: 26, flash: 0, cool: 0, hits: 0 },
      { id: 'tom', name: 'TOM', x: 480, y: 330, r: 26, flash: 0, cool: 0, hits: 0 },
      { id: 'cymbal', name: 'CYMBAL', x: 630, y: 380, r: 26, flash: 0, cool: 0, hits: 0 },
    ],
    slings: [
      { id: 'left', x: 236, y: 1010, flash: 0, cool: 0, hits: 0 },
      { id: 'right', x: 724, y: 1010, flash: 0, cool: 0, hits: 0 },
    ],
    // Rollover lanes: left orbit (SAX lock), right ramp lane (BASS lock),
    // centre piano keys (PIANO lock), plus inlanes and outlanes.
    lanes: {
      orbitLeft: { x: 120, y: 700, lit: false, cool: 0 },
      orbitRight: { x: 800, y: 700, lit: false, cool: 0 },
      piano: { x: 480, y: 760, lit: false, cool: 0 },
      inLeft: { x: 300, y: 1060, lit: false, cool: 0 },
      inRight: { x: 660, y: 1060, lit: false, cool: 0 },
      outLeft: { x: 178, y: 1030, lit: false, cool: 0 },
      outRight: { x: 782, y: 1030, lit: false, cool: 0 },
    },
    stats: { ballsPlayed: 0, totalHits: 0, noteHits: 0, rides: 0, bestCombo: 0 },
    // Exact-arithmetic ledger: each category holds what it actually paid
    // (after the tempo multiplier), so the proof screen always sums exactly.
    ledger: { notes: 0, riff: 0, groove: 0, solo: 0, jackpot: 0, headliner: 0 },
    bonus: { t: 0, lines: [], total: 0, shown: false },
    banner: { text: '', sub: '', until: 0 },
    aimGuide: { visible: false },
    proof: { lines: [], total: 0 },
    highScores: HIGH_SCORES.map((h) => ({ ...h })),
    ladderDef: LADDER,
  };
}

// ---- staged states for screenshots (?shot=cover|aim|proof|encore) -----------
export function applyStagedState(g, shot) {
  if (shot === 'cover') {
    g.phase = 'attract';
    g.balls = [makeBall(880, 1150)];
    g.plunger.ballReady = true;
    g.ballSave.lit = true;
    g.ballSave.until = 1e9;
    g.bank.notes[0].lit = true;
    g.bank.notes[1].lit = true;
    return;
  }
  if (shot === 'aim') {
    g.phase = 'playing';
    g.ballNumber = 2;
    g.scoring.score = 320000;
    g.scoring.multiplier = 3;
    g.scoring.combo = 4;
    g.bank.notes.forEach((n, i) => { n.lit = i < 4; });
    g.ladder.riff = true;
    g.ballSave.lit = true;
    g.ballSave.until = 1e9;
    g.sax.rides = 2;
    g.sax.notesBanked = 2;
    g.locks.sax = true;
    // The ball rides the sax rail mid-curve, frozen mid-ride.
    const b = makeBall(560, 190);
    b.rail = { path: 'sax', s: 0.45, speed: 620 };
    b.vx = 420; b.vy = 120;
    g.balls = [b, makeBall(430, 900)];
    g.balls[1].vx = -160; g.balls[1].vy = 320;
    g.frozen = true;
    g.frozenT = 12.5;
    g.banner = { text: 'SAX RUN — RIDE 2 OF 3', sub: 'ONE MORE RIDE LIGHTS THE SOLO', until: 1e9 };
    return;
  }
  if (shot === 'proof') {
    g.phase = 'playing';
    g.showProof = true;
    g.frozen = true;
    g.frozenT = 42.0;
    g.ballNumber = 3;
    g.scoring.score = 1050000;
    g.scoring.multiplier = 5;
    g.scoring.combo = 9;
    g.bank.notes.forEach((n) => { n.lit = true; });
    g.bank.completions = 2;
    g.ladder.riff = true;
    g.ladder.groove = true;
    g.ladder.solo = true;
    g.ladder.encore = true;
    g.ladder.headliner = true;
    g.sax.rides = 3;
    g.sax.notesBanked = 3;
    g.locks.sax = true; g.locks.bass = true; g.locks.piano = true;
    g.multiball.jackpots = 1;
    g.balls = [makeBall(480, 700)];
    g.proof = {
      lines: [
        { label: 'NOTES 50 x 1,000', value: 50000 },
        { label: 'RIFF BONUS', value: 100000 },
        { label: 'GROOVE BONUS', value: 200000 },
        { label: 'SOLO BONUS', value: 150000 },
        { label: 'JACKPOT 250,000', value: 250000 },
        { label: 'HEADLINER BONUS', value: 300000 },
      ],
      total: 1050000,
    };
    return;
  }
  if (shot === 'encore') {
    g.phase = 'playing';
    g.ballNumber = 3;
    g.scoring.score = 540000;
    g.scoring.multiplier = 4;
    g.scoring.combo = 6;
    g.bank.notes.forEach((n) => { n.lit = true; });
    g.bank.completions = 2;
    g.ladder.riff = true;
    g.ladder.groove = true;
    g.ladder.solo = true;
    g.ladder.encore = true;
    g.sax.rides = 3;
    g.locks.sax = true; g.locks.bass = true; g.locks.piano = true;
    g.multiball.active = true;
    g.multiball.ballsServed = 3;
    g.multiball.jackpotLit = true;
    g.balls = [makeBall(300, 760), makeBall(620, 520), makeBall(480, 980)];
    g.balls[0].vx = 240; g.balls[0].vy = -180;
    g.balls[1].vx = -200; g.balls[1].vy = 260;
    g.balls[2].vx = 120; g.balls[2].vy = -300;
    g.frozen = true;
    g.frozenT = 28.0;
    g.banner = { text: 'HEADLINER — JAM SESSION', sub: 'JACKPOT LANE LIT — 250,000 ON THE MAIN STAGE', until: 1e9 };
  }
}
