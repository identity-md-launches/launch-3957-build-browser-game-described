# Rushmore Remix: design and validation

Mount Rushmore as a drum machine, drawn in 3D by the Tokies kit. This file describes what stage 1
implements in `src/game`, and what was checked. The kit's own screens (title, pause, settings, controls,
end) are styled by `src/platform/shell.css`, which is protected and is not the game's to change.

## Overview

One fixed view holds the whole instrument, top to bottom: the sun, the four heads, the pads, two park signs.
Everything the player can press is an object in the scene. Text is limited to names, the tempo and one hint
at a time. The mood is a clear day on pale granite; a whole bar turns the sky to night for the fireworks.

There is no way to lose, and nothing ends by itself. A set ends when the player holds down **Take a bow**.
The kit's end screen always prints a score, so the score is the number of whole bars played; it is not shown
during play.

"Fill a whole bar with all four" is read as: none of the 16 steps is silent, and all four heads are in the
bar. Lighting all 64 pads also counts, and sends up three times the shells.

## Colors

| Role | Value | Where |
| --- | --- | --- |
| Kit accent, ink, surface | `#ffc861`, `#fdf3df`, `#1d1620` | `gameDefinition.theme`, `src/game/index.ts` |
| Washington, kick | `#ff5a3c`, text `#ff9a80` | `VOICES`, `src/game/voices.ts` |
| Jefferson, snare | `#ffb52e`, text `#ffc861` | `VOICES` |
| Roosevelt, hi-hat | `#2fd8b4`, text `#6be8cd` | `VOICES` |
| Lincoln, bass | `#6f8bff`, text `#a9b9ff` | `VOICES` |
| Label plate | `rgba(24, 18, 22, 0.8)` | `src/game/overlay.ts` |
| Sky by tempo | four hours, dawn to sunset | `HOURS`, `src/game/sky.ts` |

A head's color means that head everywhere: its pads, badge, mouth light, label and fireworks. Color is never
the only cue: every row also has its own badge drawing, and every head its name and sound.

Contrast computed from the declared pairs, with the plate over pure white (its worst case), is recorded under
Validation.

## Typography

HUD canvas text uses `system-ui, -apple-system, Segoe UI, sans-serif` in one size per layout: 14px on a wide
view, 12px on a phone. Weight 600 is for names, 700 for sounds, tempo and notes. The signs are drawn into a
texture at weight 700. The kit's menus use its own Rubik face.

## Layout

`src/game/stage.ts` fits the scene to `kit.hud.layout().free`, the part of the view the kit leaves alone, by
setting the camera's distance and a view offset. Nothing is placed from copied kit sizes.

| Shape | What changes |
| --- | --- |
| wide | Rows of pads are square; names and sounds stand on two lines, or on one if there is room |
| upright | Rows stretch up to 1.8 times taller and the sun gets up to 5 units more sky |
| short | The scene moves left of the kit's action buttons |

Behind the menus the scene stands beside the panel, or above it on an upright phone.

## Elevation & Depth

Depth is real: one shadow-casting sun, an environment made in code, fog and shading carved into vertex
colors. Bloom applies at medium and high quality. Labels are flat plates with no shadow.

## Shapes

Pads, badges and signs are rounded stone and wood blocks (`RoundedBoxGeometry`). Label plates have a 7px
radius; the tempo is a full pill. The mark for the chosen thing follows its form: a box for a pad or sign, a
ring for the sun, four corners for a head.

## Components

| Piece | Source | States |
| --- | --- | --- |
| Pad | `pads.ts` | off, on, chosen, pressed, sounding |
| Step lamp | `pads.ts` | lit when any head sings on that step |
| Head | `faces.ts`, `heads.ts` | resting, chosen, singing |
| Sun | `sky.ts` | resting, held; its place sets 70 to 160 BPM |
| Sign | `pads.ts`, `overlay.ts` | resting, chosen, filling; acts after 0.7s held |
| Pointer and choice | `controls.ts` | free pointer, or hopping from thing to thing |

### Controls

