// The clock of the loop. Steps are scheduled a little ahead on the audio clock, so the beat holds
// steady whatever the frame rate does, and are handed back to the picture when they are heard.
import { STEPS } from './voices';

const AHEAD = 0.13;

interface Due { step: number; time: number; voices: readonly number[] }

export class Transport {
  bpm = 100;
  /** The step being heard now, -1 before the first. */
  step = -1;
  /** Who sings on it, as settled when its sound was queued: a pad changed since then waits for the next time round. */
  voices: readonly number[] = [];
  private now = 0;
  private nextAt = 0;
  private next = 0;
  private heardAt = 0;
  private audioWas = false;
  private due: Due[] = [];

  /** Seconds in one sixteenth. */
  get stepSeconds(): number { return 15 / this.bpm; }

  /** Back to the first step, after a short breath. */
  restart(delay: number): void {
    this.due = [];
    this.next = 0;
    this.step = -1;
    this.voices = [];
    this.nextAt = this.now + delay;
  }

  /** How far through the current step the loop is, 0 to 1. */
  get phase(): number { return Math.max(0, Math.min(1, (this.now - this.heardAt) / this.stepSeconds)); }

  update(dt: number, audioTime: number, audioRunning: boolean, schedule: (step: number, time: number) => readonly number[], heard: (step: number, voices: readonly number[]) => void): void {
    // While the browser holds sound back the loop runs on the frame clock; the two are spliced without a jump.
    const before = this.now;
    if (audioRunning && this.audioWas) this.now = audioTime;
    else if (audioRunning) this.shift(audioTime - before);
    else this.now = before + dt;
    this.audioWas = audioRunning;

    if (this.nextAt < this.now - 0.3) { this.due = []; this.nextAt = this.now + 0.05; }
    while (this.nextAt < this.now + AHEAD) {
      this.due.push({ step: this.next, time: this.nextAt, voices: schedule(this.next, this.nextAt) });
      this.nextAt += this.stepSeconds;
      this.next = (this.next + 1) % STEPS;
    }
    while (this.due.length > 0 && this.due[0].time <= this.now) {
      const event = this.due.shift();
      if (!event) break;
      this.step = event.step;
      this.voices = event.voices;
      this.heardAt = event.time;
      heard(event.step, event.voices);
    }
  }

  private shift(by: number): void {
    this.now += by;
    this.nextAt += by;
    this.heardAt += by;
    for (const event of this.due) event.time += by;
  }
}
