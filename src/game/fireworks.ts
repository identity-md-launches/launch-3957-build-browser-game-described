// Fireworks behind the heads. Every shell belongs to one head: it climbs from behind that head in its
// color and bursts in that head's own way, so the show in the sky is the beat on the pads.
//   kick: a full round ball       snare: a tilted ring round a small core
//   hi-hat: a quick white crackle bass: a slow willow that hangs and falls
import * as THREE from 'three';
import { VOICES } from './voices';

interface Shell { x: number; y: number; vx: number; vy: number; wait: number; fuse: number; voice: number; size: number }

const GRAVITY = 5.2;

export class Fireworks {
  readonly points: THREE.Points;
  /**
   * Light the last bursts throw on the rock, 0 to 1. It swells and fades slowly: a full show opens ten shells
   * a second, and a light that answered each one would strobe.
   */
  flash = 0;
  private glowing = 0;
  readonly flashColor = new THREE.Color(0xffffff);
  private readonly position: Float32Array;
  private readonly color: Float32Array;
  private readonly velocity: Float32Array;
  private readonly base: Float32Array;
  private readonly age: Float32Array;
  private readonly life: Float32Array;
  /** How hard each spark falls, how fast it slows, and how much it flickers. */
  private readonly fall: Float32Array;
  private readonly slow: Float32Array;
  private readonly flicker: Float32Array;
  private readonly geometry = new THREE.BufferGeometry();
  private readonly shells: Shell[] = [];
  private readonly tints = VOICES.map((voice) => new THREE.Color(voice.color));
  private cursor = 0;

