# Rushmore Remix: design and validation

Mount Rushmore as a drum machine, drawn in 3D by the Tokies kit. This file describes the finished game
(stage 3) as implemented in `src/game`, and what was checked. The kit's own screens (title, pause, settings, controls,
end) are styled by `src/platform/shell.css`, which is protected and is not the game's to change.

## Overview

One fixed view holds the whole instrument, top to bottom: the sun, the four heads, the pads, a park sign.
Everything the player can press is an object in the scene. Text is limited to names, the tempo and one hint
at a time. The mood is a clear day on pale granite; a whole bar turns the sky to night for the fireworks.

There is no score, no way to lose and no end. The loop plays until the player pauses it or picks Quit to title in
the pause menu. The game never calls `kit.end`, so the kit's end screen, which always prints a score, is never
reached; `snapshot()` reports a score of 0.

"Fill a whole bar with all four" is read as: none of the 16 steps is silent, and all four heads are in the
bar. Lighting all 64 pads also counts, and gives the biggest show.

### How a set runs

1. **Open.** `OPENINGS` in `pattern.ts` holds five unfinished beats, each with its own tempo and two heads
   missing. Each new set opens on the next one. "Empty" starts bare; "Last mix" restores the saved pads
   and tempo, a mix with every pad off included.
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
4. **Break and mend.** Silence a step and the notice says what fell silent; fill it again and the show returns.
   Hold down **Clear pads** to start over.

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

The tempo label stands to the right of the sun, or to its left when there is no room there. On a view too narrow
for either (320 wide) it is centered 8px above the ring round the sun and held inside the free part.

The free pointer is held inside `Stage.reach`, the part of the view the instrument stands in, less the 9px its dot
and rim take. It cannot cross the kit's counters or buttons, or be cut by the edge.

Behind the title the scene stands beside the panel, or above it on an upright phone.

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
sized from `renderer.getDrawingBufferSize()`; the kit sets the pixel ratio. The composer's targets and passes are
sized one by one, because `EffectComposer.setSize` would multiply by that ratio a second time.

## Sound

Everything is made in `sound.ts` from oscillators, filtered noise and a convolver built in code, through one
compressor into `kit.audio.out`.

| Layer | What | Follows |
| --- | --- | --- |
| Bed | Wind over the rock, always; a low open chord on the bass note | The chord opens with how full the bar is, and brightens at night |
| Loop | Kick, snare, hi-hat and bass, each with a sung vowel, scheduled ahead on the audio clock | The pads and the sun |
| Hand | The same voices, played at once when a head is pressed | Press, or the four sound keys and buttons |
| Effects | Pad on and off, sun grab and notches every 5 BPM, sign wipe, a chord for each filled beat, a rising arpeggio for a whole bar, a thump and crackle per firework in its head's voice | The events named |

Who sings on a step is settled once, when its sound is queued 0.13s ahead (`transport.ts`), and the mouths, badges
and pads follow that same list. A pad changed inside that time takes effect the next time round.

Behind the title the loop is silent and the heads only mouth it.

## Shapes

Pads, badges and the sign are rounded stone and wood blocks (`RoundedBoxGeometry`). Label plates have a 7px
radius; the tempo is a full pill. The mark for the chosen thing follows its form: a box for a pad or sign, a
ring for the sun, four corners for a head.

## Components

| Piece | Source | States |
| --- | --- | --- |
| Pad | `pads.ts` | off, on, chosen, pressed, sounding, cheering |
| Step lamp | `pads.ts` | lit when any head sings on that step; pulsing when it is one of the last six silent |
| Head | `faces.ts`, `heads.ts` | resting, chosen, warmed by a mote, singing, rocking |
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
will not capture the mouse, dragging carries the pointer and a click without travel presses; after the first such
press the hint says so.

## Do's and Don'ts

- Add a new pressable thing to `Board` and `Choice` in `controls.ts`, so all three kinds of input reach it.
- Schedule sound from `transport.ts`, never from a frame.
- Keep a head's color for that head only.
- Do not make Clear pads act on a single press.
- Reduced motion removes head sway, pad hops, beat pulses, motes, grit, pine hops, sparkle and the light of the
  fireworks on the rock, and holds the clouds, stars and sun rays still. Mouths, lamps and pads still light on the
  beat. Keep it that way.
- Do not add a score or an ending.
- Never let the whole scene flash with each shell. `flash` in `fireworks.ts` is a slow glow on purpose.
- Put words for the player in `guide.ts`, naming only the control in use.

