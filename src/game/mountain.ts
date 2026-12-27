// The mountain the heads are cut from, the rubble under them, the hills behind and the pines.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Kit } from '../platform/kit/types';
import { clamp, dice, fbm, mix, noise3, smooth } from './noise';
import { HEAD_X } from './voices';
import { earth, needles, type Surface } from './textures';

/** How far down its own slope the terrace of pads reaches, before stretching. */
export const SLOPE = 0.62;

export interface Mountain {
  /** Moves the ground in front to the foot of the terrace. */
  setFoot(y: number, z: number): void;
  /** `kick` is how hard Washington is singing, 0 to 1: the pines jump to it. */
  update(time: number, calm: boolean, kick: number): void;
}

const ridge = (x: number): number => {
  const shoulder = smooth(17, 46, Math.abs(x + 1));
  return mix(11.0, 5.4, shoulder) + fbm(x * 0.17, 4, 1, 4) * 2.6 + fbm(x * 0.9, 9, 2, 2) * 0.5;
};

function rockFace(quality: Kit['quality']): THREE.BufferGeometry {
  const columns = quality === 'low' ? 190 : quality === 'medium' ? 270 : 340;
  const rows = quality === 'low' ? 46 : quality === 'medium' ? 66 : 84;
  const width = 130;
  const position: number[] = [];
  const uv: number[] = [];
  const color: number[] = [];
  const index: number[] = [];
  for (let j = 0; j <= rows; j += 1) {
    const v = (j / rows) * 1.35;
    for (let i = 0; i <= columns; i += 1) {
      const u = i / columns - 0.5;
      const x = u * width;
      const top = ridge(x);
      // Up the face, then over the top and away.
      const up = Math.min(1, v);
      const back = Math.max(0, v - 1);
      let y = mix(-3, top, up) - back * back * 26;
      let bulge = 0;
      for (const hx of HEAD_X) bulge += Math.exp(-((x - hx) ** 2) / 11 - ((y - 5) ** 2) / 26);
      const crack = Math.abs(fbm(x * 0.33 + fbm(x * 0.4, y * 0.25, 5, 2) * 1.4, y * 0.07, 7, 3));
      let z = -y * 0.24 - 0.4 - back * 34 + bulge * 1.5;
      z += fbm(x * 0.12, y * 0.12, 3, 3) * 5 * smooth(15, 26, Math.abs(x));
      z += fbm(x * 0.55, y * 0.42, 4, 4) * 1.7;
      z -= (1 - smooth(0, 0.09, crack)) * 0.9;
      y += fbm(x * 0.8, y * 0.8, 12, 2) * 0.5 * up;
      const hollow = clamp(0.62 + fbm(x * 0.55, y * 0.42, 4, 4) * 0.8, 0.3, 1) * mix(0.5, 1, smooth(0, 0.09, crack));
      const streak = 1 - smooth(0.58, 0.82, noise3(x * 0.9, y * 0.09, 6)) * 0.32;
      const tone = hollow * streak * 0.98;
      position.push(x, y, z);
      uv.push(x * 0.09, y * 0.09 - back * 2);
      color.push(tone, tone * 0.955, tone * 0.9);
    }
  }
  const line = columns + 1;
  for (let j = 0; j < rows; j += 1) for (let i = 0; i < columns; i += 1) {
    const a = j * line + i;
    index.push(a, a + 1, a + line, a + 1, a + line + 1, a + line);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(color, 3));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  return geometry;
}

function boulder(): THREE.BufferGeometry {
  const geometry = new THREE.IcosahedronGeometry(1, 1);
  const position = geometry.getAttribute('position');
  for (let i = 0; i < position.count; i += 1) {
    const x = position.getX(i), y = position.getY(i), z = position.getZ(i);
    const r = 1 + fbm(x * 1.1 + 3, y * 1.1, z * 1.1, 2) * 0.75;
    position.setXYZ(i, x * r, y * r * 0.8, z * r);
  }
  geometry.computeVertexNormals();
  return geometry;
}

