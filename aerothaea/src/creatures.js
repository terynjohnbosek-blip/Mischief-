import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Kit, ico, dode, oct, cyl, cone, box, tor, sph, eul, AX } from './models.js';
import { heightAt, zoneAt, rng, pickSpots, SETS, clamp, G, cutAt, GROWK } from './engine.js';
import { CREATURES } from './data.js';
import { MAT, meshesFor } from './world.js';

const EYE = '#16131c';
const legs4 = (k, col, x, y, z, r = 0.07, h = 1) => { for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.s(cyl(r, r * 1.2, h, 5), col, { p: [sx * x, y, sz * z] }); };

// Each builder faces +Z. Returns { body, wing?, fans?, sheath?, roost? } geometry sets.
export const BUILD = {
  vezhrakel() {
    const k = new Kit().s(ico(0.7), '#b9c3d6', { p: [0, 1.15, 0], s: [0.9, 0.8, 1.5], j: 0.15 })
      .s(oct(0.38), '#8a5cff', { p: [0.36, 1.48, 0.45], s: [1, 0.5, 1.3], r: [0, 0, -0.4] }).s(oct(0.38), '#8a5cff', { p: [-0.36, 1.48, 0.45], s: [1, 0.5, 1.3], r: [0, 0, 0.4] })
      .s(dode(0.32), '#d4dbe8', { p: [0, 1.05, 1.25], s: [0.9, 0.9, 1.3] }).s(sph(0.05, 5, 3), EYE, { p: [0.16, 1.15, 1.5] }).s(sph(0.05, 5, 3), EYE, { p: [-0.16, 1.15, 1.5] });
    legs4(k, '#9aa3b8', 0.35, 0.5, 0.6);
    for (let i = 0; i < 4; i++) k.s(box(0.2, 0.2, 0.36), i % 2 ? '#8a5cff' : '#9aa3b8', { p: [0, 1.05 + i * 0.16, -0.95 - i * 0.28], r: [-(0.3 + i * 0.25), 0, 0] });
    return { body: k.done() };
  },
  eshvaur() {
    const body = new Kit().s(cyl(0.2, 0.08, 1.5, 6), '#16131c', { r: [Math.PI / 2, 0, 0] }).s(sph(0.2, 6, 4), '#16131c', { p: [0, 0.02, 0.78] }).g(sph(0.04, 4, 3), '#ffe08a', { p: [0.09, 0.08, 0.92] }).g(sph(0.04, 4, 3), '#ffe08a', { p: [-0.09, 0.08, 0.92] }).done();
    const wing = new Kit().s(oct(1), '#2a2238', { p: [0.75, 0, -0.1], s: [0.85, 0.04, 0.5] }).done();
    const sheath = new Kit().s(ico(0.5), '#efe3c6', { p: [0, 1.2, 0], s: [0.65, 1.6, 0.6], j: 0.12 }).s(cone(0.12, 0.3, 5), '#d8c9a6', { p: [0, 2.05, 0] }).s(cyl(0.05, 0.08, 2.1, 4), '#7b6a58', { p: [0.18, 1.05, -0.15] }).done();
    return { body, wing, sheath };
  },
  pellivrix() {
    const k = new Kit().s(ico(0.32), '#9a96a3', { p: [0, 0.78, 0], s: [0.9, 1.1, 0.9], j: 0.08 }).s(sph(0.22, 6, 5), '#aaa6b3', { p: [0, 1.18, 0.1] })
      .s(sph(0.05, 5, 3), EYE, { p: [0.1, 1.24, 0.29] }).s(sph(0.05, 5, 3), EYE, { p: [-0.1, 1.24, 0.29] });
    for (const sx of [-1, 1]) k.s(cyl(0.06, 0.08, 0.45, 5), '#8b8794', { p: [sx * 0.16, 0.48, -0.05], r: [0.6, 0, 0] }).s(cyl(0.04, 0.06, 0.45, 5), '#8b8794', { p: [sx * 0.16, 0.2, 0.06], r: [-0.5, 0, 0] }).s(box(0.1, 0.12, 0.12), '#76727f', { p: [sx * 0.3, 0.8, 0.12] });
    const fans = new Kit();
    for (const sx of [-1, 1]) fans.g(cyl(0.4, 0.4, 0.03, 7), sx > 0 ? '#ff5d8f' : '#ffd23f', { p: [sx * 0.5, 0.92, 0.1], r: [0, 0, sx * 1.1] });
    return { body: k.done(), fans: fans.done() };
  },
  drovethrak() {
    const k = new Kit().s(ico(0.6), '#cdaa8c', { p: [0, 0.75, 0], s: [0.9, 0.6, 1.6], j: 0.12 });
    for (let i = 0; i < 4; i++) k.s(tor(0.56, 0.06, 10, 3), i % 2 ? '#3a86ff' : '#e63946', { p: [0, 0.75, -0.6 + i * 0.4], s: [0.95, 0.68, 1] });
    for (const sx of [-1, 1]) for (const z of [-0.6, 0, 0.6]) k.s(cyl(0.05, 0.08, 0.55, 4), '#a8876c', { p: [sx * 0.42, 0.27, z], r: [0, 0, sx * 0.25] });
    for (let i = 0; i < 4; i++) { const x = (i - 1.5) * 0.24; k.s(cyl(0.06, 0.09, 0.5, 5), '#d9b89b', { p: [x, 1.0, 0.95], r: [0.7, 0, x * 0.6] }).s(cone(0.2, 0.42, 6), '#f1c6d2', { p: [x * 1.4, 1.22, 1.25], r: [-2.1, 0, x * 0.8] }); }
    return { body: k.done() };
  },
  thaelvori() {
    const k = new Kit().s(dode(0.8), '#8f889c', { p: [0, 2.15, 0], s: [1.5, 0.45, 1.1], j: 0.2 })
      .s(tor(0.16, 0.03, 8, 3, Math.PI), '#e9f6ff', { p: [0.08, 1.85, 0], r: [0, 0, Math.PI] }).s(tor(0.16, 0.03, 8, 3, Math.PI), '#e9f6ff', { p: [-0.18, 1.85, 0], r: [0, 0, Math.PI] })
      .t(ico(0.42), '#c6f3ff', { p: [0, 1.25, 0], s: [0.85, 1.45, 0.85], j: 0.06 })
      .s(tor(0.2, 0.035, 10, 3), '#ff7aa8', { p: [0, 1.0, 0], r: [Math.PI / 2, 0, 0] }).s(tor(0.17, 0.035, 10, 3), '#5ab0ff', { p: [0, 1.45, 0], r: [Math.PI / 2, 0, 0] });
    for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283; k.t(cone(0.04, 0.7, 3), '#e2fbff', { p: [Math.cos(a) * 0.18, 0.45, Math.sin(a) * 0.18], r: [Math.PI + Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5] }); }
    return { body: k.done() };
  },
  zorveltu() {
    const k = new Kit(); const cols = ['#ff4d6d', '#ffd23f', '#3ddc97', '#4cc9f0', '#b388ff', '#ff8c42'];
    cols.forEach((c, i) => k.s(tor(0.34 + (i % 3) * 0.05, 0.07, 12, 4), c, { p: [Math.cos(i * 1.1) * 0.15, 0.9 + Math.sin(i * 2.3) * 0.15, Math.sin(i * 1.1) * 0.15], r: [i * 0.9, i * 1.7, i * 0.5] }));
    for (let i = 0; i < 3; i++) { const a = i * 2.09; k.s(cyl(0.05, 0.07, 0.55, 4), '#ff8c42', { p: [Math.cos(a) * 0.25, 0.28, Math.sin(a) * 0.25], r: [Math.sin(a) * 0.3, 0, -Math.cos(a) * 0.3] }); }
    return { body: k.done() };
  },
  kravosh() {
    const k = new Kit().s(dode(0.6), '#7c7468', { p: [0, 0.78, 0], s: [1, 0.8, 1.4], j: 0.15 }).s(dode(0.3), '#6b6358', { p: [0.42, 1.08, 0.38], j: 0.08 }).s(dode(0.3), '#6b6358', { p: [-0.42, 1.08, 0.38], j: 0.08 })
      .s(dode(0.32), '#857c70', { p: [0, 0.68, 0.95], s: [0.9, 0.8, 1.2] }).s(cone(0.14, 0.35, 5), '#6b6358', { p: [0, 0.6, 1.3], r: [Math.PI / 2, 0, 0] })
      .s(sph(0.045, 4, 3), EYE, { p: [0.15, 0.8, 1.15] }).s(sph(0.045, 4, 3), EYE, { p: [-0.15, 0.8, 1.15] });
    for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) k.s(dode(0.11), '#c2b9ab', { p: [sx * (0.42 + Math.cos(i * 2.1) * 0.12), 1.3, 0.38 + Math.sin(i * 2.1) * 0.12], j: 0.04 });
    legs4(k, '#6b6358', 0.36, 0.25, 0.5, 0.13, 0.5);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.s(sph(0.16, 5, 3), '#a39a8c', { p: [sx * 0.36, 0.04, sz * 0.5], s: [1, 0.45, 1.2] });
    return { body: k.done() };
  },
  oruvane() {
    const k = new Kit().s(ico(0.42), '#ece6f2', { p: [0, 1.85, 0], s: [0.8, 0.6, 1.25], j: 0.06 }).s(tor(0.26, 0.05, 10, 3), '#d6cce6', { p: [0, 2.4, 0.15], r: [0, Math.PI / 2, 0] });
    for (let i = 0; i < 4; i++) k.s(box(0.04, 0.4, 0.04), '#c9bfd9', { p: [0.3 * (i % 2 ? 1 : -1), 1.75, -0.3 + (i >> 1) * 0.5], r: [0, 0, (i % 2 ? 0.5 : -0.5)] });
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.s(cone(0.05, 2.15, 4), '#4b4458', { p: [sx * 0.62, 0.95, sz * 0.75], r: [Math.PI - sz * 0.42, 0, Math.PI + sx * 0.36] });
    for (let i = 0; i < 11; i++) k.s(cyl(0.012, 0.012, 0.6, 3), '#9b5de5', { p: [-0.25 + i * 0.05, 1.42, Math.sin(i) * 0.1] });
    return { body: k.done() };
  },
  cathedral() {
    const k = new Kit().s(ico(0.55), '#c8a27a', { p: [0, 1.35, 0], s: [0.8, 0.8, 1.5], j: 0.1 }).s(cyl(0.12, 0.17, 0.75, 5), '#c8a27a', { p: [0, 1.78, 0.68], r: [0.7, 0, 0] })
      .s(dode(0.26), '#d6b28b', { p: [0, 2.12, 1.0], s: [0.8, 0.8, 1.35] }).s(sph(0.045, 4, 3), EYE, { p: [0.13, 2.2, 1.18] }).s(sph(0.045, 4, 3), EYE, { p: [-0.13, 2.2, 1.18] });
    legs4(k, '#a8845f', 0.24, 0.6, 0.55, 0.05, 1.2);
    for (const sd of [-1, 1]) {
      k.s(cone(0.06, 1.0, 4), '#ff7f6e', { p: [sd * 0.22, 2.7, 0.95], r: [0, 0, -sd * 0.45] });
      for (let b = 0; b < 3; b++) { const y = 2.5 + b * 0.25, x = sd * (0.3 + b * 0.12); k.s(cone(0.035, 0.5, 4), b % 2 ? '#ff9eb5' : '#ff7f6e', { p: [x + sd * 0.15, y + 0.15, 0.95 + (b - 1) * 0.12], r: [(b - 1) * 0.5, 0, -sd * (1.0 + b * 0.2)] }).g(sph(0.05, 4, 3), '#ffd1dc', { p: [x + sd * 0.38, y + 0.3, 0.95 + (b - 1) * 0.2] }); }
    }
    return { body: k.done() };
  },
  lanternlung() {
    const k = new Kit().t(ico(0.42), '#c9fff1', { p: [0, 0.55, 0], s: [1, 0.78, 1.05], j: 0.05 }).g(sph(0.12, 6, 4), '#7dffb2', { p: [0.12, 0.55, 0.02] }).g(sph(0.12, 6, 4), '#5ae8ff', { p: [-0.12, 0.55, 0.02] })
      .s(sph(0.06, 5, 3), EYE, { p: [0.15, 0.7, 0.38] }).s(sph(0.06, 5, 3), EYE, { p: [-0.15, 0.7, 0.38] });
    legs4(k, '#9fe8d8', 0.25, 0.18, 0.22, 0.04, 0.36);
    for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283; k.t(cone(0.03, 0.45, 3), '#d8fff5', { p: [Math.cos(a) * 0.36, 0.25, Math.sin(a) * 0.36], r: [Math.PI, 0, 0] }); }
    return { body: k.done() };
  },
  rootwaddle() {
    const k = new Kit().s(dode(0.7), '#8a6a4a', { p: [0, 0.68, 0], s: [1.1, 0.55, 1.25], j: 0.12 }).s(cyl(0.8, 0.85, 0.12, 9), '#6e5238', { p: [0, 0.5, 0], s: [1, 1, 1.15] })
      .s(cyl(0.07, 0.12, 0.8, 5), '#6b4a35', { p: [0.05, 1.3, -0.05], r: [0, 0, -0.2] }).s(ico(0.45), '#4caf50', { p: [0.15, 1.8, -0.05], s: [1.2, 0.8, 1.1], j: 0.12 }).s(ico(0.28), '#7bd389', { p: [-0.3, 1.55, 0.2] })
      .s(sph(0.21, 6, 4), '#9c8a6a', { p: [0, 0.5, 0.95] }).s(sph(0.04, 4, 3), EYE, { p: [0.09, 0.58, 1.13] }).s(sph(0.04, 4, 3), EYE, { p: [-0.09, 0.58, 1.13] })
      .g(sph(0.06, 4, 3), '#ffd23f', { p: [0.35, 1.0, 0.45] }).g(sph(0.06, 4, 3), '#ff5d8f', { p: [-0.4, 0.98, -0.3] });
    legs4(k, '#7d6d55', 0.48, 0.22, 0.48, 0.14, 0.42);
    return { body: k.done() };
  },
  gloomflutter() {
    const body = new Kit().s(ico(0.24), '#3a2d4a', { s: [0.8, 0.8, 1.3], j: 0.05 }).s(sph(0.16, 6, 4), '#46365a', { p: [0, 0.03, 0.3] })
      .s(cone(0.06, 0.2, 4), '#3a2d4a', { p: [0.08, 0.2, 0.32] }).s(cone(0.06, 0.2, 4), '#3a2d4a', { p: [-0.08, 0.2, 0.32] }).g(sph(0.035, 4, 3), '#ffcf5a', { p: [0.07, 0.06, 0.45] }).g(sph(0.035, 4, 3), '#ffcf5a', { p: [-0.07, 0.06, 0.45] }).done();
    const wing = new Kit().s(oct(1), '#4b2a6b', { p: [0.6, 0, 0], s: [0.65, 0.03, 0.5] }).s(box(0.5, 0.05, 0.08), '#ff9f1c', { p: [0.55, 0.01, 0.12] }).s(box(0.4, 0.05, 0.06), '#ff9f1c', { p: [0.6, 0.01, -0.12] }).done();
    const roost = new Kit().s(cyl(0.07, 0.1, 3.2, 5), '#6b4a35', { p: [0, 2.6, 0], r: [0, 0, Math.PI / 2] }).s(ico(0.22), '#3a2d4a', { p: [-0.6, 2.25, 0], s: [0.8, 1.4, 0.8] }).s(ico(0.2), '#3a2d4a', { p: [0.4, 2.27, 0.05], s: [0.8, 1.3, 0.8] }).done();
    return { body, wing, roost };
  },
};

