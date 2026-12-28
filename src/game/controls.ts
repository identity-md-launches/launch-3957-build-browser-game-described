// The player's hand. The mouse (or a thumb, or the right stick) moves a free pointer over the mountain;
// the arrow keys and the left stick hop from thing to thing. Either way there is always one thing chosen,
// and Press acts on it: a pad turns on or off, a head sings, the sun is taken hold of, a sign is held down.
import type { InputState } from '../platform/kit/types';
import { clamp } from './noise';
import type { Box } from './stage';
import { ROWS, STEPS } from './voices';

/** A thing on the screen: its middle and half its size, in pixels. */
export interface Spot { x: number; y: number; w: number; h: number }
export type Choice =
  | { kind: 'pad'; row: number; step: number }
  | { kind: 'head'; index: number }
  | { kind: 'sun' }
  | { kind: 'sign'; index: number }
  | { kind: 'none' };

export interface Board {
  pads: Spot[];
  heads: Spot[];
  signs: Spot[];
  sun: Spot;
  /** The ends of the sun's path, in pixels. */
  sunLeft: number;
  sunRight: number;
  day: number;
  isOn(row: number, step: number): boolean;
}

export interface Hand {
  /** Turn a pad on or off. */
  pad(row: number, step: number, on: boolean): void;
  head(index: number): void;
  grab(): void;
  slide(day: number): void;
  /** The sign was held down long enough. */
  sign(index: number): void;
}

export const HOLD_SECONDS = 0.7;
/** How far the pointer's dot reaches from its middle, rim and all. */
const DOT = 9;
const NONE: Choice = { kind: 'none' };

export class Controls {
  x = 0;
  y = 0;
  /** True while the free pointer is in use, false while hopping. */
  free = false;
  choice: Choice = { kind: 'pad', row: 2, step: 0 };
  holding = false;
  /** How far a held sign has got, 0 to 1. */
  held = 0;
  private paint: boolean | null = null;
  private painted = '';
  private wait = 0;
  private direction = '';
  private column = 0;
  /** The mouse has moved without a button down, so the browser has given it to the game. */
  private loose = false;
  private pending = false;
  /** The last thing chosen was hopped to, so the player is on the keys and a press can act at once. */
  private hopped = false;
  private travelled = 0;
  /** A press came from a mouse that has only ever moved the pointer by dragging it. */
  private dragged = false;

  /** The browser has kept the mouse to itself, as far as can be told: the pointer is carried by dragging. */
  get captive(): boolean { return this.dragged && !this.loose && !this.hopped; }

  reset(): void {
    this.choice = { kind: 'pad', row: 2, step: 0 };
    this.free = false; this.holding = false; this.held = 0; this.paint = null; this.painted = '';
    this.pending = false; this.hopped = false; this.dragged = false; this.wait = 0; this.direction = ''; this.column = 0;
  }

  spot(board: Board): Spot | null {
    const c = this.choice;
    if (c.kind === 'pad') return board.pads[c.row * STEPS + c.step];
    if (c.kind === 'head') return board.heads[c.index];
    if (c.kind === 'sign') return board.signs[c.index];
    if (c.kind === 'sun') return board.sun;
    return null;
  }

  update(dt: number, input: InputState, board: Board, width: number, reach: Box, hand: Hand): void {
    const down = input.held('primary');
    const struck = input.pressed('primary');
    // Until it is moved by hand the pointer rides on what is chosen, which shifts while the camera settles.
    if (!this.free) {
      const spot = this.spot(board);
      if (spot) { this.x = spot.x; this.y = spot.y; }
    }

    // The free pointer. Look arrives in radians; undo that, so the pointer moves as far as the hand does.
    const lookX = input.look.x, lookY = input.look.y;
    const moved = Math.abs(lookX) + Math.abs(lookY) > 0.00001;
    if (moved) {
      const perPixel = input.device === 'touch' ? 0.0048 : input.device === 'gamepad' ? 0.0024 * (1280 / Math.max(500, width)) : 0.0024;
      this.x += lookX / perPixel;
      this.y -= lookY / perPixel;
      this.travelled += (Math.abs(lookX) + Math.abs(lookY)) / perPixel;
      this.free = true;
      this.hopped = false;
      if (input.device === 'keyboard' && !down && !input.held('secondary')) this.loose = true;
    }
    // Everything there is to point at stands inside the reach; outside it are the kit's own pieces.
    if (this.free) {
      this.x = clamp(this.x, reach.left + DOT, reach.right - DOT);
      this.y = clamp(this.y, reach.top + DOT, reach.bottom - DOT);
    }

    if (this.holding && this.choice.kind === 'sun') {
      if (moved) hand.slide((this.x - board.sunLeft) / Math.max(1, board.sunRight - board.sunLeft));
    } else if (moved && !(this.choice.kind === 'sign' && this.holding)) {
      this.choice = this.under(board);
    }
    this.hop(dt, input, board, hand);

    if (struck) {
      this.travelled = 0;
      // Where the browser will not capture the mouse it only moves with a button down. There, a press is
      // a click once it is let go without having travelled, so that carrying the pointer lights nothing.
      const captive = input.device === 'keyboard' && !this.loose && !this.hopped;
      if (captive && this.choice.kind !== 'sun' && this.choice.kind !== 'sign') this.pending = true;
      else this.press(board, hand);
    }
    if (down && this.holding) this.keepHolding(dt, board, hand);
    if (!down) {
      if (this.pending && this.travelled < 5) this.press(board, hand);
      if (this.pending) this.dragged = true;
      this.pending = false; this.holding = false; this.paint = null; this.painted = '';
      this.held = Math.max(0, this.held - dt * 4);
    }
  }

