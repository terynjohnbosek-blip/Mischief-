// Trees for Aerothaea. All species, shapes and placements here are game proposals.
// Sizes are in world units; the wanderer stands about 2.5 tall, so most trees are 3 to 6 times taller.
import * as THREE from 'three';
import { Kit, ico, dode, oct, cyl, cone, box, tor, sph, ocyl, eul, AX, tone } from './models.js';

export const rnd = (seed) => { let s = (Math.imul(seed + 1, 2654435761) >>> 0) || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; };
const V = new THREE.Vector3();

// A tapered limb between two points (open-ended, slightly overlapping at the joints).
export function limb(k, a, b, r0, r1, col, sides = 5, o = {}) {
  V.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]); const len = V.length() || 0.01;
  return k.s(ocyl(r1, r0, len + Math.max(r0, r1) * 0.6, sides), col, { p: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], r: eul(AX.Y, [V.x, V.y, V.z]), v: 0.1, gy: 0.2, ...o });
}
export function trunk(k, pts, r0, r1, col, sides = 7) {
  const n = pts.length - 1;
  for (let i = 0; i < n; i++) limb(k, pts[i], pts[i + 1], r0 + (r1 - r0) * i / n, r0 + (r1 - r0) * (i + 1) / n, col, sides);
}
export function roots(k, n, reach, h, r, col, R, y0 = 0) {
  for (let i = 0; i < n; i++) { const a = i / n * 6.283 + R() * 0.8, rr = reach * (0.8 + R() * 0.4); limb(k, [Math.cos(a) * rr, y0 - 0.15, Math.sin(a) * rr], [Math.cos(a) * rr * 0.12, y0 + h, Math.sin(a) * rr * 0.12], r, r * 0.25, col, 4, { gy: 0.1 }); }
}
export const blob = (k, p, r, col, o = {}) => k.s(o.d ? ico(r, o.d) : ico(r), col, { p, s: o.s || [1, 0.86, 1], j: o.j ?? r * 0.22, gy: o.gy ?? 0.45, top: o.top, tk: o.tk, r: [p[0] * 1.3 + r, p[2] * 0.7 + p[1], p[1] * 0.9] });
// a cone leaf/frond pointing along dir from a base point
const frond = (k, base, dir, len, w, col, o = {}) => { V.set(dir[0], dir[1], dir[2]).normalize(); return k.s(cone(w, len, o.sides || 3), col, { p: [base[0] + V.x * len / 2, base[1] + V.y * len / 2, base[2] + V.z * len / 2], r: eul(AX.Y, [V.x, V.y, V.z]), s: o.s || [1, 1, 0.25], ...o }); };

const BARK = '#6e4c36', BARK2 = '#5a3d2c';

