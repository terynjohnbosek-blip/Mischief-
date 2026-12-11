// Content for Aerothaea, slice one. Her text is quoted as written; game additions are tagged "Game proposal".
export const SOURCES = {
  bestiary: 'Bestiary · Eight Creature Concepts',
  life: 'Life & Name Register',
  curio: 'Curio Cabinet',
  dict: 'Original Words Dictionary',
  map: 'Ink map',
  chatgpt: 'ChatGPT proposal',
  game: 'Game proposal',
};

// Zone ids come from the terrain build. 0 sea, 1 heart water.
export const PLACES = [
  { id: 'pl-crest', zones: [2], name: 'The frozen crest', text: 'On your map: the spiked crest across the top of the land. Its banner reads "Eastray Home" on the colour version of your map, with "Ice Moors" written just below. In the game it is ice and frost-quarry ground.' },
  { id: 'pl-pine', zones: [3], name: 'The pine shoulder', text: 'On your map: close-packed conifers below the crest, wrapped around the bay under the beak. The label near the beak is too small to read in this copy.' },
  { id: 'pl-west', zones: [4], name: 'The western lobe', text: 'On your map: the rounded lobe west of the inner bay, drawn with small peaks.' },
  { id: 'pl-heart', zones: [5, 1], name: 'The heart water', text: 'On your map: heart-shaped water at the centre, with one tiny island near its top. It opens to the sea through a narrow strait, so the game treats it as an inland sea.' },
  { id: 'pl-isles', zones: [6], name: 'The eastern isles', text: 'On your map: a chain of islands and diamond-shaped islets off the east coast, some with labels too small to read here. Reach them by swimming.' },
  { id: 'pl-teeth', zones: [7], name: 'The southwestern teeth', text: 'On your map: the largest range, jagged peaks running off the western edge of the sheet.' },
  { id: 'pl-forest', zones: [8], name: 'The scribbled forests', text: 'On your map: forest drawn as dense loops west, east and south of the heart water.' },
  { id: 'pl-plain', zones: [9], name: 'The cracked white plain', text: 'On your map: open white ground in the south-east, crossed by jagged branching lines. The game reads it as crusted flats with warm seeps; that reading is a proposal.' },
  { id: 'pl-river', zones: [10], name: 'The open river country', text: 'On your map: open ground with drawn rivers between the forests.' },
];
export const MAP_LABELS = 'Banner in the corner of your map: "Fabled". Banner on the crest: "Eastray Home", with "Ice Moors" written below it (both clear on the colour version of your map). Other labels on the ink map could not be read at this size.';

