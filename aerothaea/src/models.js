import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), S = new THREE.Vector3(), P = new THREE.Vector3();
const C = new THREE.Color(), C2 = new THREE.Color();
const hash = (x, y, z) => { const s = Math.sin(x * 12.9898 + y * 78.233 + z * 37.719) * 43758.5453; return s - Math.floor(s); };
let faceSeed = 1;

export const ico = (r, d = 0) => new THREE.IcosahedronGeometry(r, d);
export const dode = (r) => new THREE.DodecahedronGeometry(r, 0);
export const oct = (r) => new THREE.OctahedronGeometry(r, 0);
export const cyl = (a, b, h, s = 6) => new THREE.CylinderGeometry(a, b, h, s, 1);
export const cone = (r, h, s = 6) => new THREE.ConeGeometry(r, h, s, 1);
export const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
export const tor = (R, r, ts = 10, rs = 4, arc = Math.PI * 2) => new THREE.TorusGeometry(R, r, rs, ts, arc);
export const sph = (r, w = 6, h = 4) => new THREE.SphereGeometry(r, w, h);
export const ocyl = (a, b, h, s = 6) => new THREE.CylinderGeometry(a, b, h, s, 1, true);
// Euler angles that turn an axis (Y or Z) to point along dir.
const _q = new THREE.Quaternion(), _e = new THREE.Euler(), _v = new THREE.Vector3();
export const AX = { Y: new THREE.Vector3(0, 1, 0), Z: new THREE.Vector3(0, 0, 1) };
export const eul = (axis, dir) => { _v.set(dir[0], dir[1], dir[2]).normalize(); _q.setFromUnitVectors(axis, _v); _e.setFromQuaternion(_q, 'XYZ'); return [_e.x, _e.y, _e.z]; };
export const tone = (hex, dl = 0, ds = 0, dh = 0) => '#' + new THREE.Color(hex).offsetHSL(dh, ds, dl).getHexString();

// One coloured, transformed, flat-faced piece.
function piece(geo, color, o) {
  let g = geo.index ? geo.toNonIndexed() : geo;
  g.deleteAttribute('uv'); g.deleteAttribute('normal');
  const pos = g.attributes.position;
  if (o.j) for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    pos.setXYZ(i, x + (hash(x, y, z) - 0.5) * o.j, y + (hash(y, z, x) - 0.5) * o.j, z + (hash(z, x, y) - 0.5) * o.j);
  }
  const s = o.s === undefined ? 1 : o.s;
  const rr = o.r || [0, 0, 0];
  M.compose(P.set(...(o.p || [0, 0, 0])), Q.setFromEuler(E.set(rr[0], rr[1], rr[2], o.ro || 'XYZ')), typeof s === 'number' ? S.set(s, s, s) : S.set(...s));
  g.applyMatrix4(M);
  C.set(color);
  const col = new Float32Array(pos.count * 3), vv = o.v === undefined ? 0.14 : o.v;
  // gy: darker underneath, lighter on top. top: blend toward a sunlit colour near the top (tk = strength).
  let y0 = 0, y1 = 1;
  if (o.gy || o.top) { y0 = Infinity; y1 = -Infinity; for (let i = 0; i < pos.count; i++) { const y = pos.getY(i); if (y < y0) y0 = y; if (y > y1) y1 = y; } }
  if (o.top) C2.set(o.top);
  const tk = o.tk === undefined ? 0.45 : o.tk;
  for (let i = 0; i < pos.count; i += 3) {
    let f = 1 + (hash(faceSeed++, i, 7) - 0.5) * vv, r = C.r, gg = C.g, b = C.b;
    if (o.gy || o.top) {
      const yn = ((pos.getY(i) + pos.getY(i + 1) + pos.getY(i + 2)) / 3 - y0) / (y1 - y0 || 1);
      if (o.gy) f *= 1 + (yn - 0.5) * o.gy;
      if (o.top) { const u = Math.pow(yn, 1.6) * tk; r += (C2.r - r) * u; gg += (C2.g - gg) * u; b += (C2.b - b) * u; }
    }
    for (let k = 0; k < 3; k++) { col[(i + k) * 3] = r * f; col[(i + k) * 3 + 1] = gg * f; col[(i + k) * 3 + 2] = b * f; }
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return g;
}

