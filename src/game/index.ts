// Rushmore Remix: Mount Rushmore is a drum machine.
//
// Four stone heads, one sound each. A loop of 16 steps runs across the pads at the foot of the mountain;
// the player lights pads, sings heads by hand and slides the sun across the sky for the tempo. When no
// step of the bar is silent and all four heads are in it, the sky goes dark and fireworks go up behind
// them, bar after bar, for as long as it holds. Nothing can be lost and nothing runs out: a set ends only
// when the player holds down the sign that says Take a bow.
//
// The show is the beat itself: every shell belongs to a head, goes up behind it and bursts on a step that
// head sings, and there are more of them the longer the bar stays whole.
//
// This file is the rules. voices.ts names the heads, pattern.ts is the loop, transport.ts its clock,
// controls.ts the player's hand, answers.ts what comes back from it, guide.ts the words, stage.ts the camera; faces.ts, sculpt.ts and heads.ts carve the heads;
// mountain.ts, pads.ts, sky.ts and fireworks.ts are the place; sound.ts is everything heard.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import type { Game, GameDefinition, HudLayout, InputState, Kit, RunOptions } from '../platform/kit/types';
import { Answers } from './answers';
import { Controls, type Board, type Hand, type Spot } from './controls';
import { Fireworks } from './fireworks';
import { broken, encore, goal, Guide } from './guide';
import { buildHeads } from './heads';
import { buildMountain } from './mountain';
import { clamp, mix } from './noise';
import { clearOverlay, drawOverlay } from './overlay';
import { buildPads, footOf, SIGNS } from './pads';
import { OPENINGS, Pattern, SHOW_BEAT } from './pattern';
import { buildSky, SUN_Z, sunAt } from './sky';
import { createSound } from './sound';
import { Stage } from './stage';
import { glow as glowTexture, granite } from './textures';
import { Transport } from './transport';
import { HEAD_X, ROWS, STEPS, VOICES } from './voices';

