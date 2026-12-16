// audio.js — every sound is synthesized with WebAudio: a soft music-box
// loop, chimes that climb as your combo grows, and a small fanfare.
// No audio files, nothing fetched.

let ctx = null;
let master = null;
let muted = false;
let musicTimer = null;
let step = 0;

const SCALE = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];
const MELODY = [0, 2, 4, 2, 5, 4, 2, 1, 0, 2, 4, 7, 5, 4, 2, 1];

function ensure() {
  if (ctx) return true;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return false;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = 0.5;
  master.connect(ctx.destination);
  return true;
}

function tone(freq, t, dur, type = 'sine', vol = 0.16) {
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.value = freq;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(master);
  o.start(t);
  o.stop(t + dur + 0.05);
}

export const audio = {
  get muted() { return muted; },
  unlock() {
    if (!ensure()) return;
    if (ctx.state === 'suspended') ctx.resume();
    if (!musicTimer && !muted) {
      const tick = () => {
        if (muted || !ctx) return;
        const note = MELODY[step % MELODY.length];
        tone(SCALE[note], ctx.currentTime, 1.4, 'triangle', 0.045);
        if (step % 4 === 0) tone(SCALE[note] / 2, ctx.currentTime, 2.2, 'sine', 0.05);
        step++;
      };
      tick();
      musicTimer = setInterval(tick, 460);
    }
  },
  toggleMute() {
    muted = !muted;
    if (master) master.gain.value = muted ? 0 : 0.5;
    if (!muted) this.unlock();
    return muted;
  },
  found(combo) {
    if (!ensure() || muted) return;
    const base = SCALE[Math.min(combo, SCALE.length - 1)];
    tone(base, ctx.currentTime, 0.5, 'sine', 0.2);
    tone(base * 1.5, ctx.currentTime + 0.07, 0.6, 'sine', 0.16);
    tone(base * 2, ctx.currentTime + 0.14, 0.7, 'triangle', 0.12);
  },
  wrong() {
    if (!ensure() || muted) return;
    tone(196, ctx.currentTime, 0.22, 'sawtooth', 0.06);
    tone(185, ctx.currentTime + 0.09, 0.28, 'sawtooth', 0.06);
  },
  hint() {
    if (!ensure() || muted) return;
    tone(1567.98, ctx.currentTime, 0.5, 'sine', 0.12);
    tone(2093, ctx.currentTime + 0.12, 0.6, 'sine', 0.1);
  },
  win() {
    if (!ensure() || muted) return;
    [0, 2, 4, 7].forEach((n, i) => {
      tone(SCALE[n], ctx.currentTime + i * 0.13, 0.9, 'triangle', 0.18);
      tone(SCALE[n] * 2, ctx.currentTime + i * 0.13, 0.9, 'sine', 0.08);
    });
  },
  lose() {
    if (!ensure() || muted) return;
    [4, 2, 1, 0].forEach((n, i) => tone(SCALE[n] / 2, ctx.currentTime + i * 0.18, 0.7, 'triangle', 0.14));
  },
};