export class Kit {
  constructor() { this.solid = []; this.glow = []; this.glass = []; }
  s(geo, color, o = {}) { this.solid.push(piece(geo, color, o)); return this; }
  g(geo, color, o = {}) { this.glow.push(piece(geo, color, o)); return this; }
  t(geo, color, o = {}) { this.glass.push(piece(geo, color, o)); return this; }
  done() {
    const out = {};
    for (const k of ['solid', 'glow', 'glass']) if (this[k].length) { const g = mergeGeometries(this[k]); g.computeVertexNormals(); g.computeBoundingSphere(); out[k] = g; }
    return out;
  }
}

// ---------- vegetation and ground pieces ----------
const TRUNK = '#6b4a35';
export const veg = {
  round: (col) => new Kit().s(cyl(0.12, 0.22, 1.6, 5), TRUNK, { p: [0, 0.8, 0] }).s(ico(1.15), col, { p: [0, 2.1, 0], s: [1, 0.92, 1], j: 0.3 }).s(ico(0.7), col, { p: [0.55, 1.65, 0.25], j: 0.2 }).done(),
  pine: (col) => new Kit().s(cyl(0.1, 0.16, 1, 5), TRUNK, { p: [0, 0.5, 0] }).s(cone(1.1, 1.6), col, { p: [0, 1.5, 0], j: 0.12 }).s(cone(0.85, 1.4), col, { p: [0, 2.3, 0], j: 0.1 }).s(cone(0.55, 1.2), col, { p: [0, 3.0, 0] }).done(),
  crystalTree: (col) => new Kit().s(cyl(0.1, 0.18, 1.4, 5), TRUNK, { p: [0, 0.7, 0] }).s(oct(1), col, { p: [0, 2.2, 0], s: [1, 1.5, 1], j: 0.15 }).g(oct(0.25), '#ffffff', { p: [0, 2.2, 0], s: [1, 1.5, 1] }).done(),
  bush: (col) => new Kit().s(ico(0.6), col, { p: [0, 0.45, 0], s: [1.3, 0.8, 1.1], j: 0.2 }).s(ico(0.4), col, { p: [0.5, 0.35, 0.2], j: 0.15 }).done(),
  crystal: (col) => { const k = new Kit(); for (let i = 0; i < 4; i++) { const a = i * 1.7; k.s(oct(0.32 + i * 0.05), col, { p: [Math.cos(a) * 0.3 * (i > 0), 0.55 + (i === 0) * 0.3, Math.sin(a) * 0.3 * (i > 0)], r: [Math.cos(a) * 0.4 * (i > 0), 0, Math.sin(a) * 0.4 * (i > 0)], s: [1, 2.6 - i * 0.3, 1], v: 0.3 }); } return k.g(oct(0.12), '#ffffff', { p: [0, 0.9, 0], s: [1, 3, 1] }).done(); },
  rock: (col) => new Kit().s(dode(0.8), col, { p: [0, 0.3, 0], s: [1.2, 0.7, 1], j: 0.35 }).done(),
  boulder: (col) => new Kit().s(dode(1.6), col, { p: [0, 0.6, 0], s: [1.1, 0.8, 1], j: 0.6 }).s(dode(0.8), col, { p: [1.2, 0.3, 0.4], j: 0.3 }).done(),
  ice: () => new Kit().s(cone(0.7, 4.5, 5), '#cdf3ff', { p: [0, 2.2, 0], j: 0.2, v: 0.25 }).s(cone(0.4, 2.4, 5), '#9fe3ff', { p: [0.6, 1.1, 0.2], r: [0.2, 0, -0.3] }).g(oct(0.18), '#e8fdff', { p: [0, 4.2, 0], s: [1, 2, 1] }).done(),
  mushroom: (col) => new Kit().s(cyl(0.08, 0.12, 0.6, 5), '#efe8dc', { p: [0, 0.3, 0] }).g(cone(0.38, 0.28, 7), col, { p: [0, 0.68, 0] }).s(cyl(0.06, 0.09, 0.4, 5), '#efe8dc', { p: [0.3, 0.2, 0.1] }).g(cone(0.22, 0.18, 6), col, { p: [0.3, 0.45, 0.1] }).done(),
  salt: () => new Kit().s(cyl(0.35, 0.5, 1.8, 6), '#f4f0ea', { p: [0, 0.9, 0], j: 0.1 }).s(cyl(0.2, 0.3, 1.1, 6), '#ffe9f0', { p: [0.55, 0.55, 0.2], j: 0.08 }).done(),
  grass: (col) => { const k = new Kit(); for (let i = 0; i < 4; i++) k.s(cone(0.07, 0.6 + i * 0.12, 3), col, { p: [Math.cos(i * 2) * 0.15, 0.3, Math.sin(i * 2) * 0.15], r: [Math.cos(i) * 0.3, 0, Math.sin(i) * 0.3] }); return k.done(); },
  reed: () => { const k = new Kit(); for (let i = 0; i < 5; i++) k.s(cyl(0.03, 0.04, 1.6, 3), '#8aa65a', { p: [Math.cos(i * 1.3) * 0.25, 0.8, Math.sin(i * 1.3) * 0.25], r: [Math.cos(i) * 0.15, 0, Math.sin(i) * 0.15] }).s(cyl(0.06, 0.06, 0.3, 4), '#6b4a35', { p: [Math.cos(i * 1.3) * 0.25, 1.6, Math.sin(i * 1.3) * 0.25] }); return k.done(); },
  flower: (col) => new Kit().s(cyl(0.02, 0.03, 0.5, 3), '#4f8a3a', { p: [0, 0.25, 0] }).g(oct(0.12), col, { p: [0, 0.55, 0] }).done(),
  seep: () => new Kit().s(cyl(2.4, 2.8, 0.25, 9), '#d9773b', { p: [0, 0.05, 0], j: 0.2 }).g(cyl(1.9, 1.9, 0.08, 9), '#58e0d0', { p: [0, 0.2, 0] }).done(),
};

