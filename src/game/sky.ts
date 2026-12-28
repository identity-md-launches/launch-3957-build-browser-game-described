// The sky, the sun the player slides across it, and all the light in the scene. Where the sun stands
// is the tempo, so the colour of the day is too: dawn is slow, noon is brisk, sunset is fast.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { clamp, mix } from './noise';

export interface Sky {
  /** Middle of the sun in the world. */
  readonly sun: THREE.Vector3;
  update(dt: number, state: SkyState): void;
}

export interface SkyState {
  /** 0 at dawn on the left, 1 at sunset on the right. */
  day: number;
  /** 0 by day, 1 when the fireworks have darkened the sky. */
  night: number;
  /** 1 while the sun is being pointed at or held. */
  held: number;
  /** The beat, 1 on it and falling to 0. */
  beat: number;
  /** A firework's light on the rock. */
  flash: number;
  flashColor: THREE.Color;
  camera: THREE.PerspectiveCamera;
  /** Reduced motion: the clouds, the stars and the sun's rays hold still. The sun itself still goes where it is put. */
  calm: boolean;
}

export const SUN_Z = -30;
/** Where the sun sits in the plane of the heads for a tempo, before it is pushed back behind the mountain. */
export const sunAt = (day: number, lift: number): { x: number; y: number } => ({ x: mix(-15.4, 15.4, day), y: 14.4 + lift + Math.sin(day * Math.PI) * 1.9 });

