// Insects: small lives that gather around wherever you walk. Each kind keeps a few homes near you,
// moves them along as you travel, and can be sketched once into the notebook.
// All of their looks and habits are game proposals; the tide insects' name comes from her bestiary.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Kit, ico, dode, oct, cyl, cone, box, tor, sph } from './models.js';
import { heightAt, zoneAt, G, cutAt } from './engine.js';
import { MAT } from './world.js';

const EYE = '#16131c', PATCH = ['#ff8fa0', '#f5c65a', '#4fc1b5', '#c2a8f0', '#a8e6cf', '#ff7b8a'];
const flatWing = (k, col, w, l, x, z, rz = 0, ry = 0, sides = 3) => k.s(cyl(1, 1, 0.012, sides), col, { p: [x, 0, z], s: [w, 1, l], r: [0, ry, rz], v: 0.08 });

// ---------- models: a body, and the right wing (the left is its mirror) ----------
const M = {
  butterfly: () => {
    const b = new Kit().s(cyl(0.022, 0.016, 0.24, 5), '#2a2433', { r: [Math.PI / 2, 0, 0] }).s(sph(0.035, 5, 4), '#2a2433', { p: [0, 0.01, 0.13] }).s(cyl(0.004, 0.004, 0.12, 3), '#2a2433', { p: [0.03, 0.05, 0.18], r: [0.9, 0, -0.4] }).s(cyl(0.004, 0.004, 0.12, 3), '#2a2433', { p: [-0.03, 0.05, 0.18], r: [0.9, 0, 0.4] });
    const w = new Kit(); flatWing(w, '#ffffff', 0.15, 0.11, 0.14, 0.05, 0, 0.3, 5); flatWing(w, '#f2f2f2', 0.1, 0.08, 0.1, -0.07, 0, -0.4, 5); w.s(sph(0.025, 4, 3), '#2a2433', { p: [0.19, 0.008, 0.07], s: [1, 0.3, 1] }); w.s(box(0.2, 0.014, 0.012), '#2a2433', { p: [0.14, 0.004, 0.13], r: [0, 0.3, 0] });
    return { b, w };
  },
  moth: () => {
    const b = new Kit().s(ico(0.05), '#b8ab98', { s: [0.8, 0.8, 1.8], j: 0.01 }).s(sph(0.03, 5, 4), '#a89a86', { p: [0, 0.01, 0.1] }).s(cone(0.03, 0.08, 3), '#d8cfbf', { p: [0.025, 0.04, 0.14], r: [0.8, 0, -0.3], s: [1, 1, 0.2] }).s(cone(0.03, 0.08, 3), '#d8cfbf', { p: [-0.025, 0.04, 0.14], r: [0.8, 0, 0.3], s: [1, 1, 0.2] });
    const w = new Kit(); flatWing(w, '#ffffff', 0.17, 0.1, 0.13, 0.02, 0, 0.15, 4); w.s(box(0.15, 0.014, 0.02), '#8a7e6c', { p: [0.13, 0.004, -0.02], r: [0, 0.15, 0] });
    return { b, w };
  },
  bee: () => {
    const b = new Kit().s(ico(0.08, 1), '#ffd23f', { s: [0.95, 0.9, 1.25], j: 0.006 }).s(tor(0.075, 0.018, 8, 3), '#1d1822', { r: [0, 0, 0], p: [0, 0, -0.02] }).s(tor(0.06, 0.016, 8, 3), '#1d1822', { p: [0, 0, -0.07] }).s(sph(0.05, 6, 4), '#1d1822', { p: [0, 0.01, 0.1] }).s(cone(0.015, 0.05, 3), '#1d1822', { p: [0, 0, -0.12], r: [-Math.PI / 2, 0, 0] });
    const w = new Kit(); flatWing(w, '#e8f4ff', 0.08, 0.045, 0.07, 0.01, 0.25, 0.3, 5);
    return { b, w };
  },
  dragonfly: () => {
    const b = new Kit().s(cyl(0.022, 0.012, 0.5, 5), '#ffffff', { p: [0, 0, -0.18], r: [Math.PI / 2, 0, 0] }).s(ico(0.04), '#ffffff', { p: [0, 0.005, 0.08], s: [1, 0.9, 1.3] }).s(sph(0.032, 5, 4), '#2a2433', { p: [0.025, 0.02, 0.14] }).s(sph(0.032, 5, 4), '#2a2433', { p: [-0.025, 0.02, 0.14] });
    for (let i = 0; i < 6; i++) b.s(tor(0.019 - i * 0.0012, 0.004, 6, 3), '#2a2433', { p: [0, 0, -0.02 - i * 0.065] });
    const w = new Kit(); flatWing(w, '#dff3ff', 0.2, 0.035, 0.2, 0.09, 0, 0.12, 6); flatWing(w, '#dff3ff', 0.18, 0.035, 0.18, 0.02, 0, -0.12, 6);
    return { b, w };
  },
  ladybird: () => {
    const b = new Kit().s(sph(0.09, 8, 5), '#e8352e', { p: [0, 0.03, 0], s: [1, 0.62, 1.15] }).s(sph(0.045, 6, 4), '#1d1822', { p: [0, 0.025, 0.09], s: [1.1, 0.7, 0.8] }).s(box(0.006, 0.02, 0.2), '#1d1822', { p: [0, 0.085, 0] });
    for (const [x, z] of [[0.04, 0.03], [-0.04, 0.03], [0.05, -0.04], [-0.05, -0.04], [0, -0.07]]) b.s(sph(0.018, 4, 3), '#1d1822', { p: [x, 0.075, z], s: [1, 0.5, 1] });
    for (const sx of [-1, 1]) for (const z of [-0.04, 0, 0.04]) b.s(cyl(0.004, 0.004, 0.06, 3), '#1d1822', { p: [sx * 0.08, 0.005, z], r: [0, 0, sx * 1.2] });
    return { b, w: null };
  },
  ant: () => {
    const b = new Kit().s(sph(0.035, 5, 4), '#3a2418', { p: [0, 0.035, 0.06] }).s(sph(0.028, 5, 4), '#3a2418', { p: [0, 0.035, 0.005] }).s(sph(0.045, 5, 4), '#2a1810', { p: [0, 0.04, -0.06], s: [1, 0.9, 1.2] });
    for (const sx of [-1, 1]) for (const z of [-0.02, 0.005, 0.03]) b.s(cyl(0.004, 0.004, 0.07, 3), '#2a1810', { p: [sx * 0.035, 0.02, z], r: [0, 0, sx * 1.0] });
    b.s(cyl(0.003, 0.003, 0.05, 3), '#2a1810', { p: [0.015, 0.06, 0.1], r: [0.9, 0, -0.4] }).s(cyl(0.003, 0.003, 0.05, 3), '#2a1810', { p: [-0.015, 0.06, 0.1], r: [0.9, 0, 0.4] });
    return { b, w: null };
  },
  hopper: () => {
    const b = new Kit().s(cyl(0.04, 0.03, 0.3, 5), '#ffffff', { p: [0, 0.07, 0], r: [Math.PI / 2, 0, 0] }).s(ico(0.045), '#ffffff', { p: [0, 0.08, 0.16], s: [1, 1.1, 1] }).s(sph(0.015, 4, 3), EYE, { p: [0.03, 0.1, 0.18] }).s(sph(0.015, 4, 3), EYE, { p: [-0.03, 0.1, 0.18] });
    for (const sx of [-1, 1]) b.s(cyl(0.012, 0.008, 0.22, 4), '#e8e8e8', { p: [sx * 0.05, 0.12, -0.04], r: [-1.1, 0, sx * 0.2] }).s(cyl(0.008, 0.006, 0.2, 3), '#e8e8e8', { p: [sx * 0.06, 0.06, -0.11], r: [0.5, 0, sx * 0.3] }).s(cyl(0.004, 0.004, 0.08, 3), '#d0d0d0', { p: [sx * 0.04, 0.03, 0.07], r: [0, 0, sx * 1.1] }).s(cyl(0.003, 0.003, 0.16, 3), '#d0d0d0', { p: [sx * 0.025, 0.14, 0.24], r: [0.7, 0, -sx * 0.3] });
    const w = new Kit(); flatWing(w, '#e8e0c8', 0.04, 0.13, 0.03, -0.04, 0, 0, 4);
    return { b, w, wy: 0.11 };
  },
  speck: () => ({ b: new Kit().s(oct(0.06), '#ffffff', { s: [0.8, 0.7, 1.2] }), w: (() => { const w = new Kit(); flatWing(w, '#ffffff', 0.05, 0.025, 0.04, 0, 0, 0, 4); return w; })() }),
  spider: () => {
    const b = new Kit().s(sph(0.07, 6, 4), '#ffffff', { p: [0, 0, -0.06], s: [1, 0.9, 1.15] }).s(sph(0.04, 5, 4), '#3a3440', { p: [0, 0, 0.04] }).s(sph(0.02, 4, 3), '#f5c65a', { p: [0, 0.05, -0.07] });
    for (const sx of [-1, 1]) for (let i = 0; i < 4; i++) { const a = -0.6 + i * 0.4; b.s(cyl(0.005, 0.005, 0.16, 3), '#2a2433', { p: [sx * 0.07, 0.02, 0.04 + Math.sin(a) * 0.05], r: [0, a * sx, sx * 1.15] }); }
    return { b, w: null };
  },
  snail: () => {
    const b = new Kit().s(cyl(0.03, 0.05, 0.28, 6), '#b9a68a', { p: [0, 0.035, 0.02], r: [Math.PI / 2, 0, 0], s: [1, 1, 0.8] }).s(sph(0.035, 5, 4), '#b9a68a', { p: [0, 0.045, 0.15] }).s(cyl(0.006, 0.006, 0.08, 3), '#b9a68a', { p: [0.02, 0.08, 0.15], r: [0.5, 0, -0.2] }).s(cyl(0.006, 0.006, 0.08, 3), '#b9a68a', { p: [-0.02, 0.08, 0.15], r: [0.5, 0, 0.2] });
    b.s(tor(0.07, 0.035, 10, 5), '#ffffff', { p: [0, 0.11, -0.03], r: [0, Math.PI / 2, 0] }).s(tor(0.035, 0.022, 8, 4), '#e8e8e8', { p: [0.012, 0.115, -0.03], r: [0, Math.PI / 2, 0] }).s(sph(0.02, 5, 3), '#d8d8d8', { p: [0.02, 0.115, -0.03] });
    return { b, w: null };
  },
  feltmoth: () => {
    const b = new Kit().s(box(0.05, 0.05, 0.22), '#fff4e0', { v: 0.05 }).s(box(0.06, 0.06, 0.06), '#fffaf0', { p: [0, 0.01, 0.12] }).s(box(0.01, 0.01, 0.08), '#2a2433', { p: [0.02, 0.04, 0.17], r: [0.8, 0, 0] }).s(box(0.01, 0.01, 0.08), '#2a2433', { p: [-0.02, 0.04, 0.17], r: [0.8, 0, 0] });
    const w = new Kit().s(box(0.2, 0.02, 0.15), '#ffffff', { p: [0.12, 0, 0.02], r: [0, 0.2, 0], v: 0.04 }).s(box(0.18, 0.024, 0.012), '#fffaf0', { p: [0.12, 0.004, 0.02], r: [0, 0.2, 0] }).s(box(0.012, 0.024, 0.13), '#fffaf0', { p: [0.12, 0.004, 0.02], r: [0, 0.2, 0] });
    return { b, w };
  },
  button: () => {
    const b = new Kit().s(cyl(0.11, 0.11, 0.05, 12), '#ffffff', { p: [0, 0.05, 0], v: 0.05 }).s(sph(0.035, 5, 3), '#2a2433', { p: [0, 0.035, 0.11] });
    for (const [x, z] of [[0.03, 0.03], [-0.03, 0.03], [0.03, -0.03], [-0.03, -0.03]]) b.s(cyl(0.014, 0.014, 0.055, 6), '#2a2433', { p: [x, 0.052, z] });
    for (const sx of [-1, 1]) for (const z of [-0.05, 0, 0.05]) b.s(cyl(0.004, 0.004, 0.07, 3), '#2a2433', { p: [sx * 0.11, 0.02, z], r: [0, 0, sx * 1.2] });
    return { b, w: null };
  },
  wasp: () => {
    const b = new Kit().s(sph(0.03, 5, 4), '#1d1a2e', { p: [0, 0, 0.09] }).s(sph(0.03, 5, 4), '#1d1a2e', { p: [0, 0, 0.04] }).s(cyl(0.006, 0.006, 0.08, 3), '#1d1a2e', { p: [0, 0, -0.02], r: [Math.PI / 2, 0, 0] }).s(sph(0.04, 6, 4), '#28264a', { p: [0, -0.005, -0.1], s: [0.9, 0.9, 1.5] });
    for (const sx of [-1, 1]) for (const z of [0.02, 0.05, 0.08]) b.s(cyl(0.004, 0.004, 0.1, 3), '#ff8a3d', { p: [sx * 0.03, -0.03, z], r: [0, 0, sx * 0.9] });
    const w = new Kit(); flatWing(w, '#4a4660', 0.11, 0.03, 0.09, 0.0, 0.15, 0.25, 5);
    return { b, w };
  },
  cricket: () => {
    const m = M.hopper(); m.b.s(cyl(0.032, 0.024, 0.22, 5), '#ffffff', { p: [0, 0.06, -0.01], r: [Math.PI / 2, 0, 0] }); m.g = new Kit().g(sph(0.03, 5, 3), '#ff8a3d', { p: [0, 0.045, -0.07], s: [1, 0.7, 1.6] }); return m;
  },
  shard: () => {
    const b = new Kit().s(cyl(0.02, 0.014, 0.22, 5), '#a0522d', { r: [Math.PI / 2, 0, 0] }).s(sph(0.03, 5, 4), '#8f4526', { p: [0, 0, 0.12] });
    const w = new Kit().s(oct(0.1), '#ffffff', { p: [0.12, 0, 0.03], s: [1.3, 0.12, 1], r: [0, 0.5, 0], v: 0.2 }).s(oct(0.07), '#f2f2f2', { p: [0.09, 0, -0.07], s: [1.2, 0.12, 1], r: [0, -0.4, 0], v: 0.2 });
    return { b, w };
  },
  paperfly: () => {
    const b = new Kit().s(cyl(0.012, 0.012, 0.24, 6), '#ffd23f', { r: [Math.PI / 2, 0, 0] }).s(cone(0.012, 0.05, 6), '#2a2a2a', { p: [0, 0, 0.14], r: [Math.PI / 2, 0, 0] });
    const w = new Kit().s(cone(0.12, 0.24, 3), '#fbfaf5', { p: [0.12, 0, 0.0], r: [0, 0, -Math.PI / 2], s: [1, 1, 0.06], v: 0.15 }).s(box(0.16, 0.012, 0.008), '#3a3450', { p: [0.13, 0.008, 0.02] }).s(box(0.12, 0.012, 0.008), '#3a3450', { p: [0.12, 0.008, -0.02] });
    return { b, w };
  },
  comma: () => {
    const b = new Kit().s(sph(0.07, 7, 5), '#15121c', { p: [0, 0.07, 0.04] }).s(cone(0.045, 0.14, 6), '#15121c', { p: [0.02, 0.05, -0.06], r: [-1.9, 0, 0.5] }).s(sph(0.055, 6, 4), '#15121c', { p: [0, 0.055, -0.22] });
    for (const sx of [-1, 1]) for (const z of [0.0, 0.07]) b.s(cyl(0.004, 0.004, 0.06, 3), '#15121c', { p: [sx * 0.06, 0.02, z], r: [0, 0, sx * 1.2] });
    return { b, w: null };
  },
};
// ---------- homes that come along with you ----------
const ANTHILL = () => { const k = new Kit().s(cone(0.55, 0.45, 8), '#7a5a3e', { p: [0, 0.2, 0], j: 0.06 }).s(cone(0.3, 0.3, 7), '#8a6a4a', { p: [0.05, 0.42, 0], j: 0.04 }); for (let i = 0; i < 8; i++) k.s(cyl(0.008, 0.008, 0.3, 3), '#5a4030', { p: [Math.cos(i) * 0.25, 0.3, Math.sin(i) * 0.25], r: [Math.cos(i * 2) * 0.8, 0, Math.sin(i * 2) * 0.8] }); return k.done(); };
const NEST = () => { const k = new Kit(); for (let i = 0; i < 6; i++) { const h = 0.35 + (i % 3) * 0.12; k.s(cyl(0.06, 0.07, h, 6), i % 2 ? '#b8643a' : '#c87448', { p: [(i - 2.5) * 0.11, h / 2, (i % 2) * 0.05], j: 0.01 }).s(cyl(0.03, 0.03, 0.02, 6), '#3a2418', { p: [(i - 2.5) * 0.11, h + 0.005, (i % 2) * 0.05] }); } return k.done(); };
// a wheel of thread: spokes and rings, standing up, with two anchors
function WEB() {
  const k = new Kit(), R = 0.95;
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; k.s(box(R, 0.008, 0.008), '#ffffff', { p: [Math.cos(a) * R / 2, Math.sin(a) * R / 2, 0], r: [0, 0, a], v: 0 }); }
  for (let ring = 1; ring <= 5; ring++) { const rr = R * ring / 5.4; for (let i = 0; i < 10; i++) { const a0 = i / 10 * Math.PI * 2, a1 = (i + 1) / 10 * Math.PI * 2, x0 = Math.cos(a0) * rr, y0 = Math.sin(a0) * rr, x1 = Math.cos(a1) * rr, y1 = Math.sin(a1) * rr; k.s(box(Math.hypot(x1 - x0, y1 - y0) + 0.01, 0.007, 0.007), '#ffffff', { p: [(x0 + x1) / 2, (y0 + y1) / 2, 0], r: [0, 0, Math.atan2(y1 - y0, x1 - x0)], v: 0 }); } }
  k.s(box(0.7, 0.008, 0.008), '#ffffff', { p: [-R - 0.3, 0.2, 0], r: [0, 0, 0.3], v: 0 }).s(box(0.008, 1.2, 0.008), '#ffffff', { p: [0.2, -R - 0.55, 0], r: [0, 0, 0.15], v: 0 });
  return k.done();
}