// ---------- word objects ----------
export const wordObj = {
  cairn: () => { const k = new Kit(); for (let i = 0; i < 5; i++) k.s(dode(0.55 - i * 0.07), i % 2 ? '#9a94a8' : '#bdb6c6', { p: [0, 0.25 + i * 0.42, 0], s: [1, 0.55, 1], r: [0, i, 0], j: 0.12 }); return k.s(cyl(0.06, 0.08, 1.4, 4), '#6b4a35', { p: [0.5, 0.7, 0] }).done(); },
  marker: () => new Kit().s(cyl(0.07, 0.09, 2.2, 5), '#7b5a3e', { p: [0, 1.1, 0] }).s(box(0.9, 0.5, 0.04), '#ff6f91', { p: [0.45, 1.9, 0], r: [0, 0, -0.1] }).s(box(1, 0.5, 0.7), '#d9c7a5', { p: [0.6, 0.25, 0.6], r: [0, 0.4, 0] }).done(),
  branch: () => { const k = new Kit().s(cyl(0.22, 0.28, 3.6, 6), '#7a5a3e', { p: [0, 0.25, 0], r: [0, 0, Math.PI / 2], j: 0.06 }).s(cyl(0.08, 0.1, 1.2, 4), '#7a5a3e', { p: [0.6, 0.55, 0.3], r: [0.6, 0, 0.5] }); for (let i = 0; i < 9; i++) k.s(sph(0.08, 5, 3), '#f6efe2', { p: [-1.2 + i * 0.28, 0.08, 0.25 + (i % 2) * 0.08] }); return k.done(); },
  fruit: () => { const k = new Kit().s(cyl(0.12, 0.2, 1.4, 5), TRUNK, { p: [0, 0.7, 0] }).s(ico(1.1), '#5fae58', { p: [0, 1.9, 0], s: [1.15, 0.85, 1.15], j: 0.25 }); for (let i = 0; i < 9; i++) { const a = i * 0.7; k.s(sph(0.13, 5, 3), '#7b3fa0', { p: [Math.cos(a) * 1.05, 1.5 + (i % 3) * 0.3, Math.sin(a) * 1.05] }); } return k.done(); },
  hollow: () => { const k = new Kit().t(cyl(1.5, 1.4, 0.06, 10), '#6fb6d8', { p: [0, 0.07, 0] }); for (let i = 0; i < 7; i++) k.s(dode(0.25), '#8d8796', { p: [Math.cos(i * 0.9) * 1.6, 0.1, Math.sin(i * 0.9) * 1.6], j: 0.08 }); return k.done(); },
};

