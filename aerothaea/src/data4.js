// Round six: things to mine and things to make. All game proposals, inspired by reference charts she shared,
// written fresh for Aerothaea. Names are plain descriptions, so no alternatives are needed.
const P = (what) => `A game proposal, not your canon: ${what}`;

// tier: 0 by hand, 1 needs a stone pick, 2 a copper pick, 3 an iron pick
export const FINDS = [
  { id: 'fd-stone', name: 'Rough stone', tier: 0, sort: 'stone', habitat: 'Loose on rocky ground almost anywhere', text: P('a fist-sized stone, good for a first pick and for weighting a hilt.') },
  { id: 'fd-seaglass', name: 'Sea glass', tier: 0, sort: 'gem', habitat: 'On the beaches, where the waves leave things', text: P('frosted glass worn smooth by the sea, green and pale blue.') },
  { id: 'fd-salt', name: 'Salt crystal', tier: 0, sort: 'gem', habitat: 'Grown out of the crust of the salt plain', text: P('little cubes of salt stacked into a cluster.') },
  { id: 'fd-shell', name: 'Fossil shell', tier: 0, sort: 'trace', habitat: 'Pressed into the floors of the hill tunnels', text: P('a spiral shell turned to stone, from something that lived here long ago.') },
  { id: 'fd-feather', name: 'Odd feather', tier: 0, sort: 'trace', habitat: 'Caught in the tunnels and on the high rocks', text: P('a long feather from nothing you have seen yet.') },
  { id: 'fd-clawstone', name: 'Claw-marked stone', tier: 0, sort: 'trace', habitat: 'Deep in the mine tunnels', text: P('a stone with three deep scratches across it. What made them is left open.') },
  { id: 'fd-coin', name: 'Worn coin', tier: 0, sort: 'relic', habitat: 'Dropped in the mine tunnels and around the ruins', text: P('a coin rubbed blank on both faces. Whose it was is left open.') },
  { id: 'fd-figure', name: 'Carved figure', tier: 0, sort: 'relic', habitat: 'In the stone-arched tunnel and among the ruins', text: P('a small figure carved from soft stone, too worn to say what it shows.') },
  { id: 'fd-copper', name: 'Copper ore', tier: 1, sort: 'ore', habitat: 'In the mine walls and the rocks of the southwestern teeth and western lobe', text: P('green-streaked rock with copper showing through.') },
  { id: 'fd-obsidian', name: 'Obsidian', tier: 1, sort: 'gem', habitat: 'Around the warm springs and in the southwestern teeth', text: P('black volcanic glass that breaks to a sharp, shining edge.') },
  { id: 'fd-quartz', name: 'Quartz', tier: 1, sort: 'gem', habitat: 'In the tunnel walls, on the frozen crest and among the teeth', text: P('clear six-sided crystals growing in clusters.') },
  { id: 'fd-iron', name: 'Iron ore', tier: 2, sort: 'ore', habitat: 'In the mine walls and the southwestern teeth', text: P('heavy, rust-red rock.') },
  { id: 'fd-amethyst', name: 'Amethyst', tier: 2, sort: 'gem', habitat: 'In the stone-arched tunnel and the cliffs of the western lobe', text: P('purple crystals, darker toward the tips.') },
  { id: 'fd-glowstone', name: 'Glowstone', tier: 2, sort: 'gem', habitat: 'Deep in the hill tunnels, where it lights the walls', text: P('blue-green stone that gives off its own soft light.') },
  { id: 'fd-frost', name: 'Frost crystal', tier: 2, sort: 'gem', habitat: 'In the ice tunnel and on the frozen crest', text: P('ice that never melts, cold even in a warm hand.') },
  { id: 'fd-silver', name: 'Silver ore', tier: 3, sort: 'ore', habitat: 'Deep in the mines and the ice tunnel', text: P('rock threaded with bright silver.') },
  { id: 'fd-gold', name: 'Gold ore', tier: 3, sort: 'ore', habitat: 'Rare, deep in the mines', text: P('a few soft yellow veins in hard rock.') },
  { id: 'fd-felt', name: 'Felt scrap', tier: 0, sort: 'fabric', world: 'fabric', habitat: 'Lying about the quilted hills', text: P('offcuts of felt in every colour of the hills.') },
  { id: 'fd-button', name: 'Button hoard', tier: 0, sort: 'fabric', world: 'fabric', habitat: 'Tucked into the seams of the hills and the buttonhole tunnel', text: P('a little heap of buttons, no two alike.') },
  { id: 'fd-spool', name: 'Thread spool', tier: 1, sort: 'fabric', world: 'fabric', habitat: 'Wound into the walls of the buttonhole tunnel and on the pincushion heights', text: P('a full spool of strong coloured thread.') },
  { id: 'fd-sequin', name: 'Sequin cluster', tier: 2, sort: 'fabric', world: 'fabric', habitat: 'Glinting in the buttonhole tunnel and on the pincushion heights', text: P('a cluster of sequins that catches every light.') },
  { id: 'fd-clay', name: 'Raw clay', tier: 0, sort: 'clay', world: 'clay', habitat: 'Along the terracotta lowlands', text: P('soft, wet clay, ready to be shaped.') },
  { id: 'fd-glaze', name: 'Glaze crystal', tier: 1, sort: 'clay', world: 'clay', habitat: 'Around the glaze pools and in the kiln tunnels', text: P('glassy crystals in pool-water colours.') },
  { id: 'fd-ember', name: 'Ember stone', tier: 2, sort: 'clay', world: 'clay', habitat: 'Glowing in the kiln tunnels and on the white heights', text: P('a stone that stays warm and glows like a coal.') },
  { id: 'fd-pigment', name: 'Pigment lump', tier: 0, sort: 'ink', world: 'artists', habitat: 'Scattered across the paint fields', text: P('a crumbly lump of colour, ready to be ground.') },
  { id: 'fd-graphite', name: 'Graphite', tier: 1, sort: 'ink', world: 'artists', habitat: 'In the walls of the reading tunnels and on the book plateaus', text: P('soft grey crystals that leave a mark on everything.') },
  { id: 'fd-inkstone', name: 'Ink stone', tier: 2, sort: 'ink', world: 'artists', habitat: 'On the shore of the ink lake and deep in the reading tunnels', text: P('a black stone with a blue shine, used for grinding ink.') },
];

