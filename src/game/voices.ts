// The four stone heads, left to right as they stand on the mountain, and what each one sings.
import type { Action } from '../platform/kit/types';

export interface Voice {
  /** The president. */
  readonly name: string;
  /** The sound, in the player's words. */
  readonly sound: string;
  /** The head's colour: its pads, its breath and its share of the fireworks. */
  readonly color: number;
  /** The same colour for text and lines on the HUD canvas. */
  readonly css: string;
  /** The action that sings this head at once, wherever the pointer is. */
  readonly action: Action;
  readonly key: string;
  readonly button: string;
}

export const VOICES: readonly Voice[] = [
  { name: 'Washington', sound: 'Kick', color: 0xff5a3c, css: '#ff9a80', action: 'secondary', key: 'G', button: 'LT' },
  { name: 'Jefferson', sound: 'Snare', color: 0xffb52e, css: '#ffc861', action: 'jump', key: 'Space', button: 'A' },
  { name: 'Roosevelt', sound: 'Hi-hat', color: 0x2fd8b4, css: '#6be8cd', action: 'dash', key: 'Shift', button: 'B' },
  { name: 'Lincoln', sound: 'Bass', color: 0x6f8bff, css: '#a9b9ff', action: 'use', key: 'E', button: 'X' },
];

/** Where the heads stand, left to right, in the scene. */
export const HEAD_X: readonly number[] = [-12.9, -4.3, 4.3, 12.9];

export const ROWS = 4;
export const STEPS = 16;
