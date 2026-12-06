// Tunnels straight through the hills. The height grid is carved along each tunnel, the hill's own surface is
// laid back over the top as a roof, and an arch lines the inside. Who dug them is left open.
// All tunnels, their looks and their placements are game proposals.
import * as THREE from 'three';
import { rng, smooth, lerp, clamp } from './engine.js';
import { Kit, ico, dode, oct, cyl, cone, box, tor, sph, tone } from './models.js';

// A height lookup over any height array, with the same triangle split as the grid's own.
export function heightFn(g, H) {
  const { CELL, GW, GH, ROW } = g;
  return (x, z) => {
    const gx = clamp(x / CELL + GW / 2, 0, GW - 1e-4), gy = clamp(z / CELL + GH / 2, 0, GH - 1e-4), ix = gx | 0, iy = gy | 0, fx = gx - ix, fy = gy - iy, i = iy * ROW + ix;
    const a = H[i], b = H[i + 1], c = H[i + ROW], d = H[i + ROW + 1];
    return fx + fy < 1 ? a + (b - a) * fx + (c - a) * fy : d + (c - d) * (1 - fx) + (b - d) * (1 - fy);
  };
}
const segDist = (T, x, z) => { const s = clamp((x - T.a[0]) * T.ux + (z - T.a[1]) * T.uz, 0, T.L); return Math.hypot(x - T.a[0] - T.ux * s, z - T.a[1] - T.uz * s); };

// ---------- choosing where tunnels go ----------
export function planTunnels(g, o) {
  const { seed = 7, count = 3, keep = [], spacing = 110, clear = 5.6, styleAt = () => 'stone', minCover = 14, maxCover = 64, maxLen = 112, bad = null, tries = 3200, perStyle = 9 } = o;
  const r = rng(seed), w0 = g.CELL * 1.55, w1 = g.CELL * 3.0, half = w0 - 0.45, need = clear + 1.1;
  const far = (x, z, pad) => { for (const k of keep) if (Math.hypot(x - k[0], z - k[1]) < k[2] + pad) return false; return true; };
  const cands = [];
  for (let t = 0; t < tries; t++) {
    const ax = (r() - 0.5) * g.WW * 0.9, az = (r() - 0.5) * g.WH * 0.9, ha = g.heightAt(ax, az);
    if (ha < 0.9 || !far(ax, az, 14) || (bad && bad(ax, az))) continue;
    const ang = r() * Math.PI * 2, ux = Math.cos(ang), uz = Math.sin(ang), nx = -uz, nz = ux;
    for (let L = 34; L <= maxLen; L += 4) {
      const bx = ax + ux * L, bz = az + uz * L, hb = g.heightAt(bx, bz);
      if (hb < 0.9 || Math.abs(hb - ha) > L * 0.075 || !far(bx, bz, 14) || (bad && bad(bx, bz))) continue;
      let ok = true, sIn = -1, sOut = -1, ended = false;
      for (let s = 1.5; s < L - 1; s += 1.5) {
        const x = ax + ux * s, z = az + uz * s, f = ha + (hb - ha) * s / L, h = g.heightAt(x, z), cv = h - f;
        if (cv < -0.3 || (bad && bad(x, z)) || !far(x, z, 7)) { ok = false; break; }
        if (cv >= need) {
          if (ended) { ok = false; break; }
          const sl = g.heightAt(x + nx * w0, z + nz * w0) - f, sr = g.heightAt(x - nx * w0, z - nz * w0) - f;
          if (Math.min(sl, sr) < clear * 0.8) { ok = false; break; }
          if (sIn < 0) sIn = s; sOut = s;
        } else if (sIn >= 0) ended = true;
      }
      if (!ok || sIn < 0) continue;
      const cov = sOut - sIn;
      if (cov < minCover || cov > maxCover || sIn < 5 || L - sOut < 5 || sIn > 28 || L - sOut > 28) continue;
      cands.push({ a: [ax, az], b: [bx, bz], ha, hb, L, ux, uz, nx, nz, sIn, sOut, cov, sty: styleAt((ax + bx) / 2, (az + bz) / 2), score: Math.min(cov, 44) - Math.abs(hb - ha) * 0.6 - (sIn + L - sOut) * 0.12 + r() * 6 });
      break;
    }
  }
  cands.sort((p, q) => q.score - p.score);
  const out = [], per = {};
  if (o.debug) o.debug.cands = cands;
  // the best of each kind first, so the tunnels differ; then the rest by score
  const order = [...new Map(cands.map((c) => [c.sty, c])).values(), ...cands];
  for (const c of order) {
    if (out.length >= count) break;
    if (out.includes(c) || (per[c.sty] || 0) >= perStyle) continue;
    const mx = (c.a[0] + c.b[0]) / 2, mz = (c.a[1] + c.b[1]) / 2;
    let clash = false;
    for (const q of out) {
      if (Math.hypot((q.a[0] + q.b[0]) / 2 - mx, (q.a[1] + q.b[1]) / 2 - mz) < spacing) { clash = true; break; }
      for (let s = 0; s <= c.L && !clash; s += 4) if (segDist(q, c.a[0] + c.ux * s, c.a[1] + c.uz * s) < w1 * 2 + 10) clash = true;
    }
    if (!clash) { out.push(c); per[c.sty] = (per[c.sty] || 0) + 1; }
  }
  return out.map((c, i) => {
    const T = { ...c, id: i, w0, w1, half, clear, yaw: Math.atan2(c.ux, c.uz) };
    T.floor = (s) => T.ha + (T.hb - T.ha) * clamp(s, 0, T.L) / T.L - 0.05;
    T.style = c.sty;
    return T;
  });
}

