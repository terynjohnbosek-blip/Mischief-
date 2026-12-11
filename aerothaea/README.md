# Aerothaea: Field Expedition

A 3D low-poly exploration game set in the world of Aerothaea, made with three.js. You wander a region drawn from a
pen-and-ink map, sketch creatures, insects, plants and landmarks into a field notebook, mine finds, forge tools and
swords, befriend the creatures you have sketched, make a home on the Stacked Isle, and step through doors into the
Fabric, Clay and Artists & Writers realms.

Anything in the game that doesn't come from the world's own writing is labelled as a game proposal.

## Play

Open `dist/index.html` in a browser. It's one self-contained file and runs without a server. Progress saves to the
browser's localStorage. The expedition journal can export and import a backup of every save.

Published version: https://claude.ai/artifact/1LgAbGoXmVKLiryu7UnsRj

## Build from source

```sh
npm install
npm run build
```

`build.mjs` bundles `src/main.js` with esbuild, embeds `map.jpg`, adds the add-ons from `addons/` and writes
`dist/index.html`.

## The add-ons

The scripts in `addons/` came from the Field Expedition version of the game. They read the game through a few hooks
(`window.__aero`, `window.__aeroT` and `window.__fcK`) and keep their own saves, so the game's save format is untouched.

| File | What it adds |
| --- | --- |
| `head-0-restore.js` | Restores a backup before the game starts |
| `head-1-knobs.js` | The tuning hook the game reads for walking, reach, sketching and rumours |
| `head-2-grow.js` | Makes the region five times bigger before the terrain is built |
| `tail-05-colour-map-data.js` | The colour version of the map, and where its pins sit |
| `tail-06-kit.js` | Shared helpers for the other add-ons |
| `tail-07-field-craft.js` | Field craft: a skill tree paid for in ink, field studies, the seeking needle and cairns |
| `tail-08-life.js` | The naturalist: needs, mood, skills, traits, satchel, foraging, camping and ranks |
| `tail-09-team.js` | Befriending creatures and a team that follows you |
| `tail-10-isle.js` | The Stacked Isle, a home base in the water near the start |
| `tail-11-dress.js` | Extra scenery: crystal spires, crystal clusters and puffball groves |
| `tail-12-colour-map.js` | A switch between the ink map and the colour map |
| `tail-13-expedition.js` | The expedition journal: goals and save backups |
| `addons.css`, `craft-panel.html`, `hud-needle.html` | Their styles and page pieces |

## Game source

| File | What it holds |
| --- | --- |
| `src/main.js` | Game loop, worlds, camera, player, mining and forging, and the add-on hooks |
| `src/engine.js`, `src/world.js`, `src/realms.js` | Terrain, water, vegetation, region and realm layouts |
| `src/models.js`, `src/structures.js` | Low-poly shapes and landmark models |
| `src/creatures.js`, `src/insects.js`, `src/plants.js`, `src/trees.js` | Wildlife, plants and trees |
| `src/tunnels.js` | Tunnels through the hills |
| `src/mining.js`, `src/data4.js` | Finds, picks, the forge and swords |
| `src/houses.js` | Buildings, the big wheel, the stilt village and the airship |
| `src/ui.js`, `src/data.js`, `src/data2.js`, `src/data3.js` | Field notebook, sheets and entries |
| `src/audio.js`, `src/fx.js`, `src/cover.js` | Sound, sky, particles and ground cover |
| `terrain.json`, `map.jpg` | The region's height data and its map |
