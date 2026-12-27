// Everything heard. Each head is a drum with a throat: the drum gives the hit, and a pair of formant
// filters gives it a vowel, so the mountain sounds as if it were singing. Under them, wind over rock and
// a low chord that swells as the bar fills up.
import type { Kit } from '../platform/kit/types';

export interface Sound {
  /** Sing one head at a moment on the audio clock (0 for now). */
  hit(voice: number, time: number, strength: number): void;
  /** A pad pressed in or out, a sign, the sun taken hold of. */
  tick(kind: 'on' | 'off' | 'grab' | 'wipe' | 'notch'): void;
  /** A shell opens, in the voice of the head it belongs to. */
  burst(voice: number, size: number): void;
  /** Four steps in a row are filled; `quarter` is which four, 0 to 3. */
  quarter(quarter: number): void;
  /** The bar has become whole. */
  whole(): void;
  bow(): void;
  update(dt: number, fill: number, night: number): void;
  /** How loud the loop is, 0 to 1. The menus let it fade away. */
  level(value: number, seconds: number): void;
}

const BASS = 55;

export function createSound(kit: Kit): Sound {
  const { ctx, out } = kit.audio;
  const glue = ctx.createDynamicsCompressor();
  glue.threshold.value = -14;
  glue.ratio.value = 4;
  glue.attack.value = 0.004;
  glue.release.value = 0.14;
  glue.connect(out);
  const loop = ctx.createGain();
  loop.connect(glue);
  const near = ctx.createGain();
  near.connect(glue);

  const noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const grain = noise.getChannelData(0);
  for (let i = 0; i < grain.length; i += 1) grain[i] = Math.random() * 2 - 1;

  // The canyon: two seconds of decaying noise, with a slap back from the far wall.
  const canyon = ctx.createConvolver();
  const length = Math.floor(ctx.sampleRate * 2);
  const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let side = 0; side < 2; side += 1) {
    const data = impulse.getChannelData(side);
    let soft = 0;
    for (let i = 0; i < length; i += 1) {
      const t = i / length;
      soft += ((Math.random() * 2 - 1) - soft) * (0.65 - t * 0.5);
      data[i] = soft * Math.pow(1 - t, 3.4);
      if (i === Math.floor(ctx.sampleRate * (0.17 + side * 0.03))) data[i] += 0.8;
    }
  }
  canyon.buffer = impulse;
  const wet = ctx.createGain();
  wet.gain.value = 0.3;
  canyon.connect(wet).connect(glue);
  const loopSend = ctx.createGain();
  loopSend.gain.value = 0.32;
  loop.connect(loopSend).connect(canyon);
  const nearSend = ctx.createGain();
  nearSend.gain.value = 0.4;
  near.connect(nearSend).connect(canyon);

  const fall = (gain: GainNode, at: number, attack: number, peak: number, seconds: number): void => {
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), at + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + seconds);
  };
  const tone = (into: AudioNode, type: OscillatorType, from: number, to: number, at: number, seconds: number, peak: number, slide = seconds, attack = 0.003): void => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(from, at);
    if (from !== to) osc.frequency.exponentialRampToValueAtTime(to, at + slide);
    fall(gain, at, attack, peak, seconds);
    osc.connect(gain).connect(into);
    osc.start(at);
    osc.stop(at + seconds + 0.03);
  };
  const hiss = (into: AudioNode, type: BiquadFilterType, from: number, to: number, q: number, at: number, seconds: number, peak: number, attack = 0.002): void => {
    const source = ctx.createBufferSource();
    source.buffer = noise;
    source.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.Q.value = q;
    filter.frequency.setValueAtTime(from, at);
    if (from !== to) filter.frequency.exponentialRampToValueAtTime(to, at + seconds);
    const gain = ctx.createGain();
    fall(gain, at, attack, peak, seconds);
    source.connect(filter).connect(gain).connect(into);
    source.start(at, Math.random() * 1.5);
    source.stop(at + seconds + 0.03);
  };
  /** A sung vowel: a buzz through two resonances that move as the mouth does. */
  const vowel = (into: AudioNode, pitch: number, at: number, seconds: number, peak: number, first: [number, number], second: [number, number]): void => {
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(pitch * 1.03, at);
    osc.frequency.exponentialRampToValueAtTime(pitch, at + 0.05);
    const gain = ctx.createGain();
    fall(gain, at, 0.012, peak, seconds);
    for (const [from, to] of [first, second]) {
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.Q.value = 7;
      filter.frequency.setValueAtTime(from, at);
      filter.frequency.exponentialRampToValueAtTime(to, at + seconds * 0.6);
      osc.connect(filter).connect(gain);
    }
    gain.connect(into);
    osc.start(at);
    osc.stop(at + seconds + 0.03);
  };

  // Wind, always.
  const breeze = ctx.createBufferSource();
  breeze.buffer = noise;
  breeze.loop = true;
  const windFilter = ctx.createBiquadFilter();
  windFilter.type = 'bandpass';
  windFilter.frequency.value = 360;
  windFilter.Q.value = 0.6;
  const wind = ctx.createGain();
  wind.gain.value = 0.05;
  breeze.connect(windFilter).connect(wind).connect(out);
  breeze.start();
  // A low open chord on the bass note.
  const chordFilter = ctx.createBiquadFilter();
  chordFilter.type = 'lowpass';
  chordFilter.frequency.value = 260;
  const chord = ctx.createGain();
  chord.gain.value = 0.0001;
  chordFilter.connect(chord).connect(out);
  chord.connect(nearSend);
  for (const [ratio, cents] of [[2, -5], [2, 6], [3, 3], [4, -4], [4.8, 5]]) {
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.value = BASS * ratio;
    osc.detune.value = cents;
    osc.connect(chordFilter);
    osc.start();
  }
  let clock = 0;

  return {
    hit(voice, time, strength) {
      const live = time <= 0;
      const at = live ? ctx.currentTime + 0.004 : Math.max(time, ctx.currentTime);
      const into = live ? near : loop;
      const s = strength;
      if (voice === 0) {
        tone(into, 'sine', 158, 46, at, 0.36, 0.95 * s, 0.11);
        hiss(into, 'lowpass', 2400, 300, 0.7, at, 0.03, 0.35 * s);
        vowel(into, 92, at, 0.2, 0.5 * s, [520, 300], [900, 640]);
      } else if (voice === 1) {
        hiss(into, 'highpass', 1500, 2400, 0.6, at, 0.17, 0.42 * s);
        tone(into, 'triangle', 235, 165, at, 0.12, 0.42 * s, 0.06);
        hiss(into, 'bandpass', 1250, 950, 5, at, 0.13, 0.9 * s);
        vowel(into, 196, at, 0.11, 0.3 * s, [780, 640], [1350, 1150]);
      } else if (voice === 2) {
        hiss(into, 'highpass', 7200, 8200, 0.8, at, 0.065, 0.34 * s, 0.001);
        hiss(into, 'bandpass', 5200, 6400, 4, at, 0.05, 0.3 * s, 0.001);
      } else {
        tone(into, 'sine', BASS, BASS, at, 0.5, 0.6 * s, 0.5, 0.01);
        tone(into, 'triangle', BASS * 2, BASS * 2, at, 0.36, 0.16 * s, 0.36, 0.01);
        vowel(into, BASS, at, 0.46, 0.85 * s, [300, 430], [620, 820]);
      }
    },
    tick(kind) {
      const at = ctx.currentTime + 0.003;
      if (kind === 'on') { tone(near, 'triangle', 720, 980, at, 0.07, 0.07); hiss(near, 'bandpass', 2600, 2600, 3, at, 0.03, 0.2); }
      else if (kind === 'off') { tone(near, 'triangle', 560, 360, at, 0.08, 0.06); hiss(near, 'bandpass', 1300, 1300, 3, at, 0.03, 0.16); }
      else if (kind === 'grab') tone(near, 'sine', 660, 990, at, 0.22, 0.06);
      else if (kind === 'notch') hiss(near, 'bandpass', 3400, 3400, 6, at, 0.022, 0.2);
      else hiss(near, 'bandpass', 2200, 420, 1.4, at, 0.5, 0.35, 0.03);
    },
    burst(voice, size) {
      const at = ctx.currentTime + 0.003;
      const deep = voice === 0 ? 1.15 : voice === 3 ? 1 : voice === 1 ? 0.7 : 0.35;
      tone(near, 'sine', voice === 3 ? 84 : 110, 38, at, voice === 3 ? 0.8 : 0.5, 0.26 * size * deep, 0.3);
      hiss(near, 'lowpass', voice === 1 ? 2800 : 1600, 240, 0.7, at, 0.6, 0.24 * size * deep);
      // Crackle: most of it from the hi-hat's shells.
      const sparks = voice === 2 ? 10 : 3;
      for (let i = 0; i < sparks; i += 1) hiss(near, 'highpass', 4200, 5200, 1, at + 0.18 + Math.random() * 0.8, 0.02 + Math.random() * 0.03, 0.07 * size, 0.001);
    },
    quarter(quarter) {
      const at = ctx.currentTime + 0.01;
      const root = [4, 4.8, 6, 8][quarter] || 4;
      tone(near, 'triangle', BASS * root, BASS * root, at, 0.5, 0.07, 0.5, 0.006);
      tone(near, 'triangle', BASS * root * 1.5, BASS * root * 1.5, at + 0.08, 0.7, 0.07, 0.7, 0.006);
    },
    whole() {
      const at = ctx.currentTime + 0.01;
      [4, 6, 8, 9.6, 12, 16].forEach((ratio, i) => tone(near, 'triangle', BASS * ratio, BASS * ratio, at + i * 0.07, 1.6, 0.075, 1.6, 0.01));
    },
    bow() {
      const at = ctx.currentTime + 0.01;
      [16, 12, 9.6, 8, 6, 4].forEach((ratio, i) => tone(near, 'triangle', BASS * ratio, BASS * ratio, at + i * 0.16, 2, 0.08, 2, 0.01));
    },
    update(dt, fill, night) {
      clock += dt;
      const now = ctx.currentTime;
      windFilter.frequency.setTargetAtTime(350 + Math.sin(clock * 0.21) * 130 + Math.sin(clock * 0.53) * 70, now, 0.5);
      wind.gain.setTargetAtTime(0.05 + Math.sin(clock * 0.27) * 0.018 + Math.sin(clock * 0.7) * 0.009, now, 0.5);
      chord.gain.setTargetAtTime(0.012 + fill * 0.03, now, 0.8);
      chordFilter.frequency.setTargetAtTime(220 + fill * 420 + night * 500, now, 0.8);
    },
    level(value, seconds) {
      loop.gain.cancelScheduledValues(ctx.currentTime);
      loop.gain.setTargetAtTime(Math.max(0.0001, value), ctx.currentTime, Math.max(0.01, seconds / 3));
    },
  };
}