// Creatures. habitat = where your text puts it; zones = where this slice places it (a game proposal).
export const CREATURES = [
  { id: 'vezhrakel', name: 'Vezhrakel', src: 'bestiary', alts: ['Yrzaveth', 'Krovessik', 'Auvraskel', 'Drelzhovin', 'Quessavik'],
    habitat: 'Frost quarry, frostline grazer',
    text: 'This four-legged grazer stands upright only when it folds its forefeet to its chest and locks its segmented tail into a tripod. Violet shoulder plates pick out warmer cracks where its food grows. A warm gust erases that contrast; it drops to all fours and feels for the quarry wall. In silhouette: a broken tuning fork on three points.',
    zones: [2], n: 6, speed: 1.6, size: 1.0, skittish: 0.4 },
  { id: 'eshvaur', name: 'Eshvaur', src: 'bestiary', alts: ['Mournavel', 'Veskairu', 'Ulzharet', 'Phorrazev', 'Aivreskul'],
    habitat: 'Sea cliff, dusk glider',
    text: 'On sheer sea cliffs it sleeps in a loose cream-colored sheath. At dusk a black, sleeve-shaped body slips out and dives for tide insects. The abandoned sheath can hang there flapping for days, so a cliff that looks crowded may be empty. Launch requires an updraft; in still air, the animal stays put.',
    zones: 'cliff', n: 6, speed: 7, size: 1.0, flyer: 'dusk', note: 'By day you find the cream sheaths on coastal slopes; the gliders come out from dusk.' },
  { id: 'pellivrix', name: 'Pellivrix', src: 'bestiary', alts: ['Tovrula', 'Kelmivash', 'Neshrivo', 'Zivrekko', 'Aluvresh'],
    habitat: 'Overgrown orchards, seed courier',
    text: 'It vaults from branch to branch on springy hind legs and lands on oversized fans that fold down into gripping hands. Its gray-looking wrists flare into color when the fans open. Other Pellivrix use the flashes to locate a fruiting branch. A fan can carry a seed or signal to the others, but not both at once.',
    zones: [10, 8], n: 7, speed: 3.2, size: 0.8, skittish: 0.8, hopper: true },
  { id: 'drovethrak', name: 'Drovethrak', src: 'bestiary', alts: ['Varkeluz', 'Threzomir', 'Orzhavrek', 'Salkuven', 'Brivazek'],
    habitat: 'Tidal stone flats, current feeder',
    text: 'Four apparent heads are actually soft valves. They unfurl in sequence and comb tiny drifting life from crossing currents. Its true mouth is underneath, and the red and blue bands on its ribs tighten as it rocks forward on six feet. In slack water the valves collapse; what looked like a quarrelsome beast becomes a length of washed-up fabric.',
    zones: 'shore', n: 6, speed: 0.8, size: 1.1, skittish: 0.2, note: 'Watch one for a minute: at slack water it collapses flat.' },
  { id: 'thaelvori', name: 'Thaelvori', src: 'bestiary', alts: ['Maevriss', 'Othlaira', 'Suvareth', 'Irelqen', 'Pelshavi'],
    habitat: 'Deep brackish canals, hanging filter-feeder',
    text: 'A near-transparent body hangs upside down by its hooked rear limbs. The many-pronged crown sieves food from slow water; the pink and blue loops are shed as it grows, and young Thaelvori hide in the discarded loops. When the tide surges, the animal folds its crown and holds to stone instead of fighting the current.',
    zones: 'heartedge', n: 6, speed: 0, size: 0.9, note: 'Placed in the heart water, the nearest thing here to a brackish canal.' },
  { id: 'zorveltu', name: 'Zorveltu', src: 'bestiary', alts: ['Vekkozh', 'Niralvot', 'Quessur', 'Druzalim', 'Oveltrik'],
    habitat: 'Warm mineral seeps, walking colony',
    text: 'It looks like a bright tangle of tubing someone taught to walk. Each colored loop carries a different stream of nutrients. Seep warmth softens the joints so the colony can stoop to graze the films on the rock. If the seep dries, the body folds into a knot and stays there until water returns.',
    zones: 'seep', n: 6, speed: 0.7, size: 0.9, skittish: 0.1 },
  { id: 'kravosh', name: 'Kravosh', src: 'bestiary', alts: ['Ulkretan', 'Brondav', 'Shuvarn', 'Ogreshk', 'Traumel'],
    habitat: 'Mountain scree, rubble turner',
    text: 'Three loose stones ride in each pitted shoulder. The Kravosh shakes them, then noses through the rubble for the small animals their rattle flushes out. A slope it works regularly has more hollows for other life to shelter in. Its soft feet grip sharp scree but slide on smooth paving; even a narrow road can split a population.',
    zones: [7, 4], n: 7, speed: 1.4, size: 1.0, skittish: 0.3 },
  { id: 'oruvane', name: 'Oruvane', src: 'bestiary', alts: ['Vyrkelan', 'Eshtoril', 'Navrusk', 'Azhkeli', 'Zhalosker'],
    habitat: 'Crusted salt flats, under-crust forager',
    text: 'Four needle legs brace outward over thin crust. The hollow crest senses the movement of grazers below; under the false ribs, a curtain of violet fringe sweeps food out of loose cracks. Wet salt will not support it. After rain it waits on a gravel hump, looking like a row of stakes somebody forgot to pull.',
    zones: [9], n: 6, speed: 0.5, size: 1.2, skittish: 0.1 },
  { id: 'cathedral', name: 'Cathedral Grazer', src: 'chatgpt', alts: ['Spirehorn', 'Reefcrown', 'Vaultback', 'Coralhart', 'Belfry Doe'],
    habitat: 'Deer + coral, living branching antlers',
    text: 'From the ChatGPT art-direction chat you shared: a grazer inspired by deer and coral, carrying living, branching antlers. Not your canon; name and placement are proposals.',
    zones: [8, 10, 3], n: 6, speed: 2.4, size: 1.2, skittish: 1.0 },
  { id: 'lanternlung', name: 'Lanternlung', src: 'chatgpt', alts: ['Gloamgill', 'Wickbelly', 'Lampbreath', 'Glasswheeze', 'Emberpouch'],
    habitat: 'Glass frog + jellyfish, glowing respiratory organs',
    text: 'From the ChatGPT art-direction chat you shared: a see-through creature, part glass frog and part jellyfish, whose breathing organs glow. Brightest after dark. Not your canon.',
    zones: [5, 8], n: 6, speed: 1.4, size: 0.7, skittish: 0.6, hopper: true },
  { id: 'rootwaddle', name: 'Rootwaddle', src: 'chatgpt', alts: ['Bonsai Plod', 'Shellgrove', 'Moss Ambler', 'Treebacker', 'Grovecarrier'],
    habitat: 'Tortoise + bonsai, a small ecosystem on its shell',
    text: 'From the ChatGPT art-direction chat you shared: a slow tortoise-like walker with a miniature tree garden growing on its shell. Not your canon.',
    zones: [10, 5], n: 5, speed: 0.6, size: 1.1, skittish: 0 },
  { id: 'gloomflutter', name: 'Gloomflutter', src: 'chatgpt', alts: ['Duskvelvet', 'Mothwing Bat', 'Nightnap', 'Felt Flicker', 'Shadewing'],
    habitat: 'Moth + bat, patterned velvet wings',
    text: 'From the ChatGPT art-direction chat you shared: a night flyer mixing moth and bat, with patterned velvet wings. Not your canon.',
    zones: [8, 3], n: 6, speed: 5, size: 0.8, flyer: 'night', note: 'Night only. By day they hang asleep under forest trees.' },
];