// ---------- carving the grid, and the rules for walking in and over a tunnel ----------
export function carveTunnels(g, tunnels) {
  const H = g.H, H0 = (g.H0 = Float32Array.from(H)), cut = (g.cut = new Uint8Array(H.length)), ROW = g.ROW;
  for (const T of tunnels) {
    const xs = [T.a[0], T.b[0]], zs = [T.a[1], T.b[1]], pad = T.w1 + g.CELL;
    const gx0 = Math.max(0, Math.floor((Math.min(...xs) - pad) / g.CELL + g.GW / 2)), gx1 = Math.min(g.GW, Math.ceil((Math.max(...xs) + pad) / g.CELL + g.GW / 2));
    const gy0 = Math.max(0, Math.floor((Math.min(...zs) - pad) / g.CELL + g.GH / 2)), gy1 = Math.min(g.GH, Math.ceil((Math.max(...zs) + pad) / g.CELL + g.GH / 2));
    for (let gy = gy0; gy <= gy1; gy++) for (let gx = gx0; gx <= gx1; gx++) {
      const i = gy * ROW + gx, x = g.vx(gx), z = g.vz(gy), s = (x - T.a[0]) * T.ux + (z - T.a[1]) * T.uz, dl = (x - T.a[0]) * T.nx + (z - T.a[1]) * T.nz;
      const sc = clamp(s, 0, T.L), d = Math.hypot(dl, s - sc);
      if (d >= T.w1) continue;
      const f = T.floor(sc), want = d <= T.w0 ? f : lerp(f, H0[i], smooth(T.w0, T.w1, d));
      if (want < H[i] - 0.01) { H[i] = want; cut[i] = 1; }
    }
  }
  g.heightAt0 = heightFn(g, H0);
  const locate = (x, z) => {
    for (const T of tunnels) {
      const s = (x - T.a[0]) * T.ux + (z - T.a[1]) * T.uz, d = (x - T.a[0]) * T.nx + (z - T.a[1]) * T.nz;
      if (s > -T.w1 && s < T.L + T.w1 && Math.abs(d) < T.w1 + 1) return { T, s, d };
    }
    return null;
  };
  const covered = (T, s) => s > T.sIn - 1.2 && s < T.sOut + 1.2;
  const api = {
    tunnels, locate,
    dist: (x, z) => { let m = 1e9; for (const T of tunnels) m = Math.min(m, segDist(T, x, z)); return m; },
    cutAt: (x, z) => { for (const T of tunnels) if (segDist(T, x, z) < T.w1 + 1.5) return true; return false; },
    // on the roof you walk the hill; down at the floor you walk the tunnel
    groundAt: (x, z, y) => { const q = locate(x, z); if (q && covered(q.T, q.s) && y > q.T.floor(q.s) + q.T.clear * 0.8) return g.heightAt0(x, z); return g.heightAt(x, z); },
    coveredAt: (x, z) => { const q = locate(x, z); return !!(q && covered(q.T, q.s)); },
    surfAt: (x, z) => { const q = locate(x, z); return q && covered(q.T, q.s) ? g.heightAt0(x, z) : g.heightAt(x, z); },
    inside: (x, z, y) => { const q = locate(x, z); return !!(q && q.s > q.T.sIn - 0.5 && q.s < q.T.sOut + 0.5 && Math.abs(q.d) < q.T.half + 0.6 && y < q.T.floor(q.s) + q.T.clear * 0.8); },
    // how far the camera should come down into the tunnel (1 inside, fading out along the cuttings)
    cam: (x, z, y) => {
      const q = locate(x, z); if (!q) return null; const T = q.T;
      if (Math.abs(q.d) > T.w0 + 1.2 || y > T.floor(q.s) + T.clear * 0.8) return null;
      const f = Math.min(smooth(T.sIn - 13, T.sIn - 4, q.s), 1 - smooth(T.sOut + 4, T.sOut + 13, q.s));
      return f > 0 ? { f, T, s: q.s, d: q.d } : null;
    },
    // keep you inside the arch once you are under it
    clamp: (x, z, y) => {
      const q = locate(x, z); if (!q) return [x, z]; const T = q.T;
      if (q.s < T.sIn - 0.5 || q.s > T.sOut + 0.5 || y > T.floor(q.s) + T.clear * 0.8) return [x, z];
      const lim = T.half - 0.55; if (Math.abs(q.d) <= lim) return [x, z];
      const d = Math.sign(q.d) * lim; return [T.a[0] + T.ux * q.s + T.nx * d, T.a[1] + T.uz * q.s + T.nz * d];
    },
    // 0 outside, 1 deep inside: used to dim the daylight
    depth: (x, z, y) => { const q = locate(x, z); if (!q || Math.abs(q.d) > q.T.half + 1 || y > q.T.floor(q.s) + q.T.clear * 0.8) return 0; const T = q.T; return Math.min(smooth(T.sIn - 1, T.sIn + 7, q.s), 1 - smooth(T.sOut - 7, T.sOut + 1, q.s)); },
    // triangle classes: 0 ordinary, 1 deep under a roof (floor), 2 the edge of a roof (hidden in the hill)
    triClass: (i0, i1, i2, x, z) => {
      if (!(cut[i0] | cut[i1] | cut[i2])) return 0;
      const q = locate(x, z); if (!q || !covered(q.T, q.s)) return 0;
      return H0[i0] - H[i0] > 0.8 && H0[i1] - H[i1] > 0.8 && H0[i2] - H[i2] > 0.8 ? 1 : 2;
    },
  };
  return api;
}

