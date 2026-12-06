import * as THREE from 'three';
import { makeGrid, fbm, vnoise, smooth, lerp, rng, REGION, snapLand, imgToWorld, clamp } from './engine.js';
import { Kit, ico, dode, oct, cyl, cone, box, tor, sph } from './models.js';

// ---------- realm terrain generators (all game proposals) ----------
function gen(kind) {
  const GW = 128, GH = 128, CELL = 2.7, ROW = GW + 1, N = ROW * (GH + 1);
  const H = new Float32Array(N), Z = new Uint8Array(N), DEN = new Uint8Array(N);
  const books = [[-0.35, -0.2, 0.16, 0.09, 0.4], [0.3, -0.35, 0.12, 0.1, -0.3], [0.38, 0.25, 0.14, 0.08, 0.9], [-0.25, 0.4, 0.1, 0.12, 0.2], [0.05, -0.62, 0.13, 0.07, 0]];
  for (let gy = 0; gy <= GH; gy++) for (let gx = 0; gx <= GW; gx++) {
    const i = gy * ROW + gx, nx = gx / GW * 2 - 1, ny = gy / GH * 2 - 1, r = Math.hypot(nx, ny);
    const isl = 1 - smooth(0.55, 0.93, r + (fbm(gx * 0.05, gy * 0.05, 3) - 0.5) * 0.36);
    let h, z;
    if (kind === 'fabric') {
      const hills = 2.4 + 8 * fbm(gx * 0.035, gy * 0.035, 7) + 2.4 * Math.sin(gx * 0.12) * Math.cos(gy * 0.1);
      const d = Math.abs(ny * 0.6 + 0.35 * Math.sin(nx * 3.1) - 0.08);
      h = lerp(-7, hills, isl); h = Math.min(h, lerp(-1.8, h, smooth(0.025, 0.075, d)));
      z = h < 0 ? 0 : h > 9 ? 6 : d < 0.1 ? 5 : 1 + ((Math.floor(gx / 9) + Math.floor(gy / 9) * 2) % 4);
    } else if (kind === 'clay') {
      const raw = 1.5 + 17 * Math.pow(fbm(gx * 0.03, gy * 0.03, 11), 1.4), step = 2.4;
      const terr = Math.floor(raw / step) * step + (raw % step) * 0.16;
      const d = Math.abs(ny + 0.28 * Math.sin(nx * 2.6 + 1));
      h = lerp(-7, terr, isl); h = Math.min(h, lerp(-1.8, h, smooth(0.05, 0.13, d)));
      z = h < 0 ? 0 : h > 11 ? 3 : h > 3.4 ? 2 : d < 0.24 ? 4 : 1;
    } else {
      h = lerp(-7, 1.4 + 4.5 * fbm(gx * 0.04, gy * 0.04, 5), isl) - 10 * Math.exp(-((r / 0.25) ** 2));
      let inBook = false;
      for (const [bx, by, w, d, a] of books) { const c = Math.cos(a), s = Math.sin(a), u = (nx - bx) * c + (ny - by) * s, v = -(nx - bx) * s + (ny - by) * c; if (Math.abs(u) < w && Math.abs(v) < d) { inBook = true; const k = Math.min(w - Math.abs(u), d - Math.abs(v)); h = Math.max(h, 5 + Math.min(4, Math.floor(k * 60)) * 1.6); } }
      z = h < 0 ? 0 : inBook ? 3 : r < 0.42 && h < 2.6 ? 4 : fbm(gx * 0.07, gy * 0.07, 9) > 0.6 ? 2 : 1;
    }
    H[i] = h; Z[i] = z; DEN[i] = Math.floor(fbm(gx * 0.08, gy * 0.08, 21) * 15);
  }
  return makeGrid({ GW, GH, CELL, H, Z, DEN, name: kind });
}
const grids = {};
export const realmGrid = (k) => (grids[k] ||= gen(k));

