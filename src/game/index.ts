// Rushmore Remix: Mount Rushmore is a drum machine.
//
// Four stone heads, one sound each. A loop of 16 steps runs across the pads at the foot of the mountain;
// the player lights pads, sings heads by hand and slides the sun across the sky for the tempo. When no
// step of the bar is silent and all four heads are in it, the sky goes dark and fireworks go up behind
// them, bar after bar, for as long as it holds. Nothing can be lost and nothing runs out: a set ends only
// when the player holds down the sign that says Take a bow.
//
// This file is the rules. voices.ts names the heads, pattern.ts is the loop, transport.ts its clock,
// controls.ts the player's hand, stage.ts the camera; faces.ts, sculpt.ts and heads.ts carve the heads;
// mountain.ts, pads.ts, sky.ts and fireworks.ts are the place; sound.ts is everything heard.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import type { Game, GameDefinition, HudLayout, InputState, Kit, RunOptions } from '../platform/kit/types';
import { Controls, type Board, type Hand, type Spot } from './controls';
import { Fireworks } from './fireworks';
import { buildHeads } from './heads';
import { buildMountain } from './mountain';
import { clamp, mix } from './noise';
import { clearOverlay, drawOverlay } from './overlay';
import { buildPads, footOf, SIGNS } from './pads';
import { FIRST_BEAT, Pattern, SHOW_BEAT } from './pattern';
import { buildSky, SUN_Z, sunAt } from './sky';
import { createSound } from './sound';
import { Stage } from './stage';
import { glow as glowTexture, granite } from './textures';
import { Transport } from './transport';
import { ROWS, STEPS, VOICES } from './voices';

const SLOWEST = 70;
const FASTEST = 160;
const START_DAY = 0.36;
const tempo = (day: number): number => Math.round(mix(SLOWEST, FASTEST, day));

