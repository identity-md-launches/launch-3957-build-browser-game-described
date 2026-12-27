# Rushmore Remix: design and validation

Mount Rushmore as a drum machine, drawn in 3D by the Tokies kit. This file describes the finished game
(stage 3) as implemented in `src/game`, and what was checked. The kit's own screens (title, pause, settings, controls,
end) are styled by `src/platform/shell.css`, which is protected and is not the game's to change.

## Overview

One fixed view holds the whole instrument, top to bottom: the sun, the four heads, the pads, two park signs.
Everything the player can press is an object in the scene. Text is limited to names, the tempo and one hint
at a time. The mood is a clear day on pale granite; a whole bar turns the sky to night for the fireworks.

There is no way to lose, and nothing ends by itself. A set ends when the player holds down **Take a bow**.
The kit's end screen always prints a score, so the score is the number of whole bars played; it is not shown
during play.

"Fill a whole bar with all four" is read as: none of the 16 steps is silent, and all four heads are in the
bar. Lighting all 64 pads also counts, and gives the biggest show.

### How a set runs

1. **Open.** `OPENINGS` in `pattern.ts` holds five unfinished beats, each with its own tempo and two heads
   missing. Each new set opens on the next one. "Empty" starts bare; "Last mix" restores the saved pads and tempo.
2. **Build.** The objective always names the next thing to do (`goal` in `guide.ts`). A head sings the moment it
   is brought in. Filling four steps in a row sends light along their lamps. With six or fewer steps silent,
   their lamps pulse.
3. **Whole bar.** Night falls, the heads rock together, and shells go up behind them for as long as it holds.
   Each shell belongs to a head, bursts on a step that head sings, and has that head's shape and color:

   | Head | Shell |
   | --- | --- |
   | Washington, kick | Full round ball |
   | Jefferson, snare | Tilted ring |
   | Roosevelt, hi-hat | Quick white crackle |
   | Lincoln, bass | Slow willow |

   Each head gets one shell a bar, then up to two after three whole bars on end and up to three after six.
   With all 64 pads lit it is four.
4. **Break or bow.** Silence a step and the notice says what fell silent. **Take a bow** ends the set.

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

HUD canvas text uses `system-ui, -apple-system, Segoe UI, sans-serif` in one size per view: 12px on a phone, and
from 14px to 19px with the height of a wide view (`size` in `overlay.ts`). Weight 600 is for names, 700 for
sounds, tempo and notes. The signs are drawn into a texture at weight 700. The kit's menus use its own Rubik face.

## Layout

`src/game/stage.ts` fits the scene to `kit.hud.layout().free`, the part of the view the kit leaves alone, by
setting the camera's distance and a view offset. Nothing is placed from copied kit sizes.

| Shape | What changes |
| --- | --- |
| wide | Rows of pads are square; names and sounds stand on two lines, or on one if there is room |
| upright | Rows stretch up to 1.8 times taller and the sun gets up to 5 units more sky |
| short | The scene stands beside the kit's action buttons when that makes it larger than standing above them |

The framing keeps the least room there has been since the view last changed, so a longer objective or notice does
not move the pads under the player's hand. Names always stay above the step lamps.

Behind the menus the scene stands beside the panel, or above it on an upright phone.

## Elevation & Depth

Depth is real: one shadow-casting sun, an environment made in code, fog and shading carved into vertex
colors. Bloom applies at medium and high quality. Labels are flat plates with no shadow.

### Quality and frame budget

| Setting | Heads (carve cell) | Rock face (columns x rows) | Rubble, trees | Shadows | Post |
| --- | --- | --- | --- | --- | --- |
| low | 0.18 | 190 x 46 | 170, half the trees | off | none |
| medium | 0.155 | 270 x 66 | 330, all | 1024 map | bloom, no MSAA |
| high | 0.135 | 340 x 84 | 330, all | 2048 map | bloom, 4x MSAA |

At high, the kit reports about 565,000 triangles a frame (the shadow pass included) in 69 to 71 draw calls.
Trees, rubble, pads and lamps are instanced; the mouths open by morph target, on the GPU. Render targets are
sized from `renderer.getDrawingBufferSize()`; the kit sets the pixel ratio.

## Sound

Everything is made in `sound.ts` from oscillators, filtered noise and a convolver built in code, through one
compressor into `kit.audio.out`.

| Layer | What | Follows |
| --- | --- | --- |
| Bed | Wind over the rock, always; a low open chord on the bass note | The chord opens with how full the bar is, and brightens at night |
| Loop | Kick, snare, hi-hat and bass, each with a sung vowel, scheduled ahead on the audio clock | The pads and the sun |
| Hand | The same voices, played at once when a head is pressed | Press, or the four sound keys and buttons |
| Effects | Pad on and off, sun grab and notches every 5 BPM, sign wipe, a chord for each filled beat, a rising arpeggio for a whole bar, a falling one for the bow, a thump and crackle per firework in its head's voice | The events named |

Behind the title the loop is silent; after a bow it plays on under the end screen and fades over five seconds.

## Shapes

Pads, badges and signs are rounded stone and wood blocks (`RoundedBoxGeometry`). Label plates have a 7px
radius; the tempo is a full pill. The mark for the chosen thing follows its form: a box for a pad or sign, a
ring for the sun, four corners for a head.