// ---------- geometry per species, with a few colour variants ----------
const GEO = {}, VARS = {};
const isSet = (v) => v && typeof v === 'object' && !Array.isArray(v) && (v.solid || v.glow || v.glass);
function tintSet(set, dh, ds, dl) {
  const out = {}, col = new THREE.Color();
  for (const k in set) {
    const c = set[k].clone(), a = c.attributes.color;
    for (let i = 0; i < a.count; i++) { col.setRGB(a.getX(i), a.getY(i), a.getZ(i)); col.offsetHSL(dh, ds, dl); a.setXYZ(i, col.r, col.g, col.b); }
    out[k] = c;
  }
  return out;
}
// Her creatures only vary in lightness, so their described colours stay true; proposals may shift hue a little.
function variants(sp) {
  if (VARS[sp.id]) return VARS[sp.id];
  const base = (GEO[sp.id] ||= BUILD[sp.id]()), out = [base];
  const shifts = sp.src === 'bestiary' ? [[0, 0, -0.045], [0, 0, 0.04]] : [[0.035, 0.02, 0.02], [-0.03, 0.04, -0.04]];
  for (const [dh, ds, dl] of shifts) { const v = {}; for (const k in base) v[k] = isSet(base[k]) ? tintSet(base[k], dh, ds, dl) : base[k]; out.push(v); }
  return (VARS[sp.id] = out);
}
function flipWinding(g) { for (const name in g.attributes) { const at = g.attributes[name], n = at.itemSize, A = at.array; for (let i = 0; i < at.count; i += 3) for (let k = 0; k < n; k++) { const t = A[(i + 1) * n + k]; A[(i + 1) * n + k] = A[(i + 2) * n + k]; A[(i + 2) * n + k] = t; } at.needsUpdate = true; } }
function combine(parts) {
  const out = {};
  for (const key of ['solid', 'glow', 'glass']) {
    const gs = [];
    for (const p of parts) { const src = p.set && p.set[key]; if (!src) continue; const c = src.clone(); if (p.m) c.applyMatrix4(p.m); if (p.flip) flipWinding(c); gs.push(c); }
    if (gs.length) { const m = mergeGeometries(gs); m.computeBoundingSphere(); out[key] = m; }
  }
  return out;
}
// Notebook picture: the whole animal (wings, neck, loops of the back), not just its body.
// a creature's model on its own (the add-ons use this for companions and meetings)
export function modelOf(id) {
  const o = (GEO[id] ||= BUILD[id]()), g = new THREE.Group(), i = new THREE.Group(); let wl, wr; g.add(i); meshesFor(o.body, i);
  if (o.wing) { wl = new THREE.Group(); wr = new THREE.Group(); meshesFor(o.wing, wl); meshesFor(o.wing, wr); wr.scale.x = -1; i.add(wl, wr); }
  if (o.fans) { const f = new THREE.Group(); meshesFor(o.fans, f); i.add(f); f.scale.setScalar(0.25); }
  if (o.neck) { const n = new THREE.Group(); n.position.set(...o.neckAt); n.rotation.x = 0.3; meshesFor(o.neck, n); i.add(n); }
  return { outer: g, inner: i, wl, wr };
}
export const thumbSet = (id) => {
  const g = (GEO[id] ||= BUILD[id]());
  if (id === 'eshvaur') return g.sheath;
  if (id === 'gloomflutter') return g.roost;
  if (g.thumb) return g.thumb;
  const parts = [{ set: g.body }], M4 = () => new THREE.Matrix4();
  if (g.wing) parts.push({ set: g.wing, m: M4().makeRotationZ(0.18) }, { set: g.wing, m: M4().makeScale(-1, 1, 1).multiply(M4().makeRotationZ(0.18)), flip: true });
  if (g.neck) parts.push({ set: g.neck, m: M4().makeTranslation(g.neckAt[0], g.neckAt[1], g.neckAt[2]) });
  if (g.seg) for (let i = 0; i < 2; i++) parts.push({ set: g.seg, m: M4().makeTranslation(0, -0.6, -3.4 - i * 4.2) });
  if (g.fans) parts.push({ set: g.fans });
  return (g.thumb = parts.length > 1 ? combine(parts) : g.body);
};