export const T = {
  // ---------- the region ----------
  oak(col, seed) {
    const k = new Kit(), R = rnd(seed), lx = (R() - 0.5) * 0.9, lz = (R() - 0.5) * 0.9;
    trunk(k, [[0, -0.4, 0], [lx * 0.35, 2.2, lz * 0.35], [lx, 4.4, lz]], 0.8, 0.45, BARK);
    roots(k, 4, 1.35, 1.0, 0.34, BARK, R);
    const light = tone(col, 0.08, 0.03, 0.01), dark = tone(col, -0.06), pts = [];
    for (let i = 0; i < 3; i++) { const a = i * 2.094 + R() * 0.8, d = 2.3 + R() * 0.7, end = [lx + Math.cos(a) * d, 6.2 + R() * 1.0, lz + Math.sin(a) * d]; limb(k, [lx, 4.0, lz], end, 0.34, 0.14, BARK); pts.push([end, 1.7 + R() * 0.45]); }
    pts.push([[lx + (R() - 0.5), 8.4 + R() * 0.6, lz + (R() - 0.5)], 2.3]);
    pts.push([[lx - (pts[0][0][0] - lx) * 0.5, 7.2, lz - (pts[0][0][2] - lz) * 0.5], 1.9]);
    pts.forEach(([p, r], i) => blob(k, p, r, [dark, col, light][i % 3], { top: light }));
    return k.done();
  },
  fir(col, seed, snow = false) {
    const k = new Kit(), R = rnd(seed), tiers = 6, H = 13.5 + R() * 2;
    trunk(k, [[0, -0.3, 0], [0, 3.2, 0]], 0.5, 0.36, BARK2, 6);
    roots(k, 3, 0.9, 0.7, 0.26, BARK2, R);
    const dark = tone(col, -0.05), light = tone(col, 0.07, 0.02);
    for (let i = 0; i < tiers; i++) {
      const u = i / (tiers - 1), r = 3.1 * (1 - u * 0.78), h = 3.6 - u * 1.2, y = 2.6 + u * (H - 4.4) + h / 2;
      k.s(cone(r, h, 7), i % 2 ? col : dark, { p: [(R() - 0.5) * 0.2, y, (R() - 0.5) * 0.2], r: [0, R() * 3, 0], j: 0.18, gy: 0.35, top: light, tk: 0.3 });
      if (snow) k.s(cone(r * 0.74, h * 0.42, 7), '#f4f8ff', { p: [0, y + h * 0.31, 0], r: [0, R() * 3, 0], j: 0.08, v: 0.06 });
    }
    k.s(cone(0.55, 1.6, 6), snow ? '#f4f8ff' : light, { p: [0, H - 0.2, 0] });
    return k.done();
  },
  spruce(col, seed) {
    const k = new Kit(), R = rnd(seed), H = 17 + R() * 3, tiers = 8;
    trunk(k, [[0, -0.3, 0], [0, 2.4, 0]], 0.42, 0.3, BARK2, 6);
    const dark = tone(col, -0.06), light = tone(col, 0.06);
    for (let i = 0; i < tiers; i++) { const u = i / (tiers - 1), r = 2.3 * (1 - u * 0.8), h = 2.8 - u * 0.9, y = 2.0 + u * (H - 3.6) + h / 2; k.s(cone(r, h, 6), i % 2 ? col : dark, { p: [0, y, 0], r: [0, i * 0.7, 0], j: 0.12, gy: 0.3, top: light, tk: 0.25, s: [1, 1, 0.92 + R() * 0.16] }); }
    k.s(cone(0.35, 1.4, 5), light, { p: [0, H, 0] });
    return k.done();
  },
  birch(seed) {
    const k = new Kit(), R = rnd(seed), lx = (R() - 0.5) * 0.8, lz = (R() - 0.5) * 0.8, leaf = ['#c7e05a', '#a9d24e', '#dfe86a'][seed % 3];
    trunk(k, [[0, -0.3, 0], [lx * 0.4, 4, lz * 0.4], [lx, 8.4, lz]], 0.3, 0.17, '#f1efe8', 6);
    for (let i = 0; i < 7; i++) { const y = 0.7 + i * 1.1 + R() * 0.3, f = y / 8.4, rr = 0.3 - f * 0.13, a = R() * 6.283; k.s(box(0.07, 0.08, rr * 1.4), '#2b2b2b', { p: [lx * f + Math.cos(a) * rr * 0.8, y, lz * f + Math.sin(a) * rr * 0.8], r: [0, -a, 0], v: 0 }); }
    const light = tone(leaf, 0.06), dark = tone(leaf, -0.07), ps = [];
    for (let i = 0; i < 2; i++) { const a = R() * 6.28, end = [lx + Math.cos(a) * 1.6, 6.6 + i * 1.2, lz + Math.sin(a) * 1.6]; limb(k, [lx * 0.75, 5.2 + i * 0.8, lz * 0.75], end, 0.12, 0.05, '#ece8df', 4); ps.push([end, 1.2]); }
    ps.push([[lx, 9.3, lz], 1.35], [[lx + 0.9, 8.1, lz - 0.7], 1.15], [[lx - 0.8, 7.6, lz + 0.8], 1.05]);
    ps.forEach(([p, r], i) => blob(k, p, r, [leaf, dark, light][i % 3], { s: [0.85, 1.15, 0.85], top: light }));
    return k.done();
  },
  willow(col, seed) {
    const k = new Kit(), R = rnd(seed), lx = 0.6 + R() * 0.5, top = [lx, 4.2, 0.2], bark = '#6b5a44';
    trunk(k, [[0, -0.3, 0], [lx * 0.5, 2.2, 0.1], top], 0.75, 0.45, bark, 7);
    roots(k, 4, 1.2, 0.8, 0.3, bark, R);
    const dark = tone(col, -0.08), light = tone(col, 0.06, 0.03);
    limb(k, top, [lx + 1.6, 6.0, 0.8], 0.32, 0.16, bark); limb(k, top, [lx - 1.4, 6.2, -0.6], 0.3, 0.15, bark);
    blob(k, [lx, 6.6, 0.2], 3.0, col, { s: [1.25, 0.6, 1.2], top: light });
    blob(k, [lx + 1.2, 7.4, -0.6], 1.9, light, { s: [1.1, 0.7, 1.1] });
    blob(k, [lx - 1.1, 7.2, 0.9], 1.8, dark, { s: [1.1, 0.7, 1.1] });
    for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283 + R() * 0.2, rr = 3.1 + R() * 0.6, len = 3.2 + R() * 1.8; k.s(cone(0.42, len, 4), i % 3 ? col : dark, { p: [lx + Math.cos(a) * rr, 6.2 - len / 2, 0.2 + Math.sin(a) * rr * 0.95], r: [Math.PI, a, 0], s: [1, 1, 0.5], gy: -0.3 }); }
    return k.done();
  },
  redwood(seed) {
    const k = new Kit(), R = rnd(seed), bark = '#8a4b33', H = 30 + R() * 6, leaf = '#2f5f3a';
    trunk(k, [[0, -0.6, 0], [0.2, H * 0.45, 0.1], [0.1, H * 0.92, 0]], 2.4, 0.6, bark, 9);
    roots(k, 6, 3.4, 2.6, 0.9, tone(bark, -0.05), R);
    for (let i = 0; i < 5; i++) { const a = i * 1.257 + R() * 0.4; limb(k, [Math.cos(a) * 2.2, 0, Math.sin(a) * 2.2], [Math.cos(a) * 1.0, H * 0.5, Math.sin(a) * 1.0], 0.5, 0.2, tone(bark, -0.07), 4); }
    const dark = tone(leaf, -0.05), light = tone(leaf, 0.08, 0.03);
    for (let i = 0; i < 5; i++) { const a = i * 1.3 + R(), y = H * 0.42 + i * 1.7; limb(k, [0, y, 0], [Math.cos(a) * 4, y + 1.8, Math.sin(a) * 4], 0.35, 0.1, bark, 4); k.s(cone(2.0, 2.4, 6), dark, { p: [Math.cos(a) * 4.2, y + 2.4, Math.sin(a) * 4.2], j: 0.3, gy: 0.3, top: light }); }
    for (let i = 0; i < 9; i++) { const u = i / 8, y = H * 0.5 + u * H * 0.48, a = i * 2.4, rr = (1 - u) * 3.0 + 1.0; k.s(cone(rr + 1.3, 3.6 - u, 7), i % 2 ? leaf : dark, { p: [Math.cos(a) * rr * 0.4, y, Math.sin(a) * rr * 0.4], r: [0, a, 0], j: 0.3, gy: 0.35, top: light, tk: 0.3 }); }
    k.s(cone(1.1, 3.2, 6), light, { p: [0, H + 1.4, 0] });
    return k.done();
  },
  baobab(seed) {
    const k = new Kit(), R = rnd(seed), bark = '#a58a73', leaf = '#86b04a';
    k.s(cyl(1.25, 1.75, 2.6, 9), bark, { p: [0, 1.0, 0], j: 0.12, gy: 0.2 });
    k.s(cyl(0.85, 1.25, 2.4, 9), bark, { p: [0, 3.5, 0], j: 0.1, gy: 0.2 });
    k.s(cyl(0.55, 0.85, 1.4, 8), bark, { p: [0, 5.4, 0], j: 0.06 });
    const light = tone(leaf, 0.07), dark = tone(leaf, -0.06);
    for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283 + R() * 0.4, d = 2.2 + R() * 1.2, end = [Math.cos(a) * d, 6.8 + R() * 0.9, Math.sin(a) * d]; limb(k, [0, 5.8, 0], end, 0.32, 0.12, bark); blob(k, end, 0.9 + R() * 0.4, i % 2 ? leaf : dark, { s: [1.2, 0.6, 1.2], top: light }); }
    return k.done();
  },
  umbrella(col, seed) {
    const k = new Kit(), R = rnd(seed), bark = '#7a5a40', bx = 0.8 + R() * 0.6;
    trunk(k, [[0, -0.3, 0], [bx * 0.3, 2.6, 0], [bx, 4.6, 0.1]], 0.42, 0.24, bark, 6);
    for (const e of [[bx - 2.4, 6.6, 0.8], [bx + 2.2, 6.9, -0.6], [bx + 0.3, 7.1, 1.9]]) limb(k, [bx, 4.4, 0.1], e, 0.22, 0.1, bark);
    const light = tone(col, 0.07, 0.03), dark = tone(col, -0.07);
    k.s(dode(2.3), col, { p: [bx, 7.4, 0.4], s: [1.9, 0.32, 1.6], j: 0.3, gy: 0.6, top: light });
    k.s(dode(1.7), dark, { p: [bx - 1.6, 7.0, 0.7], s: [1.6, 0.34, 1.4], j: 0.2, gy: 0.5 });
    k.s(dode(1.6), light, { p: [bx + 1.7, 7.2, -0.3], s: [1.6, 0.34, 1.4], j: 0.2, gy: 0.5 });
    return k.done();
  },
  cypress(col, seed) {
    const k = new Kit(), R = rnd(seed), H = 11 + R() * 3;
    trunk(k, [[0, -0.3, 0], [0, 1.8, 0]], 0.32, 0.26, BARK2, 6);
    const light = tone(col, 0.08, 0.03), dark = tone(col, -0.05);
    k.s(ico(1.0), col, { p: [0, H * 0.36, 0], s: [1.35, H * 0.27, 1.35], j: 0.25, gy: 0.4, top: light });
    k.s(ico(1.0), dark, { p: [0.25, H * 0.56, 0.15], s: [1.1, H * 0.24, 1.1], j: 0.2, gy: 0.4, top: light });
    k.s(ico(1.0), light, { p: [-0.1, H * 0.78, 0], s: [0.75, H * 0.15, 0.75], j: 0.15 });
    return k.done();
  },
  blossom(col, seed) {
    const k = new Kit(), R = rnd(seed), bark = '#5e4034', lx = (R() - 0.5) * 0.8;
    trunk(k, [[0, -0.3, 0], [lx * 0.5, 1.8, 0], [lx, 3.0, 0.2]], 0.42, 0.26, bark, 6);
    const light = tone(col, 0.06), dark = tone(col, -0.08, 0.05), ps = [];
    for (let i = 0; i < 4; i++) { const a = i * 1.571 + R() * 0.6, end = [lx + Math.cos(a) * 1.9, 4.4 + R() * 0.8, 0.2 + Math.sin(a) * 1.9]; limb(k, [lx, 2.8, 0.2], end, 0.2, 0.08, bark, 4); ps.push(end); }
    ps.forEach((p, i) => blob(k, p, 1.3 + R() * 0.3, i % 2 ? col : light, { top: '#fff4fa', tk: 0.35 }));
    blob(k, [lx, 5.7, 0.2], 1.6, dark, { top: light });
    for (let i = 0; i < 7; i++) { const a = R() * 6.283, rr = 1 + R() * 2; k.g(oct(0.14), '#fff4fa', { p: [lx + Math.cos(a) * rr, 3.6 + R() * 2.8, Math.sin(a) * rr] }); }
    return k.done();
  },
  maple(col, seed) {
    const k = new Kit(), R = rnd(seed), bark = BARK2;
    trunk(k, [[0, -0.3, 0], [0.2, 2.5, 0], [0.1, 4.2, 0.1]], 0.6, 0.36, bark, 7);
    roots(k, 3, 1.0, 0.8, 0.26, bark, R);
    const light = tone(col, 0.08, 0.02, 0.02), dark = tone(col, -0.08, 0, -0.01);
    [[5.2, 3.4], [6.9, 2.8], [8.4, 2.0], [9.5, 1.1]].forEach(([y, r], i) => k.s(ico(r), [dark, col, light, light][i], { p: [(R() - 0.5) * 0.6, y, (R() - 0.5) * 0.6], s: [1, 0.48, 1], r: [0, R() * 3, R() * 0.2], j: r * 0.25, gy: 0.5, top: light }));
    limb(k, [0.1, 3.8, 0.1], [1.8, 5.0, 0.6], 0.24, 0.1, bark, 4); limb(k, [0.1, 4.0, 0.1], [-1.6, 5.3, -0.7], 0.22, 0.1, bark, 4);
    return k.done();
  },
  banyan(seed) {
    const k = new Kit(), R = rnd(seed), bark = '#7d6a58', leaf = '#3f8f4a';
    for (let i = 0; i < 3; i++) { const a = i * 2.094; trunk(k, [[Math.cos(a) * 0.7, -0.3, Math.sin(a) * 0.7], [Math.cos(a + 0.6) * 0.55, 3, Math.sin(a + 0.6) * 0.55], [Math.cos(a + 1.1) * 0.4, 5.6, Math.sin(a + 1.1) * 0.4]], 0.55, 0.38, bark, 6); }
    roots(k, 5, 2.0, 1.2, 0.4, bark, R);
    const light = tone(leaf, 0.08, 0.03), dark = tone(leaf, -0.06), ring = [];
    for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283 + R() * 0.3, d = 3.8 + R() * 1.4; ring.push([Math.cos(a) * d, 7.6 + R() * 1.2, Math.sin(a) * d]); limb(k, [0, 5.4, 0], ring[i], 0.36, 0.14, bark); }
    ring.forEach((p, i) => { blob(k, p, 2.1 + R() * 0.5, i % 2 ? leaf : dark, { s: [1.2, 0.65, 1.2], top: light }); if (i % 2 === 0) limb(k, [p[0] * 1.05, -0.2, p[2] * 1.05], [p[0], p[1] - 1, p[2]], 0.14, 0.1, tone(bark, 0.04), 4); });
    blob(k, [0, 9.4, 0], 2.8, light, { s: [1.3, 0.6, 1.3] });
    return k.done();
  },
  deadTree(seed, col = '#7a6a5e') {
    const k = new Kit(), R = rnd(seed), lx = (R() - 0.5) * 1.4, lz = (R() - 0.5) * 1.4;
    trunk(k, [[0, -0.3, 0], [lx * 0.4, 2.6, lz * 0.3], [lx, 5.2, lz]], 0.5, 0.22, col, 6);
    const grow = (from, dir, len, r, depth) => { const to = [from[0] + dir[0] * len, from[1] + dir[1] * len, from[2] + dir[2] * len]; limb(k, from, to, r, r * 0.55, col, 4); if (depth > 0) for (let i = 0; i < 2; i++) { const a = R() * 6.283, nd = [dir[0] * 0.6 + Math.cos(a) * 0.55, dir[1] * 0.6 + 0.35, dir[2] * 0.6 + Math.sin(a) * 0.55], l = Math.hypot(...nd); grow(to, nd.map((v) => v / l), len * 0.62, r * 0.55, depth - 1); } };
    for (let i = 0; i < 3; i++) { const a = i * 2.1 + R(); grow([lx * 0.8, 3.8 + i * 0.5, lz * 0.8], [Math.cos(a) * 0.7, 0.7, Math.sin(a) * 0.7], 2.6, 0.2, 2); }
    return k.done();
  },
  treeFern(seed) {
    const k = new Kit(), R = rnd(seed), H = 4.8 + R() * 1.4, lx = (R() - 0.5) * 0.8, fr = '#4f9a48';
    trunk(k, [[0, -0.2, 0], [lx * 0.5, H * 0.5, 0], [lx, H, 0.1]], 0.3, 0.22, '#5a4632', 6);
    for (let i = 0; i < 4; i++) k.s(tor(0.27, 0.06, 6, 3), '#4a3a2a', { p: [lx * i / 4, 0.8 + i * H / 5, 0], r: [Math.PI / 2, 0, 0] });
    const light = tone(fr, 0.08), dark = tone(fr, -0.06);
    for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283 + R() * 0.3; k.s(cone(0.6, 3.1, 3), i % 2 ? fr : dark, { p: [lx + Math.sin(a) * 1.45, H - 0.2, 0.1 + Math.cos(a) * 1.45], r: [1.8, a, 0], ro: 'YXZ', s: [1, 1, 0.2], top: light }); }
    return k.done();
  },
  lantern(col, seed) {
    const k = new Kit(), R = rnd(seed), bark = '#4a3a3a';
    trunk(k, [[0, -0.3, 0], [0.3, 2.6, 0], [0, 4.6, 0.2]], 0.5, 0.3, bark, 6);
    const light = tone(col, 0.08, 0.04), dark = tone(col, -0.06);
    [[0, 7.4, 0.2, 2.3], [1.7, 6.3, -0.5, 1.7], [-1.6, 6.1, 0.8, 1.6], [0.4, 5.6, 1.9, 1.3]].forEach(([x, y, z, r], i) => { limb(k, [0, 4.4, 0.2], [x, y, z], 0.22, 0.1, bark, 4); blob(k, [x, y, z], r, i % 2 ? col : dark, { top: light }); });
    for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283 + R() * 0.4, rr = 1.8 + R() * 1.0, y = 4.6 + R() * 1.4; k.s(cyl(0.015, 0.015, 0.9, 3), '#2a2a2a', { p: [Math.cos(a) * rr, y + 0.45, 0.2 + Math.sin(a) * rr] }).g(ico(0.2), ['#ffcf5a', '#ff8fd0', '#7dfff0'][i % 3], { p: [Math.cos(a) * rr, y - 0.05, 0.2 + Math.sin(a) * rr], s: [1, 1.3, 1] }); }
    return k.done();
  },
  cloud(seed) {
    const k = new Kit(), R = rnd(seed), cols = ['#f6f2ff', '#ffe3f1', '#e3f3ff'];
    trunk(k, [[0, -0.3, 0], [0.6, 2.5, 0.2], [-0.2, 5, 0], [0.3, 7.2, 0.3]], 0.36, 0.18, '#9a8a9e', 6);
    for (let i = 0; i < 7; i++) { const a = i * 2.4, rr = i === 0 ? 0 : 1.6 + R() * 1.2; k.s(sph(1.5 + R() * 0.9, 6, 4), cols[i % 3], { p: [0.3 + Math.cos(a) * rr, 8.4 + R() * 1.6 - (rr > 0 ? 0.6 : 0), 0.3 + Math.sin(a) * rr], v: 0.06, gy: 0.3 }); }
    return k.done();
  },
  giantMush(col, seed) {
    const k = new Kit(), R = rnd(seed), H = 6 + R() * 3, lx = (R() - 0.5) * 1.2;
    trunk(k, [[0, -0.2, 0], [lx * 0.5, H * 0.5, 0], [lx, H, 0]], 0.75, 0.5, '#f2ece2', 8);
    k.s(cyl(3.2, 3.0, 0.3, 10), '#efe3f5', { p: [lx, H - 0.2, 0] });
    k.g(cone(3.4, 1.9, 10), col, { p: [lx, H + 0.75, 0], j: 0.2 });
    k.g(cone(2.3, 1.3, 9), tone(col, 0.08), { p: [lx, H + 1.6, 0] });
    for (let i = 0; i < 6; i++) { const a = i * 1.05 + R(); k.g(sph(0.24, 5, 3), '#ffffff', { p: [lx + Math.cos(a) * 2.1, H + 1.05, Math.sin(a) * 2.1] }); }
    k.s(tor(0.72, 0.12, 10, 3), '#efe3f5', { p: [lx * 0.6, H * 0.6, 0], r: [Math.PI / 2, 0, 0] });
    return k.done();
  },
  crystalTree(col, seed) {
    const k = new Kit(), R = rnd(seed);
    trunk(k, [[0, -0.2, 0], [0.2, 2.5, 0], [0, 4.4, 0]], 0.42, 0.26, '#5b5470', 6);
    k.s(oct(2.0), col, { p: [0, 6.8, 0], s: [1, 1.6, 1], j: 0.25, v: 0.3 });
    for (let i = 0; i < 4; i++) { const a = i * 1.571 + R(), x = Math.cos(a) * 1.9, z = Math.sin(a) * 1.9, y = 5.6 + R() * 1.6; k.s(oct(0.9), tone(col, 0.06), { p: [x, y, z], s: [1, 1.8, 1], r: [Math.cos(a) * 0.4, 0, Math.sin(a) * 0.4], v: 0.3 }).g(oct(0.22), '#ffffff', { p: [x * 1.25, y + 1.5, z * 1.25], s: [1, 2, 1] }); }
    k.g(oct(0.3), '#ffffff', { p: [0, 10.2, 0], s: [1, 2.2, 1] });
    return k.done();
  },
  spiral(seed) {
    const k = new Kit(), cols = ['#ff7b9c', '#ffa62b', '#c77dff', '#7dd8ff'], pts = [];
    for (let i = 0; i <= 8; i++) pts.push([Math.sin(i * 0.8) * 0.6, -0.3 + i * 1.05, Math.cos(i * 0.8) * 0.6]);
    trunk(k, pts, 0.45, 0.16, BARK, 6);
    for (let i = 0; i < 7; i++) { const a = i * 1.3, rr = 2.6 - i * 0.3; blob(k, [Math.cos(a) * rr, 5.2 + i * 0.85, Math.sin(a) * rr], 1.3 - i * 0.09, cols[i % 4], { top: '#fff4e0', tk: 0.25 }); }
    return k.done();
  },
  palm(seed) {
    const k = new Kit(), R = rnd(seed), H = 8 + R() * 2.5, bend = 1.2 + R() * 1.2, pts = [];
    for (let i = 0; i <= 5; i++) { const u = i / 5; pts.push([bend * u * u, -0.2 + u * H, 0]); }
    trunk(k, pts, 0.4, 0.26, '#9a7a52', 6);
    for (let i = 1; i < 5; i++) k.s(tor(0.4 - i * 0.03, 0.07, 6, 3), '#7d6040', { p: pts[i], r: [Math.PI / 2, 0, 0] });
    const top = pts[5], fr = '#3aa95a', dark = tone(fr, -0.07), light = tone(fr, 0.08);
    for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283 + R() * 0.3; k.s(cone(0.8, 4.4, 3), i % 2 ? fr : dark, { p: [top[0] + Math.sin(a) * 1.95, top[1] - 0.55, Math.cos(a) * 1.95], r: [1.95, a, 0], ro: 'YXZ', s: [1, 1, 0.18], top: light }); }
    for (let i = 0; i < 3; i++) k.s(sph(0.28, 5, 4), '#6b4a2a', { p: [top[0] + Math.cos(i * 2.1) * 0.4, top[1] - 0.4, Math.sin(i * 2.1) * 0.4] });
    return k.done();
  },
  coral(seed) {
    const k = new Kit(), R = rnd(seed), c = ['#ff7f6e', '#ff9eb5', '#ffb36b'];
    const grow = (from, dir, len, r, d) => { const to = from.map((v, i) => v + dir[i] * len); limb(k, from, to, r, r * 0.7, c[d % 3], 5); if (d > 0) for (let i = 0; i < 2; i++) { const a = R() * 6.283, nd = [dir[0] * 0.5 + Math.cos(a) * 0.6, dir[1] * 0.6 + 0.4, dir[2] * 0.5 + Math.sin(a) * 0.6], l = Math.hypot(...nd); grow(to, nd.map((v) => v / l), len * 0.72, r * 0.7, d - 1); } else k.g(sph(0.18, 4, 3), '#ffe0e8', { p: to }); };
    for (let i = 0; i < 3; i++) { const a = i * 2.09 + R() * 0.5, d = [Math.cos(a) * 0.35, 1, Math.sin(a) * 0.35], l = Math.hypot(...d); grow([Math.cos(a) * 0.2, -0.2, Math.sin(a) * 0.2], d.map((v) => v / l), 2.2 - i * 0.3, 0.36, 2 + (i === 0)); }
    return k.done();
  },
  sapling(col, seed) {
    const k = new Kit(), R = rnd(seed), lx = (R() - 0.5) * 0.4;
    trunk(k, [[0, -0.2, 0], [lx, 2.2, 0]], 0.14, 0.08, BARK, 5);
    blob(k, [lx, 2.6, 0], 0.95, col, { top: tone(col, 0.08) });
    blob(k, [lx + 0.5, 2.1, 0.2], 0.6, tone(col, -0.06));
    return k.done();
  },
  saplingPine(col, seed) {
    const k = new Kit();
    k.s(cyl(0.08, 0.12, 0.8, 5), BARK2, { p: [0, 0.3, 0] });
    for (let i = 0; i < 3; i++) k.s(cone(1.0 - i * 0.28, 1.2, 6), i % 2 ? col : tone(col, -0.05), { p: [0, 1.0 + i * 0.75, 0], r: [0, i, 0], gy: 0.3, top: tone(col, 0.07) });
    return k.done();
  },
  log(seed) {
    const k = new Kit(), R = rnd(seed), len = 5 + R() * 3;
    k.s(cyl(0.45, 0.55, len, 7), BARK, { p: [0, 0.4, 0], r: [0, 0, Math.PI / 2], j: 0.06 });
    k.s(cyl(0.4, 0.4, 0.06, 7), '#c9a27a', { p: [len / 2 + 0.02, 0.4, 0], r: [0, 0, Math.PI / 2] });
    for (let i = 0; i < 3; i++) k.s(ico(0.45), '#5f9f4a', { p: [-len / 3 + i * len / 3, 0.78, 0], s: [1.4, 0.35, 0.9], j: 0.1 });
    k.s(cyl(0.06, 0.08, 0.5, 4), '#efe8dc', { p: [len * 0.2, 0.95, 0.2] }).g(cone(0.22, 0.16, 6), '#ffb347', { p: [len * 0.2, 1.23, 0.2] });
    return k.done();
  },
  stump(seed) {
    const k = new Kit(), R = rnd(seed);
    k.s(cyl(0.7, 0.85, 1.1, 8), BARK, { p: [0, 0.45, 0], j: 0.08 });
    k.s(cyl(0.62, 0.62, 0.06, 8), '#c9a27a', { p: [0, 1.01, 0] });
    roots(k, 4, 1.1, 0.6, 0.22, BARK, R);
    return k.done();
  },

  // ---------- the Fabric Realm ----------
  yarnOak(col, seed) {
    const k = new Kit(), R = rnd(seed), wrap = tone(col, 0.18, -0.1), bark = '#8a6a4a';
    trunk(k, [[0, -0.3, 0], [0.3, 2.4, 0], [0, 4.4, 0.1]], 0.55, 0.36, bark, 7);
    for (let i = 0; i < 4; i++) k.s(tor(0.5 - i * 0.04, 0.09, 8, 3), i % 2 ? col : wrap, { p: [0.12 * Math.sin(i), 0.6 + i * 0.9, 0], r: [Math.PI / 2 + (R() - 0.5) * 0.3, 0, (R() - 0.5) * 0.3] });
    [[0, 7.6, 0, 2.3], [2.0, 6.4, 0.4, 1.8], [-1.8, 6.6, -0.7, 1.7]].forEach(([x, y, z, r], i) => { limb(k, [0, 4.2, 0.1], [x, y, z], 0.22, 0.1, bark, 4); k.s(sph(r, 7, 5), i % 2 ? col : tone(col, -0.05), { p: [x, y, z], gy: 0.35, v: 0.06 }); k.s(tor(r * 1.0, 0.08, 10, 3), wrap, { p: [x, y, z], r: [R() * 3, R() * 3, R() * 3] }); });
    return k.done();
  },
  knitPine(col, seed) {
    const k = new Kit(), R = rnd(seed), H = 12 + R() * 2;
    trunk(k, [[0, -0.3, 0], [0, 2.6, 0]], 0.42, 0.32, '#8a6a4a', 6);
    for (let i = 0; i < 5; i++) { const u = i / 4, r = 2.8 * (1 - u * 0.75), h = 3.2 - u * 0.9, y = 2.4 + u * (H - 4) + h / 2; k.s(cone(r, h, 8), i % 2 ? col : tone(col, -0.06), { p: [0, y, 0], r: [0, i * 0.4, 0], gy: 0.3, v: 0.06 }); k.s(tor(r * 0.93, 0.08, 8, 3), '#fff4e0', { p: [0, y - h / 2 + 0.12, 0], r: [Math.PI / 2, 0, 0] }); }
    k.g(oct(0.5), '#ffd23f', { p: [0, H + 0.3, 0], s: [1, 1.2, 0.4] });
    return k.done();
  },
  tasselWillow(seed) {
    const k = new Kit(), R = rnd(seed), cols = ['#f0446f', '#3fb8af', '#f5c65a', '#b79ced', '#ff8fa0'];
    trunk(k, [[0, -0.3, 0], [0.5, 2.4, 0], [0.8, 4.2, 0.2]], 0.55, 0.36, '#8a6a4a', 7);
    k.s(ico(2.9), '#a8e6cf', { p: [0.8, 6.4, 0.2], s: [1.25, 0.62, 1.2], gy: 0.4, j: 0.3, top: '#e2fff2' });
    for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283, rr = 3.0 + R() * 0.4, len = 2.6 + R() * 2.2, x = 0.8 + Math.cos(a) * rr, z = 0.2 + Math.sin(a) * rr * 0.95; k.s(box(0.16, len, 0.05), cols[i % 5], { p: [x, 5.9 - len / 2, z], r: [0, -a, 0], v: 0.05 }).s(oct(0.17), cols[(i + 2) % 5], { p: [x, 5.9 - len - 0.12, z] }); }
    return k.done();
  },
  patchTree(seed) {
    const k = new Kit(), R = rnd(seed), cols = ['#ff8fa0', '#f5c65a', '#4fc1b5', '#c2a8f0', '#a8e6cf', '#ffd1d8'];
    trunk(k, [[0, -0.3, 0], [0.2, 2.6, 0], [0, 4.6, 0]], 0.5, 0.32, '#6e5a8a', 6);
    for (let i = 0; i < 11; i++) { const a = i * 2.4, el = (i / 11 - 0.4) * 2.2, rr = 1.9; k.s(box(2.0, 1.6, 1.9), cols[i % 6], { p: [Math.cos(a) * Math.cos(el) * rr, 7 + Math.sin(el) * rr * 0.9, Math.sin(a) * Math.cos(el) * rr], r: [R() * 0.6, a, R() * 0.6], v: 0.05 }); }
    return k.done();
  },
  pompomPalm(seed) {
    const k = new Kit(), R = rnd(seed), H = 7.5 + R() * 2, n = 9;
    for (let i = 0; i < n; i++) { const u = i / n; k.s(cyl(0.42, 0.42, H / n * 0.9, 8), i % 2 ? '#fff4e0' : '#e8dccc', { p: [u * u * 1.2, H / n * (i + 0.5), 0], v: 0.05 }); }
    const top = [1.0, H, 0];
    for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283; k.s(box(0.55, 0.05, 3.6), ['#3fb8af', '#f0446f', '#f5c65a', '#b79ced'][i % 4], { p: [top[0] + Math.sin(a) * 1.65, top[1] - 0.5, Math.cos(a) * 1.65], r: [0.45, a, 0], ro: 'YXZ', v: 0.05 }); }
    for (let i = 0; i < 3; i++) k.s(ico(0.45), ['#f5c65a', '#ff8fa0', '#4fc1b5'][i], { p: [top[0] + Math.cos(i * 2.1) * 0.5, top[1] - 0.5, Math.sin(i * 2.1) * 0.5], j: 0.2 });
    return k.done();
  },

  // ---------- the Clay Realm ----------
  coilTree(seed) {
    const k = new Kit(), R = rnd(seed), gl = ['#26c2b0', '#3fa6d8', '#7bd389'][seed % 3];
    for (let i = 0; i < 7; i++) k.s(tor(0.6 - i * 0.03, 0.17, 7, 3), i % 2 ? '#d9734e' : '#e0a458', { p: [Math.sin(i * 0.5) * 0.1, 0.1 + i * 0.62, 0], r: [Math.PI / 2, 0, 0], v: 0.08 });
    k.s(cyl(0.3, 0.42, 2.6, 7), '#c86440', { p: [0, 5.3, 0] });
    [[0, 7.2, 0, 2.2], [1.8, 6.2, 0.3, 1.6], [-1.6, 6.3, -0.4, 1.5], [0.2, 5.9, 1.7, 1.3]].forEach(([x, y, z, r], i) => { limb(k, [0, 4.4, 0], [x, y, z], 0.22, 0.14, '#c86440'); blob(k, [x, y, z], r, i % 2 ? gl : tone(gl, 0.06), { j: r * 0.12, top: '#e8fffa', tk: 0.35 }); });
    return k.done();
  },
  vaseTree(seed) {
    const k = new Kit(), R = rnd(seed), c = ['#c8673e', '#b55a35', '#e0a458'][seed % 3];
    k.s(sph(1.6, 9, 6), c, { p: [0, 1.5, 0], s: [1, 0.95, 1], gy: 0.25 });
    k.s(cyl(0.7, 1.2, 2.2, 9), c, { p: [0, 3.6, 0], gy: 0.2 });
    k.s(cyl(0.95, 0.7, 0.8, 9), tone(c, 0.05), { p: [0, 5.0, 0] });
    k.s(tor(0.92, 0.12, 10, 3), '#26c2b0', { p: [0, 5.4, 0], r: [Math.PI / 2, 0, 0] });
    for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283 + R() * 0.3, len = 3 + R() * 1.6, d = [Math.sin(a) * 0.55, 1, Math.cos(a) * 0.55]; frond(k, [0, 5.2, 0], d, len, 0.45, i % 2 ? '#5aa83c' : '#7bc96a', { s: [1, 1, 0.3], sides: 4 }); }
    k.g(sph(0.25, 5, 3), '#ffd23f', { p: [0, 7.8, 0] });
    return k.done();
  },
  terraCypress(seed) { // a glazed, sculpted cypress: a flame of celadon on a terracotta coil trunk
    const k = new Kit(), R = rnd(seed), H = 11 + R() * 2.5, gl = ['#7bb89a', '#5fa88a', '#9fd6c0'];
    for (let i = 0; i < 3; i++) k.s(tor(0.4 - i * 0.04, 0.13, 7, 3), i % 2 ? '#d9734e' : '#c86440', { p: [0, 0.1 + i * 0.4, 0], r: [Math.PI / 2, 0, 0] });
    k.s(cyl(0.28, 0.34, 1.4, 6), '#b55a35', { p: [0, 1.7, 0] });
    k.s(ico(1.0), gl[0], { p: [0, H * 0.38, 0], s: [1.45, H * 0.26, 1.45], j: 0.12, gy: 0.4, top: '#e8fff4', tk: 0.3, v: 0.08 });
    k.s(ico(1.0), gl[1], { p: [0.15, H * 0.6, 0.1], s: [1.1, H * 0.22, 1.1], j: 0.1, gy: 0.4, top: '#e8fff4', tk: 0.3, v: 0.08 });
    k.s(ico(1.0), gl[2], { p: [0, H * 0.8, 0], s: [0.7, H * 0.13, 0.7], j: 0.08, v: 0.08 });
    k.s(tor(1.3, 0.09, 10, 3), '#3a6fd8', { p: [0, H * 0.3, 0], r: [Math.PI / 2, 0, 0] });
    for (let i = 0; i < 5; i++) { const a = i * 1.26 + R(); k.s(sph(0.16, 5, 3), '#3a6fd8', { p: [Math.cos(a) * 1.35, H * 0.3 - 0.35 - R() * 0.5, Math.sin(a) * 1.35], s: [1, 1.6, 1] }); }
    return k.done();
  },
  saguaro(seed) {
    const k = new Kit(), R = rnd(seed), c = ['#d98b5f', '#c97a4f', '#7aa86a'][seed % 3], H = 7 + R() * 3;
    k.s(cyl(0.7, 0.8, H, 8), c, { p: [0, H / 2 - 0.2, 0], gy: 0.2, j: 0.05 });
    k.s(sph(0.7, 8, 4), c, { p: [0, H - 0.2, 0], s: [1, 0.7, 1] });
    for (const [sd, y, l] of [[1, H * 0.45, 2.4], [-1, H * 0.6, 2.0]]) { k.s(cyl(0.42, 0.45, 1.6, 7), c, { p: [sd * 1.1, y, 0], r: [0, 0, sd * Math.PI / 2] }); k.s(cyl(0.42, 0.42, l, 7), c, { p: [sd * 1.8, y + l / 2, 0] }); k.s(sph(0.42, 7, 4), c, { p: [sd * 1.8, y + l, 0] }); }
    for (let i = 0; i < 4; i++) k.g(sph(0.16, 5, 3), '#ff8fd0', { p: [Math.cos(i * 1.6) * 0.45, H + 0.1, Math.sin(i * 1.6) * 0.45] });
    return k.done();
  },
  pinchTree(col, seed) { // leaves pinched flat from clay, in clusters at the ends of the branches
    const k = new Kit(), R = rnd(seed), top = [0, 4.6, 0.2];
    trunk(k, [[0, -0.3, 0], [0.3, 2.6, 0], top], 0.5, 0.3, '#a0522d', 6);
    const ends = [[0, 7.4, 0.2], [1.9, 6.2, 0.5], [-1.7, 6.4, -0.5], [0.3, 6.0, 2.0]];
    ends.forEach((e, j) => {
      if (j) limb(k, [0, 4.4, 0.2], e, 0.2, 0.1, '#a0522d', 4); else limb(k, top, e, 0.3, 0.14, '#a0522d', 5);
      for (let i = 0; i < 5; i++) { const a = i * 1.26 + R(), el = R() * 1.2 - 0.3, rr = 0.6 + R() * 0.6; k.s(cyl(0.72, 0.72, 0.13, 6), [col, tone(col, 0.07), tone(col, -0.06)][(i + j) % 3], { p: [e[0] + Math.cos(a) * Math.cos(el) * rr, e[1] + Math.sin(el) * rr, e[2] + Math.sin(a) * Math.cos(el) * rr], r: [R() * 1.2 - 0.6, R() * 3, R() * 1.2 - 0.6], v: 0.06 }); }
    });
    return k.done();
  },

  // ---------- the Realm of Artists and Writers ----------
  paperTree(seed) {
    const k = new Kit(), R = rnd(seed);
    trunk(k, [[0, -0.3, 0], [0.2, 3, 0], [0, 5, 0.1]], 0.45, 0.3, '#f4efe4', 7);
    for (let i = 0; i < 4; i++) k.s(box(0.92 - i * 0.08, 0.05, 0.92 - i * 0.08), '#2a2440', { p: [0.05 * i, 0.8 + i * 1.1, 0], r: [0, i, 0], v: 0 });
    [[0, 8, 0, 2.2], [1.9, 6.8, 0.4, 1.7], [-1.8, 7, -0.5, 1.6], [0.4, 6.4, 1.9, 1.4], [-0.5, 6.5, -1.8, 1.3]].forEach(([x, y, z, r], i) => { limb(k, [0, 4.8, 0.1], [x, y, z], 0.18, 0.1, '#e8e2d4', 4); k.s(ico(r), i % 2 ? '#fbfaf5' : '#f1eee6', { p: [x, y, z], j: r * 0.45, v: 0.22, gy: 0.2 }); });
    return k.done();
  },
  brushTree(col, seed) {
    const k = new Kit(), R = rnd(seed), H = 9 + R() * 2.5, hh = H * 0.6, bl = H - hh - 0.9;
    k.s(cyl(0.34, 0.52, hh, 7), ['#c98c4a', '#2a2440', '#d8402f'][seed % 3], { p: [0, hh / 2 - 0.3, 0], gy: 0.2 });
    k.s(cyl(0.66, 0.44, 1.3, 8), '#c9ccd2', { p: [0, hh + 0.3, 0], v: 0.05 });
    k.s(cone(0.9, bl, 9), '#efe2c6', { p: [0, hh + 0.9 + bl / 2, 0], j: 0.05 });
    k.s(cone(0.55, bl * 0.42, 9), col, { p: [0, H - bl * 0.21, 0] });
    for (let i = 0; i < 3; i++) k.s(sph(0.2, 5, 3), col, { p: [Math.cos(i * 2.1) * 0.6, hh + 0.9 + bl * 0.35, Math.sin(i * 2.1) * 0.6], s: [1, 1.8, 1] });
    return k.done();
  },
  origamiPine(col, seed) {
    const k = new Kit(), R = rnd(seed), H = 11 + R() * 3, cs = [col, tone(col, 0.08), tone(col, -0.06)];
    k.s(box(0.5, 2.6, 0.5), '#e8e2d4', { p: [0, 1.1, 0], r: [0, 0.78, 0] });
    for (let i = 0; i < 5; i++) { const u = i / 4, r = 3 * (1 - u * 0.75), h = 3.2 - u * 0.9, y = 2.3 + u * (H - 3.8) + h / 2; k.s(cone(r, h, 4), cs[i % 3], { p: [0, y, 0], r: [0, i * 0.39, 0], v: 0.25 }); }
    k.s(cone(0.4, 1.4, 4), cs[1], { p: [0, H + 0.2, 0] });
    return k.done();
  },
  inkWillow(seed) {
    const k = new Kit(), R = rnd(seed);
    trunk(k, [[0, -0.3, 0], [0.5, 2.3, 0], [0.7, 4.2, 0.2]], 0.6, 0.38, '#1d1636', 7);
    k.s(ico(2.8), '#2a2050', { p: [0.7, 6.4, 0.2], s: [1.25, 0.62, 1.2], gy: 0.5, j: 0.35, top: '#5a4c9a', tk: 0.5 });
    for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283 + R() * 0.2, rr = 2.9 + R() * 0.5, len = 2.6 + R() * 2.4, x = 0.7 + Math.cos(a) * rr, z = 0.2 + Math.sin(a) * rr; k.s(cyl(0.05, 0.13, len, 4), '#1d1636', { p: [x, 5.9 - len / 2, z] }); if (i % 3 === 0) k.g(sph(0.2, 5, 4), '#7b5cff', { p: [x, 5.9 - len - 0.12, z], s: [1, 1.35, 1] }); else k.s(sph(0.2, 5, 4), '#1d1636', { p: [x, 5.9 - len - 0.12, z], s: [1, 1.35, 1] }); }
    return k.done();
  },
  bookTree(seed) {
    const k = new Kit(), R = rnd(seed), BK = ['#7a1f2b', '#1f3a7a', '#2f6b45', '#c8a24a', '#5a2f6b']; let y = 0;
    for (let i = 0; i < 8; i++) { const h = 0.55 + R() * 0.3, w = 1.7 - i * 0.08, yaw = (R() - 0.5) * 0.5; k.s(box(w, h, w * 0.72), BK[i % 5], { p: [0, y + h / 2, 0], r: [0, yaw, 0], v: 0.05 }).s(box(w * 0.94, h * 0.78, 0.04), '#f2e8d0', { p: [Math.sin(yaw) * w * 0.37, y + h / 2, Math.cos(yaw) * w * 0.37], r: [0, yaw, 0], v: 0.04 }); y += h; }
    for (let i = 0; i < 4; i++) { const a = i * 1.571 + R() * 0.5, end = [Math.cos(a) * 1.8, y + 1.6 + R(), Math.sin(a) * 1.8]; limb(k, [0, y - 0.2, 0], end, 0.16, 0.08, '#3a2a20', 4); for (let j = 0; j < 4; j++) { const b = R() * 6.283; k.s(box(1.0, 0.03, 1.3), j % 2 ? '#fbfaf5' : '#f2e8d0', { p: [end[0] + Math.cos(b) * 0.6, end[1] + (R() - 0.3) * 0.9, end[2] + Math.sin(b) * 0.6], r: [R() - 0.5, b, R() - 0.5], v: 0.12 }); } }
    return k.done();
  },
  pencilGiant(seed) {
    const c = ['#ffd23f', '#ff3d7f', '#00c2a8', '#7b5cff'][seed % 4];
    return new Kit().s(cyl(0.55, 0.55, 9, 6), c, { p: [0, 4.3, 0], gy: 0.15 }).s(cyl(0.56, 0.56, 0.7, 6), '#c9ccd2', { p: [0, 0.2, 0] }).s(cyl(0.57, 0.57, 0.5, 6), '#ff9fb2', { p: [0, -0.1, 0] }).s(cone(0.55, 1.6, 6), '#e8c79a', { p: [0, 9.6, 0] }).s(cone(0.17, 0.5, 6), '#2a2a2a', { p: [0, 10.45, 0] }).done();
  },
};