## Components

| Piece | Source | States |
| --- | --- | --- |
| Pad | `pads.ts` | off, on, chosen, pressed, sounding, cheering |
| Step lamp | `pads.ts` | lit when any head sings on that step; pulsing when it is one of the last six silent |
| Head | `faces.ts`, `heads.ts` | resting, chosen, warmed by a mote, singing, rocking, bowing |
| Sun | `sky.ts` | resting, held; its place sets 70 to 160 BPM, with a click every 5. Dots mark its path |
| Sign | `pads.ts`, `overlay.ts` | resting, chosen, filling; acts after 0.7s held |
| Mote and grit | `answers.ts` | a lit pad sends a mote to its head; a pressed head sheds grit |
| Shell | `fireworks.ts` | one kind for each head |
| Objective and hints | `guide.ts` | next goal; opening hints; up to three reminders, 24 quiet seconds apart |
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
- Reduced motion removes head sway and bows, pad hops, beat pulses, motes, grit, pine hops, sparkle and the light
  of the fireworks on the rock. Keep it that way.
- Never let the whole scene flash with each shell. `flash` in `fireworks.ts` is a slow glow on purpose.
- Put words for the player in `guide.ts`, naming only the control in use.

## Validation

Install with `npm install`, preview with `npm run dev`, rebuild with `npm run build`. Worker-side results, 2026-12-27.

### Scope and assumptions

The assignment asks for `dist/` and this file, and also says no file outside `src/game` may be edited. Of the
files outside `src/game`, only `dist/` (rebuilt) and `DESIGN.md` were changed. `README.md` already covers install,
preview and rebuild, so it is unchanged and results are recorded here.

### Commands and results

| Check | Result |
| --- | --- |
| `npx tsc --noEmit -p .` | no errors |
| `npm run build` (publisher's source check, then Vite) | clean, 20 files; built |
| Keyboard: sing, paint, whole bar, break it, mend it, sun both ways | 10 of 10 |
| Keyboard: pause, bow, play again, last mix, clear, restart, empty | 10 of 10 |
| Mouse, captured: click and held sweep | 2 of 2 |
| Mouse, captured: pause and resume | 3 of 3 |
| Touch, 390 x 844 and 844 x 390, including turning the phone | 6 of 6 each |
| Controller, simulated through `getGamepads` | 5 of 5 |
| Whole bars run on, with 22 pads and with all 64 | 2 of 2 and 3 of 3 |
| Bow ends the set | 1 of 1 |
| Console and requests in those runs | no errors; one three.js notice about the kit's shadow type; no failed requests |
| Reduced motion on, and the reminder after 24 quiet seconds | 2 of 2 |
| Design probe `taste.mjs` | 14 of 16 |

All rows but the last two ran on the final build. Those two ran before the last changes, which touched label
size, the wording of the "Hold" note and the light of the fireworks, and nothing in the page's HTML or CSS.

The logic tests ran in headless Chromium with WebGL draw calls skipped between screenshots, because a software
renderer is too slow to play on. The probe ran on a copy of the export that stops drawing after 400 calls.

### Better Interface review

| Domain | Coverage |
| --- | --- |
| Accessibility | Checked: every action on keyboard, touch and controller; color backed by shape and text; reduced motion; flashing. Not reviewed: screen readers. The instrument is a canvas and is not exposed to them |
| Layout | Checked in screenshots: 1920 x 1080, 1280 x 720, 960 x 600, 960 x 540, 844 x 390, 390 x 844, 320 x 640 |
| Writing | Checked: whole sentences, one hint at a time, hints name the control in use |
| Typography | Checked: one canvas size per view, 12px at least |
| Colors | Checked: computed label contrast below; label colors and plate are unchanged from stage 1 |
| UI | Checked: resting, chosen, pressed, held and cheering states |

Label contrast on the plate over white, computed in stage 1: ink 9.02, kick 4.82, snare 6.48, hi-hat 6.65, bass 5.24.

| Severity | Finding | Outcome |
| --- | --- | --- |
| High | `fireworks.ts`, `flash`: the light of each burst lit the whole scene at once, up to about ten times a second in a full show | Fixed: a slow glow, its color blended across bursts |
| Medium | `overlay.ts`: on a phone on its side, names covered the kick row and the step lamps | Fixed: names stay above the lamps |
| Medium | `stage.ts`: the scene was small on a phone on its side | Fixed: it can stand beside the action buttons |
| Medium | `stage.ts`: at about 960 wide the end panel covered Washington | Fixed |
| Medium | `guide.ts`: the first touch hint did not say how to point at a pad | Fixed |
| Low | `fireworks.ts`: a fresh burst was one white glare | Fixed: sparks brighten as they spread |
| Low | `overlay.ts`: labels were small on a 1920 view | Fixed: they grow to 19px |

### Remaining limitations

- `index.html` is protected and has no favicon, description, `og:title` or `og:image`, so that acceptance point is
  not met. It is the probe's `share` failure. The other, `chrome`, is a border and shadow on the kit's title panel.
- The kit gives a game no tap position, so on touch the player points by dragging and then taps Press. Pads
  cannot be tapped directly.
- Frame rate on real graphics hardware was not measured.
- Sound was checked by its level, not by ear.
- The heads' bow was not caught in a screenshot.
- No real phone or controller was used.
