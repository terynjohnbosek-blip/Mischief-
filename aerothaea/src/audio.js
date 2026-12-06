// A small generated soundscape: wind, water, birds, crickets and a voice for each realm. Off until the player turns it on.
let ctx = null, master = null, on = false, N = {};
const PENTA = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66];
function noiseBuf(brown) { const len = ctx.sampleRate * 2, b = ctx.createBuffer(1, len, ctx.sampleRate), d = b.getChannelData(0); let last = 0; for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; if (brown) { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; } else d[i] = w; } return b; }
function loop(buf, filterType, freq, q, gain) { const s = ctx.createBufferSource(); s.buffer = buf; s.loop = true; const f = ctx.createBiquadFilter(); f.type = filterType; f.frequency.value = freq; f.Q.value = q; const g = ctx.createGain(); g.gain.value = gain; s.connect(f).connect(g).connect(master); s.start(); return { f, g }; }
function init() {
  ctx = new (window.AudioContext || window.webkitAudioContext)();
  master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
  const brown = noiseBuf(true); N.white = noiseBuf(false);
  N.wind = loop(brown, 'lowpass', 500, 0.5, 0.2);
  N.water = loop(N.white, 'bandpass', 700, 0.6, 0);
  const o = ctx.createOscillator(), og = ctx.createGain(); o.type = 'sine'; o.frequency.value = 55; og.gain.value = 0; o.connect(og).connect(master); o.start(); N.drone = og; N.droneO = o;
  // a soft buzz that rises when bees are close
  const bz = ctx.createOscillator(), bf = ctx.createBiquadFilter(), bg = ctx.createGain(), lfo = ctx.createOscillator(), lg = ctx.createGain(); bz.type = 'sawtooth'; bz.frequency.value = 190; bf.type = 'bandpass'; bf.frequency.value = 420; bf.Q.value = 3; bg.gain.value = 0; lfo.frequency.value = 7; lg.gain.value = 18; lfo.connect(lg).connect(bz.frequency); bz.connect(bf).connect(bg).connect(master); bz.start(); lfo.start(); N.buzz = bg;
}
export function setSound(v) {
  try { if (!ctx) init(); ctx.resume(); } catch (e) { return false; }
  on = v; master.gain.setTargetAtTime(v ? 0.8 : 0, ctx.currentTime, 0.4); return true;
}
export const soundOn = () => on;
function env(g, now, a, peak, dec) { g.gain.setValueAtTime(0, now); g.gain.linearRampToValueAtTime(peak, now + a); g.gain.exponentialRampToValueAtTime(0.0001, now + a + dec); }
function tone(f, type, peak, dec, glide) { const now = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, now); if (glide) o.frequency.exponentialRampToValueAtTime(f * glide, now + dec * 0.6); env(g, now, 0.01, peak, dec); o.connect(g).connect(master); o.start(now); o.stop(now + dec + 0.1); }
function burst(type, freq, peak, dec) { const now = ctx.currentTime, s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = N.white; f.type = type; f.frequency.value = freq; env(g, now, 0.005, peak, dec); s.connect(f).connect(g).connect(master); s.start(now, Math.random()); s.stop(now + dec + 0.05); }
function chirp() { const f = 2200 + Math.random() * 1600, n = 2 + (Math.random() * 3 | 0); for (let i = 0; i < n; i++) setTimeout(() => on && tone(f * (1 + i * 0.07), 'sine', 0.05, 0.12, 1.5), i * 110); }
function cricket() { for (let i = 0; i < 3; i++) setTimeout(() => on && tone(4300 + Math.random() * 300, 'square', 0.008, 0.04), i * 60); }
export function clink() { if (!on) return; tone(1900 + Math.random() * 600, 'triangle', 0.06, 0.16, 0.7); burst('highpass', 2600, 0.05, 0.06); }
export function forged() { if (!on) return; for (let i = 0; i < 3; i++) setTimeout(() => on && tone(1500 + i * 260, 'triangle', 0.06, 0.25, 0.8), i * 140); setTimeout(() => on && burst('bandpass', 900, 0.06, 0.35), 420); }
export function ding() { if (!on) return; tone(880, 'triangle', 0.09, 0.6); setTimeout(() => on && tone(1318.5, 'triangle', 0.08, 0.9), 120); }
export function updateSound(dt, t, e) {
  if (!ctx || !on) return;
  const now = ctx.currentTime;
  N.wind.f.frequency.setTargetAtTime(320 + e.height * 18 + Math.sin(t * 0.21) * 160, now, 0.6);
  const tn = e.tunnel || 0;
  N.wind.g.gain.setTargetAtTime((0.14 + Math.min(0.2, e.height * 0.006)) * (1 - 0.8 * tn), now, 0.6);
  if (tn > 0.4 && Math.random() < dt * 0.9) tone(1250 + Math.random() * 700, 'sine', 0.035, 0.25, 0.55); // drips in the tunnels
  N.buzz && N.buzz.gain.setTargetAtTime(Math.min(0.035, (e.buzz || 0) * 0.035), now, 0.2);
  N.water.g.gain.setTargetAtTime(e.water * 0.16, now, 0.4); N.water.f.frequency.setTargetAtTime(600 + Math.sin(t * 0.9) * 180, now, 0.3);
  N.drone.gain.setTargetAtTime(e.world === 'clay' ? 0.05 : 0, now, 1);
  const day = e.night < 0.5;
  if (e.world === 'region' && tn < 0.5) { if (day && Math.random() < dt * 0.35) chirp(); if (!day && Math.random() < dt * 1.6) cricket(); }
  if (e.world === 'fabric' && Math.random() < dt * 0.45) tone(PENTA[Math.random() * PENTA.length | 0], 'sine', 0.035, 2.4);
  if (e.world === 'clay' && Math.random() < dt * 0.8) burst('highpass', 2500, 0.03, 0.05);
  if (e.world === 'artists') { if (Math.random() < dt * 0.5) burst('bandpass', 3200, 0.04, 0.16); if (Math.random() < dt * 0.25) tone(PENTA[Math.random() * 5 | 0] / 2, 'triangle', 0.04, 1.2); }
}