// ---------- terrain colour per world ----------
const C = new THREE.Color(), T = new THREE.Color();
const SPLAT = ['#ff3d7f', '#00c2a8', '#ffd23f', '#7b5cff', '#ff8a3d'], BOOK = ['#7a1f2b', '#1f3a7a', '#2f6b45', '#c8a24a', '#f2e8d0'];
export const COLOR = {
  fabric: (zone, h, slope, n, gx, gy) => {
    if (h < -0.05) return C.set('#4a3cc0').lerp(T.set('#231a6e'), smooth(-0.2, -5, h));
    const seam = (gx % 9 === 0 || gy % 9 === 0) && zone > 0 && zone < 5;
    if (seam) return C.set((gx + gy) % 2 ? '#fffaf0' : '#e8dccc');
    return C.set(['#4a3cc0', '#ff8fa0', '#f5c65a', '#4fc1b5', '#c2a8f0', '#a8e6cf', '#ffe1ec'][zone] || '#ff8fa0');
  },
  clay: (zone, h, slope) => {
    if (h < -0.05) return C.set('#26c2b0').lerp(T.set('#0f6f6a'), smooth(-0.2, -5, h));
    if (zone === 3) return C.set(slope > 0.6 ? '#d8cfc4' : '#f2ece4');
    if (zone === 4) return C.set('#b9e0d6');
    const band = Math.floor(h / 1.2) % 3;
    return C.set(slope > 0.6 ? ['#a0522d', '#8f4526', '#b8643a'][band] : ['#d9734e', '#e08a5a', '#c86440'][band]);
  },
  artists: (zone, h, slope, n, gx, gy) => {
    if (h < -0.05) return C.set('#1d1636').lerp(T.set('#0b0816'), smooth(-0.2, -5, h));
    if (zone === 3) return C.set(slope > 0.5 ? BOOK[Math.floor(h / 1.6) % 5] : '#f2e8d0');
    if (zone === 2) return C.set(SPLAT[Math.floor(vnoise(gx * 0.15, gy * 0.15, 4) * 5) % 5]);
    if (zone === 4) return C.set('#cfc8bd');
    return C.set(n > 0.035 ? '#dedad2' : '#f7f5f0');
  },
};

