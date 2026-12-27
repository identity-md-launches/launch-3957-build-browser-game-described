// Every texture in the game, computed or drawn on canvases from the kit.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { clamp, tiled } from './noise';

export interface Surface { map: THREE.Texture; bump: THREE.Texture }

type Shade = (u: number, v: number) => { r: number; g: number; b: number; h: number };

function surface(kit: Kit, size: number, shade: Shade): Surface {
  const color = kit.canvas2d(size, size);
  const relief = kit.canvas2d(size, size);
  const a = color.getContext('2d');
  const b = relief.getContext('2d');
  if (a && b) {
    const colorData = a.createImageData(size, size);
    const reliefData = b.createImageData(size, size);
    for (let y = 0; y < size; y += 1) {
      for (let x = 0; x < size; x += 1) {
        const s = shade(x / size, y / size);
        const i = (y * size + x) * 4;
        colorData.data[i] = clamp(s.r, 0, 1) * 255;
        colorData.data[i + 1] = clamp(s.g, 0, 1) * 255;
        colorData.data[i + 2] = clamp(s.b, 0, 1) * 255;
        colorData.data[i + 3] = 255;
        const h = clamp(s.h, 0, 1) * 255;
        reliefData.data[i] = h; reliefData.data[i + 1] = h; reliefData.data[i + 2] = h; reliefData.data[i + 3] = 255;
      }
    }
    a.putImageData(colorData, 0, 0);
    b.putImageData(reliefData, 0, 0);
  }
  const wrap = (canvas: HTMLCanvasElement, srgb: boolean): THREE.Texture => {
    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.anisotropy = 4;
    if (srgb) texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  };
  return { map: wrap(color, true), bump: wrap(relief, false) };
}

/** Granite: pale, speckled, with drill marks running down it the way the carvers left them. */
export function granite(kit: Kit): Surface {
  return surface(kit, 384, (u, v) => {
    const cloud = tiled(u * 6, v * 6, 6, 1) * 0.6 + tiled(u * 14, v * 14, 14, 2) * 0.4;
    const speck = tiled(u * 170, v * 170, 170, 3);
    const mica = tiled(u * 230, v * 230, 230, 4);
    const drill = tiled(u * 72, v * 5, 5 * 72, 5);
    const crack = Math.abs(tiled(u * 7, v * 5, 35, 6) - 0.5);
    let tone = 0.74 + (cloud - 0.5) * 0.2 + (speck - 0.5) * 0.14 + (drill - 0.5) * 0.06;
    if (mica > 0.86) tone -= 0.16;
    if (crack < 0.01) tone -= 0.07;
    return { r: tone * 1.02, g: tone * 0.985, b: tone * 0.94, h: 0.5 + (cloud - 0.5) * 0.4 + (speck - 0.5) * 0.25 + (drill - 0.5) * 0.4 - (crack < 0.012 ? 0.3 : 0) };
  });
}

/** Loose earth and dry grass. */
export function earth(kit: Kit): Surface {
  return surface(kit, 256, (u, v) => {
    const patch = tiled(u * 5, v * 5, 5, 11) * 0.7 + tiled(u * 13, v * 13, 13, 12) * 0.3;
    const grain = tiled(u * 90, v * 90, 90, 13);
    const green = clamp((patch - 0.3) * 1.7, 0, 1);
    const tone = 0.66 + (grain - 0.5) * 0.22 + (patch - 0.5) * 0.12;
    return { r: tone * (0.74 - green * 0.2), g: tone * (0.63 + green * 0.02), b: tone * (0.42 - green * 0.12), h: 0.3 + grain * 0.5 + patch * 0.2 };
  });
}

/** Pine needles, for the trees. */
export function needles(kit: Kit): Surface {
  return surface(kit, 128, (u, v) => {
    const strand = tiled(u * 44, v * 9, 396, 21);
    const clump = tiled(u * 8, v * 8, 8, 22);
    const tone = 0.45 + strand * 0.5 + (clump - 0.5) * 0.3;
    return { r: tone * 0.6, g: tone * 0.76, b: tone * 0.56, h: strand };
  });
}

/** A soft round light. */
export function glow(kit: Kit): THREE.Texture {
  const canvas = kit.canvas2d(128, 128);
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.18, 'rgba(255,255,255,0.75)');
    g.addColorStop(0.45, 'rgba(255,255,255,0.2)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
  }
  return new THREE.CanvasTexture(canvas);
}

/** A plank with words cut into it, as on a park sign. */
export function plank(kit: Kit, words: string): THREE.Texture {
  const w = 512, h = 160;
  const canvas = kit.canvas2d(w, h);
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#4a2f1d';
    ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 2) {
      const tone = tiled(y * 0.31, 3, 97, 31);
      ctx.fillStyle = tone > 0.5 ? `rgba(120,78,46,${((tone - 0.5) * 0.8).toFixed(2)})` : `rgba(20,10,4,${((0.5 - tone) * 0.8).toFixed(2)})`;
      ctx.fillRect(0, y, w, 2);
    }
    ctx.strokeStyle = 'rgba(255,226,170,0.55)';
    ctx.lineWidth = 6;
    ctx.strokeRect(12, 12, w - 24, h - 24);
    ctx.font = '700 84px system-ui, -apple-system, Segoe UI, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgba(0,0,0,0.6)';
    ctx.fillText(words, w / 2, h / 2 + 2, w - 72);
    ctx.fillStyle = '#ffe9bf';
    ctx.fillText(words, w / 2, h / 2 + 6, w - 72);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

/** The mark at the head of a row of pads: a drum, a snare, two cymbals, a long wave. */
export function badge(kit: Kit, row: number, css: string): THREE.Texture {
  const canvas = kit.canvas2d(128, 128);
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#231d1c';
    ctx.fillRect(0, 0, 128, 128);
    ctx.strokeStyle = css;
    ctx.fillStyle = css;
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    if (row === 0) {
      ctx.arc(64, 64, 38, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(64, 64, 13, 0, Math.PI * 2);
      ctx.fill();
    } else if (row === 1) {
      ctx.ellipse(64, 46, 38, 15, 0, 0, Math.PI * 2);
      ctx.moveTo(26, 46); ctx.lineTo(26, 82);
      ctx.ellipse(64, 82, 38, 15, 0, Math.PI, 0, true);
      ctx.lineTo(102, 46);
      ctx.stroke();
    } else if (row === 2) {
      ctx.moveTo(24, 54); ctx.quadraticCurveTo(64, 28, 104, 54);
      ctx.moveTo(24, 70); ctx.quadraticCurveTo(64, 96, 104, 70);
      ctx.moveTo(64, 20); ctx.lineTo(64, 108);
      ctx.stroke();
    } else {
      ctx.moveTo(18, 64);
      ctx.bezierCurveTo(34, 10, 50, 10, 64, 64);
      ctx.bezierCurveTo(78, 118, 94, 118, 110, 64);
      ctx.stroke();
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}