  private press(board: Board, hand: Hand): void {
    const c = this.choice;
    this.holding = true;
    this.held = 0;
    if (c.kind === 'pad') {
      this.paint = !board.isOn(c.row, c.step);
      this.painted = `${c.row}:${c.step}`;
      hand.pad(c.row, c.step, this.paint);
    } else if (c.kind === 'head') hand.head(c.index);
    else if (c.kind === 'sun') { hand.grab(); this.x = board.sun.x; this.y = board.sun.y; }
  }

  private keepHolding(dt: number, board: Board, hand: Hand): void {
    const c = this.choice;
    if (c.kind === 'pad' && this.paint !== null) {
      // Keep pressing and move on: every pad on the way becomes what the first one did.
      const name = `${c.row}:${c.step}`;
      if (name !== this.painted) {
        this.painted = name;
        if (board.isOn(c.row, c.step) !== this.paint) hand.pad(c.row, c.step, this.paint);
      }
    } else if (c.kind === 'sign' && this.held < 1) {
      this.held = Math.min(1, this.held + dt / HOLD_SECONDS);
      if (this.held >= 1) { this.holding = false; this.held = 0; hand.sign(c.index); }
    }
  }

  private under(board: Board): Choice {
    const { x, y } = this;
    if (Math.hypot(x - board.sun.x, y - board.sun.y) < Math.max(26, board.sun.w * 1.5)) return { kind: 'sun' };
    for (let i = 0; i < board.signs.length; i += 1) {
      const s = board.signs[i];
      if (Math.abs(x - s.x) < s.w + 3 && Math.abs(y - s.y) < Math.max(12, s.h)) return { kind: 'sign', index: i };
    }
    let best = -1, nearest = 1.45;
    for (let i = 0; i < board.pads.length; i += 1) {
      const p = board.pads[i];
      const far = Math.max(Math.abs(x - p.x) / p.w, Math.abs(y - p.y) / p.h);
      if (far < nearest) { nearest = far; best = i; }
    }
    if (best >= 0) return { kind: 'pad', row: Math.floor(best / STEPS), step: best % STEPS };
    for (let i = 0; i < board.heads.length; i += 1) {
      const h = board.heads[i];
      if (((x - h.x) / h.w) ** 2 + ((y - h.y) / h.h) ** 2 < 1.1) return { kind: 'head', index: i };
    }
    return NONE;
  }

  /** Arrow keys and the left stick: from pad to pad, up to the heads, up again to the sun, down to the sign. */
  private hop(dt: number, input: InputState, board: Board, hand: Hand): void {
    const mx = input.move.x, my = input.move.y;
    const strong = Math.max(Math.abs(mx), Math.abs(my));
    if (strong < 0.5) { this.direction = ''; this.wait = 0; return; }
    const direction = Math.abs(mx) > Math.abs(my) ? (mx > 0 ? 'right' : 'left') : my > 0 ? 'up' : 'down';
    if (this.choice.kind === 'none') this.choice = this.closest(board);
    // Left and right on the sun carry it along, with no need to hold Press.
    if (this.choice.kind === 'sun' && (direction === 'left' || direction === 'right')) {
      if (this.direction !== direction) { this.direction = direction; hand.grab(); }
      this.free = false;
      this.hopped = true;
      hand.slide(board.day + mx * dt * 0.42);
      this.x = board.sun.x; this.y = board.sun.y;
      return;
    }
    if (direction === this.direction) {
      this.wait -= dt;
      if (this.wait > 0) return;
      this.wait = 0.085;
    } else { this.direction = direction; this.wait = 0.3; }
    this.hopped = true;
    if (this.pending) { this.pending = false; this.press(board, hand); }
    if (this.holding && (this.choice.kind === 'sign' || this.choice.kind === 'sun')) return;
    const next = this.neighbour(direction);
    if (this.holding && this.choice.kind === 'pad' && next.kind !== 'pad') return;
    this.choice = next;
    this.free = false;
    const spot = this.spot(board);
    if (spot) { this.x = spot.x; this.y = spot.y; }
  }

  private neighbour(direction: string): Choice {
    const c = this.choice;
    const dx = direction === 'right' ? 1 : direction === 'left' ? -1 : 0;
    if (c.kind === 'pad') {
      if (dx !== 0) { const step = (c.step + dx + STEPS) % STEPS; this.column = step; return { kind: 'pad', row: c.row, step }; }
      this.column = c.step;
      if (direction === 'up') return c.row > 0 ? { kind: 'pad', row: c.row - 1, step: c.step } : { kind: 'head', index: Math.floor(c.step / 4) };
      return c.row < ROWS - 1 ? { kind: 'pad', row: c.row + 1, step: c.step } : { kind: 'sign', index: 0 };
    }
    if (c.kind === 'head') {
      if (dx !== 0) { const index = clamp(c.index + dx, 0, 3); this.column = index * 4 + 1; return { kind: 'head', index }; }
      return direction === 'up' ? { kind: 'sun' } : { kind: 'pad', row: 0, step: this.column };
    }
    if (c.kind === 'sign') {
      return direction === 'up' ? { kind: 'pad', row: ROWS - 1, step: this.column } : c;
    }
    if (c.kind === 'sun') return direction === 'down' ? { kind: 'head', index: Math.floor(this.column / 4) } : c;
    return { kind: 'pad', row: 0, step: 0 };
  }

  private closest(board: Board): Choice {
    let best = 0, nearest = Infinity;
    for (let i = 0; i < board.pads.length; i += 1) {
      const d = Math.hypot(board.pads[i].x - this.x, board.pads[i].y - this.y);
      if (d < nearest) { nearest = d; best = i; }
    }
    return { kind: 'pad', row: Math.floor(best / STEPS), step: best % STEPS };
  }
}