export const PLANTS = [
  { id: 'PL-0001', name: 'Ozhvenn', alts: ['Thrauvik', 'Eshnuvel', 'Qhvazhol', 'Ulrethiq', 'Neshovrak'], habitat: 'Windward fog shoulders above wooded ravines',
    text: 'Young fronds carry offset wax ridges. Fog droplets meet at the ridges and slide down the stems into coarse gravel, where shallow roots intercept them.', zones: [3, 4], model: 'fronds', col: ['#9fc7a6', '#e8f2ec'] },
  { id: 'PL-0003', name: 'Irvashko', alts: ['Solvrauq', 'Brezhovun', 'Thaivuq', 'Oskhavren', 'Yellavosh'], habitat: 'Broken ground at the melt edge of upland snowfields',
    text: 'A hollow shoot tip moves above the snow during warm spells. When the outer tip freezes again, an inner chamber stays closed and delays opening the pollen sacs.', zones: [2], model: 'tube', col: ['#c58bd8', '#f4f7ff'] },
  { id: 'PL-0004', name: 'Tzivraun', alts: ['Ghelnovar', 'Nuvordesh', 'Zhyrvanel', 'Qeltrush', 'Ivrozha'], habitat: 'Steep banks in old, damp forest where shallow slips recur',
    text: 'Branches that graze soil develop holdfasts before the parent branch breaks. The resulting clusters interrupt runoff in strips without sealing the slope.', zones: [8], model: 'arches', col: ['#2f7d4f', '#7a5a3a'] },
  { id: 'PL-0007', name: 'Evrakhuul', alts: ['Tolvuzh', 'Ishqerun', 'Sholqareth', 'Izvaruel', 'Voskhevi'], habitat: 'Wind-polished stones just above the upper forest limit',
    text: 'Hard black plates unfold along ground-facing cracks after a cold night. The cracking reaches stop at softer seams, leaving the inner tissues sealed.', zones: [7, 4], model: 'plates', col: ['#1d1b24', '#8d8aa0'] },
  { id: 'PL-0008', name: 'Jhevraliq', alts: ['Plezhunai', 'Xuvorrel', 'Phaelvurn', 'Trezhilak', 'Suvqarik'], habitat: 'Sheltered pockets in broadleaf forest near recurring fog banks',
    text: 'Large paired pods open as a frond dries after dawn. They fling light seeds into upward-moving air, but dense seed coats absorb enough fog to bring them down within the forest.', zones: [8, 10], model: 'pods', col: ['#5f9e3c', '#e8c84a'] },
  { id: 'PL-0013', name: 'Vezhaskir', alts: ['Urrivexi', 'Hlazverun', 'Sruvhaq', 'Eirolven', 'Vaskhurel'], habitat: 'Coastal salt: sheltered shelves just above the low-water line',
    text: 'Hollow growth ribs trap an incoming wash. A flexible throat closes as the water drains, so the branch stays buoyant and its light-facing surface clears the silt.', zones: 'shore', model: 'ribs', col: ['#3e8c7a', '#b9e3cf'] },
  { id: 'PL-0014', name: 'Gruthavok', alts: ['Nuskavrel', 'Zhorrevuk', 'Yhovrazz', 'Qalveshu', 'Trezvorn'], habitat: 'Coastal salt: sea-facing bluff cracks hit by spray but not submerged',
    text: 'Short-lived tip bladders collect salt diverted from the growing stem. They harden into white grit and fall away in the first hard wind.', zones: 'cliff', model: 'bladders', col: ['#6f8f4a', '#ffffff'] },
  { id: 'PL-0017', name: 'Khelzovri', alts: ['Tazhmurek', 'Gharivezz', 'Zhoqavil', 'Naurvesh', 'Eskevran'], habitat: 'Hot rock: sunlit black slabs with narrow shaded fissures',
    text: 'Pale hollow scales shield the living stem at noon; after dusk they spring outward, exposing channels where dew can run into the fissure.', zones: 'seep', model: 'scales', col: ['#efe6d0', '#262230'] },
  { id: 'PL-0022', name: 'Ulvrahesk', alts: ['Khezzuril', 'Zhoqmarven', 'Eshqavur', 'Brhalvos', 'Saurelek'], habitat: 'Seasonal dry: hard plains that split into deep polygonal cracks',
    text: 'Narrow roots suspend a bulb above the bottom of an open crack. When wet soil swells shut the roots fold into a braided sleeve, keeping the bulb from getting crushed.', zones: [9], model: 'bulb', col: ['#9d5cc9', '#5a4636'] },
  { id: 'PL-0026', name: 'Qazhelune', alts: ['Veyshural', 'Okthevri', 'Rquavashi', 'Ulmesthei', 'Suvrakhol'], habitat: 'Flat shallows of exceptionally clear pools',
    text: 'Submerged fans unfurl in opposite pairs. Sunlight filtered through the upper fans reaches a narrow band of living pigment on the lower ones. Detached lower fans can drift into new shallows and settle before producing any upright growth.', zones: 'heartedge', model: 'fans', col: ['#2fc7c0', '#ff7aa8'] },
  { id: 'PL-0028', name: 'Dremluvai', alts: ['Zorraveth', 'Phuelkonn', 'Avroshkei', 'Dleqarun', 'Quennavoth'], habitat: 'Clear quiet inlets that develop dark zones behind projecting rocks',
    text: 'Glassy chambers inside its floating blade admit light across the broad face. At night the plant returns only a faint, brief glow from an expendable pigment produced the previous day. Its reproductive threads extend below the luminous blade.', zones: 'inlet', model: 'blade', col: ['#7fd6c8', '#bfffe9'], glow: 'dusk' },
];

