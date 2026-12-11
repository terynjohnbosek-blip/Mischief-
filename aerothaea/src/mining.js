// Mining and forging: things to dig out of the tunnels and the rocks, and the forge where you make tools and swords.
// All game proposals.
import * as THREE from 'three';
import { Kit, ico, dode, oct, cyl, cone, box, tor, sph, eul, AX } from './models.js';
import { tube } from './houses.js';
import { heightAt, zoneAt, pickSpots, rng, G, cutAt, GROWK } from './engine.js';
import { MAT, meshesFor } from './world.js';
import { FINDS, BLADES, HILTS, POMMELS } from './data4.js';

const ROCK = '#7a7487', PATCH = ['#ff8fa0', '#f5c65a', '#4fc1b5', '#c2a8f0', '#a8e6cf', '#ffe1ec'];
const ore = (col, speck) => () => { const k = new Kit().s(dode(0.75), ROCK, { p: [0, 0.38, 0], s: [1.3, 0.85, 1.1], j: 0.28 }); for (let i = 0; i < 7; i++) { const a = i * 0.9; k.s(dode(0.14 + (i % 3) * 0.05), col, { p: [Math.cos(a) * 0.6, 0.3 + (i % 3) * 0.2, Math.sin(a) * 0.5], j: 0.03 }); } for (let i = 0; i < 4; i++) k.g(oct(0.045), speck, { p: [Math.cos(i * 1.7) * 0.66, 0.55 + (i % 2) * 0.15, Math.sin(i * 1.7) * 0.55] }); return k.done(); };
const crystals = (col, glow, base = ROCK) => () => { const k = new Kit().s(dode(0.45), base, { p: [0, 0.15, 0], s: [1.4, 0.6, 1.2], j: 0.2 }); for (let i = 0; i < 6; i++) { const a = i * 1.05, h = 0.55 + (i % 3) * 0.25, o = { p: [Math.cos(a) * 0.28, 0.2 + h / 2, Math.sin(a) * 0.24], r: [Math.sin(a) * 0.45, 0, -Math.cos(a) * 0.45], s: [0.6, 1, 0.6], v: 0.15 }; glow ? k.g(oct(h / 2), col, o) : k.s(oct(h / 2), col, o); } return k.done(); };
const MODEL = {
  'fd-stone': () => new Kit().s(dode(0.26), '#8a8299', { p: [0, 0.14, 0], s: [1.2, 0.8, 1], j: 0.06 }).s(dode(0.16), '#9a94a6', { p: [0.3, 0.09, 0.12], j: 0.04 }).s(dode(0.12), '#7a7290', { p: [-0.22, 0.07, 0.18], j: 0.03 }).done(),
  'fd-seaglass': () => { const k = new Kit(); for (let i = 0; i < 4; i++) k.t(oct(0.1 + (i % 2) * 0.04), ['#8fd8c0', '#9fd2ee', '#c8f0e0', '#7bbfa8'][i], { p: [Math.cos(i * 1.6) * 0.18, 0.06, Math.sin(i * 1.6) * 0.18], s: [1.2, 0.5, 1] }); return k.done(); },
  'fd-salt': () => { const k = new Kit(); for (let i = 0; i < 7; i++) { const sz = 0.12 + (i % 3) * 0.06; k.s(box(sz, sz, sz), i % 2 ? '#ffffff' : '#f3e8ec', { p: [Math.cos(i * 0.9) * 0.18, sz / 2 + (i % 2) * 0.08, Math.sin(i * 0.9) * 0.16], r: [i * 0.3, i * 0.7, i * 0.2], v: 0.05 }); } return k.done(); },
  'fd-shell': () => new Kit().s(dode(0.22), '#9a94a6', { p: [0, 0.1, 0], s: [1.4, 0.6, 1.2], j: 0.05 }).s(tor(0.13, 0.06, 10, 5), '#efe6d0', { p: [0, 0.22, 0], r: [0, 0, 0] }).s(tor(0.07, 0.04, 8, 4), '#e2d6bc', { p: [0.02, 0.25, 0] }).s(sph(0.035, 5, 3), '#d8cbb0', { p: [0.03, 0.27, 0] }).done(),
  'fd-feather': () => new Kit().s(cone(0.08, 0.7, 3), '#c8d8f0', { p: [0, 0.04, 0], r: [Math.PI / 2, 0, 0.3], s: [1, 1, 0.15] }).s(cyl(0.008, 0.008, 0.8, 3), '#ffffff', { p: [0, 0.05, 0], r: [Math.PI / 2, 0, 0.3] }).s(box(0.1, 0.012, 0.18), '#7a8ab0', { p: [0.03, 0.06, 0.18], r: [0, 0.3, 0] }).done(),
  'fd-clawstone': () => { const k = new Kit().s(dode(0.32), '#8a8299', { p: [0, 0.2, 0], s: [1.2, 0.9, 1], j: 0.06 }); for (let i = 0; i < 3; i++) k.s(box(0.03, 0.4, 0.04), '#2a2433', { p: [-0.1 + i * 0.1, 0.24, 0.3], r: [0, 0, 0.35] }); return k.done(); },
  'fd-coin': () => new Kit().s(cyl(0.11, 0.11, 0.025, 10), '#c8a24a', { p: [0, 0.015, 0] }).s(cyl(0.1, 0.1, 0.025, 10), '#b8923a', { p: [0.18, 0.04, 0.05], r: [0.3, 0, 0.2] }).s(cyl(0.11, 0.11, 0.025, 10), '#d8b25a', { p: [-0.12, 0.11, -0.04], r: [Math.PI / 2, 0.4, 0] }).done(),
  'fd-figure': () => new Kit().s(cyl(0.1, 0.13, 0.3, 6), '#b9b3a4', { p: [0, 0.15, 0], j: 0.01 }).s(sph(0.09, 6, 4), '#c9c3b4', { p: [0, 0.37, 0] }).s(cone(0.06, 0.12, 5), '#a9a394', { p: [0, 0.5, 0] }).s(box(0.26, 0.05, 0.06), '#b9b3a4', { p: [0, 0.24, 0.02] }).done(),
  'fd-copper': ore('#d8814a', '#7dffb0'), 'fd-iron': ore('#9a4a3a', '#ffd0b0'), 'fd-silver': ore('#e8eef4', '#ffffff'), 'fd-gold': ore('#f2c14e', '#fff1a0'),
  'fd-obsidian': crystals('#2a2433', false, '#5a5266'), 'fd-quartz': crystals('#eef6ff', false), 'fd-amethyst': crystals('#a070e0', false), 'fd-glowstone': crystals('#7dfff0', true, '#4a4660'), 'fd-frost': crystals('#bfe8ff', false, '#cfe0ee'),
  'fd-felt': () => { const k = new Kit(); for (let i = 0; i < 4; i++) k.s(box(0.4 - i * 0.05, 0.05, 0.3), PATCH[i], { p: [i * 0.04, 0.03 + i * 0.05, i * 0.03], r: [0, i * 0.5, 0.05] }); return k.done(); },
  'fd-button': () => { const k = new Kit(); for (let i = 0; i < 7; i++) k.s(cyl(0.07 + (i % 3) * 0.02, 0.07 + (i % 3) * 0.02, 0.03, 8), ['#f5c65a', '#ff5d8f', '#4fc1b5', '#c2a8f0', '#ffffff', '#3a6fd8', '#ff8a3d'][i], { p: [Math.cos(i * 0.9) * 0.15, 0.02 + (i % 3) * 0.03, Math.sin(i * 0.9) * 0.13], r: [(i % 2) * 0.3, 0, 0] }); return k.done(); },
  'fd-spool': () => new Kit().s(cyl(0.2, 0.2, 0.06, 10), '#e8dccc', { p: [0, 0.03, 0] }).s(cyl(0.16, 0.16, 0.42, 10), '#3fb8af', { p: [0, 0.27, 0] }).s(cyl(0.2, 0.2, 0.06, 10), '#e8dccc', { p: [0, 0.51, 0] }).s(cyl(0.12, 0.12, 0.3, 10), '#ff5d8f', { p: [0.36, 0.16, 0.1], r: [0, 0, Math.PI / 2] }).done(),
  'fd-sequin': () => { const k = new Kit(); for (let i = 0; i < 9; i++) k.g(cyl(0.06, 0.06, 0.01, 8), i % 3 ? '#ffd6f5' : '#c8f0ff', { p: [Math.cos(i * 0.8) * 0.18, 0.1 + (i % 4) * 0.06, Math.sin(i * 0.8) * 0.16], r: [i * 0.5, 0, i * 0.3] }); return k.done(); },
  'fd-clay': () => new Kit().s(ico(0.3), '#c86440', { p: [0, 0.18, 0], s: [1.3, 0.7, 1.1], j: 0.1 }).s(ico(0.18), '#d9734e', { p: [0.25, 0.12, 0.15], j: 0.06 }).done(),
  'fd-glaze': crystals('#26c2b0', false, '#c86440'),
  'fd-ember': () => { const k = new Kit().s(dode(0.32), '#3a2a24', { p: [0, 0.2, 0], s: [1.2, 0.85, 1], j: 0.06 }); for (let i = 0; i < 6; i++) k.g(box(0.04, 0.25, 0.03), '#ff8a3d', { p: [Math.cos(i) * 0.3, 0.22, Math.sin(i) * 0.26], r: [0, -i, 0.5] }); return k.done(); },
  'fd-pigment': () => { const k = new Kit(); for (let i = 0; i < 5; i++) k.s(ico(0.12 + (i % 2) * 0.04), ['#ff3d7f', '#00c2a8', '#ffd23f', '#7b5cff', '#ff8a3d'][i], { p: [Math.cos(i * 1.2) * 0.18, 0.08, Math.sin(i * 1.2) * 0.16], j: 0.03 }); return k.done(); },
  'fd-graphite': () => { const k = new Kit().s(dode(0.3), '#4a4a52', { p: [0, 0.12, 0], s: [1.3, 0.6, 1.1], j: 0.1 }); for (let i = 0; i < 5; i++) k.s(cyl(0.08, 0.08, 0.4 + (i % 2) * 0.2, 6), '#5a5a66', { p: [Math.cos(i * 1.3) * 0.18, 0.3, Math.sin(i * 1.3) * 0.15], r: [Math.sin(i) * 0.4, 0, Math.cos(i) * 0.4], v: 0.1 }); return k.done(); },
  'fd-inkstone': () => { const k = new Kit().s(dode(0.34), '#1d1636', { p: [0, 0.2, 0], s: [1.3, 0.7, 1.1], j: 0.08 }); for (let i = 0; i < 4; i++) k.g(oct(0.04), '#7b5cff', { p: [Math.cos(i * 1.6) * 0.32, 0.3, Math.sin(i * 1.6) * 0.28] }); return k.done(); },
};
export const findModel = (id) => (MODEL[id] ? MODEL[id]() : null);