function waterDir(x, z) { let best = [0, 1], bh = 1e9; for (let a = 0; a < 6.28; a += 0.4) { const h = heightAt(x + Math.cos(a) * 14, z + Math.sin(a) * 14); if (h < bh) { bh = h; best = [Math.cos(a), Math.sin(a)]; } } return best; }
// Circles of deep heart water big enough for a serpent to swim round.
function waterLoops(n, r) {
  const out = [];
  for (let t = 0; t < 5000 && out.length < n; t++) {
    const x = (r() - 0.5) * G.WW, z = (r() - 0.5) * G.WH;
    if (zoneAt(x, z) !== 1 || heightAt(x, z) > -3) continue;
    let R = 0;
    for (const rr of [34, 28, 22, 17, 13]) { let ok = true; for (let k = 0; k < 20 && ok; k++) { const a = k / 20 * 6.283; if (heightAt(x + Math.cos(a) * rr, z + Math.sin(a) * rr) > -1.4) ok = false; } if (ok) { R = rr; break; } }
    if (R && out.every((o) => Math.hypot(o[0] - x, o[1] - z) > o[2] + R + 8)) out.push([x, z, R]);
  }
  return out;
}

export function spawnCreatures(scene, targets, world = 'region') {
  const r = rng(314 + world.length), list = [];
  const make = (sp, vars, x, z, scale, extra = {}) => {
    const geo = vars[(r() * vars.length) | 0];
    const c = { sp, home: [x, z], x, z, y: heightAt(x, z), yaw: r() * 6.28, tx: x, tz: z, state: 'idle', timer: r() * 4, ph: r() * 100, vis: true, seed: r(), scale, ...extra };
    c.outer = new THREE.Group(); c.inner = new THREE.Group(); c.outer.add(c.inner); scene.add(c.outer);
    meshesFor(geo.body, c.inner);
    if (geo.wing) { c.wl = new THREE.Group(); c.wr = new THREE.Group(); meshesFor(geo.wing, c.wl); meshesFor(geo.wing, c.wr); c.wr.scale.x = -1; c.inner.add(c.wl, c.wr); }
    if (geo.fans) { c.fans = new THREE.Group(); meshesFor(geo.fans, c.fans); c.inner.add(c.fans); c.fans.scale.setScalar(0.25); }
    if (geo.neck) { c.neck = new THREE.Group(); c.neck.position.set(...geo.neckAt); c.neck.rotation.x = 0.3; meshesFor(geo.neck, c.neck); c.inner.add(c.neck); }
    if (geo.seg) { c.segs = []; for (let i = 0; i < 5; i++) { const s = new THREE.Group(); meshesFor(geo.seg, s); s.scale.setScalar(scale * (1 - i * 0.07)); scene.add(s); c.segs.push(s); } }
    const fx = 0.92 + r() * 0.16, fy = 0.9 + r() * 0.2; // no two quite the same build
    c.outer.scale.set(scale * fx, scale * fy, scale * (2 - fx));
    if (sp.bodyR) c.colR = sp.bodyR * scale;
    list.push(c); return c;
  };
  for (const sp of CREATURES.filter((c) => (c.world || 'region') === world)) {
    const vars = variants(sp), base = vars[0], K = 1.15, sz = sp.sizes || [0.85, 1.15], pickS = () => sp.size * (sz[0] + r() * (sz[1] - sz[0])) * K;
    const homes = sp.serpent ? waterLoops(sp.n, r) : pickSpots(sp.zones, world === 'region' ? Math.round(sp.n * GROWK.mob) : sp.n, r, sp.big ? 60 : sp.flyer === 'high' ? 30 : 18);
    homes.forEach((hm, hi) => {
      const [hx, hz] = hm, s = sp.ancient && hi === 0 ? sp.ancient * K : pickS();
      const c = make(sp, vars, hx, hz, s, sp.serpent ? { R: hm[2], dir: r() < 0.5 ? 1 : -1 } : {});
      if (base.sheath) { const g = new THREE.Group(); g.position.set(hx, heightAt(hx, hz) - 0.1, hz); g.rotation.y = r() * 6; scene.add(g); meshesFor(base.sheath, g); c.sheath = g; targets.push({ kind: 'creature', id: sp.id, pos: new THREE.Vector3(hx, g.position.y + 1.2, hz), r: 4.5 }); c.wd = waterDir(hx, hz); }
      if (base.roost) { const g = new THREE.Group(); g.position.set(hx, heightAt(hx, hz), hz); scene.add(g); meshesFor(base.roost, g); c.roost = g; targets.push({ kind: 'creature', id: sp.id, pos: new THREE.Vector3(hx, g.position.y + 2.2, hz), r: 4.5, roost: c }); }
      targets.push({ kind: 'creature', id: sp.id, pos: new THREE.Vector3(), r: sp.sketchR || 6 + (sp.skittish || 0) * 7 + (sp.flyer ? 6 : 0), c, tall: !!sp.tall });
      // the rest of its group, then young ones keeping close
      const u = (sp.bodyR ? sp.bodyR * 2.4 : 1.6) * s;
      const gn = sp.group ? sp.group[0] + Math.floor(r() * (sp.group[1] - sp.group[0] + 1)) - 1 : 0;
      for (let i = 0; i < gn; i++) { const a = (i + 0.5) / gn * 6.283 + r() - 0.5, d = u * (1 + r() * 1.1), ox = Math.cos(a) * d, oz = Math.sin(a) * d; make(sp, vars, hx + ox, hz + oz, pickS(), { leader: c, off: [ox, oz] }); }
      const yn = sp.young ? Math.floor(r() * (sp.young + 1)) : 0;
      for (let i = 0; i < yn; i++) { const side = i % 2 ? 1 : -1, ox = side * (0.55 + r() * 0.4) * u, oz = -(0.15 + r() * 0.45) * u; make(sp, vars, hx + ox, hz + oz, s * (0.38 + r() * 0.14), sp.id === 'thaelvori' ? { young: true } : { leader: c, off: [ox, oz], young: true }); }
    });
  }
  return list;
}

function startFlee(c, player) { c.state = 'flee'; c.timer = 2.5; const a = Math.atan2(c.x - player.x, c.z - player.z) + (Math.random() - 0.5); c.tx = c.x + Math.sin(a) * 14; c.tz = c.z + Math.cos(a) * 14; }
function turnTo(c, want, rate) { let dy = want - c.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); c.yaw += clamp(dy, -rate, rate); }
const STILT = { potstack: 1, easelstrider: 1, oruvane: 1 };
function bodyLang(c, sp, moving, dt) {
  const inn = c.inner;
  inn.rotation.set(0, 0, 0); inn.position.set(0, 0, 0); inn.scale.set(1, 1, 1);
  if (sp.hopper && moving) { const hop = Math.abs(Math.sin(c.ph * 7)); inn.position.y = hop * 0.6; if (c.fans) c.fans.scale.setScalar(hop > 0.5 ? 1 : 0.25); }
  else if (c.fans) c.fans.scale.setScalar(0.25);
  if (moving && !sp.hopper) { const f = c.ph * 6 * Math.max(0.45, sp.speed) * (c.young ? 1.5 : 1); inn.position.y = Math.abs(Math.sin(f)) * (sp.big ? 0.12 : 0.06); inn.rotation.z = Math.sin(f) * (STILT[sp.id] ? 0.06 : 0.04); }
  if (c.state === 'special') {
    const u = smoothIn(c.timer, sp.id === 'drovethrak' ? 9 : sp.id === 'zorveltu' ? 6 : 3);
    if (sp.id === 'vezhrakel') { inn.rotation.x = -1.0 * u; inn.position.y = 0.4 * u; }
    if (sp.id === 'kravosh') { inn.rotation.z = Math.sin(c.ph * 40) * 0.08 * u; inn.rotation.x = 0.25 * u; }
    if (sp.id === 'drovethrak') inn.scale.set(1 + 0.25 * u, 1 - 0.72 * u, 1 + 0.15 * u);
    if (sp.id === 'zorveltu') { inn.scale.setScalar(1 - 0.35 * u); inn.rotation.y = c.ph * 2 * u; }
  }
  if (sp.id === 'oruvane') inn.rotation.y = Math.sin(c.ph * 0.3) * 0.15;
  if (sp.id === 'hillback') inn.scale.y = 1 + Math.sin(c.ph * 0.7) * 0.012;
  if (c.neck) { const want = moving ? 0.3 : (Math.sin(c.ph * 0.12 + c.seed * 9) > 0.15 ? -0.3 : 0.75); c.neck.rotation.x += (want - c.neck.rotation.x) * Math.min(1, dt * 0.7); c.neck.rotation.z = Math.sin(c.ph * 0.4) * 0.05; }
}