// ---------- kinds ----------
const K = {
  'in-tide': { world: 'region', beh: 'swarm', when: 'tide', homes: 3, per: 34, model: 'speck', size: 1.4, tint: '#2a2d3a', flap: [70, 0.6, 0.1], water: true, lift: [1.0, 3.0] },
  'in-butterfly': { world: 'region', beh: 'flutter', when: 'day', homes: 7, per: 3, model: 'butterfly', size: 2.1, zones: [10, 6, 5], colors: ['#ff8a3d', '#ffd23f', '#7dd8ff', '#ff6f9c', '#b388ff', '#ffffff', '#7dff9a'], flap: [15, 0.95, 0.2] },
  'in-bumblebee': { world: 'region', beh: 'hover', when: 'day', homes: 6, per: 3, model: 'bee', size: 2.0, zones: [10, 6], flap: [60, 0.35, 0.35], buzz: true },
  'in-dragonfly': { world: 'region', beh: 'dart', when: 'day', homes: 4, per: 2, model: 'dragonfly', size: 2.1, zones: [5, 6, 10, 8, 3], shore: true, colors: ['#3fd0c9', '#4a7bff', '#ff4f6d', '#7bd389', '#ffd23f'], flap: [42, 0.4, 0.05] },
  'in-ladybird': { world: 'region', beh: 'crawl', when: 'any', homes: 6, per: 2, model: 'ladybird', size: 2.2, zones: [8, 10, 3], speed: 0.3 },
  'in-ant': { world: 'region', beh: 'trail', when: 'day', homes: 3, per: 18, model: 'ant', size: 2.1, zones: [8, 3], prop: ANTHILL, speed: 0.75 },
  'in-moth': { world: 'region', beh: 'moth', when: 'night', homes: 6, per: 3, model: 'moth', size: 1.9, colors: ['#efe6d0', '#d8cfbf', '#f4efe2', '#cfc2b0', '#e8d8f0'], flap: [22, 0.8, 0.25] },
  'in-grasshopper': { world: 'region', beh: 'hop', when: 'day', homes: 5, per: 4, model: 'hopper', size: 2.1, zones: [4, 10], colors: ['#7bd389', '#9cc84a', '#c9b44a', '#6fbf5a'], flap: [40, 0.9, 0.0] },
  'in-glowworm': { world: 'region', beh: 'glow' },
  'in-snowflea': { world: 'region', beh: 'hop', when: 'day', homes: 4, per: 9, model: 'speck', size: 1.4, tint: '#2a2433', zones: [2], small: true, flap: [40, 0.5, 0] },
  'in-brinefly': { world: 'region', beh: 'swarm', when: 'day', homes: 3, per: 28, model: 'speck', size: 1.2, tint: '#3a3a30', zones: [9], seep: true, lift: [0.4, 1.4], flap: [70, 0.6, 0.1] },
  'in-spider': { world: 'region', beh: 'web', when: 'any', homes: 5, per: 1, model: 'spider', size: 1.8, zones: [3, 8], tint: '#c8a24a' },
  'in-snail': { world: 'region', beh: 'crawl', when: 'any', homes: 5, per: 2, model: 'snail', size: 2.3, zones: [8, 5], speed: 0.07, colors: ['#c98c4a', '#e0b070', '#b07050', '#d8c090', '#a8846a'] },
  'in-feltmoth': { world: 'fabric', beh: 'flutter', when: 'day', homes: 6, per: 3, model: 'feltmoth', size: 2.0, zones: [1, 2, 3, 4], colors: PATCH, flap: [13, 0.9, 0.2] },
  'in-buttonbeetle': { world: 'fabric', beh: 'crawl', when: 'any', homes: 6, per: 3, model: 'button', size: 2.0, zones: [1, 2, 3, 4, 5], speed: 0.35, colors: ['#f5c65a', '#ff5d8f', '#4fc1b5', '#c2a8f0', '#ffffff', '#3a6fd8'] },
  'in-threadspider': { world: 'fabric', beh: 'web', when: 'any', homes: 4, per: 1, model: 'spider', size: 1.8, zones: [1, 2, 3, 4], colors: PATCH, webColors: PATCH },
  'in-mudwasp': { world: 'clay', beh: 'hover', when: 'day', homes: 4, per: 3, model: 'wasp', size: 2.0, zones: [2, 1], prop: NEST, flap: [55, 0.4, 0.3] },
  'in-kilncricket': { world: 'clay', beh: 'hop', when: 'any', homes: 5, per: 4, model: 'cricket', size: 2.1, zones: [1, 2], colors: ['#c86440', '#a0522d', '#d9734e'], flap: [40, 0.9, 0] },
  'in-shardbutterfly': { world: 'clay', beh: 'flutter', when: 'day', homes: 5, per: 3, model: 'shard', size: 2.1, zones: [4, 1], colors: ['#26c2b0', '#3fa6d8', '#7bd389', '#ffd23f', '#e8f4ff'], flap: [12, 0.85, 0.2] },
  'in-inkfly': { world: 'artists', beh: 'swarm', when: 'any', homes: 3, per: 28, model: 'speck', size: 1.4, tint: '#1d1636', zones: [4, 1], water: true, lift: [0.8, 2.4], flap: [70, 0.6, 0.1] },
  'in-paperbutterfly': { world: 'artists', beh: 'flutter', when: 'day', homes: 6, per: 3, model: 'paperfly', size: 2.1, zones: [1, 2], flap: [11, 0.9, 0.25] },
  'in-commabug': { world: 'artists', beh: 'trail', when: 'any', homes: 3, per: 10, model: 'comma', size: 1.9, zones: [1, 3], speed: 0.5 },
};
const active = (when, hour) => when === 'any' ? true : when === 'day' ? hour > 6.3 && hour < 19.2 : when === 'night' ? hour < 5.6 || hour > 19.4 : (hour > 15.5 && hour < 21) || (hour > 4.5 && hour < 7.5);