// ---------- tools and swords ----------
export function pickModel(tier) {
  const head = ['#8a8299', '#8a8299', '#d8814a', '#9aa0a8'][tier] || '#8a8299';
  return new Kit().s(cyl(0.035, 0.04, 1.0, 5), '#7a5a3e', { p: [0, 0.5, 0] }).s(box(0.62, 0.12, 0.1), head, { p: [0, 1.0, 0], j: tier <= 1 ? 0.02 : 0 }).s(cone(0.06, 0.2, 4), head, { p: [0.38, 0.97, 0], r: [0, 0, -1.45] }).s(cone(0.06, 0.2, 4), head, { p: [-0.38, 0.97, 0], r: [0, 0, 1.45] }).done();
}
// A sword from its parts: grip at the origin, blade up +y.
export function swordModel(spec) {
  const [, bc, look] = BLADES[spec.blade] || ['', '#9aa0a8', 'metal'], hc = (HILTS[spec.hilt] || ['', '#7a5a3e'])[1], pm = spec.pommel ? POMMELS[spec.pommel] : null;
  const k = new Kit(), put = (geo, col, o) => (look === 'glow' ? k.g(geo, col, o) : look === 'crystal' ? k.t(geo, col, o) : k.s(geo, col, o));
  const sh = spec.shape || 'straight', L = sh === 'needle' ? 1.3 : sh === 'broad' ? 1.05 : 1.15, W = sh === 'broad' ? 0.22 : sh === 'needle' ? 0.06 : 0.13;
  if (sh === 'curved') for (let i = 0; i < 6; i++) { const t0 = i / 6, a = t0 * 0.6; put(box(W, L / 6 + 0.02, 0.035), bc, { p: [Math.sin(a) * 0.25 * t0, 0.25 + t0 * L * 0.95, 0], r: [0, 0, -a * 0.9] }); }
  else if (sh === 'wavy') for (let i = 0; i < 7; i++) put(box(W, L / 7 + 0.02, 0.035), bc, { p: [Math.sin(i * 1.4) * 0.05, 0.25 + i * L / 7, 0], r: [0, 0, Math.cos(i * 1.4) * 0.3] });
  else put(box(W, L * 0.86, 0.035), bc, { p: [0, 0.25 + L * 0.43, 0] });
  if (sh !== 'curved') put(cone(W / 2 + 0.005, L * 0.18, 4), bc, { p: [0, 0.25 + L * 0.95, 0], r: [0, Math.PI / 4, 0], s: [1, 1, 0.25] });
  if (look === 'crystal' || look === 'glow') k.g(box(0.02, L * 0.7, 0.04), look === 'glow' ? '#ffffff' : bc, { p: [0, 0.3 + L * 0.35, 0] });
  if (look === 'metal') k.s(box(0.02, L * 0.7, 0.04), '#ffffff', { p: [0, 0.3 + L * 0.35, 0.005], v: 0 });
  k.s(box(sh === 'broad' ? 0.55 : 0.42, 0.07, 0.1), hc, { p: [0, 0.24, 0] }).s(cyl(0.035, 0.04, 0.26, 6), hc, { p: [0, 0.07, 0] });
  if (spec.hilt === 'fd-spool' || spec.hilt === 'fd-felt') for (let i = 0; i < 4; i++) k.s(tor(0.042, 0.01, 6, 3), i % 2 ? '#ffffff' : hc, { p: [0, 0.0 + i * 0.06, 0], r: [Math.PI / 2, 0, 0] });
  if (pm) { const pc = pm[1], id = spec.pommel; if (id === 'fd-coin') k.s(cyl(0.07, 0.07, 0.025, 10), pc, { p: [0, -0.1, 0], r: [Math.PI / 2, 0, 0] }); else if (id === 'fd-feather') k.s(cone(0.05, 0.3, 3), pc, { p: [0.05, -0.2, 0], r: [0, 0, 2.6], s: [1, 1, 0.2] }); else if (id === 'fd-glowstone' || id === 'fd-ember' || id === 'fd-sequin') k.g(oct(0.07), pc, { p: [0, -0.09, 0] }); else k.s(oct(0.07), pc, { p: [0, -0.09, 0], v: 0.1 }); }
  else k.s(sph(0.05, 6, 4), hc, { p: [0, -0.07, 0] });
  return k.done();
}
export function swordName(spec) {
  const b = (BLADES[spec.blade] || ['Iron'])[0], h = (HILTS[spec.hilt] || ['plain'])[0], shape = { straight: 'blade', broad: 'broadblade', curved: 'curve-blade', wavy: 'wave-blade', needle: 'needle' }[spec.shape || 'straight'];
  return `${b} ${shape}` + `, ${h} hilt` + (spec.pommel ? `, ${POMMELS[spec.pommel][0]} pommel` : '');
}

