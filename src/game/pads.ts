// The terrace at the foot of the mountain: 64 stone pads, a badge at the head of each row, a lamp over
// each step, the light that runs along with the loop, and a park sign underneath.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import type { Kit } from '../platform/kit/types';
import { clamp } from './noise';
import type { Pattern } from './pattern';
import { SLOPE } from './mountain';
import { badge, plank, type Surface } from './textures';
import { ROWS, STEPS, VOICES } from './voices';

const TOP = { y: 0.1, z: 4.2 };
const HEAD_ROOM = 1.1;
const SIGN_ROOM = 2.9;
const PITCH = 2;

/** Where the terrace ends for a given stretch, in the world. */
export const footOf = (stretch: number): { y: number; z: number } => {
  const length = HEAD_ROOM + ROWS * PITCH * stretch + SIGN_ROOM;
  return { y: TOP.y - length * Math.cos(SLOPE), z: TOP.z + length * Math.sin(SLOPE) };
};
const stepX = (step: number): number => (step - 7.5) * 1.95 + 1.05 + (Math.floor(step / 4) - 1.5) * 0.22;
export const SIGNS = [{ words: 'Clear pads', x: 0 }] as const;

export interface PadsState {
  pattern: Pattern;
  /** The step being heard, -1 for none, and how far through it the loop is. */
  step: number;
  /** The heads singing on that step. */
  voices: readonly number[];
  phase: number;
  stretch: number;
  chosenRow: number;
  chosenStep: number;
  chosenSign: number;
  calm: boolean;
  time: number;
}

export interface Pads {
  /** Middle of a pad's face in the world, and half its size along the screen. */
  place(row: number, step: number, out: THREE.Vector3): THREE.Vector3;
  signPlace(index: number, out: THREE.Vector3): THREE.Vector3;
  /** The lamp over a step. */
  lampPlace(step: number, out: THREE.Vector3): THREE.Vector3;
  readonly half: { x: number; y: number };
  /** A pad was pressed: it dips. */
  tap(row: number, step: number): void;
  /** Light runs along the steps from one to another: a beat, or the bar, has been filled. */
  cheer(from: number, to: number): void;
  update(dt: number, state: PadsState): void;
}

