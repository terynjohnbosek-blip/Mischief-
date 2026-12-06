// Buildings for the game, made in the spirit of the reference pictures Teryn sent, as original designs.
// Every one is a game proposal: who lives in them, or keeps them, is left open.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Kit, ico, dode, oct, cyl, cone, box, tor, sph, eul, AX, tone } from './models.js';

const WOOD = '#c98a4a', WOODD = '#8a5a34', ROPE = '#efe2c4', DARK = '#1d2236', STONE = '#b9b3c4';
const norm = (v) => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
const _e = new THREE.Euler(), _v = new THREE.Vector3();
const local = (c, r, p, o = 'XYZ') => { _v.set(p[0], p[1], p[2]).applyEuler(_e.set(r[0], r[1], r[2], o)); return [c[0] + _v.x, c[1] + _v.y, c[2] + _v.z]; };
// a square frustum with flat sides facing the axes; t and b are half-sizes at top and bottom
const sq = (t, b, h) => new THREE.CylinderGeometry(t * Math.SQRT2, b * Math.SQRT2, h, 4, 1).rotateY(Math.PI / 4);
// a gable: triangle w wide and rh high, d deep, base at y = 0; apex can sit off-centre
const prism = (w, rh, d, ax = 0) => { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(ax, rh); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }); g.translate(0, 0, -d / 2); return g; };
// a rod from a to b (radius r0 at a, r1 at b)
export function rod(k, a, b, r0, r1, col, o = {}) {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(d[0], d[1], d[2]) || 0.001;
  k[o.glow ? 'g' : 's'](cyl(r1, r0, L, o.sides || 5), col, { p: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], r: eul(AX.Y, d) });
}
export function tube(k, pts, r0, r1, col, o = {}) {
  const n = pts.length - 1;
  for (let i = 0; i < n; i++) {
    const ra = r0 + (r1 - r0) * i / n, rb = r0 + (r1 - r0) * (i + 1) / n;
    rod(k, pts[i], pts[i + 1], ra, rb, o.cols ? o.cols[i % o.cols.length] : col, o);
    if (i) k[o.glow ? 'g' : 's'](sph(ra, 7, 5), o.cols ? o.cols[i % o.cols.length] : col, { p: pts[i] });
  }
}
// pieces built in their own frame, then moved into place
function sub(k, fn, p = [0, 0, 0], r = [0, 0, 0], s = 1) {
  const c = new Kit(); fn(c);
  const m = new THREE.Matrix4().compose(new THREE.Vector3(p[0], p[1], p[2]), new THREE.Quaternion().setFromEuler(new THREE.Euler(r[0], r[1], r[2])), new THREE.Vector3(s, s, s));
  for (const b of ['solid', 'glow', 'glass']) for (const g of c[b]) { g.applyMatrix4(m); k[b].push(g); }
}
function porthole(k, c, n, R, frame, glass) {
  k.s(tor(R, R * 0.22, 12, 4), frame, { p: c, r: eul(AX.Z, n) });
  k.g(cyl(R * 0.86, R * 0.86, 0.06, 12), glass, { p: [c[0] - n[0] * 0.02, c[1] - n[1] * 0.02, c[2] - n[2] * 0.02], r: eul(AX.Y, n) });
}
// an arched door facing +z; z0 is its front, the frame runs depth back into the wall
function door(k, x0, y0, z0, w, h, col, frame, depth = 0.6) {
  k.s(box(w + 0.3, h + 0.05, depth), frame, { p: [x0, y0 + h / 2, z0 - depth / 2] });
  k.s(cyl((w + 0.3) / 2, (w + 0.3) / 2, depth, 12), frame, { p: [x0, y0 + h, z0 - depth / 2], r: [Math.PI / 2, 0, 0] });
  k.s(box(w, h, 0.12), col, { p: [x0, y0 + h / 2, z0 + 0.03] });
  k.s(cyl(w / 2, w / 2, 0.12, 12), col, { p: [x0, y0 + h, z0 + 0.03], r: [Math.PI / 2, 0, 0] });
  for (const dx of [-w / 4, w / 4]) k.s(box(0.04, h, 0.14), tone(col, -0.12), { p: [x0 + dx, y0 + h / 2, z0 + 0.05] });
  k.s(sph(0.07, 6, 4), '#f5c65a', { p: [x0 + w * 0.3, y0 + h * 0.5, z0 + 0.13] });
}
function bunting(k, a, b, n, sag, cols) {
  const P = (t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - sag * 4 * t * (1 - t), a[2] + (b[2] - a[2]) * t];
  for (let i = 0; i < 6; i++) rod(k, P(i / 6), P((i + 1) / 6), 0.025, 0.025, '#7a5a3e', { sides: 4 });
  const yaw = Math.atan2(-(b[2] - a[2]), b[0] - a[0]);
  for (let i = 1; i <= n; i++) { const p = P(i / (n + 1)); k.s(cone(0.22, 0.46, 3), cols[i % cols.length], { p: [p[0], p[1] - 0.24, p[2]], r: [Math.PI, yaw, 0], ro: 'YXZ', s: [1, 1, 0.3] }); }
}
function lights(k, a, b, n, sag, cols) {
  const P = (t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - sag * 4 * t * (1 - t), a[2] + (b[2] - a[2]) * t];
  for (let i = 0; i < 6; i++) rod(k, P(i / 6), P((i + 1) / 6), 0.02, 0.02, '#2a2a34', { sides: 3 });
  for (let i = 1; i <= n; i++) { const p = P(i / (n + 1)); k.g(oct(0.08), cols[i % cols.length], { p: [p[0], p[1] - 0.08, p[2]] }); }
}
function ladder(k, a, b, w, col) {
  const dx = b[0] - a[0], dz = b[2] - a[2], L = Math.hypot(dx, dz), ox = L > 0.01 ? -dz / L * w / 2 : w / 2, oz = L > 0.01 ? dx / L * w / 2 : 0;
  rod(k, [a[0] - ox, a[1], a[2] - oz], [b[0] - ox, b[1], b[2] - oz], 0.05, 0.05, col, { sides: 4 });
  rod(k, [a[0] + ox, a[1], a[2] + oz], [b[0] + ox, b[1], b[2] + oz], 0.05, 0.05, col, { sides: 4 });
  const n = Math.max(2, Math.round(Math.hypot(dx, b[1] - a[1], dz) / 0.45));
  for (let i = 1; i < n; i++) { const t = i / n, p = [a[0] + dx * t, a[1] + (b[1] - a[1]) * t, a[2] + dz * t]; rod(k, [p[0] - ox, p[1], p[2] - oz], [p[0] + ox, p[1], p[2] + oz], 0.035, 0.035, col, { sides: 4 }); }
}
function shingles(k, c, r, w, d, rows, cols, colA, colB) {
  k.s(box(w, 0.14, d), colB, { p: c, r });
  const tw = w / cols, td = d / rows;
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const x = -w / 2 + tw * (i + 0.5) + ((i * 7 + j * 3) % 5 - 2) * 0.015;
    k.s(box(tw * 0.95, 0.08, td * 1.12), (i + j) % 3 ? colA : tone(colA, -0.07), { p: local(c, r, [x, 0.1 + j * 0.02, d / 2 - td * (j + 0.5)]), r });
  }
}
function speckles(k, c, rx, ry, rz, n, col, seed, skip) {
  let q = seed * 9301 + 49297; const rnd = () => (q = (q * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < n; i++) {
    const th = (rnd() - 0.5) * Math.PI * 2, ph = -0.4 + rnd() * 1.25; if (skip && skip(th, ph)) continue;
    const nx = Math.cos(ph) * Math.sin(th), ny = Math.sin(ph), nz = Math.cos(ph) * Math.cos(th), nn = norm([nx / rx, ny / ry, nz / rz]), s = 0.07 + rnd() * 0.09;
    k.s(cyl(s, s, 0.05, 6), col, { p: [c[0] + rx * nx, c[1] + ry * ny, c[2] + rz * nz], r: eul(AX.Y, nn) });
  }
}
const pad = (k, r, col, y = -0.12) => k.s(cyl(r, r + 0.3, 0.4, 14), col, { p: [0, y, 0], j: 0.18, v: 0.06 });

// ---------- gourd houses (from the fruit house) ----------
const GOURD = [['#f2c14e', '#ffe7a0', '#b8652f', '#ff6f61', '#a0522d'], ['#f08a3c', '#ffc58a', '#7a4a2a', '#3fb8af', '#2f6f7f'], ['#9ccf5a', '#dcf2a8', '#8a5a34', '#ff8fa0', '#b0485f'], ['#c9a0ff', '#f1e4ff', '#6b4a35', '#f5c65a', '#5b4fd6']];
function gourd(v, pc) {
  const [body, top, band, trim, dcol] = GOURD[v % GOURD.length], k = new Kit();
  pad(k, 3.9, pc);
  k.s(sph(2.5, 12, 9), body, { p: [0, 2.15, 0], s: [1, 0.92, 1], gy: 0.35, top, tk: 0.35 });
  for (let i = 0; i < 6; i++) k.s(tor(2.53, 0.07, 12, 3, Math.PI), tone(body, -0.07), { p: [0, 2.15, 0], r: [0, Math.PI * 1.5 + Math.PI / 6 + i * Math.PI / 3, -Math.PI / 2], ro: 'YXZ', s: [0.92, 1, 1] });
  k.s(cyl(1.05, 1.78, 2.0, 12), body, { p: [0.12, 4.75, 0], r: [0, 0, -0.06], top, tk: 0.25 });
  k.s(sph(1.35, 10, 8), body, { p: [0.32, 6.3, 0], s: [1, 1.05, 1], top, tk: 0.3 });
  k.s(cyl(0.22, 0.78, 1.25, 10), body, { p: [0.6, 7.65, 0], r: [0, 0, -0.32] });
  k.s(cyl(0.11, 0.19, 1.0, 6), WOODD, { p: [0.98, 8.45, 0], r: [0, 0, -0.75] });
  k.s(tor(0.26, 0.08, 9, 4, Math.PI * 1.3), WOODD, { p: [1.42, 8.86, 0], r: [0, 0, 0.6] });
  k.s(cone(0.5, 1.3, 4), '#5fae58', { p: [0.35, 8.45, 0.28], r: [0.4, 0, 0.95], s: [1, 1, 0.22] });
  k.s(tor(1.84, 0.14, 16, 4), band, { p: [0, 3.78, 0], r: [Math.PI / 2, 0, 0] });
  k.s(tor(1.12, 0.12, 14, 4), band, { p: [0.18, 5.72, 0], r: [Math.PI / 2, 0, 0] });
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + 0.39; k.s(box(0.16, 0.42, 0.1), tone(band, -0.08), { p: [Math.sin(a) * 1.87, 3.78, Math.cos(a) * 1.87], r: [0, a, 0] }); }
  // a porch frame so the door stands proud of the round wall
  k.s(box(1.75, 2.35, 1.2), band, { p: [0, 1.17, 2.15] }); k.s(cyl(0.875, 0.875, 1.2, 12), band, { p: [0, 2.35, 2.15], r: [Math.PI / 2, 0, 0] });
  door(k, 0, 0.05, 2.78, 1.15, 1.9, dcol, tone(band, -0.12), 0.2);
  for (let i = 0; i < 5; i++) { const x = -0.76 + i * 0.38; k.s(box(0.38, 0.06, 0.95), i % 2 ? '#fff3e0' : trim, { p: [x, 3.45, 3.0], r: [0.38, 0, 0] }); k.s(cyl(0.19, 0.19, 0.06, 8), i % 2 ? '#fff3e0' : trim, { p: [x, 3.2, 3.44], r: [Math.PI / 2 + 0.38, 0, 0] }); }
  { const n = norm([0.42, 0.12, 0.9]); porthole(k, [0.32 + n[0] * 1.36, 6.3 + n[1] * 1.42, n[2] * 1.36], n, 0.42, band, '#ffd9a0'); }
  { const n = norm([0.8, 0.25, 0.5]); porthole(k, [n[0] * 2.47, 2.15 + n[1] * 2.28, n[2] * 2.47], n, 0.45, band, '#ffd9a0'); }
  { const n = norm([-0.78, 0.3, 0.55]), c = [n[0] * 2.47, 2.15 + n[1] * 2.28, n[2] * 2.47], r = eul(AX.Z, n); k.s(box(0.62, 0.86, 0.3), band, { p: c, r }); k.g(box(0.46, 0.7, 0.32), '#ffd9a0', { p: c, r }); }
  k.s(cyl(0.09, 0.12, 3.1, 6), WOODD, { p: [3.35, 1.45, 1.7] }).s(sph(0.13, 6, 4), trim, { p: [3.35, 3.05, 1.7] });
  k.s(cyl(0.09, 0.12, 2.9, 6), WOODD, { p: [-3.15, 1.35, 1.4] }).s(sph(0.13, 6, 4), trim, { p: [-3.15, 2.85, 1.4] });
  const flags = [trim, '#f5c65a', '#4fc1b5', '#ff8fa0', '#fffaf0'];
  bunting(k, [1.0, 8.0, 0.1], [3.35, 3.0, 1.7], 7, 0.5, flags); bunting(k, [0.7, 7.9, 0.1], [-3.15, 2.8, 1.4], 7, 0.5, flags);
  const fp = [1.75, 2.2, 2.65, 3.1].map((a) => [Math.sin(a) * 3.45, Math.cos(a) * 3.45]);
  fp.forEach(([x, z]) => k.s(box(0.15, 0.95, 0.15), WOOD, { p: [x, 0.45, z], r: [0, 0, 0.06] }));
  for (let i = 0; i < 3; i++) for (const y of [0.35, 0.75]) rod(k, [fp[i][0], y, fp[i][1]], [fp[i + 1][0], y, fp[i + 1][1]], 0.05, 0.05, WOOD, { sides: 4 });
  k.s(box(0.72, 0.72, 0.72), WOOD, { p: [-2.25, 0.36, 1.75], r: [0, 0.45, 0] }).s(box(0.76, 0.1, 0.76), WOODD, { p: [-2.25, 0.72, 1.75], r: [0, 0.45, 0] });
  k.s(cyl(0.32, 0.24, 0.48, 8), '#c8643c', { p: [1.75, 0.24, 2.45] }).s(ico(0.36), '#5fae58', { p: [1.75, 0.68, 2.45], j: 0.15 }).g(oct(0.07), '#ff6fa8', { p: [1.85, 0.95, 2.55] }).g(oct(0.07), '#ffd23f', { p: [1.6, 0.9, 2.4] });
  k.s(dode(0.38), STONE, { p: [0, 0.02, 3.35], s: [1.3, 0.25, 1] });
  return { set: k.done(), col: [[0, 0, 2.6], [0, 2.2, 0.9]], pad: 4.1 };
}

