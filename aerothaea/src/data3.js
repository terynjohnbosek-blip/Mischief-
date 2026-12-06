// Round five: insects and tunnels. Everything here is a game proposal except the tide insects,
// which your bestiary mentions (their look and swarming here are still proposals).
const P = (what) => `A game proposal, not your canon: ${what}`;
const RP = (what) => `A game proposal for this realm, not your canon: ${what}`;

export const INSECTS = [
  { id: 'in-tide', name: 'Tide insects', src: 'bestiary', habitat: 'Over the sea cliffs and inlets, late in the day and at dusk',
    text: 'Your bestiary mentions them in the Eshvaur entry: “At dusk a black, sleeve-shaped body slips out and dives for tide insects.”',
    note: 'Only the name comes from your writing. How they look and swarm here is a game proposal.' },
  { id: 'in-butterfly', name: 'Butterflies', src: 'game', habitat: 'Over the river country, the isles and the heart shore by day', text: P('broad painted wings, every one a different colour, wandering from flower to flower.') },
  { id: 'in-bumblebee', name: 'Bumblebees', src: 'game', habitat: 'Around the flowers of the river country by day', text: P('round, fuzzy and slow, humming from one flower to the next.') },
  { id: 'in-dragonfly', name: 'Dragonflies', src: 'game', habitat: 'Along the edge of the heart water and the shores by day', text: P('they hang still over the water, then dart off faster than you can follow.') },
  { id: 'in-ladybird', name: 'Ladybirds', src: 'game', habitat: 'On the ground and the low leaves of the forests and meadows', text: P('red domes with black spots, wandering over leaves and stones.') },
  { id: 'in-ant', name: 'Ants', src: 'game', habitat: 'Trails between anthills and trees in the forests and on the pine shoulder', text: P('long lines of ants going back and forth between a hill of needles and the nearest tree.') },
  { id: 'in-moth', name: 'Moths', src: 'game', habitat: 'Around the lamps along the paths after dark', text: P('pale, dusty wings circling every lamp along the paths at night.') },
  { id: 'in-grasshopper', name: 'Grasshoppers', src: 'game', habitat: 'In the long grass of the western lobe and the river country', text: P('they sit perfectly still until you come close, then spring away.') },
  { id: 'in-glowworm', name: 'Glowworms', src: 'game', habitat: 'On the ceilings of the hill tunnels', text: P('pinpricks of blue-green light on the tunnel roofs, like a second night sky.') },
  { id: 'in-snowflea', name: 'Snow fleas', src: 'game', habitat: 'On the snow of the frozen crest', text: P('dark specks that hop across the snow.') },
  { id: 'in-brinefly', name: 'Brine flies', src: 'game', habitat: 'Over the warm springs of the salt plain', text: P('small dark clouds hanging just above the springs.') },
  { id: 'in-spider', name: 'Orb spiders', src: 'game', habitat: 'Webs strung between trees on the pine shoulder and in the forests', text: P('wheel-shaped webs that catch the light, with a patient spider at the centre.') },
  { id: 'in-snail', name: 'Snails', src: 'game', habitat: 'On damp ground in the forests and along the heart shore', text: P('slow spiral shells, each one a little different.') },
  { id: 'in-feltmoth', name: 'Felt moths', src: 'game', world: 'fabric', alts: ['Patch moths', 'Wool flutters', 'Feltwings', 'Fluffmoths', 'Scrap moths'], habitat: 'Over the quilted hills by day', text: RP('moths with wings cut from felt in every colour of the hills.') },
  { id: 'in-buttonbeetle', name: 'Button beetles', src: 'game', world: 'fabric', alts: ['Buttonbacks', 'Shirt beetles', 'Four-hole bugs', 'Toggle beetles', 'Snapbugs'], habitat: 'Crawling along the seams of the hills', text: RP('beetles whose shells are buttons, four holes and all.') },
  { id: 'in-threadspider', name: 'Thread spiders', src: 'game', world: 'fabric', alts: ['Yarn weavers', 'Skein spiders', 'Darners', 'Loopspinners', 'Bobbin spiders'], habitat: 'Webs of coloured yarn among the yarn trees', text: RP('they weave their webs from coloured yarn instead of silk.') },
  { id: 'in-mudwasp', name: 'Mud daubers', src: 'game', world: 'clay', habitat: 'Around their clay nest tubes on the terraces', text: RP('thin-waisted wasps that build tube nests out of wet clay.') },
  { id: 'in-kilncricket', name: 'Kiln crickets', src: 'game', world: 'clay', alts: ['Ember crickets', 'Hearth hoppers', 'Glowcrickets', 'Coalchirps', 'Firechirps'], habitat: 'On the warm terraces', text: RP('crickets that glow like embers and spring away when you come close.') },
  { id: 'in-shardbutterfly', name: 'Shard butterflies', src: 'game', world: 'clay', alts: ['Glazewings', 'Potsherd flutters', 'Tilewings', 'Chipwings', 'Sherdlings'], habitat: 'Over the glaze pools and the lowlands by day', text: RP('butterflies with wings like glazed pottery shards.') },
  { id: 'in-inkfly', name: 'Ink flies', src: 'game', world: 'artists', alts: ['Blotflies', 'Smudge gnats', 'Drip flies', 'Splatterflies', 'Quillgnats'], habitat: 'Swarming over the ink lake shore', text: RP('tiny ink blots with wings.') },
  { id: 'in-paperbutterfly', name: 'Paper butterflies', src: 'game', world: 'artists', alts: ['Foldwings', 'Origami flutters', 'Leafletwings', 'Creasewings', 'Notewings'], habitat: 'Over the paper meadows by day', text: RP('butterflies folded from scrap paper, some with writing still on their wings.') },
  { id: 'in-commabug', name: 'Comma bugs', src: 'game', world: 'artists', alts: ['Stopbugs', 'Punctuation beetles', 'Inkmarks', 'Period mites', 'Commalings'], habitat: 'Marching across the paper meadows', text: RP('crawling commas and full stops that march in lines across the paper.') },
];