// One geometry per kind with a per-vertex 'wing' (0 body, 1 right, -1 left) for the flapping shader.
const GEOS = {};
function geoFor(model) {
  if (GEOS[model]) return GEOS[model];
  const m = M[model](), body = m.b.done();
  const parts = [], mark = (g, v) => { g.setAttribute('wing', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count).fill(v), 1)); return g; };
  if (body.solid) parts.push(mark(body.solid, 0));
  if (m.w) {
    const w = m.w.done().solid; if (m.wy) w.translate(0, m.wy, 0);
    const l = w.clone(); l.scale(-1, 1, 1); const P = l.attributes.position, Cc = l.attributes.color, N = l.attributes.normal;
    for (let i = 0; i < P.count; i += 3) for (const A of [P, Cc, N]) for (let c = 0; c < A.itemSize; c++) { const t = A.array[(i + 1) * A.itemSize + c]; A.array[(i + 1) * A.itemSize + c] = A.array[(i + 2) * A.itemSize + c]; A.array[(i + 2) * A.itemSize + c] = t; }
    parts.push(mark(w, 1), mark(l, -1));
  }
  const solid = mergeGeometries(parts); solid.computeBoundingSphere();
  const glow = m.g ? m.g.done().glow : null;
  return (GEOS[model] = { solid, glow, wy: m.wy || 0 });
}
const FLAP = { uTime: { value: 0 } };
function flapMaterial(f) {
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true }), u = { uFlap: { value: new THREE.Vector3(...f) } };
  mat.customProgramCacheKey = () => 'insect-flap';
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uTime = FLAP.uTime; sh.uniforms.uFlap = u.uFlap;
    sh.vertexShader = 'attribute float wing; attribute float iWing; uniform float uTime; uniform vec3 uFlap;\n' + sh.vertexShader
      .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
  float fph = 0.0;