export const CURIOS = [
  { id: 'cu-cricket', name: 'Thread Cricket', kind: 'Mundane tool', alts: ['Seam Clicker', 'Hemhopper', 'Threadbill', 'Knot Tick', 'Spool Chirper'], at: [330, 500],
    text: 'A thumb-long beech clip with a reed that chirps when a stitch pulls too hard. Binders and sail-menders can listen instead of looking. Wet thread triggers it early, so the ones who know their tools take it off in fog.' },
  { id: 'cu-drip', name: 'Drip Jury', kind: 'Mundane tool', alts: ['Patterscale', 'Leak Quorum', 'Eave Poll', 'Rain Bench', 'Three-Drop Verdict'], at: [575, 650],
    text: 'Three copper tongues hang in a little cage, each sounding a different note when dripped on. A tenant can find where a leak comes out, even in the dark. That does not say where the leak came in. The two rooms have been known to belong to different buildings.' },
  { id: 'cu-button', name: 'The Missed-Step Button', kind: 'Mundane heirloom', alts: ['Hesitation Stud', 'Snagfast', 'Lopsided Farewell', 'Second-Step Button', 'Kneeling Clasp'], at: [300, 930],
    text: 'A convex tin button with one stretched hole. A family sews it on backward so a finger catches as the wearer takes their coat at the door. That little annoyance means stop and ask who got left out of today’s plans. A well-meaning tailor can file the custom away without ever knowing it.' },
  { id: 'cu-hush', name: 'Hush Kernel', kind: 'Conditional magic', alts: ['Murmur Pit', 'Velvenut', 'Quiet Cotter', 'Pause Seed', 'Still Husk'], at: [630, 860],
    text: 'A dry black seed in a wire cage takes one accidental sound when pressed to the surface before the echo ends. It cannot store speech on purpose. At sunrise it makes the sound once at full volume. An apprentice can postpone the noise of a dropped pan, but cannot make their household agree to hear it over breakfast.' },
  { id: 'cu-wick', name: 'Borrowwick', kind: 'Conditional magic', alts: ['Ember Tithe', 'Warmth Receipt', 'Thaw Spindle', 'Hearth Loan', 'Kettle Debt'], at: [300, 250],
    text: 'A nail-sized twist of glass drawn amber with borrowed warmth. Dipping it into broth cools the broth immediately. The wick can later thaw a latch, but it creates no heat, and an overdrawn wick frosts and cracks. A fair seller says how much colder dinner will get.' },
  { id: 'cu-tooth', name: 'The Choir’s Tooth', kind: 'Disputed relic', alts: ['Stray Treble', 'Tone Tusk', 'Salt Fang', 'Whistle Heel', 'Bellbone'], at: [720, 520],
    text: 'This smooth ceramic wedge whistles when wet wind crosses a narrow slot. A dealer calls it a tooth from something that sang beneath the tide. Matching sockets on a recovered gate suggest it was one of a set of warning whistles. The glaze and fit support the gate account; neither tells us whether someone later carried it as a charm.' },
  { id: 'cu-hook', name: 'The Gate Hook', kind: 'Reviewed proposal · KEEP, with a focus change', alts: ['Dawn Hook', 'Keeper’s Thumb', 'Basketline Iron', 'Two-Shore Iron', 'The Standing Hook'], at: [470, 1120],
    text: 'Keep the double-stamped iron, worn thumb groove, and the retired hooks that tick above the gate. Replace the census explanation with a rental-and-repair dispute: a keeper recognizes the original stamp beneath the newest renter’s mark, but neither proves who should pay for a broken hook.' },
];

