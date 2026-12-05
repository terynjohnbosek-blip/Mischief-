/* MISCHIEF — A Wobbly Little Life (3D)
 * A cute-creepy 3D productivity life-sim sandbox. Built with three.js.
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// ============================================================ utils
const $ = (s) => document.querySelector(s);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function hash3(x, y, z, s) { let h = (Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(z | 0, 1274126177) + Math.imul(s | 0, 982451653)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16; return (h >>> 0) / 4294967296; }
function vnoise2(x, z, s) {
  const xi = Math.floor(x), zi = Math.floor(z), xf = x - xi, zf = z - zi;
  const u = xf * xf * (3 - 2 * xf), v = zf * zf * (3 - 2 * zf);
  const a = hash3(xi, 0, zi, s), b = hash3(xi + 1, 0, zi, s), c = hash3(xi, 0, zi + 1, s), d = hash3(xi + 1, 0, zi + 1, s);
  return lerp(lerp(a, b, u), lerp(c, d, u), v);
}
function vnoise3(x, y, z, s) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z), xf = x - xi, yf = y - yi, zf = z - zi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf), w = zf * zf * (3 - 2 * zf);
  const c = (dx, dy, dz) => hash3(xi + dx, yi + dy, zi + dz, s);
  return lerp(lerp(lerp(c(0, 0, 0), c(1, 0, 0), u), lerp(c(0, 1, 0), c(1, 1, 0), u), v),
    lerp(lerp(c(0, 0, 1), c(1, 0, 1), u), lerp(c(0, 1, 1), c(1, 1, 1), u), v), w);
}
const todayStr = (d = new Date()) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
const yesterdayStr = () => { const d = new Date(); d.setDate(d.getDate() - 1); return todayStr(d); };
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ============================================================ constants
const SX = 96, SY = 48, SZ = 96, CS = 16, NCX = SX / CS, NCZ = SZ / CS;
const GRAV = 30, JUMP = 10.5, SPEED = 5.4, REACH = 6.5, MAXFALL = 40;
const DAY_LEN = 480;
const SPAWN = { x: 48, z: 48, h: 20 };
const SAVE_KEY = 'mischief-save-v2-3d';
const INK = 0x2b1347;

const B = { AIR: 0, GRASS: 1, DIRT: 2, STONE: 3, STEM: 4, CAP: 5, SOCK: 6, GLITTER: 7, PLANK: 8, CHEESE: 9, BEDROCK: 10, CAPB: 11, BRICK: 12, LAMP: 13, GOO: 14, DECO: 15, CANDY: 16 };
const BLOCKS = {
  [B.GRASS]:   { name: 'Fizzgrass',       hard: 0.35, drop: 'dirt',  c: 0xd98aae, top: 0x8ee6a8 },
  [B.DIRT]:    { name: 'Pudding Dirt',    hard: 0.3,  drop: 'dirt',  c: 0xd98aae },
  [B.STONE]:   { name: 'Jellystone',      hard: 0.8,  drop: 'stone', c: 0x6fc2da },
  [B.GOO]:     { name: 'Grumblerock',     hard: 1.0,  drop: 'goo',   c: 0x5a34a0 },
  [B.STEM]:    { name: 'Mushroom Stem',   hard: 0.5,  drop: 'wood',  c: 0xf4ead6 },
  [B.CAP]:     { name: 'Spotted Cap',     hard: 0.3,  drop: 'cap',   c: 0xe8445f },
  [B.CAPB]:    { name: 'Ghoul Cap',       hard: 0.3,  drop: 'capb',  c: 0x8a6bff },
  [B.SOCK]:    { name: 'Fossil Sock Ore', hard: 1.1,  drop: 'sock',  c: 0x6fc2da },
  [B.GLITTER]: { name: 'Glitter Vein',    hard: 1.4,  drop: 'glitter', c: 0x4a3270 },
  [B.PLANK]:   { name: 'Wonky Plank',     hard: 0.45, drop: 'plank', c: 0xc98b5a },
  [B.CHEESE]:  { name: 'Cloud Cheese',    hard: 0.35, drop: 'cheese', c: 0xffe08a },
  [B.BEDROCK]: { name: 'The Floor of Everything', hard: Infinity, drop: null, c: 0x2b1347 },
  [B.BRICK]:   { name: 'Candy Brick',     hard: 0.7,  drop: 'brick', c: 0xff9fcf },
  [B.LAMP]:    { name: 'Glow Jar',        hard: 0.2,  drop: 'lamp',  c: 0xffc861 },
  [B.DECO]:    { name: 'Odd Sprout',      hard: 0.05, drop: null,    c: 0x8ee6a8 },
  [B.CANDY]:   { name: 'Lollipop Candy',  hard: 0.5,  drop: 'brick', c: 0xff6fb5 },
};

const NEEDS = [
  { id: 'snack',   name: 'Snack',     icon: '🍩', color: '#ffb83f', decay: 100 / 420 },
  { id: 'snooze',  name: 'Snooze',    icon: '💤', color: '#8fa8ff', decay: 100 / 600 },
  { id: 'giggle',  name: 'Giggles',   icon: '😂', color: '#ff5fb7', decay: 100 / 360 },
  { id: 'bubbles', name: 'Bubbles',   icon: '🫧', color: '#34d0ff', decay: 100 / 540 },
  { id: 'weird',   name: 'Weirdness', icon: '🌀', color: '#9b5bff', decay: 100 / 400 },
];

// furniture: w (x), h (y), d (z) in blocks; front faces +z
const FURN = {
  board:  { name: 'Quest Board',        icon: '📜', w: 2, h: 3, d: 1, action: 'tasks', desc: 'Opens the Quest Scroll. A small bat lives on top. It is supportive.' },
  desk:   { name: 'Focus Desk',         icon: '🫖', w: 2, h: 2, d: 1, action: 'focus', desc: 'Opens the Brain Kettle.' },
  bed:    { name: 'Cozy Noodle Coffin', icon: '⚰️', w: 3, h: 1, d: 2, need: 'snooze',  desc: 'Restores Snooze. Lined with warm noodles. Very restful. Slightly ominous.' },
  fridge: { name: 'Toaster Fridge',     icon: '🍞', w: 1, h: 2, d: 1, need: 'snack',   desc: 'Restores Snack. It has teeth. It\'s fine.' },
  tv:     { name: 'Giggle Box',         icon: '📺', w: 2, h: 2, d: 1, need: 'giggle',  desc: 'Restores Giggles. It laughs at you, then with you.' },
  tub:    { name: 'Bubble Tub',         icon: '🛁', w: 3, h: 1, d: 2, need: 'bubbles', desc: 'Restores Bubbles. The rubber duck is watching. Supportively.' },
  weirdo: { name: 'Weird-o-tron',       icon: '🌀', w: 2, h: 3, d: 1, need: 'weird',   desc: 'Restores Weirdness. Do not stare into the knot. Okay, maybe once.' },
  disco:  { name: 'Disco Toadstool',    icon: '🍄', w: 1, h: 2, d: 1, action: 'decor', desc: 'Pure vibes. Glows, spins, blinks.' },
};

const ITEMS = {
  pick:    { name: 'Wiggle Pick', kind: 'tool', icon: '⛏️' },
  dirt:    { name: 'Pudding Dirt', kind: 'block', block: B.DIRT },
  stone:   { name: 'Jellystone', kind: 'block', block: B.STONE },
  goo:     { name: 'Grumblerock', kind: 'block', block: B.GOO },
  wood:    { name: 'Mushroom Stem', kind: 'block', block: B.STEM },
  cap:     { name: 'Spotted Cap', kind: 'block', block: B.CAP },
  capb:    { name: 'Ghoul Cap', kind: 'block', block: B.CAPB },
  plank:   { name: 'Wonky Plank', kind: 'block', block: B.PLANK },
  brick:   { name: 'Candy Brick', kind: 'block', block: B.BRICK },
  cheese:  { name: 'Cloud Cheese', kind: 'block', block: B.CHEESE },
  lamp:    { name: 'Glow Jar', kind: 'block', block: B.LAMP },
  sock:    { name: 'Fossil Sock', kind: 'mat', icon: '🧦' },
  glitter: { name: 'Raw Glitter', kind: 'mat', icon: '✨' },
  bun:     { name: 'Spicy Cloud Bun', kind: 'food', icon: '🥯', need: 'snack', amt: 35 },
  joke:    { name: 'Joke Book (Haunted)', kind: 'food', icon: '📕', need: 'giggle', amt: 35 },
  soap:    { name: 'Soap Comet', kind: 'food', icon: '☄️', need: 'bubbles', amt: 35 },
  pickle:  { name: 'Strange Pickle', kind: 'food', icon: '🥒', need: 'weird', amt: 35 },
  nap:     { name: 'Pocket Nap', kind: 'food', icon: '🌙', need: 'snooze', amt: 35 },
};
for (const k in FURN) ITEMS['f_' + k] = { name: FURN[k].name, kind: 'furn', furn: k, icon: FURN[k].icon };

const RECIPES = [
  { out: 'plank', n: 4, cost: { wood: 1 }, coins: 0, lvl: 1, desc: 'Squash a mushroom stem flat. It doesn\'t mind. It doesn\'t feel things. Probably.' },
  { out: 'brick', n: 2, cost: { stone: 2 }, coins: 0, lvl: 1, desc: 'Boil jellystone in syrup until it gives up.' },
  { out: 'lamp', n: 2, cost: { glitter: 1, plank: 1 }, coins: 0, lvl: 1, desc: 'A jar with a tiny face. It glows when it\'s happy, which is always, which is suspicious.' },
  { out: 'bun', n: 1, cost: {}, coins: 6, lvl: 1, desc: '+35 Snack. Spicy. Cloudy. Bun.' },
  { out: 'joke', n: 1, cost: {}, coins: 7, lvl: 1, desc: '+35 Giggles. The jokes tell themselves. Out loud. At 3am.' },
  { out: 'soap', n: 1, cost: {}, coins: 6, lvl: 1, desc: '+35 Bubbles. Scrubs you at orbital velocity.' },
  { out: 'nap', n: 1, cost: {}, coins: 8, lvl: 1, desc: '+35 Snooze. A nap, folded up small.' },
  { out: 'pickle', n: 1, cost: { sock: 1 }, coins: 5, lvl: 1, desc: '+35 Weirdness. It hums. It knows.' },
  { out: 'f_desk', n: 1, cost: { plank: 6 }, coins: 15, lvl: 1, desc: FURN.desk.desc },
  { out: 'f_board', n: 1, cost: { plank: 4 }, coins: 10, lvl: 1, desc: FURN.board.desc },
  { out: 'f_bed', n: 1, cost: { plank: 6 }, coins: 25, lvl: 1, desc: FURN.bed.desc },
  { out: 'f_fridge', n: 1, cost: { brick: 4 }, coins: 25, lvl: 1, desc: FURN.fridge.desc },
  { out: 'f_tv', n: 1, cost: { plank: 4, glitter: 2 }, coins: 40, lvl: 2, desc: FURN.tv.desc },
  { out: 'f_tub', n: 1, cost: { brick: 4, sock: 3 }, coins: 35, lvl: 2, desc: FURN.tub.desc },
  { out: 'f_weirdo', n: 1, cost: { glitter: 4, sock: 3 }, coins: 60, lvl: 3, desc: FURN.weirdo.desc },
  { out: 'f_disco', n: 1, cost: { cap: 2, glitter: 1 }, coins: 20, lvl: 2, desc: FURN.disco.desc },
];

const ODDITIES = [
  ['🫙', 'A Jar of Tuesday'], ['🥄', 'Left-Handed Spoon'], ['🪨', 'Whispering Pebble'], ['⚡', 'Pocket Thunder'],
  ['🎟️', 'Moon Parking Ticket'], ['🥒', 'Philosophical Pickle'], ['👤', 'Spare Shadow'], ['🔘', 'Nostalgic Button'],
  ['🧀', 'Cheese That Knows Your Name'], ['🎻', 'Violin With Stage Fright'], ['🪶', 'Feather of Mild Inconvenience'],
  ['🧲', 'Magnet for Compliments'], ['👁️', 'Spare Eyeball (Friendly)'], ['🗝️', 'Key to a Door You Imagined'],
  ['🧤', 'Single Glove of Destiny'], ['🌂', 'Umbrella For Indoor Rain'], ['🦷', 'Tooth Fairy Receipt'],
  ['🎈', 'Balloon Full of Yesterday'], ['📎', 'Ambitious Paperclip'], ['🐚', 'Shell That Plays Elevator Music'],
  ['🕰️', 'Clock That Runs on Gossip'], ['🧃', 'Juice Box of Pure Vibes'], ['🪀', 'Yo-Yo That Comes Back Changed'],
  ['🕯️', 'Candle That Lights Itself (Rudely)'],
];

// ============================================================ the Mutation Tree (skill tree)
// Points: one per level, plus one for every 4 different oddities found. Each node shows up on the gremlin's body.
const MUT_BRANCHES = [
  { id: 'claw', name: 'Crystal Claw', color: '#5ff6ff', blurb: 'digging & loot' },
  { id: 'moth', name: 'Moth Soul', color: '#ff6fd8', blurb: 'hops, glides & sight' },
  { id: 'rot', name: 'Cozy Rot', color: '#7bffb2', blurb: 'needs, coins & friends' },
];
const MUTATIONS = [
  { id: 'sharp', br: 0, col: 0, tier: 0, ic: '⛏️', name: 'Sharp Wiggle', max: 3, cost: 1, req: [], desc: (r) => `Dig ${20 * r}% faster.`, look: 'The Wiggle Pick wiggles with intent.' },
  { id: 'lucky', br: 0, col: -1, tier: 1, ic: '🍀', name: 'Lucky Crumbs', max: 2, cost: 1, req: ['sharp'], desc: (r) => `${15 * r}% chance a dug block drops a bonus copy.`, look: 'A faint smell of four-leaf clover.' },
  { id: 'arms', br: 0, col: 1, tier: 1, ic: '💪', name: 'Noodle Arms', max: 1, cost: 1, req: ['sharp'], desc: () => 'Reach 2 blocks further.', look: 'Your arms get long and bendy.' },
  { id: 'spikes', br: 0, col: -1, tier: 2, ic: '💎', name: 'Crystal Spine', max: 1, cost: 1, req: ['lucky'], desc: () => 'Fossil Socks and Raw Glitter drop double. Glitter veins hide oddities 3× as often.', look: 'Glowing crystals sprout along your back.' },
  { id: 'tremor', br: 0, col: 0, tier: 3, ic: '🌋', name: 'Tremor Hiccup', max: 1, cost: 2, req: ['arms', 'spikes'], desc: () => 'Every 4th block you break, you hiccup a shockwave that breaks up to 6 natural blocks around it.', look: 'Three pebbles orbit you, waiting.' },
  { id: 'bouncy', br: 1, col: 0, tier: 0, ic: '🦘', name: 'Bouncy Bones', max: 2, cost: 1, req: [], desc: (r) => `Walk ${8 * r}% faster and jump a little higher.`, look: 'Springs where your ankles used to be.' },
  { id: 'double', br: 1, col: -1, tier: 1, ic: '⤴️', name: 'Double Hop', max: 1, cost: 1, req: ['bouncy'], desc: () => 'Press Space again in mid-air to hop off nothing.', look: 'A puff of glitter under every second hop.' },
  { id: 'scurry', br: 1, col: 1, tier: 1, ic: '💨', name: 'Scurry Legs', max: 1, cost: 1, req: ['bouncy'], desc: () => 'Hold Shift while walking to scurry 60% faster.', look: 'Little dust clouds when you scurry.' },
  { id: 'wings', br: 1, col: -1, tier: 2, ic: '🦋', name: 'Moth Wings', max: 1, cost: 1, req: ['double'], desc: () => 'Hold Space while falling to glide.', look: 'Dusty moth wings, with eyes on them.' },
  { id: 'third', br: 1, col: 0, tier: 3, ic: '👁️', name: 'Third Eye', max: 1, cost: 2, req: ['wings', 'scurry'], desc: () => 'See in the dark, and sense buried socks and glitter through the ground nearby.', look: 'A third eye opens on your forehead.' },
  { id: 'snug', br: 2, col: 0, tier: 0, ic: '🛌', name: 'Snug Bones', max: 3, cost: 1, req: [], desc: (r) => `Needs drain ${10 * r}% slower.`, look: 'You feel like a warm sock.' },
  { id: 'whisper', br: 2, col: -1, tier: 1, ic: '🪑', name: 'Furniture Whisperer', max: 2, cost: 1, req: ['snug'], desc: (r) => `Furniture refills needs ${30 * r}% faster.`, look: 'Chairs sigh happily when you sit.' },
  { id: 'haggle', br: 2, col: 1, tier: 1, ic: '🧐', name: 'Haggle Goblin', max: 2, cost: 1, req: ['snug'], desc: (r) => `Workshop coin prices ${15 * r}% lower.`, look: 'A gold monocle over your button eye.' },
  { id: 'charm', br: 2, col: -1, tier: 2, ic: '💌', name: 'Critter Charm', max: 1, cost: 1, req: ['whisper'], desc: () => 'Critters ask for favors twice as often and pay 50% more.', look: 'A tiny heart floats above your hat.' },
  { id: 'grin', br: 2, col: 0, tier: 3, ic: '😁', name: 'Golden Grin', max: 1, cost: 2, req: ['charm', 'haggle'], desc: () => 'Your mood bonus never drops below ×1.00, and real-life tasks pay 25% more.', look: 'Your fang turns to gold.' },
];
const MUT_BY = Object.fromEntries(MUTATIONS.map((m) => [m.id, m]));
// Featherwick the Oracle hands out one omen per real day
const OMENS = [
  { id: 'dig', ic: '🪱', text: 'The worms are nervous today.', fx: 'Dig 25% faster today.' },
  { id: 'coin', ic: '🪙', text: 'Coins smell like you today.', fx: 'Real-life tasks pay 15% more today.' },
  { id: 'snug', ic: '🧦', text: 'Your bones are extra snug today.', fx: 'Needs drain 25% slower today.' },
  { id: 'hop', ic: '🌙', text: 'The ground is bouncy today.', fx: 'You jump higher today.' },
  { id: 'luck', ic: '🍀', text: 'Crumbs are falling upward today.', fx: '+20% bonus-drop chance today.' },
];

// ============================================================ state
let world, top, above, seed;
let muts = {}, omen = null, tremorN = 0, shake = 0;
let player, critters = [], furniture = [], eyes = [];
let inv = {}, coins = 0, xp = 0, level = 1, needs = {}, oddities = {};
let tasks = [], habits = [], requests = [];
let stats = { tasksDone: 0, focusDone: 0, focusMinutes: 0, today: todayStr(), doneToday: 0 };
let focus = null;
let gtime = 0.32, dayCount = 1;
let selected = 0, hotbarItems = [];
let running = false, muted = false;
let mining = null;
let hudDirty = true, hotbarDirty = true;
let furnRot = 0;
const furnCells = new Set();
let lampSet = new Set();

const mr = (id) => muts[id] || 0;
const omenIs = (id) => !!omen && omen.day === todayStr() && omen.id === id;
const oddFound = () => ODDITIES.filter(([, n]) => oddities[n]).length;
function mutSpent() { let t = 0; for (const m of MUTATIONS) t += mr(m.id) * m.cost; return t; }
const mutTotal = () => level + Math.floor(oddFound() / 4);
const mutPoints = () => mutTotal() - mutSpent();
const mutReqMet = (m) => m.req.every((r) => mr(r) > 0);
const canMutate = (m) => mr(m.id) < m.max && mutReqMet(m) && mutPoints() >= m.cost;
const digMult = () => (1 + 0.2 * mr('sharp')) * (omenIs('dig') ? 1.25 : 1);
const luckChance = () => 0.15 * mr('lucky') + (omenIs('luck') ? 0.2 : 0);
const reach = () => REACH + 2 * mr('arms');
const speedMult = () => 1 + 0.08 * mr('bouncy');
const jumpMult = () => 1 + 0.05 * mr('bouncy') + (omenIs('hop') ? 0.08 : 0);
const drainMult = () => (1 - 0.1 * mr('snug')) * (omenIs('snug') ? 0.75 : 1);
const furnMult = () => 1 + 0.3 * mr('whisper');
const priceOf = (r) => Math.ceil(r.coins * (1 - 0.15 * mr('haggle')));

// ============================================================ renderer / scene
const canvas = $('#game');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xffd9ec, 34, 125);
const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 1400);
let VW = 1, VH = 1;
function resize() {
  VW = window.innerWidth; VH = window.innerHeight;
  renderer.setSize(VW, VH, false);
  camera.aspect = VW / VH; camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);
resize();

const hemi = new THREE.HemisphereLight(0xb9a6ff, 0x6a4c8c, 1.6);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff2e0, 1.8);
scene.add(sun); scene.add(sun.target);
const lantern = new THREE.PointLight(0xffcf8a, 0, 9, 1.7);
scene.add(lantern);
const lampLights = Array.from({ length: 4 }, () => { const l = new THREE.PointLight(0xffc861, 0, 12, 1.5); scene.add(l); return l; });

// ---- materials
const gradTex = new THREE.DataTexture(new Uint8Array([70, 160, 255]), 3, 1, THREE.RedFormat);
gradTex.minFilter = gradTex.magFilter = THREE.NearestFilter; gradTex.needsUpdate = true;
const matCache = new Map();
function tm(color, opts) {
  const key = color + (opts ? JSON.stringify(opts) : '');
  if (!matCache.has(key)) matCache.set(key, new THREE.MeshToonMaterial({ color, gradientMap: gradTex, ...(opts || {}) }));
  return matCache.get(key);
}
const basicCache = new Map();
function bm(color, opts) {
  const key = color + (opts ? JSON.stringify(opts) : '');
  if (!basicCache.has(key)) basicCache.set(key, new THREE.MeshBasicMaterial({ color, ...(opts || {}) }));
  return basicCache.get(key);
}
const OUT_BASIC = new THREE.MeshBasicMaterial({ color: INK, side: THREE.BackSide });
const OUT_PUSH = new THREE.ShaderMaterial({
  uniforms: { t: { value: 0.03 }, color: { value: new THREE.Color(INK) } },
  vertexShader: 'uniform float t; void main(){ vec3 p = position + normal * t; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }',
  fragmentShader: 'uniform vec3 color; void main(){ gl_FragColor = vec4(color, 1.0);\n#include <colorspace_fragment>\n}',
  side: THREE.BackSide,
});
function addOutline(root, t = 0.035) {
  const meshes = [];
  root.traverse((o) => { if (o.isMesh && !o.userData.noOutline && !o.userData.isOutline) meshes.push(o); });
  for (const m of meshes) {
    const g = m.geometry, p = g.parameters || {};
    let o;
    if (g.type === 'BoxGeometry') { o = new THREE.Mesh(g, OUT_BASIC); o.scale.set(1 + 2 * t / p.width, 1 + 2 * t / p.height, 1 + 2 * t / p.depth); }
    else if (g.type === 'SphereGeometry') { o = new THREE.Mesh(g, OUT_BASIC); o.scale.setScalar(1 + t / p.radius); }
    else if (g.type === 'CylinderGeometry' || g.type === 'ConeGeometry') {
      const r = p.radius ?? Math.max(p.radiusTop, p.radiusBottom);
      o = new THREE.Mesh(g, OUT_BASIC); o.scale.set(1 + t / Math.max(r, 0.01), 1 + 2 * t / p.height, 1 + t / Math.max(r, 0.01));
    } else if (p.radius !== undefined && /hedron/.test(g.type)) { o = new THREE.Mesh(g, OUT_BASIC); o.scale.setScalar(1 + t / p.radius); }
    else { o = new THREE.Mesh(g, OUT_PUSH); }
    o.userData.isOutline = true;
    m.add(o);
  }
  return root;
}
function M(geo, mat, x = 0, y = 0, z = 0, parent) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); if (parent) parent.add(m); return m; }
// boxes come out a little hand-made: each corner nudged, the top tapered and leaned. Same build order, same wonk.
let wonkN = 0;
const box = (w, h, d) => {
  const g = new THREE.BoxGeometry(w, h, d), r = mulberry32(0x5eed + wonkN++ * 7919), p = g.attributes.position, J = {};
  const sk = [(r() - 0.5) * Math.min(0.1, h * 0.08), (r() - 0.5) * Math.min(0.08, h * 0.06)], tp = 1 - r() * 0.07;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), key = (x > 0) * 4 + (y > 0) * 2 + (z > 0), up = y > 0, k = up ? tp : 1;
    J[key] ||= [(r() - 0.5) * Math.min(0.05, w * 0.08), (r() - 0.5) * Math.min(0.05, h * 0.08), (r() - 0.5) * Math.min(0.05, d * 0.08)];
    p.setXYZ(i, x * k + J[key][0] + (up ? sk[0] : 0), y + J[key][1], z * k + J[key][2] + (up ? sk[1] : 0));
  }
  g.computeVertexNormals();
  return g;
};
// low-poly everywhere: round shapes get few segments and one normal per facet, so characters, furniture and
// sky props share the faceted look of the ground. Type and parameters are kept so addOutline still sizes the ink.
function facet(g) { const n = g.toNonIndexed(); n.type = g.type; n.parameters = g.parameters; n.computeVertexNormals(); g.dispose(); return n; }
const sph = (r, ws = 9, hs = 7) => facet(new THREE.SphereGeometry(r, Math.min(ws, 10), Math.min(hs, 7)));
const cyl = (rt, rb, h, s = 8) => facet(new THREE.CylinderGeometry(rt, rb, h, Math.min(s, 9)));
const cone = (r, h, s = 7) => facet(new THREE.ConeGeometry(r, h, Math.min(s, 8)));

function eyeball(r = 0.1, iris = 0x6b3fa0) {
  const g = new THREE.Group();
  M(sph(r), tm(0xffffff), 0, 0, 0, g);
  // iris and pupil poke just past the white's faceted surface, so they actually show
  const ir = M(sph(r * 0.58, 10, 7), tm(iris), 0, 0, r * 0.72, g); ir.scale.z = 0.5; ir.userData.noOutline = true;
  const pu = M(sph(r * 0.32, 8, 6), bm(0x14081f), 0, 0, r * 0.9, g); pu.scale.z = 0.45; pu.userData.noOutline = true;
  const hl = M(sph(r * 0.12, 6, 4), bm(0xffffff), r * 0.16, r * 0.16, r * 1.02, g); hl.userData.noOutline = true;
  g.userData.iris = ir; g.userData.pupil = pu;
  return g;
}
function buttonEye(r = 0.08) {
  const g = new THREE.Group();
  const b = M(cyl(r, r, 0.04, 14), tm(0x2b1347), 0, 0, 0, g); b.rotation.x = Math.PI / 2;
  for (const [dx, dy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const h = M(sph(r * 0.16, 6, 4), bm(0x8a6bb5), dx * r * 0.32, dy * r * 0.32, 0.025, g); h.userData.noOutline = true; }
  return g;
}
function stitches(parent, x, y, z, len, n, rotZ = 0) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.z = rotZ;
  M(box(len, 0.012, 0.012), bm(INK), 0, 0, 0, g).userData.noOutline = true;
  for (let i = 0; i < n; i++) { const s = M(box(0.012, 0.07, 0.012), bm(INK), -len / 2 + (i + 0.5) * len / n, 0, 0, g); s.rotation.z = 0.3; s.userData.noOutline = true; }
  parent.add(g);
  return g;
}

// ============================================================ world
const I = (x, y, z) => x + SX * (z + SZ * y);
const inBounds = (x, y, z) => x >= 0 && x < SX && z >= 0 && z < SZ && y >= 0 && y < SY;
function getB(x, y, z) { if (y < 0) return B.BEDROCK; if (!inBounds(x, y, z)) return B.AIR; return world[I(x, y, z)]; }
function opaque(x, y, z) { const b = getB(x, y, z); return b !== B.AIR && b !== B.DECO; }
function solidAt(x, y, z) {
  if (x < 0 || x >= SX || z < 0 || z >= SZ || y < 0) return true;
  if (y >= SY) return false;
  const i = I(x, y, z), b = world[i];
  if (b !== B.AIR && b !== B.DECO) return true;
  return furnCells.has(i);
}
function recomputeTop(x, z) {
  let y = SY - 1;
  while (y > 0 && !opaque(x, y, z)) y--;
  top[x + SX * z] = y;
  // count of opaque cells above each cell in this column (capped) -> soft sky occlusion
  // gap = distance to the nearest overhang, so far-below cells get a soft shadow, close ceilings get dark
  let n = 0, gap = 0;
  for (let yy = SY - 1; yy >= 0; yy--) {
    gap++;
    const f = gap <= 4 ? 1 : Math.max(0.3, 1 - (gap - 4) * 0.07);
    above[I(x, yy, z)] = Math.min(255, Math.round(n * f * 10));
    if (opaque(x, yy, z)) { n++; gap = 0; }
  }
}

function genWorld(s) {
  seed = s;
  const rnd = mulberry32(s);
  world = new Uint8Array(SX * SY * SZ);
  top = new Int8Array(SX * SZ);
  above = new Uint8Array(SX * SY * SZ);
  eyes = [];
  const H = new Int16Array(SX * SZ);
  for (let x = 0; x < SX; x++) for (let z = 0; z < SZ; z++) {
    const n = vnoise2(x / 30, z / 30, s) * 0.6 + vnoise2(x / 13, z / 13, s + 1) * 0.3 + vnoise2(x / 6, z / 6, s + 2) * 0.1;
    let h = 13 + n * 17;
    const d = Math.hypot(x - SPAWN.x, z - SPAWN.z);
    if (d < 13) h = lerp(SPAWN.h, h, clamp((d - 7) / 6, 0, 1));
    H[x + SX * z] = Math.round(h);
  }
  for (let x = 0; x < SX; x++) for (let z = 0; z < SZ; z++) {
    const h = H[x + SX * z];
    const dirtDepth = 3 + Math.floor(vnoise2(x / 7, z / 7, s + 9) * 3);
    for (let y = 0; y <= h; y++) {
      const depth = h - y;
      let b;
      if (y === 0) b = B.BEDROCK;
      else if (depth === 0) b = B.GRASS;
      else if (depth < dirtDepth) b = B.DIRT;
      else b = depth > 11 + vnoise3(x / 8, y / 8, z / 8, s + 6) * 5 ? B.GOO : B.STONE;
      if (y > 0 && depth > 2) {
        const n1 = vnoise3(x / 12, y / 9, z / 12, s + 11), n2 = vnoise3(x / 12, y / 9, z / 12, s + 12);
        const tunnel = Math.abs(n1 - 0.5) < 0.06 && Math.abs(n2 - 0.5) < 0.06;
        const cavern = depth > 6 && vnoise3(x / 9, y / 7, z / 9, s + 13) > 0.74;
        const nearSpawn = Math.hypot(x - SPAWN.x, z - SPAWN.z) < 9 && depth < 6;
        if ((tunnel || cavern) && !nearSpawn) b = B.AIR;
      }
      if (b === B.STONE || b === B.GOO) {
        if (depth > 4 && vnoise3(x / 2.6, y / 2.6, z / 2.6, s + 4) > 0.8) b = B.SOCK;
        else if (depth > 9 && vnoise3(x / 2.4, y / 2.4, z / 2.4, s + 5) > 0.82) b = B.GLITTER;
      }
      world[I(x, y, z)] = b;
    }
  }
  // trees
  const trees = [];
  for (let tries = 0; tries < 900 && trees.length < 30; tries++) {
    const x = 4 + Math.floor(rnd() * (SX - 8)), z = 4 + Math.floor(rnd() * (SZ - 8));
    if (Math.hypot(x - SPAWN.x, z - SPAWN.z) < 11) continue;
    if (trees.some((t) => Math.hypot(t[0] - x, t[1] - z) < 7)) continue;
    const gy = H[x + SX * z];
    if (getB(x, gy, z) !== B.GRASS) continue;
    trees.push([x, z]);
    if (rnd() < 0.18) { // candy lollipop tree
      const hgt = 4 + Math.floor(rnd() * 3);
      for (let y = gy + 1; y <= gy + hgt; y++) world[I(x, y, z)] = B.STEM;
      const cy = gy + hgt + 2;
      for (let dx = -2; dx <= 2; dx++) for (let dy = -2; dy <= 2; dy++) for (let dz = -2; dz <= 2; dz++)
        if (dx * dx + dy * dy + dz * dz <= 5 && inBounds(x + dx, cy + dy, z + dz)) world[I(x + dx, cy + dy, z + dz)] = B.CANDY;
      continue;
    }
    const big = rnd() < 0.35;
    const hgt = (big ? 7 : 4) + Math.floor(rnd() * 3);
    for (let y = gy + 1; y <= gy + hgt; y++) world[I(x, y, z)] = B.STEM;
    const capB = rnd() < 0.55 ? B.CAP : B.CAPB;
    const R = big ? 3 : 2;
    const ty = gy + hgt + 1;
    for (let layer = 0; layer <= R; layer++) {
      const r = R - layer + (layer === 0 ? 0.5 : 0);
      for (let dx = -R; dx <= R; dx++) for (let dz = -R; dz <= R; dz++)
        if (dx * dx + dz * dz <= r * r + 0.6 && inBounds(x + dx, ty + layer, z + dz)) world[I(x + dx, ty + layer, z + dz)] = capB;
    }
    if (rnd() < 0.75) {
      const [nx, nz] = pick([[1, 0], [-1, 0], [0, 1], [0, -1]]);
      eyes.push({ x: x + nx * R, y: ty, z: z + nz * R, nx, nz, big });
    }
  }
  // flowers & creepy sprouts
  for (let x = 1; x < SX - 1; x++) for (let z = 1; z < SZ - 1; z++) {
    const h = H[x + SX * z];
    if (getB(x, h, z) !== B.GRASS || getB(x, h + 1, z) !== B.AIR) continue;
    if (Math.hypot(x - SPAWN.x, z - SPAWN.z) < 5) continue;
    if (hash3(x, 0, z, s + 21) < 0.11) world[I(x, h + 1, z)] = B.DECO;
  }
  // crystals and glow caps on cave floors
  for (let x = 1; x < SX - 1; x++) for (let z = 1; z < SZ - 1; z++) {
    const h = H[x + SX * z];
    for (let y = 1; y < h - 4; y++) {
      const b = world[I(x, y, z)];
      if (b !== B.STONE && b !== B.GOO && b !== B.DIRT) continue;
      if (world[I(x, y + 1, z)] !== B.AIR) continue;
      if (hash3(x, y, z, s + 22) < 0.07) world[I(x, y + 1, z)] = B.DECO;
    }
  }
  // floating cheese islands
  for (let i = 0; i < 7; i++) {
    const cx = 10 + Math.floor(rnd() * (SX - 20)), cz = 10 + Math.floor(rnd() * (SZ - 20)), cy = 36 + Math.floor(rnd() * 5);
    const rx = 3 + rnd() * 2.5, rz = 3 + rnd() * 2.5, ry = 1.6 + rnd();
    for (let dx = -6; dx <= 6; dx++) for (let dz = -6; dz <= 6; dz++) for (let dy = -4; dy <= 1; dy++) {
      const e = (dx * dx) / (rx * rx) + (dz * dz) / (rz * rz) + (dy * dy) / (ry * ry) * (dy > 0 ? 4 : 1);
      if (e <= 1 && inBounds(cx + dx, cy + dy, cz + dz)) world[I(cx + dx, cy + dy, cz + dz)] = B.CHEESE;
    }
    if (inBounds(cx, cy + 1, cz)) world[I(cx, cy + 1, cz)] = B.LAMP;
  }
  for (let x = 0; x < SX; x++) for (let z = 0; z < SZ; z++) recomputeTop(x, z);
}

// ============================================================ meshing
const FACES = [
  { d: [-1, 0, 0], r: [[0, 1, 0], [0, 0, 0], [0, 0, 1], [0, 1, 1]], a: 0, t1: 2, t2: 1, shade: 0.8 },
  { d: [1, 0, 0],  r: [[1, 1, 1], [1, 0, 1], [1, 0, 0], [1, 1, 0]], a: 0, t1: 2, t2: 1, shade: 0.8 },
  { d: [0, -1, 0], r: [[1, 0, 1], [0, 0, 1], [0, 0, 0], [1, 0, 0]], a: 1, t1: 0, t2: 2, shade: 0.55 },
  { d: [0, 1, 0],  r: [[0, 1, 1], [1, 1, 1], [1, 1, 0], [0, 1, 0]], a: 1, t1: 0, t2: 2, shade: 1 },
  { d: [0, 0, -1], r: [[1, 0, 0], [0, 0, 0], [0, 1, 0], [1, 1, 0]], a: 2, t1: 0, t2: 1, shade: 0.7 },
  { d: [0, 0, 1],  r: [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]], a: 2, t1: 0, t2: 1, shade: 0.9 },
];
const AOV = [0.55, 0.72, 0.86, 1];
const LIN = {};
function lin(hex) { if (!LIN[hex]) { const c = new THREE.Color(hex); LIN[hex] = [c.r, c.g, c.b]; } return LIN[hex]; }

class Buf {
  constructor() { this.p = []; this.n = []; this.c = []; }
  vert(p, n, c) { this.p.push(p[0], p[1], p[2]); this.n.push(n[0], n[1], n[2]); this.c.push(c[0], c[1], c[2]); }
  // pts in ring order; cols per vertex; diag selects split
  quad(pts, n, cols, diag = 0) {
    const t = diag ? [1, 2, 3, 1, 3, 0] : [0, 1, 2, 0, 2, 3];
    for (const k of t) this.vert(pts[k], n, cols[k]);
  }
  // triangle wound so it faces along n
  triN(a, b, c, n, col) {
    const cr = triNormal(a, b, c);
    if (cr[0] * n[0] + cr[1] * n[1] + cr[2] * n[2] < 0) [b, c] = [c, b];
    this.vert(a, n, col); this.vert(b, n, col); this.vert(c, n, col);
  }
  // faceted crystal: a lopsided pointy prism, each facet shaded by a fake light so it reads on unlit (glow) material
  gem(cx, by, cz, r, h, lx, lz, hex, sides, rot) {
    const ring = (y, rr) => Array.from({ length: sides }, (_, i) => { const a = rot + (i / sides) * Math.PI * 2, k = y / h; return [cx + Math.cos(a) * rr + lx * k, by + y, cz + Math.sin(a) * rr + lz * k]; });
    const r0 = ring(0, r * 0.62), r1 = ring(h * 0.68, r), tip = [cx + lx, by + h, cz + lz];
    const ctr = [cx + lx * 0.4, by + h * 0.4, cz + lz * 0.4];
    const base = lin(hex);
    const face = (a, b, c) => {
      let n = triNormal(a, b, c);
      const m = [(a[0] + b[0] + c[0]) / 3 - ctr[0], (a[1] + b[1] + c[1]) / 3 - ctr[1], (a[2] + b[2] + c[2]) / 3 - ctr[2]];
      if (n[0] * m[0] + n[1] * m[1] + n[2] * m[2] < 0) { [b, c] = [c, b]; n = [-n[0], -n[1], -n[2]]; }
      const k = 0.5 + 0.55 * Math.max(0, n[0] * 0.45 + n[1] * 0.75 + n[2] * 0.48);
      const col = [Math.min(1, base[0] * k + 0.04), Math.min(1, base[1] * k + 0.04), Math.min(1, base[2] * k + 0.04)];
      this.vert(a, n, col); this.vert(b, n, col); this.vert(c, n, col);
    };
    for (let i = 0; i < sides; i++) {
      const j = (i + 1) % sides;
      face(r0[i], r0[j], r1[j]); face(r0[i], r1[j], r1[i]);
      face(r1[i], r1[j], tip);
    }
  }
  // one facet wound to face away from `out` point; fake = shade by a made-up light (for the unlit glow material)
  fface(a, b, c, o, col, fake) {
    let n = triNormal(a, b, c);
    const m = [(a[0] + b[0] + c[0]) / 3 - o[0], (a[1] + b[1] + c[1]) / 3 - o[1], (a[2] + b[2] + c[2]) / 3 - o[2]];
    if (n[0] * m[0] + n[1] * m[1] + n[2] * m[2] < 0) { [b, c] = [c, b]; n = [-n[0], -n[1], -n[2]]; }
    let cc = col;
    if (fake) { const k = 0.5 + 0.55 * Math.max(0, n[0] * 0.45 + n[1] * 0.75 + n[2] * 0.48); cc = [Math.min(1, col[0] * k + 0.04), Math.min(1, col[1] * k + 0.04), Math.min(1, col[2] * k + 0.04)]; }
    this.vert(a, n, cc); this.vert(b, n, cc); this.vert(c, n, cc);
  }
  // a stack of horizontal rings [x, y, z, r, turn] joined into one faceted solid: stalks, tentacles, candles,
  // caps, balls. A ring with r = 0 is a point. Ends with r > 0 get a flat cap.
  stack(rings, sides, rot, col, fake = false) {
    const R = rings.map(([x, y, z, r, tw = 0]) => Array.from({ length: sides }, (_, i) => { const a = rot + tw + (i / sides) * Math.PI * 2; return [x + Math.cos(a) * r, y, z + Math.sin(a) * r]; }));
    for (let k = 0; k + 1 < rings.length; k++) {
      const A = R[k], Bq = R[k + 1], o = [(rings[k][0] + rings[k + 1][0]) / 2, (rings[k][1] + rings[k + 1][1]) / 2, (rings[k][2] + rings[k + 1][2]) / 2];
      for (let i = 0; i < sides; i++) {
        const j = (i + 1) % sides;
        if (rings[k][3] > 0) this.fface(A[i], A[j], Bq[j], o, col, fake);
        if (rings[k + 1][3] > 0) this.fface(A[i], Bq[j], Bq[i], o, col, fake);
      }
    }
    for (const k of [0, rings.length - 1]) {
      if (rings[k][3] <= 0) continue;
      const c = rings[k], o = [c[0], c[1] + (k ? -1 : 1), c[2]];
      for (let i = 0; i < sides; i++) this.fface([c[0], c[1], c[2]], R[k][i], R[k][(i + 1) % sides], o, col, fake);
    }
  }
  // a lumpy low-poly ball (two staggered rings and two poles)
  ball(cx, cy, cz, r, col, fake = false, sy = 1, rot = 0) {
    this.stack([[cx, cy - r * sy, cz, 0], [cx, cy - r * 0.42 * sy, cz, r * 0.9], [cx, cy + r * 0.42 * sy, cz, r * 0.9, Math.PI / 5], [cx, cy + r * sy, cz, 0]], 5, rot, col, fake);
  }
  // a flat polygon facing `dir` (iris, pupil, carvings)
  disc(c, dir, r, sides, col, rot = 0) {
    const up = Math.abs(dir[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
    const u = triNormal([0, 0, 0], dir, up), v = triNormal([0, 0, 0], u, dir);
    const P = Array.from({ length: sides }, (_, i) => { const a = rot + (i / sides) * Math.PI * 2, ca = Math.cos(a) * r, sa = Math.sin(a) * r; return [c[0] + u[0] * ca + v[0] * sa, c[1] + u[1] * ca + v[1] * sa, c[2] + u[2] * ca + v[2] * sa]; });
    const o = [c[0] - dir[0], c[1] - dir[1], c[2] - dir[2]];
    for (let i = 0; i < sides; i++) this.fface(c, P[i], P[(i + 1) % sides], o, col, false);
  }
  // a convex 2D profile (x, y) extruded by depth d, placed with tf(local point) -> world point
  slab(profile, d, tf, col) {
    const F = profile.map(([x, y]) => tf([x, y, d / 2])), Bk = profile.map(([x, y]) => tf([x, y, -d / 2]));
    let mx = 0, my = 0; for (const [x, y] of profile) { mx += x; my += y; } mx /= profile.length; my /= profile.length;
    const o = tf([mx, my, 0]), cf = tf([mx, my, d / 2]), cb = tf([mx, my, -d / 2]);
    for (let i = 0; i < profile.length; i++) {
      const j = (i + 1) % profile.length;
      this.fface(cf, F[i], F[j], o, col, false); this.fface(cb, Bk[i], Bk[j], o, col, false);
      this.fface(F[i], F[j], Bk[j], o, col, false); this.fface(F[i], Bk[j], Bk[i], o, col, false);
    }
  }
  boxAt(cx, cy, cz, sx, sy, sz, col, shadeIt = false) {
    const hx = sx / 2, hy = sy / 2, hz = sz / 2;
    for (const f of FACES) {
      const pts = f.r.map((c) => [cx + (c[0] ? hx : -hx), cy + (c[1] ? hy : -hy), cz + (c[2] ? hz : -hz)]);
      const cc = shadeIt ? col.map((v) => v * f.shade) : col;
      this.quad(pts, f.d, [cc, cc, cc, cc]);
    }
  }
  geometry() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    g.computeBoundingSphere();
    return g;
  }
}
function triNormal(a, b, c) {
  const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
  const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
  const l = Math.hypot(n[0], n[1], n[2]) || 1;
  return [n[0] / l, n[1] / l, n[2] / l];
}
// ---- the faceted look: every lattice corner gets its own fixed wobble. Neighbouring blocks share corners, so the
// ground stays watertight, but no edge is straight and flat shading turns every quad into two hand-cut facets.
// Collision, digging and placing still use the plain grid.
const JXZ = 0.17, JY = 0.1;
function jitP(X, Y, Z) {
  return [X + (hash3(X, Y, Z, 101) - 0.5) * 2 * JXZ, Y + (hash3(X, Y, Z, 102) - 0.5) * 2 * JY, Z + (hash3(X, Y, Z, 103) - 0.5) * 2 * JXZ];
}
for (const f of FACES) f.uv = f.r.map((c) => [c[f.t1], c[f.t2]]);
function clipHalf(poly, g) {
  const out = [];
  for (let i = 0; i < poly.length; i++) {
    const p = poly[i], q = poly[(i + 1) % poly.length], gp = g(p), gq = g(q);
    if (gp >= 0) out.push(p);
    if ((gp >= 0) !== (gq >= 0)) { const t = gp / (gp - gq); out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); }
  }
  return out;
}
// paint a small rectangle (u,v in 0..1 face space) onto a wobbly face: split it along the quad's fold so each
// piece lies exactly on its facet, then lift it a hair along that facet's normal
function insetW(buf, P, f, diag, u0, v0, u1, v1, col, eps = 0.01) {
  const UV = f.uv, ia = diag ? 1 : 0, ib = diag ? 3 : 2, A = UV[ia], Bp = UV[ib];
  const side = (p) => (Bp[0] - A[0]) * (p[1] - A[1]) - (Bp[1] - A[1]) * (p[0] - A[0]);
  const rect = [[u0, v0], [u1, v0], [u1, v1], [u0, v1]];
  for (const T of diag ? [[1, 2, 3], [1, 3, 0]] : [[0, 1, 2], [0, 2, 3]]) {
    const other = T.find((k) => k !== ia && k !== ib), sg = Math.sign(side(UV[other]));
    const poly = clipHalf(rect, (p) => side(p) * sg);
    if (poly.length < 3) continue;
    const [a, b, c] = T.map((k) => UV[k]), [pa, pb, pc] = T.map((k) => P[k]);
    let n = triNormal(pa, pb, pc); if (n[0] * f.d[0] + n[1] * f.d[1] + n[2] * f.d[2] < 0) n = [-n[0], -n[1], -n[2]];
    const den = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1]);
    const map = (p) => {
      const w1 = ((p[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (p[1] - a[1])) / den;
      const w2 = ((b[0] - a[0]) * (p[1] - a[1]) - (p[0] - a[0]) * (b[1] - a[1])) / den, w0 = 1 - w1 - w2;
      return [0, 1, 2].map((i) => pa[i] * w0 + pb[i] * w1 + pc[i] * w2 + n[i] * eps);
    };
    const pts = poly.map(map);
    for (let i = 1; i < pts.length - 1; i++) buf.triN(pts[0], pts[i], pts[i + 1], n, col);
  }
}
// ---- three little ecosystems, by a slow noise over the map: Mint Fizz Meadow, Lilac Hush, Crystal Glade
const BIOME_GRASS = [0x6dffae, 0xb183ff, 0x3fe3d2];
let biomeMap = null, biomeSeed = -1;
function biomeAt(x, z) {
  if (biomeSeed !== seed) {
    biomeSeed = seed; biomeMap = new Uint8Array(SX * SZ);
    for (let xx = 0; xx < SX; xx++) for (let zz = 0; zz < SZ; zz++) {
      const n = vnoise2(xx / 34, zz / 34, seed + 40) * 0.86 + vnoise2(xx / 11, zz / 11, seed + 41) * 0.14;
      biomeMap[xx + SX * zz] = n < 0.43 ? 0 : n < 0.57 ? 1 : 2;
    }
  }
  return biomeMap[clamp(x, 0, SX - 1) + SX * clamp(z, 0, SZ - 1)];
}
function caveF(x, y, z) {
  if (x < 0 || x >= SX || z < 0 || z >= SZ || y >= SY || y < 0) return 1;
  const n = above[I(x, y, z)];
  return n ? clamp(1 - n * 0.012, 0.2, 0.92) : 1;
}
const mul = (c, k) => [c[0] * k, c[1] * k, c[2] * k];

const opMat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
const glowMat = new THREE.MeshBasicMaterial({ vertexColors: true });
const chunks = [];
for (let cx = 0; cx < NCX; cx++) { chunks[cx] = []; for (let cz = 0; cz < NCZ; cz++) chunks[cx][cz] = { mesh: null, glow: null, dirty: true }; }

// ---- terrain look: natural blocks are drawn as one continuous low-poly skin (a "surface net") laid over the
// block grid, so steps turn into faceted slopes and caps into lumpy domes. Built blocks (planks, bricks, jars)
// keep a chunky wonky-box look. Digging, placing and collision still use the plain grid underneath.
const NAT = new Uint8Array(32), BOXY = new Uint8Array(32);
for (const b of [B.GRASS, B.DIRT, B.STONE, B.STEM, B.CAP, B.SOCK, B.GLITTER, B.CHEESE, B.BEDROCK, B.CAPB, B.GOO, B.CANDY]) NAT[b] = 1;
for (const b of [B.PLANK, B.BRICK, B.LAMP]) BOXY[b] = 1;
function natAt(x, y, z) { if (y < 0) return 1; if (y >= SY || x < 0 || x >= SX || z < 0 || z >= SZ) return 0; return NAT[world[I(x, y, z)]]; }
function boxyAt(x, y, z) { return inBounds(x, y, z) && BOXY[world[I(x, y, z)]] === 1; }
let netCache = new Map();
// the skin's vertex for the cell whose 8 corners are voxels (cx..cx+1, cy..cy+1, cz..cz+1): the average of the
// edge crossings, plus a fixed wobble. Returns [x, y, z, solid corner count].
function netV(cx, cy, cz) {
  const key = (cx + 2) + 128 * ((cz + 2) + 128 * (cy + 2));
  let v = netCache.get(key);
  if (!v) { v = netVRaw(cx, cy, cz); netCache.set(key, v); }
  return v;
}
function netVRaw(cx, cy, cz) {
  const c = [];
  let n = 0;
  for (let k = 0; k < 8; k++) { const s = natAt(cx + (k & 1), cy + ((k >> 1) & 1), cz + (k >> 2)); c.push(s); n += s; }
  let sx = 0, sy = 0, sz = 0, m = 0;
  for (let j = 0; j < 2; j++) for (let k = 0; k < 2; k++) {
    if (c[0 | j << 1 | k << 2] !== c[1 | j << 1 | k << 2]) { sx += cx + 1; sy += cy + j + 0.5; sz += cz + k + 0.5; m++; }
    if (c[j | 0 | k << 2] !== c[j | 2 | k << 2]) { sx += cx + j + 0.5; sy += cy + 1; sz += cz + k + 0.5; m++; }
    if (c[j | k << 1] !== c[j | k << 1 | 4]) { sx += cx + j + 0.5; sy += cy + k + 0.5; sz += cz + 1; m++; }
  }
  if (!m) { sx = cx + 1; sy = cy + 1; sz = cz + 1; m = 1; }
  return [sx / m + (hash3(cx, cy, cz, 201) - 0.5) * 0.26, sy / m + (hash3(cx, cy, cz, 202) - 0.5) * 0.16, sz / m + (hash3(cx, cy, cz, 203) - 0.5) * 0.26, n];
}
// the height of the ground skin under (px, pz) for feet at height fy, blended from the four nearest skin vertices,
// with its slope. null when the feet aren't on natural ground (planks, jars, furniture).
const _skin = { h: 0, gx: 0, gz: 0 };
function skinHeight(px, pz, fy) {
  const by = Math.round(fy) - 1;
  // natural ground somewhere under the footprint (right after a step-up the centre is still over the lower floor)
  let nat = false;
  for (const [ox, oz] of [[0, 0], [-0.3, -0.3], [0.3, -0.3], [-0.3, 0.3], [0.3, 0.3]]) {
    const bx = Math.floor(px + ox), bz = Math.floor(pz + oz);
    if (boxyAt(bx, by, bz) || (inBounds(bx, by, bz) && furnCells.has(I(bx, by, bz)))) return null;
    if (natAt(bx, by, bz)) nat = true;
  }
  if (!nat) return null;
  const X0 = Math.floor(px), Z0 = Math.floor(pz), fx = px - X0, fz = pz - Z0, H = [];
  for (const [dx, dz] of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
    let h = fy;
    for (let cy = by + 1; cy >= by - 1; cy--) { const v = netVRaw(X0 - 1 + dx, cy, Z0 - 1 + dz); if (v[3] > 0 && v[3] < 8) { h = v[1]; break; } }
    H.push(h);
  }
  const a = H[0] + (H[1] - H[0]) * fx, b = H[2] + (H[3] - H[2]) * fx;
  _skin.h = a + (b - a) * fz;
  _skin.gx = (H[1] - H[0]) * (1 - fz) + (H[3] - H[2]) * fz; _skin.gz = b - a;
  return _skin;
}
// ease an entity's drawn height toward the skin under it (or back to its true height in the air / on boxes)
function groundOffset(e, dt, fly = false) {
  const sk = !fly && e.onGround ? skinHeight(e.x, e.z, e.y) : null;
  const want = sk ? clamp(sk.h - e.y, -0.7, 0.7) : 0;
  e.gOff = (e.gOff || 0) + (want - (e.gOff || 0)) * Math.min(1, dt * 16);
  return sk;
}
// a concave corner (many solid neighbours) is darker, a convex one a touch brighter: soft AO for free
const netAO = (n) => clamp(1 + (4 - n) * 0.085, 0.62, 1.1);
const AXES = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
// which 4 cells surround the edge between voxel p and p+axis, in ring order
const RING = [
  [[0, -1, -1], [0, 0, -1], [0, 0, 0], [0, -1, 0]],
  [[-1, 0, -1], [0, 0, -1], [0, 0, 0], [-1, 0, 0]],
  [[-1, -1, 0], [0, -1, 0], [0, 0, 0], [-1, 0, 0]],
];
function natFaceColor(b, x, y, z, ax, up) {
  const h = hash3(x * 3 + ax, y, z * 3 - ax, 77 + (up ? 1 : 0));
  switch (b) {
    case B.GRASS: return [BIOME_GRASS[biomeAt(x, z)], h < 0.08 ? 1.12 : 1];
    case B.CAP: return [h < 0.24 ? 0xfff2f8 : 0xe8445f, 1];
    case B.CAPB: return [h < 0.24 ? 0xfff2f8 : 0x8a6bff, 1];
    case B.CHEESE: return [h < 0.22 ? 0xf2b630 : 0xffd84a, 1];
    case B.CANDY: return [h < 0.4 ? 0xfff0f8 : 0xff6fb5, 1];
    case B.SOCK: return [h < 0.25 ? 0xff6fb5 : h < 0.45 ? 0xffe066 : BLOCKS[b].c, 1];
    case B.GLITTER: return [h < 0.38 ? -1 : BLOCKS[b].c, 1];
    default: return [BLOCKS[b].c, 1];
  }
}
const SPARKLE = [0xffffff, 0xffe066, 0x7bffb2, 0xff9de2, 0x8fe3ff];
function buildNet(op, gl, x0, z0) {
  const xs = x0 === 0 ? -1 : x0, zs = z0 === 0 ? -1 : z0;
  for (let ax = 0; ax < 3; ax++) {
    const e = AXES[ax], ring = RING[ax];
    for (let y = 0; y < SY; y++) for (let z = ax === 2 ? zs : z0; z < z0 + CS; z++) for (let x = ax === 0 ? xs : x0; x < x0 + CS; x++) {
      const sp = natAt(x, y, z), sq = natAt(x + e[0], y + e[1], z + e[2]);
      if (sp === sq) continue;
      const [bx, by, bz] = sp ? [x, y, z] : [x + e[0], y + e[1], z + e[2]];
      const [ex, ey, ez] = sp ? [x + e[0], y + e[1], z + e[2]] : [x, y, z];
      const b = by < 0 ? B.BEDROCK : world[I(bx, by, bz)];
      const dir = sp ? 1 : -1;
      const V = ring.map((o) => netV(x + o[0], y + o[1], z + o[2]));
      let P = V.map((v) => [v[0], v[1], v[2]]), N = V.map((v) => v[3]);
      const cr = triNormal(P[0], P[1], P[2]);
      if (cr[ax] * dir < 0) { P = [P[0], P[3], P[2], P[1]]; N = [N[0], N[3], N[2], N[1]]; }
      const nrm = [e[0] * dir, e[1] * dir, e[2] * dir];
      const cave = caveF(ex, ey, ez);
      const vary = 0.92 + hash3(bx, by, bz, 7) * 0.14;
      const [hex, k] = natFaceColor(b, bx, by, bz, ax, ax === 1 && dir > 0);
      const diag = netAO(N[0]) + netAO(N[2]) < netAO(N[1]) + netAO(N[3]) ? 0 : 1;
      if (hex === -1) { // glitter facet: glows
        const sc = lin(SPARKLE[Math.floor(hash3(bx, by + ax, bz, 78) * 5)]);
        gl.quad(P, nrm, [sc, sc, sc, sc], diag);
      } else {
        const base = mul(lin(hex), vary * k);
        op.quad(P, nrm, N.map((n) => mul(base, netAO(n) * cave)), diag);
      }
    }
  }
}

function buildChunk(cx, cz) {
  const op = new Buf(), gl = new Buf();
  const x0 = cx * CS, z0 = cz * CS;
  netCache = new Map();
  buildNet(op, gl, x0, z0);
  for (let y = 0; y < SY; y++) for (let z = z0; z < z0 + CS; z++) for (let x = x0; x < x0 + CS; x++) {
    const b = world[I(x, y, z)];
    if (b === B.AIR) continue;
    if (b === B.DECO) { buildDeco(op, gl, x, y, z); continue; }
    if (!BOXY[b]) continue; // natural blocks were drawn by the skin above
    const def = BLOCKS[b];
    const vary = 0.9 + hash3(x, y, z, 7) * 0.18;
    const base = mul(lin(def.c), vary);
    for (let fi = 0; fi < 6; fi++) {
      const f = FACES[fi];
      const nx = x + f.d[0], ny = y + f.d[1], nz = z + f.d[2];
      if (boxyAt(nx, ny, nz) || (fi === 2 && natAt(nx, ny, nz))) continue;
      const cave = caveF(nx, ny, nz);
      // AO per ring corner
      const ao = [0, 0, 0, 0];
      for (let k = 0; k < 4; k++) {
        const c = f.r[k];
        const o1 = [0, 0, 0], o2 = [0, 0, 0];
        const ta = [0, 1, 2].filter((a) => a !== f.a);
        o1[ta[0]] = c[ta[0]] ? 1 : -1; o2[ta[1]] = c[ta[1]] ? 1 : -1;
        const s1 = opaque(nx + o1[0], ny + o1[1], nz + o1[2]) ? 1 : 0;
        const s2 = opaque(nx + o2[0], ny + o2[1], nz + o2[2]) ? 1 : 0;
        const cc = opaque(nx + o1[0] + o2[0], ny + o1[1] + o2[1], nz + o1[2] + o2[2]) ? 1 : 0;
        ao[k] = s1 && s2 ? 0 : 3 - (s1 + s2 + cc);
      }
      const diag = ao[0] + ao[2] > ao[1] + ao[3] ? 0 : 1;
      const pts = f.r.map((c) => jitP(x + c[0], y + c[1], z + c[2]));
      const ins = (buf, u0, v0, u1, v1, col) => insetW(buf, pts, f, diag, u0, v0, u1, v1, col);
      const isGlow = b === B.LAMP;
      let fc = base;
      const grassC = b === B.GRASS ? lin(BIOME_GRASS[biomeAt(x, z)]) : null;
      if (b === B.GRASS && fi === 3) fc = mul(grassC, vary);
      if (b === B.BRICK && (hash3(x, y, z, fi) < 0.5)) fc = mul(lin(0xfff0f8), vary);
      if (isGlow) {
        const lc = fi === 3 ? lin(0x9a5a2a) : lin(0xffd36b);
        gl.quad(pts, f.d, ao.map((a) => mul(lc, AOV[a] * f.shade)), diag);
      } else {
        op.quad(pts, f.d, ao.map((a) => mul(fc, AOV[a] * cave)), diag);
      }
      const avgAO = (AOV[ao[0]] + AOV[ao[1]] + AOV[ao[2]] + AOV[ao[3]]) / 4;
      const k = avgAO * cave;
      const h = (n) => hash3(x * 3 + fi, y * 5 + n, z * 7, 31 + n);
      // decorations on faces
      if (b === B.GRASS && f.a !== 1) {
        const g = mul(grassC, vary * k);
        ins(op, 0, 0.74, 1, 1, g);
        for (let i = 0; i < 2; i++) if (h(i) < 0.6) { const u = 0.1 + h(i + 5) * 0.7; ins(op, u, 0.48 + h(i + 9) * 0.2, u + 0.14, 0.75, g); }
      } else if ((b === B.CAP || b === B.CAPB) && fi !== 2) {
        if (h(0) < 0.55) { const s = 0.25 + h(1) * 0.2, u = 0.1 + h(2) * (0.8 - s), v = 0.1 + h(3) * (0.8 - s); ins(op, u, v, u + s, v + s, mul(lin(0xfff6fb), k)); }
      } else if (b === B.SOCK) {
        for (let i = 0; i < 2; i++) {
          const col = mul(lin(i ? 0xffe066 : 0xff6fb5), k), u = 0.12 + i * 0.42 + h(i) * 0.08, v = 0.2 + h(i + 2) * 0.35;
          ins(op, u, v + 0.12, u + 0.14, v + 0.42, col);
          ins(op, u, v, u + 0.3, v + 0.13, col);
        }
      } else if (b === B.GLITTER) {
        for (let i = 0; i < 4; i++) { const u = 0.1 + h(i) * 0.7, v = 0.1 + h(i + 4) * 0.7, s = 0.1 + h(i + 8) * 0.1; ins(gl, u, v, u + s, v + s, lin([0xffffff, 0xffe066, 0x7bffb2, 0xff9de2, 0x8fe3ff][Math.floor(h(i + 12) * 5)])); }
      } else if (b === B.LAMP && f.a !== 1) {
        const dk = mul(lin(0x5a2a10), 1);
        ins(op, 0.22, 0.55, 0.38, 0.72, dk); ins(op, 0.62, 0.55, 0.78, 0.72, dk);
        ins(op, 0.3, 0.25, 0.7, 0.38, dk);
        ins(op, 0.0, 0.9, 1, 1, mul(lin(0x9a5a2a), k));
      } else if (b === B.PLANK) {
        const dk = mul(lin(0x8a5a3a), k * vary);
        if (f.a === 1) { ins(op, 0, 0.32, 1, 0.37, dk); ins(op, 0, 0.65, 1, 0.7, dk); }
        else { ins(op, 0, 0.47, 1, 0.53, dk); ins(op, 0.15 + h(1) * 0.2, 0.75, 0.22 + h(1) * 0.2, 0.82, dk); ins(op, 0.6 + h(2) * 0.2, 0.18, 0.67 + h(2) * 0.2, 0.25, dk); }
      } else if (b === B.STEM && f.a !== 1 && h(0) < 0.6) {
        const u = 0.15 + h(1) * 0.6, v = 0.1 + h(2) * 0.7;
        ins(op, u, v, u + 0.1, v + 0.25, mul(lin(0xd9cbb0), k));
      } else if (b === B.CHEESE && fi !== 2 && h(0) < 0.5) {
        const s = 0.15 + h(1) * 0.2, u = 0.1 + h(2) * 0.6, v = 0.1 + h(3) * 0.6;
        ins(op, u, v, u + s, v + s, mul(lin(0xf2c230), k));
      }
    }
  }
  const ch = chunks[cx][cz];
  for (const key of ['mesh', 'glow']) if (ch[key]) { scene.remove(ch[key]); ch[key].geometry.dispose(); ch[key] = null; }
  if (op.p.length) { ch.mesh = new THREE.Mesh(op.geometry(), opMat); scene.add(ch.mesh); }
  if (gl.p.length) { ch.glow = new THREE.Mesh(gl.geometry(), glowMat); scene.add(ch.glow); }
  ch.dirty = false;
}

// which decoration a DECO block shows depends on where it is: caves grow crystals and glow caps, each ecosystem has its
// own mix. Worked out at mesh time, so old saves get the new look too.
const DECO_MIX = [
  [0, 0, 2, 4, 4, 0, 5],    // Mint Fizz Meadow: eyeball flowers, glow caps, tentacles, the odd crystal
  [1, 1, 3, 3, 0, 1, 3],    // Lilac Hush: gravestones, ghost candles
  [5, 5, 5, 2, 4, 2, 0],    // Crystal Glade: crystals everywhere
];
const CRYSTAL_COLS = [[0x5ff6ff, 0xa06bff, 0x7dffcf], [0xff6fd8, 0xffa24a, 0xffe45c], [0xa06bff, 0x5ff6ff, 0xff6fd8]];
// which decoration grows at a DECO cell: picked from the cover (cave or open sky) and the ecosystem
function decoKind(x, y, z, cave = caveF(x, y, z)) {
  const hv = hash3(x, y, z, 11);
  return cave < 0.4 ? (hv < 0.6 ? 5 : 2) : DECO_MIX[biomeAt(x, z)][Math.floor(hv * 7)];
}
function buildDeco(op, gl, x, y, z) {
  const cave = caveF(x, y, z);
  const v = decoKind(x, y, z, cave);
  // sit on the ground skin (or the wonky box) below: average the four corners under this spot
  let ax = 0, ay = 0, az = 0;
  const onBox = boxyAt(x, y - 1, z);
  for (const [dx, dz] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { const q = onBox ? jitP(x + dx, y, z + dz) : netV(x - 1 + dx, y - 1, z - 1 + dz); ax += q[0]; ay += q[1]; az += q[2]; }
  ax /= 4; ay /= 4; az /= 4;
  const jx = (hash3(x, y, z, 12) - 0.5) * 0.3, jz = (hash3(x, y, z, 13) - 0.5) * 0.3;
  const cx = ax + jx, cz = az + jz, by = ay - 0.04;
  const C = (hex) => mul(lin(hex), cave);
  const stalk = C(0x4fb37f);
  switch (v) {
    case 0: { // eyeball flower: a leaning stalk, a leaf and a faceted eyeball that stares somewhere
      const hx = (k) => hash3(x, y, z, 14 + k);
      const lx = (hx(0) - 0.5) * 0.16, lz = (hx(1) - 0.5) * 0.16, ht = 0.5 + hx(2) * 0.18;
      op.stack([[cx, by, cz, 0.04], [cx + lx * 0.5, by + ht * 0.55, cz + lz * 0.5, 0.032], [cx + lx, by + ht, cz + lz, 0.026]], 4, hx(3) * 2, stalk);
      const la = hx(4) * Math.PI * 2, lc = [cx + Math.cos(la) * 0.04, by + 0.2, cz + Math.sin(la) * 0.04];
      op.slab([[0, 0], [0.05, 0.09], [0.15, 0.16], [0.1, 0.04]], 0.02, (q) => [lc[0] + Math.cos(la) * q[0] - Math.sin(la) * q[2], lc[1] + q[1], lc[2] + Math.sin(la) * q[0] + Math.cos(la) * q[2]], stalk);
      const hc = [cx + lx, by + ht + 0.14, cz + lz], r = 0.15;
      // the eyeball sits on the unlit glow mesh with made-up shading, so it stays bright and watches you at night too
      gl.ball(hc[0], hc[1], hc[2], r, lin(0xfff6fb), true, 1, hx(5) * 2);
      const ea = hx(6) * Math.PI * 2, dir = [Math.cos(ea) * 0.97, 0.24, Math.sin(ea) * 0.97];
      gl.disc([hc[0] + dir[0] * r * 0.98, hc[1] + dir[1] * r * 0.98, hc[2] + dir[2] * r * 0.98], dir, r * 0.66, 6, lin([0x8a4fe0, 0x2a9d8f, 0xe0408f][Math.floor(hx(7) * 3)]), hx(8));
      gl.disc([hc[0] + dir[0] * (r * 0.98 + 0.012), hc[1] + dir[1] * (r * 0.98 + 0.012), hc[2] + dir[2] * (r * 0.98 + 0.012)], dir, r * 0.32, 5, lin(0x14081f), hx(9));
      gl.disc([hc[0] + dir[0] * (r * 0.98 + 0.02), hc[1] + dir[1] * (r * 0.98 + 0.02) + 0.035, hc[2] + dir[2] * (r * 0.98 + 0.02)], dir, r * 0.1, 4, lin(0xffffff), 0.3);
      break;
    }
    case 1: { // tiny gravestone: an arched slab that leans a bit, with a carved cross
      const hx = (k) => hash3(x, y, z, 30 + k);
      const yaw = (hx(0) - 0.5) * 1.2, tilt = (hx(1) - 0.5) * 0.34, roll = (hx(2) - 0.5) * 0.2, w = 0.17 + hx(3) * 0.05, h = 0.4 + hx(4) * 0.14;
      const cy0 = Math.cos(yaw), sy0 = Math.sin(yaw), ct = Math.cos(tilt), st = Math.sin(tilt), cr = Math.cos(roll), sr = Math.sin(roll);
      const tf = ([px, py, pz]) => { const x1 = px * cr - py * sr, y1 = px * sr + py * cr; const y2 = y1 * ct - pz * st, z2 = y1 * st + pz * ct; return [cx + x1 * cy0 + z2 * sy0, by - 0.05 + y2, cz - x1 * sy0 + z2 * cy0]; };
      const stoneC = C([0xb8b0d0, 0xa79fc4, 0xc9c0dd][Math.floor(hx(5) * 3)]);
      op.slab([[-w, 0], [w, 0], [w * 1.04, h * 0.72], [w * 0.62, h * 0.94], [0, h], [-w * 0.62, h * 0.94], [-w * 1.04, h * 0.72]], 0.11, tf, stoneC);
      const ink = C(0x5a4a7a), f = 0.058;
      op.slab([[-0.018, h * 0.28], [0.018, h * 0.28], [0.018, h * 0.78], [-0.018, h * 0.78]], 0.01, (q) => tf([q[0], q[1], q[2] + f]), ink);
      op.slab([[-0.07, h * 0.6], [0.07, h * 0.6], [0.07, h * 0.66], [-0.07, h * 0.66]], 0.01, (q) => tf([q[0], q[1], q[2] + f]), ink);
      break;
    }
    case 2: { // glowing mushroom: a bent stem and a faceted glowing cap
      const hx = (k) => hash3(x, y, z, 17 + k);
      const lx = (hx(1) - 0.5) * 0.12, lz = (hx(2) - 0.5) * 0.12, ht = 0.24 + hx(3) * 0.14;
      op.stack([[cx, by, cz, 0.05], [cx + lx * 0.4, by + ht * 0.5, cz + lz * 0.4, 0.04], [cx + lx, by + ht, cz + lz, 0.045]], 5, hx(4) * 2, C(0xf4ead6));
      const cc = lin([0x7bffb2, 0xff9de2, 0x8fe3ff][Math.floor(hx(0) * 3)]), rr = 0.16 + hx(5) * 0.07;
      gl.stack([[cx + lx, by + ht - 0.03, cz + lz, rr * 0.55], [cx + lx * 1.1, by + ht + 0.03, cz + lz * 1.1, rr], [cx + lx * 1.2, by + ht + 0.11, cz + lz * 1.2, rr * 0.62, 0.4], [cx + lx * 1.25, by + ht + 0.15, cz + lz * 1.25, 0]], 6, hx(6) * 2, cc, true);
      break;
    }
    case 3: { // ghost candle: a melty hexagonal candle with a drip and a pointy flame
      const hx = (k) => hash3(x, y, z, 50 + k);
      const ht = 0.24 + hx(0) * 0.18, wax = C(0xfff6ea), rot = hx(1) * 2;
      op.stack([[cx, by, cz, 0.085], [cx + 0.01, by + ht * 0.6, cz, 0.075, 0.2], [cx + 0.015, by + ht, cz, 0.07, 0.1]], 6, rot, wax);
      const da = hx(2) * Math.PI * 2, dx = Math.cos(da) * 0.075, dz = Math.sin(da) * 0.075;
      op.stack([[cx + dx, by + ht * 0.45, cz + dz, 0], [cx + dx, by + ht * 0.62, cz + dz, 0.03], [cx + dx * 0.9, by + ht + 0.01, cz + dz * 0.9, 0.035]], 4, rot, wax);
      gl.stack([[cx + 0.015, by + ht + 0.01, cz, 0.02], [cx + 0.02, by + ht + 0.06, cz, 0.045], [cx + 0.03, by + ht + 0.17, cz, 0]], 4, rot, lin(0xffc861), true);
      break;
    }
    case 5: { // crystal cluster: 3-5 lopsided glowing gems
      const pal = CRYSTAL_COLS[cave < 0.4 ? Math.floor(hash3(x, y, z, 15) * 3) : biomeAt(x, z) === 2 ? 0 : Math.floor(hash3(x, y, z, 15) * 3)];
      const n = 3 + Math.floor(hash3(x, y, z, 16) * 3);
      for (let i = 0; i < n; i++) {
        const h = (k) => hash3(x * 7 + i, y, z * 5 - i, 40 + k);
        const big = i === 0;
        const a = h(0) * Math.PI * 2, d = big ? 0 : 0.12 + h(1) * 0.14;
        const ht = big ? 0.55 + h(2) * 0.4 : 0.22 + h(2) * 0.3, r = big ? 0.12 : 0.06 + h(3) * 0.05;
        const lean = big ? 0.06 : 0.12 + h(4) * 0.1;
        gl.gem(cx + Math.cos(a) * d, by, cz + Math.sin(a) * d, r, ht, Math.cos(a) * lean, Math.sin(a) * lean, pal[i % pal.length], 5 + (i % 2), h(5) * 3);
      }
      break;
    }
    default: { // tentacle sprout: a curling faceted tentacle with a pink tip
      const hx = (k) => hash3(x, y, z, 60 + k);
      const ca = hx(0) * Math.PI * 2, curl = 0.18 + hx(1) * 0.16, ht = 0.55 + hx(2) * 0.25, R = [];
      for (let i = 0; i <= 5; i++) { const t = i / 5, bend = curl * t * t; R.push([cx + Math.cos(ca) * bend, by + ht * Math.sin(t * 1.35) / Math.sin(1.35), cz + Math.sin(ca) * bend, (1 - t * 0.85) * 0.075, i * 0.35]); }
      op.stack(R, 5, hx(3) * 2, C(0xa57bff));
      const tip = R[R.length - 1];
      op.ball(tip[0] + Math.cos(ca) * 0.04, tip[1] + 0.02, tip[2] + Math.sin(ca) * 0.04, 0.045, C(0xff9de2));
      for (let i = 1; i < 4; i++) { const q = R[i], sa = ca + Math.PI; op.disc([q[0] + Math.cos(sa) * q[3] * 0.95, q[1], q[2] + Math.sin(sa) * q[3] * 0.95], [Math.cos(sa), 0, Math.sin(sa)], q[3] * 0.45, 5, C(0xffd6f0)); }
    }
  }
}
function markDirty(x, z) {
  const cx = Math.floor(x / CS), cz = Math.floor(z / CS);
  for (let dx = -1; dx <= 1; dx++) for (let dz = -1; dz <= 1; dz++) {
    const ax = Math.floor((x + dx) / CS), az = Math.floor((z + dz) / CS);
    if (ax >= 0 && ax < NCX && az >= 0 && az < NCZ) chunks[ax][az].dirty = true;
  }
  if (cx >= 0 && cx < NCX && cz >= 0 && cz < NCZ) chunks[cx][cz].dirty = true;
}
function setB(x, y, z, b) {
  if (!inBounds(x, y, z)) return;
  const old = world[I(x, y, z)];
  world[I(x, y, z)] = b;
  if (old === B.LAMP) lampSet.delete(I(x, y, z));
  if (b === B.LAMP) lampSet.add(I(x, y, z));
  recomputeTop(x, z);
  markDirty(x, z);
}
function rebuildDirty(max = 3) {
  let n = 0;
  for (let cx = 0; cx < NCX; cx++) for (let cz = 0; cz < NCZ; cz++) if (chunks[cx][cz].dirty && n < max) { buildChunk(cx, cz); n++; }
}
function scanLamps() { lampSet = new Set(); for (let i = 0; i < world.length; i++) if (world[i] === B.LAMP) lampSet.add(i); }

// voxel DDA raycast
function voxelRay(o, dir, maxD, solidOnly = false) {
  let x = Math.floor(o.x), y = Math.floor(o.y), z = Math.floor(o.z);
  const sx = dir.x > 0 ? 1 : -1, sy = dir.y > 0 ? 1 : -1, sz = dir.z > 0 ? 1 : -1;
  const dX = dir.x !== 0 ? Math.abs(1 / dir.x) : Infinity, dY = dir.y !== 0 ? Math.abs(1 / dir.y) : Infinity, dZ = dir.z !== 0 ? Math.abs(1 / dir.z) : Infinity;
  let tX = dir.x !== 0 ? (sx > 0 ? x + 1 - o.x : o.x - x) * dX : Infinity;
  let tY = dir.y !== 0 ? (sy > 0 ? y + 1 - o.y : o.y - y) * dY : Infinity;
  let tZ = dir.z !== 0 ? (sz > 0 ? z + 1 - o.z : o.z - z) * dZ : Infinity;
  let n = [0, 0, 0], t = 0;
  for (let i = 0; i < 400; i++) {
    if (inBounds(x, y, z)) {
      const b = world[I(x, y, z)];
      if (b !== B.AIR && (!solidOnly || b !== B.DECO)) return { x, y, z, n, t, b };
    }
    if (tX < tY && tX < tZ) { x += sx; t = tX; tX += dX; n = [-sx, 0, 0]; }
    else if (tY < tZ) { y += sy; t = tY; tY += dY; n = [0, -sy, 0]; }
    else { z += sz; t = tZ; tZ += dZ; n = [0, 0, -sz]; }
    if (t > maxD) return null;
  }
  return null;
}

// ============================================================ sky & scenery
const skyMat = new THREE.ShaderMaterial({
  uniforms: { top: { value: new THREE.Color() }, bot: { value: new THREE.Color() } },
  vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: 'uniform vec3 top; uniform vec3 bot; varying vec3 vP; void main(){ float h = clamp(vP.y * 1.5 + 0.12, 0.0, 1.0); gl_FragColor = vec4(mix(bot, top, pow(h, 0.75)), 1.0);\n#include <colorspace_fragment>\n}',
  side: THREE.BackSide, depthWrite: false, fog: false,
});
const skyGroup = new THREE.Group(); scene.add(skyGroup);
const skyDome = new THREE.Mesh(new THREE.SphereGeometry(500, 24, 16), skyMat); skyDome.renderOrder = -10; skyGroup.add(skyDome);

const starGeo = new THREE.BufferGeometry();
{ const p = []; for (let i = 0; i < 700; i++) { const u = Math.random() * Math.PI * 2, v = Math.random() * 0.9 + 0.05; const r = 420; p.push(Math.cos(u) * Math.cos(v) * r, Math.sin(v) * r, Math.sin(u) * Math.cos(v) * r); } starGeo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); }
const starMat = new THREE.PointsMaterial({ color: 0xffffff, size: 2, sizeAttenuation: false, transparent: true, opacity: 0, fog: false, depthWrite: false });
skyGroup.add(new THREE.Points(starGeo, starMat));

function faceTexture(draw) { const c = document.createElement('canvas'); c.width = c.height = 256; draw(c.getContext('2d')); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
// the sun: a faceted ball with a ring of crystal rays, a fang and a stitched scar. It winks now and then.
const sunG = new THREE.Group(); skyGroup.add(sunG);
const sunMat = (hex) => new THREE.MeshBasicMaterial({ color: hex, fog: false });
{
  const tint = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false });
  M(lp(new THREE.IcosahedronGeometry(24, 1), 0xffd43b, { vary: 0.22, sd: 31 }), tint, 0, 0, 0, sunG);
  const rays = new THREE.Group(); sunG.add(rays); sunG.userData.rays = rays;
  for (let i = 0; i < 11; i++) {
    const a = (i / 11) * Math.PI * 2, long = i % 2 ? 1 : 1.35;
    const r = M(lp(new THREE.OctahedronGeometry(1, 0), i % 2 ? 0xffa83b : 0xffe066, { vary: 0.3, sd: 40 + i }), tint, Math.cos(a) * 31 * long, Math.sin(a) * 31 * long, -4, rays);
    r.scale.set(3.4, 9 * long, 2.2); r.rotation.z = a - Math.PI / 2;
  }
  const ink = sunMat(0x2b1347), face = new THREE.Group(); face.position.z = 21.5; sunG.add(face);
  const eyes = [];
  for (const sx of [-1, 1]) { const e = M(sph(3.4, 6, 5), ink, sx * 8.5, 4, 0, face); e.scale.set(1, 1.25, 0.35); eyes.push(e); M(sph(1, 5, 4), sunMat(0xffffff), sx * 8.5 + 1.1, 5.6, 1.2, face); }
  sunG.userData.eyes = eyes;
  const mouth = M(new THREE.TorusGeometry(7, 0.9, 4, 9, Math.PI * 0.8), ink, 0, -2, 1, face); mouth.rotation.z = Math.PI * 1.1;
  M(cone(1.4, 3.4, 4), sunMat(0xffffff), -1.5, -9.4, 1.4, face).rotation.x = Math.PI;
  for (const sx of [-1, 1]) { const bl = M(sph(3, 6, 4), sunMat(0xff9de2), sx * 14, -3, -0.5, face); bl.scale.set(1, 0.6, 0.3); }
  const scar = new THREE.Group(); scar.position.set(13, -11, 0.5); scar.rotation.z = -0.5; face.add(scar);
  M(new THREE.BoxGeometry(10, 0.7, 0.5), ink, 0, 0, 0, scar);
  for (let i = 0; i < 4; i++) M(new THREE.BoxGeometry(0.6, 3, 0.5), ink, -3.6 + i * 2.4, 0, 0, scar);
  sunG.traverse((o) => { o.renderOrder = -9; });
}

const moon = new THREE.Group(); skyGroup.add(moon);
M(sph(24, 24, 16), new THREE.MeshBasicMaterial({ color: 0xefe6ff, fog: false }), 0, 0, 0, moon);
for (const [x, y, r] of [[-12, 10, 4], [10, -12, 3], [14, 12, 2.5]]) M(sph(r, 10, 8), new THREE.MeshBasicMaterial({ color: 0xd4c4f2, fog: false }), x, y, 22, moon);
const moonEye = new THREE.Group(); moonEye.position.z = 18; moon.add(moonEye);
{ const w = M(sph(11, 20, 14), new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false }), 0, 0, 0, moonEye); w.scale.z = 0.5;
  const ir = M(sph(6, 16, 12), new THREE.MeshBasicMaterial({ color: 0xc0367a, fog: false }), 0, 0, 5, moonEye); ir.scale.z = 0.3; moonEye.userData.iris = ir;
  const pu = M(sph(3.2, 12, 10), new THREE.MeshBasicMaterial({ color: 0x14081f, fog: false }), 0, 0, 6.5, ir); pu.scale.z = 0.4; }
moon.traverse((o) => { o.renderOrder = -9; });

// ---- low-poly helpers for scenery: wobble shared corners, flatten, tint each facet a little differently
const lpMat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
const _lq = new THREE.Quaternion(), _le = new THREE.Euler();
function mat4(x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0) {
  return new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), _lq.setFromEuler(_le.set(rx, ry, rz)), new THREE.Vector3(sx, sy, sz));
}
function lp(geo, hex, { jit = 0, sd = 1, vary = 0.12, m = null } = {}) {
  const g = geo.index ? geo.toNonIndexed() : geo.clone();
  geo.dispose();
  g.deleteAttribute('uv'); g.deleteAttribute('normal');
  if (m) g.applyMatrix4(m);
  const p = g.attributes.position;
  if (jit) for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), kx = Math.round(x * 50), ky = Math.round(y * 50), kz = Math.round(z * 50);
    p.setXYZ(i, x + (hash3(kx, ky, kz, sd) - 0.5) * 2 * jit, y + (hash3(kx, ky, kz, sd + 1) - 0.5) * 2 * jit, z + (hash3(kx, ky, kz, sd + 2) - 0.5) * 2 * jit);
  }
  const c = new THREE.Color(hex), col = new Float32Array(p.count * 3);
  for (let t = 0; t < p.count; t += 3) {
    const k = 1 - vary / 2 + hash3(t, sd, 7, 9) * vary;
    for (let j = 0; j < 3; j++) col.set([c.r * k, c.g * k, c.b * k], (t + j) * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return g;
}
function lpMesh(parts, material = lpMat) { const g = mergeGeometries(parts); parts.forEach((q) => q.dispose()); g.computeVertexNormals(); g.computeBoundingSphere(); return new THREE.Mesh(g, material); }

const scenery = new THREE.Group(); scene.add(scenery);
const floaters = [];
// sky islands skip the fog so they stay crisp against the sky
const islandMat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, fog: false });
const islandGlowMat = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false });
const CANOPY = [0xff5fa2, 0xffb03a, 0x5ff6ff, 0xb6ff5f, 0xa06bff, 0xff6f61, 0x7dffcf];
const ISLAND_DIRT = [0xe67cb4, 0xb07ad8, 0xd9708f];
function buildScenery() {
  scenery.clear(); floaters.length = 0; bgEyes.length = 0;
  const r = mulberry32(seed + 5);
  const sea = M(new THREE.PlaneGeometry(3000, 3000), new THREE.MeshLambertMaterial({ color: 0xa88cf5 }), SX / 2, 9.2, SZ / 2, scenery);
  sea.rotation.x = -Math.PI / 2;
  // a ring of faceted hills and giant mushrooms, merged into one mesh
  const ring = [];
  for (let i = 0; i < 46; i++) {
    const a = (i / 46) * Math.PI * 2 + r() * 0.1, d = 80 + r() * 110;
    const x = SX / 2 + Math.cos(a) * d, z = SZ / 2 + Math.sin(a) * d;
    if (i % 2) {
      const hh = 15 + r() * 40, rr = 1.5 + r() * 3, cr = rr * (3 + r() * 2), tilt = (r() - 0.5) * 0.3;
      const base = mat4(x, 9, z, 1, 1, 1, 0, 0, tilt);
      const at = (lx, ly, lz, sx = 1, sy = 1, sz = 1, rx = 0) => base.clone().multiply(mat4(lx, ly, lz, sx, sy, sz, rx));
      ring.push(lp(cyl(rr * 0.8, rr, hh, 6, 4), 0xf4ead6, { jit: rr * 0.12, sd: i, m: at(0, hh / 2, 0) }));
      const capCol = pick([0xe8445f, 0x8a6bff, 0xff5fa2, 0x3fe3d2, 0xffb03a]);
      ring.push(lp(new THREE.SphereGeometry(cr, 9, 3, 0, Math.PI * 2, 0, Math.PI / 2), capCol, { m: at(0, hh, 0, 1, 0.6, 1) }));
      ring.push(lp(new THREE.CircleGeometry(cr * 0.99, 9), 0xf6dcec, { m: at(0, hh + 0.05, 0, 1, 1, 1, Math.PI / 2) }));
      for (let s = 0; s < 6; s++) { const t = r() * Math.PI * 2, p = 0.3 + r() * 0.5; ring.push(lp(new THREE.IcosahedronGeometry(cr * 0.14, 0), 0xffffff, { m: at(Math.cos(t) * Math.sin(p) * cr * 0.98, hh + Math.cos(p) * cr * 0.6, Math.sin(t) * Math.sin(p) * cr * 0.98) })); }
      if (r() < 0.45) {
        const eg = new THREE.Group(); eg.position.set(x, 9, z); eg.rotation.z = tilt; scenery.add(eg);
        const e = eyeball(cr * 0.35); e.position.set(0, hh - cr * 0.05, 0); e.userData.bg = true; eg.add(e); bgEyes.push(e);
      }
    } else {
      const rad = 18 + r() * 30;
      ring.push(lp(new THREE.IcosahedronGeometry(rad, 1), pick([0xb68cff, 0xff8fc8, 0x6fe3b8, 0x8fb4ff]), { jit: rad * 0.07, sd: 50 + i, m: mat4(x, 9 - rad * 0.45, z, 1, 0.8, 1) }));
    }
  }
  scenery.add(lpMesh(ring));
  for (let i = 0; i < 12; i++) buildIsland(r, i);
}
// floating sky islands: a grassy tile on a pointy rock root, with polyhedron trees and a glowing crystal
function buildIsland(r, i) {
  const a = (i / 12) * Math.PI * 2 + r() * 0.4, d = 62 + r() * 38;
  const x = SX / 2 + Math.cos(a) * d, z = SZ / 2 + Math.sin(a) * d, y = 30 + r() * 26;
  const R = 2.6 + r() * 3.6, sides = r() < 0.5 ? 6 : 8, sd = 300 + i * 17, bi = i % 3;
  const parts = [], glow = [];
  parts.push(lp(cyl(R, R * 0.95, 0.7, sides, 1), BIOME_GRASS[bi], { jit: R * 0.05, sd }));
  parts.push(lp(cyl(R * 0.95, R * 0.78, 1.0, sides, 1), ISLAND_DIRT[bi], { jit: R * 0.05, sd, m: mat4(0, -0.85, 0) }));
  parts.push(lp(cone(R * 0.78, R * 1.5, sides, 3), 0x8a6bb0, { jit: R * 0.07, sd, m: mat4(0, -1.35 - R * 0.75, 0, 1, 1, 1, Math.PI) }));
  const nt = 1 + Math.floor(r() * 3);
  for (let k = 0; k < nt; k++) {
    const ang = r() * Math.PI * 2, dd = nt === 1 ? 0 : R * (0.25 + r() * 0.35);
    const px = Math.cos(ang) * dd, pz = Math.sin(ang) * dd, th = 1.4 + r() * 2.2, cr = 0.8 + r() * 1.0;
    parts.push(lp(cyl(0.16, 0.26, th, 5), pick([0xf4ead6, 0x9a6a8a]), { m: mat4(px, 0.35 + th / 2, pz) }));
    const cc = pick(CANOPY);
    parts.push(lp(new THREE.IcosahedronGeometry(cr, 0), cc, { jit: cr * 0.12, sd: sd + k, vary: 0.2, m: mat4(px, 0.35 + th + cr * 0.55, pz, 1, 1.15, 1, 0, r() * 3) }));
    if (r() < 0.5) parts.push(lp(new THREE.IcosahedronGeometry(cr * 0.55, 0), cc, { vary: 0.2, m: mat4(px + cr * 0.3, 0.35 + th + cr * 1.5, pz, 1, 1, 1, 0, r() * 3) }));
  }
  if (r() < 0.75) {
    const cx = (r() - 0.5) * R, cz = (r() - 0.5) * R, h = 0.5 + r() * 0.6;
    glow.push(lp(new THREE.OctahedronGeometry(h, 0), pick([0x5ff6ff, 0xff6fd8, 0xa06bff, 0xffe45c]), { vary: 0.45, m: mat4(cx, 0.35 + h * 1.4, cz, 0.55, 1.8, 0.55, 0, r(), (r() - 0.5) * 0.5) }));
  }
  const g = new THREE.Group(); g.position.set(x, y, z); scenery.add(g);
  g.add(lpMesh(parts, islandMat));
  if (glow.length) g.add(lpMesh(glow, islandGlowMat));
  if (i % 4 === 1) { // this one watches you from underneath
    const dx = SX / 2 - x, dz = SZ / 2 - z, l = Math.hypot(dx, dz);
    const e = eyeball(R * 0.26); e.position.set(dx / l * R * 0.5, -1.35 - R * 0.42, dz / l * R * 0.5); g.add(e); bgEyes.push(e);
  }
  floaters.push({ g, y, ph: r() * 6, sp: 0.25 + r() * 0.3 });
}
const bgEyes = [];

const clouds = [];
const cloudMat = new THREE.MeshToonMaterial({ color: 0xfdf8ff, gradientMap: gradTex });
function makeClouds() {
  for (let i = 0; i < 18; i++) {
    const g = new THREE.Group();
    const n = 4 + Math.floor(Math.random() * 3), puffs = [], inks = [];
    for (let j = 0; j < n; j++) {
      const rad = 2 + Math.random() * 1.6, px = j * 2.4 - n * 1.2, py = Math.random() * 1.2, pz = Math.random() * 1.5, rot = Math.random() * 3;
      puffs.push(new THREE.IcosahedronGeometry(rad, 1).applyMatrix4(mat4(px, py, pz, 1, 0.85, 1, 0, rot)));
      inks.push(new THREE.IcosahedronGeometry(rad + 0.09, 1).applyMatrix4(mat4(px, py, pz, 1, 0.85, 1, 0, rot)));
    }
    const pg = mergeGeometries(puffs); pg.computeVertexNormals(); // non-indexed, so this gives one normal per facet
    g.add(new THREE.Mesh(pg, cloudMat));
    g.add(new THREE.Mesh(mergeGeometries(inks), OUT_BASIC));
    if (Math.random() < 0.4) { const e1 = eyeball(0.5); e1.position.set(-0.8, 0.6, 2.4); g.add(e1); const e2 = eyeball(0.5); e2.position.set(0.8, 0.6, 2.4); g.add(e2); g.userData.eyes = [e1, e2]; addOutline(e1, 0.06); addOutline(e2, 0.06); }
    g.position.set(Math.random() * 220 - 60, 52 + Math.random() * 14, Math.random() * 220 - 60);
    g.userData.v = 0.6 + Math.random() * 0.8;
    scene.add(g); clouds.push(g);
  }
}

// watcher eyes on mushroom caps
const eyeGroup = new THREE.Group(); scene.add(eyeGroup);
function buildEyes() {
  eyeGroup.clear();
  for (const e of eyes) {
    const g = eyeball(e.big ? 0.42 : 0.32, pick([0x6b3fa0, 0xc0367a, 0x2a9d8f]));
    g.position.set(e.x + 0.5 + e.nx * 0.38, e.y + 0.4, e.z + 0.5 + e.nz * 0.38);
    addOutline(g, 0.03);
    g.userData.src = e; g.userData.blink = Math.random() * 5;
    eyeGroup.add(g);
  }
}

// ============================================================ characters
function buildPlayerModel() {
  const g = new THREE.Group();
  const purple = tm(0x9b6bff), dark = tm(0x4b2a7a), patch = tm(0xffb3d9), yellow = tm(0xffd166);
  const legs = [];
  for (const sx of [-1, 1]) {
    const leg = new THREE.Group(); leg.position.set(sx * 0.14, 0.38, 0); g.add(leg);
    M(cyl(0.07, 0.08, 0.36, 8), dark, 0, -0.18, 0, leg);
    M(box(0.16, 0.08, 0.26), yellow, 0, -0.34, 0.05, leg);
    legs.push(leg);
  }
  const body = new THREE.Group(); g.add(body);
  const torso = M(sph(0.42, 22, 16), purple, 0, 0.82, 0, body); torso.scale.set(1, 1.12, 0.92);
  const p = M(sph(0.2, 14, 10), patch, 0.1, 0.7, 0.29, body); p.scale.set(1, 1, 0.4);
  stitches(body, 0.1, 0.7, 0.385, 0.32, 4, 0.2);
  for (const sx of [-1, 1]) { const e = M(cone(0.12, 0.42, 8), purple, sx * 0.3, 1.2, -0.02, body); e.rotation.z = -sx * 0.85; const tip = M(sph(0.035, 6, 4), tm(0xff9de2), 0, 0.22, 0, e); tip.userData.noOutline = true; }
  const eyeR = eyeball(0.14, 0x2a9d8f); eyeR.position.set(0.14, 1.0, 0.31); body.add(eyeR);
  const eyeL = buttonEye(0.09); eyeL.position.set(-0.16, 1.02, 0.36); eyeL.rotation.y = -0.3; body.add(eyeL);
  const mouth = M(new THREE.TorusGeometry(0.075, 0.018, 6, 14, Math.PI), bm(INK), 0, 0.83, 0.37, body); mouth.rotation.z = Math.PI; mouth.userData.noOutline = true;
  const fang = M(cone(0.025, 0.07, 6), tm(0xffffff), 0.04, 0.785, 0.375, body); fang.rotation.x = Math.PI;
  const hat = new THREE.Group(); hat.position.set(-0.03, 1.28, 0); hat.rotation.z = 0.16; body.add(hat);
  M(cyl(0.3, 0.3, 0.05, 18), tm(0x2b1347), 0, 0, 0, hat);
  M(cyl(0.19, 0.21, 0.36, 16), tm(0x2b1347), 0, 0.2, 0, hat);
  M(cyl(0.215, 0.215, 0.07, 16), tm(0xff5fb7), 0, 0.07, 0, hat).userData.noOutline = true;
  const hatEye = eyeball(0.06, 0xc0367a); hatEye.position.set(0, 0.24, 0.19); hat.add(hatEye);
  M(sph(0.05, 8, 6), tm(0x7bffb2), 0.14, 0.32, 0.1, hat);
  const armR = new THREE.Group(); armR.position.set(0.38, 0.88, 0); body.add(armR);
  const limbR = M(cyl(0.055, 0.06, 0.34, 8), purple, 0, -0.15, 0, armR); limbR.rotation.z = 0.2;
  const tool = new THREE.Group(); tool.position.set(0.04, -0.32, 0.05); armR.add(tool);
  { // the Wiggle Pick: a wavy handle, a crescent of two crystal prongs and a little eye that watches you dig
    const pk = new THREE.Group(); pk.position.set(0, 0.15, 0.1); pk.rotation.x = 1.2; tool.add(pk);
    const wig = new THREE.CatmullRomCurve3(Array.from({ length: 7 }, (_, i) => new THREE.Vector3(Math.sin(i * 1.9) * 0.03, -0.3 + i * 0.1, Math.cos(i * 1.4) * 0.012)));
    M(new THREE.TubeGeometry(wig, 12, 0.028, 5, false), tm(0xc98b5a), 0, 0, 0, pk);
    M(cyl(0.04, 0.04, 0.08, 6), tm(0xff5fb7), Math.sin(1.9) * 0.03, -0.2, 0, pk).userData.noOutline = true;
    const lump = M(new THREE.IcosahedronGeometry(0.075, 0), tm(0x9b6bff), 0, 0.31, 0, pk); lump.rotation.set(0.4, 0.3, 0);
    for (const sz of [1, -1]) { const pr = M(cone(0.05, 0.24, 5), tm(sz > 0 ? 0x8fe3ff : 0xd7b8ff), 0, 0.29, sz * 0.13, pk); pr.rotation.x = sz * (Math.PI / 2 + 0.3); }
    const pe = eyeball(0.042, 0xc0367a); pe.position.set(0.06, 0.32, 0); pe.rotation.y = Math.PI / 2; pk.add(pe);
  }
  const held = M(box(0.22, 0.22, 0.22), tm(0xffffff), 0, -0.05, 0.12, armR); held.visible = false;
  const heldEmoji = null;
  const armL = new THREE.Group(); armL.position.set(-0.38, 0.88, 0); body.add(armL);
  const limbL = M(cyl(0.055, 0.06, 0.34, 8), purple, 0, -0.15, 0, armL); limbL.rotation.z = -0.2;
  // ---- mutations: every part is grown here, hidden, and switched on by applyMutationLooks()
  const mut = {};
  mut.spikes = new THREE.Group(); body.add(mut.spikes);
  for (const [x, y, z, s, c] of [[0, 1.08, -0.4, 1.15, 0x34d0ff], [0.2, 0.9, -0.42, 0.9, 0x9b5bff], [-0.19, 0.93, -0.42, 1.0, 0x34d0ff], [0.03, 0.7, -0.46, 0.85, 0x9b5bff], [-0.24, 0.68, -0.38, 0.7, 0x5ff6ff], [0.27, 0.66, -0.36, 0.6, 0x5ff6ff]]) {
    const cr = M(cone(0.085 * s, 0.36 * s, 5), tm(c, { emissive: c, emissiveIntensity: 0.18 }), x, y, z, mut.spikes); cr.rotation.set(-1.05, 0, -x * 2.0);
  }
  mut.pebbles = new THREE.Group(); mut.pebbles.position.y = 0.95; g.add(mut.pebbles);
  mut.pebbleMats = [];
  for (let i = 0; i < 3; i++) {
    const pm = new THREE.MeshToonMaterial({ color: 0x6b5a80, gradientMap: gradTex, emissive: 0xff8a3d, emissiveIntensity: 0 }); mut.pebbleMats.push(pm);
    const pb = M(new THREE.IcosahedronGeometry(0.075, 0), pm, Math.cos(i * 2.094) * 0.72, 0, Math.sin(i * 2.094) * 0.72, mut.pebbles); pb.rotation.set(i, i * 2, 0);
  }
  mut.springs = [];
  for (const leg of legs) {
    const pts = Array.from({ length: 25 }, (_, i) => new THREE.Vector3(Math.cos(i * 0.9) * 0.1, -0.3 + i * 0.008, Math.sin(i * 0.9) * 0.1));
    const sp = M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.016, 4, false), tm(0xff9de2), 0, 0, 0, leg); sp.userData.noOutline = true; mut.springs.push(sp);
  }
  mut.wings = new THREE.Group(); mut.wings.position.set(0, 1.0, -0.34); body.add(mut.wings);
  mut.wingL = []; // one pivot per side
  const wingShape = new THREE.Shape();
  wingShape.moveTo(0, 0.02); wingShape.bezierCurveTo(0.2, 0.32, 0.5, 0.42, 0.62, 0.26); wingShape.bezierCurveTo(0.68, 0.12, 0.5, 0.02, 0.36, 0.0);
  wingShape.bezierCurveTo(0.5, -0.08, 0.5, -0.32, 0.32, -0.36); wingShape.bezierCurveTo(0.16, -0.36, 0.06, -0.16, 0, -0.04); wingShape.closePath();
  const wingGeo = new THREE.ShapeGeometry(wingShape, 6);
  const wingMat = tm(0xe6c8ee, { side: THREE.DoubleSide }), rimMat = bm(0x6b3f8f, { side: THREE.DoubleSide });
  for (const sx of [1, -1]) {
    const piv = new THREE.Group(); piv.scale.set(sx * 0.85, 0.85, 0.85); mut.wings.add(piv); mut.wingL.push(piv);
    const rim = M(wingGeo, rimMat, -0.012, 0, 0, piv); rim.scale.setScalar(1.07); rim.userData.noOutline = true; // the dark rim sits between the two faces
    for (const zz of [0.004, -0.004]) {
      M(wingGeo, wingMat, 0, 0, zz, piv).userData.noOutline = true;
      const k = Math.sign(zz); // an eye spot and a smudge on each face of the wing
      M(new THREE.CircleGeometry(0.1, 10), bm(0x6b3f8f, { side: THREE.DoubleSide }), 0.38, 0.2, zz + k * 0.002, piv).userData.noOutline = true;
      M(new THREE.CircleGeometry(0.075, 10), bm(0xfffbe8, { side: THREE.DoubleSide }), 0.38, 0.2, zz + k * 0.004, piv).userData.noOutline = true;
      M(new THREE.CircleGeometry(0.045, 10), bm(0xc0367a, { side: THREE.DoubleSide }), 0.385, 0.2, zz + k * 0.006, piv).userData.noOutline = true;
      M(new THREE.CircleGeometry(0.022, 8), bm(0x14081f, { side: THREE.DoubleSide }), 0.39, 0.2, zz + k * 0.008, piv).userData.noOutline = true;
      M(new THREE.CircleGeometry(0.055, 8), bm(0xb48cff, { side: THREE.DoubleSide }), 0.27, -0.2, zz + k * 0.002, piv).userData.noOutline = true;
    }
  }
  mut.third = eyeball(0.075, 0xff5fb7); mut.third.position.set(0.0, 1.16, 0.27); mut.third.rotation.x = -0.35; body.add(mut.third);
  mut.monocle = new THREE.Group(); body.add(mut.monocle);
  M(new THREE.TorusGeometry(0.105, 0.016, 5, 14), tm(0xffd166), -0.16, 1.02, 0.39, mut.monocle).userData.noOutline = true;
  const glass = M(new THREE.CircleGeometry(0.1, 12), bm(0xcff6ff, { transparent: true, opacity: 0.35 }), -0.16, 1.02, 0.392, mut.monocle); glass.userData.noOutline = true;
  const chain = new THREE.CatmullRomCurve3([new THREE.Vector3(-0.25, 0.97, 0.37), new THREE.Vector3(-0.31, 0.86, 0.33), new THREE.Vector3(-0.3, 0.74, 0.3)]);
  M(new THREE.TubeGeometry(chain, 8, 0.008, 3, false), tm(0xffd166), 0, 0, 0, mut.monocle).userData.noOutline = true;
  const heart = new THREE.Shape(); heart.moveTo(0, -0.1); heart.bezierCurveTo(-0.16, 0.0, -0.12, 0.13, 0, 0.06); heart.bezierCurveTo(0.12, 0.13, 0.16, 0.0, 0, -0.1);
  const heartGeo = new THREE.ExtrudeGeometry(heart, { depth: 0.04, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 1, curveSegments: 5 }); heartGeo.center();
  mut.heart = M(heartGeo, tm(0xff5fb7, { emissive: 0xff5fb7, emissiveIntensity: 0.3 }), 0, 1.95, 0, body); mut.heart.userData.noOutline = true;
  const hull = M(heartGeo, OUT_BASIC, 0, 0, 0, mut.heart); hull.scale.set(1.2, 1.2, 1.6); hull.userData.isOutline = true; // a clean inverted-hull ink line
  mut.fang = fang; mut.fangWhite = fang.material; mut.fangGold = tm(0xffd166, { emissive: 0xffb000, emissiveIntensity: 0.4 });
  mut.limbs = [limbR, limbL];
  addOutline(g);
  g.userData = { legs, body, eyeR, armR, armL, tool, held, hat, hatEye, heldEmoji, mut };
  return g;
}

function applyMutationLooks() {
  if (!playerModel) return;
  const u = playerModel.userData, m = u.mut;
  m.spikes.visible = !!mr('spikes');
  m.pebbles.visible = !!mr('tremor');
  for (const sp of m.springs) sp.visible = !!mr('bouncy');
  m.wings.visible = !!mr('wings');
  m.third.visible = !!mr('third');
  m.monocle.visible = !!mr('haggle');
  m.heart.visible = !!mr('charm');
  m.fang.material = mr('grin') ? m.fangGold : m.fangWhite;
  const L = mr('arms') ? 1.5 : 1; // noodle arms: longer limbs, the pick held further out
  for (const l of m.limbs) { l.scale.y = L; l.position.y = -0.15 * L; }
  u.tool.position.y = -0.32 - 0.17 * (L - 1) * 2;
}

const CRITTER_TYPES = [
  { kind: 'teapot', name: 'Teapot Tim', h: 1.0, lines: ['I\'m not angry, I\'m steeping. Forever.', 'There\'s a crack in me. That\'s where the tea gets out.', 'My spout itches and I have no hands.', 'I see everything. With my one eye. Mostly crumpets.'], want: ['bun', 3] },
  { kind: 'jelly', name: 'Sir Wobbles', h: 1.0, lines: ['I wobble, therefore I am.', 'The eyeball inside me? Roommate.', 'Do not eat me. I have a family. They are also jelly.', 'Wibble. (That means hello. Or goodbye. Or help.)'], want: ['brick', 4] },
  { kind: 'moth', name: 'Mustache Moth', h: 0.9, lines: ['I have six eyes and all of them think you\'re lovely.', 'This mustache? Grew it myself. Took eleven minutes.', 'Lamps are a scam and I fall for it every time.', 'The moon winked at me once. We don\'t talk about it.'], want: ['lamp', 2], fly: true },
  { kind: 'sock', name: 'The Sock Goblin', h: 1.0, lines: ['Your laundry is missing a sock? Couldn\'t be me.', 'My eyes are buttons. I sewed them myself. Proud.', 'I have 4,000 socks and zero feet.', 'Pairs are a construct.'], want: ['sock', 5] },
  { kind: 'snail', name: 'Gloria (Upside-Down)', h: 0.9, lines: ['Everything looks normal from here.', 'I\'m in no rush. I\'ve never been in a rush. I was born slow.', 'The sky is a floor if you\'re brave.', 'Hello down there. Or up. Whatever.'], want: ['cheese', 6] },
  { kind: 'ghost', name: 'Small Grumpy Ghost', h: 1.0, lines: ['Boo. That\'s it. That\'s the whole thing.', 'I haunt this field. Recreationally.', 'Hmph. Fine. You can be spooky too.', 'I used to be a bedsheet. Now I\'m a bedsheet with feelings.'], want: ['glitter', 2], fly: true },
  { kind: 'golem', name: 'Pebblesworth (Very Shy)', h: 1.1, lines: ['Oh! You saw me. I was being a rock.', 'The crystals on my back are feelings. They leaked out.', 'I am four thousand years old and still nervous at parties.', 'Please don\'t look directly at me. Or do. No. Yes. Oh no.', 'I collect jellystone. It reminds me of my cousins.'], want: ['stone', 8] },
  { kind: 'sack', name: 'Burlap Bartholomew', h: 1.0, lines: ['I\'m stuffed with secrets. And three old buttons. Mostly buttons.', 'This button eye was a gift. From a coat. The coat doesn\'t know.', 'If you hear rustling at night, that\'s me. Thinking.', 'My other eye is a cross. It means no. On Tuesdays it means yes.', 'I\'m a little low on stuffing. Mushroom stems would help.'], want: ['wood', 5] },
  { kind: 'bunny', name: 'Bunbones', h: 1.0, lines: ['I\'m not scary. My face just went on a long holiday.', 'Carrots? No. I eat Ghoul Caps. And the odd rumor.', 'My ears hear everything. Even your snacks.', 'Hop. Hop. Haunt. Hop.', 'I counted my bones. I have exactly enough.'], want: ['capb', 3] },
  { kind: 'oracle', name: 'Featherwick the Oracle', h: 1.2, still: true, oracle: true, lines: ['I have seen tomorrow. It has a sock in it.', 'Ask me for an omen. One a day. Omens are expensive to grow.', 'My one eye sees all three futures. Two of them are soup.', 'Hoo. Hoo. (That is oracle for hello.)', 'Something stirs beneath the cheese.'], want: ['goo', 6] },
];

function buildCritterModel(kind) {
  const g = new THREE.Group();
  const parts = {};
  switch (kind) {
    case 'teapot': {
      const body = new THREE.Group(); g.add(body); parts.body = body;
      const pot = M(sph(0.38, 18, 14), tm(0x5cc8d6), 0, 0.45, 0, body); pot.scale.set(1, 0.85, 0.9);
      const sp = M(cyl(0.05, 0.09, 0.4, 8), tm(0x5cc8d6), 0.42, 0.55, 0, body); sp.rotation.z = -0.9;
      const hd = M(new THREE.TorusGeometry(0.14, 0.04, 6, 12, Math.PI), tm(0x5cc8d6), -0.38, 0.48, 0, body); hd.rotation.z = Math.PI / 2;
      M(cyl(0.18, 0.2, 0.08, 14), tm(0xff9fcf), 0, 0.78, 0, body);
      M(sph(0.06, 8, 6), tm(0xff9fcf), 0, 0.85, 0, body);
      const e = eyeball(0.17, 0xc0367a); e.position.set(0, 0.5, 0.3); body.add(e); parts.eye = e;
      stitches(body, -0.12, 0.62, 0.3, 0.16, 3, -0.8);
      for (const sx of [-1, 1]) { const l = M(cyl(0.035, 0.035, 0.2, 6), tm(0x2b1347), sx * 0.13, 0.1, 0, g); (parts.legs ||= []).push(l); }
      break;
    }
    case 'jelly': {
      const body = new THREE.Group(); g.add(body); parts.body = body;
      const j = M(box(0.8, 0.8, 0.8), new THREE.MeshToonMaterial({ color: 0x7bffb2, gradientMap: gradTex, transparent: true, opacity: 0.7 }), 0, 0.4, 0, body); j.userData.noOutline = true;
      const ein = eyeball(0.16, 0x6b3fa0); ein.position.set(0, 0.4, 0.1); body.add(ein); parts.eye = ein;
      const crown = new THREE.Group(); crown.position.set(0, 0.82, 0); body.add(crown);
      M(cyl(0.2, 0.2, 0.08, 10), tm(0xffd43b), 0, 0, 0, crown);
      for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; M(cone(0.05, 0.14, 6), tm(0xffd43b), Math.cos(a) * 0.16, 0.1, Math.sin(a) * 0.16, crown); }
      const mo = M(new THREE.TorusGeometry(0.07, 0.015, 6, 10, Math.PI), bm(INK), 0, 0.2, 0.41, body); mo.rotation.z = Math.PI; mo.userData.noOutline = true;
      break;
    }
    case 'moth': {
      const body = new THREE.Group(); body.position.y = 0.45; g.add(body); parts.body = body;
      const b = M(sph(0.2, 14, 10), tm(0x9b6bff), 0, 0, 0, body); b.scale.set(1, 1.5, 1);
      parts.wings = [];
      for (const sx of [-1, 1]) {
        const w = new THREE.Group(); w.position.set(sx * 0.12, 0.05, -0.05); body.add(w);
        const wm = M(sph(0.32, 14, 10), tm(0xd7b8ff), sx * 0.3, 0.05, 0, w); wm.scale.set(1, 0.8, 0.12);
        const dot = M(sph(0.08, 8, 6), tm(0xff9de2), sx * 0.34, 0.08, 0.04, w); dot.userData.noOutline = true;
        parts.wings.push(w);
        for (let i = 0; i < 3; i++) { const e = eyeball(0.045, 0x2b1347); e.position.set(sx * (0.07 + i * 0.04), 0.14 - i * 0.05, 0.17); body.add(e); }
      }
      for (const sx of [-1, 1]) { const m = M(new THREE.TorusGeometry(0.08, 0.025, 6, 10, Math.PI * 0.8), tm(0x2b1347), sx * 0.07, -0.04, 0.2, body); m.rotation.z = sx > 0 ? Math.PI * 1.1 : -0.1 + Math.PI * 0.1; m.rotation.y = 0; }
      for (const sx of [-1, 1]) { const a = M(cyl(0.012, 0.012, 0.3, 4), tm(0x2b1347), sx * 0.08, 0.38, 0.05, body); a.rotation.z = -sx * 0.4; M(sph(0.035, 6, 4), tm(0xffe066), 0, 0.16, 0, a); }
      break;
    }
    case 'sock': {
      const body = new THREE.Group(); g.add(body); parts.body = body;
      M(cyl(0.2, 0.2, 0.75, 14), tm(0xfff6ea), 0, 0.5, 0, body);
      const foot = M(box(0.36, 0.2, 0.46), tm(0xfff6ea), 0, 0.12, 0.1, body);
      foot.userData.foot = true;
      [0xff6fb5, 0x5cc8d6, 0xffd43b].forEach((c, i) => { M(cyl(0.205, 0.205, 0.07, 14), tm(c), 0, 0.84 - i * 0.14, 0, body).userData.noOutline = true; });
      const e1 = buttonEye(0.06); e1.position.set(0.08, 0.66, 0.2); body.add(e1);
      const e2 = buttonEye(0.045); e2.position.set(-0.09, 0.68, 0.2); body.add(e2);
      stitches(body, 0, 0.52, 0.205, 0.18, 4);
      break;
    }
    case 'snail': {
      const body = new THREE.Group(); g.add(body); parts.body = body;
      const inv2 = new THREE.Group(); inv2.position.y = 0.95; inv2.rotation.z = Math.PI; body.add(inv2); // upside down
      const s = M(sph(0.16, 12, 10), tm(0xffd166), 0.1, 0.05, 0, inv2); s.scale.set(2.6, 0.7, 1);
      const shell = M(new THREE.TorusGeometry(0.22, 0.13, 10, 18), tm(0xff8a3d), -0.05, 0.35, 0, inv2);
      M(sph(0.1, 10, 8), tm(0xff8a3d), -0.05, 0.35, 0, inv2);
      shell.rotation.y = Math.PI / 2;
      for (const dz of [-0.06, 0.06]) { const st = M(cyl(0.02, 0.02, 0.3, 5), tm(0xffd166), -0.42, -0.08, dz, inv2); st.rotation.z = -0.4; const e = eyeball(0.06, 0x6b3fa0); e.position.set(-0.48, -0.24, dz); e.rotation.y = -Math.PI / 2; inv2.add(e); }
      inv2.rotation.y = Math.PI / 2;
      break;
    }
    case 'golem': {
      const body = new THREE.Group(); g.add(body); parts.body = body;
      const stone = tm(0x9a7fa6), moss = tm(0x6dffae);
      const torso = M(new THREE.IcosahedronGeometry(0.36, 0), stone, 0, 0.52, 0, body); torso.scale.set(1.1, 0.95, 0.9); torso.rotation.y = 0.4;
      M(new THREE.IcosahedronGeometry(0.23, 0), stone, 0, 0.95, 0.03, body).rotation.set(0.3, 0.8, 0);
      parts.eyes = [];
      for (const sx of [-1, 1]) { const e = M(new THREE.OctahedronGeometry(0.06, 0), bm(0x5ff6ff), sx * 0.09, 0.98, 0.23, body); e.scale.set(1, 0.7, 0.5); e.userData.noOutline = true; parts.eyes.push(e); }
      for (const [x, y, z, r, c, tx, tz] of [[0, 0.8, -0.27, 0.11, 0x5ff6ff, -0.5, 0], [0.17, 0.7, -0.24, 0.08, 0xff6fd8, -0.4, -0.4], [-0.16, 0.66, -0.25, 0.075, 0xa06bff, -0.6, 0.4]]) {
        const cr = M(new THREE.OctahedronGeometry(r, 0), bm(c), x, y, z, body); cr.scale.y = 2.3; cr.rotation.set(tx, 0, tz); cr.userData.noOutline = true;
      }
      M(new THREE.IcosahedronGeometry(0.07, 0), moss, 0.07, 1.16, 0, body); M(new THREE.IcosahedronGeometry(0.05, 0), moss, -0.04, 1.15, 0.06, body);
      parts.arms = [];
      for (const sx of [-1, 1]) { const a = new THREE.Group(); a.position.set(sx * 0.42, 0.66, 0); body.add(a); M(new THREE.DodecahedronGeometry(0.12, 0), stone, 0, -0.2, 0, a); parts.arms.push(a); }
      parts.legs = [];
      for (const sx of [-1, 1]) parts.legs.push(M(new THREE.DodecahedronGeometry(0.12, 0), stone, sx * 0.16, 0.12, 0, g));
      break;
    }
    case 'sack': { // a lumpy burlap sack tied with pink twine, one big yellow button eye and one stitched X
      const body = new THREE.Group(); g.add(body); parts.body = body;
      const burlap = tm(0xa8865e), ink = tm(0x2b1347);
      const sk = M(sph(0.36, 8, 6), burlap, 0, 0.44, 0, body); sk.scale.set(1.05, 1.12, 0.95);
      M(cyl(0.13, 0.2, 0.14, 7), burlap, 0, 0.86, 0, body);
      M(new THREE.TorusGeometry(0.14, 0.03, 4, 8), tm(0xff6fb5), 0, 0.84, 0, body).rotation.x = Math.PI / 2;
      for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2, t = M(cone(0.05, 0.2, 4), tm(0xe0c48a), Math.cos(a) * 0.08, 1.0, Math.sin(a) * 0.08, body); t.rotation.set(Math.sin(a) * 0.6, 0, -Math.cos(a) * 0.6); }
      const btn = new THREE.Group(); btn.position.set(0.12, 0.56, 0.33); btn.rotation.set(-0.1, 0.25, 0.2); body.add(btn); parts.btn = btn;
      M(cyl(0.13, 0.13, 0.05, 8), tm(0xffd43b), 0, 0, 0, btn).rotation.x = Math.PI / 2;
      for (const [dx, dy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) M(sph(0.022, 5, 4), ink, dx * 0.045, dy * 0.045, 0.026, btn).userData.noOutline = true;
      for (const r of [0.78, -0.78]) { const th = M(new THREE.BoxGeometry(0.14, 0.014, 0.01), tm(0xff6fb5), 0, 0, 0.032, btn); th.rotation.z = r; th.userData.noOutline = true; }
      for (const r of [0.8, -0.8]) { const x = M(new THREE.BoxGeometry(0.16, 0.035, 0.03), ink, -0.15, 0.58, 0.32, body); x.rotation.set(0, -0.35, r); x.userData.noOutline = true; }
      stitches(body, -0.01, 0.34, 0.36, 0.3, 5, 0.08);
      const patch = M(new THREE.BoxGeometry(0.16, 0.14, 0.02), tm(0xff9de2), 0.2, 0.28, 0.28, body); patch.rotation.set(0, 0.6, 0.2); patch.userData.noOutline = true;
      parts.arms = [];
      for (const sx of [-1, 1]) { const a = new THREE.Group(); a.position.set(sx * 0.36, 0.5, 0); body.add(a); const ar = M(cyl(0.05, 0.06, 0.22, 5), burlap, 0, -0.1, 0, a); ar.rotation.z = sx * 0.4; parts.arms.push(a); }
      parts.legs = [];
      for (const sx of [-1, 1]) parts.legs.push(M(sph(0.09, 6, 4), burlap, sx * 0.15, 0.07, 0.04, g));
      break;
    }
    case 'bunny': { // a pale bunny with a skull for a face, long pastel ears and glowing pin-prick pupils
      const body = new THREE.Group(); g.add(body); parts.body = body;
      const pale = tm(0xf4eefc), ink = tm(0x2b1347);
      const b = M(sph(0.27, 8, 6), pale, 0, 0.34, -0.04, body); b.scale.set(1, 1.05, 1.1);
      const head = new THREE.Group(); head.position.set(0, 0.66, 0.08); body.add(head); parts.head = head;
      const sk = M(sph(0.22, 8, 6), tm(0xfffaf0), 0, 0, 0, head); sk.scale.set(1.05, 0.95, 1);
      for (const sx of [-1, 1]) {
        const so = M(sph(0.065, 6, 4), ink, sx * 0.085, 0.03, 0.18, head); so.scale.set(1, 1.15, 0.5); so.userData.noOutline = true;
        M(sph(0.018, 4, 3), bm(0xff6fd8), sx * 0.085, 0.03, 0.215, head).userData.noOutline = true;
      }
      const nose = M(cone(0.03, 0.05, 3), ink, 0, -0.05, 0.205, head); nose.rotation.x = Math.PI; nose.userData.noOutline = true;
      for (let i = -1; i <= 1; i++) M(new THREE.BoxGeometry(0.03, 0.04, 0.02), tm(0xffffff), i * 0.034, -0.12, 0.19, head).userData.noOutline = true;
      const crack = M(new THREE.BoxGeometry(0.012, 0.09, 0.01), ink, 0.13, 0.1, 0.165, head); crack.rotation.z = 0.5; crack.userData.noOutline = true;
      parts.ears = [];
      [[0xffb3d9, 0.2], [0xd7b8ff, -0.2]].forEach(([c, tilt], i) => {
        const e = new THREE.Group(); e.position.set(i ? -0.08 : 0.08, 0.16, -0.02); e.rotation.z = tilt; head.add(e);
        const o = M(sph(0.07, 6, 4), pale, 0, 0.22, 0, e); o.scale.set(0.9, 3.4, 0.45);
        const inn = M(sph(0.045, 6, 4), tm(c), 0, 0.22, 0.026, e); inn.scale.set(0.8, 3.6, 0.3); inn.userData.noOutline = true;
        parts.ears.push(e);
      });
      M(new THREE.IcosahedronGeometry(0.08, 0), tm(0xffffff), 0, 0.3, -0.33, body);
      parts.legs = [];
      for (const sx of [-1, 1]) { const f = M(sph(0.08, 6, 4), pale, sx * 0.13, 0.06, 0.08, g); f.scale.set(1, 0.6, 1.5); parts.legs.push(f); }
      break;
    }
    case 'oracle': { // a one-eyed feather owl perched on a crooked stone plinth, a little crystal orbiting it
      const stone = tm(0x8a7d99);
      const col = M(cyl(0.2, 0.26, 0.45, 6), stone, 0, 0.225, 0, g); col.rotation.y = 0.3;
      M(cyl(0.28, 0.27, 0.07, 6), tm(0x6b5a80), 0, 0.48, 0, g).rotation.y = 0.1;
      for (const [x, z] of [[0.17, 0.12], [-0.1, 0.2], [-0.2, -0.1]]) M(sph(0.06, 5, 4), tm(0x7bffb2), x, 0.52, z, g).scale.y = 0.5;
      const body = new THREE.Group(); body.position.y = 0.52; g.add(body); parts.body = body;
      const ball = M(sph(0.28, 8, 6), tm(0x8a5bd6), 0, 0.3, 0, body); ball.scale.set(1, 1.05, 0.95);
      const belly = M(sph(0.17, 7, 5), tm(0xd7b8ff), 0, 0.2, 0.15, body); belly.scale.set(1, 1.1, 0.5); belly.userData.noOutline = true;
      parts.feathers = [];
      for (let i = 0; i < 9; i++) { // a ruff of feathers, alternating pink and lavender
        const a = (i / 9) * Math.PI * 2 + 0.35, fe = M(cone(0.07, 0.28, 4), tm(i % 2 ? 0xff9de2 : 0xb48cff), Math.sin(a) * 0.24, 0.14, Math.cos(a) * 0.24, body);
        fe.rotation.set(Math.cos(a) * 1.9, 0, -Math.sin(a) * 1.9); parts.feathers.push(fe);
      }
      for (const [x, rz, c] of [[0, 0, 0xff6fd8], [0.08, -0.5, 0xb48cff], [-0.08, 0.5, 0xb48cff]]) { const cr = M(cone(0.04, 0.22, 4), tm(c), x, 0.62, -0.04, body); cr.rotation.set(-0.35, 0, rz); }
      const eye = eyeball(0.15, 0xffd166); eye.position.set(0, 0.36, 0.2); body.add(eye); parts.eye = eye;
      for (const sx of [-1, 1]) { const brow = M(new THREE.BoxGeometry(0.12, 0.025, 0.03), tm(0x4b2a7a), sx * 0.07, 0.53, 0.22, body); brow.rotation.z = sx * -0.35; brow.userData.noOutline = true; }
      const beak = M(cone(0.05, 0.13, 4), tm(0xffd166), 0, 0.18, 0.27, body); beak.rotation.x = Math.PI / 2 + 0.5;
      for (const sx of [-1, 1]) for (let k = -1; k <= 1; k++) { const toe = M(cone(0.018, 0.08, 3), tm(0xff8a3d), sx * 0.09 + k * 0.025, 0.02, 0.2, body); toe.rotation.x = 1.9; toe.userData.noOutline = true; }
      const orb = new THREE.Group(); body.add(orb); parts.orb = orb;
      M(new THREE.OctahedronGeometry(0.07, 0), tm(0x5ff6ff, { emissive: 0x5ff6ff, emissiveIntensity: 0.6 }), 0.5, 0.45, 0, orb);
      break;
    }
    case 'ghost': {
      const body = new THREE.Group(); body.position.y = 0.2; g.add(body); parts.body = body;
      M(sph(0.36, 18, 12), tm(0xf2ecff), 0, 0.5, 0, body);
      M(cyl(0.36, 0.42, 0.45, 18, 1), tm(0xf2ecff), 0, 0.25, 0, body);
      parts.skirt = [];
      for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; parts.skirt.push(M(sph(0.12, 8, 6), tm(0xf2ecff), Math.cos(a) * 0.34, 0.03, Math.sin(a) * 0.34, body)); }
      for (const sx of [-1, 1]) { const e = M(sph(0.06, 8, 6), bm(INK), sx * 0.12, 0.58, 0.32, body); e.scale.set(1, 1.4, 0.5); e.userData.noOutline = true; const bl = M(sph(0.06, 8, 6), bm(0xff9de2), sx * 0.2, 0.46, 0.3, body); bl.scale.z = 0.3; bl.userData.noOutline = true; }
      const mo = M(new THREE.TorusGeometry(0.05, 0.015, 6, 10, Math.PI), bm(INK), 0, 0.43, 0.34, body); mo.userData.noOutline = true;
      break;
    }
  }
  addOutline(g);
  g.userData.parts = parts;
  return g;
}

function blobShadow() {
  const tex = faceTexture((g) => { const gr = g.createRadialGradient(128, 128, 10, 128, 128, 128); gr.addColorStop(0, 'rgba(30,10,50,0.55)'); gr.addColorStop(1, 'rgba(30,10,50,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); });
  return () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.renderOrder = 1; scene.add(m); return m; };
}
const makeShadow = blobShadow();
const _sn = new THREE.Vector3(), _sz = new THREE.Vector3(0, 0, 1);
function placeShadow(sh, x, y, z, size) {
  let gy = Math.floor(y);
  for (let i = 0; i < 12 && gy > 0 && !solidAt(Math.floor(x), gy - 1, Math.floor(z)); i++) gy--;
  const sk = skinHeight(x, z, gy);
  const ground = sk ? sk.h : gy, dist = Math.max(0, y - ground);
  sh.position.set(x, ground + 0.05, z);
  if (sk) _sn.set(-sk.gx, 1, -sk.gz).normalize(); else _sn.set(0, 1, 0);
  sh.quaternion.setFromUnitVectors(_sz, _sn);
  const s = size * clamp(1 - dist * 0.12, 0.3, 1);
  sh.scale.set(s, s, 1);
  sh.visible = dist < 10;
}

// ============================================================ entities & physics
function makeEntity(x, y, z, w, h) { return { x, y, z, w, h, vx: 0, vy: 0, vz: 0, onGround: false, rot: 0, anim: 0, stepUp: 0 }; }
function collidesBox(x, y, z, w, h) {
  const x0 = Math.floor(x - w / 2), x1 = Math.floor(x + w / 2 - 1e-4), y0 = Math.floor(y), y1 = Math.floor(y + h - 1e-4), z0 = Math.floor(z - w / 2), z1 = Math.floor(z + w / 2 - 1e-4);
  for (let yy = y0; yy <= y1; yy++) for (let zz = z0; zz <= z1; zz++) for (let xx = x0; xx <= x1; xx++) if (solidAt(xx, yy, zz)) return true;
  return false;
}
function moveAxis(e, axis, dt) {
  const v = axis === 'x' ? e.vx : e.vz;
  if (!v) return;
  const nx = axis === 'x' ? e.x + v * dt : e.x, nz = axis === 'z' ? e.z + v * dt : e.z;
  if (!collidesBox(nx, e.y, nz, e.w, e.h)) { e.x = nx; e.z = nz; return; }
  if (e.onGround && !collidesBox(nx, e.y + 1.01, nz, e.w, e.h) && !collidesBox(e.x, e.y + 1.01, e.z, e.w, e.h)) {
    e.x = nx; e.z = nz; e.y += 1.01; e.stepUp += 1.01; e.gOff = (e.gOff || 0) - 1.01; return;
  }
  const p = axis === 'x' ? nx : nz;
  const r = v > 0 ? Math.floor(p + e.w / 2) - e.w / 2 - 1e-3 : Math.floor(p - e.w / 2) + 1 + e.w / 2 + 1e-3;
  if (axis === 'x') { e.x = r; e.vx = 0; } else { e.z = r; e.vz = 0; }
  e.blocked = true;
}
function moveEntity(e, dt, gravity = true) {
  if (gravity) e.vy = Math.max(e.vy - GRAV * dt, -MAXFALL);
  e.blocked = false;
  moveAxis(e, 'x', dt); moveAxis(e, 'z', dt);
  const wasGround = e.onGround;
  e.onGround = false;
  const ny = e.y + e.vy * dt;
  if (collidesBox(e.x, ny, e.z, e.w, e.h)) {
    if (e.vy < 0) { e.y = Math.floor(ny) + 1 + 1e-3; e.onGround = true; if (!wasGround && e.vy < -16 && e === player) floatText(e.x, e.y + 1.5, e.z, 'bonk', '#fff'); }
    else e.y = Math.floor(ny + e.h) - e.h - 1e-3;
    e.vy = 0;
  } else e.y = ny;
  e.stepUp = Math.max(0, e.stepUp - dt * 8);
}
function groundY(x, z, fromY) {
  let y = Math.floor(fromY);
  for (; y > 0; y--) if (solidAt(Math.floor(x), y - 1, Math.floor(z))) return y;
  return 0;
}

let playerModel, playerShadow;
function newPlayer(x, y, z) { const p = makeEntity(x, y, z, 0.6, 1.55); Object.assign(p, { swing: 0, jumpLock: 0, thinkT: 4, say: null, sayT: 0, thought: null, thoughtT: 0, using: null, blink: 2 }); return p; }

function spawnCritters() {
  for (const c of critters) { scene.remove(c.model); scene.remove(c.shadow); }
  critters = [];
  const r = mulberry32(seed + 77);
  CRITTER_TYPES.forEach((ct, i) => {
    const a = (i / CRITTER_TYPES.length) * Math.PI * 2 + r(), d = ct.still ? 5.5 : 7 + r() * 10;
    const x = clamp(SPAWN.x + Math.cos(a) * d, 3, SX - 3), z = clamp(SPAWN.z + Math.sin(a) * d, 3, SZ - 3);
    // stand on the grass, not on a mushroom cap or a cheese island above it
    let gy = top[Math.floor(x) + SX * Math.floor(z)];
    for (let yy = gy; yy > 0; yy--) if (getB(Math.floor(x), yy, Math.floor(z)) === B.GRASS && !opaque(Math.floor(x), yy + 1, Math.floor(z)) && !opaque(Math.floor(x), yy + 2, Math.floor(z))) { gy = yy; break; }
    const y = gy + 1.2 + (ct.fly ? 2 : 0);
    const e = makeEntity(x, y, z, 0.7, ct.h);
    Object.assign(e, { type: i, kind: ct.kind, name: ct.name, think: 0, dir: null, say: null, sayT: 0, phase: r() * 10, id: 'c' + i });
    e.model = buildCritterModel(ct.kind); scene.add(e.model);
    e.shadow = makeShadow();
    critters.push(e);
  });
}

function updateCritter(c, dt) {
  const ct = CRITTER_TYPES[c.type];
  c.think -= dt;
  if (c.think <= 0) { c.think = 1.5 + Math.random() * 3; c.dir = ct.still || Math.random() < 0.35 ? null : Math.random() * Math.PI * 2; }
  const sp = ct.kind === 'snail' ? 0.7 : ct.kind === 'jelly' ? 1.4 : ct.kind === 'golem' ? 1.1 : ct.kind === 'sack' ? 1.2 : ct.kind === 'bunny' ? 2.3 : 1.9;
  if (c.dir !== null) { c.vx = Math.sin(c.dir) * sp; c.vz = Math.cos(c.dir) * sp; } else { c.vx = c.vz = 0; }
  // look at player when close and idle
  const dx = player.x - c.x, dz = player.z - c.z, d = Math.hypot(dx, dz);
  const shy = ct.kind === 'golem' && d < 3.2; // Pebblesworth turns away when you get close
  const targetRot = c.dir !== null ? c.dir : shy ? Math.atan2(-dx, -dz) : (d < 6 ? Math.atan2(dx, dz) : c.rot);
  c.rot = angLerp(c.rot, targetRot, dt * 5);
  if (ct.fly) {
    c.phase += dt;
    moveEntity(c, dt, false);
    const gy = groundY(c.x, c.z, c.y + 1);
    c.vy = (gy + 2.2 + Math.sin(c.phase * 1.6) * 0.6 - c.y) * 1.8;
  } else {
    moveEntity(c, dt);
    if (c.blocked && c.onGround && !ct.still) c.vy = 8;
    if (ct.kind === 'jelly' && c.onGround && Math.random() < dt * 0.5) c.vy = 7;
    if (ct.kind === 'bunny' && c.onGround && c.dir !== null && Math.random() < dt * 2.5) c.vy = 5.5; // hop hop haunt
  }
  if (c.dir !== null && c.blocked) c.think = 0;
  c.anim += dt * (c.dir !== null ? 8 : 2);
  if (c.sayT > 0) c.sayT -= dt; else c.say = null;
  if (d < 6 && !c.say && Math.random() < dt * 0.12) { c.say = pick(ct.lines); c.sayT = 4; }
}
function angLerp(a, b, t) { let d = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI; if (d < -Math.PI) d += Math.PI * 2; return a + d * Math.min(1, t); }

function animateCritter(c, t, dt) {
  const m = c.model, p = m.userData.parts;
  groundOffset(c, dt, !!CRITTER_TYPES[c.type].fly);
  m.position.set(c.x, c.y + c.gOff, c.z);
  m.rotation.y = c.rot;
  const moving = c.dir !== null;
  switch (c.kind) {
    case 'teapot': p.body.position.y = moving ? Math.abs(Math.sin(c.anim)) * 0.06 : 0; p.body.rotation.z = Math.sin(c.anim) * 0.08;
      if (p.legs) { p.legs[0].rotation.x = Math.sin(c.anim) * 0.6; p.legs[1].rotation.x = -Math.sin(c.anim) * 0.6; } break;
    case 'jelly': { const s = 1 + Math.sin(t * 6 + c.phase) * 0.07 + (c.onGround ? 0 : 0.12); p.body.scale.set(1 / Math.sqrt(s), s, 1 / Math.sqrt(s));
      p.eye.position.x = Math.sin(t * 1.3 + c.phase) * 0.18; p.eye.position.y = 0.4 + Math.cos(t * 1.7) * 0.15; p.eye.rotation.y = Math.sin(t * 0.9) * 0.8; break; }
    case 'moth': p.wings[0].rotation.y = Math.sin(t * 18) * 0.7; p.wings[1].rotation.y = -Math.sin(t * 18) * 0.7; p.body.rotation.x = 0.15; break;
    case 'sock': p.body.position.y = c.onGround ? Math.abs(Math.sin(c.anim * 0.8)) * 0.15 : 0.1; p.body.rotation.z = Math.sin(c.anim) * 0.1; break;
    case 'snail': p.body.position.y = Math.sin(t * 2 + c.phase) * 0.03; break;
    case 'golem': { const w = Math.sin(c.anim * 0.7);
      p.body.position.y = moving ? Math.abs(w) * 0.05 : 0; p.body.rotation.z = w * 0.05;
      p.arms[0].rotation.x = w * 0.5; p.arms[1].rotation.x = -w * 0.5; p.legs[0].position.z = w * 0.08; p.legs[1].position.z = -w * 0.08;
      const blink = Math.sin(t * 0.9 + c.phase) > 0.97; p.eyes.forEach((e) => { e.scale.y = blink ? 0.1 : 0.7; }); break; }
    case 'sack': { const w = Math.sin(c.anim * 0.8);
      p.body.rotation.z = (moving ? w * 0.14 : Math.sin(t * 1.3 + c.phase) * 0.04); p.body.position.y = moving ? Math.abs(w) * 0.06 : 0;
      p.arms[0].rotation.x = w * 0.6; p.arms[1].rotation.x = -w * 0.6; p.legs[0].position.z = 0.04 + w * 0.07; p.legs[1].position.z = 0.04 - w * 0.07;
      p.btn.rotation.z = 0.2 + Math.sin(t * 0.6 + c.phase) * 0.3; break; }
    case 'bunny': { const air = !c.onGround;
      p.body.scale.set(1, air ? 1.08 : 1 - Math.max(0, Math.sin(t * 3 + c.phase)) * 0.03, 1);
      p.ears[0].rotation.z = 0.2 + (air ? -0.25 : Math.sin(t * 2.1 + c.phase) * 0.1); p.ears[1].rotation.z = -0.2 + (air ? 0.25 : Math.sin(t * 1.7 + c.phase) * 0.15) - 0.25;
      p.head.rotation.z = Math.sin(t * 0.8 + c.phase) * 0.12; break; }
    case 'oracle': p.body.position.y = 0.52 + Math.sin(t * 1.4 + c.phase) * 0.015; p.body.rotation.z = Math.sin(t * 0.7 + c.phase) * 0.05;
      p.orb.rotation.y = t * 1.3; p.orb.children[0].position.y = 0.45 + Math.sin(t * 2.2) * 0.08; p.orb.children[0].rotation.y = t * 3;
      p.feathers.forEach((f, i) => { f.scale.y = 1 + Math.sin(t * 3 + i) * 0.08; }); break;
    case 'ghost': p.body.rotation.z = Math.sin(t * 1.5 + c.phase) * 0.1; p.skirt.forEach((s, i) => { s.position.y = 0.03 + Math.sin(t * 5 + i) * 0.04; }); break;
  }
  if (p.eye && !moving && Math.hypot(player.x - c.x, player.z - c.z) < 7) {
    const hw = new THREE.Vector3(player.x, player.y + 1.2, player.z);
    p.eye.lookAt(hw);
  }
  placeShadow(c.shadow, c.x, c.y, c.z, 0.9);
}

// ============================================================ particles & labels
const PMAX = 500;
const pMesh = new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.75, 0), new THREE.MeshBasicMaterial(), PMAX); // little gem sparks
pMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
pMesh.setColorAt(0, new THREE.Color());
pMesh.frustumCulled = false;
scene.add(pMesh);
let particles = [];
const _m4 = new THREE.Matrix4(), _q = new THREE.Quaternion(), _v = new THREE.Vector3(), _s = new THREE.Vector3(), _c = new THREE.Color(), _e = new THREE.Euler();
function spawnParticle(x, y, z, color, o = {}) {
  if (particles.length >= PMAX) particles.shift();
  particles.push({ x, y, z, vx: (Math.random() - 0.5) * (o.spread ?? 4), vy: Math.random() * (o.up ?? 4) + 1, vz: (Math.random() - 0.5) * (o.spread ?? 4), life: 0.7 + Math.random() * 0.6, max: 1.3, color: new THREE.Color(color), size: o.size ?? (0.08 + Math.random() * 0.08), grav: o.grav ?? 14, spin: Math.random() * 10 });
}
function burst(x, y, z, color, n = 10, o) { for (let i = 0; i < n; i++) spawnParticle(x, y, z, Array.isArray(color) ? pick(color) : color, o); }
function confetti(n) { burst(player.x, player.y + 1.4, player.z, ['#ff5fb7', '#ffe066', '#7bffb2', '#34d0ff', '#9b5bff', '#ff8a3d'], n, { spread: 9, up: 9, size: 0.12, grav: 10 }); }
function updateParticles(dt) {
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.vy -= p.grav * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.life -= dt;
    if (p.life <= 0) particles.splice(i, 1);
  }
  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    const s = p.size * clamp(p.life / (p.max * 0.4), 0, 1);
    _e.set(p.spin * p.life, p.spin * p.life * 0.7, 0); _q.setFromEuler(_e);
    _m4.compose(_v.set(p.x, p.y, p.z), _q, _s.set(s, s, s));
    pMesh.setMatrixAt(i, _m4); pMesh.setColorAt(i, p.color);
  }
  pMesh.count = particles.length;
  pMesh.instanceMatrix.needsUpdate = true;
  if (pMesh.instanceColor) pMesh.instanceColor.needsUpdate = true;
}

const labels = $('#labels');
const floats = [];
function floatText(x, y, z, text, color) {
  const el = document.createElement('div'); el.className = 'float'; el.textContent = text; el.style.color = color;
  labels.appendChild(el);
  floats.push({ el, x, y, z, life: 1.5 });
}
const bubbleEls = {};
function bubble(id) {
  if (!bubbleEls[id]) { const el = document.createElement('div'); el.className = 'bubble'; labels.appendChild(el); bubbleEls[id] = el; }
  return bubbleEls[id];
}
const tagEls = {};
function tag(id) { if (!tagEls[id]) { const el = document.createElement('div'); el.className = 'nametag'; labels.appendChild(el); tagEls[id] = el; } return tagEls[id]; }
const _p = new THREE.Vector3();
function project(x, y, z) {
  _p.set(x, y, z).project(camera);
  if (_p.z > 1 || _p.z < -1) return null;
  return [(_p.x * 0.5 + 0.5) * VW, (-_p.y * 0.5 + 0.5) * VH];
}
function placeEl(el, x, y, z, show, maxDist = 22) {
  const d = camera.position.distanceTo(_p.set(x, y, z));
  const s = show && d < maxDist ? project(x, y, z) : null;
  if (!s) { el.style.display = 'none'; return; }
  el.style.display = 'block';
  el.style.transform = `translate(${s[0]}px, ${s[1]}px) translate(-50%, -100%)`;
}
function updateLabels(dt) {
  for (let i = floats.length - 1; i >= 0; i--) {
    const f = floats[i]; f.life -= dt; f.y += dt * 1.2;
    if (f.life <= 0) { f.el.remove(); floats.splice(i, 1); continue; }
    placeEl(f.el, f.x, f.y, f.z, true, 40);
    f.el.style.opacity = clamp(f.life / 0.6, 0, 1);
  }
  // player bubble
  const pb = bubble('player');
  if (player.sayT > 0 && player.say) { pb.textContent = player.say; pb.classList.remove('thought'); placeEl(pb, player.x, player.y + 2.1, player.z, true, 40); }
  else if (player.thoughtT > 0 && player.thought) { pb.textContent = player.thought; pb.classList.add('thought'); placeEl(pb, player.x, player.y + 2.1, player.z, true, 40); }
  else pb.style.display = 'none';
  for (const c of critters) {
    const b = bubble(c.id);
    const hy = c.y + CRITTER_TYPES[c.type].h + 0.5;
    if (c.say && c.sayT > 0) { b.textContent = c.say; placeEl(b, c.x, hy, c.z, true); } else b.style.display = 'none';
    const tg = tag(c.id);
    const req = requests.find((r) => r.critter === c.type);
    tg.textContent = (req ? '❗ ' : '') + c.name;
    tg.classList.toggle('req', !!req);
    const near = Math.hypot(c.x - player.x, c.z - player.z) < 5;
    placeEl(tg, c.x, hy - 0.1, c.z, (near || req) && !(c.say && c.sayT > 0), req ? 30 : 22);
  }
}

// ============================================================ inventory & economy
function addItem(id, n = 1) { inv[id] = (inv[id] || 0) + n; if (inv[id] <= 0) delete inv[id]; hotbarDirty = true; }
function has(cost) { for (const k in cost) if ((inv[k] || 0) < cost[k]) return false; return true; }
function moodValue() { let s = 0; for (const n of NEEDS) s += needs[n.id]; return s / NEEDS.length; }
function moodMult() { return Math.max(mr('grin') ? 1 : 0, 0.5 + moodValue() / 100); }
function xpNeed(l = level) { return 40 + l * 35; }
function gainXP(n) {
  xp += n;
  while (xp >= xpNeed()) { xp -= xpNeed(); level++; toast(`🎉 LEVEL ${level}! Your gremlin feels taller (it isn't).`, 'gold'); toast('🧬 +1 Mutation Point. Press K to grow something new.', 'pink'); confetti(50); sfx('level'); }
  hudDirty = true;
}
// real = a real-life task, ritual or focus session (Golden Grin and the coin omen boost those)
function reward(baseCoins, baseXp, label, real = false) {
  const boost = real ? (mr('grin') ? 1.25 : 1) * (omenIs('coin') ? 1.15 : 1) : 1;
  const c = Math.max(1, Math.round(baseCoins * moodMult() * boost));
  coins += c; gainXP(baseXp);
  toast(`${label} +${c}🪙 +${baseXp}xp`, 'green');
  floatText(player.x, player.y + 2, player.z, `+${c}🪙`, '#ffe066');
  hudDirty = true;
  return c;
}
function grantOddity(reason) {
  const unseen = ODDITIES.filter(([, n]) => !oddities[n]);
  const pool = unseen.length && Math.random() < 0.8 ? unseen : ODDITIES;
  const [e, n] = pick(pool);
  const isNew = !oddities[n];
  oddities[n] = (oddities[n] || 0) + 1;
  toast(`${e} ${isNew ? 'NEW ODDITY' : 'Oddity'}: ${n}${reason ? ' — ' + reason : ''}`, 'pink');
  if (isNew && oddFound() % 4 === 0) toast('🧬 Four new oddities! +1 Mutation Point (K).', 'pink');
  needs.weird = clamp(needs.weird + 15, 0, 100);
}

// block icons (isometric)
const iconCache = {};
function hexCss(hex, k = 1) { const r = Math.min(255, ((hex >> 16) & 255) * k) | 0, g = Math.min(255, ((hex >> 8) & 255) * k) | 0, b = Math.min(255, (hex & 255) * k) | 0; return `rgb(${r},${g},${b})`; }
function blockIcon(bid) {
  if (iconCache[bid]) return iconCache[bid];
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
  const def = BLOCKS[bid];
  const poly = (pts, fill, lw = 2.5) => { g.beginPath(); g.moveTo(...pts[0]); for (const p of pts.slice(1)) g.lineTo(...p); g.closePath(); g.fillStyle = fill; g.fill(); if (lw) { g.lineWidth = lw; g.strokeStyle = '#2b1347'; g.stroke(); } };
  if (BOXY[bid]) { // built blocks: a slightly lopsided box
    const topC = bid === B.LAMP ? 0x9a5a2a : def.c, side = bid === B.LAMP ? 0xffd36b : def.c;
    const T = [[33, 6], [58, 18], [31, 31], [7, 20]], L = [[7, 20], [31, 31], [32, 59], [6, 46]], R = [[31, 31], [58, 18], [57, 46], [32, 59]];
    poly(T, hexCss(topC)); poly(L, hexCss(side, 0.82)); poly(R, hexCss(side, 0.68));
    if (bid === B.LAMP) { g.fillStyle = '#5a2a10'; g.fillRect(12, 34, 5, 5); g.fillRect(22, 38, 5, 5); g.fillRect(14, 46, 12, 3); g.fillRect(38, 38, 5, 5); g.fillRect(48, 34, 5, 5); }
    if (bid === B.BRICK) { g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.moveTo(10, 30); g.lineTo(28, 50); g.moveTo(36, 50); g.lineTo(54, 30); g.stroke(); }
    if (bid === B.PLANK) { g.strokeStyle = '#8a5a3a'; g.lineWidth = 2; g.beginPath(); g.moveTo(9, 33); g.lineTo(30, 45); g.moveTo(34, 45); g.lineTo(55, 32); g.stroke(); }
  } else { // natural blocks: a chunky faceted pebble, lit from the top left
    const P = [[30, 4], [52, 12], [60, 34], [48, 57], [22, 60], [5, 42], [9, 16]], C = [28, 30];
    const facets = [];
    for (let i = 0; i < P.length; i++) {
      const p = P[i], q = P[(i + 1) % P.length];
      const mx = (p[0] + q[0]) / 2 - 32, my = (p[1] + q[1]) / 2 - 32;
      const k = 1.08 - Math.max(0, (mx + my) / 70) * 0.55;
      facets.push([[C, p, q], k]);
    }
    const top = bid === B.GRASS ? BIOME_GRASS[0] : def.c;
    for (const [pts, k] of facets) poly(pts, hexCss(top, k), 0);
    g.lineWidth = 1; g.strokeStyle = 'rgba(43,19,71,0.35)';
    for (const p of P) { g.beginPath(); g.moveTo(...C); g.lineTo(...p); g.stroke(); }
    g.beginPath(); g.moveTo(...P[0]); for (const p of P.slice(1)) g.lineTo(...p); g.closePath(); g.lineWidth = 3; g.strokeStyle = '#2b1347'; g.stroke();
    const dots = (col, pts) => { g.fillStyle = col; for (const [x, y, r] of pts) { g.beginPath(); g.moveTo(x, y - r); g.lineTo(x + r, y); g.lineTo(x, y + r); g.lineTo(x - r, y); g.fill(); } };
    if (bid === B.CAP || bid === B.CAPB) dots('#fff', [[24, 18, 5], [42, 24, 4], [17, 40, 4], [40, 44, 5]]);
    if (bid === B.CHEESE) dots('#f2b630', [[30, 18, 5], [17, 40, 4], [45, 38, 4]]);
    if (bid === B.SOCK) dots('#ff6fb5', [[22, 22, 5], [40, 40, 5]]);
    if (bid === B.GLITTER) dots('#fff7a8', [[22, 20, 4], [40, 26, 3], [30, 44, 4], [47, 44, 3]]);
  }
  const url = c.toDataURL();
  iconCache[bid] = url;
  return url;
}
function itemIcon(id) {
  const it = ITEMS[id];
  if (!it) return '❔';
  if (it.kind === 'block') return `<img src="${blockIcon(it.block)}" alt="">`;
  return it.icon || '❔';
}

function rebuildHotbar() {
  const order = ['pick', 'dirt', 'stone', 'plank', 'brick', 'wood', 'cheese', 'cap', 'capb', 'goo', 'lamp', 'bun', 'joke', 'soap', 'nap', 'pickle'];
  const furnIds = Object.keys(FURN).map((k) => 'f_' + k);
  const prevId = hotbarItems[selected];
  hotbarItems = ['pick'];
  for (const id of [...furnIds, ...order]) if (id !== 'pick' && inv[id] > 0) hotbarItems.push(id);
  hotbarItems = hotbarItems.slice(0, 12);
  const ni = hotbarItems.indexOf(prevId);
  selected = ni >= 0 ? ni : clamp(selected, 0, hotbarItems.length - 1);
  $('#hotbar').innerHTML = hotbarItems.map((id, i) => `<div class="slot ${i === selected ? 'sel' : ''}" data-i="${i}" title="${esc(ITEMS[id].name)}">
    ${i < 9 ? `<span class="key">${i + 1}</span>` : ''}${itemIcon(id)}${id !== 'pick' ? `<span class="cnt">${inv[id]}</span>` : ''}</div>`).join('');
  const it = ITEMS[hotbarItems[selected]];
  $('#tooltip').textContent = it.name + (it.kind === 'furn' ? ' — R to rotate' : '');
  hotbarDirty = false;
  updateHeld();
}
$('#hotbar').addEventListener('click', (e) => { const s = e.target.closest('.slot'); if (!s) return; selected = +s.dataset.i; hotbarDirty = true; });
function updateHeld() {
  if (!playerModel) return;
  const u = playerModel.userData, it = ITEMS[hotbarItems[selected]];
  u.tool.visible = it.kind === 'tool';
  u.held.visible = it.kind === 'block';
  if (it.kind === 'block') u.held.material = tm(BLOCKS[it.block].top ?? BLOCKS[it.block].c);
}

// ============================================================ furniture
function furnDims(type, r) { const d = FURN[type]; return r % 2 ? { w: d.d, h: d.h, d: d.w } : { w: d.w, h: d.h, d: d.d }; }
function furnCellsOf(f) { const D = furnDims(f.type, f.r); const out = []; for (let x = f.x; x < f.x + D.w; x++) for (let y = f.y; y < f.y + D.h; y++) for (let z = f.z; z < f.z + D.d; z++) out.push([x, y, z]); return out; }
function furnAtCell(x, y, z) { if (!furnCells.has(I(x, y, z))) return null; return furniture.find((f) => furnCellsOf(f).some(([a, b, c]) => a === x && b === y && c === z)) || null; }
function canPlaceFurn(type, x, y, z, r) {
  const D = furnDims(type, r);
  for (let dx = 0; dx < D.w; dx++) for (let dz = 0; dz < D.d; dz++) {
    if (!inBounds(x + dx, y, z + dz) || !opaque(x + dx, y - 1, z + dz)) return false;
    for (let dy = 0; dy < D.h; dy++) {
      const b = getB(x + dx, y + dy, z + dz);
      if (!inBounds(x + dx, y + dy, z + dz) || (b !== B.AIR && b !== B.DECO) || furnCells.has(I(x + dx, y + dy, z + dz))) return false;
    }
  }
  const ent = [player, ...critters];
  for (const e of ent) if (e.x + e.w / 2 > x && e.x - e.w / 2 < x + D.w && e.z + e.w / 2 > z && e.z - e.w / 2 < z + D.d && e.y < y + D.h && e.y + e.h > y) return false;
  return true;
}
function addFurniture(f) {
  for (const [x, y, z] of furnCellsOf(f)) { if (getB(x, y, z) === B.DECO) setB(x, y, z, B.AIR); furnCells.add(I(x, y, z)); }
  f.t = Math.random() * 10;
  f.group = buildFurnModel(f);
  scene.add(f.group);
  furniture.push(f);
}
function removeFurniture(f) {
  for (const [x, y, z] of furnCellsOf(f)) furnCells.delete(I(x, y, z));
  scene.remove(f.group);
  furniture.splice(furniture.indexOf(f), 1);
}
function supportsFurniture(x, y, z) { return furnCells.has(I(x, y + 1, z)); }

function buildFurnModel(f) {
  const def = FURN[f.type], { w, h, d } = def;
  const outer = new THREE.Group();
  const D = furnDims(f.type, f.r);
  outer.position.set(f.x + D.w / 2, f.y, f.z + D.d / 2);
  outer.rotation.y = -f.r * Math.PI / 2;
  const g = new THREE.Group(); g.position.set(-w / 2, 0, -d / 2); outer.add(g);
  const anim = [];
  switch (f.type) {
    case 'board': {
      for (const x of [0.3, 1.7]) M(box(0.14, 2.7, 0.14), tm(0x8a5a3a), x, 1.35, 0.5, g);
      M(box(1.9, 1.3, 0.14), tm(0xc98b5a), 1, 2.05, 0.5, g);
      const notes = [0xffffff, 0xffe066, 0x7bffb2, 0xff9de2, 0x8fe3ff];
      notes.forEach((c, i) => { const n = M(box(0.36, 0.3, 0.02), tm(c), 0.45 + (i % 3) * 0.55, 2.3 - Math.floor(i / 3) * 0.48, 0.58, g); n.rotation.z = (hash3(i, 1, 2, 3) - 0.5) * 0.4; n.userData.noOutline = true; });
      const pin = M(sph(0.08, 8, 6), tm(0xff3b6b), 1.8, 2.65, 0.6, g); pin.userData.noOutline = true;
      const bat = new THREE.Group(); bat.position.set(1, 2.78, 0.5); g.add(bat);
      M(sph(0.12, 10, 8), tm(0x3a2060), 0, 0.08, 0, bat);
      const wl = M(cone(0.12, 0.3, 3), tm(0x3a2060), -0.18, 0.08, 0, bat), wr = M(cone(0.12, 0.3, 3), tm(0x3a2060), 0.18, 0.08, 0, bat);
      wl.rotation.z = Math.PI / 2; wr.rotation.z = -Math.PI / 2;
      for (const sx of [-1, 1]) { const e = M(sph(0.03, 6, 4), bm(0xffe066), sx * 0.05, 0.12, 0.11, bat); e.userData.noOutline = true; M(cone(0.03, 0.08, 4), tm(0x3a2060), sx * 0.07, 0.22, 0, bat); }
      anim.push((t) => { const fl = Math.sin(t * 3) > 0.8 ? Math.sin(t * 30) * 0.5 : 0; wl.rotation.x = fl; wr.rotation.x = -fl; pin.visible = tasks.length > 0; pin.scale.setScalar(1 + Math.sin(t * 6) * 0.2); });
      break;
    }
    case 'desk': {
      M(box(1.9, 0.12, 0.9), tm(0xc98b5a), 1, 0.95, 0.5, g);
      for (const [x, z] of [[0.15, 0.15], [1.85, 0.15], [0.15, 0.85], [1.85, 0.85]]) M(box(0.1, 0.9, 0.1), tm(0x8a5a3a), x, 0.45, z, g);
      const pot = new THREE.Group(); pot.position.set(0.6, 1.01, 0.5); g.add(pot);
      M(sph(0.22, 14, 10), tm(0x5cc8d6), 0, 0.18, 0, pot).scale.y = 0.8;
      const sp = M(cyl(0.03, 0.05, 0.22, 6), tm(0x5cc8d6), 0.24, 0.24, 0, pot); sp.rotation.z = -0.9;
      M(cyl(0.1, 0.12, 0.05, 10), tm(0xff9fcf), 0, 0.36, 0, pot);
      const pe = eyeball(0.07, 0xc0367a); pe.position.set(0, 0.2, 0.18); pot.add(pe);
      M(box(0.4, 0.04, 0.3), tm(0xfff6ea), 1.35, 1.03, 0.5, g);
      M(cyl(0.05, 0.05, 0.2, 8), tm(0xfff6ea), 1.7, 1.11, 0.3, g);
      const flame = M(sph(0.05, 6, 6), bm(0xffc861), 1.7, 1.26, 0.3, g); flame.userData.noOutline = true;
      anim.push((t) => { pot.rotation.z = focus ? Math.sin(t * 20) * 0.06 : 0; flame.scale.y = 1.2 + Math.sin(t * 13) * 0.3; if (focus && Math.random() < 0.15) spawnParticle(f.x + (f.r % 2 ? 0.5 : 0.6), f.y + 1.6, f.z + 0.5, '#ffffff', { spread: 0.4, up: 1.5, grav: -1, size: 0.12 }); });
      break;
    }
    case 'bed': {
      M(box(2.9, 0.5, 1.8), tm(0x6b3fa0), 1.5, 0.3, 1, g);
      M(box(2.95, 0.08, 1.85), tm(0xff9fcf), 1.5, 0.56, 1, g).userData.noOutline = true;
      M(box(0.18, 1.0, 1.9), tm(0x6b3fa0), 0.1, 0.55, 1, g);
      const cross = M(box(0.04, 0.4, 0.08), tm(0xff9fcf), 0.0, 0.65, 1, g); cross.userData.noOutline = true;
      M(box(0.04, 0.08, 0.26), tm(0xff9fcf), 0.0, 0.72, 1, g).userData.noOutline = true;
      M(box(0.45, 0.2, 1.2), tm(0xfff6ea), 0.5, 0.68, 1, g);
      const noodles = [];
      for (let i = 0; i < 6; i++) {
        const pts = []; for (let k = 0; k <= 10; k++) pts.push(new THREE.Vector3(0.8 + k * 0.2, 0.66 + Math.sin(k * 1.4 + i) * 0.05, 0.35 + i * 0.26 + Math.sin(k * 0.9 + i * 2) * 0.08));
        const n = M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 30, 0.05, 6), tm(0xffd166), 0, 0, 0, g); noodles.push(n);
      }
      anim.push((t) => noodles.forEach((n, i) => { n.position.y = Math.sin(t * 2 + i) * 0.02; }));
      break;
    }
    case 'fridge': {
      M(box(0.9, 1.9, 0.9), tm(0x9fe7d0), 0.5, 0.95, 0.5, g);
      M(box(0.92, 0.04, 0.02), bm(INK), 0.5, 1.25, 0.96, g).userData.noOutline = true;
      M(box(0.06, 0.4, 0.06), tm(0x2b1347), 0.82, 1.55, 0.97, g);
      const e1 = eyeball(0.1); e1.position.set(0.3, 0.95, 0.94); g.add(e1);
      const e2 = eyeball(0.13); e2.position.set(0.62, 0.98, 0.94); g.add(e2);
      const mouth = new THREE.Group(); mouth.position.set(0.48, 0.6, 0.95); g.add(mouth);
      M(box(0.5, 0.16, 0.02), bm(0x5a1030), 0, 0, 0, mouth).userData.noOutline = true;
      for (let i = 0; i < 5; i++) M(cone(0.04, 0.08, 4), tm(0xffffff), -0.2 + i * 0.1, 0.05, 0.02, mouth).rotation.x = Math.PI;
      const toast1 = M(box(0.22, 0.26, 0.08), tm(0xe8a050), 0.35, 1.95, 0.5, g), toast2 = M(box(0.22, 0.26, 0.08), tm(0xe8a050), 0.65, 1.95, 0.5, g);
      anim.push((t) => { toast1.position.y = 1.95 + Math.max(0, Math.sin(t * 1.5)) * 0.35; toast2.position.y = 1.95 + Math.max(0, Math.sin(t * 1.5 + 1)) * 0.3; mouth.scale.y = 1 + Math.max(0, Math.sin(t * 3)) * 0.8; });
      break;
    }
    case 'tv': {
      M(box(1.8, 1.3, 0.85), tm(0xff9a5a), 1, 0.85, 0.5, g);
      const scr = M(new THREE.PlaneGeometry(1.2, 0.9), new THREE.MeshBasicMaterial({ color: 0xffffff }), 0.85, 0.88, 0.93, g); scr.userData.noOutline = true;
      const face = new THREE.Group(); face.position.set(0.85, 0.88, 0.94); g.add(face);
      for (const sx of [-1, 1]) M(box(0.12, 0.16, 0.01), bm(INK), sx * 0.22, 0.12, 0, face).userData.noOutline = true;
      const mo = M(new THREE.CircleGeometry(0.16, 16, Math.PI, Math.PI), bm(INK), 0, -0.05, 0, face); mo.userData.noOutline = true;
      for (const y of [1.1, 0.75]) M(cyl(0.06, 0.06, 0.05, 10), tm(0x2b1347), 1.65, y, 0.93, g).rotation.x = Math.PI / 2;
      for (const sx of [-1, 1]) { const a = M(cyl(0.02, 0.02, 0.7, 5), tm(0x2b1347), 1 + sx * 0.25, 1.75, 0.5, g); a.rotation.z = -sx * 0.5; M(sph(0.06, 6, 4), tm(0xff5fb7), 0, 0.35, 0, a); }
      for (const x of [0.3, 1.7]) M(box(0.12, 0.2, 0.12), tm(0x2b1347), x, 0.1, 0.5, g);
      anim.push((t) => { scr.material.color.setHSL((t * 0.2) % 1, 0.8, 0.75); mo.scale.y = 1 + Math.abs(Math.sin(t * 10)) * 0.6; face.rotation.z = Math.sin(t * 5) * 0.1; });
      break;
    }
    case 'tub': {
      M(box(2.7, 0.75, 1.7), tm(0xffffff), 1.5, 0.5, 1, g);
      const water = M(new THREE.PlaneGeometry(2.5, 1.5), new THREE.MeshBasicMaterial({ color: 0x9fe3ff }), 1.5, 0.84, 1, g); water.rotation.x = -Math.PI / 2; water.userData.noOutline = true;
      for (const [x, z] of [[0.3, 0.3], [2.7, 0.3], [0.3, 1.7], [2.7, 1.7]]) M(sph(0.12, 8, 6), tm(0xffd43b), x, 0.1, z, g);
      const bubbles = [];
      for (let i = 0; i < 9; i++) { const b = M(sph(0.12 + (i % 3) * 0.05, 10, 8), new THREE.MeshToonMaterial({ color: new THREE.Color().setHSL(0.5 + i * 0.05, 0.8, 0.85), gradientMap: gradTex, transparent: true, opacity: 0.8 }), 0.5 + (i % 5) * 0.5, 0.95, 0.5 + Math.floor(i / 5) * 0.7, g); b.userData.noOutline = true; bubbles.push(b); }
      const duck = new THREE.Group(); duck.position.set(2.2, 0.9, 1.2); g.add(duck);
      M(sph(0.16, 10, 8), tm(0xffd43b), 0, 0, 0, duck).scale.set(1.2, 0.8, 1);
      M(sph(0.1, 10, 8), tm(0xffd43b), 0, 0.17, 0.08, duck);
      M(cone(0.04, 0.1, 6), tm(0xff8a3d), 0, 0.15, 0.2, duck).rotation.x = Math.PI / 2;
      const de = eyeball(0.045, 0xc0367a); de.position.set(0.05, 0.21, 0.15); duck.add(de);
      anim.push((t) => { bubbles.forEach((b, i) => { b.position.y = 0.95 + Math.abs(Math.sin(t * 1.5 + i)) * 0.25; }); duck.rotation.y = Math.sin(t * 0.7) * 0.6; duck.position.y = 0.9 + Math.sin(t * 2) * 0.03; de.lookAt(player.x, player.y + 1.2, player.z); });
      break;
    }
    case 'weirdo': {
      M(box(1.8, 1.1, 0.85), tm(0x9b6bff), 1, 0.55, 0.5, g);
      M(new THREE.SphereGeometry(0.7, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshToonMaterial({ color: 0xbfffe8, gradientMap: gradTex, transparent: true, opacity: 0.45 }), 1, 1.1, 0.5, g).userData.noOutline = true;
      const knot = M(new THREE.TorusKnotGeometry(0.3, 0.08, 64, 8, 2, 3), tm(0xff5fb7), 1, 1.6, 0.5, g);
      const lights = [];
      for (let i = 0; i < 4; i++) { const l = M(sph(0.07, 8, 6), bm(0xffe066), 0.35 + i * 0.43, 0.8, 0.94, g); l.userData.noOutline = true; lights.push(l); }
      const e = eyeball(0.16, 0x2a9d8f); e.position.set(1, 0.4, 0.93); g.add(e);
      anim.push((t) => { knot.rotation.x = t * 1.3; knot.rotation.y = t * 0.9; lights.forEach((l, i) => l.material = bm(Math.sin(t * 6 + i) > 0 ? 0xffe066 : 0xff5fb7)); e.lookAt(player.x, player.y + 1.2, player.z); });
      break;
    }
    case 'disco': {
      M(cyl(0.12, 0.16, 1.1, 10), tm(0xf4ead6), 0.5, 0.55, 0.5, g);
      const capm = new THREE.MeshBasicMaterial({ color: 0xff5fb7 });
      const cap = M(new THREE.SphereGeometry(0.48, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), capm, 0.5, 1.05, 0.5, g); cap.scale.y = 0.75;
      for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; M(sph(0.07, 6, 4), tm(0xffffff), 0.5 + Math.cos(a) * 0.3, 1.25, 0.5 + Math.sin(a) * 0.3, g).userData.noOutline = true; }
      const e = eyeball(0.09); e.position.set(0.5, 0.75, 0.62); g.add(e);
      anim.push((t) => { capm.color.setHSL((t * 0.3) % 1, 0.9, 0.65); cap.rotation.y = t * 2; e.scale.y = Math.sin(t * 1.7) > 0.95 ? 0.1 : 1; });
      break;
    }
  }
  addOutline(g);
  outer.userData.anim = anim;
  outer.userData.furn = f;
  outer.traverse((o) => { o.userData.furnRef = f; });
  return outer;
}

// ============================================================ input
const keys = {};
const mouse = { x: 0, y: 0, l: false, orbit: false, lastX: 0, lastY: 0, inside: false };
let uiOpen = null;
let camYaw = 0.6, camPitch = 0.42, camDist = 9, camDistCur = 9;
const camTarget = new THREE.Vector3();

window.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') { if (e.key === 'Escape') { e.target.blur(); closePanels(); } return; }
  const k = e.key.toLowerCase();
  keys[k] = true;
  if (!running) return;
  if (k === 'escape') closePanels();
  else if (k === 't') togglePanel('tasks');
  else if (k === 'f') togglePanel('focus');
  else if (k === 'b') togglePanel('shop');
  else if (k === 'o' || k === 'i') togglePanel('odd');
  else if (k === 'h' || k === '?') togglePanel('help');
  else if (k === 'k') togglePanel('mut');
  else if (k === 'e') interact();
  else if (k === 'r') { furnRot = (furnRot + 1) % 4; }
  else if (/^[1-9]$/.test(k)) { const i = +k - 1; if (i < hotbarItems.length) { selected = i; hotbarDirty = true; } }
  if ([' ', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) e.preventDefault();
});
window.addEventListener('keyup', (e) => { keys[e.key.toLowerCase()] = false; });
window.addEventListener('blur', () => { for (const k in keys) keys[k] = false; mouse.l = mouse.orbit = false; });

let touchState = null;
canvas.addEventListener('pointermove', (e) => {
  const dx = e.clientX - mouse.lastX, dy = e.clientY - mouse.lastY;
  mouse.x = e.clientX; mouse.y = e.clientY; mouse.inside = true;
  if (touchState && e.pointerType !== 'mouse') {
    if (Math.hypot(e.clientX - touchState.sx, e.clientY - touchState.sy) > 10) { touchState.drag = true; clearTimeout(touchState.timer); mouse.l = false; }
    if (touchState.drag) { camYaw -= dx * 0.008; camPitch = clamp(camPitch + dy * 0.006, 0.05, 1.45); }
  } else if (mouse.orbit) { camYaw -= dx * 0.006; camPitch = clamp(camPitch + dy * 0.005, 0.05, 1.45); }
  mouse.lastX = e.clientX; mouse.lastY = e.clientY;
});
canvas.addEventListener('pointerdown', (e) => {
  initAudio();
  mouse.x = mouse.lastX = e.clientX; mouse.y = mouse.lastY = e.clientY;
  canvas.setPointerCapture(e.pointerId);
  if (e.pointerType !== 'mouse') {
    touchState = { sx: e.clientX, sy: e.clientY, drag: false, held: false };
    touchState.timer = setTimeout(() => { if (touchState && !touchState.drag) { touchState.held = true; mouse.l = true; } }, 220);
    return;
  }
  if (e.button === 2 || e.button === 1) { mouse.orbit = true; return; }
  mouse.l = true; mouse.shift = e.shiftKey;
  updateTarget(); useItemClick();
  if (!e.shiftKey && ITEMS[hotbarItems[selected]].kind !== 'tool') { handlePlace(true); placeCooldown = 0.3; }
});
canvas.addEventListener('pointerup', (e) => {
  if (e.pointerType !== 'mouse' && touchState) {
    clearTimeout(touchState.timer);
    if (!touchState.drag && !touchState.held) { updateTarget(); useItemClick(); placeOnce(); }
    touchState = null; mouse.l = false; mining = null; return;
  }
  if (e.button === 2 || e.button === 1) mouse.orbit = false; else { mouse.l = false; mining = null; }
});
canvas.addEventListener('pointercancel', () => { mouse.l = mouse.orbit = false; mining = null; touchState = null; });
canvas.addEventListener('contextmenu', (e) => e.preventDefault());
canvas.addEventListener('wheel', (e) => { camDist = clamp(camDist * (e.deltaY > 0 ? 1.12 : 0.89), 3.5, 22); e.preventDefault(); }, { passive: false });

const bindHold = (id, key) => {
  const b = $(id);
  const on = (e) => { e.preventDefault(); keys[key] = true; initAudio(); };
  const off = (e) => { e.preventDefault(); keys[key] = false; };
  b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointerleave', off); b.addEventListener('pointercancel', off);
};
bindHold('#tL', 'a'); bindHold('#tR', 'd'); bindHold('#tU', 'w'); bindHold('#tD', 's'); bindHold('#tJ', ' ');
$('#tE').addEventListener('pointerdown', (e) => { e.preventDefault(); interact(); });

// ---- targeting
const raycaster = new THREE.Raycaster();
const ndc = new THREE.Vector2();
let target = null; // {kind:'block', x,y,z,n,b} | {kind:'furn', f}
function playerCenter() { return new THREE.Vector3(player.x, player.y + 0.9, player.z); }
function inReach(x, y, z) { return playerCenter().distanceTo(_v.set(x + 0.5, y + 0.5, z + 0.5)) <= reach(); }
function updateTarget() {
  target = null;
  if (uiOpen || !mouse.inside) return;
  ndc.set((mouse.x / VW) * 2 - 1, -(mouse.y / VH) * 2 + 1);
  raycaster.setFromCamera(ndc, camera);
  const o = raycaster.ray.origin, d = raycaster.ray.direction;
  const hit = voxelRay(o, d, 60);
  const fHits = raycaster.intersectObjects(furniture.map((f) => f.group), true).filter((h) => !h.object.userData.isOutline);
  const fh = fHits[0];
  if (fh && (!hit || fh.distance < hit.t)) target = { kind: 'furn', f: fh.object.userData.furnRef, dist: fh.distance };
  else if (hit) target = { kind: 'block', ...hit };
}

let placeCooldown = 0;
function useItemClick() {
  if (uiOpen) return;
  const it = ITEMS[hotbarItems[selected]];
  if (!it) return;
  if (it.kind === 'food') {
    if (needs[it.need] >= 99) { toast(`Your gremlin is already full of ${NEEDS.find((n) => n.id === it.need).name.toLowerCase()}.`); return; }
    needs[it.need] = clamp(needs[it.need] + it.amt, 0, 100);
    addItem(hotbarItems[selected], -1); sfx('chomp');
    floatText(player.x, player.y + 1.9, player.z, pick(['nom', 'yum!', 'ooh', 'mmm', 'snrk']), '#fff');
    burst(player.x, player.y + 1.2, player.z, NEEDS.find((n) => n.id === it.need).color, 10);
    hudDirty = true;
  }
}
function placeOnce() { placeCooldown = 0; handlePlace(true); }
function handlePlace(force) {
  if (!target || (placeCooldown > 0 && !force)) return;
  const id = hotbarItems[selected], it = ITEMS[id];
  if (it.kind === 'block' && target.kind === 'block') {
    const base = target.b === B.DECO ? [target.x, target.y, target.z] : [target.x + target.n[0], target.y + target.n[1], target.z + target.n[2]];
    const [x, y, z] = base;
    if (!inBounds(x, y, z) || !inReach(x, y, z)) return;
    const cur = getB(x, y, z);
    if ((cur !== B.AIR && cur !== B.DECO) || furnCells.has(I(x, y, z))) return;
    for (const e of [player, ...critters]) if (e.x + e.w / 2 > x && e.x - e.w / 2 < x + 1 && e.z + e.w / 2 > z && e.z - e.w / 2 < z + 1 && e.y < y + 1 && e.y + e.h > y) return;
    setB(x, y, z, it.block); addItem(id, -1); sfx('place'); placeCooldown = 0.22;
    burst(x + 0.5, y + 0.5, z + 0.5, '#ffffff', 5, { size: 0.06 });
  } else if (it.kind === 'furn') {
    const g = furnGhostPos();
    if (!g || !g.ok) return;
    addFurniture({ type: it.furn, x: g.x, y: g.y, z: g.z, r: furnRot });
    addItem(id, -1); sfx('place'); placeCooldown = 0.4;
    const fd = FURN[it.furn];
    toast(`Placed ${fd.name}! ${fd.action !== 'decor' ? 'Walk up to it and press E.' : ''}`);
    burst(g.x + 1, g.y + 0.5, g.z + 0.5, ['#ff9de2', '#ffe066', '#7bffb2'], 18, { spread: 5 });
  }
}
function furnGhostPos() {
  const it = ITEMS[hotbarItems[selected]];
  if (!it || it.kind !== 'furn' || !target || target.kind !== 'block') return null;
  let bx = target.x + target.n[0], by = target.y + target.n[1], bz = target.z + target.n[2];
  if (target.b === B.DECO) { bx = target.x; by = target.y; bz = target.z; }
  const D = furnDims(it.furn, furnRot);
  const x = bx - Math.floor((D.w - 1) / 2), z = bz - Math.floor((D.d - 1) / 2);
  const ok = inReach(bx, by, bz) && canPlaceFurn(it.furn, x, by, z, furnRot);
  return { x, y: by, z, D, ok };
}

function handleMouseHold(dt) {
  placeCooldown -= dt;
  if (uiOpen || !mouse.l) { mining = null; return; }
  const it = ITEMS[hotbarItems[selected]];
  const digging = it.kind === 'tool' || mouse.shift || keys.shift;
  if (!digging) { if (it.kind === 'block') handlePlace(false); mining = null; return; }
  if (!target) { mining = null; return; }
  if (target.kind === 'furn') {
    const f = target.f;
    if (playerCenter().distanceTo(f.group.position) > reach() + 1) return;
    if (!mining || mining.f !== f) mining = { f, prog: 0 };
    mining.prog += dt / 0.8;
    player.swing += dt * 14;
    if (Math.random() < dt * 10) burst(f.group.position.x, f.y + 0.6, f.group.position.z, '#ffffff', 1);
    if (mining.prog >= 1) { removeFurniture(f); addItem('f_' + f.type, 1); sfx('pop'); toast(`Picked up ${FURN[f.type].name}`); mining = null; }
    return;
  }
  const { x, y, z, b } = target;
  if (!inReach(x, y, z) || b === B.BEDROCK) { mining = null; return; }
  if (supportsFurniture(x, y, z)) { if (!mining) toast('Something is standing on that!'); mining = { tx: -1 }; return; }
  if (!mining || mining.tx !== x || mining.ty !== y || mining.tz !== z) mining = { tx: x, ty: y, tz: z, prog: 0 };
  mining.prog += dt / BLOCKS[b].hard * digMult();
  player.swing += dt * 14;
  const col = hexCss(b === B.GRASS ? BLOCKS[b].top : BLOCKS[b].c);
  if (Math.random() < dt * 12) spawnParticle(x + 0.5 + target.n[0] * 0.5, y + 0.5 + target.n[1] * 0.5, z + 0.5 + target.n[2] * 0.5, col, { size: 0.07 });
  if (mining.prog >= 1) breakBlock(x, y, z, b);
}
function breakBlock(x, y, z, b, quake = false) {
  setB(x, y, z, B.AIR);
  if (getB(x, y + 1, z) === B.DECO) setB(x, y + 1, z, B.AIR);
  const drop = BLOCKS[b].drop;
  if (drop) {
    let n = 1;
    if ((b === B.SOCK || b === B.GLITTER) && mr('spikes')) n++;
    if (Math.random() < luckChance()) { n++; floatText(x + 0.5, y + 1.3, z + 0.5, 'lucky!', '#7bffb2'); }
    addItem(drop, n);
  }
  burst(x + 0.5, y + 0.5, z + 0.5, hexCss(b === B.GRASS ? BLOCKS[b].top : BLOCKS[b].c), 14, { size: 0.12 });
  sfx('pop');
  if (b === B.DECO) { floatText(x + 0.5, y + 1, z + 0.5, pick(['eep!', 'squish', 'rude', '*squeak*']), '#ff9de2'); needs.weird = clamp(needs.weird + 2, 0, 100); }
  if (b === B.GLITTER) { floatText(x + 0.5, y + 1, z + 0.5, '✨', '#fff'); if (Math.random() < (mr('spikes') ? 0.24 : 0.08)) grantOddity('found deep in a glitter vein'); }
  if (b === B.SOCK && Math.random() < 0.04) grantOddity('tucked inside a fossil sock');
  if (Math.random() < 0.003) grantOddity('the ground just... gave it to you');
  mining = null;
  if (!quake && mr('tremor') && ++tremorN % 4 === 0) tremor(x, y, z);
}
// Tremor Hiccup: break up to 6 natural blocks around a spot, nearest first. Never bedrock, never under furniture
// and never the block the gremlin is standing on.
function tremor(x, y, z) {
  const around = [];
  for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) for (let dz = -1; dz <= 1; dz++) if (dx || dy || dz) around.push([x + dx, y + dy, z + dz, Math.abs(dx) + Math.abs(dy) + Math.abs(dz) + Math.random() * 0.5]);
  around.sort((a, c) => a[3] - c[3]);
  const fx = Math.floor(player.x), fy = Math.round(player.y) - 1, fz = Math.floor(player.z);
  let n = 0;
  for (const [ax, ay, az] of around) {
    if (n >= 6) break;
    if (!inBounds(ax, ay, az)) continue;
    const ab = world[I(ax, ay, az)];
    if (!NAT[ab] || ab === B.BEDROCK || supportsFurniture(ax, ay, az) || (ax === fx && ay === fy && az === fz)) continue;
    breakBlock(ax, ay, az, ab, true); n++;
  }
  shake = 0.35;
  burst(x + 0.5, y + 0.5, z + 0.5, ['#5ff6ff', '#ff6fd8', '#ffe066', '#a06bff'], 34, { spread: 11, up: 7, size: 0.15 });
  floatText(x + 0.5, y + 1.7, z + 0.5, 'HIC!', '#ffe066');
  sfx('level');
}

// ============================================================ interact
function furnDistance(f, px, py, pz) {
  const D = furnDims(f.type, f.r);
  const cx = clamp(px, f.x, f.x + D.w), cy = clamp(py, f.y, f.y + D.h), cz = clamp(pz, f.z, f.z + D.d);
  return Math.hypot(cx - px, cy - py, cz - pz);
}
function nearestInteractable() {
  const px = player.x, py = player.y + 0.8, pz = player.z;
  let best = null, bd = 1.9;
  for (const c of critters) { const d = Math.hypot(c.x - px, c.y + 0.5 - py, c.z - pz); if (d < bd + 0.6) { if (d < bd + 0.6 && (!best || d < bd)) { bd = d; best = { kind: 'critter', c }; } } }
  for (const f of furniture) {
    if (FURN[f.type].action === 'decor') continue;
    const d = furnDistance(f, px, py, pz);
    if (d < bd) { bd = d; best = { kind: 'furn', f }; }
  }
  return best;
}
function interact() {
  if (uiOpen) return;
  if (player.using) { stopUsing(); return; }
  const n = nearestInteractable();
  if (!n) return;
  if (n.kind === 'critter') talkTo(n.c);
  else {
    const d = FURN[n.f.type];
    if (d.action === 'tasks') openPanel('tasks');
    else if (d.action === 'focus') openPanel('focus');
    else if (d.need) {
      if (needs[d.need] >= 99) { player.say = `My ${NEEDS.find((x) => x.id === d.need).name.toLowerCase()} is full!`; player.sayT = 2; return; }
      player.using = n.f; player.vx = player.vz = 0; sfx('chime');
    }
  }
}
function stopUsing() {
  const f = player.using;
  player.using = null;
  if (!f) return;
  const D = furnDims(f.type, f.r);
  // step out in front
  const fr = [[0, 1], [-1, 0], [0, -1], [1, 0]][f.r];
  const cx = f.x + D.w / 2, cz = f.z + D.d / 2;
  const cand = [[cx + fr[0] * (D.w / 2 + 0.6), cz + fr[1] * (D.d / 2 + 0.6)], [cx - fr[0] * (D.w / 2 + 0.6), cz - fr[1] * (D.d / 2 + 0.6)], [cx + (D.w / 2 + 0.6), cz], [cx - (D.w / 2 + 0.6), cz]];
  for (const [x, z] of cand) { if (!collidesBox(x, f.y, z, player.w, player.h)) { player.x = x; player.z = z; player.y = f.y + 0.01; return; } }
  player.x = cx; player.z = cz; player.y = f.y + D.h + 0.01;
}
function talkTo(c) {
  const ct = CRITTER_TYPES[c.type];
  if (ct.oracle) { // one omen per real day, kept until midnight
    if (omenIs(omen?.id)) { const o = OMENS.find((x) => x.id === omen.id); c.say = `${o.ic} ${o.text} Now go. Featherwick must stare at things.`; }
    else {
      const o = pick(OMENS); omen = { day: todayStr(), id: o.id };
      c.say = `Hoo... I see it... ${o.ic} ${o.text}`;
      toast(`🔮 Today's omen: ${o.fx}`, 'pink'); sfx('chime');
      burst(c.x, c.y + 1.3, c.z, ['#ff9de2', '#b48cff', '#5ff6ff'], 22, { spread: 3, up: 3, size: 0.09 });
      needs.weird = clamp(needs.weird + 15, 0, 100); save();
    }
    c.sayT = 5; hudDirty = true; return;
  }
  const req = requests.find((r) => r.critter === c.type);
  if (req) {
    if ((inv[req.item] || 0) >= req.n) {
      addItem(req.item, -req.n);
      requests.splice(requests.indexOf(req), 1);
      c.say = pick(['THANK you. I will tell my grandchildren. And their ghosts.', 'Ooh, perfect. Here, take this weird thing.', 'You absolute legend.', 'Exactly what I didn\'t know I needed. Creepy how you knew.']);
      c.sayT = 4;
      reward(Math.round(req.reward * (mr('charm') ? 1.5 : 1)), 30, `🐌 Helped ${ct.name}!`);
      grantOddity(`a gift from ${ct.name}`);
      needs.giggle = clamp(needs.giggle + 20, 0, 100);
      confetti(30); sfx('level');
      renderTasks();
    } else { c.say = `Still need ${req.n} × ${ITEMS[req.item].name}. You have ${inv[req.item] || 0}. No pressure. (Pressure.)`; c.sayT = 4; }
    return;
  }
  const [item, n] = ct.want;
  if (Math.random() < (mr('charm') ? 0.3 : 0.6) || requests.length >= 3) {
    c.say = pick(ct.lines); c.sayT = 4;
    needs.giggle = clamp(needs.giggle + 4, 0, 100);
    needs.weird = clamp(needs.weird + 3, 0, 100);
  } else {
    requests.push({ critter: c.type, item, n, reward: 15 + n * 5 });
    c.say = `Psst. Bring me ${n} × ${ITEMS[item].name}? I'll make it weird for you.`; c.sayT = 5;
    toast(`New critter request from ${ct.name} (see Quest Scroll)`);
    renderTasks();
  }
  hudDirty = true;
}

// ============================================================ audio
let actx = null;
function initAudio() { if (!actx) { try { actx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { actx = null; } } if (actx && actx.state === 'suspended') actx.resume(); }
function tone(f0, f1, dur, type = 'sine', vol = 0.08, delay = 0) {
  if (!actx || muted) return;
  const t = actx.currentTime + delay;
  const o = actx.createOscillator(), g = actx.createGain();
  o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t + dur + 0.02);
}
function sfx(k) {
  switch (k) {
    case 'pop': tone(420, 160, 0.09, 'square', 0.035); break;
    case 'place': tone(200, 320, 0.07, 'triangle', 0.06); break;
    case 'jump': tone(260, 520, 0.12, 'sine', 0.035); break;
    case 'chomp': tone(300, 120, 0.08, 'sawtooth', 0.035); tone(280, 110, 0.08, 'sawtooth', 0.035, 0.1); break;
    case 'chime': tone(660, 660, 0.15, 'sine', 0.06); tone(990, 990, 0.2, 'sine', 0.05, 0.1); break;
    case 'coin': tone(880, 880, 0.08, 'square', 0.035); tone(1320, 1320, 0.15, 'square', 0.035, 0.07); break;
    case 'level': [523, 659, 784, 1046].forEach((f, i) => tone(f, f, 0.18, 'triangle', 0.06, i * 0.09)); break;
    case 'boing': tone(150, 600, 0.25, 'sine', 0.06); tone(600, 300, 0.3, 'triangle', 0.03, 0.2); break;
  }
}
$('#mute').addEventListener('click', () => { muted = !muted; $('#mute').textContent = muted ? '🔇' : '🔊'; });

// ============================================================ UI panels
function toast(msg, cls = '') {
  const d = document.createElement('div');
  d.className = 'toast ' + cls; d.textContent = msg;
  $('#toasts').appendChild(d);
  setTimeout(() => d.remove(), 3800);
  while ($('#toasts').children.length > 4) $('#toasts').firstChild.remove();
}
function openPanel(name) {
  closePanels();
  uiOpen = name;
  $('#panel-' + name).classList.add('open');
  if (name === 'tasks') renderTasks();
  if (name === 'shop') renderShop();
  if (name === 'odd') renderOdd();
  if (name === 'focus') renderFocus();
  if (name === 'mut') { const av = MUTATIONS.find(canMutate); if (av && !canMutate(MUT_BY[mutSel])) mutSel = av.id; respecArmed = false; renderMut(); }
  for (const k in keys) keys[k] = false;
  mouse.l = false;
}
function closePanels() { document.querySelectorAll('.panel').forEach((p) => p.classList.remove('open')); uiOpen = null; }
function togglePanel(name) { if (uiOpen === name) closePanels(); else openPanel(name); }
document.querySelectorAll('.panel .close').forEach((b) => b.addEventListener('click', closePanels));
document.querySelectorAll('#menubar button[data-panel]').forEach((b) => b.addEventListener('click', () => { initAudio(); togglePanel(b.dataset.panel); }));

const DIFF = { tiny: { c: 8, xp: 10, label: '🐜 Tiny' }, normal: { c: 20, xp: 25, label: '🐸 Normal' }, huge: { c: 50, xp: 60, label: '🐉 Huge' } };
$('#taskform').addEventListener('submit', (e) => {
  e.preventDefault();
  const v = $('#taskinput').value.trim(); if (!v) return;
  tasks.push({ id: Date.now() + Math.random(), text: v, diff: $('#taskdiff').value });
  $('#taskinput').value = ''; renderTasks(); save();
});
$('#habitform').addEventListener('submit', (e) => {
  e.preventDefault();
  const v = $('#habitinput').value.trim(); if (!v) return;
  habits.push({ id: Date.now() + Math.random(), text: v, last: null, streak: 0 });
  $('#habitinput').value = ''; renderTasks(); save();
});
function completeTask(id) {
  const t = tasks.find((x) => x.id === id); if (!t) return;
  tasks.splice(tasks.indexOf(t), 1);
  const d = DIFF[t.diff];
  reward(d.c, d.xp, `✅ "${t.text}"`, true);
  stats.tasksDone++; bumpToday();
  needs.giggle = clamp(needs.giggle + 8, 0, 100);
  confetti(t.diff === 'huge' ? 80 : 35); sfx('coin');
  if (t.diff === 'huge' && Math.random() < 0.5) grantOddity('for slaying a huge task');
  renderTasks(); save();
}
function completeHabit(id) {
  const h = habits.find((x) => x.id === id); if (!h) return;
  const today = todayStr();
  if (h.last === today) return;
  h.streak = h.last === yesterdayStr() ? h.streak + 1 : 1;
  h.last = today;
  const bonus = Math.min(20, (h.streak - 1) * 2);
  reward(15 + bonus, 15 + bonus, `🔁 "${h.text}" (streak ${h.streak}🔥)`, true);
  bumpToday();
  confetti(25); sfx('coin');
  renderTasks(); save();
}
function bumpToday() { if (stats.today !== todayStr()) { stats.today = todayStr(); stats.doneToday = 0; } stats.doneToday++; }
function renderTasks() {
  $('#tasklist').innerHTML = tasks.length ? tasks.map((t) => `<li><button class="chk" data-done="${t.id}" title="Complete">✓</button><span class="txt">${esc(t.text)}</span><span class="tag">${DIFF[t.diff].label} · ${DIFF[t.diff].c}🪙</span><button class="del" data-deltask="${t.id}" title="Delete">🗑️</button></li>`).join('')
    : '<li class="empty">No quests. Suspiciously quiet. Add a real-life task above!</li>';
  const today = todayStr();
  $('#habitlist').innerHTML = habits.length ? habits.map((h) => {
    const done = h.last === today, alive = done || h.last === yesterdayStr();
    return `<li class="${done ? 'done' : ''}"><button class="chk" data-habit="${h.id}" ${done ? 'disabled' : ''}>${done ? '★' : '✓'}</button><span class="txt">${esc(h.text)}</span><span class="tag">${alive && h.streak ? h.streak + '🔥' : 'no streak'}</span><button class="del" data-delhabit="${h.id}" title="Delete">🗑️</button></li>`;
  }).join('') : '<li class="empty">No rituals yet. Gremlins thrive on routine (and chaos).</li>';
  $('#reqlist').innerHTML = requests.length ? requests.map((r) => `<li><span class="txt"><b>${esc(CRITTER_TYPES[r.critter].name)}</b> wants ${r.n} × ${esc(ITEMS[r.item].name)} ${itemIcon(r.item)}</span><span class="tag">${inv[r.item] || 0}/${r.n} · ${r.reward}🪙 + oddity</span></li>`).join('')
    : '<li class="empty">Talk to critters (E). Some have weird favors to ask.</li>';
  if (stats.today !== today) { stats.today = today; stats.doneToday = 0; }
  $('#donecount').textContent = `Today: ${stats.doneToday} things done. All-time quests: ${stats.tasksDone}. Current mood multiplier: ×${moodMult().toFixed(2)}`;
}
$('#panel-tasks').addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.done) completeTask(+b.dataset.done);
  else if (b.dataset.habit) completeHabit(+b.dataset.habit);
  else if (b.dataset.deltask) { tasks = tasks.filter((t) => t.id !== +b.dataset.deltask); renderTasks(); save(); }
  else if (b.dataset.delhabit) { if (confirm('Delete this ritual and its streak?')) { habits = habits.filter((h) => h.id !== +b.dataset.delhabit); renderTasks(); save(); } }
});

document.querySelectorAll('#focusbtns button').forEach((b) => b.addEventListener('click', () => {
  if (focus) return;
  const m = +b.dataset.min;
  focus = { start: Date.now(), end: Date.now() + m * 60000, minutes: m };
  toast(`⏳ Kettle on! ${m} minutes of focus. Go do the thing.`, 'gold'); sfx('chime');
  renderFocus(); save();
}));
$('#focuscancel').addEventListener('click', () => { if (!focus) return; focus = null; toast('The kettle sighs and cools. That\'s okay. Try a shorter one?'); renderFocus(); save(); });
function finishFocus() {
  const m = focus.minutes;
  focus = null;
  stats.focusDone++; stats.focusMinutes += m; bumpToday();
  reward(Math.round(m * 1.8), Math.round(m * 2), `⏳ Focus session (${m} min) complete!`, true);
  grantOddity('the kettle whistled it out');
  confetti(60); sfx('level');
  if (window.Notification && Notification.permission === 'granted') { try { new Notification('MISCHIEF: Focus done! 🫖', { body: 'The Brain Kettle has boiled. Collect your oddity.' }); } catch (e) { /* ignore */ } }
  renderFocus(); save();
}
function fmtTime(ms) { const s = Math.max(0, Math.ceil(ms / 1000)); return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; }
function renderFocus() {
  const k = $('#kettle');
  if (focus) {
    k.classList.add('boil');
    $('#focustime').textContent = fmtTime(focus.end - Date.now());
    $('#focuslabel').textContent = pick(['Boiling... (go do the real thing!)', 'The kettle believes in you.', 'Shhh. Focus is brewing.', 'Something weird is forming in there.']);
    document.querySelectorAll('#focusbtns button').forEach((b) => (b.disabled = true));
    $('#focuscancel').style.display = '';
  } else {
    k.classList.remove('boil');
    $('#focustime').textContent = '--:--';
    $('#focuslabel').textContent = 'Pick a session length:';
    document.querySelectorAll('#focusbtns button').forEach((b) => (b.disabled = false));
    $('#focuscancel').style.display = 'none';
    if (window.Notification && Notification.permission === 'default') Notification.requestPermission().catch(() => {});
  }
  $('#focusstats').textContent = `Sessions finished: ${stats.focusDone} · Minutes focused: ${stats.focusMinutes}`;
}