// ---------- clay pod houses (from the blue clay house) ----------
const POD = [['#7f95e8', '#5468c9', '#e08a3c', '#5b4fd6'], ['#e0805a', '#b85a3a', '#8a5a34', '#2ab0a8'], ['#8fd8c0', '#4fb39a', '#c98a4a', '#e85d8a']];
function pod(v, pc) {
  const [clay, dark, wood, trim] = POD[v % POD.length], k = new Kit(), lt = tone(clay, 0.1);
  pad(k, 3.8, pc);
  k.s(sph(1, 12, 9), clay, { p: [0, 2.2, 0], s: [1.75, 2.5, 1.7], gy: 0.3, top: lt, tk: 0.3 });
  k.s(cyl(0.55, 1.0, 1.3, 10), clay, { p: [0, 5.0, 0] });
  k.s(cyl(1.28, 0.78, 0.36, 10), dark, { p: [0, 5.75, 0] });
  for (let i = 0; i < 7; i++) { const a = i * Math.PI * 2 / 7 + 0.2; k.s(box(1.35, 0.13, 0.17), wood, { p: [Math.cos(a) * 1.2, 5.85, Math.sin(a) * 1.2], r: [0, -a, 0.28], ro: 'YXZ' }); }
  const sp = [[0, 5.9, 0], [0.05, 6.5, 0], [0.02, 7.1, 0], [-0.08, 7.65, 0]];
  for (let j = 0; j <= 12; j++) { const u = j / 12, th = Math.PI - u * Math.PI * 1.75, rr = 0.58 * (1 - 0.62 * u); sp.push([0.5 + Math.cos(th) * rr, 7.95 + Math.sin(th) * rr, 0]); }
  tube(k, sp, 0.4, 0.11, clay);
  k.s(sph(0.13, 6, 4), dark, { p: sp[sp.length - 1] });
  k.s(tor(0.43, 0.08, 10, 4), wood, { p: [0.03, 6.55, 0], r: [Math.PI / 2, 0, 0] }).s(tor(0.45, 0.04, 10, 3), ROPE, { p: [0.03, 6.72, 0], r: [Math.PI / 2, 0, 0] });
  rod(k, [0.88, 7.85, 0], [0.88, 7.2, 0], 0.02, 0.02, ROPE, { sides: 3 });
  k.g(oct(0.15), '#ffcf7a', { p: [0.88, 7.0, 0], s: [1, 1.5, 1] }).s(cone(0.12, 0.14, 6), dark, { p: [0.88, 7.25, 0] });
  for (const sd of [-1, 1]) {
    const sc = sd < 0 ? 1 : 0.92, px = sd * 1.95, pz = 0.35, py = 1.32 * sc, yaw = -sd * 0.5, ax = [Math.sin(yaw), 0, Math.cos(yaw)];
    k.s(tor(0.92 * sc, 0.64 * sc, 12, 8), clay, { p: [px, py, pz], r: [0, yaw, 0], gy: 0.25, top: lt, tk: 0.25 });
    k.s(cyl(0.42 * sc, 0.42 * sc, 0.6, 10), DARK, { p: [px, py, pz], r: [Math.PI / 2, yaw, 0], ro: 'YXZ' });
    const bc = [px + ax[0] * 0.25, py, pz + ax[2] * 0.25];
    k.s(box(1.3 * sc, 0.12, 0.12), wood, { p: bc, r: [0, yaw, 0] });
    for (const e of [-0.52, 0.52]) k.s(tor(0.1, 0.035, 8, 3), ROPE, { p: [bc[0] + Math.cos(yaw) * e * sc, py, bc[2] - Math.sin(yaw) * e * sc], r: [0, yaw + Math.PI / 2, 0] });
    for (const zr of [0.65, -0.65]) {
      const c = [px + sd * 0.5 + ax[0] * 0.5, py + 0.55, pz + ax[2] * 0.5], r = [0, yaw, zr];
      k.s(box(0.22, 1.55, 0.1), wood, { p: c, r, ro: 'YXZ' });
      for (const tt of [-0.45, 0.45]) k.s(box(0.24, 0.12, 0.12), trim, { p: local(c, r, [0, tt, 0], 'YXZ'), r, ro: 'YXZ' });
    }
  }
  k.s(sph(1.1, 10, 7), clay, { p: [0.95, 0.85, -1.45], s: [1.15, 0.95, 1.1], gy: 0.3, top: lt });
  speckles(k, [0, 2.2, 0], 1.75, 2.5, 1.7, 30, dark, 7 + v, (th, ph) => Math.abs(th) < 0.6 && ph < 0.4);
  for (const [th, ph] of [[0.15, 0.55], [1.05, 0.25], [-1.15, 0.4]]) {
    const nx = Math.cos(ph) * Math.sin(th), ny = Math.sin(ph), nz = Math.cos(ph) * Math.cos(th), p = [1.75 * nx, 2.2 + 2.5 * ny, 1.7 * nz], nn = norm([nx / 1.75, ny / 2.5, nz / 1.7]), r = eul(AX.Z, nn);
    k.s(sph(0.4, 9, 7), DARK, { p, s: [0.78, 1.12, 0.3], r });
    k.g(sph(0.24, 7, 5), '#ffcf7a', { p: [p[0] + nn[0] * 0.06, p[1] + nn[1] * 0.06, p[2] + nn[2] * 0.06], s: [0.7, 1, 0.3], r });
    k.s(box(0.8, 0.09, 0.09), wood, { p: [p[0] + nn[0] * 0.14, p[1] + nn[1] * 0.14, p[2] + nn[2] * 0.14], r });
  }
  k.s(box(1.65, 2.25, 1.4), clay, { p: [0, 1.12, 1.25], gy: 0.2 }); k.s(cyl(0.825, 0.825, 1.4, 12), clay, { p: [0, 2.25, 1.25], r: [Math.PI / 2, 0, 0] });
  door(k, 0, 0.05, 1.98, 1.1, 1.8, wood, dark, 0.3);
  k.s(tor(0.12, 0.03, 8, 3), '#3a3440', { p: [0, 1.05, 2.12] });
  k.s(box(1.75, 0.22, 0.6), dark, { p: [0, 0.11, 2.25] });
  ladder(k, [-1.45, 0, -2.25], [-1.02, 3.6, -1.38], 0.6, wood);
  k.s(cyl(0.12, 0.2, 0.6, 6), wood, { p: [-2.7, 0.3, 2.0] });
  k.s(cyl(0.58, 0.3, 0.42, 10), clay, { p: [-2.7, 0.78, 2.0], gy: 0.2 }).s(tor(0.56, 0.06, 12, 3), dark, { p: [-2.7, 0.99, 2.0], r: [Math.PI / 2, 0, 0] });
  k.g(cyl(0.46, 0.46, 0.06, 10), '#ff9a3d', { p: [-2.7, 0.96, 2.0] });
  for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; k.s(box(0.14, 0.1, 0.06), trim, { p: [-2.7 + Math.sin(a) * 0.5, 0.8, 2.0 + Math.cos(a) * 0.5], r: [0, a, 0] }); }
  for (let i = 0; i < 6; i++) k.s(dode(0.12 + (i % 3) * 0.05), '#ece8e0', { p: [-1.6 + i * 0.75, 0.05, 2.9 + (i % 2) * 0.4], j: 0.05 });
  for (const [x, z, a] of [[1.9, 2.4, 0.4], [2.25, 2.1, -0.2]]) k.s(cyl(0.13, 0.13, 0.9, 6), wood, { p: [x, 0.13, z], r: [Math.PI / 2, a, 0], ro: 'YXZ' });
  return { set: k.done(), col: [[0, 0, 2.3], [-1.9, 0.4, 1.3], [1.8, 0.4, 1.2]], pad: 3.9, smoke: [[-2.7, 1.15, 2.0]] };
}

