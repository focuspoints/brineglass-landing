// Original Web Audio: water, fog horn, bell, handling sounds and a short minor theme.
const MASTER = 0.5;
class SoundEngine {
 constructor() {
  this.ctx = null;
  this.master = null;
  this.water = null;
  this.muted = false;
  this.started = false;
 }
 /** Must be called from a click or key press; browsers keep audio asleep until then. */
 start() {
  if (this.started) {
   this.resume();
   return;
  }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  try {
   this.ctx = new AC();
   this.master = this.ctx.createGain();
   this.master.gain.value = this.muted ? 0 : MASTER;
   this.master.connect(this.ctx.destination);
   this.startWater();
   this.started = true;
   this.horn();
   this.landingTheme();
  } catch {
   this.ctx = null;
  }
 }
 resume() {
  if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
 }
 toggleMute() {
  this.muted = !this.muted;
  if (this.master && this.ctx) {
   this.master.gain.setTargetAtTime(this.muted ? 0 : MASTER, this.ctx.currentTime, 0.05);
  }
  return this.muted;
 }
 get running() {
  return Boolean(this.ctx && this.master);
 }
 now() {
  return this.ctx ? this.ctx.currentTime : 0;
 }
 tone(freq, duration, { type = 'sine', gain = 0.08, attack = 0.01, decay = null, when = 0, filter = 0, detune = 0 } = {}) {
  if (!this.running) return;
  const t = this.now() + when;
  const osc = this.ctx.createOscillator();
  const env = this.ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  osc.detune.value = detune;
  let node = osc;
  if (filter > 0) {
   const lp = this.ctx.createBiquadFilter();
   lp.type = 'lowpass';
   lp.frequency.value = filter;
   osc.connect(lp);
   node = lp;
  }
  node.connect(env);
  env.connect(this.master);
  const peak = Math.max(0.0001, gain);
  env.gain.setValueAtTime(0.0001, t);
  env.gain.linearRampToValueAtTime(peak, t + attack);
  env.gain.exponentialRampToValueAtTime(0.0001, t + duration);
  osc.start(t);
  osc.stop(t + duration + 0.05);
 }
 noise(duration, { gain = 0.04, type = 'lowpass', frequency = 800, when = 0, q = 0.7 } = {}) {
  if (!this.running) return;
  const t = this.now() + when;
  const length = Math.max(1, Math.floor(this.ctx.sampleRate * duration));
  const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < length; i += 1) {
   const white = Math.random() * 2 - 1;
   last = last * 0.96 + white * 0.04;
   data[i] = last * 3.2;
  }
  const src = this.ctx.createBufferSource();
  src.buffer = buffer;
  const filter = this.ctx.createBiquadFilter();
  filter.type = type;
  filter.frequency.value = frequency;
  filter.Q.value = q;
  const env = this.ctx.createGain();
  env.gain.setValueAtTime(0.0001, t);
  env.gain.linearRampToValueAtTime(gain, t + 0.02);
  env.gain.exponentialRampToValueAtTime(0.0001, t + duration);
  src.connect(filter);
  filter.connect(env);
  env.connect(this.master);
  src.start(t);
  src.stop(t + duration + 0.02);
 }
 startWater() {
  if (!this.running) return;
  const length = Math.floor(this.ctx.sampleRate * 5);
  const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let brown = 0;
  for (let i = 0; i < length; i += 1) {
   brown = (brown + (Math.random() * 2 - 1) * 0.035) * 0.995;
   data[i] = brown * 3;
  }
  const src = this.ctx.createBufferSource();
  src.buffer = buffer;
  src.loop = true;
  const filter = this.ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 420;
  const lfo = this.ctx.createOscillator();
  const lfoGain = this.ctx.createGain();
  lfo.frequency.value = 0.09;
  lfoGain.gain.value = 130;
  lfo.connect(lfoGain);
  lfoGain.connect(filter.frequency);
  const env = this.ctx.createGain();
  env.gain.value = 0.05;
  src.connect(filter);
  filter.connect(env);
  env.connect(this.master);
  src.start();
  lfo.start();
  this.water = { src, lfo, env };
 }
 horn() {
  this.tone(73, 2.6, { type: 'triangle', gain: 0.055, attack: 0.35, filter: 230 });
  this.tone(110, 2.4, { type: 'sine', gain: 0.035, attack: 0.4, filter: 260, detune: -8 });
  this.tone(146, 2.1, { type: 'sine', gain: 0.018, attack: 0.5, detune: 5 });
 }
 landingTheme() {
  if (!this.running) return;
  const notes = [146.83, 174.61, 220.0, 196.0, 174.61, 130.81];
  notes.forEach((f, i) => {
   this.tone(f, 2.2, {
    type: 'triangle',
    gain: 0.028,
    attack: 0.08,
    when: 1.2 + i * 0.9,
    filter: 900,
   });
   this.tone(f * 2, 1.4, { type: 'sine', gain: 0.008, attack: 0.15, when: 1.2 + i * 0.9 });
  });
 }
 tick() {
  this.tone(880, 0.07, { type: 'square', gain: 0.022, attack: 0.002, filter: 2200 });
  this.noise(0.03, { gain: 0.012, frequency: 2500, type: 'highpass' });
 }
 pick() {
  this.tone(392, 0.16, { type: 'triangle', gain: 0.035, filter: 1400 });
  this.tone(587.33, 0.22, { type: 'sine', gain: 0.02, when: 0.04 });
 }
 paper() {
  this.noise(0.22, { gain: 0.03, frequency: 2600, type: 'highpass' });
 }
 talk() {
  this.tone(196, 0.1, { type: 'sine', gain: 0.018, filter: 600 });
 }
 creak() {
  if (!this.running) return;
  const t = this.now();
  const osc = this.ctx.createOscillator();
  const env = this.ctx.createGain();
  const filter = this.ctx.createBiquadFilter();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(140, t);
  osc.frequency.linearRampToValueAtTime(84, t + 0.45);
  filter.type = 'lowpass';
  filter.frequency.value = 520;
  env.gain.setValueAtTime(0.0001, t);
  env.gain.linearRampToValueAtTime(0.035, t + 0.05);
  env.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
  osc.connect(filter);
  filter.connect(env);
  env.connect(this.master);
  osc.start(t);
  osc.stop(t + 0.55);
  this.noise(0.2, { gain: 0.02, frequency: 700, when: 0.05 });
 }
 wick() {
  this.noise(0.18, { gain: 0.02, frequency: 1600, type: 'bandpass', q: 1.4 });
 }
 lamp() {
  if (!this.running) return;
  this.noise(0.42, { gain: 0.035, frequency: 900, type: 'bandpass', q: 0.8 });
  this.tone(220, 0.7, { type: 'triangle', gain: 0.04, attack: 0.06, filter: 800 });
  this.tone(329.63, 0.9, { type: 'sine', gain: 0.026, attack: 0.1, when: 0.08 });
  this.tone(440, 1.1, { type: 'sine', gain: 0.018, attack: 0.15, when: 0.16 });
 }
 clank() {
  [523, 790, 1180, 1660].forEach((f, i) => {
   this.tone(f, 0.5 - i * 0.07, { type: 'triangle', gain: 0.02, attack: 0.003, filter: 3200 });
  });
 }
 latch() {
  this.tone(320, 0.08, { type: 'square', gain: 0.03, filter: 900 });
  this.tone(150, 0.2, { type: 'triangle', gain: 0.03, when: 0.05, filter: 500 });
  this.noise(0.08, { gain: 0.02, frequency: 1600 });
 }
 stamp() {
  this.tone(92, 0.24, { type: 'sine', gain: 0.06, attack: 0.004, filter: 260 });
  this.noise(0.09, { gain: 0.03, frequency: 700, type: 'lowpass' });
 }
 /** The fog bell: inharmonic partials with long, uneven decays. */
 bell() {
  if (!this.running) return;
  const base = 146.83;
  const partials = [1, 2.02, 3.01, 4.23, 5.41, 6.79];
  partials.forEach((ratio, i) => {
   this.tone(base * ratio, 4.4 - i * 0.35, {
    type: 'sine',
    gain: 0.075 / (i * 0.8 + 1),
    attack: 0.006,
    when: i * 0.004,
   });
  });
  this.noise(0.1, { gain: 0.03, frequency: 900 });
  this.tone(base / 2, 5.2, { type: 'sine', gain: 0.03, attack: 0.01 });
 }
 ending() {
  if (!this.running) return;
  const chord = [146.83, 174.61, 220.0, 293.66, 349.23];
  chord.forEach((f, i) => {
   this.tone(f, 5.5, { type: 'triangle', gain: 0.022, attack: 0.4, when: i * 0.16, filter: 1000 });
   this.tone(f * 2, 3.4, { type: 'sine', gain: 0.008, attack: 0.6, when: i * 0.16 });
  });
  this.tone(73.42, 6, { type: 'sine', gain: 0.03, attack: 0.5 });
 }
}
export const sound = new SoundEngine();
