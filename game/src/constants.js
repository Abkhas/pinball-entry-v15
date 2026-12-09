// BLUENOTE — a jazz club at midnight. Shared constants for every module.
// One coherent place: a smoky club stage at midnight, brass and deep blue.
// The ball is a glowing brass note; every aimed shot earns notes, notes build
// a riff, riffs build a groove, grooves earn a solo, solos headline the encore.
export const GAME_W = 960;
export const GAME_H = 1280;
export const HUD_H = 76;

// Table geometry (logical pixels, y down).
export const TABLE_LEFT = 48;
export const TABLE_RIGHT = 912;
export const TABLE_TOP = 84;
export const LANE_DIVIDER_X = 848; // plunger lane starts here
export const DRAIN_Y = 1204;
export const APRON_Y = 1184;
export const FLIPPER_Y = 1128;

// Physics.
export const GRAVITY = 1500;
export const RESTITUTION = 0.42;
export const BALL_RADIUS = 11;
export const SUBSTEPS = 4;
export const FIXED_DT = 1 / 120;
export const MAX_BALL_SPEED = 2100;
export const AIR_DRAG = 0.12;

// Scoring and the ladder.
export const JACKPOT = 250000;
export const SOLO_BONUS = 150000;
export const HEADLINER_BONUS = 300000;
export const RIFF_BONUS = 100000;
export const GROOVE_BONUS = 200000;
export const BALL_SAVE_MS = 5000;
export const BUMPER_VALUE = 250;
export const RAMP_RIDE_VALUE = 5000;
export const NOTE_VALUE = 1000;
export const ROLLOVER_VALUE = 500;
export const SPINNER_VALUE = 100;
export const SLING_VALUE = 100;
export const SKILL_SHOT_VALUE = 25000;
export const MULTIPLIER_MAX = 5;
export const BALLS_PER_GAME = 3;
export const MULTIBALL_BALLS = 3;
export const SAX_RIDES_FOR_SOLO = 3;

// The five rungs of the encore ladder, in order.
export const LADDER = [
  { id: 'riff', name: 'RIFF', hint: 'Light all five notes C D E G A' },
  { id: 'groove', name: 'GROOVE', hint: 'Light the note bank a second time' },
  { id: 'solo', name: 'SOLO', hint: 'Ride the SAX RUN three times' },
  { id: 'encore', name: 'ENCORE', hint: 'Lock SAX, BASS and PIANO' },
  { id: 'headliner', name: 'HEADLINER', hint: 'Hit the 250,000 JACKPOT in the jam' },
];

// The note bank: a pentatonic row across the mid-table.
export const NOTES = ['C', 'D', 'E', 'G', 'A'];

// High-score table: YOU just caught the house rival MILES by 30,000.
export const HIGH_SCORES = [
  { name: 'YOU', score: 1050000 },
  { name: 'MILES', score: 1020000 },
  { name: 'ELLA', score: 540000 },
  { name: 'DIZZY', score: 320000 },
  { name: 'BILLIE', score: 100000 },
];

// Band members to lock for the jam session.
export const BAND = [
  { id: 'sax', name: 'SAX', hint: 'Left orbit lane' },
  { id: 'bass', name: 'BASS', hint: 'Right ramp lane' },
  { id: 'piano', name: 'PIANO', hint: 'Centre piano keys' },
];
