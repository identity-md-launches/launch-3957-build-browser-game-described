// The four heads in place: carved, weathered, and able to open their mouths.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { DROP, FACES, LIP } from './faces';
import { clamp, fbm, mix, noise3, smooth } from './noise';
import { carve, type Shape } from './sculpt';
import type { Surface } from './textures';
import { VOICES } from './voices';

export interface Head {
  readonly group: THREE.Group;
  /** Where the mouth is in the world, for breath and light. */
  readonly mouth: THREE.Vector3;
  /** Middle of the face in the world, for pointing at it. */
  readonly centre: THREE.Vector3;
}

export interface Heads {
  readonly list: readonly Head[];
  /** The head sings: its mouth opens at once and closes in its own time. */
  sing(index: number, strength: number): void;
  /** A mote from a pad has reached this head: its rock warms for a moment. */
  touch(index: number): void;
  /** All four lean out over the pads and stand up again, one after another. */
  bow(): void;
  update(dt: number, time: number, chosen: number, night: number, calm: boolean, sway: number): void;
}

// Where each stands and which way it looks, close to the real grouping: Washington forward and proud,
// Roosevelt set back into the rock, Lincoln turned in towards the others.
const PLACES: ReadonlyArray<{ x: number; y: number; z: number; turn: number; lean: number }> = [
  { x: -12.9, y: 6.9, z: 1.5, turn: 0.2, lean: 0 },
  { x: -4.3, y: 7.2, z: 0.7, turn: 0.08, lean: -0.07 },
  { x: 4.3, y: 6.5, z: 0.2, turn: -0.06, lean: 0.02 },
  { x: 12.9, y: 6.7, z: 1.1, turn: -0.24, lean: 0.03 },
];
/** How long each mouth takes to shut: short for the hi-hat, slow for the bass. */
const HOLD = [0.2, 0.17, 0.12, 0.42];

/** Where a point of the open head rests when the mouth is shut. */
function shut(x: number, y: number, z: number): number {
  if (y >= LIP) return 0;
  const side = 1 - smooth(0.95, 2.6, Math.abs(x)) * 0.75;
  const front = smooth(-1.2, 1.1, z);
  const neck = smooth(-6.4, -4.6, y);
  const weight = side * front * neck;
  return Math.min(LIP - y, DROP) * weight * 0.985;
}

/** What the carvers left darker: the pupils, and hair, moustache and beard with their combed lines. */
function weather(index: number, x: number, y: number, z: number): number {
  const ax = Math.abs(x);
  let tone = 1 - 0.62 * (1 - smooth(0.13, 0.25, Math.hypot(ax - 0.98, y - 0.38, (z - 2.4) * 0.6)));
  const comb = 0.84 + (noise3(x * 5.2, y * 1.1, z * 5.2) - 0.5) * 0.34;
  let hair = smooth(2.2, 2.9, y + (1.6 - z) * 0.35);
  if (index === 1) hair = Math.max(hair, smooth(1.75, 2.05, ax));
  if (index === 2) hair = Math.max(hair, (1 - smooth(0.42, 0.62, Math.abs(y + 1.55 + ax * 0.22))) * smooth(2.0, 2.4, z + ax * 0.5) * (1 - smooth(1.4, 1.7, ax)));
  if (index === 3) hair = Math.max(hair, 1 - smooth(-3.35, -2.95, y), smooth(1.5, 1.8, ax) * (1 - smooth(-0.9, -0.4, y)));
  tone *= mix(1, comb, hair);
  return tone;
}

function carveHead(shape: Shape, index: number, cell: number, seed: number): THREE.BufferGeometry {
  const geometry = carve(shape, { x0: -4.4, x1: 4.4, y0: -7.6, y1: 5.4, z0: -2.0, z1: 4.0 }, cell);
  const position = geometry.getAttribute('position');
  const normal = geometry.getAttribute('normal');
  const count = position.count;
  const closed = new Float32Array(count * 3);
  const open = new Float32Array(count * 3);
  const uv = new Float32Array(count * 2);
  const color = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    const nx = normal.getX(i), ny = normal.getY(i), nz = normal.getZ(i);
    let x = position.getX(i), y = position.getY(i), z = position.getZ(i);
    // Shade in the hollows, read straight off the shape.
    const near = clamp(shape(x + nx * 0.28, y + ny * 0.28, z + nz * 0.28) / 0.28, 0, 1);
    const wide = clamp(shape(x + nx * 1.0, y + ny * 1.0, z + nz * 1.0) / 1.0, 0, 1);
    const shade = 0.22 + 0.78 * Math.pow(near * 0.55 + wide * 0.45, 1.25);
    const rough = fbm(x * 0.9 + seed, y * 0.9, z * 0.9, 3) * 0.13 + fbm(x * 3.1 + seed, y * 2.3, z * 3.1, 2) * 0.05;
    x += nx * rough; y += ny * rough; z += nz * rough;
    const lift = shut(x, y, z);
    closed[i * 3] = x; closed[i * 3 + 1] = y + lift; closed[i * 3 + 2] = z;
    open[i * 3 + 1] = -lift;
    uv[i * 2] = x * 0.105 + z * 0.06 + seed * 0.31; uv[i * 2 + 1] = y * 0.105;
    // Water runs down from the hair and leaves dark streaks.
    const streak = smooth(0.62, 0.86, noise3(x * 1.5 + seed, y * 0.16, 3)) * smooth(-1, 0.4, nz) * 0.2;
    const tone = shade * (1 - streak) * weather(index, position.getX(i), position.getY(i), position.getZ(i)) * (0.95 + fbm(x * 0.5, y * 0.5, z * 0.5 + seed, 2) * 0.22);
    color[i * 3] = tone; color[i * 3 + 1] = tone * 0.965; color[i * 3 + 2] = tone * 0.915;
  }
  geometry.setAttribute('position', new THREE.BufferAttribute(closed, 3));
  geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  geometry.setAttribute('color', new THREE.BufferAttribute(color, 3));
  geometry.morphAttributes.position = [new THREE.BufferAttribute(open, 3)];
  geometry.morphTargetsRelative = true;
  return geometry;
}