// ---------- mushroom towers (from the purple-roofed tower) ----------
const TOWER = [['#f3e6dc', '#b36ad6', null, '#c98a4a', '#c2185b', '#3fb8af', '#5fd3f3'], ['#f6efe2', '#e0484f', '#fff6ea', '#a8703e', '#3a6fd8', '#f5c65a', '#ffd23f'], ['#efe6f6', '#3fb8af', '#e8fff8', '#c98a4a', '#ff8a3d', '#ff8fa0', '#ff8fa0'], ['#f0ece4', '#3a3f8f', '#ffd23f', '#8a5a34', '#ff3d7f', '#00c2a8', '#7b5cff']];
function capTower(v, pc) {
  const [wall, cap, spot, wood, dcol, band, bead] = TOWER[v % TOWER.length], k = new Kit(), cap2 = tone(cap, -0.08);
  pad(k, 2.7, pc, -0.1);
  k.s(cyl(1.55, 1.9, 0.75, 12), wood, { p: [0, 0.37, 0], gy: 0.3 });
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; k.s(box(0.06, 0.8, 0.08), tone(wood, -0.12), { p: [Math.sin(a) * 1.76, 0.37, Math.cos(a) * 1.76], r: [-0.44, a, 0], ro: 'YXZ' }); }
  for (const [rt, rb, h, y, dx, tz] of [[1.3, 1.5, 2.3, 1.85, 0, 0], [1.18, 1.3, 2.1, 4.05, 0.04, -0.03], [1.05, 1.18, 1.9, 6.05, 0.08, 0.03]]) k.s(cyl(rt, rb, h, 12), wall, { p: [dx, y, 0], r: [0, 0, tz], gy: 0.12 });
  for (const [R, y, dx] of [[1.34, 2.98, 0.02], [1.22, 5.08, 0.06]]) { k.s(tor(R, 0.13, 14, 4), wood, { p: [dx, y, 0], r: [Math.PI / 2, 0, 0] }); k.s(tor(R + 0.03, 0.06, 14, 3), band, { p: [dx, y + 0.17, 0], r: [Math.PI / 2, 0, 0] }); }
  k.s(cyl(1.16, 1.06, 0.32, 12), wood, { p: [0.1, 7.08, 0] });
  for (const [a, y] of [[0.9, 1.4], [1.1, 1.55], [-0.75, 2.4], [2.3, 3.6], [-2.6, 4.4], [0.6, 4.6], [-1.0, 5.9], [2.0, 6.4], [3.0, 1.2], [-2.0, 1.0]]) { const R = y < 3 ? 1.5 - (y - 0.7) * 0.087 + 0.03 : y < 5.1 ? 1.27 : 1.14; k.s(box(0.3, 0.15, 0.07), '#e8846a', { p: [Math.sin(a) * R, y, Math.cos(a) * R], r: [0, a, 0] }); }
  for (const [a, y, R] of [[0, 4.1, 1.27], [1.25, 6.1, 1.15], [-1.3, 1.95, 1.44]]) { const n = [Math.sin(a), 0, Math.cos(a)]; porthole(k, [n[0] * R, y, n[2] * R], n, 0.36, wood, '#ffd9a0'); }
  door(k, 0, 0.05, 2.02, 0.95, 1.7, dcol, wood, 0.7);
  k.s(box(1.6, 0.12, 0.9), cap, { p: [0, 2.6, 2.1], r: [0.42, 0, 0] });
  k.s(cone(3.7, 1.25, 16), cap, { p: [0.1, 7.75, 0], gy: 0.25, top: tone(cap, 0.08), tk: 0.4 });
  k.s(cyl(3.72, 3.72, 0.2, 16), cap2, { p: [0.1, 7.13, 0] });
  k.s(cone(2.3, 1.25, 14), cap, { p: [0.04, 8.55, 0.05], r: [0.05, 0, -0.06], gy: 0.2, top: tone(cap, 0.1), tk: 0.4 });
  k.s(cyl(2.32, 2.32, 0.16, 14), cap2, { p: [0.0, 7.95, 0.05], r: [0.05, 0, -0.06] });
  k.s(sph(0.3, 7, 5), wood, { p: [0.04, 9.22, 0.08] });
  if (spot) {
    for (let i = 0; i < 10; i++) { const a = i * 2.39996 + 0.3, f = 0.06 + (i % 3) * 0.1, r = 3.7 * (1 - f), y = 7.125 + 1.25 * f, n = norm([Math.cos(a) * 1.25, 3.7, Math.sin(a) * 1.25]); k.s(sph(0.3 + (i % 2) * 0.1, 7, 4), spot, { p: [0.1 + Math.cos(a) * r, y + 0.05, Math.sin(a) * r], s: [1, 0.3, 1], r: eul(AX.Y, n) }); }
    for (let i = 0; i < 6; i++) { const a = i * 1.9 + 1, f = 0.2 + (i % 2) * 0.25, r = 2.3 * (1 - f), y = 7.925 + 1.25 * f, n = norm([Math.cos(a) * 1.25, 2.3, Math.sin(a) * 1.25]); k.s(sph(0.22, 7, 4), spot, { p: [0.04 + Math.cos(a) * r, y + 0.05, 0.05 + Math.sin(a) * r], s: [1, 0.3, 1], r: eul(AX.Y, n) }); }
  } else for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; k.s(box(1.4, 0.1, 0.5), i % 2 ? cap2 : tone(cap, 0.06), { p: [0.1 + Math.cos(a) * 2.9, 7.47, Math.sin(a) * 2.9], r: [0, -a, -0.326], ro: 'YXZ' }); }
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.4; rod(k, [0.1 + Math.cos(a) * 0.95, 6.75, Math.sin(a) * 0.95], [0.1 + Math.cos(a) * 2.5, 7.05, Math.sin(a) * 2.5], 0.07, 0.07, wood); }
  for (let i = 0; i < 5; i++) {
    const a = i * 1.257 + 0.6, x = 0.1 + Math.cos(a) * 3.3, z = Math.sin(a) * 3.3;
    rod(k, [x, 7.05, z], [x, 5.55, z], 0.015, 0.015, ROPE, { sides: 3 });
    k.g(oct(0.12), bead, { p: [x, 6.55, z], s: [1, 0.8, 1] }); k.t(sph(0.13, 7, 5), tone(bead, 0.1), { p: [x, 6.15, z] }); k.g(oct(0.1), '#ffffff', { p: [x, 5.75, z] }); k.s(cone(0.06, 0.14, 4), wood, { p: [x, 5.5, z], r: [Math.PI, 0, 0] });
  }
  k.s(cyl(0.16, 0.18, 0.95, 6), '#6b5a5a', { p: [1.0, 8.6, -0.5] }).s(cyl(0.27, 0.2, 0.15, 6), '#4a3a3a', { p: [1.0, 9.12, -0.5] });
  return { set: k.done(), col: [[0, 0, 1.95]], pad: 2.9, smoke: [[1.0, 9.3, -0.5]] };
}

// ---------- treehouses ----------
const TREEH = [['#d98a4a', '#9a5a2e', '#3a7fd8', '#5a6f8f', '#ff8a3d', '#7fffd4'], ['#c97a44', '#8a5030', '#d9534f', '#3f6f5a', '#f5c65a', '#ffcf7a']];
const LEAF = ['#5fae58', '#7cc35a', '#4a9a4a', '#8fd06a'];
function treehouse(v) {
  const [wood, woodD, roof, dcol, trim, lamp] = TREEH[v % TREEH.length], k = new Kit(), BARK = '#7a5a3e';
  for (let i = 0; i < 5; i++) { const a = i * 1.2566 + 0.3; k.s(cone(0.42, 1.8, 5), BARK, { p: [Math.cos(a) * 0.75, 0.32, Math.sin(a) * 0.75], r: eul(AX.Y, [Math.cos(a), -0.42, Math.sin(a)]), j: 0.1 }); }
  k.s(cyl(0.55, 0.85, 7.4, 8), BARK, { p: [0, 3.7, 0], gy: 0.2, j: 0.05 });
  k.s(cyl(0.32, 0.55, 3.2, 7), BARK, { p: [0.05, 8.9, -0.1], r: [0.05, 0, -0.05] });
  for (const [a, b] of [[[0, 6.6, 0], [2.7, 9.0, 1.1]], [[0, 7.1, 0], [-2.5, 9.5, -0.7]], [[0, 6.1, 0], [-2.9, 7.6, 1.5]], [[0.1, 8.6, -0.1], [1.3, 10.6, -1.5]]]) rod(k, a, b, 0.3, 0.16, BARK);
  [[2.8, 9.4, 1.15, 1.15], [-2.6, 9.9, -0.75, 1.25], [-3.05, 7.9, 1.6, 0.95], [1.35, 11.0, -1.55, 1.0], [0.05, 11.2, 0.15, 1.4], [1.0, 9.9, 1.9, 0.85], [-1.2, 10.8, 1.3, 0.9]].forEach(([x, y, z, s], i) => {
    const c = LEAF[i % LEAF.length]; k.s(ico(1.55 * s, 0), c, { p: [x, y, z], j: 0.45, top: tone(c, 0.12), tk: 0.5, gy: 0.25 }); k.s(ico(0.95 * s, 0), LEAF[(i + 1) % LEAF.length], { p: [x + 0.8 * s, y - 0.45 * s, z + 0.5 * s], j: 0.3 });
  });
  k.s(box(4.4, 0.3, 3.8), woodD, { p: [0.3, 4.3, 0.3] });
  for (let i = 0; i < 7; i++) k.s(box(0.05, 0.31, 3.82), tone(woodD, -0.08), { p: [-1.6 + i * 0.63, 4.31, 0.3] });
  for (const [x, z] of [[-1.7, -1.4], [2.3, -1.4], [-1.7, 2.0], [2.3, 2.0]]) rod(k, [x * 0.25, 2.8, z * 0.25], [x, 4.15, z], 0.1, 0.1, woodD, { sides: 4 });
  k.s(box(3.0, 2.2, 2.4), wood, { p: [0.4, 5.55, 0.1], gy: 0.12 });
  for (const y of [4.95, 5.45, 5.95, 6.45]) k.s(box(3.03, 0.05, 2.43), tone(wood, -0.1), { p: [0.4, y, 0.1] });
  for (const [x, z] of [[-1.1, -1.1], [1.9, -1.1], [-1.1, 1.3], [1.9, 1.3]]) k.s(box(0.2, 2.3, 0.2), woodD, { p: [x, 5.55, z] });
  k.s(box(0.95, 0.85, 0.12), woodD, { p: [-0.35, 5.7, 1.34] }); k.g(box(0.72, 0.62, 0.14), '#ffe6a8', { p: [-0.35, 5.7, 1.35] });
  k.s(box(0.05, 0.62, 0.16), woodD, { p: [-0.35, 5.7, 1.36] }).s(box(0.72, 0.05, 0.16), woodD, { p: [-0.35, 5.7, 1.36] });
  k.s(box(1.05, 0.26, 0.32), trim, { p: [-0.35, 5.15, 1.48] });
  for (let i = 0; i < 5; i++) { k.s(ico(0.13), '#4f9e4f', { p: [-0.72 + i * 0.18, 5.32, 1.5] }); k.g(oct(0.08), ['#ff6fa8', '#ffd23f', '#7fd0ff', '#ffffff', '#ff8a3d'][i], { p: [-0.72 + i * 0.18, 5.43, 1.52] }); }
  door(k, 1.2, 4.45, 1.37, 0.72, 1.45, dcol, woodD, 0.1);
  k.s(box(1.15, 0.08, 0.62), roof, { p: [1.2, 6.42, 1.58], r: [0.42, 0, 0] });
  rod(k, [1.72, 6.35, 1.75], [1.72, 5.95, 1.75], 0.015, 0.015, ROPE, { sides: 3 });
  k.s(cone(0.17, 0.14, 4), '#3a3440', { p: [1.72, 5.92, 1.75], r: [0, Math.PI / 4, 0] }).g(box(0.22, 0.28, 0.22), lamp, { p: [1.72, 5.72, 1.75] }).s(box(0.26, 0.04, 0.26), '#3a3440', { p: [1.72, 5.56, 1.75] });
  for (const sd of [-1, 1]) { const c = [0.4, 7.13, 0.1 + sd * 0.71], r = [sd * 0.62, 0, 0]; shingles(k, c, r, 3.6, 1.75, 3, 5, roof, tone(roof, -0.1)); k.s(box(3.65, 0.12, 0.12), trim, { p: local(c, r, [0, -0.02, sd * 0.88]), r }); }
  k.s(box(3.7, 0.2, 0.22), woodD, { p: [0.4, 7.64, 0.1] });
  for (const x of [-1.04, 1.84]) k.s(box(0.1, 1.45, 1.45), wood, { p: [x, 6.65, 0.1], r: [Math.PI / 4, 0, 0] });
  for (let i = 0; i < 6; i++) if (i !== 1) k.s(box(0.1, 0.75, 0.1), woodD, { p: [-1.75 + i * 0.8, 4.82, 2.12] });
  k.s(box(1.5, 0.1, 0.12), wood, { p: [-1.4, 5.2, 2.12] }).s(box(2.8, 0.1, 0.12), wood, { p: [1.05, 5.2, 2.12] });
  for (let i = 0; i < 4; i++) k.s(box(0.1, 0.75, 0.1), woodD, { p: [-1.82, 4.82, -1.5 + i * 0.9] });
  k.s(box(0.12, 0.1, 3.7), wood, { p: [-1.82, 5.2, 0.3] });
  k.s(box(2.4, 0.22, 1.8), woodD, { p: [-1.7, 2.6, 1.9] });
  for (const [x, z] of [[-2.8, 2.7], [-0.6, 2.7], [-2.8, 1.1]]) k.s(cyl(0.09, 0.11, 2.6, 6), woodD, { p: [x, 1.3, z] });
  ladder(k, [-1.0, 0, 3.4], [-1.0, 2.6, 2.78], 0.55, wood);
  ladder(k, [-0.95, 2.72, 2.32], [-0.95, 4.42, 2.22], 0.5, wood);
  k.s(box(1.4, 0.1, 0.45), wood, { p: [2.3, 0.5, 2.3] }).s(box(1.4, 0.4, 0.08), wood, { p: [2.3, 0.78, 2.1] });
  for (const [x, z] of [[1.7, 2.15], [2.9, 2.15], [1.7, 2.45], [2.9, 2.45]]) k.s(box(0.1, 0.5, 0.1), woodD, { p: [x, 0.25, z] });
  for (const [x, z, s] of [[-0.55, 2.35, 1], [0.1, 2.65, 0.85]]) { k.s(sph(0.36 * s, 7, 5), '#3a5fa8', { p: [x, 0.4 * s, z], s: [1, 1.2, 1] }); for (let i = 0; i < 3; i++) { k.s(cone(0.05, 0.28, 4), '#ff8a3d', { p: [x - 0.1 + i * 0.1, 0.85 * s + 0.08, z] }); k.s(cone(0.05, 0.16, 3), '#4f9e4f', { p: [x - 0.1 + i * 0.1, 0.85 * s + 0.28, z] }); } }
  rod(k, [-1.95, 0.05, 3.05], [-1.7, 1.45, 3.25], 0.04, 0.04, WOODD); k.s(box(0.32, 0.4, 0.05), '#9a9aa8', { p: [-1.97, 0.1, 3.03], r: [0, 0, -0.18] });
  return { set: k.done(), col: [[0, 0, 1.2], [-1.7, 1.9, 0.5]], pad: 0 };
}