function renderShop() {
  $('#shoplist').innerHTML = RECIPES.map((r, i) => {
    const locked = level < r.lvl;
    const pc = priceOf(r);
    const costTxt = [...(r.coins ? [pc < r.coins ? `<s>${r.coins}</s> ${pc}🪙` : `${r.coins}🪙`] : []), ...Object.entries(r.cost).map(([k, v]) => `${v}× ${ITEMS[k].name} (${inv[k] || 0})`)].join(' + ') || 'free';
    const ok = !locked && coins >= pc && has(r.cost);
    return `<div class="shopitem ${locked ? 'locked' : ''}"><div class="ico">${itemIcon(r.out)}</div>
      <div class="info"><b>${esc(ITEMS[r.out].name)}${r.n > 1 ? ' ×' + r.n : ''}</b><small>${esc(r.desc)}</small><div class="cost">${locked ? '🔒 Level ' + r.lvl : costTxt}</div></div>
      <button class="buy" data-r="${i}" ${ok ? '' : 'disabled'}>${r.coins ? 'Buy' : 'Craft'}</button></div>`;
  }).join('');
}
$('#shoplist').addEventListener('click', (e) => {
  const b = e.target.closest('.buy'); if (!b) return;
  const r = RECIPES[+b.dataset.r];
  if (level < r.lvl || coins < priceOf(r) || !has(r.cost)) return;
  coins -= priceOf(r);
  for (const k in r.cost) addItem(k, -r.cost[k]);
  addItem(r.out, r.n);
  sfx('coin'); toast(`Got ${ITEMS[r.out].name}${r.n > 1 ? ' ×' + r.n : ''}!`);
  hudDirty = true; renderShop(); save();
});
function renderOdd() {
  const ids = Object.keys(inv).filter((k) => inv[k] > 0);
  $('#invgrid').innerHTML = ids.length ? ids.map((k) => `<div class="inv"><span class="e">${itemIcon(k)}</span>${esc(ITEMS[k].name)}<br><b>×${inv[k]}</b></div>`).join('') : '<p class="sub">Empty pockets. Go dig!</p>';
  const found = ODDITIES.filter(([, n]) => oddities[n]).length;
  $('#oddcount').textContent = `(${found}/${ODDITIES.length})`;
  $('#oddgrid').innerHTML = ODDITIES.map(([e, n]) => oddities[n] ? `<div class="inv"><span class="e">${e}</span>${esc(n)}${oddities[n] > 1 ? ` ×${oddities[n]}` : ''}</div>` : '<div class="inv unknown"><span class="e">❓</span>???</div>').join('');
}