// The ones scattered in the worlds. Separate seeds and colours give each type its own look.
export const TREE_TYPES = {
  oakGreen: () => T.oak('#4f9d3a', 1), oakGreen2: () => T.oak('#5aa83c', 7), oakDeep: () => T.oak('#2f7a3e', 3), oakTeal: () => T.oak('#22a596', 5), oakBlue: () => T.oak('#3a8fd0', 9), oakLime: () => T.oak('#8ccf4a', 11),
  firDark: () => T.fir('#2f6b45', 2), firBlue: () => T.fir('#3c7f73', 4), frostPine: () => T.fir('#6f9fb0', 6, true),
  spruce: () => T.spruce('#2e6a52', 3), spruceBlue: () => T.spruce('#3f7f8a', 5),
  birch: () => T.birch(4), birch2: () => T.birch(5),
  willow: () => T.willow('#8fc45a', 5), redwood: () => T.redwood(6), baobab: () => T.baobab(7),
  umbrella: () => T.umbrella('#9cb84a', 8), umbrellaTeal: () => T.umbrella('#4fb08a', 12), cypress: () => T.cypress('#2f5f45', 9),
  blossomPink: () => T.blossom('#ffb3cf', 10), blossomWhite: () => T.blossom('#ffe0ec', 13), blossomLilac: () => T.blossom('#d9b8ff', 16),
  mapleRed: () => T.maple('#e8572e', 11), mapleGold: () => T.maple('#f2a531', 14), mapleRose: () => T.maple('#d43f5e', 17),
  banyan: () => T.banyan(12), deadTree: () => T.deadTree(13), deadPale: () => T.deadTree(19, '#cfc6bc'),
  treeFern: () => T.treeFern(14), lanternTree: () => T.lantern('#2f9a8c', 15), cloudTree: () => T.cloud(16),
  giantMushViolet: () => T.giantMush('#c77dff', 17), giantMushTeal: () => T.giantMush('#4fd8e8', 18),
  crysTreeBlue: () => T.crystalTree('#4cc9f0', 18), crysTreePink: () => T.crystalTree('#ff7b9c', 19), crysTreeGold: () => T.crystalTree('#ffc94a', 20),
  spiralTree: () => T.spiral(19), palm: () => T.palm(20), coralTree: () => T.coral(21),
  sapling: () => T.sapling('#5aa83c', 22), saplingPine: () => T.saplingPine('#2f6b45', 23), log: () => T.log(23), stump: () => T.stump(24),
  yarnOakPink: () => T.yarnOak('#ff7b8a', 1), yarnOakTeal: () => T.yarnOak('#3fb8af', 2), yarnOakGold: () => T.yarnOak('#f5c65a', 3),
  knitPine: () => T.knitPine('#3fb8af', 4), knitPineRose: () => T.knitPine('#ff8fa0', 5), tasselWillow: () => T.tasselWillow(6), patchTree: () => T.patchTree(7), pompomPalm: () => T.pompomPalm(8),
  coilTree: () => T.coilTree(0), vaseTree: () => T.vaseTree(1), terraCypress: () => T.terraCypress(2), saguaro: () => T.saguaro(3), pinchTree: () => T.pinchTree('#9fd6c0', 4), pinchTreeBlue: () => T.pinchTree('#3a6fd8', 5),
  paperTree: () => T.paperTree(1), brushRed: () => T.brushTree('#ff3d7f', 0), brushTeal: () => T.brushTree('#00c2a8', 1), brushGold: () => T.brushTree('#ffd23f', 2),
  origamiPine: () => T.origamiPine('#8fd0ff', 3), origamiPink: () => T.origamiPine('#ffb3cf', 4), inkWillow: () => T.inkWillow(5), bookTree: () => T.bookTree(6), pencilGiant: () => T.pencilGiant(7),
};

