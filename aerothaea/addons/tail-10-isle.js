
/* ISLE add-on: the Stacked Isle, a home base for you and your team. A rock pillar in the water near where you start,
   with coloured rooms stacked on top, a beach, stairs and a rope lift from the shore. Everything here is a game proposal. */
(() => {
  'use strict';
  const kit = window.__fcKit, life = window.__life, team = window.__team, { $, esc } = kit;
  const S = kit.store('aerothaea-slice-one-isle-v1', { spot: null, harvest: -1, view: -1, comfort: -99, seen: false, welcomed: false, room: 'team' });
  const st = S.st;
  if (kit.grew !== 1) { st.spot = null; S.save(); }
  const isle = (window.__isle = { st });
  const absNow = () => { const a = kit.A(); return a.day * 24 + a.hour; };

  // ------------------------------------------------------------------ where it stands: open water near the start, a shore for the dock
  function findSpot(a) {
    const L = a.L || {}, base = L.landing || L.start || [a.P.x, a.P.z], H = a.h;
    const far = (x, z) => (L.floating || []).every((f) => Math.hypot(f[0] - x, f[1] - z) > 30);
    for (let r = 18; r <= 110; r += 4) {
      for (let k = 0; k < 28; k++) {
        const an = (k / 28) * 6.283 + r * 0.13, x = base[0] + Math.cos(an) * r, z = base[1] + Math.sin(an) * r;
        if (H(x, z) > -2.5 || !far(x, z)) continue;
        let ok = true;
        for (let j = 0; j < 16 && ok; j++) { const b = (j / 16) * 6.283; if (H(x + Math.cos(b) * 12.5, z + Math.sin(b) * 12.5) > -0.5) ok = false; }
        if (!ok) continue;
        let dock = null;
        for (let d = 14; d < 30 && !dock; d += 1) for (let j = 0; j < 36; j++) {
          const b = (j / 36) * 6.283, dx = x + Math.cos(b) * d, dz = z + Math.sin(b) * d, h = H(dx, dz);
          if (h > 0.6 && h < 3.5 && H(dx + Math.cos(b) * 3, dz + Math.sin(b) * 3) > 0.3) { dock = [dx, dz]; break; }
        }
        if (dock) return { x, z, dock };
      }
    }
    return null;
  }
  const spotOk = (a, s) => s && a.h(s.x, s.z) < -1.5 && a.h(s.dock[0], s.dock[1]) > 0.4;

  // ------------------------------------------------------------------ the model
  const TOP = 11.8;
  function buildIsle(a, spot) {
    const T = kit.T(), g = T.geo, b = new T.P(), R = kit.rnd(77);
    const box = (w, h, d, col, x, y, z, j = 0.03) => b.s(g.W(w, h, d), col, { p: [x, y, z], j });
    // rock pillar, beach and shallows
    b.s(g.J(12, 12.6, 0.7, 16), '#efd9a7', { p: [0, -0.15, 0], j: 0.06 });
    b.s(g.J(12.8, 13.6, 0.4, 16), '#7fd3c8', { p: [0, -0.35, 0], j: 0.04 });
    b.s(g.J(8.2, 9.4, 3.2, 9), '#8d8696', { p: [0, 1.4, 0], j: 0.18 });
    b.s(g.J(6.6, 8, 4.4, 9), '#9a93a5', { p: [0, 5, 0], r: [0, 0.3, 0], j: 0.22 });
    b.s(g.J(7.1, 6.4, 4, 9), '#8d8696', { p: [0, 9.4, 0], r: [0, 0.6, 0], j: 0.2 });
    b.s(g.J(7.2, 7.2, 0.5, 9), '#5fae4a', { p: [0, TOP - 0.15, 0], r: [0, 0.6, 0], j: 0.05 });
    for (let i = 0; i < 14; i++) { const an = R() * 6.28, y = 1 + R() * 9.5, rr = y < 3 ? 8.6 : y < 7 ? 7.1 : 6.9; b.s(g.ce(0.6 + R() * 0.7), i % 3 ? '#a49dab' : '#7d7590', { p: [Math.cos(an) * rr, y, Math.sin(an) * rr], j: 0.1 }); }
    for (let i = 0; i < 10; i++) { const an = R() * 6.28; b.s(g.GA(0.5 + R() * 0.5, 0), '#4f9e45', { p: [Math.cos(an) * 6.9, TOP - 0.5 - R() * 1.5, Math.sin(an) * 6.9], s: [1.4, 0.6, 1.4] }); }
    // stairs winding up from the beach
    for (let i = 0; i < 44; i++) {
      const an = 2.2 + i * 0.13, y = 0.25 + i * (TOP - 0.3) / 44, rr = (y < 3 ? 9.6 : y < 7.2 ? 8.4 : 7.6) - 0.1;
      b.s(g.W(1.5, 0.22, 0.62), i % 2 ? '#c9a36b' : '#b58d5a', { p: [Math.cos(an) * rr, y, Math.sin(an) * rr], r: [0, -an, 0], j: 0.02 });
      if (i % 4 === 0) b.s(g.J(0.05, 0.05, 1, 4), '#6b4a35', { p: [Math.cos(an) * (rr + 0.7), y + 0.5, Math.sin(an) * (rr + 0.7)] });
    }
    // beach huts, boats and a parasol
    [[0.6, '#ff8fa0', '#fff3d6'], [1.5, '#4fa8e0', '#f3ead7'], [3.9, '#f6c445', '#ff6a3d'], [5.1, '#7fcf6a', '#ffffff']].forEach(([an, c, roof]) => {
      const x = Math.cos(an) * 10.6, z = Math.sin(an) * 10.6;
      b.s(g.W(1.6, 1.4, 1.4), c, { p: [x, 0.9, z], r: [0, -an, 0], j: 0.04 }).s(g.NA(1.3, 1, 4), roof, { p: [x, 2.1, z], r: [0, -an + 0.785, 0] }).s(g.W(0.5, 0.8, 0.06), '#17141f', { p: [x + Math.cos(an) * 0.71, 0.75, z + Math.sin(an) * 0.71], r: [0, -an + Math.PI / 2, 0] });
    });
    [[2.7, '#c94f5c'], [4.6, '#3fb6a8']].forEach(([an, c]) => { const x = Math.cos(an) * 12.6, z = Math.sin(an) * 12.6; b.s(g.W(0.9, 0.35, 2.2), c, { p: [x, 0, z], r: [0, -an + 0.4, 0], j: 0.04 }).s(g.W(0.7, 0.1, 0.4), '#f3ead7', { p: [x, 0.2, z], r: [0, -an + 0.4, 0] }); });
    b.s(g.J(0.05, 0.05, 2.4, 4), '#f3ead7', { p: [-3, 1.3, 10.4] }).s(g.NA(1.4, 0.6, 8), '#ff6a3d', { p: [-3, 2.6, 10.4] });
    // the stacked rooms on top (local +z faces the dock)
    const rooms = [
      { c: '#f6c445', w: 4.4, h: 3, d: 3.8, x: -1.6, y: 0, z: 0.6 },      // kitchen
      { c: '#3fb6a8', w: 3.8, h: 2.6, d: 3.4, x: 2.4, y: 0, z: 1.2 },     // team room
      { c: '#f08a3c', w: 2.8, h: 2.2, d: 2.6, x: 0.4, y: 0, z: -2.8 },    // store
      { c: '#4f8fe0', w: 3.6, h: 2.6, d: 3.2, x: -1.2, y: 3, z: 0.2 },    // bunk room
      { c: '#ff8fb1', w: 2.8, h: 2.2, d: 2.6, x: 2.2, y: 2.6, z: 0.9 },   // mirror
      { c: '#7fcf6a', w: 3, h: 2.2, d: 2.8, x: -0.6, y: 5.6, z: -0.2 },   // roof garden
      { c: '#b89cf0', w: 1.9, h: 1.8, d: 1.9, x: 2.5, y: 4.8, z: 1.3 },   // attic
    ];
    for (const r of rooms) {
      const y0 = TOP + r.y + r.h / 2;
      box(r.w, r.h, r.d, r.c, r.x, y0, r.z, 0.05);
      const dark = '#' + new T.Color(r.c).offsetHSL(0, 0, -0.18).getHexString();
      box(r.w + 0.3, 0.22, r.d + 0.3, dark, r.x, TOP + r.y + r.h + 0.08, r.z);
      // windows on all four faces
      for (const [fx, fz, len] of [[0, 1, r.w], [0, -1, r.w], [1, 0, r.d], [-1, 0, r.d]]) {
        const n = Math.max(1, Math.floor(len / 1.25));
        for (let i = 0; i < n; i++) {
          const off = (i - (n - 1) / 2) * (len / n), wy = y0 + 0.15;
          const px = r.x + fx * (r.w / 2 + 0.03) + (fz ? off : 0), pz = r.z + fz * (r.d / 2 + 0.03) + (fx ? off : 0);
          const ww = fz ? [0.5, 0.62, 0.05] : [0.05, 0.62, 0.5], fr = fz ? [0.66, 0.78, 0.04] : [0.04, 0.78, 0.66];
          b.s(g.W(...fr), '#17141f', { p: [px, wy, pz] }).g(g.W(...ww), (i + r.w) % 3 < 1 ? '#ffd27a' : '#ffe9b0', { p: [px + fx * 0.02, wy, pz + fz * 0.02] });
        }
      }
      // a door, balconies and drainpipes
      if (r.y === 0) b.s(g.W(0.7, 1.3, 0.06), '#6b4a35', { p: [r.x - r.w / 4, TOP + 0.65, r.z + r.d / 2 + 0.04] });
      if (r.y > 0) {
        box(r.w * 0.7, 0.12, 0.8, '#f3ead7', r.x, TOP + r.y + 0.06, r.z + r.d / 2 + 0.4);
        for (let k = 0; k < 5; k++) b.s(g.J(0.03, 0.03, 0.5, 3), '#17141f', { p: [r.x - r.w * 0.33 + (k * r.w * 0.66) / 4, TOP + r.y + 0.35, r.z + r.d / 2 + 0.78] });
        box(r.w * 0.7, 0.05, 0.05, '#17141f', r.x, TOP + r.y + 0.6, r.z + r.d / 2 + 0.78);
        b.s(g.J(0.05, 0.05, 1.1, 4), '#6b4a35', { p: [r.x + r.w * 0.3, TOP + r.y - 0.45, r.z + r.d / 2 + 0.5], r: [0.6, 0, 0] });
      }
      b.s(g.J(0.08, 0.08, r.h + 0.4, 5), '#9aa3ad', { p: [r.x + r.w / 2 + 0.1, TOP + r.y + r.h / 2, r.z - r.d / 3] });
    }
    // lookout tower
    b.s(g.J(0.85, 0.95, 2.6, 7), '#f3ead7', { p: [-0.6, TOP + 7.8 + 1.3, -0.2], j: 0.03 }).s(g.NA(1.35, 1.5, 7), '#c94f5c', { p: [-0.6, TOP + 7.8 + 3.35, -0.2] })
      .s(g.J(0.03, 0.03, 1.2, 3), '#17141f', { p: [-0.6, TOP + 7.8 + 4.6, -0.2] }).s(g.W(0.6, 0.35, 0.04), '#ffd23f', { p: [-0.3, TOP + 7.8 + 5, -0.2] });
    b.g(g.J(0.55, 0.55, 0.5, 7), '#ffe9b0', { p: [-0.6, TOP + 7.8 + 1.9, -0.2] });
    // the lift's top station
    box(2, 0.25, 2, '#c9a36b', 0, TOP + 0.1, 5.6);
    b.s(g.J(0.14, 0.18, 3, 5), '#6b4a35', { p: [-0.8, TOP + 1.5, 5.6] }).s(g.J(0.14, 0.18, 3, 5), '#6b4a35', { p: [0.8, TOP + 1.5, 5.6] });
    box(2, 0.25, 0.3, '#6b4a35', 0, TOP + 3, 5.6).s(g.re ? g.re(0.35, 0.08, 5, 10) : g.GA(0.3, 0), '#9aa3ad', { p: [0, TOP + 2.7, 5.6] });
    // puffball trees, flowers, struts and washing lines
    const puff = (x, y, z, s, col) => { b.s(g.J(0.1 * s, 0.14 * s, 1.4 * s, 5), '#6b4a35', { p: [x, y + 0.7 * s, z] }).s(g.GA(0.8 * s, 1), col, { p: [x, y + 1.7 * s, z], j: 0.08 }).s(g.GA(0.5 * s, 1), col, { p: [x + 0.5 * s, y + 1.3 * s, z + 0.2 * s], j: 0.06 }); };
    puff(4.4, TOP, -2.4, 1.1, '#ff9fc0'); puff(-4.8, TOP, -1.2, 1.2, '#ffb36b'); puff(-4.2, TOP, 3.4, 0.9, '#b89cf0'); puff(4.6, TOP, 3.8, 0.8, '#7fcf6a');
    puff(-1.6, TOP + 7.8, 1.1, 0.6, '#ff9fc0'); puff(0.6, TOP + 7.8, -1.2, 0.55, '#7fcf6a'); puff(2.5, TOP + 6.6, 1.3, 0.45, '#ffb36b');
    puff(7.5, 0.1, -7.6, 1.3, '#7fcf6a'); puff(-8.4, 0.1, 6.4, 1.2, '#ff9fc0'); puff(-9.6, 0.1, -4.2, 1.1, '#ffb36b');
    for (let i = 0; i < 18; i++) { const an = R() * 6.28, rr = 2 + R() * 4.5; b.g(g.GA(0.09, 0), ['#ff8fb1', '#ffd23f', '#ffffff', '#c2a8f0'][i % 4], { p: [Math.cos(an) * rr, TOP + 0.25, Math.sin(an) * rr] }); }
    [[3.6, 0.6], [-4.2, -0.6]].forEach(([x, z]) => b.s(g.J(0.07, 0.07, 3.2, 4), '#6b4a35', { p: [x, TOP + 1.2, z], r: [0, 0, x > 0 ? 0.55 : -0.55] }));
    box(4.2, 0.03, 0.03, '#17141f', 0.4, TOP + 5.4, 2.5);
    ['#ff6a3d', '#4fa8e0', '#ffd23f', '#ff8fb1', '#ffffff'].forEach((c, i) => box(0.4, 0.5, 0.04, c, -1.3 + i * 0.85, TOP + 5.1, 2.5, 0.01));
    const lantY = TOP + 2.9;
    box(4.4, 0.03, 0.03, '#17141f', 0.4, lantY + 0.4, 3.1);
    for (let i = 0; i < 6; i++) b.g(g.GA(0.13, 0), i % 2 ? '#ffcf5a' : '#ff9f6a', { p: [-1.6 + i * 0.8, lantY + 0.15, 3.1] });
    const grp = new T.Group(); T.Pe(b.done(), grp);
    grp.position.set(spot.x, 0, spot.z);
    grp.rotation.y = Math.atan2(spot.dock[0] - spot.x, spot.dock[1] - spot.z);
    return grp;
  }
  function buildDock(a, spot) {
    const T = kit.T(), g = T.geo, b = new T.P(), y = a.h(spot.dock[0], spot.dock[1]);
    b.s(g.W(3.2, 0.3, 4.6), '#c9a36b', { p: [0, 0.25, -1.2], j: 0.03 });
    for (const [x, z] of [[-1.4, 0.8], [1.4, 0.8], [-1.4, -3.2], [1.4, -3.2]]) b.s(g.J(0.14, 0.16, 2.4, 5), '#6b4a35', { p: [x, -0.8, z] });
    b.s(g.J(0.28, 0.36, 8, 6), '#6b4a35', { p: [0, 4, 0.4] }).s(g.W(2.2, 0.3, 0.3), '#6b4a35', { p: [0, 7.9, 0.4] }).s(g.re ? g.re(0.35, 0.08, 5, 10) : g.GA(0.3, 0), '#9aa3ad', { p: [0, 7.6, 0.4] });
    b.s(g.J(0.06, 0.06, 1.6, 4), '#6b4a35', { p: [1.6, 0.8, 1.6] }).s(g.W(1.3, 0.6, 0.08), '#ffd23f', { p: [1.6, 1.6, 1.62] }).s(g.W(1, 0.06, 0.1), '#17141f', { p: [1.6, 1.62, 1.68] });
    b.g(g.GA(0.18, 0), '#ffcf5a', { p: [-1.5, 1.6, 1.4] }).s(g.J(0.04, 0.04, 1.5, 4), '#17141f', { p: [-1.5, 0.75, 1.4] });
    const grp = new T.Group(); T.Pe(b.done(), grp);
    grp.position.set(spot.dock[0], y, spot.dock[1]);
    grp.rotation.y = Math.atan2(spot.x - spot.dock[0], spot.z - spot.dock[1]) + Math.PI;
    return { grp, y };
  }
  let model = null;
  function place(a) {
    if (a.W.id !== 'region' || model) return;
    if (!spotOk(a, st.spot)) { st.spot = findSpot(a); S.save(); }
    const spot = st.spot; if (!spot) return;
    const T = kit.T(), sc = a.W.scene;
    const body = buildIsle(a, spot), dock = buildDock(a, spot);
    sc.add(body, dock.grp);
    a.W.lm?.colliders?.push({ x: spot.x, z: spot.z, r: 13.2 });
    // the cable between the dock post and the top station
    const yaw = body.rotation.y, top = new T.Vec3(spot.x + Math.sin(yaw) * 5.6, TOP + 2.75, spot.z + Math.cos(yaw) * 5.6);
    const bot = new T.Vec3(spot.dock[0], dock.y + 7.65, spot.dock[1]);
    const len = top.distanceTo(bot);
    const mat = new T.Lambert({ color: '#2a2433' });
    const cable = new T.Group(); const cm = new T.Mesh(new T.Cyl(0.05, 0.05, len, 4), mat); cm.rotation.x = Math.PI / 2; cable.add(cm);
    cable.position.copy(top).lerp(bot, 0.5); cable.lookAt(top); sc.add(cable);
    // the gondola
    const gb = new T.P();
    gb.s(T.geo.W(1.4, 1.1, 1.2), '#f2c84b', { p: [0, -1.7, 0], j: 0.03 }).s(T.geo.W(1.6, 0.18, 1.4), '#c94f5c', { p: [0, -1.06, 0] })
      .s(T.geo.J(0.04, 0.04, 1, 3), '#17141f', { p: [0, -0.55, 0] }).g(T.geo.W(0.9, 0.45, 1.25), '#ffe9b0', { p: [0, -1.6, 0] });
    const gondola = new T.Group(); T.Pe(gb.done(), gondola); gondola.rotation.y = yaw; sc.add(gondola);
    const glow = new T.PointLight('#ffcf7a', 0, 26, 1.3); glow.position.set(spot.x, TOP + 6, spot.z); sc.add(glow);
    model = { body, dock, cable, gondola, top, bot, glow, spot };
  }
  kit.frame((dt, t, a) => {
    if (!model) return;
    const k = (1 - Math.cos(t * 0.22)) / 2, p = model.gondola.position;
    p.copy(model.bot).lerp(model.top, k); p.y -= Math.sin(k * Math.PI) * 0.8;
    model.gondola.rotation.z = Math.sin(t * 1.3) * 0.04;
    model.glow.intensity = kit.night(a.hour) ? 3 : 0;
  });

  // ------------------------------------------------------------------ being near it
  const nearDock = () => { const a = kit.A(); return !!(model && a.W.id === 'region' && Math.hypot(a.P.x - model.spot.dock[0], a.P.z - model.spot.dock[1]) < 5.5); };
  isle.near = () => !sheet.hidden || nearDock();
  life.context(() => (nearDock() ? { label: 'Ride the lift to the Stacked Isle', icon: 'lift', pri: 3.5, act: () => isle.open() } : null));
  kit.on('tick', ({ a }) => {
    if (!model || st.seen || a.W.id !== 'region') return;
    if (Math.hypot(a.P.x - model.spot.x, a.P.z - model.spot.z) < 48) {
      st.seen = true; S.save();
      kit.toast('<b>The Stacked Isle</b><span>A home for you and your team. Ride the lift from the dock (F).</span>');
    }
  });

  // ------------------------------------------------------------------ the home sheet: a cutaway of the rooms
  const ROOMS = {
    lookout: { name: 'Lookout', desc: 'A telescope at the very top, pointed at the whole region.' },
    garden: { name: 'Roof garden', desc: 'Planters of berries, mint and roots. Something is ripe every morning.' },
    bunk: { name: 'Bunk room', desc: 'Two bunks under a round window. The best sleep on the coast.' },
    mirror: { name: 'Mirror', desc: 'A tall old mirror. Look into it to change who you are: your traits.' },
    kitchen: { name: 'Kitchen', desc: 'A real stove, a shelf of jars and a window over the sea.' },
    team: { name: 'Team room', desc: 'Cushions, a rug and room for every friend you make. Choose who comes with you.' },
  };
  const sheet = document.createElement('section');
  sheet.id = 'isle'; sheet.hidden = true; sheet.dataset.fcModal = ''; sheet.setAttribute('aria-label', 'The Stacked Isle');
  sheet.innerHTML = `<div class="isle-wrap"><div class="isle-art"><h2>${kit.icon('isle')} The Stacked Isle</h2><svg id="isleSvg" viewBox="0 0 540 640" role="img" aria-label="Cutaway of the Stacked Isle"></svg><p class="note">Pick a room.</p></div>
    <div class="isle-room" id="isleRoom"></div><button class="fc-close" aria-label="Leave the Isle">×</button></div>
    <p class="meet-foot">A game proposal: the Stacked Isle is not in your register.</p>`;
  document.body.appendChild(sheet);
  sheet.querySelector('.fc-close').onclick = () => (sheet.hidden = true);

  function svgArt() {
    const a = kit.A(), night = kit.night(a.hour), mates = team.all().slice(0, 4);
    const sky = night ? ['#1a1c40', '#3a3470'] : kit.dusk(a.hour) ? ['#5d4f9e', '#ffb08a'] : ['#8fd3ff', '#e8f6ff'];
    const room = (id, x, y, w, h, col, inner) => `<g class="room ${st.room === id ? 'sel' : ''}" data-room="${id}" tabindex="0" role="button" aria-label="${ROOMS[id].name}">
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${col}" stroke="#17141f" stroke-width="3"/>
      <rect x="${x + 9}" y="${y + 9}" width="${w - 18}" height="${h - 16}" rx="2" fill="${night ? '#ffe9b8' : '#fff7e6'}" stroke="#17141f" stroke-width="2"/>${inner}
      <g class="tag"><rect x="${x + w / 2 - 44}" y="${y + h - 4}" width="88" height="20" rx="3" fill="#fffdf7" stroke="#17141f" stroke-width="2"/><text x="${x + w / 2}" y="${y + h + 11}" text-anchor="middle">${ROOMS[id].name}</text></g></g>`;
    const puff = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0v-24" stroke="#6b4a35" stroke-width="5"/><circle cx="0" cy="-36" r="18" fill="${c}" stroke="#17141f" stroke-width="2.5"/><circle cx="-12" cy="-26" r="11" fill="${c}" stroke="#17141f" stroke-width="2.5"/><circle cx="13" cy="-28" r="12" fill="${c}" stroke="#17141f" stroke-width="2.5"/></g>`;
    const thumbs = mates.map((m, i) => { const th = kit.T().thumb(m.sp); return th ? `<image href="${th}" x="${292 + i * 33}" y="${388 - (i % 2) * 6}" width="44" height="44"/>` : ''; }).join('');
    return `<defs><linearGradient id="isky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs>
      <rect width="540" height="640" fill="url(#isky)"/>
      ${night ? Array.from({ length: 30 }, (_, i) => { const R = kit.rnd(i * 31); return `<circle cx="${R() * 540}" cy="${R() * 300}" r="${1 + R() * 1.6}" fill="#fff8d6"/>`; }).join('') : '<g fill="#fff" stroke="#17141f" stroke-width="2.5" opacity=".9"><path d="M40 96c0-14 20-21 30-10 5-12 28-12 31 4 16-2 21 18 5 21H47c-11 0-14-11-7-15z"/><path d="M420 50c0-11 16-16 23-8 4-10 22-10 25 3 12-1 16 13 4 16h-46c-8 0-11-8-6-11z"/></g>'}
      <path d="M0 586 Q135 570 270 586 T540 584 V640 H0z" fill="#3fa7c9" stroke="#17141f" stroke-width="2.5"/>
      <path d="M20 606q12-7 24 0t24 0M380 616q12-7 24 0t24 0M200 624q12-7 24 0t24 0" fill="none" stroke="#e8f8ff" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M58 596 Q270 566 482 596 L470 610 Q270 584 70 610z" fill="#efd9a7" stroke="#17141f" stroke-width="2.5"/>
      <path d="M128 600 L146 540 L134 492 L154 446 L386 446 L406 492 L394 540 L412 600z" fill="#8d8696" stroke="#17141f" stroke-width="3" stroke-linejoin="round"/>
      <path d="M160 500l18 8M352 520l-22 6M200 560l16-6M300 478l20 10" stroke="#5f586d" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M150 446 Q270 432 390 446 L392 458 Q270 444 148 458z" fill="#5fae4a" stroke="#17141f" stroke-width="2.5"/>
      <path d="M392 540 l18 -10 M398 520 l18 -10 M402 500 l18 -10 M398 480 l18 -10 M392 462 l18 -10" stroke="#b58d5a" stroke-width="6" stroke-linecap="round"/>
      ${puff(92, 600, 0.9, '#ff9fc0')}${puff(470, 604, 1, '#7fcf6a')}
      <path d="M86 602 h26 v-18 l-13 -12 l-13 12z" fill="#4fa8e0" stroke="#17141f" stroke-width="2.5" transform="translate(320 0)"/>
      <line x1="530" y1="590" x2="420" y2="360" stroke="#2a2433" stroke-width="3"/>
      <g transform="translate(470 470)"><line x1="0" y1="-8" x2="0" y2="4" stroke="#17141f" stroke-width="2"/><rect x="-14" y="4" width="28" height="22" rx="3" fill="#f2c84b" stroke="#17141f" stroke-width="2.5"/><rect x="-9" y="9" width="18" height="9" fill="#ffe9b0" stroke="#17141f" stroke-width="1.5"/></g>
      ${room('kitchen', 112, 340, 160, 104, '#f6c445', `<rect x="128" y="380" width="44" height="50" fill="#3a3040" stroke="#17141f" stroke-width="2"/><rect x="134" y="386" width="32" height="8" fill="#ff6a3d"/><path d="M140 372c-4-8 4-10 0-18M152 372c-4-8 4-10 0-18" stroke="#9aa3ad" stroke-width="2" fill="none"/><rect x="136" y="368" width="28" height="12" rx="3" fill="#9aa3ad" stroke="#17141f" stroke-width="2"/><path d="M186 362h70" stroke="#6b4a35" stroke-width="4"/><rect x="190" y="348" width="10" height="14" fill="#e8384f" stroke="#17141f" stroke-width="1.5"/><rect x="206" y="350" width="10" height="12" fill="#2f9d6f" stroke="#17141f" stroke-width="1.5"/><rect x="222" y="346" width="10" height="16" fill="#f2a93b" stroke="#17141f" stroke-width="1.5"/><rect x="190" y="400" width="66" height="8" fill="#b58d5a" stroke="#17141f" stroke-width="2"/><path d="M196 408v22M250 408v22" stroke="#17141f" stroke-width="3"/>`)}
      ${room('team', 282, 350, 156, 94, '#3fb6a8', `<ellipse cx="360" cy="428" rx="62" ry="10" fill="#ff8fb1" stroke="#17141f" stroke-width="2"/><circle cx="300" cy="420" r="9" fill="#f6c445" stroke="#17141f" stroke-width="2"/><circle cx="420" cy="420" r="9" fill="#b89cf0" stroke="#17141f" stroke-width="2"/>${thumbs || '<text x="360" y="402" text-anchor="middle" class="soft">room for six</text>'}`)}
      ${room('bunk', 132, 250, 146, 88, '#4f8fe0', `<rect x="146" y="268" width="62" height="16" fill="#c94f5c" stroke="#17141f" stroke-width="2"/><rect x="146" y="300" width="62" height="16" fill="#3fb6a8" stroke="#17141f" stroke-width="2"/><path d="M146 284v44M208 268v60" stroke="#6b4a35" stroke-width="3"/><path d="M216 272v56M230 272v56M216 286h14M216 300h14M216 314h14" stroke="#6b4a35" stroke-width="2.5"/><circle cx="252" cy="288" r="14" fill="${night ? '#2d2a5a' : '#bfe7ff'}" stroke="#17141f" stroke-width="2.5"/>${night ? '<path d="M256 280a8 8 0 1 0 0 14a6 6 0 1 1 0-14z" fill="#fff3b0"/>' : ''}`)}
      ${room('mirror', 288, 256, 116, 76, '#ff8fb1', `<g transform="translate(0 -12)"><ellipse cx="330" cy="302" rx="16" ry="24" fill="#cfeef0" stroke="#6b4a35" stroke-width="5"/><path d="M322 292l10-8M326 304l12-10" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/><path d="M372 330v-36M362 296h20" stroke="#6b4a35" stroke-width="3"/><circle cx="384" cy="318" r="8" fill="#7fcf6a" stroke="#17141f" stroke-width="2"/></g>`)}
      <path d="M288 350 h116" stroke="#17141f" stroke-width="2"/><path d="M296 356 v-6 M316 356 v-6 M336 356 v-6 M356 356 v-6 M376 356 v-6 M396 356 v-6" stroke="#17141f" stroke-width="2"/>
      ${room('garden', 166, 168, 158, 74, '#7fcf6a', `<rect x="180" y="210" width="40" height="18" fill="#b58d5a" stroke="#17141f" stroke-width="2"/><rect x="230" y="210" width="40" height="18" fill="#b58d5a" stroke="#17141f" stroke-width="2"/><rect x="280" y="210" width="30" height="18" fill="#b58d5a" stroke="#17141f" stroke-width="2"/><circle cx="190" cy="204" r="7" fill="#4f9e45" stroke="#17141f" stroke-width="1.5"/><circle cx="208" cy="202" r="8" fill="#4f9e45" stroke="#17141f" stroke-width="1.5"/><circle cx="200" cy="200" r="3" fill="#e8384f"/><circle cx="212" cy="198" r="3" fill="#e8384f"/><path d="M240 210c0-12 6-16 10-20M258 210c0-10-4-14-8-18" stroke="#2f9d6f" stroke-width="3" fill="none"/><circle cx="294" cy="202" r="8" fill="#9fe3dc" stroke="#17141f" stroke-width="1.5"/>`)}
      ${puff(160, 250, 0.7, '#ffb36b')}${puff(336, 238, 0.6, '#ff9fc0')}${puff(184, 170, 0.5, '#b89cf0')}
      ${room('lookout', 212, 66, 70, 96, '#f3ead7', `<circle cx="247" cy="100" r="14" fill="${night ? '#2d2a5a' : '#bfe7ff'}" stroke="#17141f" stroke-width="2.5"/><path d="M232 136l26-12M246 130l-6 18M246 130l8 18" stroke="#17141f" stroke-width="3" stroke-linecap="round"/><rect x="250" y="118" width="16" height="9" rx="3" fill="#9aa3ad" stroke="#17141f" stroke-width="2" transform="rotate(-24 258 122)"/>`)}
      <path d="M204 68 L247 26 L290 68z" fill="#c94f5c" stroke="#17141f" stroke-width="3" stroke-linejoin="round"/><path d="M247 26v-16" stroke="#17141f" stroke-width="2"/><path d="M248 10h18l-4 5 4 5h-18z" fill="#ffd23f" stroke="#17141f" stroke-width="1.5"/>
      <path d="M278 262 Q320 274 362 262" fill="none" stroke="#17141f" stroke-width="1.5"/>${[0, 1, 2, 3, 4].map((i) => `<circle cx="${286 + i * 18}" cy="${266 + Math.sin((i / 4) * Math.PI) * 6}" r="4.5" fill="#ffcf5a" stroke="#17141f" stroke-width="1.5"/>`).join('')}`;
  }
  function roomHtml(id) {
    const a = kit.A(), R = ROOMS[id];
    let h = `<h3>${esc(R.name)}</h3><p class="lead">${esc(R.desc)}</p>`;
    if (id === 'bunk') {
      h += `<div class="fc-actions"><button data-do="rest">${kit.icon('energy')}<b>Rest an hour</b><small>Energy and comfort, a little more than at camp</small></button>
        <button data-do="sleep" ${life.canSleep() ? '' : 'disabled'}>${kit.icon('mood')}<b>Sleep until morning</b><small>${life.canSleep() ? 'Wake rested at dawn' : 'After 18:00'}</small></button></div>`;
    } else if (id === 'kitchen') {
      h += life.recipeHtml(true) + life.foodHtml();
    } else if (id === 'team') {
      h += `<p class="note">Your team: ${team.size()} of ${life.teamSlots()}. Friends waiting here: ${team.st.box.length}.</p><div class="mates">${team.st.members.map((m) => team.mateCard(m, 'team')).join('')}${team.st.box.map((m) => team.mateCard(m, 'box')).join('')}</div>`;
      if (!team.all().length) h += '<p class="note">No friends yet. Walk up to a creature you have sketched and press F.</p>';
    } else if (id === 'mirror') {
      const T = life.data.TRAITS, have = life.st.traits;
      h += `<p class="note">Choose up to three (${have.length} of 3).</p><div class="traits">${T.map((t) => `<button class="trait ${have.includes(t.id) ? 'on' : ''}" data-trait="${t.id}" ${!have.includes(t.id) && have.length >= 3 ? 'disabled' : ''}><b>${esc(t.name)}</b><small>${esc(t.desc)}</small></button>`).join('')}</div>`;
    } else if (id === 'garden') {
      h += st.harvest === a.day ? '<p class="note">You picked everything ripe today. Come back tomorrow.</p>' : `<button class="fc-btn" data-do="harvest">${kit.icon('foraging')} Harvest today’s crop</button>`;
    } else if (id === 'lookout') {
      h += st.view === a.day ? `<p class="note">${esc(st.viewText || 'You have looked out today. The view will be different tomorrow.')}</p>` : `<button class="fc-btn" data-do="view">${kit.icon('wonder')} Look through the telescope</button>`;
    }
    return h;
  }
  function render() {
    if (sheet.hidden) return;
    $('#isleSvg').innerHTML = svgArt();
    const box = $('#isleRoom'), top = box.scrollTop;
    box.innerHTML = roomHtml(st.room); box.scrollTop = top;
  }
  isle.refresh = render;
  isle.open = () => {
    life.closePanel();
    kit.openModal('#isle');
    if (absNow() - st.comfort >= 1) { st.comfort = absNow(); life.need('comfort', 20); life.addMoodlet('home'); }
    S.save(); render();
  };
  sheet.addEventListener('click', (e) => {
    const r = e.target.closest('[data-room]'); if (r) { st.room = r.dataset.room; S.saveSoon(); render(); return; }
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    const a = kit.A();
    if (b.dataset.cook) { life.cook(b.dataset.cook); render(); return; }
    if (b.dataset.eat) { life.eat(b.dataset.eat); render(); return; }
    if (b.dataset.trait) {
      const t = life.st.traits, id = b.dataset.trait;
      life.st.traits = t.includes(id) ? t.filter((x) => x !== id) : t.length < 3 ? [...t, id] : t;
      life.save(); render(); life.renderPanel(); return;
    }
    if (b.closest('[data-uid]')) { team.onTeamClick(e, b); render(); return; }
    const d = b.dataset.do;
    if (d === 'rest') { life.rest(1, true); setTimeout(render, 1000); }
    if (d === 'sleep') { life.sleep(true); sheet.hidden = true; }
    if (d === 'harvest') {
      st.harvest = a.day; const got = {};
      const pool = ['berries', 'berries', 'mint', 'root', 'capmush'];
      for (let i = 0; i < 3; i++) { const it = pool[Math.floor(Math.random() * pool.length)]; got[it] = (got[it] || 0) + 1; }
      if (Math.random() < 0.35) got.honey = 1;
      for (const [k, n] of Object.entries(got)) life.item(k, n);
      life.xp('foraging', 20); life.need('fun', 5); S.save();
      kit.toast(`<b>Roof garden harvest</b><span>${Object.entries(got).map(([k, n]) => `${life.data.ITEMS[k].name} ×${n}`).join(', ')}</span>`);
      render();
    }
    if (d === 'view') {
      st.view = a.day;
      const reg = a.WORLDS.region, P = model ? { x: model.spot.x, z: model.spot.z } : a.P;
      const missing = new Map();
      for (const t of reg.targets || []) if (t.id && !a.xA.found[t.id] && t.pos) { const dd = Math.hypot(t.pos.x - P.x, t.pos.z - P.z); if (!missing.has(t.id) || missing.get(t.id).d > dd) missing.set(t.id, { d: dd, t }); }
      const near = [...missing.values()].sort((x, y) => x.d - y.d)[0];
      const dirs = ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'];
      let text = missing.size ? `Through the glass you count ${missing.size} things in the region that aren’t in your notebook yet.` : 'Through the glass you can see the whole region, and every bit of it is in your notebook.';
      if (near) { const an = Math.atan2(near.t.pos.x - P.x, -(near.t.pos.z - P.z)); text += ` The nearest is to the ${dirs[((Math.round(an / (Math.PI / 4)) % 8) + 8) % 8]}, about ${Math.round(near.d / 5) * 5} paces off.`; }
      st.viewText = text; S.save();
      life.addMoodlet('view'); life.need('wonder', 30); life.need('fun', 8); life.xp('wayfinding', 40);
      render();
    }
  });
  sheet.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('[data-room]')) { e.preventDefault(); e.target.closest('[data-room]').dispatchEvent(new MouseEvent('click', { bubbles: true })); } });
  kit.key('Escape', () => { if (!sheet.hidden) { sheet.hidden = true; return true; } });

  // ------------------------------------------------------------------ the map: a gold dot for the Isle, and forage once you know the land
  function decorate() {
    const a = kit.A(), pins = $('#mapPins');
    if (!a || $('#map').hidden || pins.querySelector('.isl') || a.W.id !== 'region') return;
    const g = a.W.g, pct = (x, z) => `left:${((x / g.WW + 0.5) * 100).toFixed(2)}%;top:${((z / g.WH + 0.5) * 100).toFixed(2)}%`;
    let html = '';
    if (life.level('wayfinding') >= 5) for (const s of life.spots()) if (s.m.visible) html += `<i class="isl isl-forage" style="${pct(s.x, s.z)}" title="${esc(life.data.ITEMS[s.item].name)}"></i>`;
    if (st.spot) html += `<button class="dot go isl isl-home" data-x="${st.spot.dock[0]}" data-z="${st.spot.dock[1]}" style="${pct(st.spot.x, st.spot.z)}" title="Travel to the Stacked Isle" aria-label="Travel to the Stacked Isle"></button>`;
    if (!html) return;
    const me = pins.querySelector('.me');
    pins.insertAdjacentHTML('afterbegin', html);
    if (me) pins.appendChild(me);
    const cap = $('#mapCap'); if (cap && !cap.textContent.includes('Stacked Isle')) cap.textContent += ' The gold house is the Stacked Isle, your home.' + (life.level('wayfinding') >= 5 ? ' Teal specks are food to gather.' : '');
  }
  new MutationObserver(decorate).observe($('#mapPins'), { childList: true });

  // ------------------------------------------------------------------ boot
  kit.ready((a) => {
    if (a.W.id === 'region') place(a);
    if (!st.welcomed) {
      st.welcomed = true; S.save();
      setTimeout(() => kit.toast('<b>New: your naturalist</b><span>Needs, mood, skills and traits (P). Press F to camp, gather and befriend creatures you have sketched.</span>'), 2500);
      setTimeout(() => kit.toast('<b>New: the Stacked Isle</b><span>A home for you and your team. Follow the gold house on your map.</span>'), 9000);
    }
  });
  kit.on('world', () => place(kit.A()));
})();