export function buildHeads(kit: Kit, scene: THREE.Scene, rock: Surface, glow: THREE.Texture): Heads {
  const cell = kit.quality === 'low' ? 0.18 : kit.quality === 'medium' ? 0.155 : 0.135;
  const list: Head[] = [];
  const stones: THREE.Mesh[] = [];
  const materials: THREE.MeshStandardMaterial[] = [];
  const throats: THREE.Mesh[] = [];
  const lamps: THREE.PointLight[] = [];
  const rings: Array<{ mesh: THREE.Mesh; material: THREE.MeshBasicMaterial; age: number }> = [];
  const open = [0, 0, 0, 0];
  const hold = [0, 0, 0, 0];
  let bowing = 9;
  const warm = [0, 0, 0, 0];
  const ringShape = new THREE.PlaneGeometry(2, 2);

  VOICES.forEach((voice, index) => {
    const place = PLACES[index];
    const group = new THREE.Group();
    group.position.set(place.x, place.y, place.z);
    group.rotation.set(place.lean, place.turn, 0);
    group.scale.set(1.24, 1.1, 1.14);
    const material = new THREE.MeshStandardMaterial({ map: rock.map, bumpMap: rock.bump, bumpScale: 2.2, roughness: 0.92, metalness: 0, vertexColors: true, emissive: voice.color, emissiveIntensity: 0 });
    const stone = new THREE.Mesh(carveHead(FACES[index](), index, cell, index * 9.7), material);
    stone.castShadow = true;
    stone.receiveShadow = true;
    stone.morphTargetInfluences = [0];
    group.add(stone);

    const throat = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(voice.color).multiplyScalar(2.4) }));
    throat.position.set(0, LIP - DROP * 0.5, 1.15);
    throat.scale.set(0.72, 0.001, 0.2);
    group.add(throat);
    const lamp = new THREE.PointLight(voice.color, 0, 9, 1.8);
    lamp.position.set(0, LIP - DROP * 0.5, 3.3);
    group.add(lamp);
    scene.add(group);
    group.updateMatrixWorld(true);

    const material2 = new THREE.MeshBasicMaterial({ map: glow, color: voice.color, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
    const ring = new THREE.Mesh(ringShape, material2);
    ring.visible = false;
    group.add(ring);
    rings.push({ mesh: ring, material: material2, age: 1 });

    list.push({ group, mouth: group.localToWorld(new THREE.Vector3(0, LIP - 0.4, 3.2)), centre: group.localToWorld(new THREE.Vector3(0, 0, 2.6)) });
    stones.push(stone); materials.push(material); throats.push(throat); lamps.push(lamp);
  });

  return {
    list,
    sing(index, strength) {
      open[index] = Math.max(open[index], strength);
      hold[index] = HOLD[index];
      rings[index].age = 0;
    },
    touch(index) { warm[index] = 1; },
    bow() { bowing = 0; },
    update(dt, time, chosen, night, calm, sway) {
      bowing = Math.min(9, bowing + dt);
      for (let i = 0; i < list.length; i += 1) {
        hold[i] -= dt;
        if (hold[i] <= 0) open[i] = Math.max(0, open[i] - dt / (HOLD[i] * 0.9 + 0.05));
        const wide = open[i];
        const shape = stones[i].morphTargetInfluences;
        if (shape) shape[0] += (wide - shape[0]) * Math.min(1, dt * (wide > shape[0] ? 60 : 24));
        const now = shape ? shape[0] : 0;
        throats[i].scale.y = Math.max(0.001, now * 0.42);
        lamps[i].intensity = now * (26 + night * 22);
        warm[i] = Math.max(0, warm[i] - dt * 3);
        const wanted = warm[i] * 0.12 + (chosen === i ? 0.085 + (calm ? 0 : Math.sin(time * 5) * 0.02) : 0) + now * 0.05;
        materials[i].emissiveIntensity += (wanted - materials[i].emissiveIntensity) * Math.min(1, dt * 14);
        // The whole head leans into the note a little.
        const nod = clamp((bowing - i * 0.14) / 1.9, 0, 1);
        list[i].group.rotation.x = PLACES[i].lean - (calm ? 0 : now * 0.034) + (calm ? 0 : Math.sin(nod * Math.PI) ** 2 * 0.2);
        // In a whole bar they rock together, neighbors against each other.
        list[i].group.rotation.z = calm ? 0 : sway * (i % 2 === 0 ? 1 : -1) * 0.032;
        const ring = rings[i];
        ring.age = Math.min(1, ring.age + dt * 2.6);
        ring.mesh.visible = ring.age < 1;
        ring.mesh.position.set(0, LIP - 0.6, 3.6 + ring.age * 1.4);
        ring.mesh.scale.setScalar(1 + ring.age * 2.4);
        ring.material.opacity = (1 - ring.age) * (1 - ring.age) * 0.4;
      }
    },
  };
}
