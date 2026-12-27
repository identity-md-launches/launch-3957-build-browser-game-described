// Fireworks behind the heads. A shell climbs for one beat and bursts on the next.
import * as THREE from 'three';
import { VOICES } from './voices';

interface Shell { x: number; y: number; vx: number; vy: number; wait: number; fuse: number; color: number; size: number }

const GRAVITY = 5.2;

export class Fireworks {
  readonly points: THREE.Points;
  /** Light the last bursts throw on the rock, 1 falling to 0. */
  flash = 0;
  readonly flashColor = new THREE.Color(0xffffff);
  private readonly position: Float32Array;
  private readonly color: Float32Array;
  private readonly velocity: Float32Array;
  private readonly base: Float32Array;
  private readonly age: Float32Array;
  private readonly life: Float32Array;
  private readonly geometry = new THREE.BufferGeometry();
  private readonly shells: Shell[] = [];
  private readonly tints = VOICES.map((voice) => new THREE.Color(voice.color));
  private cursor = 0;

  constructor(private readonly room: number, glow: THREE.Texture, private readonly burst: (size: number) => void) {
    this.position = new Float32Array(room * 3).fill(-999);
    this.color = new Float32Array(room * 3);
    this.velocity = new Float32Array(room * 3);
    this.base = new Float32Array(room * 3);
    this.age = new Float32Array(room).fill(1);
    this.life = new Float32Array(room).fill(1);
    this.geometry.setAttribute('position', new THREE.BufferAttribute(this.position, 3));
    this.geometry.setAttribute('color', new THREE.BufferAttribute(this.color, 3));
    // Three sizes points without looking at the lens, and this one is long: 5 here is a little over 1 in the scene.
    this.points = new THREE.Points(this.geometry, new THREE.PointsMaterial({ map: glow, size: 5, vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
    this.points.frustumCulled = false;
  }

  /** Send one up from behind the ridge, to burst `rise` seconds after `wait`. */
  launch(x: number, height: number, wait: number, rise: number, color: number, size: number): void {
    const from = 6;
    this.shells.push({ x: x * 0.8, y: from, vx: (x * 0.2) / rise, vy: (height - from) / rise, wait, fuse: rise, color, size });
  }

  clear(): void { this.shells.length = 0; this.age.set(this.life); this.position.fill(-999); this.flash = 0; }

  private spark(x: number, y: number, vx: number, vy: number, vz: number, life: number, tint: THREE.Color, bright: number): void {
    const i = this.cursor;
    this.cursor = (this.cursor + 1) % this.room;
    this.position[i * 3] = x; this.position[i * 3 + 1] = y; this.position[i * 3 + 2] = -13;
    this.velocity[i * 3] = vx; this.velocity[i * 3 + 1] = vy; this.velocity[i * 3 + 2] = vz;
    this.base[i * 3] = tint.r * bright; this.base[i * 3 + 1] = tint.g * bright; this.base[i * 3 + 2] = tint.b * bright;
    this.age[i] = 0;
    this.life[i] = life;
  }

  update(dt: number, calm: boolean): void {
    this.flash = Math.max(0, this.flash - dt * 2.2);
    for (let s = this.shells.length - 1; s >= 0; s -= 1) {
      const shell = this.shells[s];
      if (shell.wait > 0) { shell.wait -= dt; continue; }
      shell.fuse -= dt;
      shell.x += shell.vx * dt;
      shell.y += shell.vy * dt;
      this.spark(shell.x, shell.y, (Math.random() - 0.5) * 0.5, -1, 0, 0.5, WARM, 1.6);
      if (shell.fuse > 0) continue;
      this.shells.splice(s, 1);
      const tint = this.tints[shell.color % this.tints.length];
      const count = Math.floor((this.room > 2000 ? 230 : 100) * shell.size);
      const speed = 9.5 * shell.size;
      for (let i = 0; i < count; i += 1) {
        // Even over a ball, so it reads round from the front.
        const v = 1 - (2 * (i + 0.5)) / count;
        const ring = Math.sqrt(1 - v * v);
        const a = i * 2.39996;
        const push = speed * (0.86 + Math.random() * 0.2);
        this.spark(shell.x, shell.y, Math.cos(a) * ring * push, v * push + 1, Math.sin(a) * ring * push, 1.3 + Math.random() * 0.7, i % 5 === 0 ? WARM : tint, 2.3);
      }
      this.flashColor.copy(tint);
      if (!calm) this.flash = Math.min(1, this.flash + 0.55 * shell.size);
      this.burst(shell.size);
    }
    const drag = Math.exp(-dt * 1.5);
    for (let i = 0; i < this.room; i += 1) {
      if (this.age[i] >= this.life[i]) { if (this.position[i * 3 + 1] !== -999) { this.position[i * 3 + 1] = -999; } continue; }
      this.age[i] += dt;
      const left = Math.max(0, 1 - this.age[i] / this.life[i]);
      this.velocity[i * 3] *= drag;
      this.velocity[i * 3 + 1] = this.velocity[i * 3 + 1] * drag - GRAVITY * dt * 0.5;
      this.velocity[i * 3 + 2] *= drag;
      this.position[i * 3] += this.velocity[i * 3] * dt;
      this.position[i * 3 + 1] += this.velocity[i * 3 + 1] * dt;
      this.position[i * 3 + 2] += this.velocity[i * 3 + 2] * dt;
      const twinkle = left < 0.4 && !calm ? 0.5 + Math.random() : 1;
      const fade = Math.pow(left, 1.3) * twinkle;
      this.color[i * 3] = this.base[i * 3] * fade;
      this.color[i * 3 + 1] = this.base[i * 3 + 1] * fade;
      this.color[i * 3 + 2] = this.base[i * 3 + 2] * fade;
    }
    this.geometry.getAttribute('position').needsUpdate = true;
    this.geometry.getAttribute('color').needsUpdate = true;
  }
}

const WARM = new THREE.Color(1, 0.8, 0.5);