// ---------- plants from her Life & Name Register ----------
export function plantModel(model, [a, b]) {
  const k = new Kit();
  switch (model) {
    case 'fronds': for (let i = 0; i < 6; i++) { const t = i * 1.05; k.s(cone(0.16, 1.5, 3), a, { p: [Math.cos(t) * 0.35, 0.7, Math.sin(t) * 0.35], r: [Math.sin(t) * 0.6, 0, -Math.cos(t) * 0.6], s: [1, 1, 0.4] }).s(cyl(0.02, 0.02, 1.2, 3), b, { p: [Math.cos(t) * 0.42, 0.75, Math.sin(t) * 0.42], r: [Math.sin(t) * 0.6, 0, -Math.cos(t) * 0.6] }); } k.s(dode(0.35), '#9b9488', { p: [0, 0.05, 0], s: [1.6, 0.4, 1.6] }); break;
    case 'tube': k.s(ico(0.8), b, { p: [0, 0, 0], s: [1.3, 0.45, 1.3], j: 0.2 }); for (let i = 0; i < 3; i++) k.s(cyl(0.12, 0.16, 0.9 + i * 0.2, 6), a, { p: [i * 0.3 - 0.3, 0.45, (i % 2) * 0.2], r: [0, 0, (i - 1) * 0.2] }).g(sph(0.08, 5, 3), '#ffd6f5', { p: [i * 0.3 - 0.3 - (i - 1) * 0.1, 0.95 + i * 0.1, (i % 2) * 0.2] }); break;
    case 'arches': for (let i = 0; i < 4; i++) k.s(tor(0.7, 0.07, 8, 3, Math.PI), a, { p: [i * 0.35 - 0.5, 0, (i % 2) * 0.3], r: [0, i * 0.6, 0] }).s(sph(0.12, 5, 3), b, { p: [i * 0.35 - 0.5 + 0.7 * Math.cos(i * 0.6), 0.05, (i % 2) * 0.3 - 0.7 * Math.sin(i * 0.6)] }); k.s(ico(0.45), a, { p: [0, 0.75, 0], j: 0.15 }); break;
    case 'plates': k.s(dode(0.9), '#8f8b99', { p: [0, 0.3, 0], s: [1.3, 0.6, 1], j: 0.25 }); for (let i = 0; i < 5; i++) k.s(cyl(0.32, 0.32, 0.05, 6), a, { p: [Math.cos(i * 1.2) * 0.5, 0.62 + i * 0.03, Math.sin(i * 1.2) * 0.4], r: [0.5 * Math.sin(i), i, 0.5 * Math.cos(i)] }); break;
    case 'pods': k.s(cyl(0.04, 0.06, 1.6, 4), '#4d7f33', { p: [0, 0.8, 0] }).s(cone(0.3, 1.1, 3), a, { p: [0.35, 1.2, 0], r: [0, 0, -0.9], s: [1, 1, 0.3] }).s(cone(0.3, 1.1, 3), a, { p: [-0.35, 1.0, 0], r: [0, 0, 0.9], s: [1, 1, 0.3] }).s(sph(0.26, 6, 4), b, { p: [0.18, 1.75, 0], s: [0.8, 1.3, 0.8] }).s(sph(0.26, 6, 4), b, { p: [-0.18, 1.75, 0], s: [0.8, 1.3, 0.8] }); break;
    case 'ribs': for (let i = 0; i < 5; i++) { const t = i * 1.25; k.s(cyl(0.12, 0.2, 1.1, 5), a, { p: [Math.cos(t) * 0.3, 0.5, Math.sin(t) * 0.3], r: [Math.sin(t) * 0.35, 0, -Math.cos(t) * 0.35] }).s(tor(0.13, 0.04, 6, 3), b, { p: [Math.cos(t) * 0.48, 1.0, Math.sin(t) * 0.48], r: [Math.PI / 2, 0, 0] }); } break;
    case 'bladders': for (let i = 0; i < 6; i++) { const t = i * 1.05, l = 0.8 + (i % 3) * 0.3; k.s(cyl(0.03, 0.05, l, 3), a, { p: [Math.cos(t) * 0.2, l / 2, Math.sin(t) * 0.2], r: [Math.sin(t) * 0.4, 0, -Math.cos(t) * 0.4] }).s(sph(0.13, 5, 4), b, { p: [Math.cos(t) * (0.2 + l * 0.38), l * 0.95, Math.sin(t) * (0.2 + l * 0.38)] }); } k.s(dode(0.4), '#a59e92', { s: [1.5, 0.5, 1.2] }); break;
    case 'scales': k.s(box(1.8, 0.35, 1.2), b, { p: [0, 0.17, 0], j: 0.15 }); for (let i = 0; i < 7; i++) k.s(cone(0.14, 0.5, 4), a, { p: [-0.6 + i * 0.2, 0.55, (i % 2) * 0.2 - 0.1], r: [0, 0, (i % 2 ? 0.4 : -0.4)] }); break;
    case 'bulb': k.s(box(1.6, 0.12, 0.35), '#3a2f28', { p: [0, 0.02, 0] }).s(sph(0.3, 7, 5), a, { p: [0, 0.35, 0], s: [1, 1.2, 1] }).s(cone(0.06, 0.5, 4), '#7ec46a', { p: [0, 0.85, 0] }); for (let i = 0; i < 4; i++) k.s(cyl(0.015, 0.015, 0.6, 3), b, { p: [-0.25 + i * 0.17, 0.1, 0], r: [0, 0, 0.7 - i * 0.45] }); break;
    case 'fans': for (let i = 0; i < 4; i++) k.s(cyl(0.55, 0.55, 0.03, 7, 1), i % 2 ? b : a, { p: [(i % 2 ? 0.35 : -0.35), 0.2 + (i > 1) * 0.35, 0], r: [0, 0, (i % 2 ? -1 : 1) * (0.5 + (i > 1) * 0.4)] }); k.s(cyl(0.04, 0.05, 0.8, 4), '#3f7f6a', { p: [0, 0.4, 0] }); break;
    case 'blade': k.s(cyl(0.9, 0.9, 0.05, 8), a, { p: [0, 0.03, 0], s: [1.5, 1, 0.8] }).g(cyl(0.6, 0.6, 0.06, 8), b, { p: [0, 0.06, 0], s: [1.5, 1, 0.8] }); for (let i = 0; i < 5; i++) k.s(cyl(0.015, 0.015, 0.9, 3), '#c8fff2', { p: [-0.4 + i * 0.2, -0.4, 0] }); break;
    case 'shelf': k.s(box(1.4, 0.9, 0.6), '#9a94a8', { p: [0, 0.45, -0.3], j: 0.15 }); for (let i = 0; i < 5; i++) k.s(box(0.5, 0.04, 0.3), i % 2 ? a : b, { p: [-0.5 + i * 0.25, 0.3 + i * 0.12, 0.1], r: [0.5, 0, 0.2] }); break;
    case 'mat': k.s(cyl(0.9, 1.0, 0.12, 9), a, { p: [0, 0.06, 0], j: 0.08 }).s(cyl(0.55, 0.6, 0.16, 8), b, { p: [0, 0.12, 0], j: 0.06 }); for (let i = 0; i < 6; i++) k.s(cone(0.05, 0.4, 3), b, { p: [Math.cos(i) * 0.5, 0.3, Math.sin(i) * 0.5] }); break;
    case 'basket': for (let i = 0; i < 8; i++) { const t = i * 0.785; k.s(cyl(0.04, 0.05, 1.1, 3), a, { p: [Math.cos(t) * 0.4, 0.55, Math.sin(t) * 0.4], r: [Math.sin(t) * 0.4, 0, -Math.cos(t) * 0.4] }); } k.s(cyl(0.35, 0.3, 0.3, 8), b, { p: [0, 0.4, 0] }); break;
    case 'stalks': for (let i = 0; i < 5; i++) k.s(tor(0.5 + i * 0.08, 0.04, 8, 3, Math.PI), a, { p: [0, 0, (i - 2) * 0.15], r: [0, i * 0.3, 0] }).s(sph(0.08, 4, 3), b, { p: [Math.cos(i * 0.3) * (0.5 + i * 0.08), 0.05, (i - 2) * 0.15 - Math.sin(i * 0.3) * (0.5 + i * 0.08)] }); break;
    case 'raft': for (let i = 0; i < 3; i++) k.s(cyl(0.5, 0.5, 0.06, 6), a, { p: [i * 0.6 - 0.6, 0.03, (i % 2) * 0.3] }).s(sph(0.07, 4, 3), b, { p: [i * 0.6 - 0.6, 0.1, (i % 2) * 0.3] }); break;
    case 'nodules': k.s(dode(0.6), '#7d7488', { p: [0, 0.2, 0], s: [1.4, 0.5, 1.2], j: 0.2 }); for (let i = 0; i < 7; i++) k.s(sph(0.12, 5, 4), i % 2 ? a : b, { p: [Math.cos(i * 0.9) * 0.45, 0.5, Math.sin(i * 0.9) * 0.35], s: [0.8, 1.4, 0.8] }); break;
    case 'ribbons': for (let i = 0; i < 6; i++) k.t(box(0.12, 0.9, 0.02), i % 2 ? a : b, { p: [Math.cos(i) * 0.3, 0.45, Math.sin(i) * 0.3], r: [Math.sin(i) * 0.4, i, -Math.cos(i) * 0.4] }); k.s(cyl(0.5, 0.6, 0.1, 8), '#efe6d8', { p: [0, 0.05, 0] }); break;
    case 'tubes': for (let i = 0; i < 6; i++) k.s(cyl(0.08, 0.1, 0.6 + (i % 3) * 0.3, 6), i % 2 ? a : b, { p: [Math.cos(i * 1.05) * 0.3, 0.3 + (i % 3) * 0.15, Math.sin(i * 1.05) * 0.3] }); break;
    case 'rings': for (let i = 0; i < 4; i++) k.s(tor(0.22, 0.08, 8, 4), i % 2 ? a : b, { p: [Math.cos(i * 1.6) * 0.45, 0.08, Math.sin(i * 1.6) * 0.45], r: [Math.PI / 2, 0, 0] }); k.s(cone(0.08, 0.5, 4), b, { p: [0, 0.25, 0] }); break;
    case 'mesh': for (let i = 0; i < 5; i++) k.s(dode(0.25), '#9a8f86', { p: [Math.cos(i * 1.25) * 0.4, 0.15, Math.sin(i * 1.25) * 0.4], j: 0.08 }); for (let i = 0; i < 6; i++) k.s(cyl(0.015, 0.015, 0.9, 3), a, { p: [0, 0.2, 0], r: [Math.PI / 2, i * 0.52, 0] }); k.t(cone(0.2, 0.4, 4), b, { p: [0, 0.5, 0] }); break;
  }
  return k.done();
}