// ---------- market carts (from the stall carts) ----------
const CART = [['#c0392b', '#2ab0a8', '#d9b07a', '#a8d0e6', '#f6e7c8', '#d9773b'], ['#3a5fa8', '#ff7f61', '#9fb6d6', '#fff3e0', '#e8c0ff', '#7b4fb0'], ['#e08a2c', '#8e5cc4', '#e0c79a', '#ffe9b0', '#fff07a', '#e0a81c']];
function cart(v) {
  const [frame, roof, top, cloth, lamp, lcap] = CART[v % CART.length], k = new Kit(), fd = tone(frame, -0.1);
  for (const [x, z] of [[-1.15, -0.5], [1.15, -0.5], [-1.15, 0.55], [1.15, 0.55]]) { k.s(box(0.17, 1.0, 0.17), frame, { p: [x, 0.5, z] }); k.s(box(0.22, 0.1, 0.22), roof, { p: [x, 0.05, z] }); k.s(box(0.15, 2.4, 0.15), frame, { p: [x, 2.35, z] }); }
  k.s(box(2.75, 0.24, 1.3), top, { p: [0, 1.06, 0.03], gy: 0.2 });
  k.s(box(2.4, 0.1, 1.0), fd, { p: [0, 0.35, 0.02] });
  for (const sd of [-1, 1]) rod(k, [sd * 1.15, 0.15, -0.5], [sd * 1.15, 0.92, 0.55], 0.05, 0.05, fd, { sides: 4 });
  k.s(tor(0.42, 0.09, 14, 5), fd, { p: [1.36, 0.45, 0.2], r: [0, Math.PI / 2, 0] }).s(cyl(0.3, 0.3, 0.07, 12), roof, { p: [1.37, 0.45, 0.2], r: [0, 0, Math.PI / 2] }).s(cyl(0.11, 0.11, 0.26, 8), top, { p: [1.37, 0.45, 0.2], r: [0, 0, Math.PI / 2] });
  k.s(box(1.55, 0.04, 1.34), cloth, { p: [0.4, 1.2, 0.03] }).s(box(1.55, 0.55, 0.04), cloth, { p: [0.4, 0.94, 0.7], j: 0.04 });
  for (const sd of [-1, 1]) { const c = [0, 3.62, 0.03 + sd * 0.51], r = [sd * 0.62, 0, 0]; shingles(k, c, r, 3.1, 1.25, 2, 4, roof, tone(roof, -0.12)); for (const ex of [-1.52, 1.52]) k.s(box(0.12, 0.12, 1.3), frame, { p: [ex, c[1] - 0.07, c[2]], r }); }
  k.s(box(3.7, 0.4, 0.44), top, { p: [0, 4.3, 0.03], gy: 0.2 });
  for (const x of [-0.95, 0.95]) { k.s(box(0.3, 0.44, 0.48), fd, { p: [x, 4.3, 0.03] }); k.s(box(0.14, 0.4, 0.14), fd, { p: [x, 4.0, 0.03] }); }
  k.s(box(2.2, 0.08, 0.38), fd, { p: [0, 2.05, -0.42] });
  for (const x of [0.3, 0.75]) for (let i = 0; i < 4; i++) k.s(cyl(0.2, 0.2, 0.035, 10), '#fffaf0', { p: [x, 2.12 + i * 0.05, -0.42] });
  for (const [x, s] of [[-0.7, 1], [-0.25, 0.8]]) k.s(sph(0.28 * s, 8, 6), '#3d4a7a', { p: [x, 1.18 + 0.2 * s, -0.32], s: [1, 0.82, 1] }).s(tor(0.17 * s, 0.04, 8, 3), '#2d3760', { p: [x, 1.18 + 0.4 * s, -0.32], r: [Math.PI / 2, 0, 0] });
  k.s(cyl(0.08, 0.07, 0.17, 8), '#fffaf0', { p: [0.95, 1.31, 0.3] }).s(cyl(0.2, 0.2, 0.025, 10), '#fffaf0', { p: [0.5, 1.235, 0.32] });
  rod(k, [-1.15, 3.25, 0.63], [1.15, 3.25, 0.63], 0.03, 0.03, fd, { sides: 4 });
  for (let i = 0; i < 3; i++) { const x = -0.55 + i * 0.55; k.s(box(0.44, 0.44, 0.04), '#f3e2c0', { p: [x, 2.98, 0.64] }); k.s(box(0.18, 0.18, 0.05), [roof, frame, lcap][i], { p: [x, 2.98, 0.66], r: [0, 0, i === 1 ? Math.PI / 4 : 0] }); }
  const lan = (x, y, z, big) => { const s = big ? 1 : 0.55; rod(k, [x, y + 0.55 * s, z], [x, y + 0.27 * s, z], 0.015, 0.015, ROPE, { sides: 3 }); k.g(cyl(0.34 * s, 0.34 * s, 0.5 * s, 10), lamp, { p: [x, y, z] }); for (const dy of [-0.28, 0.28]) k.s(cyl(0.26 * s, 0.3 * s, 0.08 * s, 10), lcap, { p: [x, y + dy * s, z] }); for (const dy of [-0.12, 0.12]) k.s(tor(0.345 * s, 0.018, 12, 3), tone(lamp, -0.2), { p: [x, y + dy * s, z], r: [Math.PI / 2, 0, 0] }); };
  lan(-1.75, 3.55, 0.25, true); lan(-1.12, 2.95, 1.0); lan(1.12, 2.95, 1.0); lan(1.2, 2.95, -0.95);
  k.s(cyl(0.32, 0.32, 0.12, 12), top, { p: [1.95, 0.06, 1.05] }).s(cyl(0.32, 0.32, 0.12, 12), top, { p: [1.95, 0.56, 1.05] }).s(cyl(0.22, 0.22, 0.4, 10), roof, { p: [1.95, 0.31, 1.05] });
  return { set: k.done(), col: [[0, 0, 1.6]], pad: 0 };
}

// ---------- crooked towers (from the stacked towers and the timbered house) ----------
const CROOK = [['#f1d9cf', '#b0485f', '#7e2f4a', '#8f7f9f', '#ffd9a0', '#3f6f9f'], ['#efe6d2', '#5a6f8f', '#2f6fa8', '#9a948a', '#ffe6a8', '#c2185b'], ['#d9f0e0', '#3f8a6a', '#e07a3a', '#8f9a90', '#ffd9a0', '#7b4fb0']];
function crooked(v) {
  const [plaster, timber, roofc, stone, glass, dcol] = CROOK[v % CROOK.length], k = new Kit();
  k.s(box(3.5, 0.75, 3.3), stone, { p: [0, 0.3, 0], j: 0.14, gy: 0.2 });
  for (let i = 0; i < 3; i++) k.s(box(1.3, 0.2, 0.36), tone(stone, 0.06), { p: [0, 0.1 + i * 0.2, 2.05 - i * 0.3] });
  const floorFn = (w, h, d, o) => (c) => {
    c.s(box(w, h, d), plaster, { p: [0, h / 2, 0], gy: 0.1 });
    for (const [x, z] of [[-w / 2, -d / 2], [w / 2, -d / 2], [-w / 2, d / 2], [w / 2, d / 2]]) c.s(box(0.2, h, 0.2), timber, { p: [x, h / 2, z] });
    for (const y of [0.08, h - 0.08]) c.s(box(w + 0.1, 0.16, d + 0.1), timber, { p: [0, y, 0] });
    const a = Math.atan2(w / 2 - 0.2, h - 0.3), L = Math.hypot(w / 2 - 0.2, h - 0.3), b = Math.atan2(d / 2 - 0.2, h - 0.3), Lb = Math.hypot(d / 2 - 0.2, h - 0.3);
    for (const s of [-1, 1]) {
      for (const fz of [d / 2 + 0.03, -d / 2 - 0.03]) c.s(box(0.14, L, 0.06), timber, { p: [s * w / 4, h / 2, fz], r: [0, 0, s * a] });
      for (const fx of [w / 2 + 0.03, -w / 2 - 0.03]) c.s(box(0.06, Lb, 0.14), timber, { p: [fx, h / 2, s * d / 4], r: [-s * b, 0, 0] });
    }
    const win = (p, r) => sub(c, (q) => { q.s(box(0.66, 0.84, 0.12), timber, { p: [0, 0, 0] }); q.g(box(0.48, 0.66, 0.14), glass, { p: [0, 0, 0.01] }); q.s(box(0.05, 0.66, 0.16), timber, { p: [0, 0, 0.02] }); q.s(box(0.48, 0.05, 0.16), timber, { p: [0, 0.02, 0.02] }); q.s(box(0.22, 0.74, 0.05), tone(roofc, 0.12), { p: [-0.48, 0, 0.12], r: [0, 0.55, 0] }); q.s(box(0.22, 0.74, 0.05), tone(roofc, 0.12), { p: [0.48, 0, 0.12], r: [0, -0.55, 0] }); }, p, r);
    if (o.door) door(c, 0, 0, d / 2 + 0.03, 0.95, 1.5, dcol, timber, 0.15); else win([0, h * 0.55, d / 2 + 0.06], [0, 0, 0]);
    win([o.side * (w / 2 + 0.06), h * 0.55, 0], [0, o.side * Math.PI / 2, 0]);
    win([0, h * 0.55, -d / 2 - 0.06], [0, Math.PI, 0]);
    if (o.skirt) c.s(sq(1, 1.25, 0.5), roofc, { p: [0, h - 0.2, 0], s: [w / 2 + 0.06, 1, d / 2 + 0.06], gy: 0.2 });
    if (o.top) {
      c.s(sq(0.95, 1.25, 0.55), roofc, { p: [0, h + 0.15, 0], s: [w / 2, 1, d / 2], gy: 0.2 });
      c.s(cone(1.3, 3.1, 8), roofc, { p: [0.05, h + 1.95, 0], r: [0, 0.39, 0.04], gy: 0.25, top: tone(roofc, 0.1) });
      c.s(cone(0.5, 1.7, 7), roofc, { p: [0.32, h + 4.0, 0], r: [0, 0, -0.38] });
      c.s(tor(0.18, 0.06, 8, 3, Math.PI * 1.4), tone(roofc, -0.1), { p: [0.75, h + 4.85, 0], r: [0, 0, 0.4] });
      sub(c, (q) => { q.s(box(0.85, 0.75, 0.9), plaster, { p: [0, 0.37, 0] }); q.s(prism(1.1, 0.6, 1.0), roofc, { p: [0, 0.75, 0] }); porthole(q, [0, 0.4, 0.46], [0, 0, 1], 0.24, timber, glass); }, [0, h + 1.15, 0.85], [-0.25, 0, 0]);
    }
  };
  sub(k, floorFn(2.9, 2.2, 2.7, { door: true, side: 1, skirt: true }), [0, 0.68, 0]);
  sub(k, floorFn(3.2, 2.0, 2.9, { side: -1, skirt: true }), [0.22, 2.88, 0.05], [0, 0.12, 0.03]);
  sub(k, floorFn(2.6, 1.75, 2.45, { side: 1, top: true }), [-0.06, 4.9, 0], [0, -0.1, -0.03]);
  const ch = [[-1.8, 0.6, -0.75], [-1.92, 3.0, -0.8], [-1.98, 5.2, -0.8], [-1.82, 7.2, -0.72], [-1.5, 8.7, -0.62], [-1.12, 9.8, -0.55]];
  for (let i = 0; i < ch.length - 1; i++) rod(k, ch[i], ch[i + 1], 0.36 - i * 0.025, 0.36 - (i + 1) * 0.025, stone, { sides: 4 });
  k.s(cyl(0.34, 0.26, 0.3, 4), tone(stone, -0.15), { p: [-1.1, 9.95, -0.55] });
  rod(k, [1.6, 3.75, 1.35], [2.55, 3.75, 1.35], 0.04, 0.04, '#3a3440', { sides: 4 });
  rod(k, [2.3, 3.75, 1.35], [2.3, 3.45, 1.35], 0.015, 0.015, '#3a3440', { sides: 3 });
  k.s(cyl(0.42, 0.42, 0.08, 14), WOOD, { p: [2.3, 3.0, 1.35], r: [Math.PI / 2, 0, 0] }).s(oct(0.2), dcol, { p: [2.3, 3.0, 1.4], s: [1, 1, 0.3] });
  return { set: k.done(), col: [[0, 0, 2.2]], pad: 0, smoke: [[-1.1, 10.2, -0.55]] };
}

