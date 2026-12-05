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

1. **A block-based sandbox** in the spirit of Terraria: dig, collect materials, place blocks and build. The block grid sits under a faceted low-poly look, so it doesn't look like Minecraft.
2. **A life-sim** in the spirit of The Sims: your character has five needs, and furniture refills them.
3. **A productivity app:** real-life tasks, daily habits and a focus timer are the main source of coins and XP. Doing real things funds the game.

The tone is whimsical and odd, with a cute-creepy, low-poly art direction: faceted hills and mushrooms, glowing
crystals, electric pastel colors, eyeballs everywhere, stitches, button eyes, tiny gravestones and ghost candles.

## 2. Development history

| Step | What happened |
| --- | --- |
| 1 | First request: an indie productivity RPG "similar to Sims and Terraria", colorful, odd, kooky and whimsical. A 2D canvas version was built and committed (`bba5805`). |
| 2 | Feedback: "Don't make 2D." The game was rebuilt in 3D with three.js. |
| 3 | Feedback: "Little cute creepy 3D." The art direction moved to kawaii-spooky. |
| 4 | The 3D version was tested in a headless browser, tuned and committed (`dabe45c`). |
| 5 | This handoff document was added. No game code changed. |
| 6 | Feedback: "Have it low poly blocky look, like a cutesy creepy, unique art style" and "Move away from Minecraft look." The world got a faceted low-poly look (sections 5 and 10), three ecosystems, crystals, sky islands and a new critter. This pass also fixed an old bug that hid every iris and pupil, so all eyes had been rendering as blank white balls. |
| 7 | Feedback: "Keep updating and perfecting." A polish pass replaced the last cube-shaped details with faceted ones (decorations, furniture, sparks, sun, pick), made feet and shadows follow the sloped ground, added two critters (Burlap Bartholomew and Bunbones), stopped critters spawning on mushroom caps and made caves a little less black. |
| 8 | Feedback: "Keep improving unique art style game, have advanced mechanics like skill trees, get creative." Added the Mutation Tree: a skill tree of 15 mutations in three branches, paid for with points from levels and oddities. Every mutation changes the gremlin's body (crystal spine, moth wings, a third eye, springs, a monocle and more), and several add new moves: double hop, gliding, scurrying, a shockwave hiccup and seeing ore through the ground. Also added Featherwick the Oracle, a one-eyed feather owl on a plinth who gives one omen (a small daily boon) per real day. |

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
| Materials | Characters and furniture use `MeshToonMaterial` with a 3-step gradient map (cel shading). Their round shapes use few segments and one normal per facet, so they share the faceted look. Every box piece is built slightly wonky: corners nudged, top tapered and leaned, the same way on every load. Terrain and scenery use flat-shaded Lambert materials with vertex colors. Ink outlines use the inverted-hull method: a back-face black copy, scaled for boxes, spheres, cylinders and polyhedra, and pushed along normals in a shader for tori and tubes. |
| World | A 96 × 48 × 96 voxel grid in a `Uint8Array`. Generation uses fbm terrain, a flattened spawn area, noise-tunnel caves and caverns, ores (fossil sock, glitter), about 30 mushroom and lollipop trees, decoration sprouts, crystals and glow caps on cave floors, and 7 floating cheese islands. A slow noise splits the map into three ecosystems. |
| Meshing | 6 × 6 chunks of 16 × 16 columns, each with an opaque mesh and an unlit glow mesh. **Natural blocks** (grass, dirt, stone, mushrooms, cheese, candy) are drawn as one continuous low-poly skin using a naive *surface net*: one vertex per grid cell, at the average of that cell's edge crossings plus a fixed random wobble, and one quad for each solid-to-empty boundary. Steps become faceted slopes and caps become lumpy domes. Color is set per facet (cap spots, cheese holes, sock-ore stripes, glowing glitter facets). How many neighboring cells are solid gives soft ambient occlusion, and a "sky occlusion" term from the blocks above darkens overhangs and caves. **Built blocks** (planks, candy bricks, Glow Jars) are drawn as boxes whose corners each get a fixed wobble, with inset details (plank seams, jar faces) mapped onto the wobbly faces. **Decorations** sit on the skin and are chosen per ecosystem. They are built from small faceted solids (stacked rings, lumpy balls, extruded slabs): eyeball flowers with bright unlit eyeballs, leaning arched gravestones, glow caps, melty ghost candles, curling tentacles and crystal clusters. |
| Raycasting | A voxel DDA ray (Amanatides–Woo) picks blocks and handles camera collision. `THREE.Raycaster` picks furniture. |
| Sky and scenery | A gradient shader dome with keyframed colors, stars, a faceted 3D sun with crystal rays, a fang and a stitched scar that winks, a moon with an eye that tracks, clouds made of faceted puffs (some with eyes), a lavender "jelly sea" plane, a ring of faceted hills and giant mushrooms merged into one mesh, and 12 bobbing sky islands with polyhedron trees and glowing crystals (one in four has an eye underneath). Each piece of scenery is merged into one or two meshes to keep draw calls low. |
| Characters | The gremlin and ten critters are built from three.js primitives in code. There are no model files. They have simple procedural animation: walking, bobbing, blinking, wings and wobbles. |
| Physics | Axis-separated AABB collision against the voxel grid and furniture cells, gravity, jumping, and auto step-up onto 1-block ledges. The drawn height of the gremlin and walking critters eases toward the height of the low-poly skin under them, and their blob shadows lie on it and tilt with the slope. |
| Camera | A third-person orbit camera (yaw, pitch, distance) that collides with terrain. Movement is relative to the camera. |
| Particles and labels | Particles are one `InstancedMesh` of cubes (up to 500). Speech bubbles, nametags and floating numbers are HTML elements projected from 3D. |
| Input | Keyboard, mouse (left click or hold to use, right-drag to orbit, wheel to zoom) and touch (tap to use, drag to look, long-press to dig, on-screen d-pad). |
| Economy and UI | Tasks, habits with streaks, focus timer, crafting and shop, oddities, needs, mood multiplier, levels. |
| Mutation Tree | Data tables `MUT_BRANCHES`, `MUTATIONS` (id, branch, column, tier, cost, max rank, requirements, description, look) and `OMENS`. Small helpers (`digMult`, `reach`, `speedMult`, `jumpMult`, `drainMult`, `furnMult`, `priceOf`, `luckChance`) fold the owned ranks and today's omen into the existing game code. The panel is an SVG built in `renderMut()`. Body parts for every mutation are built hidden in `buildPlayerModel()` and switched on by `applyMutationLooks()`. |
| Audio | Synthesized WebAudio sound effects (oscillators). There are no audio files. |
| Save and load | JSON in `localStorage`: the run-length-encoded world, furniture, player, progress and settings. |
| Boot loop | A `requestAnimationFrame` loop with delta time capped at 50 ms. It rebuilds up to 3 dirty chunks per frame. |