// ---- the Mutation Tree panel: an SVG tree of faceted gems on stitched vines
const MUT_BX = [130, 360, 590], MUT_TY = [372, 280, 188, 96], MUT_INK = ['#12889a', '#c0367a', '#1f8a52'];
const mutPos = (m) => [MUT_BX[m.br] + m.col * 72, MUT_TY[m.tier]];
let mutSel = 'sharp', respecArmed = false;
function hashStr(str) { let h = 2166136261; for (const ch of str) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
function gemPts(id, r) { // an uneven little crystal, the same shape every time for the same node
  const h = hashStr(id), rnd = mulberry32(h), n = 6 + (h % 3), a0 = rnd() * Math.PI, pts = [];
  for (let i = 0; i < n; i++) { const a = a0 + (i / n) * Math.PI * 2 + (rnd() - 0.5) * 0.45; const rr = r * (0.84 + rnd() * 0.28); pts.push([Math.cos(a) * rr, Math.sin(a) * rr]); }
  return pts;
}
const vine = (x1, y1, x2, y2) => `M${x1} ${y1} C${x1 + (x2 - x1) * 0.15} ${y1 - 55} ${x2 - (x2 - x1) * 0.15} ${y2 + 55} ${x2} ${y2}`;
function renderMut() {
  const pts = mutPoints(), odd = oddFound(), toOdd = 4 - (odd % 4);
  const om = omenIs(omen?.id) ? OMENS.find((o) => o.id === omen.id) : null;
  $('#mutpts').innerHTML = `<span class="pts ${pts ? '' : 'zero'}">🧬 ${pts} point${pts === 1 ? '' : 's'}</span>
    <small>${mutSpent()} spent · next point at Lv ${level + 1} or after ${toOdd} more odd${toOdd === 1 ? 'ity' : 'ities'}</small>
    ${om ? `<small>· 🔮 today's omen: ${om.ic} ${esc(om.fx)}</small>` : ''}`;
  let svg = '<defs><filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter></defs>';
  // creepy little watchers in the dark
  for (const [ex, ey, d] of [[244, 140, 0], [476, 140, 1.7], [244, 330, 3.1], [476, 330, 0.8], [700, 236, 2.4], [20, 236, 4]]) {
    svg += `<g class="peek" style="animation-delay:${d}s">${[-6, 6].map((o) => `<ellipse cx="${ex + o}" cy="${ey}" rx="4.5" ry="3.2" fill="#fffbe8" opacity=".75"/><circle cx="${ex + o + 1}" cy="${ey}" r="1.8" fill="#12061f"/>`).join('')}</g>`;
  }
  // the gnarly trunk splitting into three branches
  for (let b = 0; b < 3; b++) {
    const [x, y] = [MUT_BX[b], MUT_TY[0]], d = b === 1 ? `M360 440 L360 ${y + 44}` : `M360 444 C${(360 + x) / 2} 452 ${x} 456 ${x} ${y + 46}`;
    svg += `<path d="${d}" stroke="#12061f" stroke-width="18" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#6b3f8f" stroke-width="12" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#fffbe8" stroke-width="2" stroke-dasharray="2 9" fill="none" opacity=".45"/>`;
  }
  // the root: a lumpy little heart with one sleepy eye, which every branch grows out of
  svg += `<path d="M360 456 C334 443 331 423 346 420 C353 419 358 424 360 429 C362 424 367 419 374 420 C389 423 386 443 360 456 Z" fill="#c0367a" stroke="#12061f" stroke-width="4"/>`
    + `<ellipse cx="360" cy="439" rx="8" ry="5.5" fill="#fffbe8"/><circle cx="361" cy="440" r="3.2" fill="#12061f"/><path d="M351 435 Q360 429 369 435" stroke="#12061f" stroke-width="2.5" fill="none"/>`;
  // vines between requirements
  for (const m of MUTATIONS) for (const rq of m.req) {
    const [x1, y1] = mutPos(MUT_BY[rq]), [x2, y2] = mutPos(m), on = mr(rq) > 0, col = MUT_BRANCHES[m.br].color, d = vine(x1, y1 - 20, x2, y2 + 20);
    svg += `<path d="${d}" stroke="#12061f" stroke-width="${on ? 10 : 8}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${on ? col : '#4d3a66'}" stroke-width="${on ? 5 : 4}" fill="none" stroke-linecap="round"/>`;
    if (on) svg += `<path d="${d}" stroke="#fffbe8" stroke-width="2" stroke-dasharray="1 8" stroke-linecap="round" fill="none" opacity=".8"/>`;
  }
  // branch names
  MUT_BRANCHES.forEach((b, i) => { svg += `<text x="${MUT_BX[i]}" y="34" text-anchor="middle" font-size="18" font-weight="700" fill="${b.color}">${esc(b.name)}</text><text x="${MUT_BX[i]}" y="52" text-anchor="middle" font-size="12" fill="#b8a5d6">${esc(b.blurb)}</text>`; });
  // gems
  for (const m of MUTATIONS) {
    const [x, y] = mutPos(m), r = mr(m.id), col = MUT_BRANCHES[m.br].color, reqOk = mutReqMet(m), av = canMutate(m);
    const g = gemPts(m.id, m.tier === 3 ? 28 : 24), poly = g.map(([a, b]) => `${(x + a).toFixed(1)},${(y + b).toFixed(1)}`).join(' ');
    const cx = x + (hashStr(m.id + 'c') % 7) - 3, cy = y - 3;
    const fill = r ? col : reqOk ? '#4a3070' : '#2e2340', stroke = r || reqOk ? col : '#5a4a70';
    svg += `<g class="node ${r ? 'owned' : ''} ${av ? 'avail' : ''}" data-id="${m.id}">`;
    if (r) svg += `<polygon points="${poly}" fill="${col}" filter="url(#glow)" opacity=".55"/>`;
    svg += `<g class="gem"><polygon points="${poly}" fill="${fill}" stroke="#12061f" stroke-width="5" stroke-linejoin="round"/>`;
    svg += `<polygon points="${cx},${cy} ${x + g[0][0]},${y + g[0][1]} ${x + g[1][0]},${y + g[1][1]}" fill="#fff" opacity="${r ? 0.35 : 0.08}"/>`;
    svg += g.map(([a, b]) => `<line x1="${cx}" y1="${cy}" x2="${x + a}" y2="${y + b}" stroke="#fff" stroke-width="1" opacity="${r ? 0.4 : 0.12}"/>`).join('');
    svg += `<polygon points="${poly}" fill="none" stroke="${stroke}" stroke-width="2" stroke-linejoin="round" opacity="${r ? 0 : 0.9}"/></g>`;
    svg += `<text x="${x}" y="${y + 7}" text-anchor="middle" font-size="${m.tier === 3 ? 24 : 20}" opacity="${reqOk || r ? 1 : 0.35}">${m.ic}</text>`;
    for (let i = 0; i < m.max; i++) { const px = x + (i - (m.max - 1) / 2) * 11; svg += `<circle cx="${px}" cy="${y + 36}" r="4" fill="${i < r ? col : '#2e2340'}" stroke="#12061f" stroke-width="1.5"/>`; }
    if (m.cost > 1) svg += `<circle cx="${x + 24}" cy="${y - 22}" r="9" fill="#ffe066" stroke="#12061f" stroke-width="2"/><text x="${x + 24}" y="${y - 18}" text-anchor="middle" font-size="11" font-weight="700" fill="#2b1347">${m.cost}</text>`;
    if (m.id === mutSel) svg += `<circle class="sel" cx="${x}" cy="${y}" r="${m.tier === 3 ? 38 : 33}"/>`;
    svg += '</g>';
  }
  $('#muttree').innerHTML = svg;
  // info card for the selected gem
  const m = MUT_BY[mutSel], b = MUT_BRANCHES[m.br], r = mr(m.id);
  let why = '';
  if (r >= m.max) why = '';
  else if (!mutReqMet(m)) why = `Grow ${m.req.map((q) => MUT_BY[q].name).join(' and ')} first.`;
  else if (pts < m.cost) why = `Needs ${m.cost} point${m.cost > 1 ? 's' : ''}. You have ${pts}.`;
  $('#mutinfo').innerHTML = `<div class="big">${m.ic}</div><span class="br" style="color:${MUT_INK[m.br]}">${esc(b.name)} · tier ${m.tier + 1}</span>
    <h3>${esc(m.name)}</h3><div class="rank">Rank ${r}/${m.max} · ${m.cost} 🧬 per rank</div>
    <div>${r ? `<b>Now:</b> ${esc(m.desc(r))}` : esc(m.desc(1))}</div>
    ${r && r < m.max ? `<div><b>Next:</b> ${esc(m.desc(r + 1))}</div>` : ''}
    <div class="look">${esc(m.look)}</div>
    ${why ? `<div class="why">${esc(why)}</div>` : ''}
    <button class="grow" ${canMutate(m) ? '' : 'disabled'}>${r >= m.max ? 'Fully grown ✨' : r ? 'Grow more! 🧬' : 'Mutate! 🧬'}</button>
    ${mutSpent() ? `<button class="small danger respec">${respecArmed ? 'Really? Click again (40🪙)' : 'Unmutate everything (40🪙)'}</button>` : ''}`;
}
$('#muttree').addEventListener('click', (e) => {
  const n = e.target.closest('.node'); if (!n) return;
  mutSel = n.dataset.id; respecArmed = false; sfx('pop'); renderMut();
});
$('#mutinfo').addEventListener('click', (e) => {
  if (e.target.closest('.grow')) {
    const m = MUT_BY[mutSel]; if (!canMutate(m)) return;
    muts[m.id] = mr(m.id) + 1;
    sfx('level'); confetti(26);
    burst(player.x, player.y + 1, player.z, MUT_BRANCHES[m.br].color, 24, { spread: 4, up: 4, size: 0.1 });
    toast(`🧬 ${m.name}${m.max > 1 ? ` (rank ${muts[m.id]})` : ''}! ${m.look}`, 'green');
    player.say = pick(['Ooh. Ooh no. Ooh YES.', 'Something is growing. Something GOOD.', 'I feel... wigglier.', 'Mum would not approve. Mum is a sock.']); player.sayT = 3;
    applyMutationLooks(); hudDirty = true; save(); renderMut();
  } else if (e.target.closest('.respec')) {
    if (!respecArmed) { respecArmed = true; renderMut(); return; }
    respecArmed = false;
    if (coins < 40) { toast('Unmutating costs 40🪙. Do a task first!', 'pink'); renderMut(); return; }
    coins -= 40; muts = {};
    sfx('boing'); toast('🧬 You shrink back to a plain little gremlin. All points refunded.', 'gold');
    applyMutationLooks(); hudDirty = true; save(); renderMut();
  }
});

$('#needs').innerHTML = NEEDS.map((n) => `<div class="need" id="need-${n.id}"><span class="ic">${n.icon}</span><div class="bar"><div class="fill" style="background:${n.color}"></div></div></div>`).join('');
function renderHUD() {
  for (const n of NEEDS) {
    const el = $('#need-' + n.id);
    el.querySelector('.fill').style.width = needs[n.id] + '%';
    el.classList.toggle('low', needs[n.id] < 25);
    el.title = `${n.name}: ${Math.round(needs[n.id])}%`;
  }
  $('#coins').textContent = `🪙 ${coins}`;
  $('#level').textContent = `Lv ${level}`;
  $('#xpfill').style.width = (xp / xpNeed() * 100) + '%';
  const mm = moodMult();
  $('#mood').textContent = `${mm >= 1.2 ? '😄' : mm >= 0.9 ? '🙂' : mm >= 0.7 ? '😕' : '😫'} Mood ×${mm.toFixed(2)}`;
  $('#clock').textContent = `${isNight() ? '🌙' : '☀️'} Day ${dayCount}`;
  const mp = mutPoints(); $('#mutbadge').textContent = mp; $('#mutbadge').classList.toggle('on', mp > 0);
  const om = omenIs(omen?.id) && OMENS.find((o) => o.id === omen.id); $('#omenmini').textContent = om ? `🔮 ${om.ic} ${om.fx}` : '';
  $('#focusmini').textContent = focus ? `🫖 Focus ${fmtTime(focus.end - Date.now())}` : '';
  hudDirty = false;
}
const isNight = () => gtime > 0.78 || gtime < 0.22;

// ============================================================ player update
function updatePlayer(dt) {
  const p = player;
  if (p.using) {
    const f = p.using, d = FURN[f.type], D = furnDims(f.type, f.r);
    p.x = f.x + D.w / 2; p.z = f.z + D.d / 2; p.y = f.y + (d.h === 1 ? 0.55 : 0);
    if (d.h > 1) { const fr = [[0, 1], [-1, 0], [0, -1], [1, 0]][f.r]; p.x += fr[0] * (D.w / 2 + 0.45); p.z += fr[1] * (D.d / 2 + 0.45); p.rot = Math.atan2(-fr[0], -fr[1]); }
    else p.rot = -f.r * Math.PI / 2 + Math.PI / 2;
    needs[d.need] = clamp(needs[d.need] + 22 * dt * furnMult(), 0, 100);
    if (Math.random() < dt * 6) {
      const sym = { snooze: 'z', snack: pick(['🍞', 'crunch']), giggle: pick(['ha', 'hee', 'HA!', 'hehe']), bubbles: '○', weird: pick(['@', '?', '∞', '👁']) }[d.need];
      floatText(p.x + (Math.random() - 0.5), p.y + 1.8, p.z, sym, NEEDS.find((n) => n.id === d.need).color);
    }
    if (Math.random() < dt * 8) spawnParticle(p.x, p.y + 1, p.z, NEEDS.find((n) => n.id === d.need).color, { spread: 1.5, up: 2, grav: -1 });
    hudDirty = true;
    if (needs[d.need] >= 100 || keys.w || keys.a || keys.s || keys.d || keys[' ']) {
      stopUsing();
      p.say = pick(['Ahh. Much better.', 'Refreshed and slightly unhinged.', 'I feel like a new gremlin.', 'Peak gremlin achieved.']); p.sayT = 2.5;
    }
    return;
  }
  let fx = 0, fz = 0;
  if (!uiOpen) {
    const fwd = (keys.w ? 1 : 0) - (keys.s ? 1 : 0), side = (keys.d ? 1 : 0) - (keys.a ? 1 : 0);
    if (fwd || side) {
      const sy = Math.sin(camYaw), cy = Math.cos(camYaw);
      fx = -sy * fwd + cy * side; fz = -cy * fwd - sy * side;
      const l = Math.hypot(fx, fz); fx /= l; fz /= l;
    }
  }
  const slow = needs.snooze < 15 ? 0.65 : 1;
  p.scurry = !!(mr('scurry') && keys.shift && (fx || fz) && !mouse.l && !uiOpen);
  const spd = SPEED * slow * speedMult() * (p.scurry ? 1.6 : 1) * (p.gliding ? 1.25 : 1);
  if (p.scurry && p.onGround && Math.random() < dt * 14) spawnParticle(p.x, p.y + 0.1, p.z, '#e9dcff', { spread: 1.2, up: 1, size: 0.1, grav: 2 });
  const k = Math.min(1, dt * (p.onGround ? 14 : 5));
  p.vx = lerp(p.vx, fx * spd, k); p.vz = lerp(p.vz, fz * spd, k);
  if (Math.abs(p.vx) < 0.03) p.vx = 0; if (Math.abs(p.vz) < 0.03) p.vz = 0;
  if (fx || fz) p.rot = angLerp(p.rot, Math.atan2(fx, fz), dt * 12);
  else if (mouse.l && target && target.kind === 'block') p.rot = angLerp(p.rot, Math.atan2(target.x + 0.5 - p.x, target.z + 0.5 - p.z), dt * 10);
  const wantJump = !uiOpen && keys[' '];
  const pressed = wantJump && !p.jumpWas; p.jumpWas = wantJump;
  if (p.onGround) p.airJumps = mr('double');
  if (wantJump && p.onGround && p.jumpLock <= 0) { p.vy = JUMP * jumpMult(); p.onGround = false; sfx('jump'); p.jumpLock = 0.2; }
  else if (pressed && !p.onGround && p.airJumps > 0) { // Double Hop: kick off thin air
    p.airJumps--; p.vy = JUMP * jumpMult() * 0.92; sfx('jump');
    burst(p.x, p.y + 0.1, p.z, ['#ff9de2', '#ffffff', '#ffe066'], 12, { spread: 3, up: 0.5, size: 0.09, grav: 3 });
  }
  p.gliding = !!(mr('wings') && wantJump && !p.onGround && p.vy < 0 && p.jumpLock <= 0);
  if (p.gliding) p.vy = Math.max(p.vy, -2.4);
  p.jumpLock -= dt;
  moveEntity(p, dt);
  if (p.gliding) p.vy = Math.max(p.vy, -2.4);
  p.anim += dt * Math.hypot(p.vx, p.vz) * 2.2;
  if (!mouse.l) p.swing = 0;
  if (p.y < -5) { p.y = top[Math.floor(p.x) + SX * Math.floor(p.z)] + 2; p.vy = 0; }
  p.thinkT -= dt;
  if (p.thinkT <= 0) {
    p.thinkT = 7 + Math.random() * 6;
    const low = NEEDS.filter((n) => needs[n.id] < 30).sort((a, b) => needs[a.id] - needs[b.id])[0];
    if (low) { p.thought = low.icon; p.thoughtT = 3; }
    else if (Math.random() < 0.3) { p.say = pick(['What if clouds are just sky sheep?', 'I should do a task. For coins. And glory.', 'Hmm. Hmmmm. Hm.', 'I am a delight.', 'The mushrooms are looking at me again. Rude. Cute, but rude.', 'Is a hat a tiny roof?', 'My button eye itches.']); p.sayT = 3; }
  }
  if (p.sayT > 0) p.sayT -= dt;
  if (p.thoughtT > 0) p.thoughtT -= dt;
}

function animatePlayer(t, dt) {
  const p = player, m = playerModel, u = m.userData;
  groundOffset(p, dt);
  m.position.set(p.x, p.y + p.gOff, p.z);
  m.rotation.set(0, p.rot, 0);
  const speed = Math.hypot(p.vx, p.vz);
  const walk = speed > 0.3 && p.onGround;
  u.legs[0].rotation.x = walk ? Math.sin(p.anim) * 0.7 : 0;
  u.legs[1].rotation.x = walk ? -Math.sin(p.anim) * 0.7 : 0;
  u.body.position.y = walk ? Math.abs(Math.sin(p.anim)) * 0.05 : Math.sin(t * 2) * 0.01;
  const sq = p.onGround ? 1 : (p.vy > 0 ? 1.08 : 0.94);
  u.body.scale.set(1 / Math.sqrt(sq), sq, 1 / Math.sqrt(sq));
  u.armL.rotation.x = walk ? -Math.sin(p.anim) * 0.6 : 0;
  const mineSwing = mouse.l && mining ? Math.sin(p.swing) * 1.1 - 0.6 : (walk ? Math.sin(p.anim) * 0.6 : 0);
  u.armR.rotation.x = mineSwing;
  p.blink -= dt; if (p.blink < 0) p.blink = 2 + Math.random() * 4;
  u.eyeR.scale.y = p.blink < 0.12 ? 0.1 : 1;
  u.hat.rotation.z = 0.16 + Math.sin(t * 2) * 0.04;
  if (p.using) {
    const d = FURN[p.using.type];
    if (d.need === 'snooze') { m.rotation.set(-Math.PI / 2, p.rot, 0, 'YXZ'); m.position.y += 0.3; u.eyeR.scale.y = 0.1; }
    else if (d.need === 'bubbles') { m.position.y -= 0.35; u.body.rotation.z = Math.sin(t * 2) * 0.1; }
    else u.body.rotation.z = Math.sin(t * 6) * 0.08;
  } else u.body.rotation.z = 0;
  const mu = u.mut;
  if (mu.pebbles.visible) { // the pebbles light up one by one as the next hiccup charges
    mu.pebbles.rotation.y += dt * 2.2;
    mu.pebbles.children.forEach((pb, i) => { pb.position.y = Math.sin(t * 3 + i * 2) * 0.08; pb.rotation.x += dt * 2; });
    mu.pebbleMats.forEach((pm, i) => { pm.emissiveIntensity = i < tremorN % 4 ? 0.9 : 0; });
  }
  if (mu.wings.visible) {
    const spread = p.gliding ? -0.05 + Math.sin(t * 22) * 0.3 : 0.5 + Math.sin(t * 1.6) * 0.08; // half-open at rest, flapping in a glide
    mu.wingL.forEach((w) => { w.rotation.y += ((w.scale.x > 0 ? spread : -spread) - w.rotation.y) * Math.min(1, dt * 12); w.rotation.z = (w.scale.x > 0 ? -0.15 : 0.15); });
  }
  if (mu.heart.visible) { mu.heart.position.y = 1.95 + Math.sin(t * 2.4) * 0.06; mu.heart.rotation.y = t * 1.5; const hb = 1 + Math.max(0, Math.sin(t * 6)) * 0.15; mu.heart.scale.setScalar(hb); }
  if (mu.third.visible) { mu.third.scale.y = p.blink < 0.12 ? 0.1 : 1; mu.third.lookAt(camera.position); }
  placeShadow(playerShadow, p.x, p.y, p.z, 1.0);
  // look at hovered critter etc
  u.hatEye.lookAt(camera.position);
}

// ============================================================ day / night
const SKY = [
  [0.00, 0x140a3c, 0x3a1674], [0.20, 0x26116c, 0x8a2f9a], [0.25, 0x6a3fd0, 0xff86c4], [0.32, 0xa98cff, 0xffcde8],
  [0.5, 0x82b6ff, 0xdcfff2], [0.66, 0xa98cff, 0xffd6b4], [0.75, 0x7a2fd0, 0xff74a6], [0.81, 0x2a1268, 0x7a2f9a], [1.0, 0x140a3c, 0x3a1674],
];
const _ca = new THREE.Color(), _cb = new THREE.Color();
function skyAt(t) {
  for (let i = 0; i < SKY.length - 1; i++) {
    const [t0, a0, b0] = SKY[i], [t1, a1, b1] = SKY[i + 1];
    if (t >= t0 && t <= t1) { const k = (t - t0) / (t1 - t0); return [_ca.set(a0).lerp(new THREE.Color(a1), k).clone(), _cb.set(b0).lerp(new THREE.Color(b1), k).clone()]; }
  }
  return [new THREE.Color(SKY[0][1]), new THREE.Color(SKY[0][2])];
}
function nightAmount() {
  const t = gtime;
  if (t > 0.3 && t < 0.72) return 0;
  if (t >= 0.72 && t < 0.82) return (t - 0.72) / 0.1;
  if (t >= 0.82 || t < 0.2) return 1;
  return 1 - (t - 0.2) / 0.1;
}
function updateSky(t) {
  const [topC, botC] = skyAt(gtime);
  skyMat.uniforms.top.value.copy(topC); skyMat.uniforms.bot.value.copy(botC);
  scene.fog.color.copy(botC).lerp(topC, 0.15);
  skyGroup.position.copy(camera.position);
  const na = nightAmount();
  starMat.opacity = na;
  const sa = (gtime - 0.25) * Math.PI * 2;
  const sunDir = new THREE.Vector3(Math.cos(sa), Math.sin(sa), 0.35).normalize();
  sunG.position.copy(sunDir).multiplyScalar(380);
  sunG.lookAt(camera.position);
  sunG.userData.rays.rotation.z = t * 0.05;
  sunG.userData.eyes[1].scale.y = Math.sin(t * 0.7) > 0.97 ? 0.15 : 1.25;
  sunG.visible = sunDir.y > -0.15;
  const moonDir = sunDir.clone().multiplyScalar(-1);
  moon.position.copy(moonDir).multiplyScalar(370);
  moon.visible = moonDir.y > -0.15;
  moon.lookAt(camera.position);
  moonEye.userData.iris.position.x = Math.sin(t * 0.4) * 2.5;
  moonEye.scale.y = Math.sin(t * 0.5) > 0.985 ? 0.1 : 1;
  const day = 1 - na;
  hemi.color.copy(topC).lerp(new THREE.Color(0xffffff), 0.35);
  hemi.groundColor.set(0x6a4c8c);
  hemi.intensity = 0.7 + day * 1.3 + (mr('third') ? 0.25 + (1 - day) * 0.8 : 0); // the Third Eye sees in the dark
  const lightDir = sunDir.y > 0 ? sunDir : moonDir;
  sun.position.set(player.x + lightDir.x * 50, player.y + Math.abs(lightDir.y) * 50 + 5, player.z + lightDir.z * 50);
  sun.target.position.set(player.x, player.y, player.z);
  sun.color.set(sunDir.y > 0 ? 0xfff2e0 : 0xb8a8ff);
  sun.intensity = sunDir.y > 0 ? 0.6 + day * 1.4 : 0.5;
  // lantern
  const pcol = Math.floor(player.x) + SX * Math.floor(player.z);
  const under = clamp((top[pcol] - player.y - 1) / 4, 0, 1);
  lantern.intensity = Math.max(na * 0.8, under) * 4.5;
  lantern.position.set(player.x, player.y + 1.6, player.z);
  // nearest lamps
  const near = [];
  for (const i of lampSet) {
    const x = i % SX, z = Math.floor(i / SX) % SZ, y = Math.floor(i / (SX * SZ));
    const d = (x - player.x) ** 2 + (y - player.y) ** 2 + (z - player.z) ** 2;
    if (d < 400) near.push([d, x, y, z]);
  }
  near.sort((a, b) => a[0] - b[0]);
  lampLights.forEach((l, k) => { const n = near[k]; if (n) { l.position.set(n[1] + 0.5, n[2] + 0.5, n[3] + 0.5); l.intensity = 5 + Math.sin(t * 3 + k) * 0.6; } else l.intensity = 0; });
}

// ============================================================ main update
let saveTimer = 0, hudTimer = 0;
const selBox = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.01, 1.01, 1.01)), new THREE.LineBasicMaterial({ color: 0xffffff }));
scene.add(selBox);
const crack = new THREE.Mesh(new THREE.BoxGeometry(1.02, 1.02, 1.02), new THREE.MeshBasicMaterial({ color: INK, transparent: true, opacity: 0.4, depthWrite: false }));
scene.add(crack);
const gemCursor = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(0.66, 0)), new THREE.LineBasicMaterial({ color: 0xffffff }));
scene.add(gemCursor);
const gemCrack = new THREE.Mesh(new THREE.IcosahedronGeometry(0.62, 0), new THREE.MeshBasicMaterial({ color: INK, transparent: true, opacity: 0.4, depthWrite: false }));
scene.add(gemCrack);
const ghost = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: 0x7bffb2, transparent: true, opacity: 0.35, depthWrite: false }));
const ghostEdges = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)), new THREE.LineBasicMaterial({ color: 0xffffff }));
ghost.add(ghostEdges); scene.add(ghost);