// ---------- block houses (from the pastel desert houses and the pop-art blocks) ----------
const BLOCK = [['#f4a7c0', '#ffc9a8', '#e05a7a', '#7fd0c0'], ['#f39a4a', '#8fc9a0', '#d9603a', '#ffe08a'], ['#9fcfb0', '#c9b0f0', '#5a9a7a', '#ff9f80'], ['#ffd23f', '#3a8fe0', '#e8323c', '#ffffff']];
function block(v, pc) {
  const [a, b, acc, alt] = BLOCK[v % BLOCK.length], pop = v % BLOCK.length === 3, k = new Kit(), W = '#fbf8f2';
  pad(k, 3.6, pc);
  const frame = (q, x, y, z, fw, fh, dep) => { const t = 0.2; for (const [px, py, sw, sh] of [[0, fh / 2 - t / 2, fw, t], [0, -fh / 2 + t / 2, fw, t], [-fw / 2 + t / 2, 0, t, fh], [fw / 2 - t / 2, 0, t, fh]]) q.s(box(sw, sh, dep), W, { p: [x + px, y + py, z + dep / 2] }); q.g(box(fw - t * 2, fh - t * 2, 0.06), '#ffe2b8', { p: [x, y, z + 0.04] }); };
  const house = (w, h, d, col, rh) => (q) => {
    q.s(box(w, h, d), col, { p: [0, h / 2, 0], gy: 0.12 });
    q.s(prism(w, rh, d), col, { p: [0, h, 0], gy: 0.1, top: tone(col, 0.06) });
    if (pop) { q.s(box(0.08, h + 0.02, 0.08), '#1a1a22', { p: [-w / 2, h / 2, d / 2] }).s(box(0.08, h + 0.02, 0.08), '#1a1a22', { p: [w / 2, h / 2, d / 2] }); const sl = Math.hypot(w / 2, rh), an = Math.atan2(rh, w / 2); for (const s of [-1, 1]) q.s(box(sl, 0.08, 0.08), '#1a1a22', { p: [s * w / 4, h + rh / 2, d / 2 + 0.01], r: [0, 0, -s * an] }); }
  };
  sub(k, house(3.2, 3.6, 2.6, a, 1.9), [0, 0, 0]);
  sub(k, house(2.2, 2.6, 2.4, b, 1.3), [2.55, 0, 0.35]);
  frame(k, -0.85, 2.75, 1.3, 0.72, 1.85, 0.5); frame(k, 0.75, 2.95, 1.3, 1.05, 1.05, 0.75); frame(k, 0, 4.5, 1.3, 0.6, 0.8, 0.4);
  frame(k, 2.6, 2.1, 1.55, 0.8, 0.8, 0.55);
  k.s(box(1.06, 1.6, 0.1), DARK, { p: [2.55, 0.8, 1.57] }); k.s(cyl(0.53, 0.53, 0.1, 12), DARK, { p: [2.55, 1.6, 1.57], r: [Math.PI / 2, 0, 0] });
  door(k, 0.05, 0.05, 1.42, 0.95, 1.7, acc, W, 0.25);
  k.s(box(1.9, 0.3, 1.0), tone(a, -0.05), { p: [0.05, 0.12, 1.85] });
  k.s(cyl(0.38, 0.32, 0.55, 8), acc, { p: [-1.75, 0.27, 1.75] }).s(cyl(0.16, 0.18, 1.1, 7), '#5f9e5a', { p: [-1.75, 1.05, 1.75] }).s(cyl(0.1, 0.1, 0.5, 6), '#5f9e5a', { p: [-1.5, 1.2, 1.75], r: [0, 0, -0.9] }).s(cyl(0.1, 0.1, 0.4, 6), '#5f9e5a', { p: [-2.0, 1.35, 1.75], r: [0, 0, 0.9] });
  if (pop) {
    let q = 11; const rnd = () => (q = (q * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 40; i++) { const x = -1.5 + rnd() * 3.0, y = 0.4 + rnd() * 3.0; if (Math.abs(x - 0.05) < 0.75 && y < 2.6) continue; if (Math.abs(x + 0.85) < 0.5 && Math.abs(y - 2.75) < 1.1) continue; if (Math.abs(x - 0.75) < 0.7 && Math.abs(y - 2.95) < 0.7) continue; k.s(cyl(0.09, 0.09, 0.03, 8), i % 3 ? acc : '#ffffff', { p: [x, y, 1.31], r: [Math.PI / 2, 0, 0] }); }
    for (let i = 0; i < 24; i++) { const x = 1.6 + rnd() * 1.9, y = 0.3 + rnd() * 2.2; if (Math.abs(x - 2.55) < 0.6 && y < 2.2) continue; k.s(cyl(0.1, 0.1, 0.03, 8), '#ffffff', { p: [x, y, 1.56], r: [Math.PI / 2, 0, 0] }); }
    for (let i = 0; i < 6; i++) k.s(box(0.3, 0.06, 0.95), i % 2 ? '#ffffff' : acc, { p: [-0.7 + i * 0.3 + 0.05, 2.5, 1.85], r: [0.4, 0, 0] });
    sub(k, (s) => { s.s(cyl(0.55, 0.55, 0.08, 14), '#ffffff', { r: [Math.PI / 2, 0, 0] }); s.s(tor(0.55, 0.05, 14, 3), '#1a1a22', {}); s.s(cone(0.2, 0.4, 3), '#ffffff', { p: [-0.3, -0.6, 0], r: [0, 0, -0.6], s: [1, 1, 0.2] }); s.s(oct(0.16), acc, { p: [-0.15, 0.05, 0.06], s: [1, 1, 0.3] }); s.s(oct(0.13), b, { p: [0.2, -0.05, 0.06], s: [1, 1, 0.3] }); }, [2.55, 3.1, 1.6], [0, 0, 0], 0.8);
    sub(k, (s) => { s.s(box(0.08, 1.6, 0.08), WOODD, { p: [-0.35, 0.8, 0.2], r: [0.25, 0, 0.15] }); s.s(box(0.08, 1.6, 0.08), WOODD, { p: [0.35, 0.8, 0.2], r: [0.25, 0, -0.15] }); s.s(box(0.08, 1.7, 0.08), WOODD, { p: [0, 0.8, -0.25], r: [-0.3, 0, 0] }); s.s(box(1.0, 0.75, 0.05), '#fffaf0', { p: [0, 1.25, 0.35], r: [0.25, 0, 0] }); for (const [x, y, c] of [[-0.2, 1.3, acc], [0.15, 1.15, b], [0.05, 1.42, '#ffd23f'], [-0.25, 1.05, '#4fc1b5']]) s.s(sph(0.12, 6, 4), c, { p: [x, y, 0.4], s: [1, 1, 0.25], r: [0.25, 0, 0] }); s.s(box(0.9, 0.06, 0.1), WOODD, { p: [0, 0.85, 0.42], r: [0.25, 0, 0] }); }, [-2.6, 0, 0.9], [0, 0.5, 0]);
  } else k.s(box(0.85, 0.1, 0.6), alt, { p: [0.05, 2.62, 1.75], r: [0.3, 0, 0] });
  return { set: k.done(), col: [[0, 0, 2.0], [2.55, 0.35, 1.5]], pad: 3.8 };
}

// ---------- A-frame houses (from the slanted lake house) ----------
const AFR = [['#b8d36a', '#9fc05a', '#d6e88a', '#c98a4a'], ['#f0a040', '#e08a30', '#ffc070', '#8a5a34'], ['#6fc7c0', '#56b0a9', '#9fe3dc', '#c98a4a']];
function aframe(v) {
  const [g1, g2, g3, wood] = AFR[v % AFR.length], k = new Kit();
  k.s(box(5.6, 0.15, 4.3), wood, { p: [0, 0.55, 0.2] });
  for (let i = 0; i < 10; i++) k.s(box(0.04, 0.16, 4.32), tone(wood, -0.1), { p: [-2.5 + i * 0.56, 0.56, 0.2] });
  for (const [x, z] of [[-2.6, -1.8], [2.6, -1.8], [-2.6, 2.2], [2.6, 2.2], [0, 2.2], [0, -1.8]]) k.s(cyl(0.11, 0.13, 1.3, 6), tone(wood, -0.15), { p: [x, 0.05, z] });
  k.s(prism(4.2, 7.4, 3.0, 1.55), g1, { p: [0, 0.62, 0], gy: 0.15 });
  const hAt = (x) => (x < 1.55 ? 7.4 * (x + 2.1) / 3.65 : 7.4 * (2.1 - x) / 0.55);
  for (let i = 0; i < 13; i++) { const x = -1.9 + i * 0.3, h = hAt(x) - 0.25; if (h < 0.3) continue; const hh = h * (0.55 + ((i * 37) % 10) / 22); k.s(box(0.26, hh, 0.06), [g1, g2, g3][i % 3], { p: [x, 0.62 + hh / 2, 1.53] }); }
  const ang = Math.atan2(7.4, 3.65), L = Math.hypot(7.4, 3.65);
  k.s(box(0.28, L + 0.4, 3.3), wood, { p: [-0.33, 0.62 + 3.7, 0], r: [0, 0, -(Math.PI / 2 - ang)] });
  tube(k, [[1.25, 7.6, 0], [1.6, 8.3, 0], [1.75, 9.1, 0], [1.6, 9.7, 0], [1.3, 9.95, 0]], 0.16, 0.05, wood);
  porthole(k, [0.25, 3.6, 1.6], [0, 0, 1], 0.75, wood, '#cfe6ff');
  k.s(box(0.05, 1.3, 0.1), wood, { p: [0.25, 3.6, 1.64] });
  door(k, 0.6, 0.62, 1.58, 0.75, 1.55, tone(g2, -0.25), wood, 0.1);
  rod(k, [1.1, 7.0, 0.2], [1.25, 8.6, 0.2], 0.03, 0.02, '#3a3440');
  for (let i = 0; i < 7; i++) { const x = -2.7 + i * 0.9; k.s(box(0.08, 0.7, 0.08), tone(wood, -0.1), { p: [x, 0.95, 2.3] }); if (i) rod(k, [x - 0.9, 1.2, 2.3], [x, 1.2, 2.3], 0.015, 0.015, ROPE, { sides: 3 }); }
  return { set: k.done(), col: [[0, 0, 2.4]], pad: 0 };
}

// ---------- crystal-top houses (from the potion shop) ----------
const POT = [['#6a3a8a', '#5fffc0', '#e8dcc8', '#8a3a7a'], ['#2f8f8a', '#ff8fd0', '#efe4d2', '#c2185b'], ['#3a3f8f', '#ffc04a', '#ece6dc', '#d9603a']];
function potion(v, pc) {
  const [roof, crys, wall, dcol] = POT[v % POT.length], k = new Kit(), rd = tone(roof, -0.08);
  pad(k, 3.5, pc || '#7cc35a');
  k.s(box(3.0, 2.0, 2.8), wall, { p: [0, 1.0, 0], gy: 0.12 });
  for (const [x, z] of [[-1.5, -1.4], [1.5, -1.4], [-1.5, 1.4], [1.5, 1.4]]) k.s(box(0.22, 2.0, 0.22), WOOD, { p: [x, 1.0, z] });
  k.s(sq(1.75, 2.25, 0.5), roof, { p: [0, 2.2, 0], gy: 0.2, j: 0.06 });
  k.s(sq(0.55, 1.75, 2.6), roof, { p: [0, 3.75, 0], gy: 0.25, top: tone(roof, 0.08), j: 0.06 });
  for (let i = 0; i < 3; i++) { const y = 2.75 + i * 0.75, hs = 1.75 - (y - 2.45) * (1.2 / 2.6) + 0.05; k.s(sq(hs, hs + 0.12, 0.14), i % 2 ? rd : tone(roof, 0.05), { p: [0, y, 0] }); }
  k.s(box(0.85, 0.5, 0.85), '#d8d0c0', { p: [0, 5.3, 0] });
  k.g(oct(0.72), crys, { p: [0, 6.45, 0], s: [1, 1.7, 1] }); k.t(oct(0.86), tone(crys, 0.2), { p: [0, 6.45, 0], s: [1, 1.7, 1] });
  const hel = []; for (let i = 0; i <= 22; i++) { const t = i / 22, a = t * Math.PI * 2.6 + 0.4, y = 3.0 + t * 1.9, r = 1.75 - (y - 2.45) * 0.46 + 0.75; hel.push([Math.cos(a) * r, y, Math.sin(a) * r]); }
  tube(k, hel, 0.12, 0.12, crys, { glow: true, cols: [crys, '#ff6fa8'] });
  k.s(cyl(0.32, 0.32, 0.22, 10), WOOD, { p: hel[0], r: eul(AX.Y, norm([hel[1][0] - hel[0][0], hel[1][1] - hel[0][1], hel[1][2] - hel[0][2]])) });
  k.s(cyl(0.42, 0.5, 4.6, 8), '#efe8dc', { p: [1.55, 2.3, -0.9], gy: 0.15 }); k.s(cyl(0.55, 0.5, 0.3, 8), '#d8d0c0', { p: [1.55, 4.7, -0.9] });
  k.g(sph(0.25, 8, 6), crys, { p: [1.55, 5.1, -0.9] }).s(cyl(0.06, 0.08, 0.25, 6), '#8a5a34', { p: [1.55, 5.42, -0.9] });
  door(k, 0.55, 0.05, 1.42, 0.85, 1.45, dcol, WOOD, 0.15);
  k.s(box(0.95, 0.15, 0.4), '#d8d0c0', { p: [0.55, 0.07, 1.65] });
  k.s(box(1.5, 0.9, 0.6), WOOD, { p: [-0.85, 0.45, 1.75] }).s(box(1.65, 0.1, 0.72), tone(WOOD, -0.1), { p: [-0.85, 0.94, 1.75] });
  for (const [x, c] of [[-1.35, '#5fd3f3'], [-1.0, crys], [-0.65, '#ff6fa8'], [-0.3, '#ffd23f']]) k.g(sph(0.11, 7, 5), c, { p: [x, 1.1, 1.75] }).s(cyl(0.035, 0.04, 0.12, 5), '#e8e0d0', { p: [x, 1.24, 1.75] });
  for (const [x, z, c, s] of [[2.0, 1.4, '#b36ad6', 1], [2.3, 1.0, crys, 0.7], [-2.2, -1.2, '#b36ad6', 0.8], [-1.9, -1.6, crys, 0.6]]) for (let i = 0; i < 3; i++) k.g(oct(0.22 * s * (1 - i * 0.2)), c, { p: [x + i * 0.2 - 0.2, 0.25 * s, z + (i % 2) * 0.2], s: [1, 2, 1], r: [0.2 * i, i, 0.25 - i * 0.2] });
  return { set: k.done(), col: [[0, 0, 2.2]], pad: 3.7, smoke: [[1.55, 5.6, -0.9]] };
}

// ---------- neon booths (from the punk bar and the neon shop) ----------
const BOOTH = [['#ffd23f', '#29c7b6', '#ff3d9a', '#ff8a3d'], ['#ff5fa8', '#29c7b6', '#ffe34a', '#7b5cff']];
function booth(v) {
  const [body, teal, neon, n2] = BOOTH[v % BOOTH.length], k = new Kit();
  k.s(box(5.6, 0.12, 4.4), '#3a3a4a', { p: [0, 0.0, 0.3], j: 0.04 });
  k.s(box(3.6, 2.6, 1.8), teal, { p: [0, 1.3, -0.6], gy: 0.15 });
  k.s(box(3.3, 2.1, 0.1), '#1d2236', { p: [0, 1.55, 0.31] });
  for (const y of [1.6, 2.2]) k.s(box(3.1, 0.06, 0.4), '#5a4a3a', { p: [0, y, 0.05] });
  for (let i = 0; i < 9; i++) k.g(cyl(0.06, 0.06, 0.32, 6), [neon, n2, '#5fd3f3', '#7fff7a'][i % 4], { p: [-1.3 + i * 0.32, 1.8 + (i % 2) * 0.6, 0.05] });
  k.s(box(4.3, 0.75, 2.6), body, { p: [0, 3.0, -0.15], r: [0.12, 0, 0.03], gy: 0.2, j: 0.08 });
  let q = 5; const rnd = () => (q = (q * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 14; i++) k.s(box(0.15 + rnd() * 0.5, 0.08 + rnd() * 0.25, 0.04), [neon, teal, '#1d2236', n2][i % 4], { p: [-1.9 + rnd() * 3.8, 2.8 + rnd() * 0.45, 1.17 + 0.0], r: [0.12, 0, (rnd() - 0.5) * 0.8] });
  sub(k, (s) => { s.s(box(1.7, 1.0, 0.7), '#e8763a', { gy: 0.2 }); for (const x of [-0.42, 0.42]) { s.s(cyl(0.33, 0.33, 0.1, 14), '#1d2236', { p: [x, 0, 0.36], r: [Math.PI / 2, 0, 0] }); s.g(cyl(0.16, 0.16, 0.12, 12), '#5fd3f3', { p: [x, 0, 0.38], r: [Math.PI / 2, 0, 0] }); s.s(tor(0.33, 0.05, 14, 3), '#3a3440', { p: [x, 0, 0.4] }); } rod(s, [0.6, 0.5, 0], [0.75, 1.4, -0.1], 0.02, 0.015, '#3a3440', { sides: 3 }); }, [-0.9, 3.85, -0.4], [0, 0.15, 0]);
  sub(k, (s) => { s.s(box(1.9, 1.0, 0.14), '#3a2a4a'); for (const [x, y] of [[-0.6, 0], [0, 0.12], [0.6, 0]]) { s.g(oct(0.24), neon, { p: [x, y, 0.1], s: [1, 1, 0.25] }); } for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; s.g(oct(0.05), '#fff7d0', { p: [Math.cos(a) * 0.9, Math.sin(a) * 0.45, 0.1] }); } }, [0.95, 4.05, 0.1], [0.12, -0.1, 0]);
  sub(k, (s) => { s.g(cyl(0.22, 0.22, 0.9, 10), n2, { p: [0, 0, 0] }); s.g(cyl(0.08, 0.2, 0.3, 10), n2, { p: [0, 0.6, 0] }); s.g(cyl(0.08, 0.08, 0.25, 8), n2, { p: [0, 0.87, 0] }); s.s(tor(0.23, 0.03, 10, 3), '#3a3440', { p: [0, 0.2, 0], r: [Math.PI / 2, 0, 0] }); }, [-2.45, 2.2, 0.6], [0, 0, 0.12]);
  rod(k, [-2.15, 3.0, 0.6], [-2.4, 2.75, 0.6], 0.025, 0.025, '#3a3440', { sides: 3 });
  k.s(box(3.9, 0.22, 0.9), '#e84a5f', { p: [0, 1.12, 0.85] }).s(box(3.7, 1.0, 0.7), tone(body, -0.05), { p: [0, 0.5, 0.85], j: 0.04 });
  for (let i = 0; i < 3; i++) { const x = -1.2 + i * 1.2, c = [teal, '#e8763a', '#e84a5f'][i]; k.s(cyl(0.32, 0.32, 0.75, 10), c, { p: [x, 0.37, 1.85] }); for (const y of [0.12, 0.62]) k.s(tor(0.33, 0.03, 12, 3), tone(c, -0.15), { p: [x, y, 1.85], r: [Math.PI / 2, 0, 0] }); }
  for (let i = 0; i < 3; i++) k.s(tor(0.42, 0.16, 12, 5), '#2a2a30', { p: [2.4, 0.18 + i * 0.3, 0.9], r: [Math.PI / 2, 0, 0] });
  sub(k, (s) => { s.s(box(0.62, 0.5, 0.45), '#8a6a5a'); s.g(box(0.42, 0.34, 0.47), '#ffa94a', { p: [-0.05, 0.02, 0] }); s.s(cyl(0.04, 0.04, 0.08, 6), '#3a3440', { p: [0.24, -0.1, 0.24], r: [Math.PI / 2, 0, 0] }); s.s(box(0.1, 0.15, 0.1), '#5a4a4a', { p: [-0.2, -0.3, 0] }).s(box(0.1, 0.15, 0.1), '#5a4a4a', { p: [0.2, -0.3, 0] }); }, [1.25, 1.6, 0.85], [0, -0.35, 0]);
  lights(k, [-2.1, 3.4, 1.2], [2.15, 3.3, 1.25], 12, 0.3, [neon, '#5fd3f3', '#ffe34a', '#7fff7a']);
  lights(k, [2.15, 3.3, 1.25], [2.6, 0.9, 2.3], 6, 0.2, [neon, '#5fd3f3', '#ffe34a']);
  return { set: k.done(), col: [[0, -0.4, 2.0], [2.4, 0.9, 0.6]], pad: 2.9 };
}

// ---------- stilt houses on a pier (from the water village) ----------
const STILT = [['#e8763a', '#c97a44', '#ffd23f'], ['#c8423a', '#b8885a', '#ffffff'], ['#3a6fb0', '#a8784a', '#ff8a3d']];
function stilt(v) {
  const [roof, wood, stripe] = STILT[v % STILT.length], k = new Kit(), wd = tone(wood, -0.15);
  for (const [x, z] of [[-1.9, -1.8], [1.9, -1.8], [-1.9, 1.8], [1.9, 1.8], [0, -1.8], [0, 1.8]]) k.s(cyl(0.15, 0.18, 3.6, 6), wd, { p: [x, -0.9, z] });
  k.s(box(4.3, 0.25, 4.1), wood, { p: [0, 0.95, 0] });
  for (let i = 0; i < 8; i++) k.s(box(0.04, 0.26, 4.12), wd, { p: [-1.9 + i * 0.54, 0.96, 0] });
  k.s(box(2.9, 2.2, 2.5), wood, { p: [-0.3, 2.18, -0.45], gy: 0.15 });
  for (const y of [1.6, 2.1, 2.6]) k.s(box(2.93, 0.05, 2.53), wd, { p: [-0.3, y, -0.45] });
  k.s(prism(3.4, 1.4, 2.9), roof, { p: [-0.3, 3.28, -0.45], gy: 0.15, top: tone(roof, 0.08) });
  k.s(box(0.85, 0.8, 0.12), wd, { p: [-0.9, 2.3, 0.82] }); k.g(box(0.62, 0.58, 0.14), '#ffe6a8', { p: [-0.9, 2.3, 0.83] });
  door(k, 0.5, 1.07, 0.83, 0.7, 1.45, tone(roof, -0.2), wd, 0.1);
  for (let i = 0; i < 6; i++) k.s(box(0.3, 0.06, 1.25), i % 2 ? stripe : roof, { p: [-1.05 + i * 0.3, 3.0, 1.35], r: [0.32, 0, 0] });
  for (const x of [-1.15, 0.45]) rod(k, [x, 1.05, 1.95], [x, 2.85, 1.95], 0.05, 0.05, wd, { sides: 4 });
  for (const [x, z] of [[1.4, 1.3], [1.75, 0.8]]) k.s(cyl(0.3, 0.3, 0.7, 10), '#8a5a34', { p: [x, 1.42, z] }).s(tor(0.31, 0.03, 12, 3), '#3a3440', { p: [x, 1.6, z], r: [Math.PI / 2, 0, 0] });
  rod(k, [1.7, 1.05, -1.4], [1.7, 4.0, -1.4], 0.07, 0.06, wd, { sides: 4 }); rod(k, [1.7, 3.9, -1.4], [2.6, 3.9, -0.7], 0.05, 0.05, wd, { sides: 4 }); rod(k, [2.55, 3.85, -0.75], [2.55, 2.2, -0.75], 0.015, 0.015, ROPE, { sides: 3 }); k.s(box(0.4, 0.3, 0.4), '#c8a060', { p: [2.55, 2.05, -0.75] });
  ladder(k, [-2.15, -0.6, 0.6], [-2.15, 1.0, 0.6], 0.5, wd);
  rod(k, [0.9, 3.0, 1.95], [0.9, 2.65, 1.95], 0.015, 0.015, ROPE, { sides: 3 }); k.g(box(0.2, 0.26, 0.2), '#ffcf7a', { p: [0.9, 2.5, 1.95] });
  k.s(box(1.4, 0.14, 8.0), wood, { p: [0, 0.9, 6.0] });
  for (let i = 0; i < 14; i++) k.s(box(1.42, 0.15, 0.04), wd, { p: [0, 0.91, 2.3 + i * 0.55] });
  for (let i = 0; i < 6; i++) for (const sd of [-1, 1]) { k.s(cyl(0.1, 0.12, 3.6, 6), wd, { p: [sd * 0.75, -0.8, 2.8 + i * 1.5] }); }
  for (let i = 0; i < 5; i++) rod(k, [0.75, 1.55, 2.8 + i * 1.5], [0.75, 1.55, 4.3 + i * 1.5], 0.02, 0.02, ROPE, { sides: 3 });
  return { set: k.done(), col: [], pad: 0, decks: [[0, 0, 2.15, 2.05, 1.08], [0, 6.0, 0.7, 4.0, 0.98]] };
}

// ---------- boats with striped sails ----------
function boat(v) {
  const [roof, wood, stripe] = STILT[v % STILT.length], k = new Kit();
  k.s(box(1.2, 0.5, 2.6), wood, { p: [0, 0.1, 0], gy: 0.2 }); k.s(cone(0.85, 1.1, 4), wood, { p: [0, 0.1, 1.85], r: [Math.PI / 2, Math.PI / 4, 0], s: [1, 1, 0.42] });
  k.s(box(1.3, 0.1, 2.7), tone(wood, -0.15), { p: [0, 0.38, 0.05] });
  rod(k, [0, 0.3, 0.2], [0, 3.2, 0.2], 0.05, 0.04, tone(wood, -0.2));
  for (let i = 0; i < 5; i++) k.s(box(0.04, 2.0, 0.36), i % 2 ? stripe : roof, { p: [0.05, 2.0, -0.55 + i * 0.36], j: 0.02 });
  return { set: k.done(), col: [], pad: 0 };
}

// ---------- the big wheel (from the wheel on the hotel) ----------
function wheelParts() {
  const base = new Kit(), wh = new Kit(), gon = new Kit(), WHITE = '#f4efe6', PINK = '#ff6fa8', R = 6.5, AXY = 8.6;
  base.s(cyl(4.6, 4.9, 0.3, 16), '#d9c7a5', { p: [0, 0.0, 0], j: 0.1 });
  for (const z of [-1.0, 1.0]) for (const sx of [-1, 1]) rod(base, [sx * 3.4, 0, z * 1.3], [0, AXY, z * 0.75], 0.18, 0.12, WHITE, { sides: 6 });
  for (const z of [-1.0, 1.0]) rod(base, [-1.7, AXY * 0.5, z * 1.05], [1.7, AXY * 0.5, z * 1.05], 0.08, 0.08, PINK, { sides: 4 });
  base.s(box(1.6, 1.1, 1.4), PINK, { p: [2.9, 0.55, 2.4] }).s(prism(1.9, 0.6, 1.6), WHITE, { p: [2.9, 1.1, 2.4] }).g(box(0.6, 0.4, 0.05), '#ffe6a8', { p: [2.9, 0.65, 3.12] });
  wh.s(cyl(0.6, 0.6, 1.8, 10), PINK, { r: [Math.PI / 2, 0, 0] });
  for (const z of [-0.65, 0.65]) { wh.s(tor(R, 0.13, 40, 5), WHITE, { p: [0, 0, z] }); wh.s(tor(R * 0.55, 0.07, 28, 4), PINK, { p: [0, 0, z] }); }
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); for (const z of [-0.65, 0.65]) rod(wh, [0, 0, z * 0.6], [c * R, s * R, z], 0.05, 0.05, i % 2 ? WHITE : PINK, { sides: 4 }); rod(wh, [c * R, s * R, -0.65], [c * R, s * R, 0.65], 0.05, 0.05, WHITE, { sides: 4 }); }
  for (let i = 0; i < 32; i++) { const a = i / 32 * Math.PI * 2; for (const z of [-0.72, 0.72]) wh.g(oct(0.1), i % 2 ? '#ffe6a8' : '#ff9fd0', { p: [Math.cos(a) * R, Math.sin(a) * R, z] }); }
  rod(gon, [0, 0, 0], [0, -0.55, 0], 0.03, 0.03, '#3a3440', { sides: 3 });
  gon.s(box(1.0, 0.85, 0.9), '#ffffff', { p: [0, -1.05, 0] }).s(prism(1.2, 0.45, 1.1), '#3a3440', { p: [0, -0.62, 0] }).g(box(0.8, 0.35, 0.92), '#ffe6a8', { p: [0, -0.95, 0] }).s(box(1.05, 0.12, 0.95), '#3a3440', { p: [0, -1.48, 0] });
  return { base: base.done(), wheel: wh.done(), gon: gon.done(), R, AXY };
}
const GON = ['#29c7b6', '#ffd23f', '#ff7f61', '#b36ad6', '#5fd3f3', '#7cc35a', '#ff6fa8', '#ff9a3d'];