// ---------- the forge, and a bench in each realm ----------
export function forgeModel(world) {
  const k = new Kit();
  if (world === 'region') {
    // a round clay furnace with a curling chimney, a bellows, an anvil on a stump and a sword rack
    k.s(cyl(3.3, 3.6, 0.3, 14), '#b9a27a', { p: [0.2, -0.08, 0], j: 0.15, v: 0.06 });
    k.s(sph(1.4, 10, 8), '#c8643c', { p: [-1.3, 1.05, -0.1], s: [1, 0.95, 1], gy: 0.35, top: '#e8946a', tk: 0.35 });
    for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5; k.s(dode(0.3), i % 2 ? '#9a94a6' : '#aaa4b4', { p: [-1.3 + Math.cos(a) * 1.35, 0.18, -0.1 + Math.sin(a) * 1.35], j: 0.08 }); }
    k.s(box(1.15, 1.0, 0.7), '#a84f30', { p: [-1.3, 0.62, 1.05] }).s(cyl(0.575, 0.575, 0.7, 10), '#a84f30', { p: [-1.3, 1.12, 1.05], r: [Math.PI / 2, 0, 0] });
    k.s(box(0.8, 0.75, 0.1), '#2a1a14', { p: [-1.3, 0.62, 1.38] }).s(cyl(0.4, 0.4, 0.1, 10), '#2a1a14', { p: [-1.3, 1.0, 1.38], r: [Math.PI / 2, 0, 0] });
    k.g(box(0.62, 0.35, 0.12), '#ff8a3d', { p: [-1.3, 0.45, 1.4] }).g(oct(0.16), '#ffd27a', { p: [-1.45, 0.62, 1.42] }).g(oct(0.13), '#ff6a3d', { p: [-1.1, 0.6, 1.42] });
    { const ch = [[-1.35, 2.1, -0.25], [-1.4, 3.3, -0.3], [-1.25, 4.3, -0.25], [-0.95, 5.0, -0.2], [-0.55, 5.35, -0.15]]; tube(k, ch, 0.42, 0.3, '#8a5a4a');
      for (const i of [1, 2, 3]) { const d = [ch[i + 1][0] - ch[i - 1][0], ch[i + 1][1] - ch[i - 1][1], ch[i + 1][2] - ch[i - 1][2]]; k.s(tor(0.45 - i * 0.03, 0.06, 10, 3), '#3a3440', { p: ch[i], r: eul(AX.Z, d) }); }
      k.s(cyl(0.52, 0.32, 0.4, 8), '#3a3440', { p: [-0.38, 5.45, -0.13], r: eul(AX.Y, [0.4, 0.35, 0.05]) }); }
    for (const zr of [0.6, -0.6]) k.s(box(0.2, 1.9, 0.1), '#c98a4a', { p: [-2.2, 1.25, 0.95], r: [0, -0.75, zr], ro: 'YXZ' });
    k.s(tor(0.13, 0.04, 8, 3), '#efe2c4', { p: [-2.2, 1.25, 0.98], r: [0, -0.75, 0] });
    k.s(box(0.75, 0.1, 0.5), '#c98a4a', { p: [-2.85, 0.75, 0.6], r: [0, 0.6, 0.12] }).s(box(0.75, 0.1, 0.5), '#c98a4a', { p: [-2.85, 0.45, 0.6], r: [0, 0.6, -0.08] }).s(box(0.62, 0.25, 0.44), '#8a5a3a', { p: [-2.85, 0.6, 0.6], r: [0, 0.6, 0] });
    k.s(box(0.5, 0.6, 0.4), '#5a4a3a', { p: [1.0, 0.3, 0.2] }).s(box(0.9, 0.22, 0.36), '#3a3440', { p: [1.0, 0.71, 0.2] }).s(cone(0.12, 0.4, 4), '#3a3440', { p: [1.5, 0.71, 0.2], r: [0, 0, -Math.PI / 2] });
    k.s(cyl(0.035, 0.04, 0.9, 5), '#7a5a3e', { p: [1.3, 1.05, 0.05], r: [0, 0, 0.8] }).s(box(0.18, 0.14, 0.14), '#3a3440', { p: [1.62, 1.33, 0.05], r: [0, 0, 0.8] });
    k.s(box(1.1, 0.45, 0.55), '#8a5a34', { p: [0.4, 0.22, 1.55] }).t(box(0.95, 0.06, 0.42), '#6fb6d8', { p: [0.4, 0.42, 1.55] });
    k.s(box(0.7, 0.5, 0.6), '#c98a4a', { p: [1.9, 0.25, 1.1], r: [0, 0.3, 0] }); for (const [x, z, c] of [[1.8, 1.0, '#c87533'], [2.0, 1.2, '#9a9aa8'], [1.95, 0.95, '#f2c94c']]) k.s(dode(0.14), c, { p: [x, 0.58, z] });
    k.s(box(3.2, 0.12, 0.12), '#6b4a35', { p: [1.0, 1.95, -1.45] }).s(box(0.12, 1.95, 0.12), '#6b4a35', { p: [-0.55, 0.97, -1.45] }).s(box(0.12, 1.95, 0.12), '#6b4a35', { p: [2.55, 0.97, -1.45] });
    k.s(box(3.6, 0.08, 0.75), '#7e2f4a', { p: [1.0, 2.38, -1.35], r: [0.35, 0, 0] });
  } else if (world === 'fabric') {
    k.s(box(2.4, 0.12, 1.2), '#c2a8f0', { p: [0, 0.9, 0] }); for (const [x, z] of [[-1.1, -0.5], [1.1, -0.5], [-1.1, 0.5], [1.1, 0.5]]) k.s(cyl(0.06, 0.06, 0.9, 5), '#e8dccc', { p: [x, 0.45, z] });
    k.s(box(0.5, 0.35, 0.3), '#fffaf0', { p: [-0.6, 1.14, 0] }).s(cyl(0.02, 0.02, 0.3, 4), '#9aa0a8', { p: [-0.45, 1.0, 0] }).s(cyl(0.15, 0.15, 0.3, 10), '#ff5d8f', { p: [0.6, 1.11, 0.2] }).s(cyl(0.15, 0.15, 0.3, 10), '#3fb8af', { p: [0.9, 1.11, -0.2] }).s(sph(0.22, 8, 5), '#ff8fa0', { p: [0.2, 1.15, -0.3] });
    for (let i = 0; i < 6; i++) k.s(cyl(0.01, 0.01, 0.3, 3), '#e8eef4', { p: [0.2 + Math.cos(i) * 0.12, 1.32, -0.3 + Math.sin(i) * 0.12], r: [Math.sin(i) * 0.5, 0, Math.cos(i) * 0.5] });
  } else if (world === 'clay') {
    k.s(sph(1.2, 10, 7), '#b55a35', { p: [0, 1.0, 0], s: [1, 1.1, 1] }).s(cyl(0.4, 0.5, 0.8, 8), '#a0522d', { p: [0, 2.2, 0] }).s(box(0.9, 0.7, 0.3), '#2a1a14', { p: [0, 0.6, 1.1] }).g(box(0.7, 0.5, 0.1), '#ff8a3d', { p: [0, 0.58, 1.22] });
    k.s(box(1.2, 0.8, 0.8), '#c86440', { p: [1.9, 0.4, 0.4] }).s(cyl(0.5, 0.5, 0.1, 12), '#8f4526', { p: [1.9, 0.85, 0.4] }).s(cyl(0.25, 0.2, 0.3, 10), '#d9734e', { p: [1.9, 1.05, 0.4] });
  } else {
    k.s(box(2.2, 0.1, 1.1), '#7a5a3e', { p: [0, 0.95, 0], r: [-0.2, 0, 0] }); for (const [x, z] of [[-1.0, -0.4], [1.0, -0.4], [-1.0, 0.4], [1.0, 0.4]]) k.s(box(0.1, 0.95, 0.1), '#5a3d2c', { p: [x, 0.47, z] });
    k.s(box(1.0, 0.04, 0.7), '#fbfaf5', { p: [-0.3, 1.02, 0.05], r: [-0.2, 0, 0] }).s(cyl(0.12, 0.14, 0.2, 8), '#1d1636', { p: [0.6, 1.1, -0.1] }).s(cyl(0.012, 0.012, 0.5, 3), '#ffd23f', { p: [0.65, 1.3, -0.1], r: [0, 0, -0.4] }).g(oct(0.08), '#7b5cff', { p: [0.8, 1.55, -0.1] });
  }
  return k.done();
}