export function updateCreatures(list, dt, t, hour, player, shadow, dummy) {
  let si = 0;
  const night = hour < 5.5 || hour > 19.5, dusk = hour < 5.5 || hour > 17.6;
  for (const c of list) {
    const sp = c.sp, dx0 = c.x - player.x, dz0 = c.z - player.z, dist = Math.hypot(dx0, dz0);
    const near = dist < (sp.view || 150) * (c.young ? 0.75 : 1);
    c.outer.visible = near;
    if (c.segs) for (const s of c.segs) s.visible = near;
    if (!near) continue;
    c.ph += dt;
    const inn = c.inner, shoreOK = sp.zones === 'shore' ? -0.6 : 0.15;
    if (sp.flyer === 'high') {
      // wide, slow circles far overhead, wings rippling
      const k = c.ph * 0.045 + c.seed * 10, R = 50 + c.seed * 30;
      const nx = c.home[0] + Math.cos(k) * R, nz = c.home[1] + Math.sin(k) * R * 0.8;
      c.yaw = Math.atan2(nx - c.x, nz - c.z); c.x = nx; c.z = nz;
      c.y = Math.max(heightAt(nx, nz), 0) + 30 + c.seed * 12 + Math.sin(k * 3) * 2.5;
      const flap = Math.sin(c.ph * 1.2) * 0.32; c.wl.rotation.z = flap; c.wr.rotation.z = -flap;
      inn.rotation.z = -0.16; inn.position.y = Math.sin(c.ph * 1.2 + 1) * 0.3;
    } else if (sp.flyer) {
      const active = sp.flyer === 'dusk' ? dusk : sp.flyer === 'day' ? !night : night;
      c.outer.visible = active;
      if (c.roost) c.roost.visible = !active;
      if (!active) continue;
      const k = c.ph * (sp.flyer === 'dusk' ? 0.22 : 0.5) + c.seed * 10;
      let cx = c.home[0], cz = c.home[1];
      if (c.wd) { cx += c.wd[0] * 16; cz += c.wd[1] * 16; }
      const R = sp.flyer === 'dusk' ? 13 : sp.flyer === 'day' ? 10 : 7;
      const nx = cx + Math.cos(k) * R + Math.sin(k * 2.3) * 3, nz = cz + Math.sin(k) * R * (sp.flyer === 'night' ? Math.cos(k) : 1);
      c.yaw = Math.atan2(nx - c.x, nz - c.z); c.x = nx; c.z = nz;
      c.y = Math.max(heightAt(nx, nz), 0) + (sp.flyer === 'dusk' ? 6 + Math.sin(k * 1.7) * 2.5 : sp.flyer === 'day' ? 5 + Math.sin(k * 1.3) * 2 : 3.5 + Math.sin(k * 3) * 1.2);
      const flap = sp.flyer === 'dusk' ? Math.sin(c.ph * 3) * 0.25 : Math.sin(c.ph * 16) * 0.8;
      c.wl.rotation.z = flap; c.wr.rotation.z = -flap; inn.rotation.z = Math.sin(k) * 0.3;
    } else if (sp.jumper) {
      c.timer -= dt;
      if (c.timer <= 0 && !c.leap) { c.leap = 0.001; c.yaw = Math.random() * 6.28; c.timer = 3 + Math.random() * 5; }
      if (c.leap) { c.leap += dt / 1.3; const u = Math.min(1, c.leap); c.x = c.home[0] + Math.sin(c.yaw) * (u - 0.5) * 7; c.z = c.home[1] + Math.cos(c.yaw) * (u - 0.5) * 7; c.y = -0.3 + Math.sin(u * Math.PI) * 2.8; inn.rotation.x = (u - 0.5) * 1.6; if (u >= 1) c.leap = 0; }
      c.outer.visible = !!c.leap;
    } else if (sp.serpent) {
      // round and round the deep water; the head surfaces now and then, the loops of its back rise and sink in turn
      c.s = (c.s ?? c.seed * 6.283) + dt * 2.4 / c.R * c.dir;
      const at = (s) => [c.home[0] + Math.cos(s) * c.R, c.home[1] + Math.sin(s) * c.R], head = (s) => Math.atan2(-Math.sin(s) * c.dir, Math.cos(s) * c.dir);
      [c.x, c.z] = at(c.s); c.yaw = head(c.s);
      const up = Math.max(0, Math.sin(c.ph * 0.3 + c.seed * 5)); c.y = (-6.8 + 6.0 * Math.sqrt(up)) * c.scale;
      const gap = 4.2 * c.scale;
      c.segs.forEach((g, i) => { const s2 = c.s - c.dir * (i + 1) * gap / c.R, q = at(s2); g.position.set(q[0], (-1.15 + Math.sin(c.ph * 1.7 - i * 0.9) * 0.75) * c.scale, q[1]); g.rotation.y = head(s2); });
    } else if (sp.id === 'thaelvori') {
      const hgt = heightAt(c.x, c.z); c.y = Math.max(hgt, -0.4) - 0.35;
      inn.rotation.z = Math.sin(c.ph * 0.8) * 0.06; inn.position.y = Math.sin(c.ph * 1.3) * 0.05;
    } else if (c.leader) {
      // herd members and young keep their place beside the leader, and run when it runs
      const L = c.leader;
      if (sp.skittish > 0.5 && dist < 3 + sp.skittish * 4 && L.state !== 'flee') startFlee(L, player);
      const ca = Math.cos(L.yaw), sa = Math.sin(L.yaw), tx = L.x + c.off[0] * ca + c.off[1] * sa, tz = L.z - c.off[0] * sa + c.off[1] * ca;
      const dx = tx - c.x, dz = tz - c.z, d = Math.hypot(dx, dz);
      let moving = false;
      if (d > 0.5 * c.scale) {
        const spd = Math.min(d, sp.speed * (L.state === 'flee' ? 2.9 : d > 6 * c.scale ? 2 : 1.25) * (c.young ? 1.2 : 1) * dt), nx = c.x + dx / d * spd, nz = c.z + dz / d * spd;
        if (heightAt(nx, nz) > shoreOK && !cutAt(nx, nz)) { c.x = nx; c.z = nz; moving = true; } else if (d > 25 && !cutAt(tx, tz)) { c.x = tx; c.z = tz; }
        turnTo(c, Math.atan2(dx, dz), (sp.big ? 1.2 : 5) * dt);
      } else turnTo(c, L.yaw, 1.5 * dt);
      c.y = Math.max(heightAt(c.x, c.z), sp.zones === 'shore' ? -0.3 : 0);
      bodyLang(c, sp, moving, dt);
    } else {
      // ground walkers
      c.timer -= dt;
      if (sp.skittish > 0.5 && dist < 3 + sp.skittish * 4 && c.state !== 'flee') startFlee(c, player);
      if (c.timer <= 0) {
        if (c.state === 'walk' || c.state === 'flee' || c.state === 'special') { c.state = 'idle'; c.timer = sp.big ? 4 + Math.random() * 7 : 2 + Math.random() * 4; }
        else if (Math.random() < 0.35 && ['vezhrakel', 'kravosh', 'drovethrak', 'zorveltu'].includes(sp.id)) { c.state = 'special'; c.timer = sp.id === 'drovethrak' ? 9 : sp.id === 'zorveltu' ? 6 : 3; }
        else {
          const W = sp.wander || 12;
          for (let i = 0; i < 6; i++) { const a = Math.random() * 6.28, d = 4 + Math.random() * W; const tx = c.home[0] + Math.cos(a) * d, tz = c.home[1] + Math.sin(a) * d; const h = heightAt(tx, tz); if ((h > 0.3 || sp.zones === 'shore') && !cutAt(tx, tz)) { c.tx = tx; c.tz = tz; break; } }
          c.state = 'walk'; c.timer = sp.big ? 16 + Math.random() * 14 : 6 + Math.random() * 5;
        }
      }
      let moving = false;
      if (c.state === 'walk' || c.state === 'flee') {
        const dx = c.tx - c.x, dz = c.tz - c.z, d = Math.hypot(dx, dz);
        if (d > 0.4) {
          const spd = sp.speed * (c.state === 'flee' ? 2.6 : 1) * dt, nx = c.x + dx / d * spd, nz = c.z + dz / d * spd;
          if (heightAt(nx, nz) > shoreOK && !cutAt(nx, nz)) { c.x = nx; c.z = nz; moving = true; } else c.timer = 0;
          turnTo(c, Math.atan2(dx, dz), (sp.big ? 1.0 : 4) * dt);
        } else c.timer = Math.min(c.timer, 0.2);
      }
      c.y = Math.max(heightAt(c.x, c.z), sp.zones === 'shore' ? -0.3 : 0);
      bodyLang(c, sp, moving, dt);
    }
    c.outer.position.set(c.x, c.y, c.z); c.outer.rotation.y = c.yaw;
    if (shadow && c.outer.visible && !sp.flyer && !sp.jumper && !sp.serpent && sp.id !== 'thaelvori') { dummy.position.set(c.x, heightAt(c.x, c.z) + 0.06, c.z); dummy.rotation.set(-Math.PI / 2, 0, 0); dummy.scale.setScalar((sp.shadow || 1.3) * c.scale); dummy.updateMatrix(); shadow.setMatrixAt(si++, dummy.matrix); }
  }
  if (shadow) { shadow.count = si; shadow.instanceMatrix.needsUpdate = true; }
}
const smoothIn = (timer, total) => { const t = clamp(timer / total, 0, 1); const e = Math.min(1, Math.min(t, 1 - t) * 5); return e * e * (3 - 2 * e); };