function updateCamera(dt) {
  if (!uiOpen) {
    if (keys.arrowleft) camYaw += dt * 2; if (keys.arrowright) camYaw -= dt * 2;
    if (keys.arrowup) camPitch = clamp(camPitch + dt * 1.2, 0.05, 1.45); if (keys.arrowdown) camPitch = clamp(camPitch - dt * 1.2, 0.05, 1.45);
    if (keys.q) camYaw += dt * 2; if (keys.z) camYaw -= dt * 2;
  }
  const tgt = new THREE.Vector3(player.x, player.y + 1.2 + (player.gOff || 0), player.z);
  camTarget.lerp(tgt, Math.min(1, dt * 10));
  const dir = new THREE.Vector3(Math.sin(camYaw) * Math.cos(camPitch), Math.sin(camPitch), Math.cos(camYaw) * Math.cos(camPitch));
  const hit = voxelRay(camTarget, dir, camDist, true);
  const want = hit ? Math.max(1.2, hit.t - 0.35) : camDist;
  camDistCur = want < camDistCur ? want : lerp(camDistCur, want, Math.min(1, dt * 4));
  camera.position.copy(camTarget).addScaledVector(dir, camDistCur);
  camera.lookAt(camTarget);
  if (shake > 0) { camera.position.x += (Math.random() - 0.5) * shake; camera.position.y += (Math.random() - 0.5) * shake; shake = Math.max(0, shake - dt * 1.4); }
}

