# MISCHIEF: project handoff

This document is for a reviewer who can't open the Claude Code session where the game was built. It covers what the
game is, how it's built, what works, what's broken or unverified, and where the look could go next. Screenshots are in
[`docs/handoff/`](docs/handoff/).

- **Repository:** https://github.com/terynjohnbosek-blip/Mischief- (public)
- **Branch with the current game:** `claude/amazing-hamilton-air4q4`. It is not merged into `main` yet; `main` holds only the initial commit.
- **State:** a playable prototype. It runs from a single `index.html` with no server.

![Daytime in the Wobbleverse](docs/handoff/02-day.jpg)

## 1. Purpose

MISCHIEF is a cute, slightly creepy **3D productivity life-sim sandbox** for the browser. It mixes three things:

1. **A voxel sandbox** in the spirit of Terraria and Minecraft: dig, collect materials, place blocks and build.
2. **A life-sim** in the spirit of The Sims: your character has five needs, and furniture refills them.
3. **A productivity app:** real-life tasks, daily habits and a focus timer are the main source of coins and XP. Doing real things funds the game.

The tone is whimsical and odd, with a cute-creepy art direction: pastel colors, eyeballs everywhere, stitches, button
eyes, tiny gravestones and ghost candles.

## 2. Development history

| Step | What happened |
| --- | --- |
| 1 | First request: an indie productivity RPG "similar to Sims and Terraria", colorful, odd, kooky and whimsical. A 2D canvas version was built and committed (`bba5805`). |
| 2 | Feedback: "Don't make 2D." The game was rebuilt in 3D with three.js. |
| 3 | Feedback: "Little cute creepy 3D." The art direction moved to kawaii-spooky. |
| 4 | The 3D version was tested in a headless browser, tuned and committed (`dabe45c`). |
| 5 | This handoff document was added. No game code changed. |

## 3. How to run and build

- **Play:** open `index.html` in a browser. The game is pre-bundled into `game.js` (about 584 KB minified, mostly three.js), so it works from `file://`.
- **Build from source:** `npm install`, then `npm run build` (or `npm run watch`). esbuild bundles `src/main.js` into an IIFE `game.js`. An IIFE is used because browsers block ES module imports from `file://`.
- **Dependencies:** `three` 0.170.0 and `esbuild` 0.24 (dev only). There is no framework and no backend.
- **Saving:** browser `localStorage`, key `mischief-save-v2-3d`. A save is about 90 KB, with the world run-length encoded and stored as base64.

## 4. File structure

```
index.html            HUD, menu bar, hotbar, panels (Quest Scroll, Brain Kettle, Workshop, Oddities, Help),
                      touch buttons, title card. Loads style.css and game.js.
style.css             Cartoon UI: thick dark-purple ink borders, offset shadows, pastel panels, Fredoka font,
                      speech bubble / nametag / floating-text styles, small-screen and touch layouts.
src/main.js           The whole game, about 2,050 lines (see section 5).
game.js               Build output of src/main.js. Committed so the game runs without a build step.
package.json          Build scripts and dependencies.
README.md             Player-facing description and controls.
PROJECT_HANDOFF.md    This document.
docs/handoff/*.jpg    Screenshots for this document.
```

## 5. Technical architecture

Everything is in `src/main.js`, in clearly commented sections, in this order:

