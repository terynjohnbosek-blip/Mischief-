# Aerothaea: slice one

A 3D low-poly exploration game set in the world of Aerothaea, made with three.js. You wander a region drawn from a
pen-and-ink map, sketch creatures, insects, plants and landmarks into a field notebook, mine finds, forge tools and
swords, and step through doors into the Fabric, Clay and Artists & Writers realms.

Anything in the game that doesn't come from the world's own writing is labelled as a game proposal.

## Play

Open `dist/index.html` in a browser. It's one self-contained file and runs without a server. Progress saves to the
browser's localStorage.

Published version: https://claude.ai/artifact/1LgAbGoXmVKLiryu7UnsRj

## Build from source

```sh
npm install
npm run build
```

`build.mjs` bundles `src/main.js` with esbuild, embeds `map.jpg` and writes `dist/index.html`.

## Files

| File | What it holds |
| --- | --- |
| `src/main.js` | Game loop, worlds, camera, player, mining and forging hooks |
| `src/engine.js`, `src/world.js`, `src/realms.js` | Terrain, water, vegetation, region and realm layouts |
| `src/models.js`, `src/structures.js` | Low-poly shapes and landmark models |
| `src/creatures.js`, `src/insects.js`, `src/plants.js`, `src/trees.js` | Wildlife, plants and trees |
| `src/tunnels.js` | Tunnels through the hills |
| `src/mining.js`, `src/data4.js` | Finds, picks, the forge and swords |
| `src/houses.js` | Buildings, the big wheel, the stilt village and the airship |
| `src/ui.js`, `src/data.js`, `src/data2.js`, `src/data3.js` | Field notebook, sheets and entries |
| `src/audio.js`, `src/fx.js`, `src/cover.js` | Sound, sky, particles and ground cover |
| `terrain.json`, `map.jpg` | The region's height data and its map |
