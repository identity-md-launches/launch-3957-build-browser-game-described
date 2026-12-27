// Carving: a shape is a function giving the distance to its surface, built from soft unions and cuts,
// and turned into a mesh by naive surface nets. No model files, only arithmetic.
import * as THREE from 'three';

export type Shape = (x: number, y: number, z: number) => number;

/** Union that melts the two together over a width of k. */
export const join = (a: number, b: number, k: number): number => {
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.min(a, b) - h * h * k * 0.25;
};
/** Cut b out of a, with a soft lip. */
export const cut = (a: number, b: number, k: number): number => -join(-a, b, k);

export const egg = (x: number, y: number, z: number, rx: number, ry: number, rz: number): number => {
  const a = Math.sqrt((x / rx) ** 2 + (y / ry) ** 2 + (z / rz) ** 2);
  const b = Math.sqrt((x / (rx * rx)) ** 2 + (y / (ry * ry)) ** 2 + (z / (rz * rz)) ** 2);
  return b < 1e-6 ? -Math.min(rx, ry, rz) : (a * (a - 1)) / b;
};

/** A rod from a to b whose radius runs from ra to rb. */
export const rod = (x: number, y: number, z: number, ax: number, ay: number, az: number, bx: number, by: number, bz: number, ra: number, rb: number): number => {
  const dx = bx - ax, dy = by - ay, dz = bz - az;
  const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy + (z - az) * dz) / (dx * dx + dy * dy + dz * dz)));
  return Math.hypot(x - ax - dx * t, y - ay - dy * t, z - az - dz * t) - (ra + (rb - ra) * t);
};

export interface Bounds { x0: number; x1: number; y0: number; y1: number; z0: number; z1: number }

/** Positions, normals and triangles of the shape inside the bounds. */
export function carve(shape: Shape, bounds: Bounds, cell: number): THREE.BufferGeometry {
  const nx = Math.ceil((bounds.x1 - bounds.x0) / cell) + 1;
  const ny = Math.ceil((bounds.y1 - bounds.y0) / cell) + 1;
  const nz = Math.ceil((bounds.z1 - bounds.z0) / cell) + 1;
  const values = new Float32Array(nx * ny * nz);
  const at = (i: number, j: number, k: number): number => i + nx * (j + ny * k);
  const px = (i: number): number => bounds.x0 + i * cell;
  const py = (j: number): number => bounds.y0 + j * cell;
  const pz = (k: number): number => bounds.z0 + k * cell;

  // Blocks far from the surface take one sample for all of their corners.
  const block = 4;
  const reach = cell * block * 0.5 * Math.sqrt(3) * 1.5;
  for (let bk = 0; bk < nz; bk += block) for (let bj = 0; bj < ny; bj += block) for (let bi = 0; bi < nx; bi += block) {
    const half = (block - 1) / 2;
    const middle = shape(px(bi + half), py(bj + half), pz(bk + half));
    const far = Math.abs(middle) > reach;
    for (let k = bk; k < Math.min(nz, bk + block); k += 1) for (let j = bj; j < Math.min(ny, bj + block); j += 1) for (let i = bi; i < Math.min(nx, bi + block); i += 1) {
      values[at(i, j, k)] = far ? middle : shape(px(i), py(j), pz(k));
    }
  }

  const vertexOf = new Int32Array(nx * ny * nz).fill(-1);
  const positions: number[] = [];
  const indices: number[] = [];
  const corner = new Float32Array(8);
  for (let k = 0; k < nz - 1; k += 1) for (let j = 0; j < ny - 1; j += 1) for (let i = 0; i < nx - 1; i += 1) {
    let inside = 0;
    for (let c = 0; c < 8; c += 1) {
      corner[c] = values[at(i + (c & 1), j + ((c >> 1) & 1), k + ((c >> 2) & 1))];
      if (corner[c] < 0) inside += 1;
    }
    if (inside === 0 || inside === 8) continue;
    let sx = 0, sy = 0, sz = 0, n = 0;
    for (let c = 0; c < 8; c += 1) for (let axis = 1; axis < 8; axis <<= 1) {
      const d = c | axis;
      if (d === c || corner[c] < 0 === corner[d] < 0) continue;
      const t = corner[c] / (corner[c] - corner[d]);
      sx += (c & 1) + (axis === 1 ? t : 0);
      sy += ((c >> 1) & 1) + (axis === 2 ? t : 0);
      sz += ((c >> 2) & 1) + (axis === 4 ? t : 0);
      n += 1;
    }
    vertexOf[at(i, j, k)] = positions.length / 3;
    positions.push(px(i + sx / n), py(j + sy / n), pz(k + sz / n));
  }
  const quad = (a: number, b: number, c: number, d: number, flip: boolean): void => {
    if (a < 0 || b < 0 || c < 0 || d < 0) return;
    if (flip) indices.push(a, c, b, a, d, c); else indices.push(a, b, c, a, c, d);
  };
  for (let k = 1; k < nz - 1; k += 1) for (let j = 1; j < ny - 1; j += 1) for (let i = 1; i < nx - 1; i += 1) {
    const here = values[at(i, j, k)] < 0;
    if (here !== values[at(i + 1, j, k)] < 0) quad(vertexOf[at(i, j - 1, k - 1)], vertexOf[at(i, j, k - 1)], vertexOf[at(i, j, k)], vertexOf[at(i, j - 1, k)], !here);
    if (here !== values[at(i, j + 1, k)] < 0) quad(vertexOf[at(i - 1, j, k - 1)], vertexOf[at(i - 1, j, k)], vertexOf[at(i, j, k)], vertexOf[at(i, j, k - 1)], !here);
    if (here !== values[at(i, j, k + 1)] < 0) quad(vertexOf[at(i - 1, j - 1, k)], vertexOf[at(i, j - 1, k)], vertexOf[at(i, j, k)], vertexOf[at(i - 1, j, k)], !here);
  }

  const geometry = new THREE.BufferGeometry();
  const normals = new Float32Array(positions.length);
  const e = cell * 0.6;
  for (let v = 0; v < positions.length; v += 3) {
    const x = positions[v], y = positions[v + 1], z = positions[v + 2];
    const gx = shape(x + e, y, z) - shape(x - e, y, z);
    const gy = shape(x, y + e, z) - shape(x, y - e, z);
    const gz = shape(x, y, z + e) - shape(x, y, z - e);
    const length = Math.hypot(gx, gy, gz) || 1;
    normals[v] = gx / length; normals[v + 1] = gy / length; normals[v + 2] = gz / length;
  }
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  geometry.setIndex(indices);
  return geometry;
}