// col: trunk radius you bump into. space: rough canopy radius, used to keep trees apart and off paths.
// rigid: no wind sway (clay, crystal, paper and wood things).
const M = (col, space, extra = {}) => ({ col, space, tree: true, big: true, ...extra });
const RIG = { rigid: true };
export const TREE_META = {
  oakGreen: M(0.75, 5), oakGreen2: M(0.75, 5), oakDeep: M(0.75, 5), oakTeal: M(0.75, 5), oakBlue: M(0.75, 5), oakLime: M(0.75, 5),
  firDark: M(0.5, 3), firBlue: M(0.5, 3), frostPine: M(0.5, 3), spruce: M(0.42, 2.4), spruceBlue: M(0.42, 2.4),
  birch: M(0.3, 2.4), birch2: M(0.3, 2.4), willow: M(0.75, 4.5), redwood: M(2.6, 5, { smin: 0.85, smax: 1.15 }), baobab: M(1.7, 4),
  umbrella: M(0.4, 4.5), umbrellaTeal: M(0.4, 4.5), cypress: M(0.4, 1.8),
  blossomPink: M(0.42, 3), blossomWhite: M(0.42, 3), blossomLilac: M(0.42, 3), mapleRed: M(0.6, 4), mapleGold: M(0.6, 4), mapleRose: M(0.6, 4),
  banyan: M(1.4, 7), deadTree: M(0.5, 2.5), deadPale: M(0.5, 2.5), treeFern: M(0.3, 2.2), lanternTree: M(0.5, 3.5), cloudTree: M(0.36, 4),
  giantMushViolet: M(0.75, 3.5), giantMushTeal: M(0.75, 3.5),
  crysTreeBlue: M(0.42, 2.8, RIG), crysTreePink: M(0.42, 2.8, RIG), crysTreeGold: M(0.42, 2.8, RIG),
  spiralTree: M(0.45, 3), palm: M(0.4, 2.5), coralTree: M(0.42, 2.5, RIG),
  sapling: M(0, 1.2), saplingPine: M(0, 1.2), log: M(0, 3, RIG), stump: M(0.8, 1.5, RIG),
  yarnOakPink: M(0.55, 4), yarnOakTeal: M(0.55, 4), yarnOakGold: M(0.55, 4), knitPine: M(0.42, 3), knitPineRose: M(0.42, 3), tasselWillow: M(0.55, 4), patchTree: M(0.5, 3.5), pompomPalm: M(0.42, 2.5),
  coilTree: M(0.62, 3.5, RIG), vaseTree: M(1.6, 3, RIG), terraCypress: M(0.5, 2, RIG), saguaro: M(0.75, 2.5, RIG), pinchTree: M(0.5, 3.5), pinchTreeBlue: M(0.5, 3.5),
  paperTree: M(0.45, 4), brushRed: M(0.5, 2, RIG), brushTeal: M(0.5, 2, RIG), brushGold: M(0.5, 2, RIG), origamiPine: M(0.4, 3, RIG), origamiPink: M(0.4, 3, RIG), inkWillow: M(0.6, 4), bookTree: M(0.9, 3, RIG), pencilGiant: M(0.55, 1.5, RIG),
};

