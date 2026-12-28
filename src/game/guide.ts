// What the player is told: the line at the top that says what is left to do, and the hints that say how.
// Whole sentences only, and only the control the player is holding is named.
import type { InputState } from '../platform/kit/types';
import type { Pattern } from './pattern';
import { ROWS, STEPS, VOICES } from './voices';

type Device = InputState['device'];

/** The objective: always the next thing between the player and the fireworks. */
export function goal(pattern: Pattern): string {
  if (pattern.solid) return 'Every pad is lit. Full show!';
  if (pattern.full) return 'Whole bar! Keep every step filled';
  if (pattern.lit === 0) return 'Light pads to build a beat';
  const resting = pattern.resting;
  if (resting.length === 1) return `Bring in ${VOICES[resting[0]].name}`;
  if (resting.length === 2) return `Bring in ${VOICES[resting[0]].name} and ${VOICES[resting[1]].name}`;
  if (resting.length > 2) return `Bring in ${resting.length} more heads`;
  const silent = STEPS - pattern.covered;
  return silent === 1 ? 'Fill the last silent step' : `Fill ${silent} silent steps for fireworks`;
}

/** Said when a bar that was whole no longer is. */
export function broken(pattern: Pattern): string {
  const resting = pattern.resting;
  if (resting.length === ROWS) return 'All pads are off. Start again anywhere.';
  if (resting.length === 1) return `${VOICES[resting[0]].name} fell silent, so the fireworks stop.`;
  return 'A step fell silent, so the fireworks stop.';
}

/** Said when the bar has been whole for so many bars on end. */
export function encore(streak: number, solid: boolean): string {
  if (streak === 2) return 'The fireworks follow your beat. Change a pad and watch.';
  if (streak === 6) return 'The show grows the longer the bar stays whole.';
  if (streak === 12 && !solid) return 'For the biggest show, light all 64 pads.';
  return '';
}

export class Guide {
  /** How many of the opening hints have been given. */
  private given = 0;
  /** Seconds since the player last did anything. */
  private quiet = 0;
  private reminded = 0;
  private slid = false;
  private sung = false;
  private carried = false;

  reset(): void { this.given = 0; this.quiet = 0; this.reminded = 0; this.slid = false; this.sung = false; this.carried = false; }
  did(what: 'pad' | 'sun' | 'head'): void {
    this.quiet = 0;
    if (what === 'sun') this.slid = true;
    if (what === 'head') this.sung = true;
  }

  /** The hint to give now, or nothing. */
  next(dt: number, device: Device, captive: boolean, edits: number, pattern: Pattern): string {
    this.quiet += dt;
    if (this.given === 0) { this.given = 1; return pads(device, captive); }
    if (captive && !this.carried) { this.carried = true; return pads(device, captive); }
    if (this.given === 1 && edits >= 3) { this.given = 2; if (!this.slid) return sun(device); }
    if (this.given === 2 && edits >= 7) { this.given = 3; if (!this.sung) return heads(device); }
    if (this.quiet > 24 && this.reminded < 3 && !pattern.full) {
      this.quiet = 0;
      this.reminded += 1;
      return this.reminded === 1 ? pads(device, captive) : this.reminded === 2 ? sun(device) : heads(device);
    }
    return '';
  }
}

function pads(device: Device, captive: boolean): string {
  if (device === 'touch') return 'Drag on the right to point at a pad, then tap Press.';
  if (device === 'gamepad') return 'Point at a pad and pull the right trigger to light it.';
  if (captive) return 'Hold the mouse button and drag the pointer to a pad. Let go, then click.';
  return 'Click a pad to light it. Hold and drag to light a row.';
}
function sun(device: Device): string {
  if (device === 'touch') return 'Point at the sun, hold Press and drag to change the tempo.';
  if (device === 'gamepad') return 'Point at the sun, hold the right trigger and slide it to change the tempo.';
  return 'Drag the sun across the sky to change the tempo.';
}
function heads(device: Device): string {
  if (device === 'touch') return 'Tap Kick, Snare, Hi-hat or Bass to sing along.';
  if (device === 'gamepad') return 'Press the left trigger, A, B or X to sing along.';
  return 'Click a head to make it sing, or press G, Space, Shift or E.';
}