A debug hook, `window.__mischief`, exposes the player, inventory, camera and time controls for automated tests.

## 6. Implemented features

### World and visuals
- A procedural island of rolling, faceted low-poly hills over a block grid: Fizzgrass, pink Pudding Dirt, cyan Jellystone, purple Grumblerock, a bedrock floor, caves, Fossil Sock ore and Glitter Veins.
- Three ecosystems, each with its own grass color and decorations: **Mint Fizz Meadow** (eyeball flowers, glow caps, tentacles), **Lilac Hush** (gravestones, ghost candles) and **Crystal Glade** (crystal clusters).
- Glowing crystal clusters in Crystal Glade and on cave floors.
- Giant low-poly mushroom trees (red spotted caps and purple "Ghoul Caps"), some with **watcher eyeballs** that follow the player and blink.
- Low-poly candy lollipop trees (Lollipop Candy, which drops Candy Brick) and floating Cloud Cheese islands, each topped with a Glow Jar.
- Sky islands with polyhedron trees bob in the distance.
- Faceted ground decorations: eyeball flowers whose eyes stay bright at night, leaning gravestones, glowing mushrooms, melty ghost candles and curling tentacle sprouts.
- An 8-minute day–night cycle with electric pastel sky keyframes (lavender morning, mint noon, pink dusk, deep purple night).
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
  | Pebblesworth (Very Shy) | A faceted rock golem with glowing eyes and crystals on his back. Turns away when you get close | 8 jellystone |
  | Burlap Bartholomew | A burlap sack tied with pink twine, one big yellow button eye, one stitched X eye and a stitched smile. Waddles | 5 mushroom stems |
  | Bunbones | A pale bunny with a skull for a face, glowing pink pin-prick pupils and long pastel ears. Hops | 3 ghoul caps |
  | Featherwick the Oracle | A one-eyed purple feather owl with a beak and a pink-and-lavender ruff, perched on a crooked mossy plinth, with a small crystal orbiting it. Never moves; lives about 5 blocks from home | None. Gives one omen a day instead |

  Finishing a favor pays coins and an oddity. Up to 3 favors can be open at once.