// ---------- realm plants and props ----------
const TR = '#7a5a3e';
export const RVEG = {
  yarnPink: () => new Kit().s(cyl(0.12, 0.2, 1.6, 5), TR, { p: [0, 0.8, 0] }).s(ico(1.1, 1), '#ff7b8a', { p: [0, 2.2, 0] }).s(tor(1.08, 0.06, 14, 3), '#ffd1d8', { p: [0, 2.2, 0], r: [1.2, 0, 0.3] }).s(tor(1.05, 0.06, 14, 3), '#ffd1d8', { p: [0, 2.2, 0], r: [0.3, 0, 1.1] }).done(),
  yarnTeal: () => new Kit().s(cyl(0.12, 0.2, 1.6, 5), TR, { p: [0, 0.8, 0] }).s(ico(1.1, 1), '#3fb8af', { p: [0, 2.2, 0] }).s(tor(1.08, 0.06, 14, 3), '#c8f1ec', { p: [0, 2.2, 0], r: [1.2, 0, 0.3] }).done(),
  pompom: () => { const k = new Kit(); for (let i = 0; i < 4; i++) k.s(ico(0.4), ['#f5c65a', '#ff8fa0', '#c2a8f0', '#a8e6cf'][i], { p: [Math.cos(i * 1.6) * 0.45, 0.4 + (i % 2) * 0.2, Math.sin(i * 1.6) * 0.45], j: 0.15 }); return k.done(); },
  buttonFl: () => new Kit().s(cyl(0.03, 0.03, 0.8, 3), '#4f8a3a', { p: [0, 0.4, 0] }).s(cyl(0.28, 0.28, 0.06, 9), '#ff5d8f', { p: [0, 0.82, 0], r: [1.2, 0, 0] }).s(cyl(0.05, 0.05, 0.08, 4), '#1d1822', { p: [0.08, 0.85, 0.02], r: [1.2, 0, 0] }).done(),
  ribbon: () => { const k = new Kit(); for (let i = 0; i < 4; i++) k.s(box(0.08, 1 + i * 0.15, 0.02), ['#f0446f', '#3fb8af', '#f5c65a', '#b79ced'][i], { p: [i * 0.12 - 0.2, 0.5, 0], r: [0, i * 0.8, (i - 1.5) * 0.15] }); return k.done(); },
  pincush: () => { const k = new Kit().s(sph(0.8, 8, 5), '#f0446f', { p: [0, 0.2, 0], s: [1, 0.6, 1] }); for (let i = 0; i < 6; i++) k.s(cyl(0.02, 0.02, 1, 3), '#d8dde6', { p: [Math.cos(i) * 0.3, 0.8, Math.sin(i) * 0.3], r: [Math.cos(i) * 0.3, 0, Math.sin(i) * 0.3] }).s(sph(0.07, 4, 3), ['#ffd23f', '#3fb8af', '#ffffff'][i % 3], { p: [Math.cos(i) * 0.45, 1.3, Math.sin(i) * 0.45] }); return k.done(); },
  feltMush: () => new Kit().s(cyl(0.12, 0.16, 0.7, 6), '#fff4e0', { p: [0, 0.35, 0] }).g(sph(0.45, 8, 4), '#ff9ad5', { p: [0, 0.8, 0], s: [1, 0.55, 1] }).done(),
  urn: () => new Kit().s(sph(0.6, 8, 6), '#c8673e', { p: [0, 0.65, 0], s: [1, 1.2, 1] }).s(cyl(0.3, 0.42, 0.4, 8), '#b55a35', { p: [0, 1.5, 0] }).s(tor(0.32, 0.06, 10, 3), '#e0a458', { p: [0, 1.72, 0], r: [Math.PI / 2, 0, 0] }).done(),
  coilPot: () => { const k = new Kit(); for (let i = 0; i < 5; i++) k.s(tor(0.5 - Math.abs(i - 2) * 0.06, 0.12, 10, 4), i % 2 ? '#d9734e' : '#e0a458', { p: [0, 0.12 + i * 0.22, 0], r: [Math.PI / 2, 0, 0] }); return k.done(); },
  totem: () => { const k = new Kit(); for (let i = 0; i < 3; i++) k.s(box(0.7, 0.8, 0.7), ['#c8673e', '#e0a458', '#a0522d'][i], { p: [0, 0.4 + i * 0.8, 0], r: [0, i * 0.4, 0] }).s(box(0.4, 0.08, 0.05), '#2a1a12', { p: [0, 0.5 + i * 0.8, 0.36], r: [0, i * 0.4, 0] }); return k.done(); },
  cactus: () => new Kit().s(cyl(0.35, 0.4, 2.4, 7), '#d98b5f', { p: [0, 1.2, 0] }).s(cyl(0.2, 0.22, 1, 6), '#d98b5f', { p: [0.55, 1.4, 0], r: [0, 0, -0.9] }).s(cyl(0.2, 0.22, 0.9, 6), '#d98b5f', { p: [-0.5, 1.8, 0], r: [0, 0, 0.9] }).done(),
  pinchMush: () => new Kit().s(cyl(0.15, 0.2, 0.6, 6), '#f2ece4', { p: [0, 0.3, 0] }).s(sph(0.5, 7, 4), '#e0a458', { p: [0, 0.75, 0], s: [1, 0.5, 1] }).done(),
  glaze: () => { const k = new Kit(); for (let i = 0; i < 4; i++) k.s(oct(0.35), '#26c2b0', { p: [Math.cos(i * 1.7) * 0.3 * (i > 0), 0.6, Math.sin(i * 1.7) * 0.3 * (i > 0)], s: [1, 2.4 - i * 0.3, 1], v: 0.3 }); return k.g(oct(0.12), '#bfffe9', { p: [0, 0.9, 0], s: [1, 3, 1] }).done(); },
  pencil: () => { const c = ['#ffd23f', '#ff3d7f', '#00c2a8', '#7b5cff'][Math.floor(Math.random() * 4)]; return new Kit().s(cyl(0.35, 0.35, 5, 6), c, { p: [0, 2.5, 0] }).s(cone(0.35, 1, 6), '#e8c79a', { p: [0, 5.5, 0] }).s(cone(0.1, 0.3, 6), '#2a2a2a', { p: [0, 6.1, 0] }).s(cyl(0.36, 0.36, 0.4, 6), '#ff9fb2', { p: [0, 0.2, 0] }).done(); },
  quill: () => new Kit().s(cyl(0.05, 0.08, 4, 4), '#f6f2ea', { p: [0, 2, 0], r: [0, 0, 0.12] }).s(cone(0.6, 3.4, 3), '#fcfbf8', { p: [0.25, 3.2, 0], r: [0, 0, 0.12], s: [1, 1, 0.15] }).s(cone(0.35, 2.2, 3), '#e8e4f0', { p: [-0.1, 3.6, 0.05], r: [0, 0.6, -0.2], s: [1, 1, 0.15] }).done(),
  brush: () => new Kit().s(cyl(0.06, 0.08, 2.2, 5), '#c98c4a', { p: [0, 1.1, 0] }).s(cyl(0.09, 0.09, 0.3, 5), '#c9ccd2', { p: [0, 2.3, 0] }).s(cone(0.14, 0.5, 5), ['#ff3d7f', '#00c2a8', '#ffd23f'][Math.floor(Math.random() * 3)], { p: [0, 2.7, 0] }).done(),
  paper: () => new Kit().s(ico(0.6, 0), '#fbfaf5', { p: [0, 0.5, 0], j: 0.35, v: 0.2 }).s(ico(0.4, 0), '#f1eee6', { p: [0.5, 0.35, 0.2], j: 0.25 }).done(),
  inkBush: () => new Kit().s(ico(0.7, 0), '#1d1636', { p: [0, 0.55, 0], s: [1.3, 0.8, 1.1], j: 0.3 }).g(sph(0.08, 4, 3), '#7b5cff', { p: [0.4, 0.9, 0.3] }).done(),
  crayon: () => { const k = new Kit(); for (let i = 0; i < 3; i++) k.s(cyl(0.12, 0.12, 1.2, 6), SPLAT[i + 1], { p: [i * 0.28 - 0.28, 0.6, (i % 2) * 0.2], r: [0, 0, (i - 1) * 0.15] }).s(cone(0.12, 0.3, 6), SPLAT[i + 1], { p: [i * 0.28 - 0.28 - (i - 1) * 0.09, 1.35, (i % 2) * 0.2] }); return k.done(); },
};
// [type, chance per cell, min height, max height, grows in groves?]. Big trees come from trees.js.
export const RRULES = {
  fabric: {
    0: [['feltPad', 0.05, -1.6, -0.2]],
    1: [['laceFern', 0.04, 0.5, 99, 1], ['feltFlower', 0.06, 0.5, 99], ['yarnOakPink', 0.022, 0.6, 99, 1], ['knitPine', 0.015, 0.6, 99, 1], ['patchTree', 0.008, 0.6, 99], ['yarnPink', 0.03, 0.6, 99], ['pompom', 0.1, 0.5, 99], ['buttonFl', 0.2, 0.5, 99], ['ribbon', 0.18, 0.5, 99]],
    2: [['threadGrass', 0.08, 0.5, 99], ['buttonStack', 0.03, 0.5, 99], ['yarnOakTeal', 0.022, 0.6, 99, 1], ['tasselWillow', 0.008, 0.6, 99], ['yarnTeal', 0.03, 0.6, 99], ['buttonFl', 0.2, 0.5, 99], ['feltMush', 0.06, 0.5, 99], ['ribbon', 0.15, 0.5, 99]],
    3: [['tasselGrass', 0.06, 0.5, 99], ['feltFlower', 0.05, 0.5, 99], ['yarnOakGold', 0.022, 0.6, 99, 1], ['knitPineRose', 0.015, 0.6, 99, 1], ['patchTree', 0.006, 0.6, 99], ['yarnPink', 0.03, 0.6, 99], ['pompom', 0.12, 0.5, 99], ['buttonFl', 0.15, 0.5, 99]],
    4: [['laceFern', 0.05, 0.5, 99, 1], ['buttonStack', 0.03, 0.5, 99], ['knitPine', 0.02, 0.6, 99, 1], ['pompomPalm', 0.01, 0.6, 99], ['yarnTeal', 0.04, 0.6, 99], ['feltMush', 0.08, 0.5, 99], ['ribbon', 0.2, 0.5, 99]],
    5: [['threadGrass', 0.1, 0.2, 99], ['feltPad', 0.06, -1.6, -0.15], ['tasselWillow', 0.02, 0.2, 99], ['pompomPalm', 0.01, 0.4, 99], ['ribbon', 0.3, 0.2, 99], ['feltMush', 0.1, 0.4, 99], ['buttonFl', 0.12, 0.4, 99]],
    6: [['knitPineRose', 0.02, 0.5, 99], ['pincush', 0.1, 0.5, 99], ['pompom', 0.08, 0.5, 99]],
  },
  clay: {
    1: [['slipGrass', 0.1, 0.5, 99], ['shardFlower', 0.05, 0.5, 99, 1], ['emberLily', 0.03, 0.5, 99], ['saguaro', 0.012, 0.5, 99, 1], ['vaseTree', 0.008, 0.5, 99], ['coilTree', 0.01, 0.5, 99, 1], ['urn', 0.04, 0.5, 99], ['cactus', 0.05, 0.5, 99], ['pinchMush', 0.08, 0.5, 99], ['coilPot', 0.05, 0.5, 99]],
    2: [['slipGrass', 0.08, 0.5, 99], ['bowlStack', 0.03, 0.5, 99], ['beadBush', 0.03, 0.5, 99], ['pinchTree', 0.012, 0.5, 99, 1], ['terraCypress', 0.01, 0.5, 99, 1], ['coilTree', 0.008, 0.5, 99], ['coilPot', 0.06, 0.5, 99], ['totem', 0.025, 0.5, 99], ['cactus', 0.04, 0.5, 99], ['pinchMush', 0.05, 0.5, 99], ['urn', 0.03, 0.5, 99]],
    3: [['pinchTreeBlue', 0.012, 0.5, 99], ['terraCypress', 0.008, 0.5, 99], ['glaze', 0.06, 0.5, 99], ['totem', 0.03, 0.5, 99]],
    4: [['shardFlower', 0.06, 0.3, 99, 1], ['emberLily', 0.04, 0.3, 99], ['pinchTreeBlue', 0.01, 0.3, 99], ['vaseTree', 0.006, 0.3, 99], ['glaze', 0.08, 0.3, 99], ['pinchMush', 0.08, 0.3, 99]],
  },
  artists: {
    1: [['scrollFlower', 0.05, 0.5, 99, 1], ['stampMush', 0.025, 0.5, 99], ['charcoalStand', 0.02, 0.5, 99], ['paperTree', 0.015, 0.5, 99, 1], ['origamiPine', 0.012, 0.5, 99, 1], ['bookTree', 0.006, 0.5, 99], ['paper', 0.12, 0.5, 99], ['quill', 0.04, 0.5, 99], ['brush', 0.07, 0.5, 99], ['pencil', 0.02, 0.5, 99]],
    2: [['paintDrip', 0.07, 0.5, 99], ['brushRed', 0.008, 0.5, 99, 1], ['brushTeal', 0.008, 0.5, 99, 1], ['brushGold', 0.006, 0.5, 99, 1], ['origamiPink', 0.01, 0.5, 99, 1], ['pencilGiant', 0.004, 0.5, 99], ['crayon', 0.12, 0.5, 99], ['brush', 0.1, 0.5, 99], ['pencil', 0.025, 0.5, 99], ['inkBush', 0.04, 0.5, 99]],
    3: [['bookTree', 0.012, 0.5, 99], ['pencilGiant', 0.006, 0.5, 99], ['pencil', 0.04, 0.5, 99], ['paper', 0.08, 0.5, 99]],
    0: [['paperBoat', 0.012, -2.5, -0.3]],
    4: [['inkFern', 0.06, 0.3, 99, 1], ['scrollFlower', 0.03, 0.3, 99], ['inkWillow', 0.02, 0.3, 99, 1], ['paperTree', 0.006, 0.3, 99], ['inkBush', 0.12, 0.3, 99], ['quill', 0.05, 0.3, 99], ['brush', 0.06, 0.3, 99]],
  },
};
export const LOOK = {
  region: { shallow: '#59d6cf', shallowN: '#16485e', water: '#2a9cc8', waterN: '#0f3456', dayTop: '#3f9df5', dayHor: '#d4efff', duskHor: '#ffae7a', nightTop: '#070b26', nightHor: '#1b2452' },
  fabric: { shallow: '#b8a8ff', shallowN: '#3a2a80', water: '#5b4bd6', waterN: '#241a66', dayTop: '#a99bff', dayHor: '#ffdbe8', duskHor: '#ff9ec4', nightTop: '#140c33', nightHor: '#3a2260' },
  clay: { shallow: '#8ff2e0', shallowN: '#11615a', water: '#26c2b0', waterN: '#0b4f4a', dayTop: '#5aa9e6', dayHor: '#ffe2c4', duskHor: '#ff8a4c', nightTop: '#120a1c', nightHor: '#3a1e2a' },
  artists: { shallow: '#5a4c9a', shallowN: '#141028', water: '#1d1636', waterN: '#07050f', dayTop: '#7fb2ff', dayHor: '#f7f3ea', duskHor: '#ffb3c7', nightTop: '#0a0a18', nightHor: '#262040' },
};
// Landmarks inside each realm: [landmark id, model, count, zones]
export const RLAND = {
  fabric: [['lm-spools', 'spool', 4, [1, 2, 3, 4]], ['lm-needles', 'needleTall', 3, [6, 3]], ['lm-loom', 'loomhouse', 1, [1, 2]], ['lm-sails', 'sails', 1, [5, 1]], ['lm-buttons', 'buttons', 1, 'river']],
  clay: [['lm-kiln', 'kiln', 2, [1, 2]], ['lm-coils', 'coil', 4, [2, 3]], ['lm-drying', 'drying', 1, [1]], ['lm-wheel', 'wheel', 1, [2]], ['lm-figures', 'figures', 1, [3, 2]]],
  artists: [['lm-scriptorium', 'scriptorium', 1, [1]], ['lm-stage', 'stageBig', 1, [1, 2]], ['lm-mural', 'muralBig', 1, [1]], ['lm-inkwell', 'inkwell', 1, [4, 1]], ['lm-sculpture', 'sculpture', 1, [2, 1]], ['lm-easel', 'easel', 1, [2]]],
};