// ---------- curios on small stones ----------
export function curioModel(id) {
  const k = new Kit().s(dode(0.6), '#a39cad', { p: [0, 0.25, 0], s: [1.2, 0.55, 1.2], j: 0.15 });
  const top = 0.6;
  switch (id) {
    case 'cu-cricket': k.s(box(0.5, 0.12, 0.16), '#d8b27a', { p: [0, top, 0], r: [0, 0, 0.15] }).s(box(0.5, 0.12, 0.16), '#c79d62', { p: [0, top + 0.12, 0], r: [0, 0, -0.1] }).s(cyl(0.025, 0.025, 0.5, 3), '#d8d27a', { p: [0.15, top + 0.25, 0], r: [0, 0, 1.2] }); break;
    case 'cu-drip': for (let i = 0; i < 3; i++) k.s(tor(0.22, 0.02, 10, 3), '#7a6a5a', { p: [0, top + 0.1 + i * 0.18, 0], r: [Math.PI / 2, 0, 0] }); for (let i = 0; i < 3; i++) k.s(cone(0.05, 0.22, 4), '#c87533', { p: [Math.cos(i * 2.1) * 0.1, top + 0.25, Math.sin(i * 2.1) * 0.1], r: [Math.PI, 0, 0] }); break;
    case 'cu-button': k.s(cyl(0.26, 0.26, 0.06, 10), '#bfc3c9', { p: [0, top + 0.03, 0], r: [0.4, 0, 0], v: 0.05 }).s(box(0.18, 0.08, 0.05), '#555a62', { p: [0, top + 0.07, 0], r: [0.4, 0, 0] }); break;
    case 'cu-hush': k.s(dode(0.14), '#151218', { p: [0, top + 0.2, 0] }); for (let i = 0; i < 3; i++) k.s(tor(0.22, 0.015, 10, 3), '#8c8c96', { p: [0, top + 0.2, 0], r: [0, i * 1.05, 0] }); break;
    case 'cu-wick': k.g(cone(0.07, 0.45, 5), '#ffb547', { p: [0, top + 0.22, 0], r: [0, 0, 0.3] }).g(tor(0.06, 0.02, 8, 3), '#ffcf7a', { p: [-0.05, top + 0.4, 0] }); break;
    case 'cu-tooth': k.s(cone(0.16, 0.55, 4), '#f1ece2', { p: [0, top + 0.12, 0], r: [0, 0, Math.PI / 2], v: 0.05 }).s(box(0.18, 0.02, 0.1), '#3c3a40', { p: [0.05, top + 0.2, 0] }); break;
    case 'cu-hook': k.s(cyl(0.035, 0.035, 0.55, 5), '#3b3a3f', { p: [0, top + 0.27, 0] }).s(tor(0.15, 0.035, 8, 4, Math.PI), '#3b3a3f', { p: [0.15, top + 0.02, 0], r: [0, 0, Math.PI] }); break;
  }
  return k.done();
}