function pine(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  const trunk = new THREE.CylinderGeometry(0.07, 0.13, 1.1, 6).translate(0, 0.45, 0);
  parts.push(trunk);
  for (let i = 0; i < 5; i += 1) {
    const cone = new THREE.ConeGeometry(0.92 - i * 0.15, 1.15 - i * 0.08, 9, 2, true).translate(0, 1.15 + i * 0.58, 0);
    const position = cone.getAttribute('position');
    for (let v = 0; v < position.count; v += 1) {
      const wave = 1 + (noise3(position.getX(v) * 6 + i, position.getY(v) * 5, position.getZ(v) * 6) - 0.5) * 0.55;
      position.setXYZ(v, position.getX(v) * wave, position.getY(v), position.getZ(v) * wave);
    }
    parts.push(cone);
  }
  const geometry = mergeGeometries(parts) || trunk;
  geometry.computeVertexNormals();
  return geometry;
}

function hills(height: number, z: number, seed: number): THREE.BufferGeometry {
  const shape = new THREE.PlaneGeometry(420, 60, 210, 1);
  const position = shape.getAttribute('position');
  for (let i = 0; i < position.count; i += 1) {
    const x = position.getX(i);
    const top = height + fbm(x * 0.022, seed, 0, 4) * height * 1.1 + noise3(x * 0.8, seed, 2) * 0.7;
    position.setXYZ(i, x, position.getY(i) > 0 ? top : -46, z);
  }
  shape.computeVertexNormals();
  return shape;
}

