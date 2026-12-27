// The small answers to the player's hand. A pad that is lit sends a mote of its color up to the head it
// belongs to; one that is put out drops an ember; a head sung by hand shakes grit loose from the rock.
import * as THREE from 'three';
import type { Surface } from './textures';
import { VOICES } from './voices';

const MOTES = 48;
const CHIPS = 60;
const GROUND = -0.4;

interface Mote { age: number; life: number; voice: number; from: THREE.Vector3; to: THREE.Vector3; rise: number }
interface Chip { age: number; at: THREE.Vector3; speed: THREE.Vector3; size: number; spin: number }

export class Answers {
  readonly group = new THREE.Group();
  private readonly motes: Mote[] = [];
  private readonly chips: Chip[] = [];
  private readonly position = new Float32Array(MOTES * 3).fill(-999);
  private readonly color = new Float32Array(MOTES * 3);
  private readonly geometry = new THREE.BufferGeometry();
  private readonly stones: THREE.InstancedMesh;
  private readonly tints = VOICES.map((voice) => new THREE.Color(voice.color));
  private readonly put = new THREE.Object3D();
  private nextMote = 0;
  private nextChip = 0;

  constructor(glow: THREE.Texture, rock: Surface, private readonly arrive: (voice: number) => void) {
    for (let i = 0; i < MOTES; i += 1) this.motes.push({ age: 9, life: 1, voice: 0, from: new THREE.Vector3(), to: new THREE.Vector3(), rise: 0 });
    for (let i = 0; i < CHIPS; i += 1) this.chips.push({ age: 9, at: new THREE.Vector3(), speed: new THREE.Vector3(), size: 0.1, spin: 0 });
    this.geometry.setAttribute('position', new THREE.BufferAttribute(this.position, 3));
    this.geometry.setAttribute('color', new THREE.BufferAttribute(this.color, 3));
    const points = new THREE.Points(this.geometry, new THREE.PointsMaterial({ map: glow, size: 8, vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, fog: false }));
    points.frustumCulled = false;
    this.stones = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1, 0), new THREE.MeshStandardMaterial({ map: rock.map, bumpMap: rock.bump, color: 0xc9bfb2, roughness: 0.95 }), CHIPS);
    this.stones.frustumCulled = false;
    this.stones.castShadow = true;
    this.group.add(points, this.stones);
    this.clear();
  }

  clear(): void {
    for (const mote of this.motes) mote.age = 9;
    for (const chip of this.chips) chip.age = 9;
  }

  private mote(voice: number, from: THREE.Vector3, life: number, rise: number): Mote {
    const mote = this.motes[this.nextMote];
    this.nextMote = (this.nextMote + 1) % MOTES;
    mote.age = 0; mote.life = life; mote.voice = voice; mote.rise = rise;
    mote.from.copy(from);
    return mote;
  }

  /** From a pad up to its head. */
  fly(voice: number, from: THREE.Vector3, to: THREE.Vector3): void { this.mote(voice, from, 0.36, 2.2).to.copy(to); }

  /** From a pad down to the ground. */
  drop(voice: number, from: THREE.Vector3): void {
    const mote = this.mote(voice, from, 0.3, 0.5);
    mote.to.copy(from);
    mote.to.y -= 1.6;
    mote.to.z += 1.2;
  }

  /** Grit from under the brow and the chin of a head that was made to sing. */
  shake(mouth: THREE.Vector3): void {
    for (let i = 0; i < 10; i += 1) {
      const chip = this.chips[this.nextChip];
      this.nextChip = (this.nextChip + 1) % CHIPS;
      chip.age = 0;
      chip.at.set(mouth.x + (Math.random() - 0.5) * 5.4, mouth.y + (i % 2 === 0 ? 3.4 : -1.4) + Math.random(), mouth.z - 0.2 + Math.random() * 0.8);
      chip.speed.set((Math.random() - 0.5) * 3, 1 + Math.random() * 2.6, 1.4 + Math.random() * 1.6);
      chip.size = 0.07 + Math.random() * 0.13;
      chip.spin = (Math.random() - 0.5) * 14;
    }
  }

  update(dt: number): void {
    this.motes.forEach((mote, i) => {
      if (mote.age > mote.life) { this.position[i * 3 + 1] = -999; return; }
      mote.age += dt;
      const t = Math.min(1, mote.age / mote.life);
      const go = t * t * (3 - 2 * t);
      this.position[i * 3] = mote.from.x + (mote.to.x - mote.from.x) * go;
      this.position[i * 3 + 1] = mote.from.y + (mote.to.y - mote.from.y) * go + Math.sin(t * Math.PI) * mote.rise;
      this.position[i * 3 + 2] = mote.from.z + (mote.to.z - mote.from.z) * go + Math.sin(t * Math.PI) * 1.5;
      const tint = this.tints[mote.voice];
      const bright = 2.2 * (1 - t * t * 0.7);
      this.color[i * 3] = tint.r * bright; this.color[i * 3 + 1] = tint.g * bright; this.color[i * 3 + 2] = tint.b * bright;
      if (mote.age > mote.life && mote.rise > 1) this.arrive(mote.voice);
    });
    this.chips.forEach((chip, i) => {
      chip.age += dt;
      if (chip.age < 1.6) {
        chip.speed.y -= 20 * dt;
        chip.at.addScaledVector(chip.speed, dt);
        if (chip.at.y < GROUND && chip.speed.y < 0) { chip.at.y = GROUND; chip.speed.set(chip.speed.x * 0.4, -chip.speed.y * 0.3, chip.speed.z * 0.4); }
      }
      this.put.position.copy(chip.at);
      this.put.rotation.set(chip.age * chip.spin, chip.age * chip.spin * 0.7, 0);
      this.put.scale.setScalar(chip.age < 1.6 ? chip.size * Math.min(1, (1.6 - chip.age) * 4) : 0);
      this.put.updateMatrix();
      this.stones.setMatrixAt(i, this.put.matrix);
    });
    this.stones.instanceMatrix.needsUpdate = true;
    this.geometry.getAttribute('position').needsUpdate = true;
    this.geometry.getAttribute('color').needsUpdate = true;
  }
}