// ---------- where things to mine are ----------
const pickW = (r, table) => { let w = r(), last = null; for (const [id, p] of table) { last = id; if (w < p) return id; w -= p; } return last; };
const WALL = {
  mine: [['fd-copper', 0.34], ['fd-iron', 0.3], ['fd-silver', 0.14], ['fd-gold', 0.08], ['fd-glowstone', 0.14]], stone: [['fd-quartz', 0.34], ['fd-amethyst', 0.3], ['fd-glowstone', 0.22], ['fd-iron', 0.14]],
  ice: [['fd-frost', 0.5], ['fd-quartz', 0.32], ['fd-silver', 0.18]], root: [['fd-quartz', 0.5], ['fd-glowstone', 0.5]], fabric: [['fd-spool', 0.5], ['fd-sequin', 0.3], ['fd-button', 0.2]],
  clay: [['fd-ember', 0.4], ['fd-glaze', 0.4], ['fd-clay', 0.2]], books: [['fd-graphite', 0.45], ['fd-inkstone', 0.35], ['fd-pigment', 0.2]],
};
const FLOOR = { mine: ['fd-coin', 'fd-clawstone', 'fd-shell', 'fd-stone'], stone: ['fd-figure', 'fd-feather', 'fd-shell', 'fd-stone'], ice: ['fd-feather', 'fd-shell'], root: ['fd-figure', 'fd-shell'], fabric: ['fd-button', 'fd-felt'], clay: ['fd-clay'], books: ['fd-pigment'] };
const OUT = {
  region: [['fd-stone', [7, 4, 3, 2, 8, 10, 5, 6], 46], ['fd-seaglass', 'shore', 16], ['fd-salt', [9], 12], ['fd-copper', [7, 4], 16], ['fd-iron', [7], 9], ['fd-quartz', [2, 7], 10], ['fd-amethyst', [4, 7], 9], ['fd-frost', [2], 8], ['fd-gold', [7], 2], ['fd-feather', [2, 7], 4]],
  fabric: [['fd-felt', [1, 2, 3, 4], 22], ['fd-button', [1, 2, 3, 4], 9], ['fd-spool', [6], 9], ['fd-sequin', [6], 4]],
  clay: [['fd-clay', [1], 20], ['fd-glaze', [4, 1], 10], ['fd-ember', [3], 5]],
  artists: [['fd-pigment', [2], 18], ['fd-graphite', [3], 10], ['fd-inkstone', [4], 8]],
};
export function placeNodes(world, g, tun, L) {
  const r = rng(7171 + world.length * 13), nodes = [];
  const add = (id, x, z, o = {}) => nodes.push({ id, x, z, y: o.y ?? heightAt(x, z), yaw: o.yaw ?? r() * 6.283, s: o.s ?? 0.85 + r() * 0.35, wall: !!o.wall, key: world + ':' + nodes.length });
  // tunnels: veins in the walls, finds on the floor
  if (tun) for (const T of tun.tunnels) {
    const W = (s, d, y) => [T.a[0] + T.ux * s + T.nx * d, T.floor(s) + y, T.a[1] + T.uz * s + T.nz * d];
    for (let s = T.sIn + 3, n = 0; s < T.sOut - 2; s += 4.2 + r() * 2.5, n++) {
      const sd = n % 2 ? 1 : -1, p = W(s, sd * (T.half - 0.2), 0.35 + r() * 1.3), id = pickW(r, WALL[T.style] || WALL.stone);
      add(id, p[0], p[2], { y: p[1], yaw: T.yaw + (sd > 0 ? -Math.PI / 2 : Math.PI / 2), s: 0.8 + r() * 0.3, wall: true });
    }
    const fl = FLOOR[T.style] || FLOOR.stone; for (let i = 0; i < 3; i++) { const s = T.sIn + 3 + r() * (T.sOut - T.sIn - 6), d = (r() - 0.5) * (T.half - 0.8) * 2, p = W(s, d, 0); add(fl[i % fl.length], p[0], p[2], { y: p[1] + 0.02 }); }
  }
  // out in the open
  for (const [id, where, n] of OUT[world] || []) for (const [x, z] of pickSpots(where, world === 'region' ? Math.round(n * GROWK.mob) : n, r, 9, (q) => heightAt(q[0], q[1]) > (where === 'shore' ? 0.15 : 0.6) && (where === 'shore' ? heightAt(q[0], q[1]) < 1.0 : true))) add(id, x, z);
  if (world === 'region' && L) {
    for (const gz of L.geysers || []) for (let i = 0; i < 2; i++) { const a = r() * 6.283, x = gz[0] + Math.cos(a) * (4 + r() * 4), z = gz[1] + Math.sin(a) * (4 + r() * 4); if (heightAt(x, z) > 0.4 && !cutAt(x, z)) add('fd-obsidian', x, z); }
    for (const ru of [L.ruins].filter(Boolean)) for (const [i, id] of ['fd-coin', 'fd-figure', 'fd-coin'].entries()) { const a = i * 2.1 + r(), x = ru[0] + Math.cos(a) * 6, z = ru[1] + Math.sin(a) * 6; if (heightAt(x, z) > 0.4) add(id, x, z); }
  }
  return nodes;
}