## Validation

Install with `npm install`, preview with `npm run dev`, rebuild with `npm run build`. Worker-side results, 2026-12-28.

### Scope and assumptions

The assignment asks for `dist/` and this file, and also says no file outside `src/game` may be edited. Of the
files outside `src/game`, only `dist/` (rebuilt) and `DESIGN.md` were changed. `README.md` already covers install,
preview and rebuild, so it is unchanged and results are recorded here.

### Commands and results

This round answered eight review findings. Each was run against the earlier build and against this one.

| Finding | Earlier build | This build |
| --- | --- | --- |
| Bloom target at 390 x 844, ratio 2, High | 1560 x 3376 for a 780 x 1688 buffer | 780 x 1688 |
| Holding the second sign ended the set with a score | Run complete, Score 0 | Sign removed; play goes on, no end screen |
| Tempo label at 320 x 700, 71 to 160 BPM | From x = -36 | From x = 8.5 to 315.5 |
| Last mix after Clear pads | 8 pads at 124 BPM | 0 pads at the saved 102 BPM |
| Pad changed after its step was queued | Sound without mouth, and mouth without sound | They agree both ways |
| Sky clock over 2s with Reduce motion | 1.20 to 3.22 | 0.65 to 0.65; the loop plays on |
| Pointer steered to every edge, 844 x 390, 390 x 844, 320 x 640 | Cut by the edge in 15 of 15 | Whole, and clear of the kit's pieces, in 15 of 15 |
| First click where capture is refused | Hint did not fit | Hint says to drag to a pad, let go, then click; doing that sings the head pointed at |

| Check | Result |
| --- | --- |
| `npx tsc --noEmit -p .` | no errors |
| `npm run build` (publisher's source check, then Vite) | clean, 20 files; built |
| Keyboard: fill a whole bar from Empty, let it run, quit, Last mix | 10 whole bars on end, still playing, score 0, no end screen; the mix came back |
| Mouse, captured and refused: click a head | sang once each |
| Touch: sun and sign reached at 1280 x 720, 844 x 390, 390 x 844, 320 x 640 | 4 of 4 |
| Controller, simulated through `getGamepads`: pad, four sounds, sun, Clear pads | 4 of 4 |
| Screenshots at 1280 x 720, 844 x 390, 390 x 844, 320 x 700 | title, play, sign and tempo label looked at; nothing cut off or overlapping |
| Console and requests in those runs | no errors; one three.js notice about the kit's shadow type; no requests off the page |
| Design probe `taste.mjs` on the export | 14 of 16; see Remaining limitations |

These ran in headless Chromium with a software renderer. Outside the screenshots, WebGL draw calls were skipped,
because drawing in software is too slow to play on.

### Better Interface review

| Domain | Coverage |
| --- | --- |
| Accessibility | Checked: every action on keyboard, touch and controller; color backed by shape and text; reduced motion; flashing. Not reviewed: screen readers. The instrument is a canvas and is not exposed to them |
| Layout | Checked in screenshots this round: 1280 x 720, 844 x 390, 390 x 844, 320 x 700. An earlier round also covered 1920 x 1080 and 960 wide |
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
| High | `overlay.ts`: the tempo label ran off the left edge at 320 wide | Fixed: it moves above the sun |
| Medium | `sky.ts`: clouds, stars and sun rays moved with Reduce motion on | Fixed: held still |
| Medium | `controls.ts`: the pointer could leave the free part of the view | Fixed: held inside `Stage.reach` |
| Medium | `guide.ts`: the pad hint was wrong where the mouse is not captured | Fixed: a hint for that case |
| Low | `fireworks.ts`: a fresh burst was one white glare | Fixed: sparks brighten as they spread |
| Low | `overlay.ts`: labels were small on a 1920 view | Fixed: they grow to 19px |

### Remaining limitations

- `index.html` is protected and has no favicon, description, `og:title` or `og:image`, so that acceptance point is
  not met. It is the probe's `share` failure. The other, `chrome`, is a border and shadow on the kit's title panel.
- The kit gives a game no tap position, so on touch the player points by dragging and then taps Press. Pads
  cannot be tapped directly.
- Frame rate on real graphics hardware was not measured.
- Sound was checked by its level, not by ear.
- Where the browser refuses the mouse, the kit gives no cursor position, so the first click acts on the marked pad,
  not on what the cursor is over. The hint then explains it.
- No real phone or controller was used.