// ---- Third Eye: little ghost-eyes glow through the ground where socks and glitter are buried
const oreSprites = [];
let oreScanT = 0;
function oreTex(col) {
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
  const g = x.createRadialGradient(32, 32, 2, 32, 32, 30); g.addColorStop(0, col); g.addColorStop(0.45, col + '88'); g.addColorStop(1, col + '00');
  x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  x.fillStyle = '#fffbe8'; x.beginPath(); x.ellipse(32, 32, 13, 9, 0, 0, Math.PI * 2); x.fill();
  x.fillStyle = '#14081f'; x.beginPath(); x.arc(33, 32, 5, 0, Math.PI * 2); x.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const ORE_MATS = { [B.SOCK]: oreTex('#ff9de2'), [B.GLITTER]: oreTex('#c79bff') };
function updateOreSense(dt, t) {
  const on = !!mr('third');
  oreScanT -= dt;
  if (on && oreScanT <= 0) {
    oreScanT = 0.5;
    const px = Math.floor(player.x), py = Math.floor(player.y), pz = Math.floor(player.z), R = 6, found = [];
    for (let x = px - R; x <= px + R; x++) for (let y = py - R; y <= py + R; y++) for (let z = pz - R; z <= pz + R; z++) {
      const b = getB(x, y, z);
      if (b === B.SOCK || b === B.GLITTER) found.push([(x - px) ** 2 + (y - py) ** 2 + (z - pz) ** 2, x, y, z, b]);
    }
    found.sort((a, b) => a[0] - b[0]);
    for (let i = 0; i < 28; i++) {
      let sp = oreSprites[i];
      const f = found[i];
      if (!f) { if (sp) sp.visible = false; continue; }
      if (!sp) { sp = new THREE.Sprite(new THREE.SpriteMaterial({ depthTest: false, depthWrite: false, transparent: true })); sp.renderOrder = 999; sp.scale.setScalar(0.75); scene.add(sp); oreSprites.push(sp); }
      sp.material.map = ORE_MATS[f[4]]; sp.material.needsUpdate = true;
      sp.position.set(f[1] + 0.5, f[2] + 0.5, f[3] + 0.5); sp.visible = true; sp.userData.ph = (f[1] * 7 + f[3] * 3 + f[2]) % 6;
    }
  }
  for (const sp of oreSprites) {
    if (!on) { sp.visible = false; continue; }
    if (sp.visible) { const d = Math.hypot(sp.position.x - player.x, sp.position.y - player.y, sp.position.z - player.z); sp.material.opacity = clamp(1.25 - d / 8, 0, 1) * (0.8 + Math.sin(t * 3 + sp.userData.ph) * 0.2); }
  }
}

function update(dt, t) {
  gtime += dt / DAY_LEN;
  if (gtime >= 1) { gtime -= 1; dayCount++; toast(`🌅 Day ${dayCount} in the Wobbleverse. The sun winks at you. The moon pretends it didn't see.`); }
  for (const n of NEEDS) {
    if (player.using && FURN[player.using.type].need === n.id) continue;
    needs[n.id] = clamp(needs[n.id] - n.decay * dt * (n.id === 'snooze' && isNight() ? 1.4 : 1) * drainMult(), 0, 100);
  }
  updatePlayer(dt);
  updateCamera(dt);
  updateTarget();
  handleMouseHold(dt);
  for (const c of critters) updateCritter(c, dt);
  updateOreSense(dt, t);
  if (focus && Date.now() >= focus.end) finishFocus();
  if (uiOpen === 'focus' && focus) $('#focustime').textContent = fmtTime(focus.end - Date.now());
  const n = !uiOpen && !player.using && nearestInteractable();
  const hint = $('#interact');
  if (n) { hint.style.display = 'block'; hint.textContent = n.kind === 'critter' ? (CRITTER_TYPES[n.c.type].oracle && !omenIs(omen?.id) ? `E — ask ${n.c.name} for today's omen` : `E — talk to ${n.c.name}`) : `E — use ${FURN[n.f.type].name}`; }
  else if (player.using) { hint.style.display = 'block'; hint.textContent = 'Move or E to get up'; }
  else hint.style.display = 'none';
  hudTimer -= dt; if (hudTimer <= 0 || hudDirty) { renderHUD(); hudTimer = 0.25; }
  if (hotbarDirty) rebuildHotbar();
  saveTimer -= dt; if (saveTimer <= 0) { save(); saveTimer = 10; }
}

function updateCursor() {
  const it = ITEMS[hotbarItems[selected]];
  selBox.visible = false; crack.visible = false; ghost.visible = false; gemCursor.visible = false; gemCrack.visible = false;
  if (uiOpen || !running || !target) return;
  if (it.kind === 'furn') {
    const g = furnGhostPos();
    if (g) {
      ghost.visible = true;
      ghost.scale.set(g.D.w, g.D.h, g.D.d);
      ghost.position.set(g.x + g.D.w / 2, g.y + g.D.h / 2, g.z + g.D.d / 2);
      ghost.material.color.set(g.ok ? 0x7bffb2 : 0xff4d6d);
    }
    return;
  }
  if (target.kind === 'furn') {
    const f = target.f, D = furnDims(f.type, f.r);
    selBox.visible = true; selBox.scale.set(D.w, D.h, D.d); selBox.position.set(f.x + D.w / 2, f.y + D.h / 2, f.z + D.d / 2);
    selBox.material.color.set(0xffe066);
    if (mining && mining.f === f) { crack.visible = true; crack.scale.set(D.w, D.h * mining.prog, D.d); crack.position.set(f.x + D.w / 2, f.y + D.h * mining.prog / 2, f.z + D.d / 2); }
    return;
  }
  const ok = inReach(target.x, target.y, target.z);
  const placing = it.kind === 'block' && target.b !== B.DECO;
  const boxLook = placing ? BOXY[it.block] : BOXY[target.b];
  const cur = boxLook ? selBox : gemCursor;
  cur.visible = true; cur.scale.setScalar(1);
  if (placing) cur.position.set(target.x + target.n[0] + 0.5, target.y + target.n[1] + 0.5, target.z + target.n[2] + 0.5);
  else cur.position.set(target.x + 0.5, target.y + 0.5, target.z + 0.5);
  cur.material.color.set(ok ? 0xffffff : 0xff4d6d);
  gemCursor.rotation.y += 0.015; gemCursor.rotation.x = 0.3;
  if (mining && mining.tx === target.x && mining.ty === target.y && mining.tz === target.z) {
    const ck = BOXY[target.b] ? crack : gemCrack;
    ck.visible = true; ck.position.set(target.x + 0.5, target.y + 0.5, target.z + 0.5);
    ck.material.opacity = 0.15 + mining.prog * 0.5;
    if (ck === crack) ck.scale.setScalar(1); else { ck.scale.setScalar(0.5 + mining.prog * 0.6); ck.rotation.copy(gemCursor.rotation); }
  }
}

function animateWorld(t, dt) {
  for (const f of furniture) for (const a of f.group.userData.anim) a(t + f.t);
  const head = new THREE.Vector3(player.x, player.y + 1.2, player.z);
  for (const e of eyeGroup.children) {
    const s = e.userData.src;
    if (getB(s.x, s.y, s.z) !== B.CAP && getB(s.x, s.y, s.z) !== B.CAPB) { e.visible = false; continue; }
    e.lookAt(head);
    e.userData.blink -= dt; if (e.userData.blink < 0) e.userData.blink = 2 + Math.random() * 6;
    e.scale.y = e.userData.blink < 0.12 ? 0.1 : 1;
  }
  for (const f of floaters) f.g.position.y = f.y + Math.sin(t * f.sp + f.ph) * 0.7;
  for (const e of bgEyes) e.lookAt(head);
  for (const c of clouds) {
    c.position.x += c.userData.v * dt;
    if (c.position.x > 170) c.position.x = -80;
    if (c.userData.eyes) c.userData.eyes.forEach((e) => { e.lookAt(head); e.scale.y = Math.sin(t * 0.8 + c.position.z) > 0.97 ? 0.1 : 1; });
  }
}

// ============================================================ save / load
function rleEncode(a) { const out = []; let i = 0; while (i < a.length) { const v = a[i]; let n = 1; while (i + n < a.length && a[i + n] === v && n < 255) n++; out.push(v, n); i += n; } let s = ''; const u = new Uint8Array(out); for (let k = 0; k < u.length; k += 8192) s += String.fromCharCode.apply(null, u.subarray(k, k + 8192)); return btoa(s); }
function rleDecode(b64, len) { const s = atob(b64); const a = new Uint8Array(len); let p = 0; for (let i = 0; i < s.length; i += 2) { const v = s.charCodeAt(i), n = s.charCodeAt(i + 1); a.fill(v, p, p + n); p += n; } return a; }
function save() {
  if (!player || !world) return;
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({
      v: 2, seed, world: rleEncode(world), player: { x: player.x, y: player.y, z: player.z }, cam: [camYaw, camPitch, camDist],
      inv, coins, xp, level, needs, oddities, tasks, habits, requests, stats, focus, gtime, dayCount, eyes, muts, omen,
      furniture: furniture.map(({ type, x, y, z, r }) => ({ type, x, y, z, r })),
    }));
  } catch (e) { /* storage blocked/full */ }
}
const defaultNeeds = () => ({ snack: 80, snooze: 85, giggle: 70, bubbles: 75, weird: 60 });
function load() {
  try {
    const raw = localStorage.getItem(SAVE_KEY); if (!raw) return false;
    const s = JSON.parse(raw);
    seed = s.seed; world = rleDecode(s.world, SX * SY * SZ);
    top = new Int8Array(SX * SZ); above = new Uint8Array(SX * SY * SZ); for (let x = 0; x < SX; x++) for (let z = 0; z < SZ; z++) recomputeTop(x, z);
    player = newPlayer(s.player.x, s.player.y + 0.05, s.player.z);
    if (s.cam) [camYaw, camPitch, camDist] = s.cam;
    inv = s.inv || {}; coins = s.coins || 0; xp = s.xp || 0; level = s.level || 1;
    needs = Object.assign(defaultNeeds(), s.needs); oddities = s.oddities || {};
    tasks = s.tasks || []; habits = s.habits || []; requests = s.requests || [];
    stats = Object.assign(stats, s.stats); focus = s.focus || null; gtime = s.gtime ?? 0.32; dayCount = s.dayCount || 1;
    eyes = s.eyes || [];
    muts = s.muts || {}; omen = s.omen || null;
    for (const f of s.furniture || []) addFurniture({ ...f, r: f.r || 0 });
    return true;
  } catch (e) { console.warn('load failed', e); return false; }
}
function newGame() {
  genWorld(Math.floor(Math.random() * 1e6));
  const y = SPAWN.h + 1;
  player = newPlayer(SPAWN.x + 0.5, y + 0.05, SPAWN.z + 0.5);
  inv = { wood: 6, plank: 8, dirt: 12, lamp: 2, bun: 2, joke: 1 };
  coins = 30; xp = 0; level = 1; needs = defaultNeeds(); oddities = {}; muts = {}; omen = null;
  tasks = [
    { id: 1, text: 'Drink a glass of water (hydrate the gremlin)', diff: 'tiny' },
    { id: 2, text: 'Add your own real-life task here', diff: 'normal' },
  ];
  habits = []; requests = []; focus = null; gtime = 0.32; dayCount = 1;
  stats = { tasksDone: 0, focusDone: 0, focusMinutes: 0, today: todayStr(), doneToday: 0 };
  const starters = [{ type: 'board', x: SPAWN.x + 2, z: SPAWN.z - 3, r: 0 }, { type: 'bed', x: SPAWN.x - 5, z: SPAWN.z - 2, r: 1 }, { type: 'desk', x: SPAWN.x - 1, z: SPAWN.z - 4, r: 0 }];
  for (const s of starters) if (canPlaceFurn(s.type, s.x, y, s.z, s.r)) addFurniture({ ...s, y });
}
$('#resetbtn').addEventListener('click', () => {
  if (!confirm('Reset the whole Wobbleverse? Tasks, world, oddities — all gone.')) return;
  localStorage.removeItem(SAVE_KEY); running = false; location.reload();
});
window.addEventListener('beforeunload', () => { if (running) save(); });
document.addEventListener('visibilitychange', () => { if (document.hidden && running) save(); });

