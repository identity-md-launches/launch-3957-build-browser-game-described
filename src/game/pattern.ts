// The loop itself: 16 steps for each of the four heads.
import { ROWS, STEPS } from './voices';

export class Pattern {
  private readonly cells: boolean[] = new Array<boolean>(ROWS * STEPS).fill(false);
  /** How many pads are lit, how many of the 16 steps have at least one, and how many heads sing at all. */
  lit = 0;
  covered = 0;
  singing = 0;

  has(row: number, step: number): boolean { return this.cells[row * STEPS + step]; }

  set(row: number, step: number, on: boolean): boolean {
    const at = row * STEPS + step;
    if (this.cells[at] === on) return false;
    this.cells[at] = on;
    this.count();
    return true;
  }

  clear(): void { this.cells.fill(false); this.count(); }

  stepCovered(step: number): boolean {
    for (let row = 0; row < ROWS; row += 1) if (this.has(row, step)) return true;
    return false;
  }

  /** A whole bar: no step is silent and all four heads are in it. */
  get full(): boolean { return this.covered === STEPS && this.singing === ROWS; }
  /** Every pad of every head. */
  get solid(): boolean { return this.lit === ROWS * STEPS; }
  /** How close the bar is to whole, 0 to 1. */
  get fraction(): number { return (this.covered + this.singing * 4) / (STEPS + ROWS * 4); }

  lay(rows: readonly string[]): void {
    for (let row = 0; row < ROWS; row += 1) {
      const line = rows[row] || '';
      for (let step = 0; step < STEPS; step += 1) this.cells[row * STEPS + step] = line.charAt(step) === 'x';
    }
    this.count();
  }

  /** One line of text, for the kit's store. */
  write(): string { return this.cells.map((on) => (on ? 'x' : '.')).join(''); }

  read(text: string): boolean {
    if (text.length !== ROWS * STEPS || !/^[x.]+$/.test(text)) return false;
    this.lay([0, 1, 2, 3].map((row) => text.slice(row * STEPS, (row + 1) * STEPS)));
    return this.lit > 0;
  }

  private count(): void {
    this.lit = 0; this.covered = 0; this.singing = 0;
    for (const on of this.cells) if (on) this.lit += 1;
    for (let step = 0; step < STEPS; step += 1) if (this.stepCovered(step)) this.covered += 1;
    for (let row = 0; row < ROWS; row += 1) if (this.cells.slice(row * STEPS, (row + 1) * STEPS).some((on) => on)) this.singing += 1;
  }
}

/** What a new run starts from: the bones of a beat, with the hi-hat and the bass left to the player. */
export const FIRST_BEAT: readonly string[] = ['x.......x.x.....', '....x.......x...', '................', '................'];
/** What the heads mouth behind the title. */
export const SHOW_BEAT: readonly string[] = ['x.....x.x.x.....', '....x.......x..x', 'x.x.x.x.x.x.x.x.', 'x..x..x.....x.x.'];