### Mutation Tree (K)
- Each level gives 1 Mutation Point, and so does every 4th oddity found. A new game starts with 1 point. Old saves get their points backdated from their level and oddities.
- The panel is a dark SVG tree: a lumpy heart at the root, three branches of faceted gem nodes joined by stitched vines, and a few pairs of eyes blinking in the dark. Owned gems glow in the branch color. Gems you can afford pulse. Locked gems are grey. Click a gem to see what it does now, what the next rank does, and how it changes the gremlin's look.
- Tier 4 nodes cost 2 points and need both nodes below them.
- **Unmutate everything** refunds all points for 40 coins (the button asks twice).

  | Branch | Mutation | Effect | Look |
  | --- | --- | --- | --- |
  | Crystal Claw | Sharp Wiggle (3 ranks) | Dig 20% faster per rank | — |
  | | Lucky Crumbs (2 ranks) | 15% per rank for a bonus drop | — |
  | | Noodle Arms | Reach 2 blocks further | Longer arms |
  | | Crystal Spine | Fossil socks and glitter drop double; glitter hides oddities 3× as often | Glowing crystals on the back |
  | | Tremor Hiccup (2 pts) | Every 4th block broken sends a shockwave that breaks up to 6 natural blocks nearby | Three orbiting pebbles that light up as the next hiccup charges |
  | Moth Soul | Bouncy Bones (2 ranks) | Walk 8% faster and jump a little higher per rank | Pink springs on the ankles |
  | | Double Hop | Space again in mid-air | A puff of sparks |
  | | Scurry Legs | Shift while walking: 60% faster | Dust clouds |
  | | Moth Wings | Hold Space while falling to glide | Dusty lilac moth wings with eye spots; they flap while gliding |
  | | Third Eye (2 pts) | Brighter nights and caves; buried socks and glitter within 6 blocks glow through the ground as little ghost eyes | A third eye on the forehead |
  | Cozy Rot | Snug Bones (3 ranks) | Needs drain 10% slower per rank | — |
  | | Furniture Whisperer (2 ranks) | Furniture refills needs 30% faster per rank | — |
  | | Haggle Goblin (2 ranks) | Workshop coin prices 15% lower per rank (shown struck through) | A gold monocle on a chain |
  | | Critter Charm | Critters ask for favors twice as often and pay 50% more | A heart floating above the hat |
  | | Golden Grin (2 pts) | Mood bonus never drops below ×1.00; real-life tasks pay 25% more | A gold fang |

