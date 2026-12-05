# MISCHIEF — A Wobbly Little Life

A cute, slightly creepy **3D productivity life-sim sandbox** for the browser. You play a small one-eyed gremlin
with a button eye, a stitched belly and a top hat (the hat also has an eye). You live in the Wobbleverse, a faceted
low-poly world of pudding dirt, jellystone, glitter veins, glowing crystals, giant mushrooms that watch you, tiny
gravestones, ghost candles, floating cloud cheese, drifting sky islands and critters with opinions.

Dig and build in 3D on a block grid hidden under a low-poly skin. Look after your gremlin's needs like a life-sim. Power it all by
**getting real-life stuff done**.

## Play

Open `index.html` in a browser. The game is pre-built into `game.js`, so it works straight from the file with no
server. You can also serve the folder with any static server (for example `python3 -m http.server`) or host it on
GitHub Pages.

Progress auto-saves to your browser's localStorage.

## Build from source

The source lives in `src/main.js` and uses [three.js](https://threejs.org/). esbuild bundles it into `game.js`.

```sh
npm install
npm run build   # or: npm run watch
```

## The loop

- **📜 Quest Scroll (T):** add real tasks (Tiny / Normal / Huge) and daily rituals (habits with streaks). Checking
  them off earns Wobblecoins + XP.
- **⏳ Brain Kettle (F):** a focus timer (5/15/25/50 min). It keeps running with the panel closed. Finish a
  session for a big reward and a random **Oddity**.
- **Mood multiplier:** your gremlin's average need level scales coin rewards from 0.5× to 1.5×, so looking after
  it pays off.
- **🛠️ Workshop (B):** craft blocks from mined materials, and buy snacks and furniture with coins. Higher levels
  unlock more items.
- **Needs:** 🍩 Snack · 💤 Snooze · 😂 Giggles · 🫧 Bubbles · 🌀 Weirdness. Furniture restores them: the Cozy
  Noodle Coffin, Toaster Fridge (it has teeth), Giggle Box, Bubble Tub (the duck watches) and Weird-o-tron.
- **Critters:** Teapot Tim (one huge eye), Sir Wobbles (a jelly cube with an eyeball roommate), Mustache Moth (six
  eyes), The Sock Goblin (button eyes), Gloria (Upside-Down), a Small Grumpy Ghost, Pebblesworth (a very shy crystal rock golem), Burlap Bartholomew (a sack with one yellow button eye) and Bunbones (a bunny with a skull for a face). Talk to them with **E**.
  Some ask favors and pay you in oddities.
- **🧬 Mutation Tree (K):** every level (and every 4th oddity) grows a Mutation Point. Spend points across three
  branches: **Crystal Claw** (faster digging, bonus loot, a shockwave hiccup), **Moth Soul** (springy legs, double hop,
  scurry, gliding moth wings, a Third Eye that sees ore through rock) and **Cozy Rot** (slower needs, cheaper shopping,
  critter charm, a golden grin). Your gremlin wears every mutation: crystals, wings, a monocle, a third eye.
- **🔮 Featherwick the Oracle:** a one-eyed feather owl on a plinth near home. Visit once a day for an omen, a small
  boon that lasts until midnight.
- **🎒 Oddities (O):** collect all 24, from "A Jar of Tuesday" to the "Clock That Runs on Gossip".
- **Day and night:** a winking sun by day, a moon with one big eye by night. Glow Jars and your gremlin's lantern
  light up the dark and the caves.

## Controls

| Input | Action |
| --- | --- |
| W A S D | Walk (relative to the camera) |
| Space | Jump |
| Right-drag / arrow keys | Orbit the camera |
| Mouse wheel | Zoom |
| Left click / hold | Use the selected item: hold with the pick to dig, click to place blocks or furniture, eat snacks |
| Shift + hold | Dig with any item, or pick up furniture |
| R | Rotate furniture before placing it |
| 1–9 | Select hotbar slot |
| E | Use furniture / talk to critters |
| T / F / B / O / K / H | Quests / Focus / Workshop / Oddities / Mutation Tree / Help |
| Shift + walk | Scurry (with Scurry Legs) |
| Space in mid-air / hold Space while falling | Double hop / glide (with Double Hop / Moth Wings) |

On phones and tablets, on-screen buttons appear. Tap to use an item, drag to look around, and long-press to dig.