// One instanced mesh per kind of find; a node that has been mined shrinks away until it grows back.
export function buildNodes(scene, nodes) {
  const by = {}, dm = new THREE.Object3D();
  nodes.forEach((n, i) => (by[n.id] ||= []).push(n));
  const groups = [];
  for (const id in by) {
    const set = findModel(id); if (!set) continue;
    const list = by[id], meshes = meshesFor(set, scene, list.length);
    list.forEach((n, j) => { n.mi = j; n.meshes = meshes; dm.position.set(n.x, n.y - (n.wall ? 0 : 0.05), n.z); dm.rotation.set(n.wall ? -Math.PI / 2 + 0.2 : 0, n.yaw, 0, 'YXZ'); dm.scale.setScalar(n.s * (FINDS.find((f) => f.id === id).tier >= 1 ? 1.15 : 1.25)); dm.updateMatrix(); n.matrix = dm.matrix.clone(); for (const m of meshes) m.setMatrixAt(j, n.matrix); });
    groups.push({ id, list, meshes });
  }
  return { groups, nodes };
}
const ZERO = new THREE.Matrix4().makeScale(0, 0, 0);
export function showNode(n, on) { for (const m of n.meshes) { m.setMatrixAt(n.mi, on ? n.matrix : ZERO); m.instanceMatrix.needsUpdate = true; } }