// ---------- the airship (from the balloon ship) ----------
function airshipParts() {
  const k = new Kit(), prop = new Kit(), CREAM = '#f4efe6';
  for (const sx of [-1, 1]) {
    k.s(ico(1, 1), CREAM, { p: [sx * 2.7, 9.5, 0], s: [3.2, 2.7, 5.2], gy: 0.25, top: '#ffffff' });
    for (const [a, c] of [[0.4, '#ff6fa8'], [2.2, '#29c7b6'], [4.0, '#ffd23f']]) { const n = [Math.cos(a) * 0.94, 0.3, Math.sin(a) * 0.6]; k.s(box(1.1, 0.9, 0.08), c, { p: [sx * 2.7 + n[0] * 3.05, 9.5 + n[1] * 2.6, n[2] * 5.0], r: eul(AX.Z, norm([n[0] / 3.2, n[1] / 2.7, n[2] / 5.2])) }); }
    k.s(tor(2.9, 0.08, 20, 3), '#c98a4a', { p: [sx * 2.7, 9.5, 0], r: [Math.PI / 2, 0, 0], s: [1.05, 1.75, 1] });
    for (const [z, x] of [[-2.5, -1.2], [2.5, -1.2], [-2.5, 1.2], [2.5, 1.2]]) rod(k, [x * 0.9, 4.6, z * 0.8], [sx * 2.7 + x * 0.6, 7.2, z], 0.025, 0.025, ROPE, { sides: 3 });
  }
  k.s(box(3.0, 1.2, 6.6), '#a8703e', { p: [0, 4.0, 0], gy: 0.25 }); k.s(cone(1.5, 2.0, 4), '#a8703e', { p: [0, 4.0, 4.3], r: [Math.PI / 2, Math.PI / 4, 0], s: [1, 1, 0.55] });
  k.s(box(3.2, 0.15, 7.0), '#7a4a2a', { p: [0, 4.65, 0.1] });
  for (let i = 0; i < 4; i++) for (const sx of [-1, 1]) k.g(cyl(0.18, 0.18, 0.06, 10), '#ffe6a8', { p: [sx * 1.52, 4.0, -2.2 + i * 1.4], r: [0, 0, Math.PI / 2] });
  k.s(box(1.6, 1.1, 1.6), '#f4efe6', { p: [0, 5.3, -1.6] }).s(prism(1.9, 0.6, 1.8), '#ff6fa8', { p: [0, 5.85, -1.6] });
  rod(k, [0, 4.6, 2.6], [0, 7.0, 2.6], 0.06, 0.05, '#7a4a2a'); k.s(cone(0.6, 1.0, 3), '#29c7b6', { p: [0.35, 6.6, 2.6], r: [0, 0, -Math.PI / 2], s: [1, 1, 0.2] });
  k.s(cyl(0.15, 0.25, 0.8, 6), '#3a3440', { p: [0, 4.0, -3.6], r: [Math.PI / 2, 0, 0] });
  for (let i = 0; i < 3; i++) prop.s(box(0.22, 1.5, 0.08), '#ffd23f', { r: [0, 0, i * Math.PI * 2 / 3], p: [Math.cos(i * Math.PI * 2 / 3 + Math.PI / 2) * 0.7, Math.sin(i * Math.PI * 2 / 3 + Math.PI / 2) * 0.7, 0] });
  return { ship: k.done(), prop: prop.done() };
}