| | Choose | Press | Kick, snare, hi-hat, bass |
| --- | --- | --- | --- |
| Keyboard and mouse | Mouse, or WASD and arrows | Left click or F | G or right click, Space, Shift, E |
| Touch | Drag on the right, or the stick on the left | Press button | Four buttons |
| Controller | Either stick | Right trigger | LT, A, B, X |

Holding Press while moving paints pads. Left and right on the sun slide it without holding. If the browser
will not capture the mouse, dragging carries the pointer and a click without travel presses.

## Do's and Don'ts

- Add a new pressable thing to `Board` and `Choice` in `controls.ts`, so all three kinds of input reach it.
- Schedule sound from `transport.ts`, never from a frame.
- Keep a head's color for that head only.
- Do not make Clear pads or Take a bow act on a single press.
- Reduced motion removes head sway, pad hops, beat pulses, sparkle and firework flashes. Keep it that way.

## Validation

Install with `npm install`, preview with `npm run dev`, rebuild with `npm run build`. Worker-side results, 2026-12-27.

### Scope and assumptions

The assignment asks for `dist/` and this file, and also says no file outside `src/game` may be edited. No
existing file outside `src/game` was edited; `dist/` and `DESIGN.md` are new. `README.md` already covers
install, preview and rebuild, so it is unchanged and results are recorded here.

### Commands and results

| Check | Result |
| --- | --- |
| `npx tsc --noEmit -p .` | no errors |
| `npm run build` (publisher's source check, then Vite) | clean, 18 files; built |
| Loop clock, 400 steps at 70, 102 and 160 BPM with uneven frames | in order, none late, spacing error under 1e-14s |
| Keyboard run in Chromium: sing, light, paint, whole bar, sun, pause, bow, play again | 15 of 15 passed |
| Mouse, captured in a sandboxed frame | 2 of 2 passed |
| Mouse, in a sandboxed frame that refuses capture | 2 of 2 passed |
| Touch, 390 x 700 | 5 of 5 passed |
| Controller, simulated through `getGamepads` | 4 of 4 passed |
| Console and requests in those runs | no errors, except the browser's own notice when capture is refused |
| Design probe `taste.mjs` | 14 of 16 |

After those runs only unused code was removed; the final build was type-checked, rebuilt and started again.

The probe ran on a copy of the export with drawing stopped after three frames, because its screenshots timed
out on this machine's software renderer. It was run before the last small framing and firework changes, which
do not touch the page's HTML or CSS.

### Better Interface review

| Domain | Coverage |
| --- | --- |
| Accessibility | Checked: every action on keyboard, touch and controller; color backed by shape and text; reduced motion in source. Not reviewed: screen readers. The instrument itself is a canvas and is not exposed to them |
| Layout | Checked in screenshots: 1440 wide (title), 1280 x 720, 1100 x 620, 844 x 390, 390 x 844, 390 x 700 |
| Writing | Checked: verb-first labels, one hint at a time, hints name the control in use |
| Typography | Checked: one canvas size per layout, 12px at least |
| Colors | Checked: computed label contrast below |
| UI | Checked: resting, chosen, pressed and held states |

Label contrast on the plate over white: ink 9.02, kick 4.82, snare 6.48, hi-hat 6.65, bass 5.24.

| Severity | Finding | Outcome |
| --- | --- | --- |
| High | `controls.ts`: without mouse capture, carrying the pointer lit pads | Fixed and retested |
| High | `fireworks.ts`: sparks drew under 2px wide | Fixed; seen in later screenshots |
| Medium | `controls.ts`: the pointer drifted off its pad while the camera settled | Fixed and retested |
| Medium | `mountain.ts`: pines stood in front of the signs on a phone | Fixed |
| Medium | `textures.ts`: sign words ran past the plank | Fixed |
| Low | `index.ts`: title choices wrapped at 390 wide | Fixed with shorter words |

### Remaining limitations

- `index.html` is protected and has no favicon, description, `og:title` or `og:image`. That is the probe's
  `share` failure. The other, `chrome`, is a border and shadow on the kit's own title panel.
- Frame rate on real graphics hardware was not measured. Here a software renderer drew one to three frames a
  second. A high quality frame is about 560,000 triangles, shadows included.
- Sound was checked by its level and timing, not by ear.
- No real phone or controller was used.