// Chips that fly when you strike.
export function makeChips(scene) {
  const mesh = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(0.06), new THREE.MeshLambertMaterial(), 24); mesh.frustumCulled = false; scene.add(mesh);
  const ps = []; const C = new THREE.Color(); for (let i = 0; i < 24; i++) { ps.push({ t: 9, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0 }); mesh.setColorAt(i, C.set('#ffffff')); }
  return { mesh, ps, next: 0 };
}
export function burst(ch, x, y, z, col) {
  const C = new THREE.Color(col);
  for (let k = 0; k < 6; k++) { const i = ch.next++ % ch.ps.length, p = ch.ps[i]; p.t = 0; p.x = x; p.y = y; p.z = z; const a = Math.random() * 6.283; p.vx = Math.cos(a) * (1 + Math.random() * 2); p.vz = Math.sin(a) * (1 + Math.random() * 2); p.vy = 2 + Math.random() * 2.5; ch.mesh.setColorAt(i, C); }
  ch.mesh.instanceColor.needsUpdate = true;
}
const dmc = new THREE.Object3D();
export function updateChips(ch, dt) {
  ch.ps.forEach((p, i) => { if (p.t < 1.2) { p.t += dt; p.vy -= 9 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; dmc.position.set(p.x, p.y, p.z); dmc.rotation.set(p.t * 7, p.t * 5, 0); dmc.scale.setScalar(Math.max(0, 1 - p.t / 1.2)); } else dmc.scale.setScalar(0); dmc.updateMatrix(); ch.mesh.setMatrixAt(i, dmc.matrix); });
  ch.mesh.instanceMatrix.needsUpdate = true;
}
// Soft pillars over things to mine, when you carry the prospector's lens.
const GLINT_MAT = new THREE.MeshBasicMaterial({ color: '#c8f7ff', transparent: true, opacity: 0.42, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, toneMapped: false });
export function makeGlints(scene, nodes) {
  const geo = new THREE.CylinderGeometry(0.25, 0.4, 14, 6, 1, true); geo.translate(0, 7, 0);
  const mesh = new THREE.InstancedMesh(geo, GLINT_MAT, Math.max(1, nodes.length)); mesh.frustumCulled = false; mesh.visible = false; scene.add(mesh); return { mesh };
}
const dmg = new THREE.Object3D();
export function updateGlints(gl, nodes, P, on, avail) {
  gl.mesh.visible = on; if (!on) return;
  nodes.forEach((n, i) => { const d = Math.hypot(n.x - P.x, n.z - P.z); if (avail(n) && d < 70 && d > 3) { dmg.position.set(n.x, n.y, n.z); dmg.scale.set(1, n.wall ? 0.25 : 1, 1); } else dmg.scale.setScalar(0); dmg.updateMatrix(); gl.mesh.setMatrixAt(i, dmg.matrix); });
  gl.mesh.instanceMatrix.needsUpdate = true;
}
