// The camera. It never moves of its own accord: it stands where the whole instrument (sun, heads, pads
// and sign) fits the part of the view the kit leaves free, on any shape of screen.
import * as THREE from 'three';
import type { HudLayout } from '../platform/kit/types';
import { clamp, mix } from './noise';
import { footOf } from './pads';

/** What must stay in view, in the plane the heads stand in. */
const WIDE = 38.6;
const CROWN = 18.6;
const FOCUS_Z = 4;
/** The least height the whole instrument takes, sun to sign, with the pads undrawn. */
const LEAST = 29.9;

export interface Box { left: number; top: number; right: number; bottom: number }

export class Stage {
  readonly camera = new THREE.PerspectiveCamera(26, 16 / 9, 1, 900);
  /** How far the rows of pads are drawn out: 1 on a wide view, more on a tall one. */
  stretch = 1;
  /** Extra sky for the sun on a tall view. */
  lift = 0;
  /** The part of the view the instrument stands in, clear of everything the kit draws. */
  reach: Box = { left: 0, top: 0, right: 1, bottom: 1 };
  private distance = 90;
  private middle = 4;
  private shift = new THREE.Vector2();
  private fresh = true;
  private roof = 0;
  private floor = Infinity;
  private leaning = 0;

  /** Jump to the next framing instead of gliding to it. */
  snap(): void { this.fresh = true; this.roof = 0; this.floor = Infinity; }

  private room(layout: HudLayout, menu: boolean): Box {
    const w = layout.width, h = layout.height;
    if (!menu) {
      const pad = layout.shape === 'wide' ? 14 : 4;
      let { left, top, right, bottom } = layout.free;
      const { actions, say, meters, pause } = layout;
      if (layout.shape === 'short' && actions) {
        // On its side a phone is short of height, not width: stand beside the action buttons, not over them.
        const floor = Math.min(h - layout.inset.bottom, say ? say.top : h, meters ? meters.top : h);
        const roof = Math.max(layout.inset.top, layout.objective ? layout.objective.bottom : 0, layout.counters ? layout.counters.bottom : 0, pause ? pause.bottom : 0);
        const beside = Math.min((actions.left - layout.inset.left) / WIDE, (floor - roof) / LEAST);
        if (beside > Math.min((right - left) / WIDE, (bottom - top) / LEAST)) { left = layout.inset.left; right = actions.left; top = roof; bottom = floor; }
      }
      // Lines of text come and go. Keep the least room there has been, so the pads do not move under the hand.
      this.roof = Math.max(this.roof, top);
      this.floor = Math.min(this.floor, bottom);
      this.reach = { left, top: this.roof, right, bottom: this.floor };
      return { left: left + pad, top: this.roof + pad, right: right - pad, bottom: this.floor - pad };
    }
    // Behind the title and the end screen: beside the panel, or above it on an upright phone.
    if (layout.shape === 'upright') return { left: 8, top: layout.inset.top + 8, right: w - 8, bottom: Math.max(150, h * 0.27) };
    const from = Math.max(Math.min(w * 0.5, 600), Math.min(540, w * 0.6));
    return { left: from, top: h * 0.08, right: w - 16, bottom: h * 0.92 };
  }

  update(dt: number, layout: HudLayout, menu: boolean, lean: number): void {
    const w = Math.max(1, layout.width), h = Math.max(1, layout.height);
    const box = this.room(layout, menu);
    const rw = Math.max(80, box.right - box.left), rh = Math.max(80, box.bottom - box.top);
    const available = (rh / rw) * WIDE;
    const least = CROWN - footOf(1).y + 0.8;
    const most = footOf(1).y - footOf(1.8).y;
    const stretch = menu ? 1 : 1 + clamp((available - least) / most, 0, 1) * 0.8;
    const lift = menu ? 0 : clamp(available - (CROWN - footOf(stretch).y + 0.8), 0, 5);
    const crown = CROWN + lift;
    // The foot stands nearer the eye than the heads do, so it needs a little more room than its height.
    const foot = footOf(stretch).y - 0.8;
    const scale = Math.min(rw / WIDE, rh / (crown - foot));
    const distance = h / scale / 2 / Math.tan((this.camera.fov * Math.PI) / 360);
    const dx = w / 2 - (box.left + box.right) / 2;
    const dy = h / 2 - (box.top + box.bottom) / 2;
    const t = this.fresh ? 1 : 1 - Math.exp(-dt * 5);
    this.fresh = false;
    this.distance = mix(this.distance, distance, t);
    this.middle = mix(this.middle, (crown + foot) / 2, t);
    this.stretch = mix(this.stretch, stretch, t);
    this.lift = mix(this.lift, lift, t);
    this.shift.set(mix(this.shift.x, dx, t), mix(this.shift.y, dy, t));
    this.leaning = mix(this.leaning, lean, 1 - Math.exp(-dt * 3));
    this.camera.position.set(this.leaning, this.middle, this.distance + FOCUS_Z);
    this.camera.setViewOffset(w, h, this.shift.x, this.shift.y, w, h);
    this.camera.updateMatrixWorld();
  }

  /** A point of the world in the pixels of the HUD canvas. */
  project(point: THREE.Vector3, layout: HudLayout, out: THREE.Vector3): THREE.Vector3 {
    out.copy(point).project(this.camera);
    return out.set((out.x * 0.5 + 0.5) * layout.width, (0.5 - out.y * 0.5) * layout.height, out.z);
  }
}