#ifdef USE_INSTANCING
  fph = instanceMatrix[3][0] * 3.1 + instanceMatrix[3][2] * 1.7;
#endif
  float fa = wing * (sin(uTime * uFlap.x + fph) * uFlap.y * iWing + uFlap.z);
  float fc = cos(fa), fs = sin(fa);
  objectNormal.xy = vec2(objectNormal.x * fc - objectNormal.y * fs, objectNormal.x * fs + objectNormal.y * fc);`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
  transformed.xy = vec2(transformed.x * fc - transformed.y * fs, transformed.x * fs + transformed.y * fc);`);
  };
  return mat;
}
// notebook picture for each kind
export function insectThumb(id) {
  const k = K[id]; if (!k) return null;
  if (k.beh === 'glow') { const t = new Kit().s(dode(0.9), '#5f5866', { p: [0, 0.6, -0.4], s: [1.6, 0.45, 1.0], j: 0.2 }); for (let i = 0; i < 12; i++) { const x = Math.cos(i * 2.4) * (0.15 + (i % 4) * 0.2), z = 0.1 + (i % 3) * 0.18, l = 0.25 + (i % 5) * 0.12; t.s(cyl(0.006, 0.006, l, 3), '#c8fff8', { p: [x, 0.42 - l / 2, z] }).g(sph(0.045, 5, 4), i % 4 ? '#7dfff0' : '#b6ff9a', { p: [x, 0.42 - l, z] }); } return t.done(); }
  const g = geoFor(k.model), col = new THREE.Color(k.tint || (k.colors ? k.colors[0] : '#ffffff'));
  const one = (m) => { const c = g.solid.clone(); c.deleteAttribute('wing'); const a = c.attributes.color; for (let i = 0; i < a.count; i++) a.setXYZ(i, a.getX(i) * col.r, a.getY(i) * col.g, a.getZ(i) * col.b); c.applyMatrix4(m); return c; };
  const mats = [];
  if (k.beh === 'swarm') for (let i = 0; i < 9; i++) mats.push(new THREE.Matrix4().makeRotationY(i).setPosition(Math.cos(i * 2.4) * 0.22, Math.sin(i * 1.3) * 0.12, Math.sin(i * 2.4) * 0.22));
  else if (k.beh === 'trail') for (let i = 0; i < 4; i++) mats.push(new THREE.Matrix4().setPosition((i % 2) * 0.05, 0, -i * 0.3));
  else mats.push(new THREE.Matrix4());
  const out = { solid: mergeGeometries(mats.map(one)) };
  if (k.beh === 'web') { const w = WEB(); w.solid.applyMatrix4(new THREE.Matrix4().makeScale(0.5, 0.5, 0.5).setPosition(0, 0.2, -0.1)); out.solid = mergeGeometries([out.solid, w.solid]); }
  if (k.prop) { const p = k.prop(); p.solid.applyMatrix4(new THREE.Matrix4().makeScale(0.6, 0.6, 0.6).setPosition(0.2, 0, 0.5)); out.solid = mergeGeometries([out.solid, p.solid]); }
  if (g.glow) out.glow = g.glow;
  return out;
}