export const WORDS = [
  { id: 'LEX-0003', word: 'Dovrinna', pos: 'noun', pron: 'doh-VRIN-uh', obj: 'cairn', zones: 'edge',
    def: 'A post or cairn marking the last road fork from which a loaded traveler can still turn back to confirmed shelter.',
    ex: 'Leave your choice at the dovrinna: beyond it, the nearer roof is only a sketch in an old roadbook.' },
  { id: 'LEX-0004', word: 'Ershaluk', pos: 'noun', pron: 'er-SHAH-look', obj: 'marker', zones: 'shore',
    def: 'A movable beach marker set above the highest recent wash to show where goods have been stored without being reached by the last observed tide.',
    ex: 'The fishmonger planted an ershaluk beside the dry sailcloth and checked it again after the wind shifted.' },
  { id: 'LEX-0028', word: 'Chimrada', pos: 'noun', pron: 'chim-RAH-duh', obj: 'branch', zones: [8],
    def: 'A fallen branch left where it lies because it visibly carries a seasonal colony that would not survive being moved.',
    ex: 'The wood collector reached for the dry alder, saw the pale egg cases beneath it, then marked it as chimrada and walked on.' },
  { id: 'LEX-0029', word: 'Sazolu', pos: 'noun', pron: 'sah-ZOH-loo', obj: 'fruit', zones: [10],
    def: 'The interval when a fruit is good to eat but its seeds are still too immature to keep for planting.',
    ex: 'The first purple plums were good enough for jam, but the grower waited out the sazolu before saving any pits.' },
  { id: 'LEX-0030', word: 'Khebjol', pos: 'noun', pron: 'KHEB-johl', obj: 'hollow', zones: [10, 8],
    def: 'A rain-filled hollow whose water disappears in dry weather after an animal has completed its early growth there, without becoming a permanent pond.',
    ex: 'By the time the khebjol cracked dry, the last froglets had already climbed into the grass.' },
  { id: 'LEX-0034', word: 'Tazhekhi', pos: 'noun', pron: 'tah-ZHEH-kee', obj: 'ui',
    def: 'A register note recording that an item was not seen during a stated inspection window, without stating that the item was lost or did not exist.',
    ex: 'The count ended with a tazhekhi for the spare ladder; nobody had checked the loft before the rain started.' },
  { id: 'LEX-0035', word: 'Odburai', pos: 'noun', pron: 'od-BOO-rye', obj: 'ui',
    def: 'The small blank left on a crowded register line to receive one still-unknown detail, rather than leaving the entire entry unwritten.',
    ex: 'The scribe left an odburai between the weight and the owner’s name so the porter could add the crate number at dawn.' },
];

import { CREATURES2, PLANTS2, WORDS2, PLACES2, LANDMARKS, REALMS, RESIDENTS, TUNE } from './data2.js';
export { LANDMARKS, REALMS, RESIDENTS };
SOURCES.textile = 'Life & Name Register · Textile arts';
SOURCES.region = 'Game proposal';
import { INSECTS, LANDMARKS3, TUNNEL_ID } from './data3.js';
export { INSECTS, TUNNEL_ID };
LANDMARKS.push(...LANDMARKS3);
CREATURES.push(...CREATURES2); for (const c of CREATURES) Object.assign(c, TUNE[c.id] || {}); PLANTS.push(...PLANTS2); WORDS.push(...WORDS2); PLACES.push(...PLACES2);