// ============================================================ boot
const loaded = load();
if (!loaded) newGame();
scanLamps();
for (let cx = 0; cx < NCX; cx++) for (let cz = 0; cz < NCZ; cz++) buildChunk(cx, cz);
buildScenery();
makeClouds();
buildEyes();
spawnCritters();
playerModel = buildPlayerModel(); scene.add(playerModel); applyMutationLooks();
playerShadow = makeShadow();
camTarget.set(player.x, player.y + 1.2, player.z);
rebuildHotbar(); renderHUD();

let last = performance.now(), clock = 0;
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  clock += dt;
  if (running) update(dt, clock);
  else { camYaw += dt * 0.08; updateCamera(dt); }
  rebuildDirty(3);
  updateSky(clock);
  animateWorld(clock, dt);
  for (const c of critters) animateCritter(c, clock, dt);
  animatePlayer(clock, dt);
  updateParticles(dt);
  updateCursor();
  renderer.render(scene, camera);
  updateLabels(dt);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

$('#startbtn').addEventListener('click', () => {
  initAudio(); sfx('boing');
  $('#title').style.display = 'none';
  running = true;
  if (!loaded) { setTimeout(() => toast('👋 Welcome, gremlin! Press H for help, T for your Quest Scroll.', 'gold'), 300); setTimeout(() => toast('Finish real tasks → earn coins → build a cute, creepy little home.'), 2400); }
  else { toast(`Welcome back! ${tasks.length} quests await.`, 'gold'); if (!omenIs(omen?.id)) setTimeout(() => toast('🔮 Featherwick the Oracle has a fresh omen for you today.'), 2200); }
});