// ---------- looks ----------
const BOOKS = ['#7a1f2b', '#1f3a7a', '#2f6b45', '#c8a24a', '#5a2f6b', '#a8442f', '#24525a'];
const PATCH = ['#ff8fa0', '#f5c65a', '#4fc1b5', '#c2a8f0', '#a8e6cf', '#ffe1ec', '#ff7b8a'];
export const TUNNEL_FLOOR = { stone: ['#b9a17e', '#8a8299'], mine: ['#8f7b62', '#6e6578'], root: ['#7a5c40', '#5e4632'], ice: ['#dfefff', '#a8d8f0'], fabric: ['#e8dccc', '#c2a8f0'], clay: ['#c86440', '#a0522d'], books: ['#e8dcc0', '#7a1f2b'] };
const LAMP = { stone: '#ffcf7a', mine: '#ffb85a', root: '#ffcf7a', ice: '#9fe8ff', fabric: '#ff9ad5', clay: '#ffae5a', books: '#ffe08a' };
const C = new THREE.Color();
function wallColour(sty, i, j, J, R, wallBands) {
  const pick = (a) => a[(R() * a.length) | 0];
  switch (sty) {
    case 'stone': return i % 5 === 0 ? '#b9b3c4' : pick(['#9a94a6', '#8c8698', '#a7a1b2']);
    case 'mine': return pick(['#6f6474', '#7b6f6a', '#5f5866', '#73685f']);
    case 'root': return j > 3 && j < J - 4 && R() < 0.3 ? '#4f7a3a' : pick(['#6b5038', '#5a4230', '#7a5c40']);
    case 'ice': return pick(['#bfe8ff', '#a8dcf5', '#d9f3ff', '#9fd2ee']);
    case 'fabric': return i % 4 === 0 ? '#fffaf0' : pick(PATCH);
    case 'clay': return (i + j) % 2 ? pick(['#c86440', '#b55a35']) : pick(['#d9734e', '#e08a5a']);
    case 'books': return j < wallBands || j > J - 1 - wallBands ? pick(BOOKS) : (i % 2 ? '#f2e8d0' : '#e6d9bc');
  }
  return '#8a8299';
}

// The lining: walls up, then a low arch, in rings along the tunnel.
function archShell(T, R) {
  const half = T.half, wallH = 2.4, crown = T.clear, prof = [[-half, -0.9], [-half, wallH * 0.5], [-half, wallH]];
  for (let k = 1; k < 6; k++) { const th = Math.PI - k * Math.PI / 6; prof.push([Math.cos(th) * half, wallH + Math.sin(th) * (crown - wallH)]); }
  prof.push([half, wallH], [half, wallH * 0.5], [half, -0.9]);
  const J = prof.length - 1, step = T.style === 'books' ? 0.75 : 2.4, s0 = T.sIn - 0.7, s1 = T.sOut + 0.7, n = Math.max(2, Math.ceil((s1 - s0) / step));
  const rough = ['stone', 'mine', 'root', 'ice'].includes(T.style) ? (T.style === 'stone' ? 0.12 : 0.32) : 0;
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const s = s0 + (s1 - s0) * i / n, row = [];
    for (let j = 0; j <= J; j++) {
      let [d, y] = prof[j]; if (rough && i > 0 && i < n && j > 0 && j < J) { d += (R() - 0.5) * rough * 2; y += (R() - 0.5) * rough * 2; }
      row.push([T.a[0] + T.ux * s + T.nx * d, T.floor(s) + y, T.a[1] + T.uz * s + T.nz * d]);
    }
    pts.push(row);
  }
  const pos = [], col = [];
  for (let i = 0; i < n; i++) for (let j = 0; j < J; j++) {
    C.set(wallColour(T.style, i, j, J, R, 3)); const v = 0.92 + R() * 0.16;
    const A = pts[i][j], B = pts[i + 1][j], Cc = pts[i + 1][j + 1], D = pts[i][j + 1];
    for (const p of [A, B, Cc, A, Cc, D]) { pos.push(p[0], p[1], p[2]); col.push(C.r * v, C.g * v, C.b * v); }
  }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.computeVertexNormals(); geo.computeBoundingSphere();
  return geo;
}