// ---------- slice two creatures ----------
const neon = ['#ff3d7f', '#00c2a8', '#ffd23f', '#7b5cff', '#ff8a3d'];
Object.assign(BUILD, {
  prismback() { const k = new Kit().s(ico(0.55), '#4a4060', { p: [0, 0.7, 0], s: [0.9, 0.7, 1.4], j: 0.08 }).s(dode(0.25), '#5a5070', { p: [0, 0.6, 0.85] }).s(sph(0.04, 4, 3), EYE, { p: [0.1, 0.68, 1.05] }).s(sph(0.04, 4, 3), EYE, { p: [-0.1, 0.68, 1.05] }); for (let i = 0; i < 7; i++) k.s(oct(0.22), ['#4cc9f0', '#ff6f9c', '#ffd23f', '#7dffb2'][i % 4], { p: [((i % 3) - 1) * 0.3, 1.05 + (i % 2) * 0.08, -0.6 + i * 0.2], s: [1, 1.5, 1], v: 0.3 }); legs4(k, '#3a3050', 0.35, 0.22, 0.45, 0.07, 0.45); return { body: k.done() }; },
  velvetmaw() { const k = new Kit().s(cyl(0.3, 0.2, 1.1, 7), '#4f8a3a', { p: [0, 0.55, 0] }); for (let i = 0; i < 6; i++) { const a = i * 1.05; k.s(cone(0.3, 0.9, 3), i % 2 ? '#ff9ad5' : '#ffffff', { p: [Math.cos(a) * 0.45, 1.15, Math.sin(a) * 0.45], r: [Math.sin(a) * 1.1, 0, -Math.cos(a) * 1.1], s: [1, 1, 0.3] }); } k.s(cyl(0.03, 0.03, 0.8, 3), '#7ec46a', { p: [0.2, 1.4, 0.3], r: [0.8, 0, 0.3] }).s(cyl(0.03, 0.03, 0.8, 3), '#7ec46a', { p: [-0.2, 1.4, 0.3], r: [0.8, 0, -0.3] }).g(sph(0.05, 4, 3), '#ffef7a', { p: [0, 1.25, 0.1] }); return { body: k.done() }; },
  spindlekin() { const k = new Kit().s(sph(0.35, 7, 5), '#8a5a3a', { p: [0, 0.65, 0], s: [0.9, 0.8, 1.3] }).s(sph(0.22, 6, 4), '#a06a42', { p: [0, 0.72, 0.42] }).g(sph(0.06, 4, 3), '#7dfff0', { p: [0.09, 0.8, 0.6] }).g(sph(0.06, 4, 3), '#7dfff0', { p: [-0.09, 0.8, 0.6] }); for (let i = 0; i < 8; i++) { const sx = i % 2 ? 1 : -1, z = (Math.floor(i / 2) - 1.5) * 0.22; k.s(cyl(0.025, 0.025, 0.6, 3), '#5a3a2a', { p: [sx * 0.35, 0.55, z], r: [0, 0, sx * 1.0] }).s(cyl(0.02, 0.02, 0.5, 3), '#5a3a2a', { p: [sx * 0.6, 0.25, z], r: [0, 0, -sx * 0.3] }); } return { body: k.done() }; },
  shatterfin() { const k = new Kit().s(oct(0.4), '#9fd8ff', { s: [0.6, 0.6, 1.8] }).t(oct(0.6), '#e2f6ff', { p: [0.6, 0.1, 0], s: [1.2, 0.05, 0.8] }).t(oct(0.6), '#e2f6ff', { p: [-0.6, 0.1, 0], s: [1.2, 0.05, 0.8] }).t(cone(0.3, 0.6, 3), '#e2f6ff', { p: [0, 0, -0.85], r: [Math.PI / 2, 0, 0], s: [0.2, 1, 1] }).g(sph(0.04, 4, 3), '#ffffff', { p: [0.12, 0.08, 0.6] }); return { body: k.done() }; },
  spiralscourge() { const k = new Kit(); for (let i = 0; i < 9; i++) { const z = 1.2 - i * 0.3; k.s(sph(0.22 - i * 0.008, 6, 4), i % 2 ? '#5d7d3a' : '#4a6a2e', { p: [0, 0.3, z] }).s(cone(0.1, 0.6, 3), '#7bd389', { p: [0.12, 0.6, z], r: [0, 0, -0.6], s: [1, 1, 0.3] }).s(cone(0.1, 0.6, 3), '#7bd389', { p: [-0.12, 0.6, z], r: [0, 0, 0.6], s: [1, 1, 0.3] }); for (const sx of [-1, 1]) k.s(cyl(0.02, 0.02, 0.32, 3), '#3a4a22', { p: [sx * 0.24, 0.13, z], r: [0, 0, sx * 0.6] }); } return { body: k.s(sph(0.04, 4, 3), EYE, { p: [0.08, 0.38, 1.4] }).s(sph(0.04, 4, 3), EYE, { p: [-0.08, 0.38, 1.4] }).done() }; },
  purlhound() { const k = new Kit().s(ico(0.6), '#ff8fa0', { p: [0, 1.05, 0], s: [0.85, 0.75, 1.4], j: 0.06 }).s(dode(0.32), '#ffa8b5', { p: [0, 1.2, 1.0] }).s(cyl(0.06, 0.06, 0.06, 6), EYE, { p: [0.12, 1.3, 1.27], r: [Math.PI / 2, 0, 0] }).s(cyl(0.06, 0.06, 0.06, 6), EYE, { p: [-0.12, 1.3, 1.27], r: [Math.PI / 2, 0, 0] }); for (let i = 0; i < 4; i++) k.s(tor(0.5, 0.04, 10, 3), '#ffe1ec', { p: [0, 1.05, -0.5 + i * 0.32], s: [0.9, 0.8, 1] }); legs4(k, '#f5c65a', 0.32, 0.45, 0.55, 0.08, 0.9); return { body: k.s(tor(0.35, 0.05, 10, 3, Math.PI * 1.4), '#f5c65a', { p: [0, 1.2, -1.1], r: [0, Math.PI / 2, 0] }).done() }; },
  seamwing() { const body = new Kit().s(cyl(0.14, 0.08, 1, 6), '#4d6fb3', { r: [Math.PI / 2, 0, 0] }).s(sph(0.15, 6, 4), '#4d6fb3', { p: [0, 0, 0.55] }).done(); const wing = new Kit().s(oct(1), '#f5c65a', { p: [0.7, 0, 0], s: [0.75, 0.03, 0.55] }).s(box(0.5, 0.05, 0.35), '#ff8fa0', { p: [0.5, 0.01, 0.1] }).s(box(0.35, 0.05, 0.3), '#4fc1b5', { p: [0.95, 0.01, -0.1] }).s(box(0.9, 0.06, 0.03), '#ffffff', { p: [0.7, 0.02, 0.0] }).done(); return { body, wing }; },
  thimblecrab() { const k = new Kit().s(cyl(0.35, 0.45, 0.7, 10), '#d8b45a', { p: [0, 0.55, -0.1], r: [-0.3, 0, 0] }).s(sph(0.3, 6, 4), '#ff7b5a', { p: [0, 0.3, 0.25], s: [1.2, 0.6, 1] }).s(sph(0.05, 4, 3), EYE, { p: [0.1, 0.48, 0.45] }).s(sph(0.05, 4, 3), EYE, { p: [-0.1, 0.48, 0.45] }); for (const sx of [-1, 1]) { k.s(sph(0.13, 5, 4), '#ff6a4a', { p: [sx * 0.4, 0.3, 0.5] }); for (let i = 0; i < 3; i++) k.s(cyl(0.02, 0.025, 0.4, 3), '#e85a3a', { p: [sx * 0.35, 0.15, 0.1 - i * 0.18], r: [0, 0, sx * 1.1] }); } return { body: k.done() }; },
  coilworm() { const k = new Kit(); for (let i = 0; i < 9; i++) k.s(tor(0.28 - i * 0.012, 0.12, 10, 4), i % 2 ? '#d9734e' : '#e0a458', { p: [Math.sin(i * 0.7) * 0.25, 0.3, 1.0 - i * 0.28] }); return { body: k.s(sph(0.3, 6, 5), '#c86440', { p: [0, 0.38, 1.3] }).s(sph(0.05, 4, 3), EYE, { p: [0.12, 0.48, 1.55] }).s(sph(0.05, 4, 3), EYE, { p: [-0.12, 0.48, 1.55] }).done() }; },
  slipwalker() { const k = new Kit().s(ico(0.55, 1), '#b8643a', { p: [0, 1.15, 0], s: [1, 1.2, 0.9], j: 0.15 }).s(ico(0.3), '#c87448', { p: [0, 1.95, 0.05], j: 0.08 }).s(sph(0.06, 4, 3), EYE, { p: [0.12, 2.0, 0.28] }).s(sph(0.06, 4, 3), EYE, { p: [-0.12, 2.0, 0.28] }); for (const sx of [-1, 1]) k.s(cyl(0.16, 0.22, 0.7, 6), '#a0522d', { p: [sx * 0.25, 0.35, 0] }).s(cyl(0.1, 0.13, 0.7, 5), '#b8643a', { p: [sx * 0.62, 1.1, 0], r: [0, 0, sx * 0.5] }); return { body: k.t(ico(0.25), '#26c2b0', { p: [0.3, 1.45, 0.3] }).done() }; },
  kilnhen() { const k = new Kit().s(sph(0.5, 8, 6), '#c8673e', { p: [0, 0.75, 0] }).g(sph(0.3, 6, 4), '#ffb347', { p: [0, 0.6, 0.25], s: [1, 0.8, 0.6] }).s(cone(0.1, 0.25, 4), '#f2c14e', { p: [0, 0.95, 0.55], r: [Math.PI / 2, 0, 0] }).s(sph(0.05, 4, 3), EYE, { p: [0.15, 1.05, 0.42] }).s(sph(0.05, 4, 3), EYE, { p: [-0.15, 1.05, 0.42] }).s(cone(0.18, 0.4, 4), '#a0522d', { p: [0, 1.25, -0.1], s: [0.4, 1, 1] }); for (const sx of [-1, 1]) k.s(cyl(0.03, 0.03, 0.35, 3), '#8f4526', { p: [sx * 0.15, 0.18, 0] }); return { body: k.done() }; },
  puddlephant() { const k = new Kit().s(ico(0.8, 1), '#6f7f86', { p: [0, 1.1, 0], s: [1, 0.85, 1.4], j: 0.12 }).s(dode(0.4), '#7f8f96', { p: [0, 1.1, 1.15] }).s(cyl(0.1, 0.16, 0.7, 6), '#7f8f96', { p: [0, 0.8, 1.5], r: [0.4, 0, 0] }).s(sph(0.05, 4, 3), EYE, { p: [0.18, 1.25, 1.4] }).s(sph(0.05, 4, 3), EYE, { p: [-0.18, 1.25, 1.4] }); legs4(k, '#5f6f76', 0.45, 0.35, 0.6, 0.15, 0.7); for (let i = 0; i < 5; i++) k.t(sph(0.25, 6, 4), '#d9ff7a', { p: [Math.cos(i * 1.3) * 0.5, 1.6 + (i % 2) * 0.1, Math.sin(i * 1.3) * 0.7] }); return { body: k.done() }; },
  inkwhistler() { const body = new Kit().s(sph(0.3, 7, 5), '#3a2d5a', { s: [0.9, 0.9, 1.2] }).s(cone(0.06, 0.25, 4), '#ffd23f', { p: [0, 0.05, 0.4], r: [Math.PI / 2, 0, 0] }).g(sph(0.12, 5, 3), '#ff3d7f', { p: [0.2, 0.1, -0.1] }).g(sph(0.1, 5, 3), '#00c2a8', { p: [-0.2, 0.15, 0] }).s(cone(0.05, 0.5, 3), '#5a4a7a', { p: [0.08, -0.35, -0.2], r: [Math.PI, 0, 0] }).s(cone(0.05, 0.5, 3), '#5a4a7a', { p: [-0.08, -0.35, -0.2], r: [Math.PI, 0, 0] }).done(); const wing = new Kit().s(oct(1), '#7b5cff', { p: [0.45, 0, 0], s: [0.5, 0.03, 0.3] }).done(); return { body, wing }; },
  chromajester() { const k = new Kit().s(ico(0.45), '#ffd23f', { p: [0, 0.75, 0], s: [0.8, 0.8, 1.4], j: 0.06 }).s(sph(0.25, 6, 4), '#00c2a8', { p: [0, 0.85, 0.75] }).s(sph(0.09, 5, 3), '#ff3d7f', { p: [0.16, 0.98, 0.8] }).s(sph(0.09, 5, 3), '#ff3d7f', { p: [-0.16, 0.98, 0.8] }).s(tor(0.3, 0.07, 10, 3, Math.PI * 1.5), '#7b5cff', { p: [0, 0.6, -0.85], r: [0, Math.PI / 2, 0] }); for (let i = 0; i < 4; i++) k.g(box(0.62, 0.05, 0.08), neon[i], { p: [0, 1.02 - Math.abs(i - 1.5) * 0.05, -0.4 + i * 0.25] }); legs4(k, '#ff8a3d', 0.28, 0.25, 0.4, 0.05, 0.5); return { body: k.done() }; },
  quillback() { const k = new Kit().s(dode(0.55), '#6a5a4a', { p: [0, 0.6, 0], s: [1, 0.8, 1.3], j: 0.1 }).s(cone(0.18, 0.4, 5), '#7a6a5a', { p: [0, 0.5, 0.8], r: [Math.PI / 2, 0, 0] }).s(sph(0.04, 4, 3), EYE, { p: [0.12, 0.62, 0.72] }).s(sph(0.04, 4, 3), EYE, { p: [-0.12, 0.62, 0.72] }); for (let i = 0; i < 12; i++) { const a = i * 2.4, rr = 0.3 + (i % 3) * 0.1; k.s(cyl(0.025, 0.025, 1.1, 3), '#f6f2ea', { p: [Math.cos(a) * rr, 1.2, Math.sin(a) * rr * 1.2 - 0.1], r: [Math.sin(a) * 0.5 - 0.3, 0, -Math.cos(a) * 0.5] }); } legs4(k, '#4a3a2a', 0.3, 0.15, 0.4, 0.07, 0.3); return { body: k.done() }; },
  pagefold() { const body = new Kit().s(oct(0.35), '#fcfbf8', { s: [0.5, 0.5, 1.6] }).s(cone(0.08, 0.5, 3), '#fcfbf8', { p: [0, 0.25, 0.6], r: [0.8, 0, 0] }).s(cone(0.08, 0.6, 3), '#f1eee6', { p: [0, 0.2, -0.65], r: [-0.9, 0, 0] }).done(); const wing = new Kit().s(cone(0.6, 1.4, 3), '#f6f2ea', { p: [0.7, 0, 0], r: [0, 0, -Math.PI / 2], s: [1, 1, 0.08] }).done(); return { body, wing }; },
  palettetoad() { const k = new Kit().s(sph(0.45, 7, 5), '#8a9a7a', { p: [0, 0.4, 0], s: [1.1, 0.7, 1.2] }).s(sph(0.08, 4, 3), '#ffd23f', { p: [0.2, 0.68, 0.38] }).s(sph(0.08, 4, 3), '#ffd23f', { p: [-0.2, 0.68, 0.38] }); for (let i = 0; i < 6; i++) k.s(sph(0.1, 5, 3), neon[i % 5], { p: [Math.cos(i * 1.1) * 0.25, 0.72, Math.sin(i * 1.1) * 0.3 - 0.05], s: [1, 0.4, 1] }); for (const sx of [-1, 1]) k.s(sph(0.15, 5, 3), '#7a8a6a', { p: [sx * 0.42, 0.15, -0.2], s: [1, 0.6, 1.4] }); return { body: k.done() }; },
});