function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  const stage = new Stage();
  const camera = stage.camera;
  kit.renderer.toneMappingExposure = 0.95;

  const rock = granite(kit);
  const glow = glowTexture(kit);
  const sky = buildSky(kit, scene, glow);
  const mountain = buildMountain(kit, scene, rock);
  const heads = buildHeads(kit, scene, rock, glow);
  const pads = buildPads(kit, scene, rock, glow);
  const sound = createSound(kit);
  const fireworks = new Fireworks(kit.quality === 'low' ? 1400 : 4200, glow, (size) => { if (audible) sound.burst(size); });
  scene.add(fireworks.points);

  const pattern = new Pattern();
  const transport = new Transport();
  const controls = new Controls();
  /** Whether the fireworks may be heard: not behind the title. */
  let audible = false;

  // ---- the set -------------------------------------------------------------
  let day = START_DAY;
  let night = 0;
  let clock = 0;
  let playing = false;
  let bowed = false;
  let afterBow = 0;
  let progress = 0;
  let bars = 0;
  let wholeBars = 0;
  let sungByHand = 0;
  let hitsThisBar = 0;
  let wholeFrom = false;
  /** The bar now playing began whole; it counts once it has been heard to the end that way. */
  let begunWhole = false;
  let edits = 0;
  let hint = 0;
  let saveIn = 0;
  const mouth = [0, 0, 0, 0];

  const boardSpots = (count: number): Spot[] => Array.from({ length: count }, () => ({ x: 0, y: 0, w: 10, h: 10 }));
  const board: Board = {
    pads: boardSpots(ROWS * STEPS), heads: boardSpots(4), signs: boardSpots(SIGNS.length), sun: { x: 0, y: 0, w: 10, h: 10 },
    sunLeft: 0, sunRight: 1, day, isOn: (row, step) => pattern.has(row, step),
  };
  const names = boardSpots(4);
  const at = new THREE.Vector3();
  const seen = new THREE.Vector3();
  const edge = new THREE.Vector3();

  /** Where everything the player can point at is on the screen this frame. */
  const lookOver = (layout: HudLayout): void => {
    const put = (spot: Spot, w: number, h: number): void => {
      stage.project(at, layout, seen);
      edge.set(at.x + w, at.y, at.z);
      stage.project(edge, layout, edge);
      spot.x = seen.x; spot.y = seen.y;
      spot.w = Math.abs(edge.x - seen.x);
      spot.h = (spot.w * h) / w;
    };
    for (let row = 0; row < ROWS; row += 1) for (let step = 0; step < STEPS; step += 1) {
      pads.place(row, step, at);
      put(board.pads[row * STEPS + step], pads.half.x, pads.half.y);
    }
    heads.list.forEach((head, i) => { at.copy(head.centre); put(board.heads[i], 3.9, 4.9); at.set(head.centre.x, 1.0, 5.2); put(names[i], 4, 1); });
    for (let i = 0; i < SIGNS.length; i += 1) { pads.signPlace(i, at); put(board.signs[i], 4.2, 1.12); }
    at.copy(sky.sun);
    put(board.sun, 1.25, 1.25);
    const y = sunAt(0.5, stage.lift).y;
    board.sunLeft = stage.project(at.set(sunAt(0, 0).x, y, 0), layout, seen).x;
    board.sunRight = stage.project(at.set(sunAt(1, 0).x, y, 0), layout, seen).x;
    board.day = day;
  };

  const sing = (voice: number, strength: number): void => { heads.sing(voice, strength); mouth[voice] = 1; };

  /** Shells for one bar: one a beat when the bar is whole, a sky full when every pad is lit. */
  const lightFuses = (first: boolean): void => {
    const beat = transport.stepSeconds * 4;
    const each = pattern.solid ? 3 : 1;
    for (let b = 0; b < 4; b += 1) for (let k = 0; k < each; k += 1) {
      const across = ((b * 0.37 + k * 0.33 + Math.random() * 0.2) % 1) * 2 - 1;
      fireworks.launch(across * 16, 15.5 + stage.lift * 0.6 + Math.random() * 2.2, b * beat + k * beat * 0.25, beat, b + k, (first ? 1.15 : 0.9) + Math.random() * 0.25 + (pattern.solid ? 0.2 : 0));
    }
  };

  const changed = (): void => {
    progress = Math.max(progress, pattern.fraction);
    saveIn = 0.4;
    if (!wholeFrom && pattern.full) {
      wholeFrom = true;
      sound.whole();
      lightFuses(true);
      kit.hud.say('A whole bar! The mountain is singing.', 4);
    } else if (!pattern.full) { wholeFrom = false; begunWhole = false; }
  };

  const save = (): void => {
    kit.store.set('mix', pattern.write());
    kit.store.set('day', Math.round(day * 1000) / 1000);
  };

  const bow = (): void => {
    if (bowed) return;
    bowed = true;
    afterBow = 0;
    save();
    sound.bow();
    if (pattern.full) lightFuses(true);
    kit.end({
      won: true,
      title: wholeBars > 0 ? 'The mountain takes a bow' : 'The mountain rests',
      reason: wholeBars > 0 ? 'Four stone heads, one whole bar, and a sky full of fireworks.' : 'Your mix is kept. Pick Last mix on the title to carry on with it.',
      results: [
        { label: 'Whole bars', value: String(wholeBars) },
        { label: 'Bars played', value: String(bars) },
        { label: 'Pads lit', value: `${pattern.lit} of ${ROWS * STEPS}` },
        { label: 'Tempo', value: `${transport.bpm} BPM` },
        { label: 'Sung by hand', value: String(sungByHand) },
      ],
    });
  };

  const hand: Hand = {
    pad(row, step, on) {
      if (!pattern.set(row, step, on)) return;
      pads.tap(row, step);
      sound.tick(on ? 'on' : 'off');
      edits += 1;
      changed();
    },
    head(index) { sing(index, 1); sound.hit(index, 0, 0.9); sungByHand += 1; },
    grab() { sound.tick('grab'); },
    slide(value) { day = clamp(value, 0, 1); transport.bpm = tempo(day); saveIn = 0.4; hint = Math.max(hint, 2); },
    sign(index) {
      if (index === 1) { bow(); return; }
      pattern.clear();
      sound.tick('wipe');
      changed();
      kit.hud.say('Bare rock. Start again anywhere.', 3);
    },
  };

  const schedule = (step: number, time: number): void => {
    if (!audible) return;
    const running = kit.audio.ctx.state === 'running';
    for (let row = 0; row < ROWS; row += 1) if (running && pattern.has(row, step)) sound.hit(row, time, step % 4 === 0 ? 1 : 0.86);
  };
  const heard = (step: number): void => {
    if (step === 0) {
      if (playing && hitsThisBar > 0) bars += 1;
      hitsThisBar = 0;
      if (playing && begunWhole && pattern.full) wholeBars += 1;
      begunWhole = pattern.full;
      if (pattern.full && (playing || bowed)) lightFuses(false);
    }
    for (let row = 0; row < ROWS; row += 1) if (pattern.has(row, step)) { sing(row, 1); hitsThisBar += 1; }
  };

  let layoutWas: HudLayout | null = null;
  /** Everything that moves, in play and behind the menus. */
  const animate = (dt: number, menu: boolean): HudLayout => {
    clock += dt;
    const layout = kit.hud.layout();
    if (!layoutWas || layoutWas.width !== layout.width || layoutWas.height !== layout.height || layoutWas.touch !== layout.touch) stage.snap();
    layoutWas = layout;
    const lean = kit.reducedMotion || menu ? 0 : clamp((controls.x / Math.max(1, layout.width) - 0.5) * 1.4, -0.7, 0.7);
    stage.update(dt, layout, menu, lean);
    transport.bpm = tempo(day);
    transport.update(dt, kit.audio.ctx.currentTime, kit.audio.ctx.state === 'running', schedule, heard);

    night += ((pattern.full && (playing || bowed) ? 1 : 0) - night) * (1 - Math.exp(-dt * 1.6));
    // The sun is drawn far behind the mountain, on the line from the eye through its place in the sky.
    const place = sunAt(day, stage.lift);
    const reach = (camera.position.z - SUN_Z) / camera.position.z;
    sky.sun.set(camera.position.x + (place.x - camera.position.x) * reach, camera.position.y + (place.y - camera.position.y) * reach, SUN_Z);
    const c = controls.choice;
    const step = transport.step;
    const beat = step >= 0 && step % 4 === 0 ? 1 - transport.phase : 0;
    fireworks.update(dt, kit.reducedMotion);
    sky.update(dt, { day, night, held: !menu && c.kind === 'sun' ? 1 : 0, beat: kit.reducedMotion ? 0 : beat, flash: fireworks.flash, flashColor: fireworks.flashColor, camera, time: clock });
    const foot = footOf(stage.stretch);
    mountain.setFoot(foot.y, foot.z);
    mountain.update(clock, kit.reducedMotion);
    for (let i = 0; i < 4; i += 1) mouth[i] = Math.max(0, mouth[i] - dt * 4);
    heads.update(dt, clock, !menu && c.kind === 'head' ? c.index : -1, night, kit.reducedMotion);
    pads.update(dt, {
      pattern, step, phase: transport.phase, stretch: stage.stretch, calm: kit.reducedMotion,
      chosenRow: !menu && c.kind === 'pad' ? c.row : -1, chosenStep: !menu && c.kind === 'pad' ? c.step : -1, chosenSign: !menu && c.kind === 'sign' ? c.index : -1,
    });
    sound.update(dt, pattern.fraction, night);
    return layout;
  };

  // ---- drawing, with a soft glow on everything bright ----------------------
  let composer: EffectComposer | null = null;
  const sized = new THREE.Vector2();
  let composedAt = '';
  const render = (renderer: THREE.WebGLRenderer): void => {
    if (kit.quality === 'low') { renderer.render(scene, camera); return; }
    renderer.getDrawingBufferSize(sized);
    if (!composer) {
      const target = new THREE.WebGLRenderTarget(sized.x, sized.y, { type: THREE.HalfFloatType, samples: kit.quality === 'high' ? 4 : 0 });
      composer = new EffectComposer(renderer, target);
      composer.addPass(new RenderPass(scene, camera));
      composer.addPass(new UnrealBloomPass(new THREE.Vector2(sized.x / 2, sized.y / 2), 0.42, 0.6, 1.0));
      composer.addPass(new OutputPass());
    }
    const size = `${sized.x}x${sized.y}`;
    if (size !== composedAt) { composedAt = size; composer.setSize(sized.x, sized.y); }
    composer.render();
  };

  const say = (device: InputState['device']): void => {
    const press = device === 'touch' ? 'tap Press' : device === 'gamepad' ? 'pull the right trigger' : 'click';
    if (hint === 0) { hint = 1; kit.hud.say(`Pick any pad and ${press} to add a hit.`, 7); }
    else if (hint === 1 && edits >= 3) { hint = 2; kit.hud.say('Now slide the sun to change the tempo.', 6); }
    else if (hint === 2 && edits >= 8 && !pattern.full) { hint = 3; kit.hud.say('Leave no step silent and use all four heads for fireworks.', 7); }
  };

  pattern.lay(SHOW_BEAT);
  animate(0, true);

  return {
    scene,
    camera,
    render,
    start(options: RunOptions) {
      day = START_DAY;
      const kept = kit.store.get('mix');
      const keptDay = kit.store.get('day');
      if (options.begin === 'last' && typeof kept === 'string' && pattern.read(kept)) {
        if (typeof keptDay === 'number' && Number.isFinite(keptDay)) day = clamp(keptDay, 0, 1);
      } else if (options.begin === 'bare') pattern.clear();
      else pattern.lay(FIRST_BEAT);
      playing = true; bowed = false; audible = true;
      night = 0; bars = 0; wholeBars = 0; sungByHand = 0; hitsThisBar = 0; edits = 0; hint = 0; saveIn = 0;
      wholeFrom = pattern.full;
      begunWhole = false;
      progress = pattern.fraction;
      mouth.fill(0);
      controls.reset();
      fireworks.clear();
      transport.bpm = tempo(day);
      transport.restart(0.35);
      sound.level(1, 0.05);
    },
    update(dt: number, input: InputState) {
      playing = true;
      const layout = animate(dt, false);
      lookOver(layout);
      controls.update(dt, input, board, layout.width, layout.height, hand);
      if (bowed) { playing = false; return; }
      VOICES.forEach((voice, i) => { if (input.pressed(voice.action)) hand.head(i); });
      say(input.device);
      if (saveIn > 0) { saveIn -= dt; if (saveIn <= 0) save(); }

      kit.hud.objective(pattern.full ? 'Whole bar! Keep it singing' : 'Fill all 16 steps with all 4 heads');
      kit.hud.counter('steps', 'Steps filled', `${pattern.covered} / ${STEPS}`);
      kit.hud.counter('heads', 'Heads singing', `${pattern.singing} / ${ROWS}`);
      drawOverlay(kit.hud.canvas, { layout, board, controls, names, voice: mouth, bpm: transport.bpm, device: input.device });
    },
    idle(dt: number) {
      // After a bow the mix plays on under the end screen and dies away; behind the title the heads only mouth it.
      if (playing || (bowed && afterBow === 0)) {
        if (playing) audible = false;
        playing = false;
        sound.level(bowed ? 0.4 : 0, bowed ? 0.6 : 0.3);
      }
      if (bowed) {
        const was = afterBow;
        afterBow += dt;
        if (was < 9 && afterBow >= 9) sound.level(0, 5);
        if (was < 16 && afterBow >= 16) audible = false;
      }
      animate(dt, true);
      clearOverlay(kit.hud.canvas);
    },
    resize() { stage.snap(); },
    snapshot() {
      return {
        score: wholeBars,
        progress: clamp(progress, 0, 1),
        health: 1,
        stats: { tempo: transport.bpm, padsLit: pattern.lit, stepsFilled: pattern.covered, headsSinging: pattern.singing, barsPlayed: bars, wholeBars, sungByHand, step: transport.step },
      };
    },
  };
}

export const gameDefinition: GameDefinition = {
  title: 'Rushmore Remix',
  tagline: 'The mountain is a drum machine',
  briefing: 'Four stone heads, one sound each. Light the pads to build a beat and slide the sun to set its speed. Fill a whole bar with all four for fireworks.',
  theme: { accent: '#ffc861', ink: '#fdf3df', surface: '#1d1620' },
  actions: { primary: 'Press', secondary: 'Kick', jump: 'Snare', dash: 'Hi-hat', use: 'Bass' },
  options: [
    { id: 'begin', label: 'Start with', choices: [{ id: 'beat', label: 'Beat' }, { id: 'bare', label: 'Empty' }, { id: 'last', label: 'Last mix' }] },
  ],
  setup,
};
