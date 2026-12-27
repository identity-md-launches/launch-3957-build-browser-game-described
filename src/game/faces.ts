// The four likenesses, each a shape of its own built from the same skull. Heads face +z, stand about
// nine units tall and are carved with the mouth OPEN; heads.ts closes the jaw from here.
import { cut, egg, join, rod, type Shape } from './sculpt';

/** The upper lip's edge, and how far the lower jaw drops from it when a head sings. */
export const LIP = -1.72;
export const DROP = 1.02;

interface Face {
  /** Half-width of the cheeks, and of the jaw at the chin. */
  cheek: number;
  jaw: number;
  chin: number;
  noseLength: number;
  noseWidth: number;
  brow: number;
  socket: number;
  lipWidth: number;
}

const skull = (f: Face): Shape => (x, y, z) => {
  const ax = Math.abs(x);
  let d = egg(x, y - 1.35, z + 0.7, 2.55, 2.95, 2.9);
  d = join(d, egg(x, y + 0.35, z - 0.35, f.cheek, 3.0, 2.35), 0.9);
  // The jaw and the chin hang lower than they rest.
  d = join(d, egg(x, y + 2.5 + DROP * 0.6, z - 0.75, f.jaw + 0.45, 1.75 + DROP * 0.3, 1.75), 0.9);
  d = join(d, egg(x, y + 3.35 + DROP, z - 1.75, f.jaw * 0.72, 0.72, 0.85), 0.8);
  if (f.chin > 0) d = join(d, egg(x, y + 3.4 + DROP, z - 2.25, 0.62, 0.5, 0.45 * f.chin), 0.5);
  // The neck runs down into the mountain.
  d = join(d, rod(x, y, z, 0, -3.2, -0.9, 0, -7.4, -1.4, 1.75, 2.5), 1.3);
  // Cheekbones, sockets, brow.
  d = join(d, egg(ax - 1.32, y + 0.35, z - 1.75, 0.78, 0.6, 0.75), 0.6);
  d = cut(d, egg(ax - 0.98, y - 0.42, z - 3.05, 0.78, 0.55, 0.72 * f.socket), 0.45);
  d = join(d, rod(ax, y, z, 0.32, 1.02, 2.5, 1.7, 1.02, 1.95, f.brow, f.brow * 0.8), 0.4);
  // Eyes: a ball, two lids and the deep pupil that catches a point of light.
  const eye = egg(ax - 0.98, y - 0.4, z - 1.95, 0.56, 0.5, 0.52);
  d = Math.min(d, eye);
  d = join(d, rod(ax, y, z, 0.5, 0.62, 2.42, 1.48, 0.6, 2.28, 0.13, 0.12), 0.12);
  d = join(d, rod(ax, y, z, 0.55, 0.14, 2.36, 1.42, 0.16, 2.24, 0.1, 0.09), 0.12);
  d = cut(d, egg(ax - 0.98, y - 0.38, z - 2.52, 0.2, 0.21, 0.22), 0.06);
  // Nose.
  const tip = -0.55 - f.noseLength;
  d = join(d, rod(x, y, z, 0, 0.85, 2.42, 0, tip, 3.35, 0.26, 0.36 * f.noseWidth), 0.35);
  d = join(d, egg(ax - 0.36 * f.noseWidth, y - tip + 0.08, z - 2.9, 0.28, 0.26, 0.42), 0.22);
  d = cut(d, egg(ax - 0.24, y - tip + 0.38, z - 3.05, 0.13, 0.16, 0.2), 0.08);
  // The mouth: a deep dark room behind two lips.
  d = cut(d, egg(x, y - LIP + DROP * 0.52, z - 2.3, f.lipWidth, DROP * 0.6, 1.5), 0.16);
  d = join(d, rod(ax, y, z, 0, LIP + 0.1, 2.72, f.lipWidth, LIP - 0.18, 2.12, 0.24, 0.13), 0.18);
  d = join(d, rod(ax, y, z, 0, LIP - DROP - 0.16, 2.62, f.lipWidth * 0.92, LIP - DROP * 0.78, 2.08, 0.27, 0.13), 0.2);
  return d;
};

const washington = (): Shape => {
  const base = skull({ cheek: 2.15, jaw: 1.35, chin: 1, noseLength: 0.55, noseWidth: 1.05, brow: 0.36, socket: 1, lipWidth: 0.95 });
  return (x, y, z) => {
    const ax = Math.abs(x);
    let d = base(x, y, z);
    // Hair drawn back from a high forehead and rolled over the ears.
    d = join(d, egg(x, y - 2.3, z + 1.2, 2.85, 2.35, 2.7), 0.25);
    d = join(d, egg(ax - 2.35, y - 0.9, z + 0.4, 0.75, 1.5, 1.2), 0.35);
    d = join(d, egg(ax - 2.45, y + 0.75, z + 0.5, 0.8, 0.75, 1.2), 0.18);
    d = join(d, egg(ax - 2.3, y + 1.95, z + 0.75, 0.72, 0.62, 1.1), 0.18);
    // The coat: he is the one whose lapels were begun.
    d = join(d, egg(x, y + 7.2, z + 0.9, 4.1, 2.2, 2.3), 0.6);
    d = join(d, rod(ax, y, z, 0.5, -7.6, 1.6, 1.9, -5.4, 0.6, 0.5, 0.34), 0.25);
    return d;
  };
};