// Move a kit built facing +z (x across, y up) to a spot and heading in the world.
function placeKit(dst, src, x, y, z, yaw) {
  const m = new THREE.Matrix4().makeRotationY(yaw).setPosition(x, y, z);
  for (const k of ['solid', 'glow', 'glass']) for (const geo of src[k]) { geo.applyMatrix4(m); dst[k].push(geo); }
}

// The face of the hill around each mouth, in the tunnel's own style.
function portal(T, sty, top, R, end) {
  const k = new Kit(), half = T.half, wallH = 2.4, cr = T.clear, Wd = T.w1 + 0.8, lamp = LAMP[sty];
  const yAt = (x) => wallH + (cr - wallH) * Math.sqrt(Math.max(0, 1 - (x / half) ** 2));
  const face = { stone: ['#9a94a6', '#a7a1b2', '#8c8698'], mine: ['#6f6474', '#7b6f6a', '#5f5866'], root: ['#5e4632', '#6b5038', '#4f3b2a'], ice: ['#cdeeff', '#b4e2f7', '#e2f6ff'], fabric: PATCH, clay: ['#c86440', '#b55a35', '#d9734e', '#e08a5a'], books: BOOKS }[sty];
  const rough = sty === 'mine' || sty === 'root' || sty === 'ice';
  // the wall around the opening, in courses
  const rows = Math.max(3, Math.round((top + 1) / (sty === 'clay' ? 0.7 : sty === 'books' ? 1.1 : 1.6)));
  const blockW = sty === 'clay' ? 1.4 : sty === 'books' ? 1.5 : 2.4;
  for (let rI = 0; rI < rows; rI++) {
    const y0 = -1 + (top + 1) * rI / rows, y1 = -1 + (top + 1) * (rI + 1) / rows, ym = (y0 + y1) / 2, hh = y1 - y0;
    const open = ym < wallH ? half : ym < cr ? Math.max(0, half * Math.sqrt(Math.max(0, 1 - ((ym - wallH) / (cr - wallH)) ** 2)) - 0.1) : 0;
    const spans = open > 0.05 ? [[-Wd, -open], [open, Wd]] : [[-Wd, Wd]];
    for (const [xa0, xb0] of spans) {
      const span = xb0 - xa0, nb = Math.max(1, Math.round(span / blockW));
      for (let b = 0; b < nb; b++) {
        const xa = xa0 + span * b / nb, xb = xa0 + span * (b + 1) / nb, ww = xb - xa, cx = (xa + xb) / 2;
        const c = face[(rI * 3 + b * 5 + ((R() * 3) | 0)) % face.length];
        if (rough) { const m = Math.min(ww, hh); k.s(dode(m * 0.62), c, { p: [cx, ym, (R() - 0.5) * 0.4], s: [ww / (m * 1.1), hh / (m * 1.1), 0.75], j: 0.25 }); }
        else k.s(box(ww * 0.97, hh * 0.94, 1.3), c, { p: [cx, ym, 0], v: 0.06 });
        if (sty === 'books') k.s(box(ww * 0.9, hh * 0.7, 0.05), '#f2e8d0', { p: [cx, ym, 0.67], v: 0.03 });
      }
    }
  }
  // the ring of the arch
  const nv = 11;
  for (let v = 0; v < nv; v++) {
    const th = Math.PI * (v + 0.5) / nv, x = Math.cos(th) * (half + 0.35), y = wallH + Math.sin(th) * (cr - wallH + 0.35);
    const ringCol = sty === 'clay' ? '#8f4526' : sty === 'fabric' ? (v % 2 ? '#fffaf0' : '#ff5d8f') : sty === 'books' ? '#3a2a20' : sty === 'ice' ? '#e8fbff' : sty === 'root' ? '#4a3626' : sty === 'mine' ? '#5a4a3a' : '#b9b3c4';
    if (sty === 'fabric') k.s(box(0.24, 1.1, 0.5), ringCol, { p: [x, y, 0.75], r: [0, 0, th - Math.PI / 2] });
    else k.s(box(1.0, 0.75, 1.5), ringCol, { p: [x, y, 0.1], r: [0, 0, th - Math.PI / 2], v: 0.08 });
  }
  if (sty === 'stone' || sty === 'books') k.s(box(1.1, 1.2, 1.7), sty === 'books' ? '#c8a24a' : '#c9c3d4', { p: [0, cr + 0.4, 0.15] });
  if (sty === 'clay') for (let v = 0; v < 14; v++) { const th = Math.PI * (v + 0.5) / 14; k.g(box(0.5, 0.12, 0.2), '#ff8a3d', { p: [Math.cos(th) * (half - 0.05), wallH + Math.sin(th) * (cr - wallH - 0.05), 0.7], r: [0, 0, th - Math.PI / 2] }); }
  // timber frame and rails for the mines
  if (sty === 'mine') {
    for (const sd of [-1, 1]) k.s(box(0.5, cr - 0.3, 0.5), '#7a5a3e', { p: [sd * (half - 0.35), (cr - 0.3) / 2 - 0.2, 0.9] }).s(box(0.3, 2.2, 0.3), '#6b4a35', { p: [sd * (half - 1.0), cr - 1.3, 0.9], r: [0, 0, sd * 0.75] });
    k.s(box(half * 2 + 0.8, 0.55, 0.6), '#6b4a35', { p: [0, cr - 0.35, 0.9] });
    k.s(cyl(0.02, 0.02, 1.0, 3), '#2a2a2a', { p: [0.6, cr - 1.0, 1.1] }).g(box(0.3, 0.42, 0.3), lamp, { p: [0.6, cr - 1.6, 1.1] });
    for (const sd of [-1, 1]) k.s(box(0.12, 0.14, 7), '#6a6470', { p: [sd * 0.75, 0.07, 3.6] });
    for (let i = 0; i < 6; i++) k.s(box(2.1, 0.12, 0.35), '#6b4a35', { p: [0, 0.02, 1 + i * 1.2] });
    if (end === 0) { k.s(box(1.5, 0.9, 2.1), '#5f5866', { p: [0, 0.75, 5.0] }).s(box(1.3, 0.1, 1.9), '#3a3440', { p: [0, 1.2, 5.0] }); for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.s(cyl(0.28, 0.28, 0.12, 8), '#2a2a2a', { p: [sx * 0.78, 0.3, 5 + sz * 0.6], r: [0, 0, Math.PI / 2] }); for (let i = 0; i < 4; i++) k.s(dode(0.32), '#8a8299', { p: [(R() - 0.5) * 0.9, 1.35, 5 + (R() - 0.5) * 1.4], j: 0.1 }); }
  }
  // roots over the mouth
  if (sty === 'root') {
    for (let rt = 0; rt < 3; rt++) {
      const off = 0.6 + rt * 0.55, pts = [];
      for (let v = 0; v <= 6; v++) { const th = Math.PI * v / 6; pts.push([Math.cos(th) * (half + off), wallH + Math.sin(th) * (cr - wallH + off), 0.8 + rt * 0.15]); }
      for (let v = 0; v < 6; v++) { const a = pts[v], b = pts[v + 1], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); k.s(cyl(0.22 - rt * 0.04, 0.26 - rt * 0.04, l + 0.25, 5), '#5a4030', { p: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, a[2]], r: [0, 0, Math.atan2(dy, dx) - Math.PI / 2] }); }
    }
    for (let i = 0; i < 9; i++) { const x = (R() - 0.5) * half * 1.8; k.s(cone(0.07, 0.9 + R() * 1.2, 4), '#4a3626', { p: [x, yAt(x) - 0.6, 1.0], r: [Math.PI, 0, 0] }); }
    for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) k.s(cyl(0.06, 0.08, 0.5, 5), '#efe8dc', { p: [sd * (half + 0.9 + i * 0.5), 0.25, 1.3 + R() * 0.6] }).g(cone(0.28, 0.2, 7), '#7dfff0', { p: [sd * (half + 0.9 + i * 0.5), 0.58, 1.3] });
  }
  // icicles and crystals
  if (sty === 'ice') {
    for (let i = 0; i < 14; i++) { const x = -half + 0.3 + (half * 2 - 0.6) * i / 13; k.s(cone(0.16 + R() * 0.1, 0.7 + R() * 1.4, 5), '#e8fbff', { p: [x, yAt(x) - 0.4, 0.75], r: [Math.PI, 0, 0], v: 0.2 }); }
    for (const sd of [-1, 1]) { k.g(oct(0.5), '#9fe8ff', { p: [sd * (half + 1.4), 1.2, 1.0], s: [1, 2.2, 1] }).g(oct(0.3), '#d9f7ff', { p: [sd * (half + 2.1), 0.8, 1.2], s: [1, 2.4, 1] }); }
  }
  // stitches round a buttonhole, and the button
  if (sty === 'fabric') {
    if (end === 1) { k.s(cyl(1.6, 1.6, 0.35, 16), '#f5c65a', { p: [half + 4.2, 0.6, 3.2], r: [0.35, 0, 0.2] }); for (const [dx, dz] of [[-0.45, -0.45], [0.45, -0.45], [-0.45, 0.45], [0.45, 0.45]]) k.s(cyl(0.2, 0.2, 0.4, 8), '#7a5a20', { p: [half + 4.2 + dx, 0.72, 3.2 + dz], r: [0.35, 0, 0.2] }); }
    for (const sd of [-1, 1]) k.s(sph(0.55, 8, 5), ['#ff8fa0', '#c2a8f0', '#a8e6cf'][(R() * 3) | 0], { p: [sd * (half + 1.6), wallH + 1.5, 1.0] }).g(sph(0.32, 6, 4), lamp, { p: [sd * (half + 1.6), wallH + 0.7, 1.1] });
  }
  if (sty === 'clay') for (const sd of [-1, 1]) k.s(sph(0.7, 8, 6), '#c8673e', { p: [sd * (half + 1.8), 0.6, 1.5], s: [1, 1.2, 1] }).s(cyl(0.35, 0.48, 0.45, 8), '#b55a35', { p: [sd * (half + 1.8), 1.5, 1.5] }).g(sph(0.25, 6, 4), lamp, { p: [sd * (half + 1.8), 1.85, 1.5] });
  if (sty === 'books') { for (const sd of [-1, 1]) k.s(cyl(0.18, 0.2, 0.8, 7), '#fff8e8', { p: [sd * (half + 1.2), top + 0.35, 0.2] }).g(cone(0.12, 0.35, 5), lamp, { p: [sd * (half + 1.2), top + 0.95, 0.2] }); k.s(box(4.4, 0.25, 3.0), '#f2e8d0', { p: [-1.1, top + 0.25, 0.2], r: [0, 0, 0.12] }).s(box(4.4, 0.25, 3.0), '#efe2c6', { p: [1.1, top + 0.25, 0.2], r: [0, 0, -0.12] }).s(box(9, 0.3, 3.2), '#7a1f2b', { p: [0, top + 0.05, 0.2] }); }
  if (sty === 'stone' || sty === 'root' || sty === 'mine') for (const sd of [-1, 1]) k.s(box(0.18, 0.18, 0.7), '#3a3440', { p: [sd * (half + 0.95), wallH + 0.8, 0.95] }).s(cyl(0.02, 0.02, 0.5, 3), '#2a2a2a', { p: [sd * (half + 0.95), wallH + 0.55, 1.3] }).g(box(0.28, 0.4, 0.28), lamp, { p: [sd * (half + 0.95), wallH + 0.15, 1.3] });
  if (sty === 'stone') for (let i = 0; i < 6; i++) k.s(ico(0.45 + R() * 0.3), '#5f9f4a', { p: [(R() - 0.5) * Wd * 1.6, top + 0.1, (R() - 0.5) * 0.8], s: [1.4, 0.5, 1], j: 0.12 });
  return k;
}