// Tools you can make at any forge or bench.
export const TOOLS = [
  { id: 'tl-stonepick', name: 'Stone pick', needs: { 'fd-stone': 4 }, does: 'Lets you mine copper, quartz, obsidian, thread spools, glaze and graphite.', tier: 1 },
  { id: 'tl-copperpick', name: 'Copper pick', needs: { 'fd-copper': 4, 'fd-stone': 2 }, does: 'Lets you mine iron, amethyst, glowstone, frost crystals, sequins, ember stones and ink stones.', tier: 2, after: 'tl-stonepick' },
  { id: 'tl-ironpick', name: 'Iron pick', needs: { 'fd-iron': 4, 'fd-quartz': 2 }, does: 'Lets you mine silver and gold.', tier: 3, after: 'tl-copperpick' },
  { id: 'tl-lantern', name: "Miner's lantern", needs: { 'fd-copper': 2, 'fd-glowstone': 2 }, does: 'Your lantern shines brighter and farther in the tunnels and at night.' },
  { id: 'tl-lens', name: "Prospector's lens", needs: { 'fd-silver': 1, 'fd-quartz': 2, 'fd-seaglass': 1 }, does: 'Shows a soft pillar of light over things to mine nearby.' },
];
export const PICK_NAME = ['your hands', 'a stone pick', 'a copper pick', 'an iron pick'];

// Sword parts: what each find gives a blade, a hilt or a pommel.
export const BLADES = {
  'fd-copper': ['Copper', '#d8814a', 'metal'], 'fd-iron': ['Iron', '#9aa0a8', 'metal'], 'fd-silver': ['Silver', '#e8eef4', 'metal'], 'fd-gold': ['Gold', '#f2c14e', 'metal'],
  'fd-obsidian': ['Obsidian', '#2a2433', 'glass'], 'fd-quartz': ['Quartz', '#eef6ff', 'crystal'], 'fd-amethyst': ['Amethyst', '#a070e0', 'crystal'], 'fd-frost': ['Frost', '#bfe8ff', 'crystal'],
  'fd-glowstone': ['Glowstone', '#7dfff0', 'glow'], 'fd-seaglass': ['Sea glass', '#8fd8c0', 'crystal'], 'fd-glaze': ['Glaze', '#26c2b0', 'crystal'], 'fd-graphite': ['Graphite', '#5a5a66', 'metal'],
  'fd-felt': ['Felt', '#ff8fa0', 'soft'], 'fd-ember': ['Ember', '#ff8a3d', 'glow'], 'fd-inkstone': ['Ink stone', '#1d1636', 'glass'],
};
export const HILTS = {
  'fd-stone': ['stone', '#8a8299'], 'fd-copper': ['copper', '#d8814a'], 'fd-iron': ['iron', '#7a8088'], 'fd-silver': ['silver', '#e8eef4'], 'fd-gold': ['gold', '#f2c14e'],
  'fd-felt': ['felt-wrapped', '#ff8fa0'], 'fd-spool': ['thread-wound', '#3fb8af'], 'fd-clay': ['clay', '#c86440'], 'fd-shell': ['shell', '#efe6d0'], 'fd-button': ['button', '#f5c65a'],
};
export const POMMELS = {
  'fd-amethyst': ['amethyst', '#a070e0'], 'fd-quartz': ['quartz', '#eef6ff'], 'fd-frost': ['frost', '#bfe8ff'], 'fd-glowstone': ['glowstone', '#7dfff0'], 'fd-seaglass': ['sea glass', '#8fd8c0'],
  'fd-coin': ['coin', '#c8a24a'], 'fd-feather': ['feather', '#c8d8f0'], 'fd-figure': ['carved', '#b9b3a4'], 'fd-sequin': ['sequin', '#ffd6f5'], 'fd-ember': ['ember', '#ff8a3d'], 'fd-inkstone': ['ink stone', '#3a3168'], 'fd-salt': ['salt', '#ffffff'], 'fd-obsidian': ['obsidian', '#2a2433'],
};
export const SHAPES = [['straight', 'blade'], ['broad', 'broadblade'], ['curved', 'curve-blade'], ['wavy', 'wave-blade'], ['needle', 'needle']];
export const FORGE_NAME = { region: 'the forge', fabric: 'the sewing table', clay: 'the kiln', artists: 'the engraving desk' };