### Omens
- Talk to Featherwick the Oracle once per real day for an omen. It lasts until midnight (browser local date) and shows in the HUD.
- The five omens: dig 25% faster, real-life tasks pay 15% more, needs drain 25% slower, jump higher, or +20% bonus-drop chance.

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
- **Levels:** reaching the next level needs 40 + 35 × level XP. Each level also gives a Mutation Point.

### UI
- A cartoon UI: thick ink borders, offset shadows, pastel panels and the Fredoka font.
- A HUD with the needs bars, coins, level, XP, mood, day counter, today's omen and a mini focus timer.
- A 🧬 Mutate button with a bobbing badge that counts unspent Mutation Points.
- A hotbar with isometric block icons drawn on a canvas.
- Toast messages, an interact prompt, and a mute toggle.
- A compact layout for phones and tablets.

## 7. Screenshots

| | |
| --- | --- |
| ![Title card](docs/handoff/01-title.jpg) Title card | ![Day](docs/handoff/02-day.jpg) Day, starter furniture |
| ![Dusk](docs/handoff/03-dusk.jpg) Dusk | ![Night](docs/handoff/04-night.jpg) Night with the lantern on |
| ![Quest Scroll](docs/handoff/05-quest-scroll.jpg) Quest Scroll (tasks, rituals, requests) | ![Workshop](docs/handoff/06-workshop.jpg) Workshop (craft and buy) |
| ![Furniture](docs/handoff/07-furniture.jpg) All furniture placed | ![Cave](docs/handoff/08-cave.jpg) Cave with glitter veins and glow caps |
| ![Mutation Tree](docs/handoff/10-mutation-tree.jpg) Mutation Tree panel | ![Featherwick](docs/handoff/13-oracle.jpg) Featherwick the Oracle |
| ![Mutated gremlin, front](docs/handoff/11-mutated-front.jpg) Every mutation, front: third eye, monocle, gold fang, heart, pebbles, springs | ![Mutated gremlin, back](docs/handoff/12-mutated-back.jpg) Every mutation, back: moth wings and crystal spine |

<img src="docs/handoff/09-mobile.jpg" alt="Phone layout" width="300"> Phone layout (iPhone 13 emulation)

## 8. How it was tested

- Automated Playwright runs in headless Chromium:
  - no page errors on boot or play
  - walking, jumping and digging
  - placing a natural block (it becomes a faceted lump) and a built block (a wonky box)
  - placing all furniture types and using the bed
  - eating food
  - opening every panel
  - completing a task
  - day, dusk, night and cave lighting
  - phone layout in iPhone 13 emulation with touch
  - save and reload round-trip (world, furniture, inventory and coins persist)
  - Mutation Tree: K opens the panel, the starting point, buying through the panel, locked nodes refusing, the struck-through Workshop price, a tremor on the 4th break, a double hop in mid-air, gliding (fall speed capped at 2.4), the oracle giving the same omen twice in one day, and mutations and omen surviving a reload
- In the test views a frame draws about 80–100 draw calls and 60,000–90,000 triangles. Before the low-poly pass it was about 250 draw calls, mostly because the background scenery wasn't merged.

**Not verified:**
- Frame rate on a real GPU. Headless software rendering ran at 8–9 fps, which says nothing about real hardware.
- iOS Safari and Android Chrome on real devices.
- Holding the touch d-pad to walk. The automated test only tapped it.
- How the audio sounds. It plays only after a user gesture.

## 9. Known bugs and rough edges