export function buildPads(kit: Kit, scene: THREE.Scene, rock: Surface, glow: THREE.Texture): Pads {
  const group = new THREE.Group();
  group.position.set(0, TOP.y, TOP.z);
  group.rotation.x = -SLOPE;
  scene.add(group);

  const slabShape = new THREE.BoxGeometry(35.9, 1, 1.4);
  const slabUv = slabShape.getAttribute('uv');
  for (let i = 0; i < slabUv.count; i += 1) slabUv.setXY(i, slabUv.getX(i) * 3.2, slabUv.getY(i) * 1.1);
  const slab = new THREE.Mesh(slabShape, new THREE.MeshStandardMaterial({ map: rock.map, bumpMap: rock.bump, bumpScale: 2, color: 0x6d6560, roughness: 0.95 }));
  slab.receiveShadow = true;
  slab.castShadow = true;
  group.add(slab);

  const total = ROWS * STEPS;
  const blockShape = new RoundedBoxGeometry(1.8, 1.8, 0.7, 2, 0.14);
  const blocks = new THREE.InstancedMesh(blockShape, new THREE.MeshStandardMaterial({ map: rock.map, bumpMap: rock.bump, bumpScale: 1.2, roughness: 0.85 }), total);
  blocks.castShadow = true;
  blocks.receiveShadow = true;
  const lights = new THREE.InstancedMesh(new RoundedBoxGeometry(1.36, 1.36, 0.16, 2, 0.07), new THREE.MeshBasicMaterial({ color: 0xffffff }), total);
  const lamps = new THREE.InstancedMesh(new THREE.SphereGeometry(0.26, 12, 8), new THREE.MeshBasicMaterial({ color: 0xffffff }), STEPS);
  blocks.frustumCulled = false; lights.frustumCulled = false; lamps.frustumCulled = false;
  group.add(blocks, lights, lamps);

  const headMaterial = new THREE.MeshBasicMaterial({ color: 0xfff0c8, map: glow, transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending, depthWrite: false });
  const head = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), headMaterial);
  group.add(head);

  const badges = VOICES.map((voice, row) => {
    const mesh = new THREE.Mesh(new RoundedBoxGeometry(1.75, 1.75, 0.6, 2, 0.14), new THREE.MeshStandardMaterial({ map: badge(kit, row, voice.css), roughness: 0.6, emissive: voice.color, emissiveIntensity: 0.05 }));
    mesh.castShadow = true;
    group.add(mesh);
    return mesh;
  });
  const signs = SIGNS.map((sign) => {
    const texture = plank(kit, sign.words);
    const mesh = new THREE.Mesh(new RoundedBoxGeometry(8.4, 2.4, 0.34, 2, 0.1), new THREE.MeshStandardMaterial({ map: texture, roughness: 0.8, emissive: 0xffffff, emissiveMap: texture, emissiveIntensity: 0.12 }));
    mesh.castShadow = true;
    group.add(mesh);
    return mesh;
  });

  const rowColor = VOICES.map((voice) => new THREE.Color(voice.color));
  const dip = new Float32Array(total);
  const ring = new Float32Array(total);
  /** Seconds since the light reached each step in a cheer; below zero it is still on its way. */
  const cheer = new Float32Array(STEPS).fill(9);
  const put = new THREE.Object3D();
  const tint = new THREE.Color();
  let stretch = 1;
  const half = { x: 0.98, y: 1 };
  const rowY = (row: number): number => -(HEAD_ROOM + (row + 0.5) * PITCH * stretch);
  const signY = (): number => -(HEAD_ROOM + ROWS * PITCH * stretch + SIGN_ROOM * 0.52);

  return {
    half,
    place(row, step, out) { return group.localToWorld(out.set(stepX(step), rowY(row), 0.75)); },
    signPlace(index, out) { return group.localToWorld(out.set(SIGNS[index].x, signY(), 0.6)); },
    lampPlace(step, out) { return group.localToWorld(out.set(stepX(step), -HEAD_ROOM * 0.48, 0.3)); },
    cheer(from, to) { for (let step = from; step <= to; step += 1) cheer[step] = -(step - from) * 0.045; },
    tap(row, step) { dip[row * STEPS + step] = 1; },
    update(dt, state) {
      stretch = state.stretch;
      half.y = PITCH * stretch * 0.5 * Math.cos(SLOPE);
      const length = HEAD_ROOM + ROWS * PITCH * stretch + 0.35;
      slab.position.set(0, -length / 2, -0.62);
      slab.scale.y = length;
      const joy = (step: number): number => (cheer[step] < 0 || cheer[step] > 0.6 ? 0 : 1 - cheer[step] / 0.6);
      for (let step = 0; step < STEPS; step += 1) cheer[step] = Math.min(9, cheer[step] + dt);
      for (let row = 0; row < ROWS; row += 1) {
        const y = rowY(row);
        const singing = state.step >= 0 && state.voices.includes(row) ? 1 - state.phase : 0;
        badges[row].position.set(-16.55, y, 0.35);
        badges[row].scale.set(1, stretch, 1);
        badges[row].material.emissiveIntensity = 0.05 + singing * 0.3;
        for (let step = 0; step < STEPS; step += 1) {
          const at = row * STEPS + step;
          const on = state.pattern.has(row, step);
          const here = state.step === step;
          dip[at] = Math.max(0, dip[at] - dt * 6);
          if (here && on && state.voices.includes(row)) ring[at] = 1 - state.phase * 0.4; else ring[at] = Math.max(0, ring[at] - dt * 6);
          const chosen = state.chosenRow === row && state.chosenStep === step;
          const lift = 0.32 + (state.calm ? 0 : ring[at] * 0.22 + joy(step) * 0.3) + (chosen ? 0.12 : 0) - dip[at] * 0.3;
          put.rotation.set(0, 0, 0);
          put.position.set(stepX(step), y, lift);
          put.scale.set(1, stretch * (1 - 0.1 * (1 - 1 / stretch)), 1);
          put.updateMatrix();
          blocks.setMatrixAt(at, put.matrix);
          // Every other beat is a shade paler, so the eye can count in fours.
          const tone = (Math.floor(step / 4) % 2 === 0 ? 1 : 0.68) * (step % 4 === 0 ? 1.12 : 1) + (chosen ? 0.35 : 0) + (here ? 0.18 : 0);
          blocks.setColorAt(at, tint.setRGB(tone, tone * 0.97, tone * 0.93));
          put.position.z = lift + 0.32;
          put.scale.y = stretch * (1 - 0.1 * (1 - 1 / stretch));
          put.updateMatrix();
          lights.setMatrixAt(at, put.matrix);
          tint.copy(rowColor[row]);
          if (on) tint.multiplyScalar(0.92 + ring[at] * 2.2 + joy(step) * 1.6 + (chosen ? 0.25 : 0));
          else tint.multiplyScalar(chosen ? 0.34 : 0.1).addScalar(0.035 + (here ? 0.05 : 0));
          lights.setColorAt(at, tint);
        }
      }
      // Close to a whole bar, the steps still silent ask for a pad.
      const few = state.pattern.covered < STEPS && state.pattern.covered >= STEPS - 6;
      const ask = few ? (state.calm ? 0.45 : 0.3 + 0.3 * Math.sin(state.time * 5)) : 0;
      for (let step = 0; step < STEPS; step += 1) {
        const lit = state.pattern.stepCovered(step);
        const here = state.step === step ? 1 - state.phase : 0;
        put.position.set(stepX(step), -HEAD_ROOM * 0.48, 0.3);
        put.scale.setScalar(1 + (state.calm ? 0 : here * 0.35 + joy(step) * 0.7) + (lit ? 0 : ask * 0.5));
        put.updateMatrix();
        lamps.setMatrixAt(step, put.matrix);
        const bright = lit ? 1.25 + here * 1.6 + joy(step) * 2 : 0.07 + here * 0.4;
        lamps.setColorAt(step, lit ? tint.setRGB(bright, bright * 0.78, bright * 0.38) : tint.setRGB(bright + ask, bright + ask, bright + ask * 1.1));
      }
      blocks.instanceMatrix.needsUpdate = true;
      lights.instanceMatrix.needsUpdate = true;
      lamps.instanceMatrix.needsUpdate = true;
      if (blocks.instanceColor) blocks.instanceColor.needsUpdate = true;
      if (lights.instanceColor) lights.instanceColor.needsUpdate = true;
      if (lamps.instanceColor) lamps.instanceColor.needsUpdate = true;

      head.visible = state.step >= 0;
      if (head.visible) {
        head.position.set(stepX(state.step), -(HEAD_ROOM * 0.5 + ROWS * PITCH * stretch * 0.5), 1.25);
        head.scale.set(4.2, ROWS * PITCH * stretch * 1.25, 1);
        headMaterial.opacity = clamp(0.34 - state.phase * 0.14, 0, 1);
      }
      for (let i = 0; i < signs.length; i += 1) {
        const chosen = state.chosenSign === i;
        signs[i].position.set(SIGNS[i].x, signY(), 0.42);
        signs[i].rotation.x = SLOPE * 0.55;
        signs[i].material.emissiveIntensity += ((chosen ? 0.55 : 0.14) - signs[i].material.emissiveIntensity) * Math.min(1, dt * 14);
      }
    },
  };
}