// The oldest tree: one of a kind, in the scribbled forests. A game proposal.
export function oldTree() {
  const k = new Kit(), R = rnd(77), bark = '#5f4a3e', leaf = '#3c8a4a', light = tone(leaf, 0.09, 0.03), dark = tone(leaf, -0.07);
  trunk(k, [[0, -1.5, 0], [1.4, 8, 0.6], [0.6, 16, -0.3], [1.2, 22, 0.2]], 5.2, 2.4, bark, 10);
  roots(k, 9, 8.5, 5.5, 1.9, tone(bark, -0.05), R);
  k.s(sph(1.7, 8, 5), '#1a1210', { p: [0.4, 1.7, 4.35], s: [0.9, 1.5, 0.45], v: 0 });
  const ends = [];
  for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283 + R() * 0.4, d = 9 + R() * 4, y = 24 + R() * 6, from = [1.2, 17 + i * 0.9, 0.2], mid = [Math.cos(a) * d * 0.5, y - 3, Math.sin(a) * d * 0.5], end = [Math.cos(a) * d, y, Math.sin(a) * d]; limb(k, from, mid, 1.3, 0.8, bark, 7); limb(k, mid, end, 0.8, 0.4, bark, 6); ends.push(end); }
  ends.forEach((p, i) => { blob(k, p, 5 + R() * 1.6, [leaf, dark, light][i % 3], { s: [1.15, 0.75, 1.15], top: light }); blob(k, [p[0] * 0.7, p[1] + 3, p[2] * 0.7], 3.8, [light, leaf][i % 2], { s: [1.1, 0.8, 1.1] }); });
  blob(k, [1, 33, 0], 6.5, light, { s: [1.2, 0.7, 1.2] });
  for (let i = 0; i < 14; i++) { const a = R() * 6.283, rr = 6 + R() * 8, y = 18 + R() * 6; k.s(cyl(0.03, 0.03, 2.2, 3), '#2a2a2a', { p: [Math.cos(a) * rr, y + 1.1, Math.sin(a) * rr] }).g(ico(0.42), ['#ffcf5a', '#7dfff0', '#ff8fd0'][i % 3], { p: [Math.cos(a) * rr, y - 0.1, Math.sin(a) * rr], s: [1, 1.3, 1] }); }
  return k.done();
}