// ---------- slice three: every shape and size (all game proposals) ----------
Object.assign(BUILD, {
  loftgrazer() {
    const hide = '#8a9a78', belly = '#c9cdb0', moss = '#5f9f4a', k = new Kit();
    k.s(ico(1, 1), hide, { p: [0, 6.6, -0.4], s: [2.5, 2.1, 3.9], j: 0.08, gy: 0.3, top: '#a3b48e' });
    k.s(ico(1, 1), belly, { p: [0, 5.6, -0.2], s: [2.1, 1.2, 3.2] });
    for (const [x, z] of [[-1.5, 1.8], [1.5, 1.8], [-1.6, -2.5], [1.6, -2.5]]) k.s(cyl(0.55, 0.7, 5.6, 7), hide, { p: [x, 2.8, z], gy: 0.2 }).s(cyl(0.8, 0.85, 0.35, 7), '#5a5248', { p: [x, 0.17, z] });
    for (let i = 0; i < 6; i++) k.s(cyl(0.5 - i * 0.07, 0.6 - i * 0.07, 1.6, 6), hide, { p: [0, 6.0 - i * 0.42, -4.0 - i * 1.25], r: [-1.2 - i * 0.06, 0, 0] });
    for (let i = 0; i < 9; i++) k.s(ico(0.55 + (i % 3) * 0.15), moss, { p: [(i % 2 ? 0.45 : -0.45), 8.55 - Math.abs(i - 4) * 0.13, 2.4 - i * 0.72], j: 0.15, top: '#8fd06a' });
    const neck = new Kit();
    for (let i = 0; i < 6; i++) neck.s(cyl(0.62 - i * 0.05, 0.75 - i * 0.05, 1.5, 7), hide, { p: [0, 0.5 + i * 1.15, 0.35 + i * 0.32], r: [0.28, 0, 0] });
    neck.s(ico(0.75), hide, { p: [0, 7.6, 2.4], s: [0.9, 0.75, 1.5], j: 0.05 }).s(sph(0.09, 4, 3), EYE, { p: [0.42, 7.9, 2.95] }).s(sph(0.09, 4, 3), EYE, { p: [-0.42, 7.9, 2.95] });
    neck.s(cone(0.12, 0.6, 4), '#d8c9a6', { p: [0.35, 8.4, 2.0], r: [-0.4, 0, 0.3] }).s(cone(0.12, 0.6, 4), '#d8c9a6', { p: [-0.35, 8.4, 2.0], r: [-0.4, 0, -0.3] });
    for (let i = 0; i < 4; i++) neck.s(ico(0.4), moss, { p: [0, 1.5 + i * 1.6, -0.2 + i * 0.4], j: 0.1 });
    return { body: k.done(), neck: neck.done(), neckAt: [0, 7.4, 3.0] };
  },
  hillback() {
    const k = new Kit();
    k.s(ico(1, 1), '#6faa4a', { p: [0, 3.6, 0], s: [5.2, 3.3, 7.2], j: 0.1, gy: 0.35, top: '#9fd06a', tk: 0.4 });
    k.s(cyl(5.0, 5.4, 1.2, 12), '#7a6248', { p: [0, 1.6, 0], s: [1, 1, 1.38], j: 0.15 });
    for (const [x, z] of [[-3.4, 3.6], [3.4, 3.6], [-3.8, 0], [3.8, 0], [-3.4, -3.8], [3.4, -3.8]]) k.s(cyl(0.9, 1.05, 2.0, 7), '#6a5a48', { p: [x, 0.9, z] });
    k.s(ico(1.4), '#8a7a62', { p: [0, 2.3, 7.0], s: [1.2, 0.9, 0.9] }).s(sph(0.18, 5, 3), EYE, { p: [0.55, 2.6, 8.05] }).s(sph(0.18, 5, 3), EYE, { p: [-0.55, 2.6, 8.05] });
    for (let i = 0; i < 10; i++) { const a = i * 2.4, rr = 1 + (i % 4) * 1.1; k.s(cone(0.2, 1.0, 3), '#4f8a3a', { p: [Math.cos(a) * rr, 6.75 - rr * 0.32, Math.sin(a) * rr * 1.3] }); }
    k.s(cyl(0.12, 0.18, 2.0, 5), '#6b4a35', { p: [1.2, 7.3, -1.0] }).s(ico(1.0), '#4f9d3a', { p: [1.2, 8.7, -1.0], j: 0.2, top: '#8ccf4a' });
    k.s(dode(0.9), '#958ea3', { p: [-2.0, 6.0, 1.5], s: [1.2, 0.7, 1], j: 0.3 });
    for (let i = 0; i < 6; i++) k.g(oct(0.16), ['#ff5d8f', '#ffd23f', '#6ad5ff'][i % 3], { p: [Math.cos(i * 1.1) * 2.6, 6.3 - Math.abs(Math.cos(i)) * 0.6, Math.sin(i * 1.1) * 3.2] });
    return { body: k.done() };
  },
  capling() {
    const k = new Kit().s(sph(0.42, 7, 5), '#b07a4a', { p: [0, 0.45, 0], s: [0.9, 0.85, 1.15] }).s(sph(0.3, 6, 4), '#c48a58', { p: [0, 0.62, 0.38] })
      .s(sph(0.34, 7, 4), '#6b4a2a', { p: [0, 0.84, 0.3], s: [1, 0.55, 1] }).s(cyl(0.03, 0.05, 0.22, 4), '#4a3220', { p: [0, 1.02, 0.3] })
      .g(sph(0.075, 5, 3), '#fff4d6', { p: [0.13, 0.66, 0.63] }).g(sph(0.075, 5, 3), '#fff4d6', { p: [-0.13, 0.66, 0.63] })
      .s(sph(0.04, 4, 3), EYE, { p: [0.14, 0.67, 0.69] }).s(sph(0.04, 4, 3), EYE, { p: [-0.14, 0.67, 0.69] })
      .s(tor(0.18, 0.05, 8, 3, Math.PI * 1.3), '#b07a4a', { p: [0, 0.6, -0.48], r: [0, Math.PI / 2, 0] });
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.s(cyl(0.05, 0.05, 0.22, 4), '#8a5a3a', { p: [sx * 0.2, 0.1, sz * 0.22] });
    return { body: k.done() };
  },
  skyray() {
    const body = new Kit().s(oct(1), '#5a7fb8', { s: [2.3, 0.55, 3.1], gy: 0.6, top: '#8ab0e0' }).s(oct(1), '#e8eef8', { p: [0, -0.14, 0], s: [2.2, 0.35, 2.9] })
      .s(cone(0.35, 1.2, 4), '#5a7fb8', { p: [0.7, 0, 2.6], r: [Math.PI / 2, 0, 0], s: [1, 1, 0.4] }).s(cone(0.35, 1.2, 4), '#5a7fb8', { p: [-0.7, 0, 2.6], r: [Math.PI / 2, 0, 0], s: [1, 1, 0.4] })
      .s(cyl(0.02, 0.18, 7, 4), '#4a6a9a', { p: [0, 0, -6.2], r: [Math.PI / 2, 0, 0] })
      .g(sph(0.12, 4, 3), '#bff6ff', { p: [0.5, 0.3, 2.0] }).g(sph(0.12, 4, 3), '#bff6ff', { p: [-0.5, 0.3, 2.0] }).done();
    const wing = new Kit().s(oct(1), '#5a7fb8', { p: [2.4, 0, -0.4], s: [3.9, 0.26, 2.5], gy: 0.5, top: '#8ab0e0' }).s(oct(1), '#e8eef8', { p: [2.4, -0.1, -0.4], s: [3.7, 0.16, 2.3] })
      .g(sph(0.22, 5, 3), '#a8f0ff', { p: [2.6, 0.24, 0.2] }).g(sph(0.18, 5, 3), '#a8f0ff', { p: [4.4, 0.2, -0.6] }).g(sph(0.16, 5, 3), '#a8f0ff', { p: [1.9, 0.24, -1.2] }).done();
    return { body, wing };
  },
  loopwake() {
    const body = new Kit(), skin = '#2f7f86';
    for (let i = 0; i < 5; i++) body.s(cyl(0.55 - i * 0.04, 0.6 - i * 0.04, 1.3, 7), skin, { p: [0, 0.5 + i * 1.0, 0.3 + i * 0.35], r: [0.35, 0, 0] });
    body.s(ico(0.8), skin, { p: [0, 5.4, 2.2], s: [0.9, 0.7, 1.4], j: 0.06, top: '#5fb8b0' }).s(cone(0.25, 1.2, 4), '#7dffd8', { p: [0, 6.1, 1.6], r: [-0.6, 0, 0], s: [0.3, 1, 1] })
      .g(sph(0.13, 5, 3), '#d9fff4', { p: [0.42, 5.6, 2.9] }).g(sph(0.13, 5, 3), '#d9fff4', { p: [-0.42, 5.6, 2.9] });
    const seg = new Kit().s(tor(1.8, 0.55, 12, 6, Math.PI), skin, { r: [0, Math.PI / 2, 0], gy: 0.4, top: '#5fb8b0' }).s(cone(0.2, 0.9, 4), '#7dffd8', { p: [0, 2.55, 0], s: [0.3, 1, 1] });
    return { body: body.done(), seg: seg.done() };
  },
  patchmammoth() {
    const k = new Kit(), P = ['#ff8fa0', '#f5c65a', '#4fc1b5', '#c2a8f0', '#a8e6cf', '#ff7b8a'];
    k.s(ico(1, 1), '#e8dccc', { p: [0, 4.2, -0.2], s: [2.4, 2.2, 3.2], j: 0.05 });
    for (let i = 0; i < 14; i++) { const a = i * 2.4, el = (i / 14 - 0.3) * 1.8, d = [Math.cos(a) * Math.cos(el) * 2.25, Math.sin(el) * 2.0, Math.sin(a) * Math.cos(el) * 3.0]; k.s(box(1.6, 1.4, 0.3), P[i % 6], { p: [d[0], 4.2 + d[1], -0.2 + d[2]], r: eul(AX.Z, d), v: 0.06 }); }
    for (const [x, z] of [[-1.3, 1.6], [1.3, 1.6], [-1.3, -1.9], [1.3, -1.9]]) { k.s(cyl(0.7, 0.75, 3.0, 8), P[(x > 0 ? 1 : 0) + (z > 0 ? 2 : 0)], { p: [x, 1.5, z], gy: 0.15 }); for (let j = 0; j < 3; j++) k.s(tor(0.72, 0.06, 8, 3), '#fffaf0', { p: [x, 0.6 + j * 0.9, z], r: [Math.PI / 2, 0, 0] }); }
    k.s(ico(1.3, 1), '#e8dccc', { p: [0, 5.4, 3.0], j: 0.05 });
    k.s(cyl(1.0, 1.0, 0.1, 10), P[0], { p: [1.5, 5.4, 2.6], r: [0, 0, Math.PI / 2 - 0.2], s: [1, 1, 1.3] }).s(cyl(1.0, 1.0, 0.1, 10), P[2], { p: [-1.5, 5.4, 2.6], r: [0, 0, -Math.PI / 2 + 0.2], s: [1, 1, 1.3] });
    for (const sx of [-1, 1]) k.s(cyl(0.28, 0.28, 0.1, 8), '#2a2238', { p: [sx * 0.6, 5.8, 4.18], r: [Math.PI / 2, 0, 0] }).s(cyl(0.05, 0.05, 0.12, 4), '#fffaf0', { p: [sx * 0.6 + 0.08, 5.84, 4.24], r: [Math.PI / 2, 0, 0] });
    for (let i = 0; i < 6; i++) k.s(tor(0.42 - i * 0.04, 0.16, 8, 4), i % 2 ? P[3] : P[1], { p: [0, 4.6 - i * 0.55, 4.25 + Math.sin(i * 0.5) * 0.35], r: [Math.PI / 2, 0, 0] });
    for (const sx of [-1, 1]) k.s(tor(1.2, 0.14, 10, 3, Math.PI * 0.75), '#fff4e0', { p: [sx * 0.75, 4.45 + 0.85, 4.0 + 0.85], r: [0, Math.PI / 2, Math.PI] });
    k.s(cyl(0.08, 0.12, 2.0, 4), P[4], { p: [0, 4.6, -3.4], r: [-0.5, 0, 0] }).s(ico(0.35), P[5], { p: [0, 3.8, -4.0] });
    return { body: k.done() };
  },
  pinmouse() {
    const k = new Kit().s(sph(0.45, 8, 5), '#f0446f', { p: [0, 0.42, 0], s: [0.9, 0.75, 1.2], gy: 0.3 }).s(sph(0.26, 6, 4), '#ff7b9c', { p: [0, 0.48, 0.5] })
      .s(sph(0.07, 4, 3), '#1d1822', { p: [0, 0.48, 0.76] }).s(sph(0.05, 4, 3), EYE, { p: [0.12, 0.6, 0.66] }).s(sph(0.05, 4, 3), EYE, { p: [-0.12, 0.6, 0.66] })
      .s(cyl(0.13, 0.13, 0.04, 8), '#ff9ad5', { p: [0.2, 0.75, 0.42], r: [0, 0, 0.6] }).s(cyl(0.13, 0.13, 0.04, 8), '#ff9ad5', { p: [-0.2, 0.75, 0.42], r: [0, 0, -0.6] })
      .s(cyl(0.015, 0.015, 0.9, 3), '#fff4e0', { p: [0, 0.4, -0.85], r: [-1.2, 0, 0] });
    for (let i = 0; i < 8; i++) { const a = i * 0.78, dir = [Math.cos(a) * 0.6, 0.8, Math.sin(a) * 0.5 - 0.15], base = [Math.cos(a) * 0.25, 0.62, Math.sin(a) * 0.3 - 0.1], L = Math.hypot(...dir), n = dir.map((v) => v / L); k.s(cyl(0.012, 0.012, 0.5, 3), '#d8dde6', { p: [base[0] + n[0] * 0.25, base[1] + n[1] * 0.25, base[2] + n[2] * 0.25], r: eul(AX.Y, n) }).s(sph(0.05, 4, 3), ['#ffd23f', '#3fb8af', '#ffffff'][i % 3], { p: [base[0] + n[0] * 0.5, base[1] + n[1] * 0.5, base[2] + n[2] * 0.5] }); }
    return { body: k.done() };
  },
  potstack() {
    const k = new Kit(), c1 = '#c8673e', c2 = '#e0a458', gl = '#26c2b0';
    for (const sx of [-1, 1]) for (let i = 0; i < 9; i++) k.s(tor(0.42, 0.15, 7, 3), i % 2 ? c1 : c2, { p: [sx * 1.1, 0.25 + i * 0.52, 0], r: [Math.PI / 2, 0, 0] });
    k.s(sph(2.0, 9, 6), c1, { p: [0, 6.4, 0], s: [1, 0.9, 1], gy: 0.3 }).s(tor(1.2, 0.18, 10, 3), gl, { p: [0, 8.1, 0], r: [Math.PI / 2, 0, 0] });
    k.s(sph(1.3, 8, 5), c2, { p: [0, 9.3, 0], s: [1, 0.85, 1] }).s(cyl(0.7, 1.0, 0.8, 8), c1, { p: [0, 10.5, 0] });
    k.s(sph(0.85, 8, 5), c1, { p: [0, 11.5, 0], s: [1, 0.9, 1] }).s(cyl(0.45, 0.6, 0.45, 8), c2, { p: [0, 12.3, 0] });
    k.g(sph(0.17, 5, 3), '#7dfff0', { p: [0.32, 11.6, 0.72] }).g(sph(0.17, 5, 3), '#7dfff0', { p: [-0.32, 11.6, 0.72] });
    for (const sx of [-1, 1]) k.s(cyl(0.25, 0.3, 3.2, 6), c2, { p: [sx * 2.4, 6.2, 0.3], r: [0.2, 0, sx * 0.35] });
    for (let i = 0; i < 6; i++) k.s(box(0.5, 0.06, 0.04), gl, { p: [Math.cos(i * 1.05) * 1.95, 6.6, Math.sin(i * 1.05) * 1.95], r: [0, -i * 1.05 + Math.PI / 2, 0] });
    return { body: k.done() };
  },
  pinchbeetle() {
    const gl = ['#26c2b0', '#3fa6d8', '#e0a458'];
    const k = new Kit().s(sph(0.4, 7, 5), '#c86440', { p: [0.13, 0.32, -0.05], s: [0.55, 0.6, 1.2] }).s(sph(0.4, 7, 5), '#d9734e', { p: [-0.13, 0.32, -0.05], s: [0.55, 0.6, 1.2] })
      .s(sph(0.2, 6, 4), '#a0522d', { p: [0, 0.3, 0.45] }).s(sph(0.04, 4, 3), EYE, { p: [0.09, 0.36, 0.62] }).s(sph(0.04, 4, 3), EYE, { p: [-0.09, 0.36, 0.62] });
    for (let i = 0; i < 4; i++) k.s(sph(0.06, 4, 3), gl[i % 3], { p: [(i % 2 ? 0.17 : -0.17), 0.56, -0.25 + (i >> 1) * 0.3] });
    for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) k.s(cyl(0.02, 0.02, 0.3, 3), '#7a3a20', { p: [sx * 0.28, 0.12, -0.2 + i * 0.2], r: [0, 0, sx * 1.0] });
    return { body: k.done() };
  },
  easelstrider() {
    const k = new Kit(), wood = '#b07a4a', P = ['#ff3d7f', '#00c2a8', '#ffd23f', '#7b5cff', '#ff8a3d'];
    k.s(cyl(0.16, 0.22, 10, 6), wood, { p: [1.3, 4.9, 0.6], r: [0.12, 0, 0.13] }).s(cyl(0.16, 0.22, 10, 6), wood, { p: [-1.3, 4.9, 0.6], r: [0.12, 0, -0.13] }).s(cyl(0.16, 0.22, 10.4, 6), wood, { p: [0, 4.9, -1.6], r: [-0.3, 0, 0] });
    k.s(box(3.4, 0.25, 0.5), wood, { p: [0, 5.2, 0.9] }).s(box(3.6, 3.0, 0.2), '#f7f3ea', { p: [0, 7.4, 0.8], r: [0.12, 0, 0] });
    for (let i = 0; i < 6; i++) k.s(box(0.9 + (i % 3) * 0.3, 0.6 + (i % 2) * 0.4, 0.05), P[i % 5], { p: [-1.1 + (i % 3) * 1.1, 6.6 + (i >> 1) * 0.6, 0.95], r: [0.12, 0, (i - 2.5) * 0.12] });
    k.s(box(3.8, 0.2, 0.3), wood, { p: [0, 9.0, 0.95] }).s(ico(0.6), '#e9d9b8', { p: [0, 9.9, 0.8], s: [1, 0.9, 1.1] });
    k.s(sph(0.08, 4, 3), EYE, { p: [0.22, 10.0, 1.3] }).s(sph(0.08, 4, 3), EYE, { p: [-0.22, 10.0, 1.3] });
    for (const sx of [-1, 1]) k.s(cyl(0.04, 0.05, 1.6, 4), '#c98c4a', { p: [sx * 0.35, 10.8, 0.9], r: [0.2, 0, -sx * 0.4] }).s(cone(0.1, 0.3, 5), P[sx > 0 ? 0 : 1], { p: [sx * 0.68, 11.55, 1.05] });
    return { body: k.done() };
  },
  erasermite() {
    const k = new Kit().s(box(0.55, 0.32, 0.8), '#ff9fb2', { p: [0, 0.3, 0], j: 0.03, gy: 0.25 }).s(box(0.57, 0.13, 0.3), '#5aa0ff', { p: [0, 0.32, -0.2] })
      .s(sph(0.035, 4, 3), EYE, { p: [0.12, 0.4, 0.41] }).s(sph(0.035, 4, 3), EYE, { p: [-0.12, 0.4, 0.41] });
    for (let i = 0; i < 3; i++) k.s(box(0.08, 0.06, 0.08), '#ffc0cc', { p: [(i - 1) * 0.12, 0.05, -0.55 - i * 0.12] });
    for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) k.s(cyl(0.015, 0.015, 0.22, 3), '#3a2a2a', { p: [sx * 0.3, 0.1, -0.25 + i * 0.25], r: [0, 0, sx * 0.9] });
    return { body: k.done() };
  },
});