// ---------- the swarm around the wanderer ----------
export function makeInsects(scene, world, ctx) {
  const st = { kinds: [], world, ctx, targets: [], t: 0 }, C = new THREE.Color();
  for (const id in K) {
    const k = K[id]; if (k.world !== world) continue;
    const fake = { x: 0, y: -999, z: 0, home: [0, 0], outer: { visible: false } };
    const tg = { kind: 'insect', id, pos: new THREE.Vector3(), r: k.beh === 'glow' ? 7 : 5.5, c: fake, inTunnel: k.beh === 'glow' };
    st.targets.push(tg);
    const S = { id, k, tg, homes: [], ins: [], meshes: [] };
    st.kinds.push(S);
    if (k.beh === 'glow') continue;
    const n = k.homes * k.per, g = geoFor(k.model), geo = g.solid.clone();
    geo.setAttribute('iWing', new THREE.InstancedBufferAttribute(new Float32Array(n).fill(k.beh === 'hop' ? 0 : 1), 1));
    const mesh = new THREE.InstancedMesh(geo, flapMaterial(k.flap || [0, 0, 0]), n); mesh.frustumCulled = false; scene.add(mesh); S.mesh = mesh; S.meshes.push(mesh);
    if (g.glow) { const gm = new THREE.InstancedMesh(g.glow, MAT.glow, n); gm.frustumCulled = false; scene.add(gm); S.glow = gm; S.meshes.push(gm); }
    if (k.prop || k.beh === 'web') { const set = k.beh === 'web' ? WEB() : k.prop(), pm = new THREE.InstancedMesh(set.solid, k.beh === 'web' ? WEBMAT : MAT.solid, k.homes); pm.frustumCulled = false; scene.add(pm); S.prop = pm; S.meshes.push(pm); }
    for (let h = 0; h < k.homes; h++) S.homes.push({ x: 0, z: 0, y: 0, on: false, next: h * 0.37, ex: 0, ez: 0, yaw: 0 });
    for (let i = 0; i < n; i++) {
      const c = k.tint || (k.colors ? k.colors[i % k.colors.length] : '#ffffff'); C.set(c); mesh.setColorAt(i, C);
      S.ins.push({ home: Math.floor(i / k.per), x: 0, y: 0, z: 0, tx: 0, ty: 0, tz: 0, yaw: Math.random() * 6.28, ph: Math.random() * 100, timer: Math.random() * 2, s: 0.85 + Math.random() * 0.3, u: Math.random(), dir: Math.random() < 0.5 ? 1 : -1, hop: 0 });
    }
    mesh.instanceColor.needsUpdate = true;
    if (k.webColors && S.prop) { S.prop.instanceColor = null; for (let h = 0; h < k.homes; h++) { C.set(k.webColors[h % k.webColors.length]); S.prop.setColorAt(h, C); } }
  }
  return st;
}
const WEBMAT = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false });
WEBMAT.vertexColors = true;