const SLOWEST = 70;
const FASTEST = 160;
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
  const fireworks = new Fireworks(kit.quality === 'low' ? 1500 : 5600, glow, (voice, size) => { if (audible) sound.burst(voice, size); });
  const answers = new Answers(glow, rock, (voice) => heads.touch(voice));
  scene.add(fireworks.points, answers.group);

  const pattern = new Pattern();
  const transport = new Transport();
  const controls = new Controls();
  const guide = new Guide();
  /** Whether the fireworks may be heard: not behind the title. */
  let audible = false;

  // ---- the set -------------------------------------------------------------
  let day = OPENINGS[0].day;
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
  /** How many whole bars have been heard on end. */
  let streak = 0;
  const beatsFilled = [false, false, false, false];
  const singing = [false, false, false, false];
  let edits = 0;
  let saveIn = 0;
  /** Hold the hints back while something else is being said. */
  let wait = 0;
  const mouth = [0, 0, 0, 0];

  const boardSpots = (count: number): Spot[] => Array.from({ length: count }, () => ({ x: 0, y: 0, w: 10, h: 10 }));
  const board: Board = {
    pads: boardSpots(ROWS * STEPS), heads: boardSpots(4), signs: boardSpots(SIGNS.length), sun: { x: 0, y: 0, w: 10, h: 10 },
    sunLeft: 0, sunRight: 1, day, isOn: (row, step) => pattern.has(row, step),
  };
  const names = boardSpots(4);
  /** Points along the sun's way across the sky. */
  const path = boardSpots(23);
  let lampLine = 0;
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
    path.forEach((spot, i) => {
      const along = sunAt(i / (path.length - 1), stage.lift);
      stage.project(at.set(along.x, along.y, 0), layout, seen);
      spot.x = seen.x; spot.y = seen.y;
    });
    pads.lampPlace(0, at);
    at.y += 0.42;
    lampLine = stage.project(at, layout, seen).y;
    board.day = day;
  };

  const sing = (voice: number, strength: number): void => { heads.sing(voice, strength); mouth[voice] = 1; };

  const shell = (voice: number, wait: number, rise: number, size: number): void => {
    fireworks.launch(HEAD_X[voice] * 1.12 + (Math.random() - 0.5) * 5, 14.6 + stage.lift * 0.6 + Math.random() * 3, wait, rise, voice, size);
  };
  /** One from behind each head, close together: the bar has just become whole, or takes its bow. */
  const salute = (): void => {
    const beat = transport.stepSeconds * 4;
    for (let voice = 0; voice < ROWS; voice += 1) shell(voice, voice * beat * 0.25, Math.max(0.35, beat * 0.8), 1.2);
  };
  /**
   * The shells for the bar about to be heard, each timed to burst on a step its head sings. They climb for
   * a beat, so those for the first beat go up during the last beat of this bar.
   */
  const show = (): void => {
    const each = pattern.solid ? 4 : 1 + Math.min(2, Math.floor(streak / 3));
    for (let voice = 0; voice < ROWS; voice += 1) {
      const hits = pattern.hits(voice);
      const many = Math.min(each, hits.length);
      for (let k = 0; k < many; k += 1) {
        const step = hits[(Math.floor((k * hits.length) / many) + streak) % hits.length];
        const on = step < 4 ? step + STEPS : step;
        shell(voice, (on - 4) * transport.stepSeconds, transport.stepSeconds * 4, 0.82 + Math.random() * 0.22 + (pattern.solid ? 0.12 : 0));
      }
    }
  };

  /** Take note of what is filled and who sings, without remarking on it. */
  const takeStock = (): void => {
    for (let i = 0; i < 4; i += 1) { beatsFilled[i] = pattern.beatFilled(i); singing[i] = pattern.sings(i); }
    wholeFrom = pattern.full;
  };
  const changed = (row: number): void => {
    progress = Math.max(progress, pattern.fraction);
    saveIn = 0.4;
    const whole = pattern.full;
    // A head that was silent sings the moment it is brought in.
    if (row >= 0 && !singing[row] && pattern.sings(row)) {
      sing(row, 1);
      sound.hit(row, 0, 0.7);
      if (!whole) kit.hud.say(`${VOICES[row].name} joins in.`, 2.5);
    }
    for (let i = 0; i < 4; i += 1) if (!whole && pattern.beatFilled(i) && !beatsFilled[i]) { pads.cheer(i * 4, i * 4 + 3); sound.quarter(i); }
    if (whole && !wholeFrom) {
      sound.whole();
      salute();
      pads.cheer(0, STEPS - 1);
      kit.hud.say('A whole bar! The mountain is singing.', 4);
    } else if (!whole && wholeFrom) kit.hud.say(broken(pattern), 3);
    if (!whole) { begunWhole = false; streak = 0; }
    takeStock();
  };

  const save = (): void => {
    saveIn = 0;
    kit.store.set('mix', pattern.write());
    kit.store.set('day', Math.round(day * 1000) / 1000);
  };

  const bow = (): void => {
    if (bowed) return;
    bowed = true;
    afterBow = 0;
    save();
    sound.bow();
    heads.bow();
    if (pattern.full) salute();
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
      if (!kit.reducedMotion) {
        pads.place(row, step, at);
        if (on) answers.fly(row, at, heads.list[row].mouth); else answers.drop(row, at);
      }
      edits += 1;
      guide.did('pad');
      changed(row);
    },
    head(index) {
      sing(index, 1);
      sound.hit(index, 0, 0.9);
      if (!kit.reducedMotion) answers.shake(heads.list[index].mouth);
      sungByHand += 1;
      guide.did('head');
    },
    grab() { sound.tick('grab'); },
    slide(value) {
      day = clamp(value, 0, 1);
      const was = transport.bpm;
      transport.bpm = tempo(day);
      // A click for every five beats a minute gone by, like the notches of a dial.
      if (Math.floor(was / 5) !== Math.floor(transport.bpm / 5)) sound.tick('notch');
      saveIn = 0.4;
      guide.did('sun');
    },
    sign(index) {
      if (index === 1) { bow(); return; }
      sound.tick('wipe');
      guide.did('pad');
      if (pattern.lit === 0) { kit.hud.say('All pads are off. Start again anywhere.', 3); return; }
      if (!kit.reducedMotion) for (let row = 0; row < ROWS; row += 1) pattern.hits(row).forEach((step) => { pads.place(row, step, at); answers.drop(row, at); });
      pattern.clear();
      wholeFrom = false;
      changed(-1);
      kit.hud.say('All pads are off. Start again anywhere.', 3);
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
      if (begunWhole && pattern.full) {
        streak += 1;
        if (playing) {
          wholeBars += 1;
          const words = encore(streak, pattern.solid);
          if (words) kit.hud.say(words, 5);
        }
      }
      begunWhole = pattern.full;
      if (pattern.full && (playing || bowed)) show();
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
    for (let i = 0; i < 4; i += 1) mouth[i] = Math.max(0, mouth[i] - dt * 4);
    mountain.update(clock, kit.reducedMotion, mouth[0] * mouth[0]);
    answers.update(dt);
    // Two beats to the sway, and only while the bar is whole.
    const sway = step >= 0 ? Math.sin(((step + transport.phase) / 4) * Math.PI) * night : 0;
    heads.update(dt, clock, !menu && c.kind === 'head' ? c.index : -1, night, kit.reducedMotion, sway);
    pads.update(dt, {
      pattern, step, phase: transport.phase, stretch: stage.stretch, calm: kit.reducedMotion, time: clock,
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

  pattern.lay(SHOW_BEAT);
  animate(0, true);

  return {
    scene,
    camera,
    render,
    start(options: RunOptions) {
      if (saveIn > 0) save();
      const kept = kit.store.get('mix');
      const keptDay = kit.store.get('day');
      let words = '';
      if (options.begin === 'last' && typeof kept === 'string' && pattern.read(kept)) {
        if (typeof keptDay === 'number' && Number.isFinite(keptDay)) day = clamp(keptDay, 0, 1);
        words = 'Your last mix, as you left it.';
      } else if (options.begin === 'bare') { pattern.clear(); day = OPENINGS[0].day; }
      else {
        // A different beat to finish each time.
        const turn = kit.store.get('turn');
        const which = typeof turn === 'number' && Number.isInteger(turn) && turn >= 0 ? turn % OPENINGS.length : 0;
        kit.store.set('turn', (which + 1) % OPENINGS.length);
        pattern.lay(OPENINGS[which].rows);
        day = OPENINGS[which].day;
        if (options.begin === 'last') words = 'No mix is saved yet, so here is a beat to finish.';
      }
      playing = true; bowed = false; audible = true;
      night = 0; bars = 0; wholeBars = 0; sungByHand = 0; hitsThisBar = 0; edits = 0; streak = 0; saveIn = 0;
      takeStock();
      begunWhole = false;
      guide.reset();
      answers.clear();
      progress = pattern.fraction;
      mouth.fill(0);
      controls.reset();
      fireworks.clear();
      transport.bpm = tempo(day);
      transport.restart(0.35);
      sound.level(1, 0.05);
      if (words) kit.hud.say(words, 4);
      wait = words ? 4.2 : 0;
    },
    update(dt: number, input: InputState) {
      playing = true;
      const layout = animate(dt, false);
      lookOver(layout);
      controls.update(dt, input, board, layout.width, layout.height, hand);
      if (bowed) { playing = false; return; }
      VOICES.forEach((voice, i) => { if (input.pressed(voice.action)) hand.head(i); });
      if (wait > 0) wait -= dt;
      else {
        const hint = guide.next(dt, input.device, edits, pattern);
        if (hint) kit.hud.say(hint, 6);
      }
      if (saveIn > 0) { saveIn -= dt; if (saveIn <= 0) save(); }

      kit.hud.objective(goal(pattern));
      kit.hud.counter('steps', 'Steps filled', `${pattern.covered} / ${STEPS}`);
      kit.hud.counter('heads', 'Heads singing', `${pattern.singing} / ${ROWS}`);
      drawOverlay(kit.hud.canvas, { layout, board, controls, names, path, lampLine, voice: mouth, bpm: transport.bpm, device: input.device });
    },
    idle(dt: number) {
      if (saveIn > 0) save();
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
        stats: { tempo: transport.bpm, padsLit: pattern.lit, stepsFilled: pattern.covered, headsSinging: pattern.singing, barsPlayed: bars, wholeBars, streak, sungByHand, step: transport.step },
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