const L = (id, name, world, text) => ({ id, name, world, text });
export const LANDMARKS3 = [
  L('lm-tunnel', 'The hill tunnels', 'region', 'Straight tunnels through a few of the hills: timbered mines with rails, a stone-arched passage and one cut through the ice of the crest, lit by lanterns, some with glowworms on the ceiling. Who dug them is left open. A game proposal.'),
  L('lm-seamtunnel', 'The buttonhole tunnel', 'fabric', 'A tunnel through a quilted hill, entered through a giant buttonhole and hung with tassels inside. A game proposal.'),
  L('lm-kilntunnel', 'The kiln tunnels', 'clay', 'Brick tunnels through the terraces, warm with glowing cracks and lined with pots. A game proposal.'),
  L('lm-booktunnel', 'The reading tunnels', 'artists', 'Tunnels cut through the book plateaus, their walls lined with shelves and bookmarks hanging from the ceiling. A game proposal.'),
  L('lm-gourdhouse', 'Gourd houses', 'region', 'Round houses shaped like bottle gourds, with wooden bands, round windows, a striped awning over the door and bunting strung from the stem. Who lives in them is left open. A game proposal.'),
  L('lm-podhouse', 'Clay pod houses', 'region', 'Houses built from rounded clay pods, with a curling spire, plank braces bound with rope and a fire bowl by the door. Who lives in them is left open. A game proposal.'),
  L('lm-mushroomtower', 'Mushroom towers', 'region', 'Tall plaster towers under a wide two-tier mushroom cap, hung with strings of glass beads. Who lives in them is left open. A game proposal.'),
  L('lm-treehouse', 'Treehouses', 'region', 'Cabins on platforms in the big forest trees, with ladders, flower boxes and a lantern by the door. Who lives in them is left open. A game proposal.'),
  L('lm-market', 'Market carts', 'region', 'Wheeled stalls with shingle roofs and paper lanterns, set out by the waystation and in the realms. Who keeps them is left open. A game proposal.'),
  L('lm-crooked', 'Crooked towers', 'region', 'Timbered houses stacked three floors high, each floor leaning its own way under its own roof, with a tall bent chimney. Who lives in them is left open. A game proposal.'),
  L('lm-blockhouse', 'Block houses', 'region', 'Pastel houses with steep gables and chunky white window frames that stick out from the walls. In the Realm of Artists and Writers they come painted in polka dots. Who lives in them is left open. A game proposal.'),
  L('lm-aframe', 'A-frame houses', 'region', 'Tall slanted houses on wooden decks, boarded in green, with a round window and a curled tip. Who lives in them is left open. A game proposal.'),
  L('lm-crystalhouse', 'Crystal-top houses', 'region', 'Squat houses under steep shingle roofs with a glowing crystal on top and a coil of glowing glass wound around the roof. Who lives in them is left open. A game proposal.'),
  L('lm-booth', 'Neon booths', 'region', 'Painted roadside booths with a speaker box on the roof, neon shapes, string lights and barrel stools. Who keeps them is left open. A game proposal.'),
  L('lm-stilts', 'Stilt houses', 'region', 'Houses on stilts in the shallows, each with a pier you can walk out along, and boats with striped sails moored nearby. Who lives in them is left open. A game proposal.'),
  L('lm-wheel', 'The big wheel', 'region', 'A slow wheel of lights near the waystation, with little cabins that stay level as it turns. Who built it is left open. A game proposal.'),
  L('lm-airship', 'The airship', 'region', 'A wooden ship hung under two patched balloons, drifting in a wide circle high over the region. Who sails it is left open. A game proposal.'),
];
export const TUNNEL_ID = { region: 'lm-tunnel', fabric: 'lm-seamtunnel', clay: 'lm-kilntunnel', artists: 'lm-booktunnel' };