export function buildMountain(kit: Kit, scene: THREE.Scene, rock: Surface): Mountain {
  const stone = new THREE.MeshStandardMaterial({ map: rock.map, bumpMap: rock.bump, bumpScale: 3, roughness: 0.95, vertexColors: true });
  const face = new THREE.Mesh(rockFace(kit.quality), stone);
  face.castShadow = true;
  face.receiveShadow = true;
  scene.add(face);

  const random = dice(41);
  const put = new THREE.Object3D();
  const tint = new THREE.Color();

  // Rubble left by the carving, heaped at the foot of the face.
  const rubbleMaterial = new THREE.MeshStandardMaterial({ map: rock.map, bumpMap: rock.bump, bumpScale: 2, roughness: 0.95 });
  const rubble = new THREE.InstancedMesh(boulder(), rubbleMaterial, kit.quality === 'low' ? 170 : 330);
  for (let i = 0; i < rubble.count; i += 1) {
    const far = random();
    const x = (random() - 0.5) * 74;
    const size = 0.22 + Math.pow(random(), 3) * 1.25;
    put.position.set(x, 0.9 - far * 1.5 + (Math.abs(x) > 18 ? 0.5 : 0), 1.2 + far * 2.2);
    put.rotation.set(random() * 6, random() * 6, random() * 6);
    put.scale.set(size * (0.8 + random() * 0.5), size, size);
    put.updateMatrix();
    rubble.setMatrixAt(i, put.matrix);
    const tone = 0.62 + random() * 0.3;
    rubble.setColorAt(i, tint.setRGB(tone, tone * 0.96, tone * 0.9));
  }
  rubble.castShadow = true;
  rubble.receiveShadow = true;
  scene.add(rubble);

  // Hills in the haze.
  const wood = needles(kit);
  wood.map.repeat.set(60, 6);
  wood.bump.repeat.set(60, 6);
  const near = new THREE.Mesh(hills(4.5, -34, 3), new THREE.MeshStandardMaterial({ map: wood.map, bumpMap: wood.bump, color: 0x6f8a6a, roughness: 1 }));
  const far = new THREE.Mesh(hills(7.5, -62, 8), new THREE.MeshStandardMaterial({ map: wood.map, bumpMap: wood.bump, color: 0x7d93a0, roughness: 1 }));
  scene.add(near, far);

  // The ground in front, which rides up and down with the foot of the terrace.
  const front = new THREE.Group();
  scene.add(front);
  const soil = earth(kit);
  const ground = new THREE.PlaneGeometry(260, 210, 130, 84);
  ground.rotateX(-Math.PI / 2);
  const lie = ground.getAttribute('position');
  for (let i = 0; i < lie.count; i += 1) {
    const x = lie.getX(i), z = lie.getZ(i) + 104;
    lie.setXYZ(i, x, fbm(x * 0.12, z * 0.12, 5, 3) * 0.9 * smooth(0, 6, z) - z * 0.1 + smooth(19, 40, Math.abs(x)) * 3 * (1 - smooth(0, 18, z)), z);
  }
  ground.computeVertexNormals();
  const uvs = ground.getAttribute('uv');
  for (let i = 0; i < uvs.count; i += 1) uvs.setXY(i, lie.getX(i) * 0.08, lie.getZ(i) * 0.08);
  const soilMaterial = new THREE.MeshStandardMaterial({ map: soil.map, bumpMap: soil.bump, bumpScale: 2, roughness: 1 });
  const floor = new THREE.Mesh(ground, soilMaterial);
  floor.receiveShadow = true;
  front.add(floor);

  // The slope the terrace is let into: one sheet, dished under the pads and rough on either side.
  const bank = new THREE.PlaneGeometry(156, 1, 156, 12);
  const lay = bank.getAttribute('position');
  const spread = bank.getAttribute('uv');
  for (let i = 0; i < lay.count; i += 1) {
    const x = lay.getX(i);
    const down = lay.getY(i) + 0.5;
    const outside = smooth(17.4, 21, Math.abs(x));
    lay.setXYZ(i, x, down, fbm(x * 0.3, down * 3, 6, 3) * 1.6 * outside - 1.1 * (1 - outside));
    spread.setXY(i, x * 0.08, down * 0.8);
  }
  bank.computeVertexNormals();
  const slope = new THREE.Mesh(bank, soilMaterial);
  slope.receiveShadow = true;
  scene.add(slope);

  const treeWood = needles(kit);
  treeWood.map.repeat.set(3, 3);
  treeWood.bump.repeat.set(3, 3);
  const treeMaterial = new THREE.MeshStandardMaterial({ map: treeWood.map, bumpMap: treeWood.bump, bumpScale: 2, color: 0x9fb598, roughness: 0.95, side: THREE.DoubleSide });
  const treeShape = pine();
  const woods: THREE.InstancedMesh[] = [];
  const plant = (parent: THREE.Object3D, count: number, place: (i: number) => { x: number; y: number; z: number; size: number }): THREE.InstancedMesh => {
    const trees = new THREE.InstancedMesh(treeShape, treeMaterial, count);
    for (let i = 0; i < count; i += 1) {
      const at = place(i);
      put.position.set(at.x, at.y, at.z);
      put.rotation.set((random() - 0.5) * 0.08, random() * 6, (random() - 0.5) * 0.08);
      put.scale.set(at.size * (0.85 + random() * 0.3), at.size * (0.9 + random() * 0.4), at.size);
      put.updateMatrix();
      trees.setMatrixAt(i, put.matrix);
      const tone = 0.55 + random() * 0.4;
      trees.setColorAt(i, tint.setRGB(tone * 0.95, tone, tone * 0.85));
    }
    trees.castShadow = true;
    trees.receiveShadow = true;
    parent.add(trees);
    woods.push(trees);
    return trees;
  };
  const many = kit.quality === 'low' ? 0.5 : 1;
  const sideways = (low: number, high: number): number => (random() < 0.5 ? -1 : 1) * (low + Math.pow(random(), 0.8) * (high - low));
  plant(scene, Math.floor(70 * many), () => { const x = sideways(22, 58); return { x, y: -0.4, z: 2 + random() * 3, size: 1 + random() * 0.9 }; });
  plant(front, Math.floor(90 * many), () => { const x = sideways(20.5, 62); const z = random() * 9; return { x, y: 1.6 - z * 0.25, z, size: 1.1 + random() * 1.1 }; });
  plant(front, Math.floor(40 * many), () => { const z = 9 + random() * 16; return { x: sideways(21, 62), y: -0.5 - z * 0.1, z, size: 0.8 + random() * 0.8 }; });

  plant(front, Math.floor(60 * many), () => { const z = 30 + random() * 60; return { x: (random() - 0.5) * 150, y: -0.6 - z * 0.1, z, size: 0.75 + random() * 0.6 }; });

  const top = new THREE.Vector3(0, 0.35, 3.3);
  return {
    setFoot(y, z) {
      front.position.set(0, y, z);
      // From the foot of the face down to the ground, whatever the length of the terrace.
      const length = Math.hypot(y - top.y, z - top.z);
      slope.position.set(0, y, z);
      slope.rotation.set(Math.atan2(top.z - z, top.y - y), 0, 0);
      slope.scale.set(1, length, 1);
    },
    update(time, calm, kick) {
      for (const trees of woods) trees.scale.y = calm ? 1 : 1 + kick * 0.045;
      if (calm) return;
      treeMaterial.bumpScale = 2 + Math.sin(time * 0.6) * 0.2;
    },
  };
}