window.__mischief = { findCave: () => {
  let best = null;
  for (let x = 4; x < SX - 4; x++) for (let z = 4; z < SZ - 4; z++) for (let y = 2; y < 18; y++) {
    if (!opaque(x, y - 1, z) || opaque(x, y, z) || opaque(x, y + 1, z) || opaque(x, y + 2, z) || above[I(x, y, z)] < 6) continue;
    let room = 0; for (let dx = -3; dx <= 3; dx++) for (let dz = -3; dz <= 3; dz++) if (!opaque(x + dx, y + 1, z + dz)) room++;
    if (!best || room > best[3]) best = [x, y, z, room];
  }
  if (best) { player.x = best[0] + 0.5; player.y = best[1] + 0.01; player.z = best[2] + 0.5; player.vy = 0; camDist = 5; }
  return best;
}, findDeco: (k) => {
  const out = [];
  for (let x = 2; x < SX - 2; x++) for (let z = 2; z < SZ - 2; z++) for (let y = top[x + SX * z]; y <= top[x + SX * z] + 1; y++) if (inBounds(x, y, z) && world[I(x, y, z)] === B.DECO && decoKind(x, y, z) === k) out.push([x, y, z, Math.hypot(x - SPAWN.x, z - SPAWN.z)]);
  return out.sort((a, b) => a[3] - b[3]).slice(0, 5);
}, addItem, interact, renderer, get player() { return player; }, get coins() { return coins; }, get inv() { return inv; }, get furniture() { return furniture; }, get critters() { return critters; }, get target() { return target; }, camera, completeTask, openPanel, closePanels, setTime: (t) => { gtime = t; }, setCam: (y, p, d) => { camYaw = y; camPitch = p; camDist = d; }, showPlayer: (v) => { playerModel.visible = v; },
  get muts() { return muts; }, get omen() { return omen; }, get needs() { return needs; }, get level() { return level; }, mutPoints, gainXP, breakBlock, talkTo, renderMut,
  setMut: (id, r) => { muts[id] = r; applyMutationLooks(); hudDirty = true; }, setLevel: (l) => { level = l; hudDirty = true; }, get tremorN() { return tremorN; } };