| Section | What it does |
| --- | --- |
| Utils | Seeded random generator (mulberry32), hash-based 2D and 3D value noise, helpers. |
| Constants and data tables | Blocks, needs, furniture, items, crafting recipes and 24 oddities, all plain JS objects. Content is added mostly by adding rows. |
| Renderer and scene | WebGLRenderer (sRGB output), fog, hemisphere and directional light, a player lantern point light, and a pool of 4 point lights for the nearest Glow Jars. |
| Materials | `MeshToonMaterial` with a 3-step gradient map (cel shading). Ink outlines use the inverted-hull method: a back-face black copy, scaled for boxes, spheres and cylinders, and pushed along normals in a shader for tori and tubes. |
| World | A 96 × 48 × 96 voxel grid in a `Uint8Array`. Generation uses fbm terrain, a flattened spawn area, noise-tunnel caves and caverns, ores (fossil sock, glitter), about 30 mushroom and lollipop trees, decoration sprouts and 7 floating cheese islands. |
| Meshing | 6 × 6 chunks of 16 × 16 columns. Hidden faces are culled. Each vertex gets ambient occlusion, plus a soft "sky occlusion" term from the opaque blocks above, which falls off with distance so overhangs cast soft shadows and caves go dark. Each chunk has two meshes: an opaque Lambert mesh with vertex colors, and an unlit glow mesh for lamps and sparkles. Block details (cap spots, sock-ore stripes, glitter sparkles, plank seams, jack-o'-lantern faces, grass slime drips) are thin inset quads. Decoration voxels are built as small boxes. |
| Raycasting | A voxel DDA ray (Amanatides–Woo) picks blocks and handles camera collision. `THREE.Raycaster` picks furniture. |
| Sky and scenery | A gradient shader dome with keyframed colors, stars, a canvas-drawn sun sprite that winks, a moon with an eye that tracks, clouds (some with eyes), a lavender "jelly sea" plane, and a ring of giant background mushrooms and hills. |
| Characters | The gremlin and six critters are built from three.js primitives in code. There are no model files. They have simple procedural animation: walking, bobbing, blinking, wings and wobbles. |
| Physics | Axis-separated AABB collision against the voxel grid and furniture cells, gravity, jumping, and auto step-up onto 1-block ledges with visual smoothing. |
| Camera | A third-person orbit camera (yaw, pitch, distance) that collides with terrain. Movement is relative to the camera. |
| Particles and labels | Particles are one `InstancedMesh` of cubes (up to 500). Speech bubbles, nametags and floating numbers are HTML elements projected from 3D. |
| Input | Keyboard, mouse (left click or hold to use, right-drag to orbit, wheel to zoom) and touch (tap to use, drag to look, long-press to dig, on-screen d-pad). |
| Economy and UI | Tasks, habits with streaks, focus timer, crafting and shop, oddities, needs, mood multiplier, levels. |
| Audio | Synthesized WebAudio sound effects (oscillators). There are no audio files. |
| Save and load | JSON in `localStorage`: the run-length-encoded world, furniture, player, progress and settings. |
| Boot loop | A `requestAnimationFrame` loop with delta time capped at 50 ms. It rebuilds up to 3 dirty chunks per frame. |

A debug hook, `window.__mischief`, exposes the player, inventory, camera and time controls for automated tests.

## 6. Implemented features

### World and visuals
- A procedural voxel island: Fizzgrass, pink Pudding Dirt, blue Jellystone, purple Grumblerock, a bedrock floor, caves, Fossil Sock ore and Glitter Veins.
- Giant mushroom trees (red spotted caps and purple "Ghoul Caps"), some with **watcher eyeballs** that follow the player and blink.
- Candy lollipop trees and floating Cloud Cheese islands, each topped with a Glow Jar.
- Ground decorations: eyeball flowers, tiny gravestones, glowing mushrooms, ghost candles and tentacle sprouts.
- An 8-minute day–night cycle with pastel sky keyframes (lavender morning, mint noon, pink dusk, deep purple night).
- The gremlin's lantern lights up nights and caves. Glow Jars light their surroundings.

### Characters
- **The gremlin (player):** a purple round body, one big eye plus one button eye, a fang, a stitched belly patch, pointed ears and a top hat that also has an eye. It carries the Wiggle Pick. It shows thought bubbles for low needs and says random lines.
- **Critters:** each has dialogue lines and wanders around.

  | Critter | Look | Favor it can ask for |
  | --- | --- | --- |
  | Teapot Tim | Cracked, one huge eye | 3 buns |
  | Sir Wobbles | Translucent jelly cube with a floating eyeball inside, and a crown | 4 bricks |
  | Mustache Moth | Six eyes, flies | 2 lamps |
  | The Sock Goblin | Button eyes, stitched mouth | 5 socks |
  | Gloria (Upside-Down) | An upside-down snail | 6 cheese |
  | Small Grumpy Ghost | A sheet ghost, floats | 2 glitter |

  Finishing a favor pays coins and an oddity. Up to 3 favors can be open at once.

### Building and furniture
- Hold to dig, with a different hardness per block. Click to place a block. Holding keeps placing every 0.22 seconds.
- Eight furniture pieces, each animated:
  - Quest Board (with a pet bat)
  - Focus Desk (the teapot shakes while focusing)
  - Cozy Noodle Coffin (the bed)
  - Toaster Fridge (with teeth and popping toast)
  - Giggle Box (TV with a color-cycling screen and a laughing face)
  - Bubble Tub (with a creepy duck that watches)
  - Weird-o-tron (with a spinning knot)
  - Disco Toadstool
- Furniture shows a placement ghost (green when it fits, red when it doesn't) and rotates with R. Shift+hold picks it up.
- Use a furniture piece with E. The gremlin sits, lies or soaks, and the matching need refills.

### Productivity loop
- **Quest Scroll (T):**
  - Tasks come in three sizes: Tiny pays 8 coins and 10 XP, Normal 20 and 25, Huge 50 and 60.
  - Daily rituals are habits with streaks. A ritual pays 15 coins and 15 XP, plus 2 for each streak day after the first, up to +20.
  - The scroll also lists open critter requests.
- **Brain Kettle (F):** a focus timer of 5, 15, 25 or 50 minutes. It runs on wall-clock time, so it keeps going with the panel closed. A finished session pays coins and XP for the minutes and grants a random oddity. It can send a browser notification.
- **Mood multiplier:** the average of the five needs scales coin rewards from 0.5× to 1.5×.
- **Needs:** Snack, Snooze, Giggles, Bubbles and Weirdness. Each drains from full to empty in 6 to 10 minutes of play. Snooze drains 1.4× faster at night. Using furniture refills its need at 22 points a second.
- **Workshop (B):** craft blocks (planks, candy bricks, Glow Jars), and buy snacks and furniture. Some items unlock at levels 2 and 3.
- **Oddities (O):** 24 collectibles, such as "A Jar of Tuesday" and "Clock That Runs on Gossip". They come from focus sessions, critter favors, Huge tasks and rare digging finds.
- **Levels:** reaching the next level needs 40 + 35 × level XP.

### UI
- A cartoon UI: thick ink borders, offset shadows, pastel panels and the Fredoka font.
- A HUD with the needs bars, coins, level, XP, mood, day counter and a mini focus timer.
- A hotbar with isometric block icons drawn on a canvas.
- Toast messages, an interact prompt, and a mute toggle.
- A compact layout for phones and tablets.

## 7. Screenshots

| | |
| --- | --- |
| ![Title card](docs/handoff/01-title.jpg) Title card | ![Day](docs/handoff/02-day.jpg) Day, starter furniture |
| ![Dusk](docs/handoff/03-dusk.jpg) Dusk | ![Night](docs/handoff/04-night.jpg) Night with the lantern on |
| ![Quest Scroll](docs/handoff/05-quest-scroll.jpg) Quest Scroll (tasks, rituals, requests) | ![Workshop](docs/handoff/06-workshop.jpg) Workshop (craft and buy) |
| ![Furniture](docs/handoff/07-furniture.jpg) All furniture placed | ![Cave](docs/handoff/08-cave.jpg) Cave with glitter vein and lantern |

<img src="docs/handoff/09-mobile.jpg" alt="Phone layout" width="300"> Phone layout (iPhone 13 emulation)

## 8. How it was tested

- Automated Playwright runs in headless Chromium:
  - no page errors on boot or play
  - walking, jumping, digging and placing blocks
  - placing all furniture types and using the bed
  - eating food
  - opening every panel
  - completing a task
  - day, dusk, night and cave lighting
  - phone layout in iPhone 13 emulation with touch
  - save and reload round-trip (world, furniture, inventory and coins persist)
- A typical frame draws about 250 draw calls and 150,000 triangles.

**Not verified:**
- Frame rate on a real GPU. Headless software rendering ran at 8–9 fps, which says nothing about real hardware.
- iOS Safari and Android Chrome on real devices.
- Holding the touch d-pad to walk. The automated test only tapped it.
- How the audio sounds. It plays only after a user gesture.

## 9. Known bugs and rough edges

- **The world edge is an open cut.** At the map edges you can see the side of the terrain and into caves, like a diorama. Out-of-bounds counts as an invisible wall for movement.
- **Hold-to-place is fast.** Holding the mouse with a block selected places a block every 0.22 seconds, which can make accidental pillars.
- **Critter AI is very simple.** It's random wandering, a hop when blocked, and flyers that hover. They can wander into caves or get stuck in corners.
- **Furniture use positions are approximate.** Sitting and lying poses are placed roughly. Getting up tries the front, back and sides, and if all are blocked it puts the gremlin on top.
- **Lighting is approximate.** Only the 4 nearest Glow Jars cast real light. There are no real-time shadows, only blob shadows under characters.
- **The Wiggle Pick model reads as a hook more than a pickaxe.**
- **The hotbar shows at most 12 item types.** Anything else is only visible in the Oddities panel.
- **Old 2D saves are not migrated.** The 3D version uses a new save key.
- **No settings screen.** There is only a mute button: no volume, no reduced motion, no key rebinding.
- **No music.** There are only synthesized sound effects.
- **Data stays in one browser.** Clearing site data erases tasks and progress. There is no export or import yet.
- **The focus timer only grants rewards while the game is open.** If the tab is closed when it ends, the reward arrives the next time the game is opened and running.

## 10. Unfinished features and planned improvements

**Visual identity (the biggest open question).** The current world is a blocky voxel grid. It's cute and readable, but
it can read as "Minecraft-style blocks". The visual references collected so far, a Pinterest board of
"Monsters clipart", point toward:

- Irregular **low-poly, faceted geometry**: chunky polyhedron tree canopies sitting on floating grass-and-dirt tiles, and crystal formations (icy blue diamonds, pink and orange crystal trees) on a dark teal backdrop.
- **Creepy-cute creatures** with handmade details:
  - a burlap creature with a big yellow button eye and stitches
  - a one-eyed purple feathered creature on a pedestal
  - a stitched green zombie-ish creature with X eyes and its tongue out
  - a pale bunny with a skull face and long pastel ears
  - a brown rock golem with glowing eyes
  - a lava cube with glowing holes
  - a blue cube creature with tusks
  - a cake-shaped creature
  - small cute aliens and slimes

**Possible ways to get there without losing the voxel gameplay:**

1. Keep the voxel grid for the rules (digging, building, collision) and render it differently: jitter each block corner by a fixed seeded offset so edges go irregular, and use flat shading so faces read as facets.
2. Replace block-built trees with **low-poly prop meshes**: icosahedron or dodecahedron canopies, and crystals as emissive octahedra, on floating tile islands.
3. Model new creatures from faceted low-poly primitives in the same style, following the references above.
4. Try bolder, more electric palettes per biome.

**Other planned improvements:**
- More biomes, each with its own palette, blocks and creatures.
- Smarter critters with schedules, homes and reactions to the time of day.
- Music, a settings screen (volume, reduced motion) and accessibility work.
- Save export and import, and optional cloud sync.
- Install as a phone app (PWA) and offline support.
- Performance work: merge static meshes, reduce draw calls, add level of detail for distant scenery.
- Merge the branch into `main` and host the game, for example on GitHub Pages, so it can be played from a link.
