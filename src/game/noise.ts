// Value noise: the grain of everything here made of rock.
const TABLE = 4096;
const table = new Float32Array(TABLE);
{
  let state = 9137;
  for (let i = 0; i < TABLE; i += 1) { state = (Math.imul(state, 1664525) + 1013904223) | 0; table[i] = ((state ^ (state >>> 15)) >>> 0) / 4294967295; }
}
const hash = (x: number, y: number, z: number): number => table[(Math.imul(x, 1327) ^ Math.imul(y, 2659) ^ Math.imul(z, 3803) ^ (y >> 3)) & (TABLE - 1)];
const ease = (t: number): number => t * t * (3 - 2 * t);
export const mix = (a: number, b: number, t: number): number => a + (b - a) * t;
export const clamp = (v: number, low: number, high: number): number => Math.max(low, Math.min(high, v));
export const smooth = (low: number, high: number, v: number): number => ease(clamp((v - low) / (high - low), 0, 1));

/** 0 to 1. */
export function noise3(x: number, y: number, z: number): number {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const u = ease(x - xi), v = ease(y - yi), w = ease(z - zi);
  const plane = (k: number): number => mix(mix(hash(xi, yi, k), hash(xi + 1, yi, k), u), mix(hash(xi, yi + 1, k), hash(xi + 1, yi + 1, k), u), v);
  return mix(plane(zi), plane(zi + 1), w);
}

/** -1 to 1, several octaves. */
export function fbm(x: number, y: number, z: number, octaves: number): number {
  let sum = 0, size = 0.5, scale = 1;
  for (let i = 0; i < octaves; i += 1) { sum += (noise3(x * scale, y * scale, z * scale + i * 17) * 2 - 1) * size; size *= 0.5; scale *= 2.03; }
  return sum;
}

/** Noise that repeats every `period` cells, for textures that tile. 0 to 1. */
export function tiled(x: number, y: number, period: number, seed: number): number {
  const xi = Math.floor(x), yi = Math.floor(y);
  const u = ease(x - xi), v = ease(y - yi);
  const at = (a: number, b: number): number => hash(((a % period) + period) % period, ((b % period) + period) % period, seed);
  return mix(mix(at(xi, yi), at(xi + 1, yi), u), mix(at(xi, yi + 1), at(xi + 1, yi + 1), u), v);
}

/** The same scatter every time the game is built. */
export function dice(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
