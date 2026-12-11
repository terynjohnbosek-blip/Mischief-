import TERR from '../terrain.json';

export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const hash2 = (x, y, s) => { const v = Math.sin(x * 127.1 + y * 311.7 + s * 74.7) * 43758.5453; return v - Math.floor(v); };
export function vnoise(x, y, s = 0) { const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy, ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy); const a = hash2(ix, iy, s), b = hash2(ix + 1, iy, s), c = hash2(ix, iy + 1, s), d = hash2(ix + 1, iy + 1, s); return lerp(lerp(a, b, ux), lerp(c, d, ux), uy); }
export function fbm(x, y, s = 0, o = 4) { let t = 0, a = 0.5, f = 1, n = 0; for (let i = 0; i < o; i++) { t += a * vnoise(x * f, y * f, s + i * 13); n += a; a *= 0.5; f *= 2; } return t / n; }

// A world grid: heights, zones and density on (GW+1) x (GH+1) vertices.
export function makeGrid({ GW, GH, CELL, H, Z, DEN, name }) {
  const ROW = GW + 1, g = { GW, GH, CELL, H, Z, DEN, ROW, WW: GW * CELL, WH: GH * CELL, name };
  g.vx = (gx) => (gx - GW / 2) * CELL; g.vz = (gy) => (gy - GH / 2) * CELL;
  g.heightAt = (x, z) => {
    const gx = clamp(x / CELL + GW / 2, 0, GW - 0.0001), gy = clamp(z / CELL + GH / 2, 0, GH - 0.0001);
    const ix = gx | 0, iy = gy | 0, fx = gx - ix, fy = gy - iy, i = iy * ROW + ix;
    const a = H[i], b = H[i + 1], c = H[i + ROW], d = H[i + ROW + 1];
    return fx + fy < 1 ? a + (b - a) * fx + (c - a) * fy : d + (c - d) * (1 - fx) + (b - d) * (1 - fy);
  };
  g.zoneAt = (x, z) => Z[Math.round(clamp(z / CELL + GH / 2, 0, GH)) * ROW + Math.round(clamp(x / CELL + GW / 2, 0, GW))];
  const near = (gx, gy, r, test) => { for (let y = Math.max(0, gy - r); y <= Math.min(GH, gy + r); y++) for (let x = Math.max(0, gx - r); x <= Math.min(GW, gx + r); x++) if (test(y * ROW + x)) return true; return false; };
  const S = g.SETS = { shore: [], cliff: [], heartedge: [], inlet: [], edge: [], seep: [], seepCenters: [] };
  for (let gy = 1; gy < GH; gy++) for (let gx = 1; gx < GW; gx++) {
    const i = gy * ROW + gx, h = H[i], z = Z[i], p = [g.vx(gx), g.vz(gy)];
    if (h > 0.3 && h < 1.4 && z !== 2 && near(gx, gy, 1, (j) => H[j] < 0)) S.shore.push(p);
    if (h > 1.8 && h < 10 && z !== 2 && near(gx, gy, 2, (j) => H[j] < 0)) S.cliff.push(p);
    if (h < -0.25 && h > -2.5 && z !== 1 && near(gx, gy, 2, (j) => H[j] > 0.3)) S.inlet.push(p);
    if (name === 'region') {
      if ((z === 5 || z === 1) && h > -0.9 && h < 0.8) S.heartedge.push(p);
      if ((z === 10 || z === 3 || z === 8 || z === 4) && h > 0.6 && near(gx, gy, 2, (j) => Z[j] === 2 || Z[j] === 7)) S.edge.push(p);
    }
  }
  if (name === 'region') {
    const r = rng(99), plain = [];
    for (let gy = 0; gy <= GH; gy++) for (let gx = 0; gx <= GW; gx++) { const i = gy * ROW + gx; if (Z[i] === 9 && H[i] > 0.6) plain.push([g.vx(gx), g.vz(gy)]); }
    for (let t = 0; t < 500 && S.seepCenters.length < 8; t++) { const p = plain[(r() * plain.length) | 0]; if (p && S.seepCenters.every((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) > 30)) S.seepCenters.push(p); }
    for (const s of S.seepCenters) for (let k = 0; k < 14; k++) { const a = r() * 6.28, d = 2 + r() * 10; S.seep.push([s[0] + Math.cos(a) * d, s[1] + Math.sin(a) * d]); }
  }
  return g;
}

function b64(s) { const bin = atob(s); const a = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i); return a; }
// The Field Expedition's GROW add-on can resample the region onto a bigger grid before it is built.
export const GROWK = (typeof window !== 'undefined' && window.__fcGrowK) || { area: 1, mob: 1, lin: 1 };
const grown = (o) => (typeof window !== 'undefined' && window.__fcGrow ? window.__fcGrow(o) : o);
export const REGION = (() => {
  const hq = b64(TERR.h), zd = b64(TERR.zd), N = hq.length, H = new Float32Array(N), Z = new Uint8Array(N), DEN = new Uint8Array(N);
  for (let i = 0; i < N; i++) { H[i] = hq[i] / 255 * TERR.hrange + TERR.hmin; Z[i] = zd[i] & 15; DEN[i] = zd[i] >> 4; }
  return makeGrid(grown({ GW: TERR.GW, GH: TERR.GH, CELL: TERR.CELL, H, Z, DEN, name: 'region' }));
})();

// The active world. Most code asks the active grid.
export let G = REGION;
export const setGrid = (g) => { G = g; };
export const heightAt = (x, z) => G.heightAt(x, z);
export const zoneAt = (x, z) => G.zoneAt(x, z);
export const cutAt = (x, z) => (G.cutAt ? G.cutAt(x, z) : false);
export const imgToWorld = (u, v) => [(u / 855 - 0.5) * REGION.WW, (v / 1499 - 0.5) * REGION.WH];
export const worldToFrac = (x, z) => [x / REGION.WW + 0.5, z / REGION.WH + 0.5];

export function pickSpots(where, count, r, minDist = 6, filter) {
  const g = G; let pool;
  if (typeof where === 'string') pool = g.SETS[where];
  else { pool = []; for (let gy = 0; gy <= g.GH; gy++) for (let gx = 0; gx <= g.GW; gx++) { const i = gy * g.ROW + gx; if (where.includes(g.Z[i]) && g.H[i] > 0.5) pool.push([g.vx(gx), g.vz(gy)]); } }
  const out = [];
  for (let t = 0; t < count * 80 && out.length < count && pool && pool.length; t++) {
    const p = pool[(r() * pool.length) | 0], q = [p[0] + (r() - 0.5) * g.CELL, p[1] + (r() - 0.5) * g.CELL];
    if (filter && !filter(q)) continue;
    if (g.cutAt && g.cutAt(q[0], q[1])) continue; // never inside or on top of a tunnel
    if (out.every((o) => Math.hypot(o[0] - q[0], o[1] - q[1]) > minDist)) out.push(q);
  }
  return out;
}
export function snapLand(u, v, minH = 0.8) {
  const g = REGION, [x, z] = imgToWorld(u, v);
  if (g.heightAt(x, z) > minH) return [x, z];
  let best = [x, z], bd = 1e18;
  for (let gy = 0; gy <= g.GH; gy++) for (let gx = 0; gx <= g.GW; gx++) { const i = gy * g.ROW + gx; if (g.H[i] > minH) { const d = (g.vx(gx) - x) ** 2 + (g.vz(gy) - z) ** 2; if (d < bd) { bd = d; best = [g.vx(gx), g.vz(gy)]; } } }
  return best;
}