- **Collision is still blocky under the slopes.** The gremlin's drawn height follows the low-poly skin, but walking and collision use the block grid. You still step up 1-block ledges, and you can't walk partway up a slope. The drawn height is capped at 0.7 blocks from the true height, so on very steep spots the feet can still sink or float a little.
- **Single placed dirt or stone blocks become small faceted lumps,** not cubes. That's intended, but anyone who wants straight walls has to build with planks or candy bricks.
- **Old saves keep cube-shaped lollipop trees.** Worlds made before the low-poly pass built them from Candy Brick, which draws as boxes. Old worlds also have no cave crystals, but they do get the new ground look.
- **The map edge is a faceted cliff.** Out-of-bounds counts as an invisible wall for movement.
- **Hold-to-place is fast.** Holding the mouse with a block selected places a block every 0.22 seconds, which can make accidental pillars.
- **Critter AI is very simple.** It's random wandering, a hop when blocked, and flyers that hover. They can wander into caves or get stuck in corners.
- **Furniture use positions are approximate.** Sitting and lying poses are placed roughly. Getting up tries the front, back and sides, and if all are blocked it puts the gremlin on top.
- **Lighting is approximate.** Only the 4 nearest Glow Jars cast real light. There are no real-time shadows, only blob shadows under characters.
- **The hotbar shows at most 12 item types.** Anything else is only visible in the Oddities panel.
- **Old 2D saves are not migrated.** The 3D version uses a new save key.
- **No settings screen.** There is only a mute button: no volume, no reduced motion, no key rebinding.
- **No music.** There are only synthesized sound effects.
- **Data stays in one browser.** Clearing site data erases tasks and progress. There is no export or import yet.
- **Mutation balance is a first guess.** Nothing has been playtested over days. Tremor Hiccup in particular can make digging very fast late on.
- **Scurry shares the Shift key with Shift+hold digging.** Scurrying only happens while walking and not digging.
- **Omens follow the browser's local date,** so changing the clock or time zone can grant a second omen.
- **The focus timer only grants rewards while the game is open.** If the tab is closed when it ends, the reward arrives the next time the game is opened and running.

## 10. Unfinished features and planned improvements

**Visual identity.** The first version was a blocky voxel grid that read as "Minecraft-style blocks". The visual
references collected so far, a Pinterest board of "Monsters clipart", point toward irregular low-poly geometry,
strange ecosystems, crystals and creepy-cute handmade creatures.

Done in the low-poly pass:

- Natural ground is drawn as a faceted low-poly skin over the block grid. Built blocks are wonky boxes.
- Flat-shaded, faceted characters, furniture, clouds, moon and scenery.
- Floating sky islands with polyhedron trees and glowing crystals, as on the reference board.
- Crystal clusters in caves and in a Crystal Glade ecosystem.
- Three ecosystems with their own grass colors and decorations, and a punchier palette.
- A new critter from the references: Pebblesworth, a rock golem with glowing eyes.
- A spinning faceted gem cursor and faceted pebble hotbar icons in place of cube outlines and cube icons.
- Faceted decorations, slightly wonky furniture, gem-shaped sparks, a faceted 3D sun and a wavy crystal Wiggle Pick with an eye.
- Two more critters from the references: Burlap Bartholomew (burlap sack, yellow button eye, stitches) and Bunbones (skull-face bunny with long pastel ears).
- Feet and shadows follow the sloped ground.
- Featherwick the Oracle, from the one-eyed purple feathered creature on a pedestal.
- Mutations that change the gremlin's body, in the same faceted, ink-outlined style.

Still open from the references:

- More creatures:
  - a stitched green zombie-ish creature with X eyes and its tongue out
  - a lava cube with glowing holes
  - a blue cube creature with tusks
  - a cake-shaped creature
  - small cute aliens and slimes
- Ecosystems with their own blocks and creatures, not just their own colors and decorations.
- Collision that follows the slopes, so the gremlin can walk partway up a hill instead of stepping up whole blocks.

**Other planned improvements:**
- More Mutation Tree branches (for example a Fungal branch that grows mushrooms on the gremlin) and mutations that critters react to.
- Smarter critters with schedules, homes and reactions to the time of day.
- Music, a settings screen (volume, reduced motion) and accessibility work.
- Save export and import, and optional cloud sync.
- Install as a phone app (PWA) and offline support.
- Performance work: merge static meshes, reduce draw calls, add level of detail for distant scenery.
- Merge the branch into `main` and host the game, for example on GitHub Pages, so it can be played from a link.
