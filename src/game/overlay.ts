// What is written over the view: the name under each head, the tempo by the sun, the mark round whatever
// is chosen, and the pointer. All of it hangs on things in the scene, which stage.ts keeps inside the
// free part of the kit's layout, and is held inside that part again here.
import type { HudLayout } from '../platform/kit/types';
import { clamp } from './noise';
import type { Board, Controls, Spot } from './controls';
import { VOICES } from './voices';

const INK = '#fdf3df';
const FACE = 'system-ui, -apple-system, Segoe UI, sans-serif';

export interface OverlayState {
  layout: HudLayout;
  board: Board;
  controls: Controls;
  /** Where the names go: the middle of each, under the chins. */
  names: Spot[];
  /** The sun's way across the sky, slow end first. */
  path: Spot[];
  /** The top of the row of step lamps: the names stay above it. */
  lampLine: number;
  /** How loudly each head is singing now, 0 to 1. */
  voice: readonly number[];
  bpm: number;
  device: 'keyboard' | 'touch' | 'gamepad';
}

export function clearOverlay(canvas: HTMLCanvasElement): void {
  const ctx = canvas.getContext('2d');
  if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function pill(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function drawOverlay(canvas: HTMLCanvasElement, state: OverlayState): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const { layout, board, controls } = state;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const free = layout.free;
  const phone = layout.shape !== 'wide';
  // One size for everything drawn here: larger on a large screen, never under 12.
  const size = phone ? 12 : clamp(Math.round(layout.height / 58), 14, 19);
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.lineJoin = 'round';

  // Names: the president, the sound, and the key that sings it.
  const gap = board.heads.length > 1 ? Math.abs(board.heads[1].x - board.heads[0].x) : 120;
  state.names.forEach((spot, i) => {
    const voice = VOICES[i];
    const hint = state.device === 'keyboard' ? voice.key : state.device === 'gamepad' ? voice.button : '';
    const wide = !phone && gap > size * 11;
    ctx.font = `600 ${size}px ${FACE}`;
    const nameWidth = ctx.measureText(voice.name).width;
    ctx.font = `700 ${size}px ${FACE}`;
    const second = hint && gap > 84 ? `${voice.sound}  ${hint}` : voice.sound;
    const soundWidth = ctx.measureText(second).width;
    const space = 9;
    const inner = wide ? nameWidth + 8 + soundWidth : Math.max(nameWidth, soundWidth);
    const w = Math.min(inner + space * 2, gap - 2);
    const h = wide ? size + 12 : size * 2 + 10;
    const x = clamp(spot.x - w / 2, free.left + 2, free.right - w - 2);
    const y = clamp(Math.min(spot.y - h / 2, state.lampLine - h), free.top + 2, free.bottom - h - 2);
    ctx.fillStyle = 'rgba(24, 18, 22, 0.8)';
    pill(ctx, x, y, w, h, 7);
    ctx.fill();
    if (state.voice[i] > 0.05) {
      ctx.globalAlpha = Math.min(1, state.voice[i]);
      ctx.strokeStyle = voice.css;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
    if (wide) {
      ctx.font = `600 ${size}px ${FACE}`;
      ctx.fillStyle = INK;
      ctx.fillText(voice.name, x + space, y + h / 2 + 0.5);
      ctx.font = `700 ${size}px ${FACE}`;
      ctx.fillStyle = voice.css;
      ctx.fillText(second, x + space + nameWidth + 8, y + h / 2 + 0.5);
    } else {
      ctx.textAlign = 'center';
      ctx.font = `600 ${size}px ${FACE}`;
      ctx.fillStyle = INK;
      ctx.fillText(voice.name, x + w / 2, y + 5 + size / 2, w - 6);
      ctx.font = `700 ${size}px ${FACE}`;
      ctx.fillStyle = voice.css;
      ctx.fillText(second, x + w / 2, y + 6 + size * 1.5, w - 6);
      ctx.textAlign = 'left';
    }
  });

  // The sun's path, a row of dots that shows it can be slid, and the tempo.
  const sun = board.sun;
  const onSun = controls.choice.kind === 'sun';
  ctx.fillStyle = INK;
  ctx.strokeStyle = 'rgba(24, 18, 22, 0.55)';
  ctx.lineWidth = 1;
  state.path.forEach((spot, i) => {
    if (Math.hypot(spot.x - sun.x, spot.y - sun.y) < sun.w * 1.9) return;
    ctx.globalAlpha = onSun ? 1 : 0.6;
    ctx.beginPath();
    ctx.arc(spot.x, spot.y, (i % 11 === 0 ? 3 : 1.6) + (onSun ? 0.8 : 0), 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });
  ctx.globalAlpha = 1;
  ctx.font = `700 ${size}px ${FACE}`;
  const words = onSun ? `Slow  ${state.bpm} BPM  Fast` : `${state.bpm} BPM`;
  const w = ctx.measureText(words).width + 18;
  const h = size + 10;
  // Beside the sun, on the side with room, so it does not lie on the path; over it on a view too narrow for either.
  const right = sun.x + sun.w * 1.9 + 6;
  const left = sun.x - sun.w * 1.9 - 6 - w;
  const over = right + w > free.right - 4 && left < free.left + 4;
  const x = over ? clamp(sun.x - w / 2, free.left + 4, free.right - w - 4) : right + w <= free.right - 4 ? right : left;
  const y = clamp(over ? sun.y - sun.w * 1.75 - 8 - h : sun.y - h / 2, free.top + 2, free.bottom - h);
  ctx.fillStyle = 'rgba(24, 18, 22, 0.8)';
  pill(ctx, x, y, w, h, h / 2);
  ctx.fill();
  ctx.fillStyle = INK;
  ctx.fillText(words, x + 9, y + h / 2 + 0.5);

  // The mark round what is chosen.
  const spot = controls.spot(board);
  if (spot) {
    const kind = controls.choice.kind;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.5;
    ctx.shadowColor = 'rgba(0, 0, 0, 0.75)';
    ctx.shadowBlur = 4;
    if (kind === 'sun') {
      ctx.beginPath();
      ctx.arc(spot.x, spot.y, spot.w * 1.75, 0, Math.PI * 2);
      ctx.stroke();
    } else if (kind === 'head') {
      // Four corners, so the face stays clear.
      const l = spot.x - spot.w, r = spot.x + spot.w, t = spot.y - spot.h, b = spot.y + spot.h, c = Math.min(spot.w, spot.h) * 0.28;
      ctx.beginPath();
      ctx.moveTo(l, t + c); ctx.lineTo(l, t); ctx.lineTo(l + c, t);
      ctx.moveTo(r - c, t); ctx.lineTo(r, t); ctx.lineTo(r, t + c);
      ctx.moveTo(r, b - c); ctx.lineTo(r, b); ctx.lineTo(r - c, b);
      ctx.moveTo(l + c, b); ctx.lineTo(l, b); ctx.lineTo(l, b - c);
      ctx.stroke();
    } else {
      pill(ctx, spot.x - spot.w - 1, spot.y - spot.h - 1, spot.w * 2 + 2, spot.h * 2 + 2, 4);
      ctx.stroke();
    }
    ctx.shadowBlur = 0;
    if (kind === 'sign') {
      if (controls.held > 0) {
        ctx.fillStyle = 'rgba(253, 243, 223, 0.9)';
        ctx.fillRect(spot.x - spot.w, spot.y + spot.h - 4, spot.w * 2 * controls.held, 4);
      } else {
        const note = state.device === 'touch' ? 'Hold Press' : state.device === 'gamepad' ? 'Hold RT' : 'Hold click or F';
        ctx.font = `700 ${size}px ${FACE}`;
        const nw = ctx.measureText(note).width + 14;
        const beside = Math.min(spot.x + spot.w + 8, free.right - nw - 4);
        ctx.fillStyle = 'rgba(24, 18, 22, 0.86)';
        pill(ctx, beside, spot.y - size / 2 - 4, nw, size + 8, 6);
        ctx.fill();
        ctx.fillStyle = INK;
        ctx.fillText(note, beside + 7, spot.y + 0.5);
      }
    }
  }

  if (controls.free) {
    ctx.beginPath();
    ctx.arc(controls.x, controls.y, controls.holding ? 5 : 7, 0, Math.PI * 2);
    ctx.fillStyle = controls.holding ? '#ffd27a' : 'rgba(253, 243, 223, 0.95)';
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = 'rgba(24, 18, 22, 0.9)';
    ctx.stroke();
  }
}