// ---------- the region's built layout (a game proposal) ----------
export function layoutRegion() {
  const g = REGION, r = rng(4242), L = {};
  const land = (u, v, mh = 1.0) => snapLand(u, v, mh);
  L.start = land(455, 905); L.hub = land(470, 975);
  L.landing = (() => { let best = null, bd = 1e9; for (const p of g.SETS.heartedge) { if (g.heightAt(p[0], p[1]) > 0.2 || g.heightAt(p[0], p[1]) < -0.5) continue; const d = Math.hypot(p[0] - L.start[0], p[1] - L.start[1]); if (d < bd) { bd = d; best = p; } } return best || L.start; })();
  L.doors = { fabric: land(360, 560, 1.5), clay: land(300, 1000, 1.5), artists: land(560, 1000, 1.2) };
  const pick = (pool, test, n, minD) => { const out = []; for (let t = 0; t < 4000 && out.length < n; t++) { const p = pool[(r() * pool.length) | 0]; if (p && test(p) && out.every((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) > minD)) out.push(p); } return out; };
  const zoneIs = (zs) => (p) => zs.includes(g.zoneAt(p[0], p[1]));
  const all = []; for (let gy = 0; gy <= g.GH; gy += 2) for (let gx = 0; gx <= g.GW; gx += 2) all.push([g.vx(gx), g.vz(gy)]);
  const flatLand = (p) => g.heightAt(p[0], p[1]) > 1 && Math.abs(g.heightAt(p[0] + 3, p[1]) - g.heightAt(p[0] - 3, p[1])) < 2.2;
  L.lighthouse = pick(g.SETS.cliff, (p) => g.zoneAt(p[0], p[1]) === 3 && p[0] > 40, 1, 1)[0] || land(560, 520);
  L.windmills = pick(all, (p) => zoneIs([10])(p) && flatLand(p) && Math.hypot(p[0] - L.hub[0], p[1] - L.hub[1]) < 120 && Math.hypot(p[0] - L.hub[0], p[1] - L.hub[1]) > 30, 3, 26);
  L.arches = pick(g.SETS.inlet, (p) => g.heightAt(p[0], p[1]) < -1, 2, 200);
  L.stacks = pick(g.SETS.inlet, (p) => g.heightAt(p[0], p[1]) < -0.8, 14, 40);
  L.hoodoos = pick(all, (p) => zoneIs([9])(p) && g.heightAt(p[0], p[1]) > 1, 10, 22);
  L.watchtower = pick(g.SETS.edge, (p) => g.zoneAt(p[0], p[1]) !== 2 && p[1] > 150, 1, 1)[0] || land(330, 960);
  L.stones = pick(all, (p) => zoneIs([4])(p) && flatLand(p), 1, 1)[0] || land(225, 590);
  L.ruins = pick(g.SETS.edge, (p) => p[1] < -150, 1, 1)[0] || land(330, 360);
  L.geysers = g.SETS.seepCenters.slice(0, 5);
  const [hx, hz] = imgToWorld(485, 725); L.floating = [[hx, hz, 24, 1], [hx - 34, hz + 18, 30, 0.7], [hx + 30, hz - 22, 20, 0.8], [hx + 8, hz + 38, 34, 0.55]];
  L.paths = [[L.start, L.hub], [L.hub, L.landing], [L.hub, L.doors.artists], ...L.windmills.slice(0, 2).map((w) => [L.hub, w])];
  { const dHub = (p) => Math.hypot(p[0] - L.hub[0], p[1] - L.hub[1]); const wide = (p) => Math.abs(g.heightAt(p[0] + 8, p[1]) - g.heightAt(p[0] - 8, p[1])) < 3 && Math.abs(g.heightAt(p[0], p[1] + 8) - g.heightAt(p[0], p[1] - 8)) < 3;
    L.oldtree = pick(all, (p) => zoneIs([8])(p) && flatLand(p) && wide(p) && dHub(p) > 90 && dHub(p) < 240 && g.heightAt(p[0], p[1]) > 2, 1, 1)[0] || null; }
  return L;
}
export function pathDistFn(paths) {
  return (x, z) => { let m = 1e9; for (const [a, b] of paths) { const dx = b[0] - a[0], dz = b[1] - a[1], l2 = dx * dx + dz * dz || 1, t = clamp(((x - a[0]) * dx + (z - a[1]) * dz) / l2, 0, 1), d = Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t); if (d < m) m = d; } return m; };
}
export function realmSpawn(g) {
  let best = [0, 0], bd = 1e9;
  for (let gy = 0; gy <= g.GH; gy++) for (let gx = 0; gx <= g.GW; gx++) { const i = gy * g.ROW + gx; if (g.H[i] > 1 && g.H[i] < 6 && g.Z[i] !== 3) { const x = g.vx(gx), z = g.vz(gy), d = Math.hypot(x, z - g.WH * 0.34); if (d < bd) { bd = d; best = [x, z]; } } }
  return best;
}