const MAKERS = { gourd, pod, capTower, treehouse, cart, crooked, block, aframe, potion, booth, stilt, boat };
export const BUILD_ID = { gourd: 'lm-gourdhouse', pod: 'lm-podhouse', capTower: 'lm-mushroomtower', treehouse: 'lm-treehouse', cart: 'lm-market', crooked: 'lm-crooked', block: 'lm-blockhouse', aframe: 'lm-aframe', potion: 'lm-crystalhouse', booth: 'lm-booth', stilt: 'lm-stilts', ferris: 'lm-wheel', airship: 'lm-airship' };
const FOOT = { gourd: 4.1, pod: 3.9, capTower: 2.9, treehouse: 3.0, cart: 2.0, crooked: 2.4, block: 3.6, aframe: 3.0, potion: 3.7, booth: 3.0, ferris: 7.2 };
const cache = new Map();
const made = (kind, v, pc) => { const key = kind + v + (pc || ''); if (!cache.has(key)) cache.set(key, MAKERS[kind](v, pc)); return cache.get(key); };
function wheelThumb() { const p = wheelParts(), w = (g) => g.clone().translate(0, p.AXY, 0); return { solid: mergeGeometries([p.base.solid, w(p.wheel.solid)]), glow: mergeGeometries([p.base.glow, w(p.wheel.glow)]) }; }
export const BUILD_THUMB = Object.fromEntries(Object.entries(BUILD_ID).map(([kind, id]) => [id, () => (kind === 'ferris' ? wheelThumb() : kind === 'airship' ? airshipParts().ship : made(kind, kind === 'block' ? 3 : 0, '#e6d3a0').set)]));
export const houseModel = (kind, v = 0, pc = '#e6d3a0') => made(kind, v, pc).set;

