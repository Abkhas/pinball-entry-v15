// BLUENOTE audio. Every scored event has its own voice, synthesized with
// WebAudio — no audio files. A note pluck for the bank, a brass swell for
// the sax ride, a low thud for the drums, a fanfare for the jackpot. The
// context starts on the first user gesture, so the attract screen is silent
// until the player presses a key.
let ctx = null;
let master = null;

function ensure() {
  if (ctx) return true;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.16;
    master.connect(ctx.destination);
    return true;
  } catch {
    return false;
  }
}

function tone(freq, dur, type = 'sine', vol = 1, slideTo = null) {
  if (!ensure()) return;
  if (ctx.state === 'suspended') ctx.resume();
  const t0 = ctx.currentTime;
  const o = ctx.createOscillator();
  const gn = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t0);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  gn.gain.setValueAtTime(vol, t0);
  gn.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
  o.connect(gn);
  gn.connect(master);
  o.start(t0);
  o.stop(t0 + dur + 0.02);
}

function chord(freqs, dur, type = 'triangle', vol = 0.5) {
  for (const f of freqs) tone(f, dur, type, vol);
}

export const sfx = {
  unlock() { ensure(); },
  flipper() { tone(180, 0.07, 'square', 0.5, 90); },
  note() { tone(660, 0.16, 'sine', 0.8, 990); },
  bank() { chord([523, 659, 784], 0.5, 'triangle', 0.5); },
  bumper() { tone(140, 0.12, 'sine', 0.9, 70); },
  sling() { tone(220, 0.08, 'square', 0.4, 160); },
  rail() { tone(392, 0.5, 'sawtooth', 0.35, 784); },
  solo() { chord([392, 494, 587, 784], 0.9, 'sawtooth', 0.35); },
  lock() { chord([330, 415], 0.35, 'triangle', 0.6); },
  jackpot() { chord([523, 659, 784, 1047], 1.1, 'triangle', 0.55); },
  headliner() { chord([392, 523, 659, 784, 1047], 1.4, 'sawtooth', 0.3); },
  save() { tone(880, 0.3, 'sine', 0.6, 1320); },
  drain() { tone(220, 0.5, 'sine', 0.5, 110); },
  tilt() { tone(90, 0.6, 'sawtooth', 0.5, 60); },
  launch() { tone(300, 0.3, 'sine', 0.5, 900); },
};