// Everything along one tunnel: lining, both mouths, lamps, glowworms and the things that live in each kind.
function tunnelKit(g, T, R) {
  const k = new Kit(), half = T.half, wallH = 2.4, cr = T.clear, sty = T.style, lamp = LAMP[sty];
  const W = (s, d, y) => [T.a[0] + T.ux * s + T.nx * d, T.floor(s) + y, T.a[1] + T.uz * s + T.nz * d];
  const yAt = (d) => (Math.abs(d) <= half ? wallH + (cr - wallH) * Math.sqrt(Math.max(0, 1 - (d / half) ** 2)) : 0);
  const glow = [];
  // mouths
  for (const [end, s, dir] of [[0, T.sIn, -1], [1, T.sOut, 1]]) {
    let top = cr + 1.2;
    for (let d = -T.w1; d <= T.w1; d += 1.5) { const p = W(s, d, 0); top = Math.max(top, g.heightAt0(p[0], p[2]) - T.floor(s) + 0.5); }
    top = Math.min(top, cr + 5);
    const p = W(s, 0, 0); placeKit(k, portal(T, sty, top, R, end), p[0], p[1], p[2], Math.atan2(T.ux * dir, T.uz * dir));
  }
  // lamps on the walls
  for (let s = T.sIn + 4, n = 0; s < T.sOut - 2; s += 8, n++) {
    const sd = n % 2 ? 1 : -1, d = sd * (half - 0.35), p = W(s, d, wallH - 0.1);
    if (sty === 'ice') k.g(oct(0.35), lamp, { p, s: [1, 2, 1] });
    else if (sty === 'books') k.s(cyl(0.12, 0.14, 0.5, 6), '#fff8e8', { p: W(s, d * 0.95, wallH - 0.4) }).g(cone(0.09, 0.26, 5), lamp, { p: W(s, d * 0.95, wallH) });
    else if (sty === 'fabric') k.g(sph(0.3, 6, 4), lamp, { p }).s(cyl(0.015, 0.015, 1.2, 3), '#fffaf0', { p: W(s, d, wallH + 0.6) });
    else k.s(box(0.6, 0.2, 0.2), '#3a3440', { p: W(s, sd * (half - 0.15), wallH + 0.4), r: [0, T.yaw, 0] }).g(box(0.26, 0.38, 0.26), lamp, { p, r: [0, T.yaw, 0] });
  }
  // the kind of tunnel
  const L = T.sOut - T.sIn;
  if (sty === 'mine') {
    for (let s = T.sIn + 2.5; s < T.sOut - 1; s += 5.5) { for (const sd of [-1, 1]) k.s(box(0.42, wallH + 0.9, 0.42), '#7a5a3e', { p: W(s, sd * (half - 0.45), (wallH + 0.9) / 2 - 0.3), r: [0, T.yaw, 0] }); k.s(box(half * 2 - 0.4, 0.4, 0.45), '#6b4a35', { p: W(s, 0, wallH + 0.7), r: [0, T.yaw, 0] }); }
    for (const sd of [-1, 1]) for (let s = T.sIn - 1; s < T.sOut + 1; s += 3) k.s(box(0.12, 0.14, 3.05), '#6a6470', { p: W(s + 1.5, sd * 0.75, 0.07), r: [0, T.yaw, 0] });
    for (let s = T.sIn - 1; s < T.sOut + 1; s += 1.2) k.s(box(2.1, 0.12, 0.35), '#6b4a35', { p: W(s, 0, 0.02), r: [0, T.yaw, 0] });
    for (let i = 0; i < L / 3; i++) { const s = T.sIn + R() * L, d = (R() - 0.5) * half * 1.4; k.s(cone(0.12, 0.5 + R() * 0.8, 4), '#7b6f6a', { p: W(s, d, yAt(d) - 0.3), r: [Math.PI, 0, 0] }); }
    for (let i = 0; i < L / 4; i++) { const s = T.sIn + R() * L, sd = R() < 0.5 ? -1 : 1; k.g(oct(0.16 + R() * 0.12), R() < 0.5 ? '#ff7b9c' : '#7dd8ff', { p: W(s, sd * (half - 0.2), 0.4 + R() * 1.6), s: [1, 2, 1] }); }
  }
  if (sty === 'root' || sty === 'stone') {
    for (let s = T.sIn + 1; s < T.sOut - 1; s += sty === 'root' ? 1.1 : 2.4) { const d = (R() - 0.5) * half * 1.6; k.s(cone(0.06 + R() * 0.05, 0.8 + R() * 1.8, 4), sty === 'root' ? '#4a3626' : '#8c8698', { p: W(s, d, yAt(d) - 0.7), r: [Math.PI, 0, 0] }); }
    for (let i = 0; i < L * 1.6; i++) { const s = T.sIn + 1 + R() * (L - 2), d = (R() - 0.5) * half * 1.5, p = W(s, d, yAt(d) - 0.12); glow.push(p); k.g(sph(0.07 + R() * 0.05, 4, 3), R() < 0.8 ? '#7dfff0' : '#b6ff9a', { p }); }
    for (let i = 0; i < L / 3; i++) { const s = T.sIn + R() * L, sd = R() < 0.5 ? -1 : 1; k.s(cyl(0.05, 0.07, 0.35, 5), '#efe8dc', { p: W(s, sd * (half - 0.4), 0.15) }).g(cone(0.2, 0.15, 6), sty === 'root' ? '#7dfff0' : '#c77dff', { p: W(s, sd * (half - 0.4), 0.38) }); }
  }
  if (sty === 'ice') {
    for (let s = T.sIn + 0.8; s < T.sOut - 0.8; s += 0.9) { const d = (R() - 0.5) * half * 1.7; k.s(cone(0.1 + R() * 0.12, 0.6 + R() * 1.6, 5), '#e8fbff', { p: W(s, d, yAt(d) - 0.5), r: [Math.PI, 0, 0], v: 0.2 }); }
    for (let i = 0; i < L / 3; i++) { const s = T.sIn + R() * L, sd = R() < 0.5 ? -1 : 1; k.g(oct(0.25 + R() * 0.2), R() < 0.5 ? '#9fe8ff' : '#d9b8ff', { p: W(s, sd * (half - 0.3), 0.3 + R() * 1.2), s: [1, 2.2, 1], r: [0, 0, sd * 0.4] }); }
  }
  if (sty === 'fabric') {
    for (let s = T.sIn + 1; s < T.sOut - 1; s += 1.3) { const d = (R() - 0.5) * half * 1.6, len = 0.8 + R() * 1.6; k.s(box(0.12, len, 0.04), PATCH[(R() * PATCH.length) | 0], { p: W(s, d, yAt(d) - len / 2 - 0.1), r: [0, T.yaw + R(), 0] }).s(oct(0.13), PATCH[(R() * PATCH.length) | 0], { p: W(s, d, yAt(d) - len - 0.2) }); }
    for (let i = 0; i < L / 4; i++) { const s = T.sIn + R() * L, sd = R() < 0.5 ? -1 : 1, c = PATCH[(R() * PATCH.length) | 0]; k.s(cyl(0.35, 0.35, 0.12, 10), '#e8dccc', { p: W(s, sd * (half - 0.6), 0.06) }).s(cyl(0.27, 0.27, 0.7, 10), c, { p: W(s, sd * (half - 0.6), 0.45) }).s(cyl(0.35, 0.35, 0.12, 10), '#e8dccc', { p: W(s, sd * (half - 0.6), 0.84) }); }
  }
  if (sty === 'clay') {
    for (let s = T.sIn + 1.5; s < T.sOut - 1; s += 3.2) { const sd = R() < 0.5 ? -1 : 1; k.s(sph(0.42, 7, 5), ['#c8673e', '#b55a35', '#e0a458'][(R() * 3) | 0], { p: W(s, sd * (half - 0.55), 0.4), s: [1, 1.25, 1] }).s(cyl(0.2, 0.26, 0.26, 7), '#a0522d', { p: W(s, sd * (half - 0.55), 0.95) }); }
    for (let i = 0; i < L / 2; i++) { const s = T.sIn + R() * L, sd = R() < 0.5 ? -1 : 1; k.g(box(0.06, 0.5 + R() * 0.9, 0.05), '#ff8a3d', { p: W(s, sd * (half - 0.04), 0.5 + R() * 1.6), r: [0, T.yaw, (R() - 0.5) * 0.8] }); }
  }
  if (sty === 'books') {
    for (const sd of [-1, 1]) for (const y of [0.85, 1.75]) for (let s = T.sIn; s < T.sOut; s += 3) k.s(box(0.5, 0.08, 3.0), '#5a3d2c', { p: W(s + 1.5, sd * (half - 0.25), y), r: [0, T.yaw, 0] });
    for (let s = T.sIn + 1; s < T.sOut - 1; s += 1.6) { const d = (R() - 0.5) * half * 1.4, len = 1 + R() * 1.4; k.s(box(0.14, len, 0.02), ['#ff3d7f', '#ffd23f', '#00c2a8', '#7b5cff'][(R() * 4) | 0], { p: W(s, d, yAt(d) - len / 2 - 0.1), r: [0, T.yaw + R() * 3, 0] }); }
    for (let i = 0; i < L / 3; i++) { const s = T.sIn + R() * L, sd = R() < 0.5 ? -1 : 1; let y = 0; for (let b = 0; b < 2 + ((R() * 4) | 0); b++) { const h = 0.18 + R() * 0.12; k.s(box(0.9 - b * 0.06, h, 0.65), BOOKS[(R() * BOOKS.length) | 0], { p: W(s, sd * (half - 0.7), y + h / 2), r: [0, T.yaw + (R() - 0.5) * 0.6, 0] }); y += h; } }
  }
  // rubble along the foot of the walls
  if (sty !== 'books' && sty !== 'fabric') for (let i = 0; i < L / 2.5; i++) { const s = T.sIn + R() * L, sd = R() < 0.5 ? -1 : 1; k.s(dode(0.18 + R() * 0.25), sty === 'ice' ? '#cdeeff' : sty === 'clay' ? '#a0522d' : '#7b7487', { p: W(s, sd * (half - 0.35 - R() * 0.4), 0.08), j: 0.1 }); }
  // the hill over the top: stones and tufts where trees cannot grow
  for (let s = T.sIn; s < T.sOut; s += 3.4) for (const sd of [-1, 1]) {
    if (R() < 0.35) continue;
    const d = sd * (0.6 + R() * (T.w1 - 1)), p = W(s + (R() - 0.5) * 2, d, 0), y = g.heightAt0(p[0], p[2]);
    const c = { stone: '#8a8299', mine: '#7a7290', root: '#4f9d45', ice: '#dfe8f2', fabric: PATCH[(R() * PATCH.length) | 0], clay: '#d9734e', books: '#fbfaf5' }[sty];
    if (sty === 'fabric') k.s(ico(0.45 + R() * 0.3), c, { p: [p[0], y + 0.35, p[2]], j: 0.12 });
    else if (sty === 'books') k.s(ico(0.5, 0), c, { p: [p[0], y + 0.4, p[2]], j: 0.35, v: 0.2 });
    else if (sty === 'root' || (sty === 'stone' && R() < 0.5)) k.s(ico(0.55 + R() * 0.4), sty === 'stone' ? '#4f9d45' : c, { p: [p[0], y + 0.35, p[2]], s: [1.3, 0.8, 1.1], j: 0.2 });
    else k.s(dode(0.5 + R() * 0.7), c, { p: [p[0], y + 0.2, p[2]], s: [1.2, 0.7, 1], j: 0.3 });
  }
  return { k, glow };
}

// A mouth on its own, for the notebook picture.
export function portalThumb(style) { const T = { half: 4.2, clear: 5.2, w1: 8.0 }; return portal(T, style, 7.4, rng(3), 0).done(); }
export const CAVE = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
export function buildTunnels(scene, g, api, mats) {
  const R = rng(911 + g.GW), out = { glow: [], meshes: [] };
  for (const T of api.tunnels) {
    const shell = new THREE.Mesh(archShell(T, R), CAVE); scene.add(shell); out.meshes.push(shell);
    const { k, glow } = tunnelKit(g, T, R);
    const set = k.done();
    for (const key of ['solid', 'glow']) if (set[key]) { const m = new THREE.Mesh(set[key], mats[key]); scene.add(m); out.meshes.push(m); }
    T.glow = glow; out.glow.push(...glow);
  }
  return out;
}
