/* MISCHIEF — A Wobbly Little Life
 * A whimsical productivity life-sim / sandbox. Vanilla JS, no dependencies.
 */
(() => {
'use strict';

// ============================================================ utils
const $ = (s) => document.querySelector(s);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function hash2(x, y, s) { let h = (Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(s | 0, 982451653)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16; return (h >>> 0) / 4294967296; }
function vnoise(x, y, s) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash2(xi, yi, s), b = hash2(xi + 1, yi, s), c = hash2(xi, yi + 1, s), d = hash2(xi + 1, yi + 1, s);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
const todayStr = (d = new Date()) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
const yesterdayStr = () => { const d = new Date(); d.setDate(d.getDate() - 1); return todayStr(d); };
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ============================================================ constants
const TS = 24;            // tile size px
const W = 360, H = 140;   // world size in tiles
const GRAV = 46, MAXFALL = 30, SPEED = 8.5, JUMP = 16.5, REACH = 6;
const DAY_LEN = 480;      // seconds per in-game day

const T = { AIR: 0, GRASS: 1, DIRT: 2, STONE: 3, STEM: 4, CAP: 5, SOCK: 6, GLITTER: 7, PLANK: 8, CHEESE: 9, BEDROCK: 10, CAPB: 11, BRICK: 12, LAMP: 13, GOO: 14 };
const TILES = {
  [T.GRASS]:   { name: 'Fizzgrass',      solid: true,  hard: 0.35, drop: 'dirt' },
  [T.DIRT]:    { name: 'Pudding Dirt',   solid: true,  hard: 0.3,  drop: 'dirt' },
  [T.STONE]:   { name: 'Jellystone',     solid: true,  hard: 0.8,  drop: 'stone' },
  [T.STEM]:    { name: 'Mushroom Stem',  solid: false, hard: 0.5,  drop: 'wood' },
  [T.CAP]:     { name: 'Spotted Cap',    solid: true,  hard: 0.3,  drop: 'cap' },
  [T.CAPB]:    { name: 'Blue Cap',       solid: true,  hard: 0.3,  drop: 'capb' },
  [T.SOCK]:    { name: 'Fossil Sock Ore',solid: true,  hard: 1.1,  drop: 'sock' },
  [T.GLITTER]: { name: 'Glitter Vein',   solid: true,  hard: 1.4,  drop: 'glitter' },
  [T.PLANK]:   { name: 'Wonky Plank',    solid: true,  hard: 0.45, drop: 'plank' },
  [T.CHEESE]:  { name: 'Cloud Cheese',   solid: true,  hard: 0.35, drop: 'cheese' },
  [T.BEDROCK]: { name: 'The Floor of Everything', solid: true, hard: Infinity, drop: null },
  [T.BRICK]:   { name: 'Candy Brick',    solid: true,  hard: 0.7,  drop: 'brick' },
  [T.LAMP]:    { name: 'Glow Jar',       solid: false, hard: 0.2,  drop: 'lamp' },
  [T.GOO]:     { name: 'Grumblerock',    solid: true,  hard: 1.0,  drop: 'goo' },
};

const NEEDS = [
  { id: 'snack',   name: 'Snack',     icon: '🍩', color: '#ffb83f', decay: 100 / 420 },
  { id: 'snooze',  name: 'Snooze',    icon: '💤', color: '#8fa8ff', decay: 100 / 600 },
  { id: 'giggle',  name: 'Giggles',   icon: '😂', color: '#ff5fb7', decay: 100 / 360 },
  { id: 'bubbles', name: 'Bubbles',   icon: '🫧', color: '#34d0ff', decay: 100 / 540 },
  { id: 'weird',   name: 'Weirdness', icon: '🌀', color: '#9b5bff', decay: 100 / 400 },
];

const FURN = {
  board:  { name: 'Quest Board',      icon: '📜', w: 2, h: 3, action: 'tasks', desc: 'Opens the Quest Scroll.' },
  desk:   { name: 'Focus Desk',       icon: '🫖', w: 2, h: 2, action: 'focus', desc: 'Opens the Brain Kettle.' },
  bed:    { name: 'Noodle Bed',       icon: '🛏️', w: 3, h: 2, need: 'snooze',  desc: 'Restores Snooze. Smells faintly of marinara.' },
  fridge: { name: 'Toaster Fridge',   icon: '🍞', w: 2, h: 3, need: 'snack',   desc: 'Restores Snack. Toasts things that should not be toasted.' },
  tv:     { name: 'Giggle Box',       icon: '📺', w: 2, h: 2, need: 'giggle',  desc: 'Restores Giggles. Only shows one show: "Man Slips On Banana, Ep. 4,812".' },
  tub:    { name: 'Bubble Tub',       icon: '🛁', w: 3, h: 2, need: 'bubbles', desc: 'Restores Bubbles. Sock-lined for comfort.' },
  weirdo: { name: 'Weird-o-tron',     icon: '🌀', w: 2, h: 3, need: 'weird',   desc: 'Restores Weirdness. Do not look directly into the spiral. Okay, maybe once.' },
  disco:  { name: 'Disco Toadstool',  icon: '🍄', w: 1, h: 2, action: 'decor', desc: 'Pure vibes. Glows and spins.' },
};

const ITEMS = {
  pick:    { name: 'Wiggle Pick', kind: 'tool', icon: '⛏️' },
  dirt:    { name: 'Pudding Dirt', kind: 'block', tile: T.DIRT },
  stone:   { name: 'Jellystone', kind: 'block', tile: T.STONE },
  goo:     { name: 'Grumblerock', kind: 'block', tile: T.GOO },
  wood:    { name: 'Mushroom Stem', kind: 'block', tile: T.STEM },
  cap:     { name: 'Spotted Cap', kind: 'block', tile: T.CAP },
  capb:    { name: 'Blue Cap', kind: 'block', tile: T.CAPB },
  plank:   { name: 'Wonky Plank', kind: 'block', tile: T.PLANK },
  brick:   { name: 'Candy Brick', kind: 'block', tile: T.BRICK },
  cheese:  { name: 'Cloud Cheese', kind: 'block', tile: T.CHEESE },
  lamp:    { name: 'Glow Jar', kind: 'block', tile: T.LAMP },
  sock:    { name: 'Fossil Sock', kind: 'mat', icon: '🧦' },
  glitter: { name: 'Raw Glitter', kind: 'mat', icon: '✨' },
  bun:     { name: 'Spicy Cloud Bun', kind: 'food', icon: '🥯', need: 'snack', amt: 35 },
  joke:    { name: 'Joke Book (Used)', kind: 'food', icon: '📕', need: 'giggle', amt: 35 },
  soap:    { name: 'Soap Comet', kind: 'food', icon: '☄️', need: 'bubbles', amt: 35 },
  pickle:  { name: 'Strange Pickle', kind: 'food', icon: '🥒', need: 'weird', amt: 35 },
  nap:     { name: 'Pocket Nap', kind: 'food', icon: '🌙', need: 'snooze', amt: 35 },
};
for (const k in FURN) ITEMS['f_' + k] = { name: FURN[k].name, kind: 'furn', furn: k, icon: FURN[k].icon };

const RECIPES = [
  { out: 'plank', n: 4, cost: { wood: 1 }, coins: 0, lvl: 1, desc: 'Squash a mushroom stem flat. It doesn\'t mind.' },
  { out: 'brick', n: 2, cost: { stone: 2 }, coins: 0, lvl: 1, desc: 'Boil jellystone in syrup until it gives up.' },
  { out: 'lamp', n: 2, cost: { glitter: 1, plank: 1 }, coins: 0, lvl: 1, desc: 'A jar with a tiny lightning bug who works for exposure.' },
  { out: 'bun', n: 1, cost: {}, coins: 6, lvl: 1, desc: '+35 Snack. Spicy. Cloudy. Bun.' },
  { out: 'joke', n: 1, cost: {}, coins: 7, lvl: 1, desc: '+35 Giggles. Previous owner circled the good ones.' },
  { out: 'soap', n: 1, cost: {}, coins: 6, lvl: 1, desc: '+35 Bubbles. Scrubs you at orbital velocity.' },
  { out: 'nap', n: 1, cost: {}, coins: 8, lvl: 1, desc: '+35 Snooze. A nap, folded up small.' },
  { out: 'pickle', n: 1, cost: { sock: 1 }, coins: 5, lvl: 1, desc: '+35 Weirdness. It hums.' },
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
  ['🧲', 'Magnet for Compliments'], ['🍳', 'Egg That Already Hatched (Again)'], ['🗝️', 'Key to a Door You Imagined'],
  ['🧤', 'Single Glove of Destiny'], ['🌂', 'Umbrella For Indoor Rain'], ['🦷', 'Tooth Fairy Receipt'],
  ['🎈', 'Balloon Full of Yesterday'], ['📎', 'Ambitious Paperclip'], ['🐚', 'Shell That Plays Elevator Music'],
  ['🕰️', 'Clock That Runs on Gossip'], ['🧃', 'Juice Box of Pure Vibes'], ['🪀', 'Yo-Yo That Comes Back Changed'],
  ['🌶️', 'Pepper Too Spicy to Perceive'],
];

const SAVE_KEY = 'mischief-save-v1';

// ============================================================ state
let world, surf, seed;
let player, critters = [], furniture = [], particles = [], clouds = [], floaters = [];
let inv = {}, coins = 0, xp = 0, level = 1, needs = {}, oddities = {};
let tasks = [], habits = [], requests = [], stats = { tasksDone: 0, focusDone: 0, focusMinutes: 0, today: todayStr(), doneToday: 0 };
let focus = null; // {end, minutes, start}
let gtime = 0.3, dayCount = 1;
let selected = 0, hotbarItems = [];
let camX = 0, camY = 0;
let running = false, muted = false;
let mining = null; // {tx,ty,prog}
let hudDirty = true, hotbarDirty = true;

// ============================================================ canvas
const cvs = $('#game');
const ctx = cvs.getContext('2d');
let VW = 0, VH = 0, DPR = 1;
function resize() {
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  VW = window.innerWidth; VH = window.innerHeight;
  cvs.width = VW * DPR; cvs.height = VH * DPR;
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  ctx.imageSmoothingEnabled = false;
}
window.addEventListener('resize', resize);
resize();

// ============================================================ tile art
const tileArt = {};
function makeTileArt() {
  const defs = {
    [T.DIRT]: ['#e98fb5', ['#d9709f', '#f7b3cf', '#c95f8d']],
    [T.GRASS]: ['#e98fb5', ['#d9709f', '#f7b3cf']],
    [T.STONE]: ['#7fd1c7', ['#5fb8ae', '#a6e8df', '#4fa49b']],
    [T.GOO]: ['#6a4c9c', ['#563a85', '#8466b8', '#4a2f75']],
    [T.STEM]: ['#fff1d6', ['#f2dcb5', '#e8cc9c']],
    [T.CAP]: ['#ff4d6d', ['#e63a5a']],
    [T.CAPB]: ['#4d7cff', ['#3a64e6']],
    [T.SOCK]: ['#7fd1c7', ['#5fb8ae', '#a6e8df']],
    [T.GLITTER]: ['#6a4c9c', ['#563a85', '#8466b8']],
    [T.PLANK]: ['#ffb86b', ['#e89a4a']],
    [T.CHEESE]: ['#ffe680', ['#ffd84a', '#fff3b8']],
    [T.BEDROCK]: ['#2b1347', ['#1b0b3a', '#3d1d63']],
    [T.BRICK]: ['#ff9de2', ['#ff7fd4']],
    [T.LAMP]: [null, []],
  };
  for (const id in defs) {
    const c = document.createElement('canvas'); c.width = c.height = TS;
    const g = c.getContext('2d');
    const [base, specks] = defs[id];
    const r = mulberry32(id * 999 + 7);
    if (base) { g.fillStyle = base; g.fillRect(0, 0, TS, TS); }
    for (let i = 0; i < 14 && specks.length; i++) {
      g.fillStyle = specks[Math.floor(r() * specks.length)];
      const s = 2 + Math.floor(r() * 3);
      g.fillRect(Math.floor(r() * (TS - s)), Math.floor(r() * (TS - s)), s, s);
    }
    const n = +id;
    if (n === T.GRASS) {
      g.fillStyle = '#3ee6b0'; g.fillRect(0, 0, TS, 7);
      g.fillStyle = '#27c993';
      for (let x = 0; x < TS; x += 4) g.fillRect(x, 6 + (x % 8 ? 2 : 0), 3, 3);
      g.fillStyle = '#9dffdc'; g.fillRect(0, 0, TS, 2);
    } else if (n === T.CAP || n === T.CAPB) {
      g.fillStyle = '#fff';
      g.beginPath(); g.arc(7, 8, 3.5, 0, 7); g.fill();
      g.beginPath(); g.arc(17, 15, 2.5, 0, 7); g.fill();
      g.beginPath(); g.arc(18, 5, 1.6, 0, 7); g.fill();
    } else if (n === T.STEM) {
      g.fillStyle = '#e8cc9c'; for (let x = 3; x < TS; x += 6) g.fillRect(x, 0, 2, TS);
    } else if (n === T.SOCK) {
      for (const [sx, sy, col] of [[4, 4, '#ff5fb7'], [14, 12, '#ffe066']]) {
        g.fillStyle = col; g.fillRect(sx, sy, 4, 6); g.fillRect(sx, sy + 5, 7, 3);
        g.fillStyle = '#fff'; g.fillRect(sx, sy, 4, 2);
      }
    } else if (n === T.GLITTER) {
      for (let i = 0; i < 6; i++) {
        g.fillStyle = pick(['#fff', '#ffe066', '#7bffb2', '#ff9de2', '#8fe3ff']);
        const x = Math.floor(r() * 20) + 2, y = Math.floor(r() * 20) + 2;
        g.fillRect(x, y - 2, 1, 5); g.fillRect(x - 2, y, 5, 1);
      }
    } else if (n === T.PLANK) {
      g.fillStyle = '#c97a2e'; g.fillRect(0, 7, TS, 2); g.fillRect(0, 15, TS, 2); g.fillRect(0, 23, TS, 1);
      g.fillRect(8, 0, 2, 7); g.fillRect(16, 9, 2, 6); g.fillRect(5, 17, 2, 6);
    } else if (n === T.BRICK) {
      g.fillStyle = '#fff'; g.fillRect(0, 11, TS, 2); g.fillRect(11, 0, 2, 11); g.fillRect(4, 13, 2, 11); g.fillRect(18, 13, 2, 11);
      g.fillStyle = '#7bffb2'; g.fillRect(2, 3, 6, 2); g.fillStyle = '#8fe3ff'; g.fillRect(14, 16, 4, 2);
    } else if (n === T.CHEESE) {
      g.fillStyle = '#f2c230';
      g.beginPath(); g.arc(6, 7, 3, 0, 7); g.fill(); g.beginPath(); g.arc(17, 16, 4, 0, 7); g.fill(); g.beginPath(); g.arc(18, 4, 2, 0, 7); g.fill();
    } else if (n === T.LAMP) {
      g.fillStyle = '#b07a3a'; g.fillRect(7, 3, 10, 3);
      g.fillStyle = '#fff6a8cc'; g.fillRect(6, 6, 12, 15);
      g.fillStyle = '#ffe066'; g.fillRect(9, 10, 6, 6);
      g.fillStyle = '#fff'; g.fillRect(7, 7, 2, 8);
    }
    tileArt[n] = c;
  }
}
const iconCache = {};
function itemIcon(id) {
  const it = ITEMS[id];
  if (!it) return '❔';
  if (it.kind === 'block') {
    if (!iconCache[id]) iconCache[id] = tileArt[it.tile].toDataURL();
    return `<img src="${iconCache[id]}" alt="">`;
  }
  return it.icon || '❔';
}

// ============================================================ world
const idx = (x, y) => y * W + x;
function getT(x, y) { if (x < 0 || x >= W || y < 0 || y >= H) return y >= H ? T.BEDROCK : T.AIR; return world[idx(x, y)]; }
function setT(x, y, t) { if (x >= 0 && x < W && y >= 0 && y < H) world[idx(x, y)] = t; }
function solidAt(x, y) {
  if (x < 0 || x >= W || y >= H) return true;
  if (y < 0) return false;
  const t = world[idx(x, y)];
  return t !== T.AIR && TILES[t].solid;
}

function genWorld(s) {
  seed = s;
  const rnd = mulberry32(s);
  world = new Uint8Array(W * H);
  surf = new Int16Array(W);
  const spawnX = W >> 1;
  for (let x = 0; x < W; x++) {
    let h = 52 + (vnoise(x / 40, 0, s) - 0.5) * 30 + (vnoise(x / 11, 5, s) - 0.5) * 8;
    const d = Math.abs(x - spawnX);
    if (d < 12) h = lerp(52, h, Math.max(0, (d - 7) / 5));
    surf[x] = Math.round(h);
  }
  for (let x = 0; x < W; x++) {
    const h = surf[x];
    const dirtDepth = 4 + Math.floor(vnoise(x / 7, 9, s) * 5);
    for (let y = h; y < H; y++) {
      const depth = y - h;
      let t;
      if (depth === 0) t = T.GRASS;
      else if (depth < dirtDepth) t = T.DIRT;
      else t = (depth > 32 + vnoise(x / 9, y / 9, s + 9) * 10) ? T.GOO : T.STONE;
      if (depth > 5) {
        const c1 = vnoise(x / 13, y / 8, s + 1);
        const c2 = vnoise(x / 7, y / 7, s + 2);
        if (Math.abs(c1 - 0.5) < 0.04 + depth * 0.0004 || c2 > 0.78) t = T.AIR;
      }
      if (t === T.STONE || t === T.GOO) {
        if (vnoise(x / 2.5, y / 2.5, s + 3) > 0.83 && depth > 7) t = T.SOCK;
        else if (vnoise(x / 2.2, y / 2.2, s + 4) > 0.86 && depth > 18) t = T.GLITTER;
      }
      if (y >= H - 2) t = T.BEDROCK;
      world[idx(x, y)] = t;
    }
  }
  // mushroom trees
  let lastTree = -10;
  for (let x = 4; x < W - 4; x++) {
    if (Math.abs(x - spawnX) < 10) continue;
    if (x - lastTree < 5 || rnd() > 0.14) continue;
    const gy = surf[x];
    if (getT(x, gy) !== T.GRASS) continue;
    lastTree = x;
    const big = rnd() < 0.3;
    const hgt = (big ? 7 : 4) + Math.floor(rnd() * 3);
    for (let y = gy - 1; y >= gy - hgt; y--) setT(x, y, T.STEM);
    const capT = rnd() < 0.5 ? T.CAP : T.CAPB;
    const cw = big ? 3 : 2;
    const top = gy - hgt - 1;
    for (let dx = -cw; dx <= cw; dx++) setT(x + dx, top, capT);
    for (let dx = -cw + 1; dx <= cw - 1; dx++) setT(x + dx, top - 1, capT);
    if (big) for (let dx = -cw + 2; dx <= cw - 2; dx++) setT(x + dx, top - 2, capT);
  }
  // floating cheese islands
  for (let i = 0; i < 9; i++) {
    const cx = 15 + Math.floor(rnd() * (W - 30)), cy = 12 + Math.floor(rnd() * 16);
    const rw = 4 + Math.floor(rnd() * 5), rh = 2 + Math.floor(rnd() * 2);
    for (let y = -rh; y <= rh; y++) for (let x = -rw; x <= rw; x++) {
      const e = (x * x) / (rw * rw) + (y * y) / (rh * rh) * (y < 0 ? 3 : 1);
      if (e <= 1) setT(cx + x, cy + y, T.CHEESE);
    }
    setT(cx, cy - Math.ceil(rh / 1.7) - 1, T.LAMP);
  }
}

// ============================================================ entities
function makeEntity(x, y, w, h) { return { x, y, w, h, vx: 0, vy: 0, onGround: false, face: 1, anim: 0 }; }
function collides(x, y, w, h) {
  const x0 = Math.floor(x), x1 = Math.floor(x + w - 1e-4), y0 = Math.floor(y), y1 = Math.floor(y + h - 1e-4);
  for (let ty = y0; ty <= y1; ty++) for (let tx = x0; tx <= x1; tx++) if (solidAt(tx, ty)) return true;
  return false;
}
function moveEntity(e, dt, gravity = true) {
  if (gravity) e.vy = Math.min(e.vy + GRAV * dt, MAXFALL);
  // horizontal
  if (e.vx !== 0) {
    const nx = e.x + e.vx * dt;
    if (collides(nx, e.y, e.w, e.h)) {
      // step-up (1 tile)
      if (e.onGround && !collides(nx, e.y - 1.02, e.w, e.h)) {
        e.x = nx; e.y -= 1.02; e.stepped = 0.12;
      } else {
        if (e.vx > 0) e.x = Math.floor(nx + e.w) - e.w - 1e-3; else e.x = Math.floor(nx) + 1 + 1e-3;
        e.blocked = true; e.vx = 0;
      }
    } else e.x = nx;
  }
  // vertical
  e.onGround = false;
  const ny = e.y + e.vy * dt;
  if (collides(e.x, ny, e.w, e.h)) {
    if (e.vy > 0) { e.y = Math.floor(ny + e.h) - e.h - 1e-3; e.onGround = true; if (e.vy > 22 && e === player) { spawnText(e.x + e.w / 2, e.y + e.h, 'bonk', '#fff'); } }
    else e.y = Math.floor(ny) + 1 + 1e-3;
    e.vy = 0;
  } else e.y = ny;
  e.x = clamp(e.x, 0, W - e.w);
}

const CRITTER_TYPES = [
  { kind: 'teapot', name: 'Teapot Tim', lines: ['I\'m not angry, I\'m steeping.', 'Have you tried being a teapot? Highly recommend.', 'My spout itches and I have no hands.', 'Brewing thoughts. Mostly about crumpets.'], want: ['bun', 3] },
  { kind: 'jelly', name: 'Sir Wobbles', lines: ['I wobble, therefore I am.', 'Every surface is a trampoline if you believe.', 'Do not eat me. I have a family. They are also jelly.', 'Wibble.'], want: ['brick', 4] },
  { kind: 'moth', name: 'Mustache Moth', lines: ['Lamps are a scam and I fall for it every time.', 'This mustache? Grew it myself. Took eleven minutes.', 'Have you seen the moon? Ugh. Gorgeous.', 'Flap flap, darling.'], want: ['lamp', 2], fly: true },
  { kind: 'sock', name: 'The Sock Goblin', lines: ['Your laundry is missing a sock? Couldn\'t be me.', 'Socks are the currency of the underground.', 'I have 4,000 socks and zero feet.', 'Pairs are a construct.'], want: ['sock', 5] },
  { kind: 'snail', name: 'Gloria (Upside-Down)', lines: ['Everything looks normal from here.', 'I\'m in no rush. I\'ve never been in a rush.', 'The sky is a floor if you\'re brave.', 'Hello down there. Or up. Whatever.'], want: ['cheese', 6] },
  { kind: 'cloud', name: 'Small Grumpy Cloud', lines: ['I could rain on you. I won\'t. But I could.', 'Everyone wants sunshine. Nobody asks how the cloud is doing.', 'Hmph.', 'Fine. You can stand under me.'], want: ['glitter', 2], fly: true },
];

function spawnCritters() {
  critters = [];
  const r = mulberry32(seed + 77);
  CRITTER_TYPES.forEach((ct, i) => {
    const x = clamp(Math.floor(W / 2 + (i - 2.5) * 22 + (r() - 0.5) * 8), 5, W - 5);
    const e = makeEntity(x, surf[x] - 3, 0.9, ct.kind === 'cloud' ? 0.9 : 1.0);
    if (ct.fly) e.y = surf[x] - 5;
    Object.assign(e, { type: i, kind: ct.kind, name: ct.name, think: 0, say: null, sayT: 0, dir: 0, baseY: e.y, phase: r() * 10 });
    critters.push(e);
  });
}

function updateCritter(c, dt) {
  const ct = CRITTER_TYPES[c.type];
  c.think -= dt;
  if (c.think <= 0) { c.think = 1.5 + Math.random() * 3; c.dir = pick([-1, 0, 0, 1]); }
  const sp = ct.kind === 'snail' ? 0.8 : ct.kind === 'jelly' ? 1.6 : 2.2;
  c.vx = c.dir * sp;
  if (c.dir) c.face = c.dir;
  if (ct.fly) {
    c.phase += dt;
    c.blocked = false;
    moveEntity(c, dt, false);
    const gy = groundBelow(Math.floor(c.x + c.w / 2), Math.floor(c.y));
    const target = gy - 3.5 + Math.sin(c.phase * 1.7) * 1.2;
    c.vy = (target - c.y) * 1.5;
  } else {
    c.blocked = false;
    moveEntity(c, dt);
    if (c.blocked && c.onGround) c.vy = -12;
    if (ct.kind === 'jelly' && c.onGround && Math.random() < dt * 0.6) c.vy = -10;
  }
  c.anim += dt * (c.dir ? 8 : 2);
  // chatter when near
  const d = Math.hypot(c.x - player.x, c.y - player.y);
  if (c.sayT > 0) c.sayT -= dt; else c.say = null;
  if (d < 6 && !c.say && Math.random() < dt * 0.15) { c.say = pick(ct.lines); c.sayT = 4; }
}
function groundBelow(x, y) {
  for (let yy = Math.max(0, y); yy < H; yy++) if (solidAt(x, yy)) return yy;
  return H;
}

// ============================================================ inventory & economy
function addItem(id, n = 1) { inv[id] = (inv[id] || 0) + n; if (inv[id] <= 0) delete inv[id]; hotbarDirty = true; }
function has(cost) { for (const k in cost) if ((inv[k] || 0) < cost[k]) return false; return true; }
function moodValue() { let s = 0; for (const n of NEEDS) s += needs[n.id]; return s / NEEDS.length; }
function moodMult() { return 0.5 + moodValue() / 100; }
function xpNeed(l = level) { return 40 + l * 35; }
function gainXP(n) {
  xp += n;
  while (xp >= xpNeed()) {
    xp -= xpNeed(); level++;
    toast(`🎉 LEVEL ${level}! Your gremlin feels taller (it isn't).`, 'gold');
    confetti(40); sfx('level');
  }
  hudDirty = true;
}
function reward(baseCoins, baseXp, label) {
  const c = Math.max(1, Math.round(baseCoins * moodMult()));
  coins += c; gainXP(baseXp);
  toast(`${label} +${c}🪙 +${baseXp}xp`, 'green');
  spawnText(player.x + 0.4, player.y - 0.5, `+${c}🪙`, '#ffe066');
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
  needs.weird = clamp(needs.weird + 15, 0, 100);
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
  const hb = $('#hotbar');
  hb.innerHTML = hotbarItems.map((id, i) => `<div class="slot ${i === selected ? 'sel' : ''}" data-i="${i}" title="${esc(ITEMS[id].name)}">
    ${i < 9 ? `<span class="key">${i + 1}</span>` : ''}${itemIcon(id)}${id !== 'pick' ? `<span class="cnt">${inv[id]}</span>` : ''}</div>`).join('');
  $('#tooltip').textContent = ITEMS[hotbarItems[selected]].name;
  hotbarDirty = false;
}
$('#hotbar').addEventListener('click', (e) => {
  const s = e.target.closest('.slot'); if (!s) return;
  selected = +s.dataset.i; hotbarDirty = true;
});

// ============================================================ furniture
function furnAt(tx, ty) {
  for (const f of furniture) {
    const d = FURN[f.type];
    if (tx >= f.x && tx < f.x + d.w && ty <= f.y && ty > f.y - d.h) return f;
  }
  return null;
}
function canPlaceFurn(type, x, y) {
  const d = FURN[type];
  for (let dx = 0; dx < d.w; dx++) {
    if (!solidAt(x + dx, y + 1)) return false;
    for (let dy = 0; dy < d.h; dy++) {
      const tx = x + dx, ty = y - dy;
      if (tx < 0 || tx >= W || ty < 0) return false;
      if (getT(tx, ty) !== T.AIR || furnAt(tx, ty)) return false;
    }
  }
  return true;
}
function furnAnchor(type, mx, my) {
  const d = FURN[type];
  return { x: Math.floor(mx - d.w / 2 + 0.5), y: Math.floor(my) };
}
function supportsFurniture(tx, ty) {
  for (const f of furniture) { const d = FURN[f.type]; if (ty === f.y + 1 && tx >= f.x && tx < f.x + d.w) return true; }
  return false;
}

// ============================================================ input
const keys = {};
let mouse = { x: 0, y: 0, l: false, r: false, wx: 0, wy: 0 };
let uiOpen = null;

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
  else if (k === 'e') interact();
  else if (/^[1-9]$/.test(k)) { const i = +k - 1; if (i < hotbarItems.length) { selected = i; hotbarDirty = true; } }
  if ([' ', 'arrowup', 'arrowdown'].includes(k)) e.preventDefault();
});
window.addEventListener('keyup', (e) => { keys[e.key.toLowerCase()] = false; });
window.addEventListener('blur', () => { for (const k in keys) keys[k] = false; mouse.l = mouse.r = false; });

function updateMouseWorld() { mouse.wx = mouse.x / TS + camX; mouse.wy = mouse.y / TS + camY; }
cvs.addEventListener('pointermove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; updateMouseWorld(); });
cvs.addEventListener('pointerdown', (e) => {
  mouse.x = e.clientX; mouse.y = e.clientY; updateMouseWorld();
  initAudio();
  if (e.button === 2) mouse.r = true; else { mouse.l = true; useItemClick(); }
  cvs.setPointerCapture(e.pointerId);
});
cvs.addEventListener('pointerup', (e) => { if (e.button === 2) mouse.r = false; else mouse.l = false; mining = null; });
cvs.addEventListener('pointercancel', () => { mouse.l = mouse.r = false; mining = null; });
cvs.addEventListener('contextmenu', (e) => e.preventDefault());
cvs.addEventListener('wheel', (e) => {
  if (!hotbarItems.length) return;
  selected = (selected + (e.deltaY > 0 ? 1 : -1) + hotbarItems.length) % hotbarItems.length; hotbarDirty = true;
}, { passive: true });

// touch buttons
const bindHold = (id, key) => {
  const b = $(id);
  const on = (e) => { e.preventDefault(); keys[key] = true; initAudio(); };
  const off = (e) => { e.preventDefault(); keys[key] = false; };
  b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointerleave', off); b.addEventListener('pointercancel', off);
};
bindHold('#tL', 'a'); bindHold('#tR', 'd'); bindHold('#tJ', ' ');
$('#tE').addEventListener('pointerdown', (e) => { e.preventDefault(); interact(); });

function inReach(tx, ty) {
  const px = player.x + player.w / 2, py = player.y + player.h / 2;
  return Math.hypot(tx + 0.5 - px, ty + 0.5 - py) <= REACH;
}

let placeCooldown = 0;
function useItemClick() {
  if (uiOpen) return;
  const id = hotbarItems[selected];
  const it = ITEMS[id];
  if (!it) return;
  if (it.kind === 'food') {
    if (needs[it.need] >= 99) { toast(`Your gremlin is already full of ${NEEDS.find((n) => n.id === it.need).name.toLowerCase()}.`); return; }
    needs[it.need] = clamp(needs[it.need] + it.amt, 0, 100);
    addItem(id, -1); sfx('chomp');
    spawnText(player.x + 0.4, player.y - 0.4, pick(['nom', 'yum!', 'ooh', 'mmm', 'snrk']), '#fff');
    for (let i = 0; i < 8; i++) spawnParticle(player.x + 0.4, player.y + 0.5, NEEDS.find((n) => n.id === it.need).color);
    hudDirty = true;
  }
}

function handleMouseHold(dt) {
  placeCooldown -= dt;
  if (uiOpen || (!mouse.l && !mouse.r)) { mining = null; return; }
  const tx = Math.floor(mouse.wx), ty = Math.floor(mouse.wy);
  const id = hotbarItems[selected];
  const it = ITEMS[id];
  const digging = mouse.r || (mouse.l && it.kind === 'tool');
  if (digging) {
    if (!inReach(tx, ty)) { mining = null; return; }
    const f = furnAt(tx, ty);
    if (f) {
      if (!mining || mining.f !== f) mining = { f, prog: 0 };
      mining.prog += dt / 0.7;
      player.swing += dt * 14;
      if (mining.prog >= 1) {
        furniture.splice(furniture.indexOf(f), 1);
        addItem('f_' + f.type, 1); sfx('pop');
        toast(`Picked up ${FURN[f.type].name}`);
        mining = null;
      }
      return;
    }
    const t = getT(tx, ty);
    if (t === T.AIR) { mining = null; return; }
    if (supportsFurniture(tx, ty)) { mining = null; return; }
    if (!mining || mining.tx !== tx || mining.ty !== ty) mining = { tx, ty, prog: 0 };
    const hard = TILES[t].hard;
    mining.prog += dt / hard;
    player.swing += dt * 14;
    if (Math.random() < dt * 10) spawnParticle(tx + 0.5, ty + 0.5, tileColor(t));
    if (mining.prog >= 1) {
      setT(tx, ty, T.AIR);
      const drop = TILES[t].drop;
      if (drop) addItem(drop, 1);
      for (let i = 0; i < 10; i++) spawnParticle(tx + 0.5, ty + 0.5, tileColor(t));
      sfx('pop');
      if (t === T.GLITTER) { spawnText(tx + 0.5, ty, '✨', '#fff'); if (Math.random() < 0.08) grantOddity('found deep in a glitter vein'); }
      if (t === T.SOCK && Math.random() < 0.04) grantOddity('tucked inside a fossil sock');
      if (Math.random() < 0.004) grantOddity('the ground just... gave it to you');
      mining = null;
    }
    return;
  }
  mining = null;
  if (!mouse.l || placeCooldown > 0) return;
  if (it.kind === 'block') {
    if (!inReach(tx, ty) || getT(tx, ty) !== T.AIR || furnAt(tx, ty)) return;
    const tile = it.tile;
    if (TILES[tile].solid) {
      if (rectOverlap(tx, ty, 1, 1, player)) return;
      for (const c of critters) if (rectOverlap(tx, ty, 1, 1, c)) return;
    }
    // need something adjacent
    if (![[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => getT(tx + dx, ty + dy) !== T.AIR) && !furnAt(tx, ty + 1)) return;
    setT(tx, ty, tile); addItem(id, -1); sfx('place'); placeCooldown = 0.12;
  } else if (it.kind === 'furn') {
    const a = furnAnchor(it.furn, mouse.wx, mouse.wy);
    if (!inReach(a.x, a.y) || !canPlaceFurn(it.furn, a.x, a.y)) return;
    furniture.push({ type: it.furn, x: a.x, y: a.y, t: Math.random() * 10 });
    addItem(id, -1); sfx('place'); placeCooldown = 0.3;
    toast(`Placed ${FURN[it.furn].name}! ${FURN[it.furn].need || FURN[it.furn].action !== 'decor' ? 'Stand near it and press E.' : ''}`);
    for (let i = 0; i < 16; i++) spawnParticle(a.x + FURN[it.furn].w / 2, a.y, pick(['#ff9de2', '#ffe066', '#7bffb2']));
  }
}
const rectOverlap = (tx, ty, w, h, e) => tx < e.x + e.w && tx + w > e.x && ty < e.y + e.h && ty + h > e.y;

// ============================================================ interact
function nearestInteractable() {
  const px = player.x + player.w / 2, py = player.y + player.h / 2;
  let best = null, bd = 2.6;
  for (const c of critters) {
    const d = Math.hypot(c.x + c.w / 2 - px, c.y + c.h / 2 - py);
    if (d < bd) { bd = d; best = { kind: 'critter', c }; }
  }
  for (const f of furniture) {
    const fd = FURN[f.type];
    if (fd.action === 'decor') continue;
    const cx = clamp(px, f.x, f.x + fd.w), cy = clamp(py, f.y - fd.h + 1, f.y + 1);
    const d = Math.hypot(cx - px, cy - py);
    if (d < bd) { bd = d; best = { kind: 'furn', f }; }
  }
  return best;
}
function interact() {
  if (uiOpen) return;
  if (player.using) { player.using = null; return; }
  const n = nearestInteractable();
  if (!n) return;
  if (n.kind === 'critter') talkTo(n.c);
  else {
    const d = FURN[n.f.type];
    if (d.action === 'tasks') openPanel('tasks');
    else if (d.action === 'focus') openPanel('focus');
    else if (d.need) {
      if (needs[d.need] >= 99) { player.say = `My ${NEEDS.find((x) => x.id === d.need).name.toLowerCase()} is full!`; player.sayT = 2; return; }
      player.using = n.f; player.vx = 0; sfx('chime');
    }
  }
}
function talkTo(c) {
  const ct = CRITTER_TYPES[c.type];
  let req = requests.find((r) => r.critter === c.type);
  if (req) {
    if ((inv[req.item] || 0) >= req.n) {
      addItem(req.item, -req.n);
      requests.splice(requests.indexOf(req), 1);
      c.say = pick(['THANK you. I will tell my grandchildren.', 'Ooh, perfect. Here, take this weird thing.', 'You absolute legend.', 'Exactly what I didn\'t know I needed.']);
      c.sayT = 4;
      reward(req.reward, 30, `🐌 Helped ${ct.name}!`);
      grantOddity(`a gift from ${ct.name}`);
      needs.giggle = clamp(needs.giggle + 20, 0, 100);
      confetti(20); sfx('level');
      renderTasks();
    } else {
      c.say = `Still need ${req.n} × ${ITEMS[req.item].name}. You have ${inv[req.item] || 0}. No pressure. (Pressure.)`;
      c.sayT = 4;
    }
    return;
  }
  const [item, n] = ct.want;
  if (Math.random() < 0.65 || requests.length >= 3) {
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

// ============================================================ particles
function tileColor(t) { return { [T.GRASS]: '#3ee6b0', [T.DIRT]: '#e98fb5', [T.STONE]: '#7fd1c7', [T.STEM]: '#fff1d6', [T.CAP]: '#ff4d6d', [T.CAPB]: '#4d7cff', [T.SOCK]: '#ff5fb7', [T.GLITTER]: '#ffe066', [T.PLANK]: '#ffb86b', [T.CHEESE]: '#ffe680', [T.BRICK]: '#ff9de2', [T.LAMP]: '#fff6a8', [T.GOO]: '#8466b8' }[t] || '#fff'; }
function spawnParticle(x, y, color, opts = {}) {
  particles.push({ x, y, vx: (Math.random() - 0.5) * 6, vy: -Math.random() * 6 - 1, life: 0.8 + Math.random() * 0.5, max: 1.3, color, size: 3 + Math.random() * 3, grav: opts.grav ?? 18, text: opts.text });
}
function spawnText(x, y, text, color) { particles.push({ x, y, vx: 0, vy: -1.6, life: 1.4, max: 1.4, color, text, grav: 0 }); }
function confetti(n) {
  const cols = ['#ff5fb7', '#ffe066', '#7bffb2', '#34d0ff', '#9b5bff', '#ff8a3d'];
  for (let i = 0; i < n; i++) particles.push({ x: player.x + 0.4, y: player.y, vx: (Math.random() - 0.5) * 14, vy: -Math.random() * 14 - 4, life: 1.6 + Math.random(), max: 2.6, color: pick(cols), size: 4 + Math.random() * 3, grav: 14, spin: Math.random() * 6 });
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
    case 'pop': tone(420, 160, 0.09, 'square', 0.04); break;
    case 'place': tone(200, 320, 0.07, 'triangle', 0.06); break;
    case 'jump': tone(260, 520, 0.12, 'sine', 0.04); break;
    case 'chomp': tone(300, 120, 0.08, 'sawtooth', 0.04); tone(280, 110, 0.08, 'sawtooth', 0.04, 0.1); break;
    case 'chime': tone(660, 660, 0.15, 'sine', 0.06); tone(990, 990, 0.2, 'sine', 0.05, 0.1); break;
    case 'coin': tone(880, 880, 0.08, 'square', 0.04); tone(1320, 1320, 0.15, 'square', 0.04, 0.07); break;
    case 'level': [523, 659, 784, 1046].forEach((f, i) => tone(f, f, 0.18, 'triangle', 0.06, i * 0.09)); break;
    case 'boing': tone(150, 600, 0.25, 'sine', 0.06); break;
  }
}
$('#mute').addEventListener('click', () => { muted = !muted; $('#mute').textContent = muted ? '🔇' : '🔊'; });

// ============================================================ UI: toasts, panels
function toast(msg, cls = '') {
  const d = document.createElement('div');
  d.className = 'toast ' + cls; d.textContent = msg;
  $('#toasts').appendChild(d);
  setTimeout(() => d.remove(), 3800);
  while ($('#toasts').children.length > 5) $('#toasts').firstChild.remove();
}
function openPanel(name) {
  closePanels();
  uiOpen = name;
  $('#panel-' + name).classList.add('open');
  if (name === 'tasks') renderTasks();
  if (name === 'shop') renderShop();
  if (name === 'odd') renderOdd();
  if (name === 'focus') renderFocus();
  for (const k in keys) keys[k] = false;
}
function closePanels() { document.querySelectorAll('.panel').forEach((p) => p.classList.remove('open')); uiOpen = null; }
function togglePanel(name) { if (uiOpen === name) closePanels(); else openPanel(name); }
document.querySelectorAll('.panel .close').forEach((b) => b.addEventListener('click', closePanels));
document.querySelectorAll('#menubar button[data-panel]').forEach((b) => b.addEventListener('click', () => { initAudio(); togglePanel(b.dataset.panel); }));

// ---- tasks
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
  reward(d.c, d.xp, `✅ "${t.text}"`);
  stats.tasksDone++; bumpToday();
  needs.giggle = clamp(needs.giggle + 8, 0, 100);
  confetti(t.diff === 'huge' ? 60 : 25); sfx('coin');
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
  reward(15 + bonus, 15 + bonus, `🔁 "${h.text}" (streak ${h.streak}🔥)`);
  bumpToday();
  confetti(20); sfx('coin');
  renderTasks(); save();
}
function bumpToday() { if (stats.today !== todayStr()) { stats.today = todayStr(); stats.doneToday = 0; } stats.doneToday++; }
function renderTasks() {
  const tl = $('#tasklist');
  tl.innerHTML = tasks.length ? tasks.map((t) => `<li><button class="chk" data-done="${t.id}" title="Complete">✓</button><span class="txt">${esc(t.text)}</span><span class="tag">${DIFF[t.diff].label} · ${DIFF[t.diff].c}🪙</span><button class="del" data-deltask="${t.id}" title="Delete">🗑️</button></li>`).join('')
    : '<li class="empty">No quests. Suspiciously peaceful. Add a real-life task above!</li>';
  const today = todayStr();
  const hl = $('#habitlist');
  hl.innerHTML = habits.length ? habits.map((h) => {
    const done = h.last === today;
    const alive = done || h.last === yesterdayStr();
    return `<li class="${done ? 'done' : ''}"><button class="chk" data-habit="${h.id}" ${done ? 'disabled' : ''}>${done ? '★' : '✓'}</button><span class="txt">${esc(h.text)}</span><span class="tag">${alive && h.streak ? h.streak + '🔥' : 'no streak'}</span><button class="del" data-delhabit="${h.id}" title="Delete">🗑️</button></li>`;
  }).join('') : '<li class="empty">No rituals yet. Gremlins thrive on routine (and chaos).</li>';
  const rl = $('#reqlist');
  rl.innerHTML = requests.length ? requests.map((r) => `<li><span class="txt"><b>${esc(CRITTER_TYPES[r.critter].name)}</b> wants ${r.n} × ${esc(ITEMS[r.item].name)} ${itemIcon(r.item)}</span><span class="tag">${inv[r.item] || 0}/${r.n} · ${r.reward}🪙 + oddity</span></li>`).join('')
    : '<li class="empty">Talk to critters (E) — some have weird favors to ask.</li>';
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

// ---- focus
document.querySelectorAll('#focusbtns button').forEach((b) => b.addEventListener('click', () => {
  if (focus) return;
  const m = +b.dataset.min;
  focus = { start: Date.now(), end: Date.now() + m * 60000, minutes: m };
  toast(`⏳ Kettle on! ${m} minutes of focus. Go do the thing.`, 'gold'); sfx('chime');
  renderFocus(); save();
}));
$('#focuscancel').addEventListener('click', () => {
  if (!focus) return;
  focus = null; toast('The kettle sighs and cools. That\'s okay. Try a shorter one?');
  renderFocus(); save();
});
function finishFocus() {
  const m = focus.minutes;
  focus = null;
  stats.focusDone++; stats.focusMinutes += m; bumpToday();
  reward(Math.round(m * 1.8), Math.round(m * 2), `⏳ Focus session (${m} min) complete!`);
  grantOddity('the kettle whistled it out');
  confetti(50); sfx('level');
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

// ---- shop
function renderShop() {
  const sl = $('#shoplist');
  sl.innerHTML = RECIPES.map((r, i) => {
    const locked = level < r.lvl;
    const costTxt = [...(r.coins ? [`${r.coins}🪙`] : []), ...Object.entries(r.cost).map(([k, v]) => `${v}× ${ITEMS[k].name} (${inv[k] || 0})`)].join(' + ') || 'free';
    const ok = !locked && coins >= r.coins && has(r.cost);
    return `<div class="shopitem ${locked ? 'locked' : ''}"><div class="ico">${itemIcon(r.out)}</div>
      <div class="info"><b>${esc(ITEMS[r.out].name)}${r.n > 1 ? ' ×' + r.n : ''}</b><small>${esc(r.desc)}</small><div class="cost">${locked ? '🔒 Level ' + r.lvl : costTxt}</div></div>
      <button class="buy" data-r="${i}" ${ok ? '' : 'disabled'}>${r.coins ? 'Buy' : 'Craft'}</button></div>`;
  }).join('');
}
$('#shoplist').addEventListener('click', (e) => {
  const b = e.target.closest('.buy'); if (!b) return;
  const r = RECIPES[+b.dataset.r];
  if (level < r.lvl || coins < r.coins || !has(r.cost)) return;
  coins -= r.coins;
  for (const k in r.cost) addItem(k, -r.cost[k]);
  addItem(r.out, r.n);
  sfx('coin'); toast(`Got ${ITEMS[r.out].name}${r.n > 1 ? ' ×' + r.n : ''}!`);
  hudDirty = true; renderShop(); save();
});

// ---- oddities
function renderOdd() {
  const ids = Object.keys(inv).filter((k) => inv[k] > 0);
  $('#invgrid').innerHTML = ids.length ? ids.map((k) => `<div class="inv"><span class="e">${itemIcon(k)}</span>${esc(ITEMS[k].name)}<br><b>×${inv[k]}</b></div>`).join('') : '<p class="sub">Empty pockets. Go dig!</p>';
  const found = ODDITIES.filter(([, n]) => oddities[n]).length;
  $('#oddcount').textContent = `(${found}/${ODDITIES.length})`;
  $('#oddgrid').innerHTML = ODDITIES.map(([e, n]) => oddities[n] ? `<div class="inv"><span class="e">${e}</span>${esc(n)}${oddities[n] > 1 ? ` ×${oddities[n]}` : ''}</div>` : '<div class="inv unknown"><span class="e">❓</span>???</div>').join('');
}

// ---- HUD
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
  const night = isNight();
  $('#clock').textContent = `${night ? '🌙' : '☀️'} Day ${dayCount}`;
  $('#focusmini').textContent = focus ? `🫖 Focus ${fmtTime(focus.end - Date.now())}` : '';
  hudDirty = false;
}
const isNight = () => gtime > 0.72 || gtime < 0.22;

// ============================================================ player
function updatePlayer(dt) {
  const p = player;
  if (p.using) {
    const d = FURN[p.using.type];
    p.x = p.using.x + d.w / 2 - p.w / 2;
    needs[d.need] = clamp(needs[d.need] + 22 * dt, 0, 100);
    if (Math.random() < dt * 6) {
      const sym = { snooze: 'z', snack: pick(['🍞', '🧈']), giggle: pick(['ha', 'hee', 'HA!']), bubbles: '○', weird: pick(['@', '?', '∞']) }[d.need];
      particles.push({ x: p.x + 0.4 + (Math.random() - 0.5), y: p.y, vx: (Math.random() - 0.5), vy: -1.5, life: 1.5, max: 1.5, color: NEEDS.find((n) => n.id === d.need).color, text: sym, grav: 0 });
    }
    hudDirty = true;
    if (needs[d.need] >= 100 || keys.a || keys.d || keys.arrowleft || keys.arrowright || keys[' '] || keys.w) {
      p.using = null;
      p.say = pick(['Ahh. Much better.', 'Refreshed and slightly unhinged.', 'I feel like a new gremlin.', 'Peak gremlin achieved.']); p.sayT = 2.5;
    }
    return;
  }
  let mv = 0;
  if (!uiOpen) {
    if (keys.a || keys.arrowleft) mv -= 1;
    if (keys.d || keys.arrowright) mv += 1;
  }
  const slow = needs.snooze < 15 ? 0.65 : 1;
  const target = mv * SPEED * slow;
  p.vx = lerp(p.vx, target, Math.min(1, dt * (p.onGround ? 18 : 8)));
  if (Math.abs(p.vx) < 0.05) p.vx = 0;
  if (mv) p.face = mv;
  const wantJump = !uiOpen && (keys[' '] || keys.w || keys.arrowup);
  if (wantJump && p.onGround && p.jumpLock <= 0) { p.vy = -JUMP; p.onGround = false; sfx('jump'); p.jumpLock = 0.15; }
  p.jumpLock -= dt;
  p.blocked = false;
  moveEntity(p, dt);
  p.anim += dt * (Math.abs(p.vx) > 0.5 ? Math.abs(p.vx) * 1.4 : 0);
  if (!mouse.l && !mouse.r) p.swing = 0;
  if (p.y > H) { p.y = surf[Math.floor(p.x)] - 3; p.vy = 0; }
  // thoughts
  p.thinkT -= dt;
  if (p.thinkT <= 0) {
    p.thinkT = 6 + Math.random() * 6;
    const low = NEEDS.filter((n) => needs[n.id] < 30).sort((a, b) => needs[a.id] - needs[b.id])[0];
    if (low) { p.thought = low.icon; p.thoughtT = 3; }
    else if (Math.random() < 0.3) { p.say = pick(['What if clouds are just sky sheep?', 'I should do a task. For coins. And glory.', 'Hmm. Hmmmm. Hm.', 'I am a delight.', 'Wonder what\'s under the floor of everything.', 'Is a hat a tiny roof?']); p.sayT = 3; }
  }
  if (p.sayT > 0) p.sayT -= dt;
  if (p.thoughtT > 0) p.thoughtT -= dt;
}

// ============================================================ update
let saveTimer = 0, hudTimer = 0;
function update(dt) {
  gtime += dt / DAY_LEN;
  if (gtime >= 1) { gtime -= 1; dayCount++; toast(`🌅 Day ${dayCount} in the Wobbleverse. The sun winks at you.`); }
  for (const n of NEEDS) {
    if (player.using && FURN[player.using.type].need === n.id) continue;
    needs[n.id] = clamp(needs[n.id] - n.decay * dt * (n.id === 'snooze' && isNight() ? 1.4 : 1), 0, 100);
  }
  updatePlayer(dt);
  handleMouseHold(dt);
  for (const c of critters) updateCritter(c, dt);
  for (const f of furniture) f.t += dt;
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.vy += (p.grav || 0) * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt;
    if (p.life <= 0) particles.splice(i, 1);
  }
  if (particles.length > 600) particles.splice(0, particles.length - 600);
  for (const c of clouds) { c.x += c.v * dt; if (c.x > W + 20) c.x = -20; }
  if (focus && Date.now() >= focus.end) finishFocus();
  if (uiOpen === 'focus' && focus) $('#focustime').textContent = fmtTime(focus.end - Date.now());
  // camera
  const tcx = player.x + player.w / 2 - VW / TS / 2, tcy = player.y + player.h / 2 - VH / TS / 2;
  camX = lerp(camX, tcx, Math.min(1, dt * 6)); camY = lerp(camY, tcy, Math.min(1, dt * 6));
  camX = clamp(camX, 0, W - VW / TS); camY = clamp(camY, -10, H - VH / TS);
  updateMouseWorld();
  // interact hint
  const n = !uiOpen && !player.using && nearestInteractable();
  const hint = $('#interact');
  if (n) {
    hint.style.display = 'block';
    hint.textContent = n.kind === 'critter' ? `E — talk to ${n.c.name}` : `E — use ${FURN[n.f.type].name}`;
  } else if (player.using) { hint.style.display = 'block'; hint.textContent = 'Move or E to stop'; }
  else hint.style.display = 'none';

  hudTimer -= dt; if (hudTimer <= 0 || hudDirty) { renderHUD(); hudTimer = 0.25; }
  if (hotbarDirty) rebuildHotbar();
  saveTimer -= dt; if (saveTimer <= 0) { save(); saveTimer = 10; }
}

// ============================================================ render
const SKY = [
  [0.00, '#140a35', '#3d1660'], [0.20, '#2a1660', '#ff7eb6'], [0.27, '#ffb3d9', '#ffe5a8'],
  [0.40, '#7ef9ff', '#ffd6f6'], [0.62, '#8fd8ff', '#ffe9c2'], [0.72, '#ff7a9c', '#ffc46b'],
  [0.80, '#3a1a6e', '#ff6fa8'], [1.00, '#140a35', '#3d1660'],
];
function hexToRgb(h) { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
function mixHex(a, b, t) { const A = hexToRgb(a), B = hexToRgb(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], t))).join(',')})`; }
function skyColors() {
  for (let i = 0; i < SKY.length - 1; i++) {
    const [t0, a0, b0] = SKY[i], [t1, a1, b1] = SKY[i + 1];
    if (gtime >= t0 && gtime <= t1) { const t = (gtime - t0) / (t1 - t0); return [mixHex(a0, a1, t), mixHex(b0, b1, t)]; }
  }
  return [SKY[0][1], SKY[0][2]];
}
function nightAmount() {
  // 0 at day, ~0.6 at deep night
  const t = gtime;
  if (t > 0.3 && t < 0.68) return 0;
  if (t >= 0.68 && t < 0.82) return (t - 0.68) / 0.14 * 0.6;
  if (t >= 0.82 || t < 0.18) return 0.6;
  return (1 - (t - 0.18) / 0.12) * 0.6;
}

const stars = Array.from({ length: 120 }, () => ({ x: Math.random(), y: Math.random() * 0.6, s: Math.random() * 2 + 0.5, p: Math.random() * 6 }));
let clock = 0;
function drawSky() {
  const [top, bot] = skyColors();
  const g = ctx.createLinearGradient(0, 0, 0, VH);
  g.addColorStop(0, top); g.addColorStop(1, bot);
  ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH);
  const na = nightAmount() / 0.6;
  if (na > 0.05) {
    for (const s of stars) {
      ctx.globalAlpha = na * (0.5 + 0.5 * Math.sin(clock * 2 + s.p));
      ctx.fillStyle = '#fff';
      ctx.fillRect(s.x * VW, s.y * VH, s.s, s.s);
    }
    ctx.globalAlpha = 1;
  }
  // sun / moon arc
  const day = gtime > 0.22 && gtime < 0.78;
  const t = day ? (gtime - 0.22) / 0.56 : ((gtime + 0.22) % 1) / 0.44;
  const bx = VW * (0.1 + t * 0.8), by = VH * 0.55 - Math.sin(t * Math.PI) * VH * 0.42;
  if (day) {
    ctx.save(); ctx.translate(bx, by); ctx.rotate(clock * 0.2);
    ctx.fillStyle = '#ffe066';
    for (let i = 0; i < 12; i++) { ctx.rotate(Math.PI / 6); ctx.beginPath(); ctx.moveTo(30, -6); ctx.lineTo(48 + Math.sin(clock * 3 + i) * 5, 0); ctx.lineTo(30, 6); ctx.fill(); }
    ctx.restore();
    ctx.fillStyle = '#ffd43b'; ctx.strokeStyle = '#2b1347'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(bx, by, 30, 0, 7); ctx.fill(); ctx.stroke();
    // face (winks sometimes)
    ctx.fillStyle = '#2b1347';
    const wink = Math.sin(clock * 0.7) > 0.97;
    ctx.beginPath(); ctx.arc(bx - 10, by - 5, 3.5, 0, 7); ctx.fill();
    if (wink) ctx.fillRect(bx + 6, by - 6, 9, 3); else { ctx.beginPath(); ctx.arc(bx + 10, by - 5, 3.5, 0, 7); ctx.fill(); }
    ctx.beginPath(); ctx.arc(bx, by + 4, 11, 0.15 * Math.PI, 0.85 * Math.PI); ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = '#ff9de2aa'; ctx.beginPath(); ctx.arc(bx - 17, by + 5, 5, 0, 7); ctx.arc(bx + 17, by + 5, 5, 0, 7); ctx.fill();
  } else {
    ctx.fillStyle = '#f4ecff'; ctx.strokeStyle = '#2b1347'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(bx, by, 26, 0, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#d9c9f5'; ctx.beginPath(); ctx.arc(bx - 8, by + 8, 5, 0, 7); ctx.arc(bx + 10, by - 10, 3, 0, 7); ctx.fill();
    // sleepy eyes + monocle
    ctx.strokeStyle = '#2b1347'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(bx - 9, by - 3, 4, 0, Math.PI); ctx.stroke();
    ctx.beginPath(); ctx.arc(bx + 9, by - 3, 7, 0, 7); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(bx + 15, by + 1); ctx.lineTo(bx + 18, by + 20); ctx.stroke();
    ctx.beginPath(); ctx.arc(bx + 9, by - 3, 2, 0, 7); ctx.fillStyle = '#2b1347'; ctx.fill();
    ctx.beginPath(); ctx.arc(bx, by + 10, 4, 0, 7); ctx.stroke();
  }
}

function drawHills() {
  const layers = [
    { par: 0.15, base: 0.62, amp: 60, freq: 0.004, col: '#c79bff', dot: '#d9b8ff' },
    { par: 0.3, base: 0.72, amp: 50, freq: 0.007, col: '#ff9de2', dot: '#ffc4ee' },
    { par: 0.5, base: 0.82, amp: 40, freq: 0.011, col: '#7be3c4', dot: '#a6f0da' },
  ];
  const na = nightAmount();
  // vertical offset follows camera a bit
  const surfaceScreen = (52 - camY) * TS;
  for (const L of layers) {
    const off = camX * TS * L.par;
    const baseY = lerp(VH * L.base, surfaceScreen - (1 - L.base) * 200, 0.6);
    ctx.fillStyle = L.col;
    ctx.beginPath(); ctx.moveTo(0, VH);
    for (let x = 0; x <= VW + 10; x += 10) {
      const wx = x + off;
      const y = baseY - Math.sin(wx * L.freq) * L.amp - Math.sin(wx * L.freq * 2.7 + 1) * L.amp * 0.35;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(VW, VH); ctx.fill();
    // polka dots
    ctx.fillStyle = L.dot;
    for (let i = 0; i < 18; i++) {
      const wx = Math.floor(off / 140) * 140 + i * 140 + ((i * 53) % 70);
      const sx = wx - off;
      const y = baseY - Math.sin(wx * L.freq) * L.amp + 30 + (i % 3) * 22;
      ctx.beginPath(); ctx.arc(sx, y, 8 + (i % 4) * 3, 0, 7); ctx.fill();
    }
  }
  if (na > 0) { ctx.fillStyle = `rgba(20,8,50,${na * 0.6})`; ctx.fillRect(0, 0, VW, VH); }
}

function drawClouds() {
  for (const c of clouds) {
    const sx = (c.x - camX * 0.6) * TS, sy = (c.y - camY * 0.6) * TS;
    if (sx < -200 || sx > VW + 200) continue;
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.beginPath();
    for (const [dx, dy, r] of c.puffs) ctx.arc(sx + dx, sy + dy, r, 0, 7);
    ctx.fill();
    if (c.face) {
      ctx.fillStyle = '#2b1347';
      ctx.beginPath(); ctx.arc(sx - 8, sy, 2.5, 0, 7); ctx.arc(sx + 8, sy, 2.5, 0, 7); ctx.fill();
      ctx.strokeStyle = '#2b1347'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(sx, sy + 4, 4, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
    }
  }
}

function drawTiles() {
  const x0 = Math.max(0, Math.floor(camX) - 1), x1 = Math.min(W - 1, Math.ceil(camX + VW / TS) + 1);
  const y0 = Math.max(0, Math.floor(camY) - 1), y1 = Math.min(H - 1, Math.ceil(camY + VH / TS) + 1);
  // background walls for underground (dark cave bg)
  for (let x = x0; x <= x1; x++) {
    const sy = Math.max(y0, surf[x] + 2);
    if (sy > y1) continue;
    const px = Math.round((x - camX) * TS);
    ctx.fillStyle = '#5a2f6e';
    ctx.fillRect(px, Math.round((sy - camY) * TS), TS + 1, (y1 - sy + 1) * TS);
  }
  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      const t = world[idx(x, y)];
      const px = Math.round((x - camX) * TS), py = Math.round((y - camY) * TS);
      if (t === T.AIR) {
        // decorations on grass
        if (y + 1 < H && world[idx(x, y + 1)] === T.GRASS) drawPlant(x, px, py);
        continue;
      }
      ctx.drawImage(tileArt[t], px, py);
      if (t === T.GLITTER && (Math.sin(clock * 4 + x * 3 + y) > 0.9)) { ctx.fillStyle = '#fff'; ctx.fillRect(px + 10, py + 6, 3, 3); }
    }
  }
  // edges: soft outline where solid meets air for a cartoon look
  ctx.fillStyle = 'rgba(43,19,71,0.35)';
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const t = world[idx(x, y)];
    if (t === T.AIR || !TILES[t].solid) continue;
    const px = Math.round((x - camX) * TS), py = Math.round((y - camY) * TS);
    if (!solidAt(x, y - 1)) ctx.fillRect(px, py, TS, 2);
    if (!solidAt(x, y + 1)) ctx.fillRect(px, py + TS - 2, TS, 2);
    if (!solidAt(x - 1, y)) ctx.fillRect(px, py, 2, TS);
    if (!solidAt(x + 1, y)) ctx.fillRect(px + TS - 2, py, 2, TS);
  }
}
function drawPlant(x, px, py) {
  const h = hash2(x, 1, seed);
  if (h > 0.45) return;
  const sway = Math.sin(clock * 2 + x) * 2;
  const kind = Math.floor(h * 100) % 5;
  ctx.strokeStyle = '#1fae7d'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(px + 12, py + TS); ctx.quadraticCurveTo(px + 12 + sway, py + 14, px + 12 + sway, py + 8); ctx.stroke();
  const fx = px + 12 + sway, fy = py + 8;
  if (kind === 0) { // eyeball flower
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(fx, fy, 5, 0, 7); ctx.fill();
    ctx.fillStyle = '#2b1347'; const lx = clamp(player.x - x, -1, 1) * 1.8; ctx.beginPath(); ctx.arc(fx + lx, fy, 2.2, 0, 7); ctx.fill();
  } else if (kind === 1) { // spiral
    ctx.strokeStyle = '#9b5bff'; ctx.beginPath(); for (let a = 0; a < 12; a += 0.4) ctx.lineTo(fx + Math.cos(a + clock) * a * 0.45, fy + Math.sin(a + clock) * a * 0.45); ctx.stroke();
  } else if (kind === 2) { // daisy
    ctx.fillStyle = '#ffe066'; for (let a = 0; a < 6; a++) { ctx.beginPath(); ctx.arc(fx + Math.cos(a) * 4, fy + Math.sin(a) * 4, 2.5, 0, 7); ctx.fill(); }
    ctx.fillStyle = '#ff5fb7'; ctx.beginPath(); ctx.arc(fx, fy, 2.5, 0, 7); ctx.fill();
  } else if (kind === 3) { // tiny mushroom
    ctx.fillStyle = '#ff4d6d'; ctx.beginPath(); ctx.arc(fx, fy + 2, 5, Math.PI, 0); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillRect(fx - 1, fy - 1, 2, 2);
  } else { // lollipop plant
    ctx.fillStyle = '#34d0ff'; ctx.beginPath(); ctx.arc(fx, fy, 4.5, 0, 7); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(fx, fy, 2.5, 0, 5); ctx.stroke();
  }
}

// ---- furniture drawing
function rr(x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
function drawFurniture(f, ghost = false, okc = true) {
  const d = FURN[f.type];
  const px = (f.x - camX) * TS, py = (f.y - d.h + 1 - camY) * TS, pw = d.w * TS, ph = d.h * TS;
  const t = f.t || clock;
  ctx.save();
  if (ghost) ctx.globalAlpha = 0.55;
  ctx.lineWidth = 3; ctx.strokeStyle = '#2b1347';
  switch (f.type) {
    case 'bed': {
      ctx.fillStyle = '#ff9de2'; rr(px + 2, py + ph * 0.45, pw - 4, ph * 0.4, 6); ctx.fill(); ctx.stroke();
      ctx.fillRect(px + 4, py + ph * 0.8, 5, ph * 0.2); ctx.fillRect(px + pw - 9, py + ph * 0.8, 5, ph * 0.2);
      ctx.fillStyle = '#c06bff'; rr(px + 2, py + 6, 12, ph * 0.6, 5); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#ffd43b'; ctx.lineWidth = 3;
      for (let i = 0; i < 4; i++) { ctx.beginPath(); for (let x = 16; x < pw - 6; x += 3) ctx.lineTo(px + x, py + ph * 0.42 + i * 3 + Math.sin(x * 0.3 + i + t * 2) * 2); ctx.stroke(); }
      ctx.fillStyle = '#fff'; rr(px + 16, py + ph * 0.3, 14, 9, 4); ctx.fill();
      break;
    }
    case 'fridge': {
      ctx.fillStyle = '#8fe3ff'; rr(px + 3, py + 6, pw - 6, ph - 6, 8); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(px + 3, py + ph * 0.45); ctx.lineTo(px + pw - 3, py + ph * 0.45); ctx.stroke();
      ctx.fillStyle = '#2b1347'; ctx.fillRect(px + pw - 12, py + ph * 0.2, 3, 12); ctx.fillRect(px + pw - 12, py + ph * 0.55, 3, 14);
      // toast slots and popping toast
      const pop = Math.max(0, Math.sin(t * 1.5)) * 10;
      ctx.fillStyle = '#e89a4a'; rr(px + 10, py + 2 - pop, 10, 12, 3); ctx.fill(); ctx.stroke();
      rr(px + 24, py + 4 - pop * 0.6, 10, 10, 3); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#2b1347'; ctx.beginPath(); ctx.arc(px + 16, py + ph * 0.7, 2.5, 0, 7); ctx.arc(px + 28, py + ph * 0.7, 2.5, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.strokeStyle = '#2b1347'; ctx.arc(px + 22, py + ph * 0.76, 5, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
      break;
    }
    case 'tv': {
      ctx.fillStyle = '#ffb86b'; rr(px + 2, py + 6, pw - 4, ph - 14, 8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = `hsl(${(t * 80) % 360},90%,70%)`; rr(px + 7, py + 11, pw - 22, ph - 24, 5); ctx.fill(); ctx.stroke();
      // laughing face on screen
      const sx = px + 7 + (pw - 22) / 2, sy = py + 11 + (ph - 24) / 2;
      ctx.fillStyle = '#2b1347'; ctx.fillRect(sx - 6, sy - 4, 3, 3); ctx.fillRect(sx + 3, sy - 4, 3, 3);
      ctx.beginPath(); ctx.arc(sx, sy + 1 + Math.sin(t * 10), 4, 0, Math.PI); ctx.fill();
      ctx.fillStyle = '#2b1347'; ctx.beginPath(); ctx.arc(px + pw - 9, py + 16, 2.5, 0, 7); ctx.arc(px + pw - 9, py + 25, 2.5, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.moveTo(px + 12, py + 6); ctx.lineTo(px + 6, py - 4); ctx.moveTo(px + 20, py + 6); ctx.lineTo(px + 28, py - 6); ctx.stroke();
      ctx.fillRect(px + 8, py + ph - 8, 4, 8); ctx.fillRect(px + pw - 12, py + ph - 8, 4, 8);
      break;
    }
    case 'tub': {
      ctx.fillStyle = '#fff'; rr(px + 2, py + ph * 0.35, pw - 4, ph * 0.5, 14); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffd43b'; for (const fx of [px + 8, px + pw - 14]) { ctx.beginPath(); ctx.arc(fx + 3, py + ph - 4, 4, 0, 7); ctx.fill(); ctx.stroke(); }
      for (let i = 0; i < 7; i++) {
        const bx = px + 10 + i * (pw - 20) / 6, by = py + ph * 0.35 - 4 - Math.abs(Math.sin(t * 2 + i)) * 10;
        ctx.fillStyle = `hsla(${190 + i * 25},90%,85%,0.9)`; ctx.beginPath(); ctx.arc(bx, by, 5 + (i % 3), 0, 7); ctx.fill(); ctx.lineWidth = 1.5; ctx.stroke();
      }
      ctx.lineWidth = 3; ctx.fillStyle = '#ff5fb7'; ctx.fillRect(px + pw - 16, py + ph * 0.35 - 2, 10, 5);
      break;
    }
    case 'weirdo': {
      ctx.fillStyle = '#9b5bff'; rr(px + 3, py + 14, pw - 6, ph - 14, 8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#7bffb2'; ctx.beginPath(); ctx.arc(px + pw / 2, py + 12, 10, Math.PI, 0); ctx.fill(); ctx.stroke();
      const cx = px + pw / 2, cy = py + ph * 0.5;
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx, cy, 14, 0, 7); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#ff5fb7'; ctx.lineWidth = 2.5; ctx.beginPath();
      for (let a = 0; a < 18; a += 0.3) ctx.lineTo(cx + Math.cos(a - t * 4) * a * 0.7, cy + Math.sin(a - t * 4) * a * 0.7);
      ctx.stroke();
      ctx.fillStyle = Math.sin(t * 8) > 0 ? '#ffe066' : '#ff5fb7'; ctx.beginPath(); ctx.arc(px + 10, py + ph - 12, 3, 0, 7); ctx.arc(px + pw - 10, py + ph - 12, 3, 0, 7); ctx.fill();
      break;
    }
    case 'desk': {
      ctx.fillStyle = '#ffb86b'; ctx.fillRect(px + 2, py + ph * 0.45, pw - 4, 7); ctx.strokeRect(px + 2, py + ph * 0.45, pw - 4, 7);
      ctx.fillRect(px + 5, py + ph * 0.45 + 7, 5, ph * 0.55 - 7); ctx.fillRect(px + pw - 10, py + ph * 0.45 + 7, 5, ph * 0.55 - 7);
      ctx.font = '20px serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
      ctx.fillText('🫖', px + pw * 0.35, py + ph * 0.45 + 2);
      if (focus) { ctx.fillStyle = '#fff'; for (let i = 0; i < 3; i++) { ctx.globalAlpha = (ghost ? 0.55 : 1) * (0.4 + 0.3 * Math.sin(t * 3 + i)); ctx.beginPath(); ctx.arc(px + pw * 0.3 + Math.sin(t * 2 + i) * 4, py + 4 - i * 6 - ((t * 10) % 6), 4, 0, 7); ctx.fill(); } ctx.globalAlpha = ghost ? 0.55 : 1; }
      ctx.fillStyle = '#fff'; ctx.fillRect(px + pw * 0.6, py + ph * 0.45 - 6, 12, 6); ctx.strokeRect(px + pw * 0.6, py + ph * 0.45 - 6, 12, 6);
      break;
    }
    case 'board': {
      ctx.fillStyle = '#c97a2e'; ctx.fillRect(px + 6, py + 16, 5, ph - 16); ctx.fillRect(px + pw - 11, py + 16, 5, ph - 16);
      ctx.fillStyle = '#ffb86b'; rr(px + 1, py + 4, pw - 2, ph * 0.55, 6); ctx.fill(); ctx.stroke();
      const colors = ['#fff', '#ffe066', '#7bffb2', '#ff9de2'];
      for (let i = 0; i < 4; i++) { ctx.fillStyle = colors[i]; ctx.save(); ctx.translate(px + 12 + (i % 2) * 20, py + 15 + Math.floor(i / 2) * 15); ctx.rotate(Math.sin(t + i) * 0.15); ctx.fillRect(-7, -5, 14, 11); ctx.restore(); }
      if (tasks.length) { ctx.fillStyle = '#ff5fb7'; ctx.beginPath(); ctx.arc(px + pw - 4, py + 4, 8, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.font = 'bold 11px Fredoka, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(tasks.length, px + pw - 4, py + 4.5); }
      break;
    }
    case 'disco': {
      ctx.fillStyle = '#fff1d6'; ctx.fillRect(px + 8, py + ph * 0.45, 8, ph * 0.55); ctx.strokeRect(px + 8, py + ph * 0.45, 8, ph * 0.55);
      ctx.fillStyle = `hsl(${(t * 120) % 360},90%,65%)`; ctx.beginPath(); ctx.arc(px + 12, py + ph * 0.48, 13, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fff'; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(px + 12 + Math.cos(t * 3 + i * 2) * 7, py + ph * 0.38 + Math.sin(t * 3 + i * 2) * 3, 2, 0, 7); ctx.fill(); }
      break;
    }
  }
  if (ghost && !okc) { ctx.globalAlpha = 0.35; ctx.fillStyle = '#ff3b3b'; ctx.fillRect(px, py, pw, ph); }
  ctx.restore();
}

// ---- characters
function drawPlayer() {
  const p = player;
  const sx = (p.x + p.w / 2 - camX) * TS, sy = (p.y + p.h - camY) * TS;
  const bob = p.onGround ? Math.abs(Math.sin(p.anim)) * 2 : 0;
  const sq = p.onGround ? 1 : (p.vy < 0 ? 1.08 : 0.95);
  ctx.save(); ctx.translate(sx, sy); ctx.scale(p.face, 1);
  if (p.using) { const ty = FURN[p.using.type].need === 'snooze' ? -10 : 0; ctx.translate(0, ty); if (FURN[p.using.type].need === 'snooze') ctx.rotate(-Math.PI / 2 * 0.9); }
  ctx.lineWidth = 2.5; ctx.strokeStyle = '#2b1347';
  // legs
  const lg = Math.sin(p.anim) * 5;
  ctx.fillStyle = '#5b2a86';
  ctx.fillRect(-7 + lg * 0.5, -10, 5, 10); ctx.fillRect(2 - lg * 0.5, -10, 5, 10);
  ctx.fillStyle = '#ffe066'; ctx.fillRect(-9 + lg * 0.5, -3, 8, 4); ctx.fillRect(1 - lg * 0.5, -3, 8, 4);
  // body
  ctx.save(); ctx.translate(0, -bob); ctx.scale(1 / sq, sq);
  ctx.fillStyle = '#9b5bff';
  ctx.beginPath(); ctx.ellipse(0, -24, 13, 16, 0, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#c9a6ff'; ctx.beginPath(); ctx.ellipse(2, -20, 7, 8, 0, 0, 7); ctx.fill();
  // ears
  ctx.fillStyle = '#9b5bff';
  ctx.beginPath(); ctx.moveTo(-9, -34); ctx.lineTo(-22, -44 + Math.sin(clock * 3) * 2); ctx.lineTo(-5, -38); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(7, -36); ctx.lineTo(18, -48 + Math.cos(clock * 3) * 2); ctx.lineTo(11, -32); ctx.fill(); ctx.stroke();
  // eyes
  const blink = (Math.sin(clock * 1.3) > 0.985) || (p.using && FURN[p.using.type].need === 'snooze');
  ctx.fillStyle = '#fff';
  if (blink) { ctx.fillStyle = '#2b1347'; ctx.fillRect(1, -31, 6, 2); ctx.fillRect(-7, -31, 5, 2); }
  else {
    ctx.beginPath(); ctx.arc(4, -30, 5, 0, 7); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(-5, -30, 4, 0, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#2b1347'; ctx.beginPath(); ctx.arc(5.5, -30, 2.2, 0, 7); ctx.arc(-3.8, -30, 1.8, 0, 7); ctx.fill();
  }
  // mouth
  const mood = moodValue();
  ctx.beginPath();
  if (mood > 55) ctx.arc(1, -23, 4, 0.1 * Math.PI, 0.9 * Math.PI); else if (mood > 30) { ctx.moveTo(-3, -21); ctx.lineTo(5, -21); } else ctx.arc(1, -18, 4, 1.1 * Math.PI, 1.9 * Math.PI);
  ctx.stroke();
  if (mood > 55) { ctx.fillStyle = '#fff'; ctx.fillRect(2, -21, 3, 3); }
  // top hat
  ctx.fillStyle = '#2b1347';
  ctx.save(); ctx.translate(-1, -39); ctx.rotate(-0.15 + Math.sin(clock * 2) * 0.05);
  ctx.fillRect(-11, 0, 22, 4); ctx.fillRect(-7, -14, 14, 15);
  ctx.fillStyle = '#ff5fb7'; ctx.fillRect(-7, -4, 14, 3);
  ctx.fillStyle = '#7bffb2'; ctx.beginPath(); ctx.arc(5, -16, 3, 0, 7); ctx.fill(); // tiny flower
  ctx.restore();
  // arm + tool
  const it = ITEMS[hotbarItems[selected]];
  const swingA = (mouse.l || mouse.r) && mining ? Math.sin(p.swing) * 1.1 : 0;
  ctx.save(); ctx.translate(9, -22); ctx.rotate(-0.4 + swingA);
  ctx.fillStyle = '#9b5bff'; ctx.fillRect(0, -2, 10, 5); ctx.strokeRect(0, -2, 10, 5);
  if (it && it.kind === 'tool') {
    ctx.fillStyle = '#c97a2e'; ctx.fillRect(8, -12, 3, 18);
    ctx.fillStyle = '#7fd1c7'; ctx.beginPath(); ctx.moveTo(1, -12); ctx.quadraticCurveTo(10, -18, 19, -12); ctx.lineTo(18, -10); ctx.quadraticCurveTo(10, -14, 2, -10); ctx.fill(); ctx.stroke();
  }
  ctx.restore();
  ctx.restore();
  ctx.restore();
  // bubbles
  const hx = sx, hy = sy - 62;
  if (p.sayT > 0 && p.say) speech(hx, hy, p.say);
  else if (p.thoughtT > 0 && p.thought) { thought(hx + 14, hy + 4, p.thought); }
}
function speech(x, y, text) {
  ctx.font = '600 13px Fredoka, sans-serif';
  const words = text.split(' '); const lines = []; let cur = '';
  for (const w of words) { const t = cur ? cur + ' ' + w : w; if (ctx.measureText(t).width > 170 && cur) { lines.push(cur); cur = w; } else cur = t; }
  lines.push(cur);
  const wdt = Math.max(...lines.map((l) => ctx.measureText(l).width)) + 18, hgt = lines.length * 16 + 10;
  const bx = clamp(x - wdt / 2, 6, VW - wdt - 70), by = y - hgt;
  ctx.fillStyle = '#fff'; ctx.strokeStyle = '#2b1347'; ctx.lineWidth = 2.5;
  rr(bx, by, wdt, hgt, 10); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - 6, by + hgt - 1); ctx.lineTo(x, by + hgt + 9); ctx.lineTo(x + 6, by + hgt - 1); ctx.fill(); ctx.stroke();
  ctx.fillRect(x - 5, by + hgt - 3, 10, 3);
  ctx.fillStyle = '#2b1347'; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
  lines.forEach((l, i) => ctx.fillText(l, bx + 9, by + 6 + i * 16));
}
function thought(x, y, icon) {
  ctx.fillStyle = '#fff'; ctx.strokeStyle = '#2b1347'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(x - 10, y + 18, 3, 0, 7); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(x - 4, y + 10, 5, 0, 7); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(x + 10, y - 8, 16, 0, 7); ctx.fill(); ctx.stroke();
  ctx.font = '18px serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(icon, x + 10, y - 7);
}

function drawCritter(c) {
  const sx = (c.x + c.w / 2 - camX) * TS, sy = (c.y + c.h - camY) * TS;
  if (sx < -60 || sx > VW + 60 || sy < -60 || sy > VH + 80) return;
  ctx.save(); ctx.translate(sx, sy); ctx.scale(c.face || 1, 1);
  ctx.lineWidth = 2.5; ctx.strokeStyle = '#2b1347';
  const a = c.anim;
  const eye = (x, y, r = 3) => { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#2b1347'; ctx.beginPath(); ctx.arc(x + 1, y, r * 0.45, 0, 7); ctx.fill(); };
  switch (c.kind) {
    case 'teapot': {
      const b = Math.abs(Math.sin(a)) * 2;
      ctx.fillStyle = '#2b1347'; ctx.fillRect(-6, -4, 3, 4 + Math.sin(a) * 2); ctx.fillRect(3, -4, 3, 4 - Math.sin(a) * 2);
      ctx.fillStyle = '#34d0ff'; ctx.beginPath(); ctx.ellipse(0, -14 - b, 13, 11, 0, 0, 7); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(11, -16 - b); ctx.lineTo(20, -24 - b); ctx.lineTo(21, -21 - b); ctx.lineTo(12, -11 - b); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(-13, -15 - b, 5, Math.PI * 0.5, Math.PI * 1.5); ctx.stroke();
      ctx.fillStyle = '#ff9de2'; ctx.fillRect(-6, -28 - b, 12, 4); ctx.strokeRect(-6, -28 - b, 12, 4);
      ctx.beginPath(); ctx.arc(0, -30 - b, 2.5, 0, 7); ctx.fill(); ctx.stroke();
      eye(3, -16 - b); eye(-4, -16 - b, 2.5);
      ctx.fillStyle = '#fff'; ctx.globalAlpha = 0.6; ctx.beginPath(); ctx.arc(22 + Math.sin(clock * 3) * 2, -30 - b - ((clock * 8) % 10), 3, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
      break;
    }
    case 'jelly': {
      const s = 1 + Math.sin(clock * 6) * 0.08 + (c.onGround ? 0 : 0.1);
      ctx.save(); ctx.scale(1 / s, s);
      ctx.fillStyle = 'rgba(123,255,178,0.85)'; rr(-12, -24, 24, 24, 6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.fillRect(-8, -20, 4, 8);
      eye(4, -14); eye(-4, -14);
      ctx.beginPath(); ctx.arc(0, -8, 3, 0, Math.PI); ctx.stroke();
      ctx.fillStyle = '#ffe066'; ctx.beginPath(); ctx.moveTo(-8, -24); ctx.lineTo(-6, -32); ctx.lineTo(-2, -26); ctx.lineTo(2, -33); ctx.lineTo(4, -26); ctx.lineTo(8, -32); ctx.lineTo(8, -24); ctx.fill(); ctx.stroke();
      ctx.restore();
      break;
    }
    case 'moth': {
      const f = Math.sin(clock * 18) * 0.7;
      ctx.fillStyle = '#d7b8ff';
      ctx.save(); ctx.translate(-2, -14); ctx.rotate(-0.6 - f); ctx.beginPath(); ctx.ellipse(-10, 0, 12, 8, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#ff9de2'; ctx.beginPath(); ctx.arc(-10, 0, 3, 0, 7); ctx.fill(); ctx.restore();
      ctx.fillStyle = '#d7b8ff';
      ctx.save(); ctx.translate(2, -14); ctx.rotate(0.6 + f); ctx.beginPath(); ctx.ellipse(10, 0, 12, 8, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#ff9de2'; ctx.beginPath(); ctx.arc(10, 0, 3, 0, 7); ctx.fill(); ctx.restore();
      ctx.fillStyle = '#9b5bff'; ctx.beginPath(); ctx.ellipse(0, -12, 6, 10, 0, 0, 7); ctx.fill(); ctx.stroke();
      eye(3, -16, 2.5); eye(-3, -16, 2.5);
      ctx.fillStyle = '#2b1347'; ctx.beginPath(); ctx.moveTo(0, -12); ctx.quadraticCurveTo(7, -14, 10, -9); ctx.quadraticCurveTo(5, -10, 0, -10); ctx.quadraticCurveTo(-5, -10, -10, -9); ctx.quadraticCurveTo(-7, -14, 0, -12); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-2, -21); ctx.quadraticCurveTo(-4, -28, -8, -28); ctx.moveTo(2, -21); ctx.quadraticCurveTo(4, -28, 8, -28); ctx.stroke();
      break;
    }
    case 'sock': {
      const hop = c.onGround ? 0 : -2;
      ctx.save(); ctx.translate(0, hop); ctx.rotate(Math.sin(a) * 0.1);
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(-6, -28); ctx.lineTo(6, -28); ctx.lineTo(6, -8); ctx.quadraticCurveTo(16, -8, 14, 0); ctx.lineTo(-6, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ff5fb7'; ctx.fillRect(-5, -24, 10, 3); ctx.fillStyle = '#34d0ff'; ctx.fillRect(-5, -18, 10, 3); ctx.fillStyle = '#ffe066'; ctx.fillRect(-5, -12, 10, 3);
      eye(2, -22, 3.5); eye(-3, -22, 2.5);
      ctx.fillStyle = '#2b1347'; ctx.beginPath(); ctx.moveTo(-3, -16); ctx.lineTo(4, -16); ctx.lineTo(0, -13); ctx.fill();
      ctx.restore();
      break;
    }
    case 'snail': {
      ctx.save(); ctx.scale(1, -1); ctx.translate(0, 26); // upside-down
      ctx.fillStyle = '#ffd43b'; ctx.beginPath(); ctx.moveTo(-14, -4); ctx.quadraticCurveTo(0, -8, 16, -4); ctx.lineTo(16, 0); ctx.lineTo(-14, 0); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ff8a3d'; ctx.beginPath(); ctx.arc(-2, -12, 10, 0, 7); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#2b1347'; ctx.beginPath(); for (let t = 0; t < 10; t += 0.4) ctx.lineTo(-2 + Math.cos(t) * t * 0.8, -12 + Math.sin(t) * t * 0.8); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(12, -4); ctx.lineTo(14, -14); ctx.moveTo(15, -4); ctx.lineTo(19, -12); ctx.stroke();
      eye(14, -15, 2.5); eye(19, -13, 2.5);
      ctx.restore();
      break;
    }
    case 'cloud': {
      ctx.fillStyle = '#e8e3f5'; ctx.beginPath(); ctx.arc(-8, -10, 8, 0, 7); ctx.arc(2, -15, 10, 0, 7); ctx.arc(10, -9, 7, 0, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#e8e3f5'; ctx.fillRect(-12, -11, 26, 8);
      ctx.fillStyle = '#2b1347'; ctx.fillRect(-4, -15, 4, 2); ctx.fillRect(4, -15, 4, 2);
      ctx.beginPath(); ctx.arc(2, -6, 3, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
      ctx.strokeStyle = '#34d0ff'; ctx.lineWidth = 2;
      for (let i = 0; i < 3; i++) { const yy = ((clock * 30 + i * 9) % 16); ctx.beginPath(); ctx.moveTo(-6 + i * 6, yy); ctx.lineTo(-7 + i * 6, yy + 4); ctx.stroke(); }
      break;
    }
  }
  ctx.restore();
  // name tag & request marker
  if (requests.find((r) => r.critter === c.type)) {
    ctx.font = 'bold 18px Fredoka, sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#ffe066'; ctx.strokeStyle = '#2b1347'; ctx.lineWidth = 3;
    const yy = sy - 44 + Math.sin(clock * 4) * 3;
    ctx.strokeText('!', sx, yy); ctx.fillText('!', sx, yy);
  }
  if (c.say && c.sayT > 0) speech(sx, sy - 42, c.say);
  else if (Math.hypot(c.x - player.x, c.y - player.y) < 4) {
    ctx.font = '600 12px Fredoka, sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.strokeStyle = '#2b1347'; ctx.lineWidth = 3;
    ctx.strokeText(c.name, sx, sy - 38); ctx.fillText(c.name, sx, sy - 38);
  }
}

function drawParticles() {
  for (const p of particles) {
    const sx = (p.x - camX) * TS, sy = (p.y - camY) * TS;
    ctx.globalAlpha = clamp(p.life / (p.max * 0.5), 0, 1);
    if (p.text) {
      ctx.font = 'bold 15px Fredoka, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.strokeStyle = '#2b1347'; ctx.lineWidth = 3; ctx.strokeText(p.text, sx, sy); ctx.fillStyle = p.color; ctx.fillText(p.text, sx, sy);
    } else {
      ctx.fillStyle = p.color;
      if (p.spin) { ctx.save(); ctx.translate(sx, sy); ctx.rotate(clock * p.spin); ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2); ctx.restore(); }
      else ctx.fillRect(sx - p.size / 2, sy - p.size / 2, p.size, p.size);
    }
  }
  ctx.globalAlpha = 1;
}

// lighting
const lc = document.createElement('canvas'); const lctx = lc.getContext('2d');
function drawLighting() {
  const x0 = Math.floor(camX) - 1, y0 = Math.floor(camY) - 1;
  const cw = Math.ceil(VW / TS) + 3, ch = Math.ceil(VH / TS) + 3;
  if (lc.width !== cw || lc.height !== ch) { lc.width = cw; lc.height = ch; }
  const img = lctx.createImageData(cw, ch);
  const night = nightAmount();
  const lights = [{ x: player.x + player.w / 2, y: player.y + player.h / 2, r: 7.5 }];
  for (let y = y0; y < y0 + ch; y++) for (let x = x0; x < x0 + cw; x++) {
    const t = getT(x, y);
    if (t === T.LAMP) lights.push({ x: x + 0.5, y: y + 0.5, r: 8 });
    else if (t === T.GLITTER) lights.push({ x: x + 0.5, y: y + 0.5, r: 2.5 });
  }
  for (const f of furniture) if (f.type === 'disco' || f.type === 'weirdo' || f.type === 'tv') lights.push({ x: f.x + FURN[f.type].w / 2, y: f.y - 1, r: 6 });
  const d = img.data;
  for (let j = 0; j < ch; j++) {
    const y = y0 + j;
    for (let i = 0; i < cw; i++) {
      const x = x0 + i;
      const sh = x >= 0 && x < W ? surf[x] : 52;
      const under = clamp((y - sh - 2) / 7, 0, 1) * 0.96;
      let a = 1 - (1 - under) * (1 - night);
      if (a > 0.01) {
        for (const L of lights) {
          const dx = x + 0.5 - L.x, dy = y + 0.5 - L.y;
          const dd = dx * dx + dy * dy;
          if (dd < L.r * L.r) a *= Math.sqrt(dd) / L.r;
        }
      }
      const o = (j * cw + i) * 4;
      d[o] = 18; d[o + 1] = 6; d[o + 2] = 40; d[o + 3] = Math.round(a * 255);
    }
  }
  lctx.putImageData(img, 0, 0);
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(lc, (x0 - camX) * TS, (y0 - camY) * TS, cw * TS, ch * TS);
  ctx.imageSmoothingEnabled = false;
}

function drawCursor() {
  if (uiOpen) return;
  const it = ITEMS[hotbarItems[selected]]; if (!it) return;
  const tx = Math.floor(mouse.wx), ty = Math.floor(mouse.wy);
  if (it.kind === 'furn') {
    const a = furnAnchor(it.furn, mouse.wx, mouse.wy);
    const ok = inReach(a.x, a.y) && canPlaceFurn(it.furn, a.x, a.y);
    drawFurniture({ type: it.furn, x: a.x, y: a.y, t: clock }, true, ok);
    return;
  }
  if (it.kind === 'food') return;
  const ok = inReach(tx, ty);
  const px = (tx - camX) * TS, py = (ty - camY) * TS;
  ctx.strokeStyle = ok ? '#fff' : 'rgba(255,80,80,0.8)'; ctx.lineWidth = 2;
  ctx.setLineDash([4, 3]); ctx.strokeRect(px + 1, py + 1, TS - 2, TS - 2); ctx.setLineDash([]);
  if (mining && mining.tx === tx && mining.ty === ty) {
    ctx.fillStyle = 'rgba(43,19,71,0.5)'; ctx.fillRect(px, py + TS * (1 - mining.prog), TS, TS * mining.prog);
    ctx.strokeStyle = '#2b1347'; ctx.lineWidth = 1.5; ctx.beginPath();
    ctx.moveTo(px + 12, py + 2); ctx.lineTo(px + 8 + mining.prog * 6, py + 12); ctx.lineTo(px + 16, py + 22 * mining.prog); ctx.stroke();
  }
  if (mining && mining.f) {
    const d = FURN[mining.f.type];
    ctx.fillStyle = 'rgba(255,80,80,0.35)'; ctx.fillRect((mining.f.x - camX) * TS, (mining.f.y - d.h + 1 - camY) * TS, d.w * TS * mining.prog, d.h * TS);
  }
}

function render() {
  drawSky();
  drawClouds();
  drawHills();
  drawTiles();
  for (const f of furniture) drawFurniture(f);
  for (const c of critters) drawCritter(c);
  drawPlayer();
  drawParticles();
  drawLighting();
  drawCursor();
  // re-draw speech bubbles above darkness
  if (player.sayT > 0 && player.say) speech((player.x + player.w / 2 - camX) * TS, (player.y + player.h - camY) * TS - 62, player.say);
  for (const c of critters) if (c.say && c.sayT > 0) speech((c.x + c.w / 2 - camX) * TS, (c.y + c.h - camY) * TS - 42, c.say);
}

// ============================================================ save/load
function encodeWorld() { let s = ''; for (let i = 0; i < world.length; i += 8192) s += String.fromCharCode.apply(null, world.subarray(i, i + 8192)); return btoa(s); }
function decodeWorld(b) { const s = atob(b); const a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return a; }
function save() {
  if (!player) return;
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({
      v: 1, seed, world: encodeWorld(), surf: Array.from(surf), player: { x: player.x, y: player.y },
      inv, coins, xp, level, needs, oddities, tasks, habits, requests, stats, focus, gtime, dayCount, furniture: furniture.map(({ type, x, y }) => ({ type, x, y })),
    }));
  } catch (e) { /* storage full or blocked */ }
}
function load() {
  try {
    const raw = localStorage.getItem(SAVE_KEY); if (!raw) return false;
    const s = JSON.parse(raw);
    seed = s.seed; world = decodeWorld(s.world); surf = Int16Array.from(s.surf);
    if (world.length !== W * H) return false;
    player = newPlayer(s.player.x, s.player.y);
    inv = s.inv || {}; coins = s.coins || 0; xp = s.xp || 0; level = s.level || 1;
    needs = Object.assign(defaultNeeds(), s.needs); oddities = s.oddities || {};
    tasks = s.tasks || []; habits = s.habits || []; requests = s.requests || [];
    stats = Object.assign(stats, s.stats); focus = s.focus || null; gtime = s.gtime ?? 0.3; dayCount = s.dayCount || 1;
    furniture = (s.furniture || []).map((f) => ({ ...f, t: Math.random() * 10 }));
    return true;
  } catch (e) { console.warn('load failed', e); return false; }
}
const defaultNeeds = () => ({ snack: 80, snooze: 85, giggle: 70, bubbles: 75, weird: 60 });
function newPlayer(x, y) { const p = makeEntity(x, y, 0.8, 2.4); Object.assign(p, { swing: 0, jumpLock: 0, thinkT: 4, say: null, sayT: 0, thought: null, thoughtT: 0, using: null }); return p; }
function newGame() {
  genWorld(Math.floor(Math.random() * 1e6));
  const sx = W >> 1;
  player = newPlayer(sx, surf[sx] - 3);
  inv = { wood: 6, plank: 8, dirt: 12, bun: 2, joke: 1 };
  coins = 30; xp = 0; level = 1; needs = defaultNeeds(); oddities = {};
  tasks = [
    { id: 1, text: 'Drink a glass of water (hydrate the gremlin)', diff: 'tiny' },
    { id: 2, text: 'Add your own real-life task here', diff: 'normal' },
  ];
  habits = []; requests = []; focus = null; gtime = 0.3; dayCount = 1;
  furniture = [
    { type: 'board', x: sx + 3, y: surf[sx] - 1, t: 0 },
    { type: 'bed', x: sx - 6, y: surf[sx] - 1, t: 0 },
    { type: 'desk', x: sx + 7, y: surf[sx] - 1, t: 0 },
  ];
  stats = { tasksDone: 0, focusDone: 0, focusMinutes: 0, today: todayStr(), doneToday: 0 };
}
$('#resetbtn').addEventListener('click', () => {
  if (!confirm('Reset the whole Wobbleverse? Tasks, world, oddities — all gone.')) return;
  localStorage.removeItem(SAVE_KEY); location.reload();
});
window.addEventListener('beforeunload', save);
document.addEventListener('visibilitychange', () => { if (document.hidden) save(); });

// ============================================================ boot
function makeClouds() {
  clouds = Array.from({ length: 14 }, (_, i) => {
    const puffs = Array.from({ length: 4 + (i % 3) }, (_, j) => [j * 18 - 30 + Math.random() * 8, Math.random() * 10 - 5, 14 + Math.random() * 12]);
    return { x: Math.random() * W, y: 4 + Math.random() * 30, v: 0.3 + Math.random() * 0.6, puffs, face: Math.random() < 0.3 };
  });
}

makeTileArt();
const loaded = load();
if (!loaded) newGame();
spawnCritters();
makeClouds();
camX = player.x - VW / TS / 2; camY = player.y - VH / TS / 2;
rebuildHotbar(); renderHUD();

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.033, (now - last) / 1000); last = now;
  clock += dt;
  if (running) update(dt);
  render();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

$('#startbtn').addEventListener('click', () => {
  initAudio(); sfx('boing');
  $('#title').style.display = 'none';
  running = true;
  if (!loaded) { setTimeout(() => toast('👋 Welcome, gremlin! Press H for help, T for your Quest Scroll.', 'gold'), 300); setTimeout(() => toast('Finish real tasks → earn coins → build a weird little home.'), 2200); }
  else toast(`Welcome back! ${tasks.length} quests await.`, 'gold');
});

// debug hook
window.__mischief = { lc, get surf() { return surf; }, get cam() { return [camX, camY]; }, get player() { return player; }, get coins() { return coins; }, get inv() { return inv; }, get furniture() { return furniture; }, completeTask, openPanel, closePanels };
})();