// ---------- where they go ----------
const PADCOL = { region: '#e6d3a0', fabric: '#f3d2dc', clay: '#e8b48a', artists: '#f2ede2' };
export function placeBuildings(world, g, ctx) {
  const { heightAt, rnd } = ctx, out = [], taken = [];
  const ok = (x, z, r, o = {}) => {
    const h = heightAt(x, z); if (h < (o.minH ?? 0.8)) return false;
    for (let q = 0; q < 8; q++) { const a = q * Math.PI / 4, hh = heightAt(x + Math.cos(a) * r, z + Math.sin(a) * r); if (Math.abs(hh - h) > (o.flat ?? 1.15) || hh < 0.45) return false; }
    if (g.cutAt) for (const [dx, dz] of [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]]) if (g.cutAt(x + dx, z + dz)) return false;
    if (ctx.covered && ctx.covered(x, z)) return false;
    if (ctx.pd && ctx.pd(x, z) < r + (o.path ?? 2.2)) return false;
    for (const c of ctx.colliders) if (Math.hypot(c.x - x, c.z - z) < c.r + r + 1.5) return false;
    for (const d of ctx.doors) if (Math.hypot(d.x - x, d.z - z) < r + 7) return false;
    for (const t of ctx.talk) if (Math.hypot(t.x - x, t.z - z) < r + 3) return false;
    for (const t of ctx.targets) if (!t.c && Math.hypot(t.pos.x - x, t.pos.z - z) < r + 1.6) return false;
    for (const [tx, tz, tr] of taken) if (Math.hypot(tx - x, tz - z) < tr + r + 3) return false;
    for (const [ax, az, ar] of ctx.avoid || []) if (Math.hypot(ax - x, az - z) < ar + r) return false;
    return true;
  };
  const put = (kind, v, x, z, yaw, extra = {}) => { out.push({ kind, v, x, z, yaw, pc: PADCOL[world], ...extra }); taken.push([x, z, extra.foot ?? FOOT[kind] ?? 3]); };
  const ring = (kind, v, c, r0, r1, o = {}) => {
    const r = FOOT[kind];
    for (let k = 0; k < 500; k++) {
      const a = k * 2.39996 + (o.a0 || 0) + rnd() * 0.3, d = r0 + ((k * 0.618034 + rnd() * 0.2) % 1) * (r1 - r0), x = c[0] + Math.cos(a) * d, z = c[1] + Math.sin(a) * d;
      if (ok(x, z, r, o)) { put(kind, v, x, z, o.face === false ? rnd() * 6.28 : Math.atan2(c[0] - x, c[1] - z) + (rnd() - 0.5) * 0.4); return true; }
    }
    return false;
  };
  if (world === 'region') {
    const hub = ctx.L.hub;
    ring('cart', 0, hub, 10, 15, { a0: 0.5, path: 1.4 }); ring('cart', 1, hub, 10, 16, { a0: 1.3, path: 1.4 }); ring('cart', 2, hub, 10, 17, { a0: 2.1, path: 1.4 });
    ring('booth', 0, hub, 13, 22, { a0: 3.3, path: 1.6 });
    [['gourd', 0], ['pod', 0], ['capTower', 0], ['crooked', 0], ['block', 0], ['potion', 0], ['gourd', 1], ['block', 1], ['aframe', 0]].forEach(([kind, v], i) => ring(kind, v, hub, 22, 72, { a0: i * 0.7 }));
    ring('ferris', 0, hub, 34, 95, { a0: 4.4, flat: 1.7 });
    [['gourd', 2], ['capTower', 1], ['crooked', 1], ['pod', 2], ['aframe', 2], ['potion', 2]].forEach(([kind, v], i) => ring(kind, v, hub, 85, 260, { a0: 1 + i * 1.1 }));
    // treehouses in the forests and on the pine shoulder
    for (const [zones, n] of [[[8], 3], [[3], 1]]) { let placed = 0; for (const q of ctx.pickSpots(zones, 40, rnd, 20) || []) { if (placed >= n) break; if (ok(q[0], q[1], FOOT.treehouse, { flat: 1.5, path: 1.5 })) { put('treehouse', placed % 2, q[0], q[1], rnd() * 6.28); placed++; } } }
    // a little water village: stilt houses on piers, with the pier running to the shore
    const huts = [];
    for (let t = 0; t < 3000 && huts.length < 3; t++) {
      const base = huts.length ? huts[0] : null, x = base ? base[0] + (rnd() - 0.5) * 50 : (rnd() - 0.5) * g.WW * 0.8, z = base ? base[1] + (rnd() - 0.5) * 50 : (rnd() - 0.5) * g.WH * 0.8, h = heightAt(x, z);
      if (h > -0.6 || h < -2.8) continue;
      let best = null; for (let q = 0; q < 16; q++) { const a = q * Math.PI / 8, dx = Math.sin(a), dz = Math.cos(a); if (heightAt(x + dx * 9.5, z + dz * 9.5) > 0.6 && heightAt(x + dx * 5, z + dz * 5) < 0.3 && heightAt(x + dx * 2.5, z + dz * 2.5) < 0.0) { best = a; break; } }
      if (best === null) continue;
      let ok2 = true; for (const [tx, tz] of huts) if (Math.hypot(tx - x, tz - z) < 9) ok2 = false; for (const d of ctx.doors) if (Math.hypot(d.x - x, d.z - z) < 14) ok2 = false; if (!ok2) continue;
      huts.push([x, z]); put('stilt', huts.length - 1, x, z, best, { water: true, foot: 4 });
    }
    for (let i = 0, t = 0; i < 2 && t < 800 && huts.length; t++) { const b = huts[i % huts.length], a = rnd() * 6.28, x = b[0] + Math.cos(a) * 6, z = b[1] + Math.sin(a) * 6; if (heightAt(x, z) < -0.7 && taken.every(([tx, tz, tr]) => Math.hypot(tx - x, tz - z) > tr + 1.8)) { out.push({ kind: 'boat', v: i, x, z, yaw: rnd() * 6.28, water: true, anim: true }); taken.push([x, z, 1.6]); i++; } }
    out.push({ kind: 'airship', v: 0, x: 0, z: 0, yaw: 0, anim: true });
  } else {
    const c = ctx.spawn, list = { fabric: [['capTower', 2], ['gourd', 3], ['cart', 1], ['block', 2], ['crooked', 2]], clay: [['pod', 1], ['pod', 1], ['pod', 2], ['cart', 0], ['potion', 1]], artists: [['block', 3], ['block', 3], ['capTower', 3], ['booth', 1], ['cart', 2], ['aframe', 1]] }[world] || [];
    list.forEach(([kind, v], i) => ring(kind, v, c, kind === 'cart' ? 13 : 17, 60, { a0: i * 1.3 + 0.4 }));
  }
  return out;
}

// ---------- build them into the scene ----------
const SMOKE_GEO = new THREE.IcosahedronGeometry(0.34, 0), SMOKE_MAT = new THREE.MeshLambertMaterial({ color: '#f2efea', transparent: true, opacity: 0.5, depthWrite: false });
export function buildBuildings(scene, list, { meshesFor, heightAt, extraSmoke = [] }) {
  const colliders = [], targets = [], smoke = [...extraSmoke], decks = [], anim = [], blocks = [];
  const xf = (b, p) => { const c = Math.cos(b.yaw), s = Math.sin(b.yaw); return [b.x + p[0] * c + p[2] * s, b.y + p[1], b.z - p[0] * s + p[2] * c]; };
  for (const b of list) {
    b.y = b.water ? 0 : heightAt(b.x, b.z) - 0.05;
    const id = BUILD_ID[b.kind];
    if (b.kind === 'airship') {
      const p = airshipParts(), grp = new THREE.Group(), pr = new THREE.Group(); meshesFor(p.ship, grp); meshesFor(p.prop, pr); pr.position.set(0, 4.0, -4.05); grp.add(pr); scene.add(grp);
      const tg = { kind: 'landmark', id, pos: new THREE.Vector3(), r: 46 }; targets.push(tg);
      const rx = ctx_rx(), rz = ctx_rz();
      anim.push((dt, t) => { const a = t * 0.022, x = Math.cos(a) * rx, z = Math.sin(a) * rz, y = 62 + Math.sin(t * 0.4) * 1.2; grp.position.set(x, y, z); grp.rotation.y = Math.atan2(-Math.sin(a) * rx, Math.cos(a) * rz); grp.rotation.z = Math.sin(t * 0.3) * 0.03; pr.rotation.z = t * 9; tg.pos.set(x, heightAt(x, z) + 2, z); });
      continue;
    }
    if (b.kind === 'ferris') {
      const p = wheelParts(), grp = new THREE.Group(), wheel = new THREE.Group(); grp.position.set(b.x, b.y, b.z); grp.rotation.y = b.yaw; meshesFor(p.base, grp); meshesFor(p.wheel, wheel); wheel.position.y = p.AXY; grp.add(wheel);
      const gons = []; for (let i = 0; i < 8; i++) { const gg = new THREE.Group(); meshesFor(tintGon(p.gon, GON[i]), gg); grp.add(gg); gons.push(gg); }
      scene.add(grp);
      anim.push((dt, t) => { const r0 = t * 0.12; wheel.rotation.z = r0; gons.forEach((gg, i) => { const a = r0 + i / 8 * Math.PI * 2; gg.position.set(Math.cos(a) * p.R, p.AXY + Math.sin(a) * p.R, 0); gg.rotation.z = Math.sin(t * 1.3 + i) * 0.05; }); });
      for (const [lx, lz, r] of [[-3.4, -1.3, 0.55], [3.4, -1.3, 0.55], [-3.4, 1.3, 0.55], [3.4, 1.3, 0.55], [0, 0, 1.3], [2.9, 2.4, 1.1]]) { const q = xf(b, [lx, 0, lz]); colliders.push({ x: q[0], z: q[2], r }); }
      targets.push({ kind: 'landmark', id, pos: new THREE.Vector3(b.x, b.y + 6, b.z), r: 18 }); blocks.push([b.x, b.z, 5.2]);
      continue;
    }
    if (b.kind === 'boat') {
      const m = made('boat', b.v), grp = new THREE.Group(); meshesFor(m.set, grp); grp.position.set(b.x, 0, b.z); grp.rotation.y = b.yaw; scene.add(grp);
      const ph = b.x * 0.1; anim.push((dt, t) => { grp.position.y = Math.sin(t * 1.1 + ph) * 0.08 - 0.05; grp.rotation.z = Math.sin(t * 0.9 + ph) * 0.05; grp.rotation.x = Math.sin(t * 0.7 + ph) * 0.03; });
      continue;
    }
    const m = made(b.kind, b.v, b.pc), grp = new THREE.Group(); meshesFor(m.set, grp); grp.position.set(b.x, b.y, b.z); grp.rotation.y = b.yaw; scene.add(grp);
    for (const [lx, lz, r] of m.col) { const q = xf(b, [lx, 0, lz]); colliders.push({ x: q[0], z: q[2], r }); }
    for (const s of m.smoke || []) smoke.push(xf(b, s));
    for (const d of m.decks || []) decks.push({ b, d });
    if (m.pad) blocks.push([b.x, b.z, m.pad]); else for (const [lx, lz, r] of m.col) { const q = xf(b, [lx, 0, lz]); blocks.push([q[0], q[2], r + 0.4]); }
    targets.push({ kind: 'landmark', id, pos: new THREE.Vector3(b.x, b.y + 2.5, b.z), r: b.kind === 'cart' ? 6 : b.kind === 'stilt' ? 14 : 9.5 });
  }
  // smoke puffs from chimneys and fires
  const sm = new THREE.InstancedMesh(SMOKE_GEO, SMOKE_MAT, Math.max(1, smoke.length * 6)); sm.frustumCulled = false; scene.add(sm);
  const dm = new THREE.Object3D();
  anim.push((dt, t, P) => {
    let i = 0;
    for (const e of smoke) for (let k = 0; k < 6; k++, i++) {
      const far = Math.hypot(e[0] - P.x, e[2] - P.z) > 110, u = (t / 4.5 + k / 6 + e[0] * 0.013) % 1;
      if (far) dm.scale.setScalar(0); else { dm.position.set(e[0] + u * 1.3 + Math.sin(u * 6 + k) * 0.22, e[1] + u * 3.6, e[2] + Math.cos(u * 5 + k) * 0.22); dm.scale.setScalar((0.35 + u * 1.3) * Math.min(1, (1 - u) * 3, u * 8)); dm.rotation.set(u * 3, k, u * 2); }
      dm.updateMatrix(); sm.setMatrixAt(i, dm.matrix);
    }
    sm.instanceMatrix.needsUpdate = true;
  });
  // walkable decks (the piers), in each building's own frame
  const deckAt = decks.length ? (x, z) => { let best = -99; for (const { b, d } of decks) { const c = Math.cos(b.yaw), s = Math.sin(b.yaw), dx = x - b.x, dz = z - b.z, lx = dx * c - dz * s, lz = dx * s + dz * c; if (Math.abs(lx - d[0]) < d[2] && Math.abs(lz - d[1]) < d[3]) best = Math.max(best, d[4]); } return best; } : null;
  // keep ground cover off pads and floors
  const cell = new Set(); for (const [x, z, r] of blocks) for (let gx = Math.floor((x - r) / 2); gx <= Math.floor((x + r) / 2); gx++) for (let gz = Math.floor((z - r) / 2); gz <= Math.floor((z + r) / 2); gz++) if (Math.hypot(gx * 2 + 1 - x, gz * 2 + 1 - z) < r + 1) cell.add(gx * 100003 + gz);
  const blk = (x, z) => cell.has(Math.floor(x / 2) * 100003 + Math.floor(z / 2));
  return { colliders, targets, deckAt, blk, update: (dt, t, P) => { for (const f of anim) f(dt, t, P); } };
}
let RX = 200, RZ = 300; const ctx_rx = () => RX, ctx_rz = () => RZ;
export function setSkyPath(rx, rz) { RX = rx; RZ = rz; }
function tintGon(set, col) {
  const out = {}; for (const k of Object.keys(set)) { const g = set[k].clone(); if (k === 'solid') { const c = g.attributes.color, w = new THREE.Color('#ffffff'), tc = new THREE.Color(col); for (let i = 0; i < c.count; i++) { const f = c.getX(i); if (f > 0.85 && c.getY(i) > 0.85 && c.getZ(i) > 0.85) c.setXYZ(i, tc.r * f, tc.g * f, tc.b * f); } void w; } out[k] = g; }
  return out;
}