const jefferson = (): Shape => {
  const base = skull({ cheek: 1.98, jaw: 1.12, chin: 1.25, noseLength: 0.4, noseWidth: 0.9, brow: 0.3, socket: 0.85, lipWidth: 0.88 });
  return (x, y, z) => {
    const ax = Math.abs(x);
    let d = base(x, y, z);
    // A full head of hair parted off centre, waves over the brow and down past the ears.
    d = join(d, egg(x - 0.15, y - 2.75, z + 0.7, 2.85, 2.2, 2.75), 0.2);
    d = join(d, rod(x, y, z, 0.5, 3.35, 2.05, -1.7, 2.45, 1.85, 0.55, 0.5), 0.2);
    d = join(d, rod(x, y, z, 0.7, 3.35, 2.0, 2.0, 2.2, 1.5, 0.5, 0.45), 0.2);
    d = join(d, rod(ax, y, z, 2.25, 2.1, 0.7, 2.4, -1.9, 0.0, 0.72, 0.55), 0.25);
    d = join(d, rod(ax, y, z, 2.55, 0.9, 0.1, 2.35, -2.6, -0.6, 0.6, 0.5), 0.15);
    return d;
  };
};

const roosevelt = (): Shape => {
  const base = skull({ cheek: 2.35, jaw: 1.62, chin: 0.6, noseLength: 0.28, noseWidth: 1.2, brow: 0.42, socket: 0.95, lipWidth: 0.98 });
  return (x, y, z) => {
    const ax = Math.abs(x);
    let d = base(x, y, z);
    d = join(d, egg(x, y - 2.5, z + 1.0, 2.75, 2.15, 2.75), 0.2);
    d = join(d, egg(ax - 2.5, y - 0.35, z + 0.35, 0.32, 0.75, 0.5), 0.12);
    // The moustache, and the ring of the pince-nez as the carvers hinted at it.
    d = join(d, rod(ax, y, z, 0.18, -1.38, 3.02, 0.85, -1.62, 2.72, 0.36, 0.36), 0.14);
    d = join(d, rod(ax, y, z, 0.85, -1.62, 2.72, 1.5, -2.0, 2.1, 0.34, 0.14), 0.14);
    const ring = Math.hypot(Math.hypot(ax - 0.98, y - 0.36) - 0.74, z - 2.62 + (ax - 0.98) * 0.28) - 0.085;
    d = Math.min(d, ring);
    d = Math.min(d, rod(x, y, z, -0.28, 0.5, 2.92, 0.28, 0.5, 2.92, 0.09, 0.09));
    return d;
  };
};

const lincoln = (): Shape => {
  const base = skull({ cheek: 1.92, jaw: 1.25, chin: 0, noseLength: 0.5, noseWidth: 1.12, brow: 0.46, socket: 1.25, lipWidth: 0.92 });
  return (x, y, z) => {
    const ax = Math.abs(x);
    let d = base(x, y, z);
    // Hollow cheeks.
    d = cut(d, egg(ax - 1.95, y + 1.35, z - 1.9, 0.5, 0.85, 0.7), 0.5);
    // Hair, thick and pushed to one side; large ears.
    d = join(d, egg(x, y - 2.75, z + 0.8, 2.6, 2.15, 2.6), 0.2);
    d = join(d, rod(x, y, z, -0.9, 3.6, 1.85, 1.75, 2.7, 1.6, 0.62, 0.45), 0.25);
    d = join(d, rod(x, y, z, -1.0, 3.5, 1.75, -2.0, 2.4, 1.1, 0.5, 0.45), 0.25);
    d = join(d, egg(ax - 2.35, y - 0.1, z + 0.1, 0.34, 0.95, 0.6), 0.12);
    // The beard: along the jaw and under the lip, no moustache. It hangs with the jaw.
    d = join(d, rod(ax, y, z, 2.0, -0.6, 0.7, 1.55, -3.0 - DROP * 0.8, 1.2, 0.42, 0.72), 0.2);
    d = join(d, rod(ax, y, z, 1.4, -3.1 - DROP * 0.9, 1.4, 0, -3.75 - DROP, 2.25, 0.72, 0.85), 0.3);
    d = join(d, egg(x, y + 4.4 + DROP, z - 1.95, 0.95, 0.75, 0.75), 0.35);
    return d;
  };
};

export const FACES: ReadonlyArray<() => Shape> = [washington, jefferson, roosevelt, lincoln];