// Is this a good spot for a home of this kind?
function goodHome(k, x, z, ctx) {
  const h = heightAt(x, z); if (cutAt(x, z)) return false;
  if (k.water) { if (h < -1.4 || h > 3.5) return false; let wet = false; for (let a = 0; a < 6.28 && !wet; a += 0.8) if (heightAt(x + Math.cos(a) * 6, z + Math.sin(a) * 6) < -0.3) wet = true; if (!wet) return false; if (k.zones && h > 0 && !k.zones.includes(zoneAt(x, z))) return false; return true; }
  if (h < 0.25) return false;
  if (k.zones && !k.zones.includes(zoneAt(x, z))) return false;
  if (k.shore) { if (h > 1.3) return false; let wet = false; for (let a = 0; a < 6.28 && !wet; a += 0.8) if (heightAt(x + Math.cos(a) * 5, z + Math.sin(a) * 5) < -0.1) wet = true; if (!wet) return false; }
  if (k.seep && !(G.SETS.seepCenters || []).some((p) => Math.hypot(p[0] - x, p[1] - z) < 13)) return false;
  return true;
}
function placeHome(S, hm, P, ctx) {
  const k = S.k;
  if (k.beh === 'moth') { const ls = (ctx.lamps || []).filter((l) => { const d = Math.hypot(l[0] - P.x, l[2] - P.z); return d > 5 && d < 45; }); if (!ls.length) return false; const l = ls[(Math.random() * ls.length) | 0]; hm.x = l[0]; hm.z = l[2]; hm.y = l[1]; return true; }
  if (k.beh === 'web') {
    const tr = ctx.trunks; if (!tr) return false; const cand = [];
    for (const [key, arr] of tr) for (const q of arr) { const d = Math.hypot(q[0] - P.x, q[1] - P.z); if (d > 6 && d < 40 && q[2] > 0.2 && q[2] < 1.2 && k.zones.includes(zoneAt(q[0], q[1]))) cand.push(q); }
    if (!cand.length) return false; const q = cand[(Math.random() * cand.length) | 0], a = Math.random() * 6.28, off = q[2] + 1.05;
    hm.x = q[0] + Math.cos(a) * off; hm.z = q[1] + Math.sin(a) * off; hm.yaw = -a; hm.y = heightAt(hm.x, hm.z) + 1.9; hm.ax = Math.cos(a); hm.az = Math.sin(a);
    return heightAt(hm.x, hm.z) > 0.2 && !cutAt(hm.x, hm.z);
  }
  for (let t = 0; t < 10; t++) {
    const a = Math.random() * 6.28, d = 8 + Math.random() * 34, x = P.x + Math.cos(a) * d, z = P.z + Math.sin(a) * d;
    if (!goodHome(k, x, z, ctx)) continue;
    hm.x = x; hm.z = z; hm.y = Math.max(heightAt(x, z), 0); hm.yaw = Math.random() * 6.28;
    if (k.beh === 'trail') { let best = null; if (ctx.trunks) for (const [key, arr] of ctx.trunks) for (const q of arr) { const dd = Math.hypot(q[0] - x, q[1] - z); if (dd > 5 && dd < 12 && (!best || dd < best[2])) best = [q[0], q[1], dd]; } const b2 = Math.random() * 6.28; hm.ex = best ? best[0] : x + Math.cos(b2) * 8; hm.ez = best ? best[1] : z + Math.sin(b2) * 8; if (cutAt(hm.ex, hm.ez)) continue; }
    return true;
  }
  return false;
}

