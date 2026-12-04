// echo-sounds.js — tiny WebAudio blips, no sound files, no network.
// Two notes up for a linked word, a low buzz for a snapped chain,
// a short arpeggio when the chain is complete. Silent until the
// player has interacted (browsers block audio before that anyway).
let audio = null;

function context() {
  if (audio) return audio;
  try {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    audio = Ctor ? new Ctor() : null;
  } catch {
    audio = null;
  }
  return audio;
}

function blip(freq, at, dur, type = "sine", vol = 0.08) {
  const ctx = context();
  if (!ctx) return;
  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(vol, ctx.currentTime + at);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + at + dur);
    osc.connect(gain).connect(ctx.destination);
    osc.start(ctx.currentTime + at);
    osc.stop(ctx.currentTime + at + dur);
  } catch {
    // Sound is garnish; a game that cannot beep still plays.
  }
}

export function playLinkSound() {
  blip(523.25, 0, 0.12);
  blip(783.99, 0.09, 0.18);
}

export function playSnapSound() {
  blip(160, 0, 0.25, "sawtooth", 0.06);
  blip(110, 0.12, 0.3, "sawtooth", 0.06);
}

export function playWinSound() {
  [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => blip(f, i * 0.1, 0.2));
}