const VERTEX = `
varying vec2 vAt;
void main() { vec4 w = modelMatrix * vec4(position, 1.0); vAt = w.xy; gl_Position = projectionMatrix * viewMatrix * w; }`;
const FRAGMENT = `
varying vec2 vAt;
uniform vec2 uSun; uniform vec3 uLow; uniform vec3 uHigh; uniform vec3 uWarm; uniform float uNight; uniform float uTime; uniform float uScale;
float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p) { vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1.0, 0.0)), f.x), mix(h(i + vec2(0.0, 1.0)), h(i + vec2(1.0, 1.0)), f.x), f.y); }
float f(vec2 p) { float s = 0.0; float a = 0.5; for (int i = 0; i < 5; i++) { s += a * n(p); p = p * 2.03 + 7.1; a *= 0.5; } return s; }
void main() {
  float up = clamp((vAt.y - 4.0) / (46.0 * uScale), 0.0, 1.0);
  vec3 col = mix(uLow, uHigh, pow(up, 0.72));
  float away = length((vAt - uSun) / uScale);
  col += uWarm * (exp(-away * 0.2) * 0.3 + exp(-away * 0.045) * 0.18) * (1.0 - uNight * 0.75);
  vec2 q = vec2(vAt.x * 0.03 + uTime * 0.006, vAt.y * 0.085);
  float cloud = smoothstep(0.5, 0.86, f(q + f(q * 1.7) * 0.6)) * (1.0 - uNight * 0.7);
  col = mix(col, mix(uLow * 1.15 + uWarm * 0.35, vec3(1.0), 0.25), cloud * 0.6);
  vec2 cell = floor(vAt * 1.4);
  float star = step(0.985, h(cell)) * smoothstep(0.32, 0.0, length(fract(vAt * 1.4) - 0.5));
  col += star * uNight * (0.6 + 0.6 * sin(uTime * 2.0 + h(cell + 3.0) * 40.0)) * 1.4;
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

interface Hour { at: number; low: THREE.Color; high: THREE.Color; warm: THREE.Color; light: THREE.Color }
const hour = (at: number, low: number, high: number, warm: number, light: number): Hour => ({ at, low: new THREE.Color(low), high: new THREE.Color(high), warm: new THREE.Color(warm), light: new THREE.Color(light) });
const HOURS: readonly Hour[] = [
  hour(0, 0xf4b8a0, 0x5f7fb8, 0xff9a5c, 0xffc49a),
  hour(0.35, 0xc4def0, 0x3f7fc8, 0xffdf9c, 0xfff0d8),
  hour(0.62, 0xd2e2ea, 0x3d78bd, 0xffd58c, 0xfff0d4),
  hour(1, 0xf59a5c, 0x54508f, 0xff6a30, 0xffa768),
];
const DARK_LOW = new THREE.Color(0x1d2450);
const DARK_HIGH = new THREE.Color(0x070a1e);
const WHITE = new THREE.Color(0xffffff);
const MOON = new THREE.Color(0xa9bcff);

/** What the rock reflects: a small sky over warm ground, made once. */
function surroundings(kit: Kit): THREE.Texture {
  const room = new THREE.Scene();
  const dome = new THREE.SphereGeometry(20, 24, 16);
  const position = dome.getAttribute('position');
  const color = new Float32Array(position.count * 3);
  const c = new THREE.Color();
  for (let i = 0; i < position.count; i += 1) {
    const y = position.getY(i) / 20;
    if (y > 0) c.setRGB(mix(0.95, 0.3, y), mix(0.9, 0.48, y), mix(0.85, 0.85, y)); else c.setRGB(0.3, 0.24, 0.17);
    color[i * 3] = c.r; color[i * 3 + 1] = c.g; color[i * 3 + 2] = c.b;
  }
  dome.setAttribute('color', new THREE.BufferAttribute(color, 3));
  room.add(new THREE.Mesh(dome, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
  const maker = new THREE.PMREMGenerator(kit.renderer);
  const texture = maker.fromScene(room, 0.03).texture;
  maker.dispose();
  return texture;
}

export function buildSky(kit: Kit, scene: THREE.Scene, glow: THREE.Texture): Sky {
  scene.environment = surroundings(kit);
  const fog = new THREE.Fog(0xc4def0, 90, 260);
  scene.fog = fog;

  const uniforms = {
    uSun: { value: new THREE.Vector2() }, uLow: { value: new THREE.Color() }, uHigh: { value: new THREE.Color() }, uWarm: { value: new THREE.Color() },
    uNight: { value: 0 }, uTime: { value: 0 }, uScale: { value: 1 },
  };
  const dome = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ uniforms, vertexShader: VERTEX, fragmentShader: FRAGMENT, depthWrite: false }));
  dome.renderOrder = -10;
  dome.frustumCulled = false;
  scene.add(dome);

  const sunColor = new THREE.Color();
  const discMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false });
  const disc = new THREE.Mesh(new THREE.CircleGeometry(1, 48), discMaterial);
  const haloMaterial = new THREE.MeshBasicMaterial({ map: glow, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), haloMaterial);
  // Rays that turn with the beat: this is the handle, and it should look like one.
  const rayShape = new THREE.BufferGeometry();
  const ray: number[] = [];
  for (let i = 0; i < 12; i += 1) {
    const a = (i / 12) * Math.PI * 2;
    const b = 0.075;
    ray.push(Math.cos(a - b) * 1.22, Math.sin(a - b) * 1.22, 0, Math.cos(a + b) * 1.22, Math.sin(a + b) * 1.22, 0, Math.cos(a) * 1.62, Math.sin(a) * 1.62, 0);
  }
  rayShape.setAttribute('position', new THREE.Float32BufferAttribute(ray, 3));
  const rays = new THREE.Mesh(rayShape, discMaterial);
  const sunGroup = new THREE.Group();
  sunGroup.add(halo, disc, rays);
  scene.add(sunGroup);

  const key = new THREE.DirectionalLight(0xffffff, 3);
  key.castShadow = kit.quality !== 'low';
  const size = kit.quality === 'high' ? 2048 : 1024;
  key.shadow.mapSize.set(size, size);
  key.shadow.camera.left = -34; key.shadow.camera.right = 34; key.shadow.camera.top = 22; key.shadow.camera.bottom = -22;
  key.shadow.camera.near = 5; key.shadow.camera.far = 130;
  key.shadow.bias = -0.0006; key.shadow.normalBias = 0.06;
  scene.add(key, key.target);
  const fill = new THREE.HemisphereLight(0xbfd8ff, 0x6b5638, 0.7);
  scene.add(fill);
  const burst = new THREE.DirectionalLight(0xffffff, 0);
  burst.position.set(0, 30, 24);
  scene.add(burst);

  const low = new THREE.Color(), high = new THREE.Color(), warm = new THREE.Color(), light = new THREE.Color();
  let glowNow = 0;
  let spin = 0;
  /** Seconds of drift in the clouds and the stars. */
  let drift = 0;

  return {
    sun: sunGroup.position,
    update(dt, state) {
      const day = clamp(state.day, 0, 1);
      let i = 0;
      while (i < HOURS.length - 2 && day > HOURS[i + 1].at) i += 1;
      const t = clamp((day - HOURS[i].at) / (HOURS[i + 1].at - HOURS[i].at), 0, 1);
      low.copy(HOURS[i].low).lerp(HOURS[i + 1].low, t).lerp(DARK_LOW, state.night);
      high.copy(HOURS[i].high).lerp(HOURS[i + 1].high, t).lerp(DARK_HIGH, state.night);
      warm.copy(HOURS[i].warm).lerp(HOURS[i + 1].warm, t).lerp(MOON, state.night);
      light.copy(HOURS[i].light).lerp(HOURS[i + 1].light, t).lerp(MOON, state.night);
      uniforms.uLow.value.copy(low); uniforms.uHigh.value.copy(high); uniforms.uWarm.value.copy(warm);
      uniforms.uNight.value = state.night;
      if (!state.calm) { drift += dt; spin += dt * (0.12 + state.beat * 0.5); }
      uniforms.uTime.value = drift;
      fog.color.copy(low);

      // The backdrop always covers the view, whatever its shape.
      const eye = state.camera;
      const depth = eye.position.z + 110;
      const tall = 2 * Math.tan((eye.fov * Math.PI) / 360) * depth;
      dome.position.set(eye.position.x, eye.position.y, -110);
      dome.scale.set(tall * eye.aspect * 2.6, tall * 2.6, 1);
      uniforms.uScale.value = Math.max(1, tall / 90);
      fog.near = eye.position.z + 22;
      fog.far = eye.position.z + 190;
      const scale = (eye.position.z + 110) / (eye.position.z - SUN_Z);
      uniforms.uSun.value.set(eye.position.x + (sunGroup.position.x - eye.position.x) * scale, eye.position.y + (sunGroup.position.y - eye.position.y) * scale);

      glowNow += (state.held - glowNow) * Math.min(1, dt * 12);
      sunColor.copy(warm).lerp(WHITE, 0.12).multiplyScalar(mix(1.75, 1.15, state.night) + glowNow * 0.8);
      discMaterial.color.copy(sunColor);
      haloMaterial.color.copy(warm);
      haloMaterial.opacity = 0.2 + glowNow * 0.3;
      halo.scale.setScalar(4.2 + glowNow * 0.8);
      rays.rotation.z = spin;
      const big = (1.18 + glowNow * 0.16 + state.beat * 0.05) * ((eye.position.z - SUN_Z) / eye.position.z);
      sunGroup.scale.setScalar(big);

      // The light comes round from the sun's side, but from in front, so the faces are always lit.
      const side = mix(-1, 1, day);
      key.position.set(side * 46, 26 + Math.sin(day * Math.PI) * 24, 44);
      key.color.copy(light);
      key.intensity = mix(3.1, 0.75, state.night);
      fill.intensity = mix(0.75, 0.4, state.night);
      fill.color.copy(high).lerp(low, 0.4);
      scene.environmentIntensity = mix(0.42, 0.14, state.night);
      burst.color.copy(state.flashColor);
      burst.intensity = state.flash * 1.5;
    },
  };
}
