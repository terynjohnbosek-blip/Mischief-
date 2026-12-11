
/* DRESS add-on: extra scenery for the region, in the style of the colourful continent map you shared.
   Lavender crystal spires along the crest and the southwest teeth, small crystal clusters on the plains
   and isles, groves of pink puffball trees, and little sailboats out on the water.
   Everything here is a game proposal: none of it is in your register. */
(() => {
  'use strict';
  const kit = window.__fcKit, life = window.__life;
  const dress = (window.__dress = { counts: {}, spires: [], boats: [], groves: [] });

  life.data.MOODLETS.crystals = { name: 'Humming crystals', emo: 'inspired', w: 1, h: 2, desc: 'Stood among the lavender crystals and heard them hum.' };

  // ------------------------------------------------------------------ models (built once, drawn as instances)
  function models(T) {
    const g = T.geo;
    const spire = (cols, seed) => {
      const b = new T.P(), R = kit.rnd(seed);
      b.s(g.ce(1.1), '#8d8696', { p: [0, 0.1, 0], s: [1.5, 0.45, 1.5], j: 0.2 });
      for (let i = 0; i < 7; i++) {
        const an = i * 0.9 + R() * 0.4, rr = i ? 0.45 + R() * 0.55 : 0, h = i ? 1.6 + R() * 1.6 : 3.6, lean = i ? 0.25 + R() * 0.25 : 0.04;
        const o = { p: [Math.cos(an) * rr, h * 0.45, Math.sin(an) * rr], r: [Math.sin(an) * lean, R() * 3, -Math.cos(an) * lean], s: [1, h / 0.6, 1], v: 0.25 };
        if (i % 3 === 2) b.t(g.te(0.36 + R() * 0.12), cols[i % cols.length], o);
        else b.s(g.te(0.34 + R() * 0.14), cols[i % cols.length], o);
      }
      b.g(g.te(0.12), '#ffffff', { p: [0, 3.3, 0], s: [1, 3.2, 1] }).g(g.te(0.08), '#f3ecff', { p: [0.55, 1.9, 0.2], s: [1, 3, 1], r: [0.3, 0, -0.3] });
      return b.done();
    };
    const cluster = (cols, seed) => {
      const b = new T.P(), R = kit.rnd(seed);
      b.s(g.ce(0.5), '#958ea3', { p: [0, 0.05, 0], s: [1.4, 0.4, 1.4], j: 0.15 });
      for (let i = 0; i < 5; i++) {
        const an = i * 1.3 + R(), rr = i ? 0.25 + R() * 0.25 : 0, h = i ? 0.6 + R() * 0.6 : 1.3;
        b.s(g.te(0.18 + R() * 0.06), cols[i % cols.length], { p: [Math.cos(an) * rr, h * 0.45, Math.sin(an) * rr], r: [Math.sin(an) * 0.4, 0, -Math.cos(an) * 0.4], s: [1, h / 0.32, 1], v: 0.2 });
      }
      return b.g(g.te(0.07), '#ffffff', { p: [0, 1.1, 0], s: [1, 3, 1] }).done();
    };
    const puff = (main, light, seed) => {
      const b = new T.P(), R = kit.rnd(seed);
      b.s(g.J(0.16, 0.26, 2.2, 5), '#6b4a35', { p: [0, 1.1, 0], r: [0.04, 0, -0.05] }).s(g.J(0.07, 0.1, 1, 4), '#6b4a35', { p: [0.35, 2, 0.1], r: [0, 0, -0.7] });
      b.s(g.GA(1.35, 1), main, { p: [0, 3, 0], s: [1, 0.9, 1], j: 0.12 });
      b.s(g.GA(0.85, 1), light, { p: [0.95, 2.6, 0.3], j: 0.08 }).s(g.GA(0.8, 1), main, { p: [-0.8, 2.5, -0.4], j: 0.08 }).s(g.GA(0.6, 1), light, { p: [0.1, 3.9, 0.4], j: 0.06 });
      for (let i = 0; i < 4; i++) { const an = R() * 6.28; b.g(g.GA(0.08, 0), '#fff3f8', { p: [Math.cos(an) * 1.2, 2.6 + R() * 1.2, Math.sin(an) * 1.2] }); }
      return b.done();
    };
    const boat = (hull, flag) => {
      const b = new T.P();
      b.s(g.W(1.3, 0.55, 3), hull, { p: [0, 0.15, 0], j: 0.02 }).s(g.NA(0.75, 1.1, 4), hull, { p: [0, 0.15, 2], r: [Math.PI / 2, Math.PI / 4, 0], s: [1, 1, 0.55] });
      b.s(g.W(1.15, 0.08, 2.7), '#c9a36b', { p: [0, 0.44, 0.1] }).s(g.W(1.36, 0.1, 3.05), '#f3ead7', { p: [0, 0.42, 0] });
      b.s(g.J(0.06, 0.08, 4, 5), '#6b4a35', { p: [0, 2.4, 0.3] }).s(g.J(0.04, 0.04, 2, 4), '#6b4a35', { p: [0, 1.05, -0.55], r: [Math.PI / 2, 0, 0] });
      // sails: self-lit like the game's windows, so they stay bright white from every side
      b.g(g.NA(1.2, 3.2, 3), '#f7f2e8', { p: [0, 2.35, -0.35], s: [0.05, 1, 0.75] }).g(g.NA(0.7, 2.2, 3), '#efe8da', { p: [0, 1.9, 1.2], s: [0.05, 1, 0.6], r: [0.2, 0, 0] });
      b.s(g.W(0.04, 0.32, 0.6), flag, { p: [0, 4.3, 0.05] });
      b.g(g.GA(0.1, 0), '#ffcf5a', { p: [0, 0.8, -1.3] });
      return b.done();
    };
    return {
      spires: [spire(['#b89cf0', '#9b7be0', '#d9c8ff', '#7d5fc9'], 11), spire(['#c7a6ff', '#a78bfa', '#e8dcff', '#8b6fd6'], 12), spire(['#a98ff0', '#d2b8ff', '#8a6cf0', '#f0e6ff'], 13)],
      clusters: [cluster(['#a78bfa', '#c7a6ff', '#e8dcff'], 21), cluster(['#5fd3d0', '#9ff0e8', '#b89cf0'], 22), cluster(['#ff9fd0', '#c7a6ff', '#ffd6ec'], 23)],
      puffs: [puff('#ff8fbf', '#ffc4dc', 31), puff('#ff6fae', '#ff9fd0', 32), puff('#ffb3d1', '#ffe0ee', 33), puff('#d98cff', '#f0c8ff', 34)],
      boats: [boat('#c94f5c', '#ff8fbf'), boat('#3f7fc9', '#ff6fae'), boat('#f3ead7', '#ff8fbf'), boat('#3fb6a8', '#ffb3d1')],
    };
  }

  // ------------------------------------------------------------------ where things may stand
  function keepOut(a) {
    const L = a.L || {}, pts = [], segs = [];
    const add = (p, r) => p && pts.push([p[0], p[1], r]);
    add(L.start, 18); add(L.hub, 22); add(L.landing, 16);
    for (const d of Object.values(L.doors || {})) add(d, 10);
    for (const f of L.floating || []) add(f, 16);
    for (const s of L.paths || []) if (s[0] && s[1]) segs.push(s);
    const isle = window.__isle?.st?.spot; if (isle) { add([isle.x, isle.z], 20); add(isle.dock, 9); }
    for (const t of a.W.targets || []) if (t.pos) add([t.pos.x, t.pos.z], t.kind === 'landmark' ? Math.min(14, t.r || 8) : 4.5);
    for (const c of a.W.lm?.colliders || []) add([c.x, c.z], (c.r || 1) + 1.5);
    const segD = (x, z, [[ax, az], [bx, bz]]) => { const dx = bx - ax, dz = bz - az, l = dx * dx + dz * dz || 1, k = kit.clamp(((x - ax) * dx + (z - az) * dz) / l, 0, 1); return Math.hypot(x - ax - dx * k, z - az - dz * k); };
    return (x, z, pad = 0) => pts.every(([px, pz, r]) => Math.hypot(px - x, pz - z) > r + pad) && segs.every((s) => segD(x, z, s) > 5 + pad);
  }

  // instanced placement: items = [{x,z,y,s,yaw,v}] split by variant and by map tile, so far tiles are skipped
  function plant(T, scene, variants, items, tag) {
    const tmp = new T.Group(), out = [], a = kit.A(), WW = a.W.g?.WW || 640, WH = a.W.g?.WH || 1120;
    const TX = Math.max(1, Math.round(WW / 480)), TZ = Math.max(1, Math.round(WH / 480));
    const groups = {};
    for (const it of items) {
      const tx = Math.min(TX - 1, Math.max(0, Math.floor((it.x / WW + 0.5) * TX))), tz = Math.min(TZ - 1, Math.max(0, Math.floor((it.z / WH + 0.5) * TZ)));
      (groups[it.v + ':' + tx + ',' + tz] ||= []).push(it);
    }
    for (const key in groups) {
      const mine = groups[key], meshes = T.Pe(variants[+key.split(':')[0]], scene, mine.length);
      mine.forEach((it, i) => {
        tmp.position.set(it.x, it.y, it.z); tmp.rotation.set(it.tx || 0, it.yaw, it.tz || 0); tmp.scale.setScalar(it.s); tmp.updateMatrix();
        for (const m of meshes) m.setMatrixAt(i, tmp.matrix);
      });
      for (const m of meshes) { m.instanceMatrix.needsUpdate = true; m.computeBoundingSphere(); m.name = 'dress-' + tag; out.push(m); }
    }
    return out;
  }

  // ------------------------------------------------------------------ build
  let built = null;
  function build(a) {
    if (built || a.W.id !== 'region') return;
    const T = kit.T(), sc = a.W.scene, H = a.h, Z = T.zone, ok = keepOut(a), M = models(T);
    const q = (a.xA?.quality === 'low' ? 0.65 : 1) * kit.mob, R = kit.rnd(4242);
    const slope = (x, z) => Math.max(Math.abs(H(x + 1.5, z) - H(x - 1.5, z)), Math.abs(H(x, z + 1.5) - H(x, z - 1.5))) / 3;
    const ground = (x, z, sink) => H(x, z) - sink;

    // lavender crystal spires: the crest and the southwest teeth
    const spires = [];
    for (const p of T.scatter([2, 7], Math.round(70 * q), 7101, 9, ([x, z]) => H(x, z) > 1.2 && slope(x, z) < 1.4 && ok(x, z, 2))) {
      const s = 0.9 + R() * 1.5, lean = 0.12 * (R() - 0.5);
      spires.push({ x: p[0], z: p[1], y: ground(p[0], p[1], 0.35 * s), s, yaw: R() * 6.28, v: (R() * 3) | 0, tx: lean, tz: -lean });
      // a few small shards at its feet
      for (let k = 0; k < 2; k++) { const an = R() * 6.28, d = 2.2 * s + R() * 1.6, x = p[0] + Math.cos(an) * d, zz = p[1] + Math.sin(an) * d; if (H(x, zz) > 0.8 && ok(x, zz)) spires.push({ x, z: zz, y: ground(x, zz, 0.15), s: 0.35 + R() * 0.3, yaw: R() * 6.28, v: (R() * 3) | 0, small: 1 }); }
    }
    // small clusters: plains, river country, isles and the west lobe
    const clusters = [];
    for (const p of T.scatter([9, 10, 6, 4], Math.round(110 * q), 7202, 7, ([x, z]) => H(x, z) > 0.6 && slope(x, z) < 1 && ok(x, z))) {
      const zn = Z(p[0], p[1]);
      clusters.push({ x: p[0], z: p[1], y: ground(p[0], p[1], 0.08), s: 0.8 + R() * 0.9, yaw: R() * 6.28, v: zn === 6 ? 1 + ((R() * 2) | 0) : zn === 9 ? (R() < 0.5 ? 0 : 2) : (R() * 3) | 0 });
    }
    // pink puffball groves
    const puffs = [];
    for (const c of T.scatter([8, 10, 4, 3], Math.round(30 * q), 7303, 26, ([x, z]) => H(x, z) > 0.8 && ok(x, z, 6))) {
      const n = 4 + ((R() * 5) | 0), main = (R() * 4) | 0, before = puffs.length;
      for (let k = 0; k < n; k++) {
        const an = R() * 6.28, d = k ? 3 + R() * 7 : 0, x = c[0] + Math.cos(an) * d, z = c[1] + Math.sin(an) * d;
        if (H(x, z) < 0.6 || slope(x, z) > 1.1 || !ok(x, z)) continue;
        if (puffs.some((t) => Math.hypot(t.x - x, t.z - z) < 2.6)) continue;
        puffs.push({ x, z, y: ground(x, z, 0.1), s: 0.75 + R() * 0.6, yaw: R() * 6.28, v: R() < 0.7 ? main : (R() * 4) | 0 });
      }
      if (puffs.length - before >= 3) dress.groves.push([c[0], c[1], puffs.length - before]);
    }
    const meshes = [
      ...plant(T, sc, M.spires, spires, 'spires'),
      ...plant(T, sc, M.clusters, clusters, 'clusters'),
      ...plant(T, sc, M.puffs, puffs, 'puffs'),
    ];
    // big spires block the way, like rocks do
    const col = a.W.lm?.colliders;
    for (const sp of spires) if (!sp.small) { col?.push({ x: sp.x, z: sp.z, r: 1.1 * sp.s }); dress.spires.push(sp); }

    // sailboats: open water, each sailing a slow loop that stays off the shore
    const W2 = a.W.g?.WW || 640, H2 = a.W.g?.WH || 1120, boats = [];
    const clear = (x, z, r) => { for (let j = 0; j < 12; j++) { const b = (j / 12) * 6.283; if (H(x + Math.cos(b) * r, z + Math.sin(b) * r) > -1.2) return false; } return H(x, z) < -3; };
    for (let tries = 0; tries < 4000 && boats.length < Math.round(12 * q); tries++) {
      const x = (R() - 0.5) * W2 * 0.96, z = (R() - 0.5) * H2 * 0.96;
      if (!clear(x, z, 7) || !ok(x, z, 6) || boats.some((o) => Math.hypot(o.cx - x, o.cz - z) < 60)) continue;
      let rad = 0;
      for (const r of [26, 18, 12, 7]) { let fine = true; for (let j = 0; j < 16 && fine; j++) { const b = (j / 16) * 6.283; if (!clear(x + Math.cos(b) * r, z + Math.sin(b) * r, 5)) fine = false; } if (fine) { rad = r; break; } }
      const grp = new T.Group(); T.Pe(M.boats[boats.length % 4], grp); grp.scale.setScalar(1.5 + R() * 0.4); sc.add(grp);
      boats.push({ grp, cx: x, cz: z, rad, ph: R() * 6.28, sp: (0.018 + R() * 0.012) * (R() < 0.5 ? -1 : 1) });
    }
    dress.boats = boats;
    dress.counts = { spires: spires.length, clusters: clusters.length, puffs: puffs.length, boats: boats.length };
    built = { meshes, boats };
  }

  kit.frame((dt, t, a) => {
    if (!built || a.W.id !== 'region') return;
    for (const b of built.boats) {
      const an = b.ph + t * b.sp * (b.rad ? 26 / b.rad : 0), x = b.cx + Math.cos(an) * b.rad, z = b.cz + Math.sin(an) * b.rad;
      b.grp.position.set(x, -0.15 + Math.sin(t * 1.4 + b.ph) * 0.1, z);
      b.grp.rotation.set(Math.sin(t * 1.1 + b.ph) * 0.04, b.rad ? -an + (b.sp > 0 ? 0 : Math.PI) : b.ph + Math.sin(t * 0.2) * 0.3, Math.sin(t * 1.3 + b.ph * 2) * 0.06);
    }
  });

  // standing among the spires lifts your sense of wonder
  let lastHum = -99;
  kit.on('tick', ({ a, dh }) => {
    if (!built || a.W.id !== 'region' || a.P.y < -0.4) return;
    const near = dress.spires.some((s) => Math.hypot(s.x - a.P.x, s.z - a.P.z) < 3 + 2 * s.s);
    if (!near) return;
    life.need('wonder', 12 * (dh || 0));
    const now = a.day * 24 + a.hour;
    if (now - lastHum > 3) {
      if (lastHum < 0) kit.toast('<b>Humming crystals</b><span>The lavender spires ring faintly when you stand close. Wonder rises. A game proposal.</span>');
      lastHum = now; life.addMoodlet('crystals');
    }
  });

  kit.ready((a) => build(a));
  kit.on('world', () => build(kit.A()));
})();
