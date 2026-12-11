
/* GROW add-on: makes the region five times bigger (in area: a little over twice as wide and twice as long).
   Runs in the head, before the game builds its terrain. The game's own height and zone grid is resampled onto a
   bigger grid, with smooth heights, ragged zone borders and fresh small-scale detail so it does not look stretched.
   The game then places its trees, creatures and finds over the bigger land, with counts raised to match.
   Saves made before the change are moved to the same spot on the bigger map. A game proposal. */
(() => {
  'use strict';
  const K = (window.__fcGrowK = {
    area: 5,        // how much more land
    cell: 4,        // size of one terrain cell (the game's own is 3): fewer, slightly bigger facets keep it smooth to run
    mob: 4,         // creatures and plants: four times as many, spread over five times the land
  });
  K.lin = Math.sqrt(K.area);
  // was this save made on a smaller world? (ratio of old to new width, 1 if unchanged)
  const KEY = 'aerothaea-slice-one-grow';
  let prev = 1;
  try { prev = +localStorage.getItem(KEY) || 1; localStorage.setItem(KEY, String(K.area)); } catch (e) { /* private mode */ }
  window.__fcGrew = prev === K.area ? 1 : Math.sqrt(K.area / prev);

  // small value noise, so the new detail is the same every time
  const hash = (x, y, s) => { let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(s | 0, 1442695041); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  const sm = (t) => t * t * (3 - 2 * t);
  const vn = (x, y, s) => {
    const ix = Math.floor(x), iy = Math.floor(y), fx = sm(x - ix), fy = sm(y - iy);
    const a = hash(ix, iy, s), b = hash(ix + 1, iy, s), c = hash(ix, iy + 1, s), d = hash(ix + 1, iy + 1, s);
    return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
  };
  const fbm = (x, y, s) => vn(x, y, s) * 0.55 + vn(x * 2.1, y * 2.1, s + 7) * 0.3 + vn(x * 4.3, y * 4.3, s + 13) * 0.15;
  const cr = (p0, p1, p2, p3, t) => p1 + 0.5 * t * (p2 - p0 + t * (2 * p0 - 5 * p1 + 4 * p2 - p3 + t * (3 * (p1 - p2) + p3 - p0)));
  const ROUGH = { 2: 2.4, 7: 2.2, 3: 1, 8: 0.9, 4: 0.9, 9: 0.5, 10: 0.7, 6: 0.8 };

  window.__fcGrow = (o) => {
    const L = (K.lin * o.CELL) / K.cell, GW = o.GW, GH = o.GH, R0 = GW + 1;
    const gw = Math.round(GW * L), gh = Math.round(GH * L), R = gw + 1, N = R * (gh + 1);
    const H = new Float32Array(N), Z = new Uint8Array(N), D = new Uint8Array(N);
    const cx = (x) => (x < 0 ? 0 : x > GW ? GW : x), cy = (y) => (y < 0 ? 0 : y > GH ? GH : y);
    const hs = (x, y) => o.H[cy(y) * R0 + cx(x)];
    const row = [0, 0, 0, 0];
    for (let y = 0; y <= gh; y++) {
      const sy = y / L, iy = Math.floor(sy), fy = sy - iy;
      for (let x = 0; x <= gw; x++) {
        const sx = x / L, ix = Math.floor(sx), fx = sx - ix;
        // smooth heights (Catmull-Rom), held within the four nearest samples so coasts don't ripple
        for (let j = -1; j <= 2; j++) row[j + 1] = cr(hs(ix - 1, iy + j), hs(ix, iy + j), hs(ix + 1, iy + j), hs(ix + 2, iy + j), fx);
        const a = hs(ix, iy), b = hs(ix + 1, iy), c = hs(ix, iy + 1), d = hs(ix + 1, iy + 1);
        let h = cr(row[0], row[1], row[2], row[3], fy);
        h = Math.max(Math.min(a, b, c, d), Math.min(Math.max(a, b, c, d), h));
        // zones with ragged borders
        const jx = sx + (fbm(x * 0.11, y * 0.11, 1) - 0.5) * 1.6, jy = sy + (fbm(x * 0.11, y * 0.11, 2) - 0.5) * 1.6;
        const k0 = cy(Math.round(jy)) * R0 + cx(Math.round(jx)), z = o.Z[k0];
        // fresh detail on land, none at the waterline; a little more height so slopes keep their drama
        const land = h <= 0.5 ? 0 : h >= 3.5 ? 1 : sm((h - 0.5) / 3);
        h += (fbm(x * 0.19, y * 0.19, 3) - 0.5) * (ROUGH[z] || 0.7) * land * 1.8;
        if (h > 1) h += (h - 1) * 0.35;
        const k = y * R + x;
        H[k] = h; Z[k] = z; D[k] = o.DEN[k0];
      }
    }
    return { GW: gw, GH: gh, CELL: K.cell, H, Z, DEN: D, name: o.name };
  };
})();