  constructor(private readonly room: number, glow: THREE.Texture, private readonly burst: (voice: number, size: number) => void) {
    this.position = new Float32Array(room * 3).fill(-999);
    this.color = new Float32Array(room * 3);
    this.velocity = new Float32Array(room * 3);
    this.base = new Float32Array(room * 3);
    this.age = new Float32Array(room).fill(1);
    this.life = new Float32Array(room).fill(1);
    this.fall = new Float32Array(room);
    this.slow = new Float32Array(room);
    this.flicker = new Float32Array(room);
    this.geometry.setAttribute('position', new THREE.BufferAttribute(this.position, 3));
    this.geometry.setAttribute('color', new THREE.BufferAttribute(this.color, 3));
    // Three sizes points without looking at the lens, and this one is long: 4.2 here is about 0.9 in the scene.
    this.points = new THREE.Points(this.geometry, new THREE.PointsMaterial({ map: glow, size: 4.2, vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
    this.points.frustumCulled = false;
  }

  /** Send one up from behind the ridge, to burst `rise` seconds after `wait`. */
  launch(x: number, height: number, wait: number, rise: number, voice: number, size: number): void {
    const from = 6;
    this.shells.push({ x: x * 0.8, y: from, vx: (x * 0.2) / rise, vy: (height - from) / rise, wait, fuse: rise, voice, size });
  }

  clear(): void { this.shells.length = 0; this.age.set(this.life); this.position.fill(-999); this.flash = 0; this.glowing = 0; }

  private spark(x: number, y: number, vx: number, vy: number, vz: number, life: number, tint: THREE.Color, bright: number, fall = 0.5, slow = 1.5, flicker = 0.4): void {
    const i = this.cursor;
    this.cursor = (this.cursor + 1) % this.room;
    this.position[i * 3] = x; this.position[i * 3 + 1] = y; this.position[i * 3 + 2] = -13;
    this.velocity[i * 3] = vx; this.velocity[i * 3 + 1] = vy; this.velocity[i * 3 + 2] = vz;
    this.base[i * 3] = tint.r * bright; this.base[i * 3 + 1] = tint.g * bright; this.base[i * 3 + 2] = tint.b * bright;
    this.age[i] = 0;
    this.life[i] = life;
    this.fall[i] = fall; this.slow[i] = slow; this.flicker[i] = flicker;
  }

  private open(shell: Shell, tint: THREE.Color): void {
    const many = this.room > 2000 ? 1 : 0.45;
    const { x, y, size } = shell;
    if (shell.voice === 1) {
      // A hoop tilted a different way each time, and a warm heart.
      const count = Math.floor(120 * many * size);
      const tilt = 0.25 + Math.random() * 0.5, turn = Math.random() * Math.PI;
      for (let i = 0; i < count; i += 1) {
        const a = (i / count) * Math.PI * 2;
        const u = Math.cos(a) * 11.5 * size, v = Math.sin(a) * 11.5 * size * tilt;
        this.spark(x, y, u * Math.cos(turn) - v * Math.sin(turn), u * Math.sin(turn) + v * Math.cos(turn) + 1, Math.sin(a) * 6, 1.3 + Math.random() * 0.3, tint, 2.6);
      }
      this.ball(x, y, Math.floor(40 * many * size), 3.6 * size, 0.9, WARM, 2.2, 0.5, 1.5, 0.4);
    } else if (shell.voice === 2) {
      // Quick, white-hot and gone, like the sound.
      this.ball(x, y, Math.floor(110 * many * size), 8.4 * size, 0.7, tint, 2.8, 0.3, 2.6, 1);
      this.ball(x, y, Math.floor(60 * many * size), 6 * size, 1, WHITE, 2.4, 0.3, 2.2, 1);
    } else if (shell.voice === 3) {
      this.ball(x, y, Math.floor(150 * many * size), 7.4 * size, 2.3, tint, 2.5, 0.62, 1.7, 0.25);
      this.ball(x, y, Math.floor(50 * many * size), 5.2 * size, 2.5, WARM, 2, 0.62, 1.7, 0.6);
    } else {
      this.ball(x, y, Math.floor(180 * many * size), 10 * size, 1.5, tint, 2.4, 0.5, 1.5, 0.4);
      this.ball(x, y, Math.floor(50 * many * size), 5 * size, 1.3, WARM, 2.2, 0.5, 1.5, 0.4);
    }
  }

  /** Sparks thrown evenly over a ball, so it reads round from the front. */
  private ball(x: number, y: number, count: number, speed: number, life: number, tint: THREE.Color, bright: number, fall: number, slow: number, flicker: number): void {
    for (let i = 0; i < count; i += 1) {
      const v = 1 - (2 * (i + 0.5)) / count;
      const ring = Math.sqrt(1 - v * v);
      const a = i * 2.39996;
      const push = speed * (0.86 + Math.random() * 0.2);
      this.spark(x, y, Math.cos(a) * ring * push, v * push + 1, Math.sin(a) * ring * push, life * (0.85 + Math.random() * 0.4), tint, bright, fall, slow, flicker);
    }
  }

  update(dt: number, calm: boolean): void {
    this.glowing = Math.max(0, this.glowing - dt * 0.55);
    this.flash += (this.glowing - this.flash) * (1 - Math.exp(-dt * 3));
    if (calm) this.flash = 0;
    for (let s = this.shells.length - 1; s >= 0; s -= 1) {
      const shell = this.shells[s];
      if (shell.wait > 0) { shell.wait -= dt; continue; }
      shell.fuse -= dt;
      shell.x += shell.vx * dt;
      shell.y += shell.vy * dt;
      this.spark(shell.x, shell.y, (Math.random() - 0.5) * 0.5, -1, 0, 0.5, this.tints[shell.voice % this.tints.length], 1.6);
      if (shell.fuse > 0) continue;
      this.shells.splice(s, 1);
      const tint = this.tints[shell.voice % this.tints.length];
      this.open(shell, tint);
      this.flashColor.lerp(tint, 0.22).lerp(WHITE, 0.08);
      this.glowing = Math.min(1, this.glowing + 0.45 * shell.size);
      this.burst(shell.voice, shell.size);
    }
    for (let i = 0; i < this.room; i += 1) {
      if (this.age[i] >= this.life[i]) { if (this.position[i * 3 + 1] !== -999) { this.position[i * 3 + 1] = -999; } continue; }
      this.age[i] += dt;
      const left = Math.max(0, 1 - this.age[i] / this.life[i]);
      const drag = Math.exp(-dt * this.slow[i]);
      this.velocity[i * 3] *= drag;
      this.velocity[i * 3 + 1] = this.velocity[i * 3 + 1] * drag - GRAVITY * dt * this.fall[i];
      this.velocity[i * 3 + 2] *= drag;
      this.position[i * 3] += this.velocity[i * 3] * dt;
      this.position[i * 3 + 1] += this.velocity[i * 3 + 1] * dt;
      this.position[i * 3 + 2] += this.velocity[i * 3 + 2] * dt;
      const twinkle = left < this.flicker[i] && !calm ? 0.35 + Math.random() * 1.2 : 1;
      // Dim while they are still packed together, or a fresh burst is one white glare.
      const spread = Math.min(1, this.age[i] / 0.34);
      const open = 0.05 + 0.95 * spread * spread;
      const fade = Math.pow(left, 1.3) * twinkle * open;
      this.color[i * 3] = this.base[i * 3] * fade;
      this.color[i * 3 + 1] = this.base[i * 3 + 1] * fade;
      this.color[i * 3 + 2] = this.base[i * 3 + 2] * fade;
    }
    this.geometry.getAttribute('position').needsUpdate = true;
    this.geometry.getAttribute('color').needsUpdate = true;
  }
}

const WARM = new THREE.Color(1, 0.8, 0.5);
const WHITE = new THREE.Color(1, 1, 1);