// ---------- the wanderer (species left open: a game proposal) ----------
export function playerModel(look = {}, staff = true) {
  const c = look.cloak || '#ff5d8f', a = look.accent || '#7dfff0', sh = look.shape || 'wanderer';
  if (sh === 'sprite') return new Kit().s(ico(0.55, 1), c, { p: [0, 1.2, 0], s: [1, 1.1, 1] }).s(cone(0.18, 0.7, 4), c, { p: [0.3, 1.85, 0], r: [0, 0, -0.5] }).s(cone(0.18, 0.7, 4), c, { p: [-0.3, 1.85, 0], r: [0, 0, 0.5] }).s(sph(0.3, 7, 5), '#1a1424', { p: [0, 1.25, 0.32], s: [1.1, 0.8, 0.6], v: 0 }).g(sph(0.07, 5, 3), a, { p: [-0.12, 1.3, 0.5] }).g(sph(0.07, 5, 3), a, { p: [0.12, 1.3, 0.5] }).g(oct(0.12), '#ffd27a', { p: [0.5, 0.8, 0.3] }).s(cone(0.3, 0.5, 6), c, { p: [0, 0.45, 0], r: [Math.PI, 0, 0] }).done();
  if (sh === 'heron') return new Kit().s(cyl(0.04, 0.05, 1.1, 4), '#2a2433', { p: [0.12, 0.55, 0] }).s(cyl(0.04, 0.05, 1.1, 4), '#2a2433', { p: [-0.12, 0.55, 0] }).s(ico(0.42), c, { p: [0, 1.4, 0], s: [0.8, 1.2, 1.1] }).s(cyl(0.07, 0.1, 0.9, 5), c, { p: [0, 2.1, 0.15], r: [0.25, 0, 0] }).s(ico(0.2), c, { p: [0, 2.6, 0.25] }).s(cone(0.07, 0.6, 4), a, { p: [0, 2.58, 0.6], r: [Math.PI / 2, 0, 0] }).s(sph(0.04, 4, 3), '#1a1424', { p: [0.1, 2.66, 0.36] }).s(sph(0.04, 4, 3), '#1a1424', { p: [-0.1, 2.66, 0.36] }).g(oct(0.12), '#ffd27a', { p: [0.45, 1.5, 0.2] }).done();
  if (sh === 'clay') return new Kit().s(box(0.8, 0.9, 0.55), c, { p: [0, 0.75, 0], j: 0.04 }).s(box(0.22, 0.4, 0.24), c, { p: [0.2, 0.2, 0] }).s(box(0.22, 0.4, 0.24), c, { p: [-0.2, 0.2, 0] }).s(sph(0.36, 7, 5), a, { p: [0, 1.45, 0], j: 0.03 }).s(sph(0.05, 4, 3), '#1a1424', { p: [0.12, 1.5, 0.32] }).s(sph(0.05, 4, 3), '#1a1424', { p: [-0.12, 1.5, 0.32] }).s(box(0.18, 0.5, 0.18), c, { p: [0.52, 0.85, 0], r: [0, 0, -0.3] }).s(box(0.18, 0.5, 0.18), c, { p: [-0.52, 0.85, 0], r: [0, 0, 0.3] }).g(oct(0.12), '#ffd27a', { p: [0.7, 0.6, 0.15] }).done();
  return new Kit()
    .s(cone(0.55, 1.5, 7), c, { p: [0, 0.75, 0], j: 0.05 })
    .s(ico(0.36), c, { p: [0, 1.62, 0], s: [1, 1.1, 1] })
    .s(sph(0.27, 7, 5), '#1a1424', { p: [0, 1.6, 0.16], s: [1, 1.1, 0.7], v: 0 })
    .g(sph(0.05, 5, 3), a, { p: [-0.09, 1.63, 0.34] }).g(sph(0.05, 5, 3), a, { p: [0.09, 1.63, 0.34] })
    .s(cone(0.2, 0.5, 5), c, { p: [0, 2.0, -0.1], r: [-0.5, 0, 0] })
    .s(cyl(0.03, 0.03, staff ? 1.5 : 0.001, 4), '#6b4a35', { p: [0.55, 0.9, 0.15], r: [0.15, 0, -0.1] })
    .g(oct(staff ? 0.14 : 0.09), '#ffd27a', { p: staff ? [0.62, 1.7, 0.2] : [-0.42, 1.25, 0.25], s: [1, 1.4, 1] })
    .done();
}