const dm = new THREE.Object3D();
export function updateInsects(st, P, dt, t, hour, ctx) {
  FLAP.uTime.value = t; st.t += dt; let buzz = 0;
  for (const S of st.kinds) {
    const k = S.k, tg = S.tg;
    if (k.beh === 'glow') { // glowworms: the nearest light on a tunnel ceiling, while you are in a tunnel
      tg.c.outer.visible = false; const gl = ctx.glow; if (!gl || !gl.length || !ctx.inTunnel) continue;
      let best = null, bd = 1e9; for (const p of gl) { const d = Math.hypot(p[0] - P.x, p[2] - P.z); if (d < bd) { bd = d; best = p; } }
      if (best && bd < 12) { tg.c.x = best[0]; tg.c.y = P.y; tg.c.z = best[2]; tg.c.home = [best[0], best[2]]; tg.c.outer.visible = true; }
      continue;
    }
    const on = active(k.when, hour) && !ctx.inTunnel;
    tg.c.outer.visible = false;
    if (!on) { for (const m of S.meshes) m.visible = false; continue; }
    // move homes that fell behind
    for (const hm of S.homes) {
      hm.next -= dt; if (hm.next > 0) continue; hm.next = 0.8 + Math.random() * 0.6;
      const far = !hm.on || Math.hypot(hm.x - P.x, hm.z - P.z) > 58;
      if (far) { const was = hm.on; hm.on = placeHome(S, hm, P, ctx); if (hm.on || was) for (const it of S.ins) if (S.homes[it.home] === hm) { it.x = hm.x + (Math.random() - 0.5) * 2; it.z = hm.z + (Math.random() - 0.5) * 2; it.y = hm.y + 1; it.tx = it.x; it.tz = it.z; it.ty = it.y; it.timer = 0; it.u = Math.random(); } }
    }
    const anyOn = S.homes.some((hm) => hm.on); for (const m of S.meshes) m.visible = anyOn;
    if (!anyOn) continue;
    if (S.prop) S.homes.forEach((hm, i) => { if (hm.on) { if (k.beh === 'web') { dm.position.set(hm.x, hm.y, hm.z); dm.rotation.set(0, hm.yaw, 0); dm.scale.setScalar(1); } else { dm.position.set(hm.x, heightAt(hm.x, hm.z) - 0.03, hm.z); dm.rotation.set(0, hm.yaw, 0); dm.scale.setScalar(1); } } else dm.scale.setScalar(0); dm.updateMatrix(); S.prop.setMatrixAt(i, dm.matrix); });
    if (S.prop) S.prop.instanceMatrix.needsUpdate = true;
    let nearD = 1e9, nearI = null;
    const iw = S.mesh.geometry.attributes.iWing;
    S.ins.forEach((it, i) => {
      const hm = S.homes[it.home];
      if (!hm.on) { dm.scale.setScalar(0); dm.updateMatrix(); S.mesh.setMatrixAt(i, dm.matrix); if (S.glow) S.glow.setMatrixAt(i, dm.matrix); return; }
      it.ph += dt; let pitch = 0, roll = 0, yaw = it.yaw;
      const sz = k.size * it.s;
      switch (k.beh) {
        case 'flutter': case 'moth': {
          const R = k.beh === 'moth' ? 1.3 : 5;
          if ((it.timer -= dt) <= 0 || Math.hypot(it.tx - it.x, it.tz - it.z) < 0.3) { const a = Math.random() * 6.28, d = Math.random() * R; it.tx = hm.x + Math.cos(a) * d; it.tz = hm.z + Math.sin(a) * d; it.ty = k.beh === 'moth' ? hm.y + (Math.random() - 0.5) * 1.2 : Math.max(heightAt(it.tx, it.tz), 0) + 0.5 + Math.random() * 2.2; it.timer = 1.5 + Math.random() * 2.5; }
          const dx = it.tx - it.x, dy = it.ty - it.y, dz = it.tz - it.z, d = Math.hypot(dx, dy, dz) || 1, sp = (k.beh === 'moth' ? 1.8 : 1.5) * dt;
          it.x += dx / d * sp + Math.sin(it.ph * 2.7) * dt * 0.6; it.z += dz / d * sp + Math.cos(it.ph * 3.1) * dt * 0.6; it.y += dy / d * sp + Math.sin(it.ph * 5) * dt * 0.5;
          yaw = Math.atan2(dx, dz); roll = Math.sin(it.ph * 3) * 0.25; break;
        }
        case 'hover': {
          if ((it.timer -= dt) <= 0) { const a = Math.random() * 6.28, d = Math.random() * 2.6; it.tx = hm.x + Math.cos(a) * d; it.tz = hm.z + Math.sin(a) * d; it.ty = Math.max(heightAt(it.tx, it.tz), 0) + 0.3 + Math.random() * 1.1; it.timer = 0.6 + Math.random() * 1.6; }
          const dx = it.tx - it.x, dy = it.ty - it.y, dz = it.tz - it.z, d = Math.hypot(dx, dy, dz);
          if (d > 0.05) { const sp = Math.min(d, 2.6 * dt); it.x += dx / d * sp; it.y += dy / d * sp; it.z += dz / d * sp; yaw = Math.atan2(dx, dz); }
          it.x += Math.sin(it.ph * 9) * dt * 0.15; it.y += Math.sin(it.ph * 11) * dt * 0.12; break;
        }
        case 'dart': {
          if ((it.timer -= dt) <= 0) { const a = Math.random() * 6.28, d = 2 + Math.random() * 6; it.tx = hm.x + Math.cos(a) * d; it.tz = hm.z + Math.sin(a) * d; it.ty = Math.max(heightAt(it.tx, it.tz), 0) + 0.6 + Math.random() * 1.4; it.timer = 1.2 + Math.random() * 2.4; }
          const dx = it.tx - it.x, dy = it.ty - it.y, dz = it.tz - it.z, d = Math.hypot(dx, dy, dz);
          if (d > 0.05) { const sp = Math.min(d, 9 * dt); it.x += dx / d * sp; it.y += dy / d * sp; it.z += dz / d * sp; if (d > 0.4) yaw = Math.atan2(dx, dz); }
          it.y += Math.sin(it.ph * 4) * dt * 0.08; pitch = 0.05; break;
        }
        case 'crawl': {
          it.yaw += (Math.sin(it.ph * 0.9 + i) * 0.9) * dt; const back = Math.hypot(hm.x - it.x, hm.z - it.z) > 3.5;
          if (back) { const want = Math.atan2(hm.x - it.x, hm.z - it.z); let dy = want - it.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); it.yaw += dy * Math.min(1, dt * 2); }
          const nx = it.x + Math.sin(it.yaw) * k.speed * dt, nz = it.z + Math.cos(it.yaw) * k.speed * dt; if (heightAt(nx, nz) > 0.15 && !cutAt(nx, nz)) { it.x = nx; it.z = nz; } else it.yaw += 2;
          it.y = heightAt(it.x, it.z) + 0.01; yaw = it.yaw; break;
        }
        case 'trail': {
          it.u += it.dir * k.speed * dt / Math.max(4, Math.hypot(hm.ex - hm.x, hm.ez - hm.z)); if (it.u > 1) { it.u = 1; it.dir = -1; } if (it.u < 0) { it.u = 0; it.dir = 1; }
          const ex = hm.ex - hm.x, ez = hm.ez - hm.z, side = Math.sin(it.ph * 2 + i) * 0.12 + (it.dir > 0 ? 0.1 : -0.1), l = Math.hypot(ex, ez) || 1;
          it.x = hm.x + ex * it.u + (-ez / l) * side; it.z = hm.z + ez * it.u + (ex / l) * side; it.y = heightAt(it.x, it.z) + 0.01; yaw = Math.atan2(ex * it.dir, ez * it.dir); break;
        }
        case 'hop': {
          const dp = Math.hypot(P.x - it.x, P.z - it.z);
          if (!it.hop && ((it.timer -= dt) <= 0 || dp < (k.small ? 2.2 : 3.6))) { const away = dp < 4 ? Math.atan2(it.x - P.x, it.z - P.z) : Math.random() * 6.28, a = away + (Math.random() - 0.5) * 1.2, d = k.small ? 0.5 + Math.random() * 0.9 : 1.6 + Math.random() * 2.2; let tx = it.x + Math.sin(a) * d, tz = it.z + Math.cos(a) * d; if (Math.hypot(tx - hm.x, tz - hm.z) > 7) { tx = hm.x + (tx - hm.x) * 0.4; tz = hm.z + (tz - hm.z) * 0.4; } if (heightAt(tx, tz) > 0.2 && !cutAt(tx, tz)) { it.sx = it.x; it.sz = it.z; it.tx = tx; it.tz = tz; it.hop = 0.0001; it.yaw = Math.atan2(tx - it.x, tz - it.z); } it.timer = k.small ? 0.6 + Math.random() * 1.5 : 2 + Math.random() * 5; }
          let h = 0; if (it.hop) { it.hop += dt / (k.small ? 0.3 : 0.55); const u = Math.min(1, it.hop); it.x = it.sx + (it.tx - it.sx) * u; it.z = it.sz + (it.tz - it.sz) * u; h = Math.sin(u * Math.PI) * (k.small ? 0.4 : 1.1); if (u >= 1) it.hop = 0; }
          iw.setX(i, it.hop ? 1 : 0); it.y = heightAt(it.x, it.z) + h; yaw = it.yaw; pitch = it.hop ? -0.25 : 0; break;
        }
        case 'swarm': {
          const lo = k.lift[0], hi = k.lift[1], base = Math.max(heightAt(hm.x, hm.z), 0);
          const cx = hm.x + Math.sin(st.t * 0.21 + it.home) * 2, cz = hm.z + Math.cos(st.t * 0.17 + it.home) * 2, cy = base + (lo + hi) / 2;
          const a = it.ph * (1.6 + it.s) + it.u * 40, r = 0.5 + it.u * 1.8;
          it.x = cx + Math.cos(a) * r + Math.sin(it.ph * 3.7) * 0.2; it.z = cz + Math.sin(a * 1.13) * r; it.y = cy + Math.sin(it.ph * 2.3 + it.u * 9) * (hi - lo) / 2; yaw = a + 1.57; break;
        }
        case 'web': {
          it.x = hm.x; it.z = hm.z; it.y = hm.y + Math.sin(it.ph * 0.8) * 0.02; yaw = hm.yaw; pitch = -Math.PI / 2; break;
        }
      }
      it.yaw = yaw;
      dm.position.set(it.x, it.y, it.z); dm.rotation.set(pitch, yaw, roll, 'YXZ'); dm.scale.setScalar(sz); dm.updateMatrix();
      S.mesh.setMatrixAt(i, dm.matrix); if (S.glow) S.glow.setMatrixAt(i, dm.matrix);
      const d = Math.hypot(it.x - P.x, it.z - P.z); if (d < nearD) { nearD = d; nearI = it; }
    });
    S.mesh.instanceMatrix.needsUpdate = true; if (S.glow) S.glow.instanceMatrix.needsUpdate = true; iw.needsUpdate = true;
    if (nearI && nearD < 30) { tg.c.x = nearI.x; tg.c.y = nearI.y - 1 + 0.6; tg.c.z = nearI.z; tg.c.home = [nearI.x, nearI.z]; tg.c.outer.visible = true; if (k.buzz) buzz = Math.max(buzz, 1 - nearD / 6); }
  }
  return buzz;
}
