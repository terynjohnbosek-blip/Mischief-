
/* TEAM add-on: befriend the creatures you have sketched, keep a team that follows you, and grow your bond with each one.
   No fighting: a meeting is about trust and patience. Everything here is a game proposal. */
(() => {
  'use strict';
  const kit = window.__fcKit, life = window.__life, { $, esc, clamp } = kit;
  const S = kit.store('aerothaea-slice-one-team-v1', { members: [], box: [], hints: {}, cool: {}, wild: [], next: 1, befriended: {}, walk: 0 });
  const st = S.st;
  if (kit.grew !== 1) { st.wild = []; S.save(); }
  const team = (window.__team = { st, save: S.save });
  const absNow = () => { const a = kit.A(); return a ? a.day * 24 + a.hour : 0; };
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const ITEMS = life.data.ITEMS;

  // ------------------------------------------------------------------ what each kind of creature is like
  const FOODS = ['berries', 'root', 'capmush', 'kelp', 'honey', 'mint'];
  const FAV = { vezhrakel: 'mint', eshvaur: 'kelp', pellivrix: 'berries', drovethrak: 'kelp', thaelvori: 'kelp', zorveltu: 'root', kravosh: 'root', oruvane: 'capmush', cathedral: 'berries', lanternlung: 'capmush', rootwaddle: 'capmush', gloomflutter: 'honey' };
  const ABIL_FIX = { lanternlung: 'lantern', eshvaur: 'lookout', gloomflutter: 'lookout', oruvane: 'lookout', pellivrix: 'spry', drovethrak: 'paddler', thaelvori: 'paddler', shatterfin: 'paddler', zorveltu: 'steady', rootwaddle: 'steady', vezhrakel: 'forager', kravosh: 'forager', cathedral: 'calm' };
  const ABILITIES = {
    lantern: { name: 'Lantern', desc: 'Glows after dark, so night never feels dark.', col: '#ffcf5a' },
    lookout: { name: 'Lookout', desc: 'Spots things you haven’t found yet. They glint gold nearby.', col: '#f5b82e' },
    spry: { name: 'Spry', desc: 'You walk faster together.', col: '#7fcf4f' },
    paddler: { name: 'Paddler', desc: 'You swim faster together.', col: '#3fb2e0' },
    steady: { name: 'Steady', desc: 'Walking tires you less.', col: '#c9a36b' },
    forager: { name: 'Forager', desc: 'Sniffs out food while you walk.', col: '#e8384f' },
    calm: { name: 'Calm', desc: 'Wild creatures trust you sooner and stay longer.', col: '#9a7cf0' },
  };
  const TEMPS = {
    shy: { name: 'Shy', desc: 'Easily startled. Likes calm and gifts.', aff: { quiet: 2, food: 1.5, hum: 1, mimic: -0.5, play: -0.8, sketch: 0.6, introduce: 0.8 } },
    playful: { name: 'Playful', desc: 'Full of beans. Likes games and copying.', aff: { quiet: -0.4, food: 1, hum: 0.8, mimic: 1.6, play: 2, sketch: 0.5, introduce: 1.4 } },
    airy: { name: 'Airy', desc: 'Head in the clouds. Likes music.', aff: { quiet: 0.6, food: 1.2, hum: 2, mimic: 0.4, play: 0.5, sketch: 1, introduce: 0.6 } },
    still: { name: 'Still', desc: 'Slow and patient. Likes quiet company.', aff: { quiet: 1.6, food: 1.2, hum: 1.4, mimic: 0.3, play: -0.6, sketch: 0.8, introduce: 0.5 } },
    curious: { name: 'Curious', desc: 'Into everything. Likes new things to look at.', aff: { quiet: 0.5, food: 1, hum: 0.8, mimic: 1, play: 1, sketch: 2, introduce: 1.2 } },
  };
  const infoCache = {};
  team.info = (id) => {
    if (infoCache[id]) return infoCache[id];
    const e = kit.A().Wt[id] || { id, name: id };
    const hop = !!(e.hopper || e.jumper);
    const temp = e.flyer ? 'airy' : hop ? 'playful' : (e.skittish || 0) >= 0.7 ? 'shy' : (e.speed ?? 1) <= 0.8 ? 'still' : 'curious';
    const ability = ABIL_FIX[id] || (e.flyer ? 'lookout' : hop ? 'spry' : temp === 'shy' ? 'calm' : temp === 'still' ? 'steady' : 'forager');
    return (infoCache[id] = { id, name: e.name || id, temp, ability, food: FAV[id] || FOODS[kit.hash(id) % 6], flyer: e.flyer, hop, size: e.size || 1, world: e.world || 'region' });
  };
  team.ABILITIES = ABILITIES; team.TEMPS = TEMPS;
  const hint = (sp) => (st.hints[sp] ||= { a: {}, temp: false, food: false });
  const knowsTemp = (sp) => hint(sp).temp || life.level('naturalist') >= 3 || !!st.befriended[sp];
  const knowsFood = (sp) => hint(sp).food || life.level('naturalist') >= 5;
  team.knowsTemp = knowsTemp; team.knowsFood = knowsFood;

  // ------------------------------------------------------------------ members, levels, bond
  const xpNeed = (l) => Math.round(40 * Math.pow(l, 1.4));
  const strength = (m) => 0.5 + 0.05 * m.lvl + 0.002 * m.bond;
  const nick = (m) => m.nick || team.info(m.sp).name;
  team.nick = nick; team.strength = strength; team.xpNeed = xpNeed;
  team.size = () => st.members.length;
  team.befriendedCount = () => st.members.length + st.box.length;
  team.all = () => [...st.members, ...st.box];
  team.get = (uid) => team.all().find((m) => m.uid === uid);
  const active = (ab) => st.members.filter((m) => team.info(m.sp).ability === ab);
  team.best = (ab) => active(ab).reduce((b, m) => Math.max(b, strength(m)), 0);
  team.mult = (k) => (k === 'energy' && team.best('steady') ? Math.max(0.5, 1 - 0.3 * team.best('steady')) : 1);
  life.lantern = () => active('lantern').length > 0;
  kit.mod((k, v) => {
    if (k === 'walk') { const s = team.best('spry'); return s ? v * (1 + 0.08 * s) : v; }
    if (k === 'swim') { const s = team.best('paddler'); return s ? v * (1 + 0.22 * s) : v; }
    return v;
  });
  const BOND = [[80, 'Inseparable'], [50, 'Close friends'], [20, 'Friends'], [0, 'New friend']];
  team.bondName = (b) => BOND.find(([at]) => b >= at)[1];
  function memory(m, text) {
    const a = kit.A(); m.mem = [{ d: a.day, t: text }, ...(m.mem || [])].slice(0, 10);
  }
  function giveXp(m, n) {
    if (m.lvl >= 10 || n <= 0) return;
    m.xp += n;
    while (m.lvl < 10 && m.xp >= xpNeed(m.lvl)) {
      m.xp -= xpNeed(m.lvl); m.lvl++; memory(m, `Grew to level ${m.lvl}`);
      kit.toast(`<b>${esc(nick(m))} → level ${m.lvl}</b><span>${esc(ABILITIES[team.info(m.sp).ability].name)} grows stronger.</span>`);
      const f = fol.find((x) => x.uid === m.uid); if (f) kit.burst({ x: f.x, y: f.y + 1, z: f.z }, 'gold', 8);
    }
    S.saveSoon(); life.refresh();
  }
  function bondUp(m, n) { m.bond = clamp(m.bond + n * (life.hasTrait('animals') ? 1.25 : 1), 0, 100); S.saveSoon(); life.refresh(); }
  team.xpAll = (n) => st.members.forEach((m) => giveXp(m, n));
  team.pet = (m) => {
    const a = kit.A();
    if (m.lastPet === a.day) return false;
    m.lastPet = a.day; bondUp(m, 8); giveXp(m, 5); life.need('fun', 6); life.need('social', 5);
    if (Math.random() < 0.3 || !m.mem?.length) memory(m, 'A good scratch behind the ears');
    const f = fol.find((x) => x.uid === m.uid); if (f) { kit.burst({ x: f.x, y: f.y + 0.9, z: f.z }, 'hearts', 5); f.joy = 1; }
    kit.toast(`<b>You pet ${esc(nick(m))}</b><span>Bond +8 · ${esc(team.bondName(m.bond))}</span>`);
    return true;
  };
  team.feed = (m, food) => {
    if (!life.count(food)) return false;
    const fav = food === team.info(m.sp).food || food === 'cakes';
    life.item(food, -1); bondUp(m, fav ? 12 : 6); giveXp(m, fav ? 10 : 4);
    if (fav) { hint(m.sp).food = true; memory(m, `Loved the ${ITEMS[food].name.toLowerCase()}`); }
    const f = fol.find((x) => x.uid === m.uid); if (f) kit.burst({ x: f.x, y: f.y + 0.9, z: f.z }, fav ? 'hearts' : 'teal', fav ? 6 : 3);
    kit.toast(`<b>${esc(nick(m))} eats the ${esc(ITEMS[food].name.toLowerCase())}</b><span>${fav ? 'Its favourite! Bond +12' : 'Bond +6'}</span>`);
    return true;
  };
  team.onSleep = () => { st.members.forEach((m) => { giveXp(m, 10); bondUp(m, 3); }); };
  team.campSit = () => { st.members.forEach((m) => { bondUp(m, 4); if (Math.random() < 0.5) memory(m, 'Sat by the fire with you'); }); kit.burst(campPos(), 'hearts', 4); };
  const campPos = () => { const c = life.st.camp, a = kit.A(); return c ? { x: c.x, y: c.y + 1.2, z: c.z } : { x: a.P.x, y: a.P.y + 1.5, z: a.P.z }; };
  team.toBox = (uid) => { const i = st.members.findIndex((m) => m.uid === uid); if (i < 0) return; st.box.push(...st.members.splice(i, 1)); rebuild(); S.save(); life.refresh(); };
  team.fromBox = (uid) => {
    if (st.members.length >= life.teamSlots()) { kit.toast(`<b>Your team is full</b><span>Send someone to the Isle first.</span>`); return false; }
    const i = st.box.findIndex((m) => m.uid === uid); if (i < 0) return false;
    st.members.push(...st.box.splice(i, 1)); rebuild(); S.save(); life.refresh(); return true;
  };

  // ------------------------------------------------------------------ walking together: xp, bond, foraging, lookout
  let lastMoveT = 0, forageAcc = 0;
  kit.on('tick', ({ moved, a }) => {
    if (moved) lastMoveT = performance.now();
    if (!st.members.length || !moved) return;
    st.walk += moved;
    if (st.walk >= 10) { const n = Math.floor(st.walk / 10); st.walk -= n * 10; st.members.forEach((m) => { m.paces = (m.paces || 0) + n * 10; giveXp(m, n); if (m.paces % 300 < n * 10) bondUp(m, 1); }); }
    const fs = team.best('forager');
    if (fs && !a.P.swim) {
      forageAcc += moved;
      if (forageAcc > 90) {
        forageAcc = 0;
        if (Math.random() < fs * 0.5) {
          const m = active('forager').sort((x, y) => strength(y) - strength(x))[0];
          const z = a.W.id === 'region' ? kit.T().zone(a.P.x, a.P.z) : 0;
          const pool = z === 2 ? ['mint', 'mint', 'root'] : z === 3 || z === 8 ? ['capmush', 'berries', 'honey'] : z === 9 ? ['root', 'root', 'kelp'] : z === 10 ? ['berries', 'root'] : a.h(a.P.x, a.P.z) < 1.2 ? ['kelp', 'root'] : ['berries', 'root', 'capmush'];
          const it = pool[Math.floor(Math.random() * pool.length)];
          life.item(it, 1); giveXp(m, 3);
          const f = fol.find((x) => x.uid === m.uid); if (f) { kit.burst({ x: f.x, y: f.y + 0.8, z: f.z }, 'teal', 5); f.joy = 1; }
          kit.toast(`<b>${esc(nick(m))} found ${esc(ITEMS[it].name.toLowerCase())}</b><span>Forager: into your satchel.</span>`);
        }
      }
    }
  });
  const glinted = {};
  setInterval(() => {
    const s = team.best('lookout'), a = kit.A(); if (!s || !a?.W || kit.modalOpen()) return;
    const R = 16 + 12 * s, now = performance.now(), P = a.P;
    const near = [];
    for (const t of a.W.targets || []) {
      if (!t.id || a.xA.found[t.id] || !t.pos) continue;
      if (t.c && !t.c.outer.visible) continue;
      const d = Math.hypot(t.pos.x - P.x, t.pos.z - P.z);
      if (d < R && d > t.r * 0.8 && !(glinted[t.id + t.pos.x] > now)) near.push([d, t]);
    }
    near.sort((x, y) => x[0] - y[0]).slice(0, 3).forEach(([, t]) => {
      glinted[t.id + t.pos.x] = now + 9000;
      kit.burst({ x: t.pos.x, y: t.pos.y + 0.6, z: t.pos.z }, 'gold', 4);
    });
  }, 3500);

  kit.on('found', (id) => {
    if (!st.members.length) return;
    team.xpAll(15);
    fol.forEach((f) => { f.joy = 1; });
    if (kit.A().Wt[id]?.cat === 'Creatures') st.members.forEach((m) => { if (Math.random() < 0.35) memory(m, `Watched you sketch the ${kit.A().Wt[id].name}`); });
  });

  // ------------------------------------------------------------------ followers in the world
  const fol = [];
  const trail = [];
  function seedTrail() {
    const a = kit.A(), P = a.P, yaw = P.yaw || 0; trail.length = 0;
    for (let k = 0; k < 40; k++) trail.push([P.x - Math.sin(yaw) * k * 0.5, P.z - Math.cos(yaw) * k * 0.5]);
  }
  function trailPoint(dist) {
    const P = kit.A().P; let px = P.x, pz = P.z, acc = 0;
    for (const [x, z] of trail) {
      const seg = Math.hypot(x - px, z - pz);
      if (acc + seg >= dist) { const k = (dist - acc) / (seg || 1); return [px + (x - px) * k, pz + (z - pz) * k]; }
      acc += seg; px = x; pz = z;
    }
    return [px, pz];
  }
  function makeFollower(m, i) {
    const a = kit.A(), T = kit.T(), info = team.info(m.sp);
    const g = T.model(m.sp);
    const sc = info.size * 1.15 * 0.78; g.outer.scale.setScalar(sc);
    const shadow = new T.Mesh(new T.Circle(0.55, 10), T.ot.shadow); shadow.rotation.x = -Math.PI / 2; shadow.renderOrder = 1;
    let light = null;
    if (info.ability === 'lantern') { light = new T.PointLight('#ffcf7a', 0, 11, 1.6); light.position.y = 1; g.outer.add(light); }
    const [x, z] = trailPoint(1.9 + i * 1.7);
    const f = { uid: m.uid, m, info, g, shadow, light, x, z, y: a.h(x, z), yaw: a.P.yaw || 0, ph: Math.random() * 9, joy: 0, emote: 8 + Math.random() * 20 };
    a.W.scene.add(g.outer, shadow);
    return f;
  }
  function rebuild() {
    const a = kit.A(); if (!a?.W) return;
    for (const f of fol) { f.g.outer.parent?.remove(f.g.outer); f.shadow.parent?.remove(f.shadow); f.shadow.geometry.dispose(); }
    fol.length = 0;
    if (trail.length < 5) seedTrail();
    st.members.forEach((m, i) => fol.push(makeFollower(m, i)));
    renderStrip();
  }
  team.rebuild = rebuild;
  team.followers = () => fol;
  const lerpAng = (a, b, k) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * Math.min(1, k);
  kit.frame((dt, t, a) => {
    if (!fol.length || !a.W) return;
    const P = a.P, head = trail[0];
    if (!head || Math.hypot(P.x - head[0], P.z - head[1]) > 0.45) { trail.unshift([P.x, P.z]); if (trail.length > 90) trail.pop(); }
    if (head && Math.hypot(P.x - head[0], P.z - head[1]) > 30) seedTrail();
    const night = kit.night(a.hour);
    fol.forEach((f, i) => {
      const [wx, wz] = trailPoint(2 + i * 1.75);
      const dx = wx - f.x, dz = wz - f.z, d = Math.hypot(dx, dz);
      if (d > 35) { f.x = wx; f.z = wz; }
      else if (d > 0.04) {
        const step = Math.min(d, Math.min(d * 3.4, 17) * dt);
        f.x += (dx / d) * step; f.z += (dz / d) * step;
      }
      const moving = d > 0.18;
      f.yaw = lerpAng(f.yaw, moving ? Math.atan2(dx, dz) : Math.atan2(P.x - f.x, P.z - f.z), dt * (moving ? 9 : 2.5));
      f.ph += dt * (moving ? 11 : 2.2);
      const gy = a.h(f.x, f.z), water = gy < -0.15;
      let y = gy;
      if (f.info.flyer) y = Math.max(gy, 0) + 2.1 + Math.sin(t * 2 + i) * 0.3;
      else if (water) y = -0.4 + Math.sin(t * 2.2 + i) * 0.06;
      else if (f.info.hop) y = gy + (moving ? Math.abs(Math.sin(f.ph * 0.55)) * 0.75 : 0);
      else y = gy + (moving ? Math.abs(Math.sin(f.ph)) * 0.08 : 0);
      if (f.joy > 0) { f.joy = Math.max(0, f.joy - dt * 0.9); y += Math.abs(Math.sin(f.joy * Math.PI * 3)) * 0.6 * f.joy; }
      f.y = y;
      f.g.outer.position.set(f.x, y, f.z); f.g.outer.rotation.y = f.yaw;
      f.g.inner.rotation.z = moving && !f.info.flyer ? Math.sin(f.ph) * 0.07 : 0;
      f.g.inner.rotation.x = f.info.hop && moving ? Math.sin(f.ph * 0.55) * 0.25 : 0;
      if (f.g.wl) { const fl = f.info.id === 'eshvaur' ? Math.sin(t * 3 + i) * 0.3 : Math.sin(t * 15 + i) * 0.75; f.g.wl.rotation.z = fl; f.g.wr.rotation.z = -fl; }
      f.shadow.visible = !water; f.shadow.position.set(f.x, Math.max(gy, 0) + 0.05, f.z);
      f.shadow.scale.setScalar(f.info.size * (f.info.flyer ? 0.6 : 1));
      if (f.light) f.light.intensity = night ? 1.8 + Math.sin(t * 3) * 0.2 : 0;
      f.emote -= dt;
      if (f.emote <= 0) { f.emote = 25 + Math.random() * 35; if (f.m.bond >= 20 && !moving) kit.burst({ x: f.x, y: y + 1, z: f.z }, f.m.bond >= 50 ? 'hearts' : 'notes', 1); }
    });
  });
  kit.on('world', () => {
    const a = kit.A(); seedTrail();
    for (const f of fol) { a.W.scene.add(f.g.outer, f.shadow); const [x, z] = trailPoint(2); f.x = x; f.z = z; }
    hideWild();
  });

  // the wild individuals you befriended leave their spots
  function hideWild() {
    const a = kit.A(), cs = a.W.creatures || [];
    for (const [w, i] of st.wild) if (w === a.W.id && cs[i]) cs[i].outer.scale.setScalar(0);
  }

  // ------------------------------------------------------------------ F: befriend a creature nearby, or pet a companion
  life.context(() => {
    const a = kit.A(); if (a.P.swim) return null;
    const cs = a.W.creatures || []; let best = null, bd = 7.5, bi = -1;
    cs.forEach((c, i) => {
      if (!c.outer.visible || c.outer.scale.x === 0 || !a.xA.found[c.sp.id]) return;
      const d = Math.hypot(c.x - a.P.x, c.z - a.P.z); if (d < bd) { bd = d; best = c; bi = i; }
    });
    if (!best) return null;
    const name = team.info(best.sp.id).name, cool = st.cool[best.sp.id];
    if (cool && absNow() < cool) return { label: `The ${name} wants space for now`, icon: 'befriending', pri: 0.5, act: () => kit.toast(`<b>Not yet</b><span>The ${esc(name)} needs a while before it will meet you again.</span>`) };
    return { label: `Befriend the ${name}`, icon: 'befriending', pri: 4, act: () => openMeet(best, bi) };
  });
  life.context(() => {
    const a = kit.A(); if (a.P.swim || performance.now() - lastMoveT < 700) return null;
    for (const f of fol) {
      if (f.m.lastPet === a.day) continue;
      if (Math.hypot(f.x - a.P.x, f.z - a.P.z) < 3.4) return { label: `Pet ${nick(f.m)}`, icon: 'befriending', pri: 2, act: () => team.pet(f.m) };
    }
    return null;
  });

  // ------------------------------------------------------------------ the meeting screen
  const ACTS = [
    { id: 'quiet', name: 'Sit quietly', icon: 'quiet', lvl: 1 },
    { id: 'food', name: 'Offer food', icon: 'berry', lvl: 1 },
    { id: 'mimic', name: 'Copy its moves', icon: 'mimic', lvl: 1 },
    { id: 'sketch', name: 'Show your sketch', icon: 'sketch', lvl: 1, once: true },
    { id: 'hum', name: 'Hum a tune', icon: 'note', lvl: 2 },
    { id: 'play', name: 'Toss a pine cone', icon: 'cone', lvl: 3 },
    { id: 'introduce', name: 'Introduce a friend', icon: 'team', lvl: 4 },
  ];
  const LINES = {
    quiet: { loves: 'You sit down in the grass and wait. The {n} creeps closer and settles beside you.', likes: 'You sit very still. The {n} watches you with soft eyes.', meh: 'You sit and wait. The {n} looks around, unbothered.', dislikes: 'You sit. The {n} paces, bored of waiting for you.' },
    food: { loves: 'The {n} snatches the {f} and gobbles it up. It wants more!', likes: 'The {n} sniffs the {f}, then eats it carefully.', meh: 'The {n} nibbles the {f} and leaves the rest.', dislikes: 'The {n} turns its nose up at the {f}.' },
    hum: { loves: 'You hum a slow tune. The {n} sways along and joins in.', likes: 'You hum softly. The {n} tilts its head to listen.', meh: 'You hum. The {n} doesn’t seem musical.', dislikes: 'You hum. The {n} flinches at the noise.' },
    mimic: { loves: 'You copy the way the {n} moves. It copies you back, delighted.', likes: 'You mirror the {n}. It looks puzzled, then does it again.', meh: 'You copy the {n}. It just stares.', dislikes: 'You copy the {n}. It backs away, unsure what you are.' },
    play: { loves: 'You toss a pine cone. The {n} pounces on it and brings it back!', likes: 'You toss a pine cone. The {n} bats it around a little.', meh: 'You toss a pine cone. The {n} watches it roll away.', dislikes: 'You toss a pine cone. The {n} startles and scrambles back.' },
    sketch: { loves: 'You show the {n} your sketch of it. It stares, fascinated, and taps the page.', likes: 'You show your sketch. The {n} sniffs the page politely.', meh: 'You show your sketch. The {n} doesn’t recognise itself.', dislikes: 'You hold up the notebook. The {n} doesn’t like the rustling.' },
    introduce: { loves: '{c} steps forward. The {n} greets {c} like an old friend.', likes: '{c} and the {n} sniff each other. They seem to get along.', meh: '{c} says hello. The {n} ignores {c}.', dislikes: '{c} steps forward. The {n} puffs up, wary of strangers.' },
  };
  const CLS = { loves: 'Loves it', likes: 'Likes it', meh: 'Not fussed', dislikes: 'Dislikes it' };
  const classOf = (aff) => (aff >= 1.6 ? 'loves' : aff >= 0.8 ? 'likes' : aff >= 0 ? 'meh' : 'dislikes');
  const leaf = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19C5 10 11 4 20 4c0 9-6 15-15 15zM5 19l8-8" stroke="#17141f" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const heartSvg = '<svg viewBox="0 0 24 22" aria-hidden="true"><path d="M12 20S2.5 14 2.5 7.6A4.6 4.6 0 0 1 12 5a4.6 4.6 0 0 1 9.5 2.6C21.5 14 12 20 12 20z" stroke="#17141f" stroke-width="1.8" stroke-linejoin="round"/></svg>';
  team.hearts = (v, n = 5) => `<span class="hearts" role="img" aria-label="${Math.round(v)} of 100">${Array.from({ length: n }, (_, i) => `<span class="heart"><span class="e">${heartSvg}</span><span class="f" style="width:${clamp((v - i * (100 / n)) / (100 / n), 0, 1) * 100}%">${heartSvg}</span></span>`).join('')}</span>`;

  const meet = document.createElement('section');
  meet.id = 'meet'; meet.hidden = true; meet.dataset.fcModal = ''; meet.setAttribute('aria-label', 'Befriending');
  meet.innerHTML = `<div class="meet-stage"><div class="meet-sky"></div><svg class="meet-hills" viewBox="0 0 1000 420" preserveAspectRatio="none" aria-hidden="true"></svg><canvas id="meetCv"></canvas>
      <div class="meet-card wild"><div class="mc-top"><b id="meetName"></b><span id="meetTemp" class="chip"></span></div><div id="meetTrust"></div><small id="meetTrustN"></small></div>
      <div class="meet-card you"><div class="mc-top"><b id="meetYou"></b><span id="meetMood" class="chip"></span></div><div id="meetPat" class="leaves"></div><small>Patience</small></div>
      <div class="meet-bubble" id="meetBubble" hidden></div></div>
    <div class="meet-panel"><div class="meet-text"><p id="meetLine"></p><small id="meetHint"></small></div><div class="meet-acts" id="meetActs"></div></div>
    <div class="meet-join" id="meetJoin" hidden></div>
    <p class="meet-foot">A game proposal: befriending is not in your register.</p>`;
  document.body.appendChild(meet);

  let E = null, ST = null, raf = 0;
  function stage() {
    if (ST) return ST;
    const T = kit.T(), cv = $('#meetCv');
    const r = new T.Renderer({ canvas: cv, antialias: true, alpha: true });
    r.outputColorSpace = T.srgb; r.setClearColor(0, 0);
    const sc = new T.Scene(), cam = new T.Camera(36, 1, 0.1, 120);
    const hemi = new T.Hemi('#ffffff', '#8a90a8', 2.4), dir = new T.Dir('#ffffff', 2.2); dir.position.set(3, 6, 5);
    sc.add(hemi, dir);
    const warm = new T.PointLight('#ffcf7a', 0, 12, 1.4); warm.position.set(-1.6, 2.2, 3.6); sc.add(warm);
    ST = { r, sc, cam, hemi, dir, warm, pads: {}, W0: [2.4, 0, -2.6], Y0: [-2, 0, 3.4], v: new T.Vec3() };
    return ST;
  }
  function padModel(col, r, seed) {
    const T = kit.T(), g = T.geo, b = new T.P(), R = kit.rnd(seed);
    const dark = '#' + new T.Color(col).offsetHSL(0, 0.02, -0.12).getHexString();
    b.s(g.J(r, r * 0.9, 0.42, 10), col, { p: [0, 0, 0], j: 0.04 }).s(g.J(r * 0.9, r * 0.45, 0.8, 10), '#7d6a56', { p: [0, -0.6, 0], j: 0.07 });
    for (let i = 0; i < 14; i++) { const an = R() * 6.28, d = r * (0.35 + R() * 0.55); b.s(g.NA(0.07, 0.3 + R() * 0.3, 4), dark, { p: [Math.cos(an) * d, 0.32, Math.sin(an) * d], r: [R() * 0.4 - 0.2, 0, R() * 0.4 - 0.2] }); }
    for (let i = 0; i < 4; i++) { const an = R() * 6.28, d = r * (0.6 + R() * 0.3); b.s(g.ce(0.1 + R() * 0.08), '#a49dab', { p: [Math.cos(an) * d, 0.24, Math.sin(an) * d], s: [1, 0.6, 1] }); }
    for (let i = 0; i < 5; i++) {
      const an = R() * 6.28, d = r * (0.5 + R() * 0.4), x = Math.cos(an) * d, z = Math.sin(an) * d;
      b.s(g.J(0.015, 0.02, 0.32, 3), dark, { p: [x, 0.36, z] }).g(g.GA(0.06, 0), ['#ff8fb1', '#ffd23f', '#c2a8f0', '#ffffff', '#7dfff0'][i], { p: [x, 0.54, z] });
    }
    const grp = new T.Group(); T.Pe(b.done(), grp); return grp;
  }
  function padFor(col, r) {
    const key = col + r; if (!ST.pads[key]) ST.pads[key] = padModel(col, r, kit.hash(key));
    return ST.pads[key];
  }
  const WORLD_GROUND = { fabric: '#f5c65a', clay: '#d9734e', artists: '#efe9dc' };
  function groundCol(a, c) {
    if (a.W.id !== 'region') return WORLD_GROUND[a.W.id] || '#9ccc5a';
    const z = kit.T().zone(c.x, c.z), Rc = kit.T().Rc || {};
    if (a.h(c.x, c.z) < 0.6) return '#e8d7a8';
    return Rc[z] || '#9ccc5a';
  }
  function sceneSky(a, col) {
    const L = a.W.look || {}, h = a.hour, night = kit.night(h), dusk = !night && (h > 17.4 || h < 7);
    const top = night ? L.nightTop || '#141633' : dusk ? '#5d4f9e' : L.dayTop || '#7cc4f2';
    const hor = night ? L.nightHor || '#2d2a5a' : dusk ? L.duskHor || '#ff9e7a' : L.dayHor || '#dff3ff';
    $('.meet-sky', meet).style.background = `linear-gradient(${top}, ${hor} 78%)`;
    meet.classList.toggle('night', night);
    const T = kit.T(), c = new T.Color(col), far = '#' + new T.Color(hor).lerp(new T.Color('#6a7fb0'), 0.45).getHexString();
    const mid = '#' + c.clone().lerp(new T.Color(hor), 0.45).getHexString(), near = '#' + c.clone().offsetHSL(0, 0, -0.06).getHexString();
    const tree = (x, y, s, f) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0v-26" stroke="#4a3a2e" stroke-width="5"/><circle cx="0" cy="-40" r="22" fill="${f}" stroke="#17141f" stroke-width="3"/><circle cx="-14" cy="-28" r="13" fill="${f}" stroke="#17141f" stroke-width="3"/><circle cx="14" cy="-30" r="14" fill="${f}" stroke="#17141f" stroke-width="3"/></g>`;
    const puffs = ['#ff9fc0', '#ffb36b', '#b89cf0', '#7fcf6a'];
    $('.meet-hills', meet).innerHTML = `${night ? Array.from({ length: 36 }, (_, i) => { const R = kit.rnd(i * 77); return `<circle cx="${R() * 1000}" cy="${R() * 200}" r="${1 + R() * 1.8}" fill="#fff8d6" opacity="${0.5 + R() * 0.5}"/>`; }).join('') : `<g fill="#fff" opacity=".85" stroke="#17141f" stroke-width="2.5"><path d="M120 92c0-16 22-24 34-12 6-14 32-14 36 4 18-2 24 20 6 24H128c-12 0-16-12-8-16z"/><path d="M700 60c0-12 18-18 26-9 5-11 25-11 28 3 14-1 18 15 5 18h-52c-9 0-12-9-7-12z"/></g>`}
      <path d="M0 250 Q120 170 240 230 T480 210 T720 225 T1000 190 V420 H0z" fill="${far}" stroke="#17141f" stroke-width="2.5" opacity=".9"/>
      <path d="M0 300 Q160 240 330 290 T640 270 T1000 280 V420 H0z" fill="${mid}" stroke="#17141f" stroke-width="2.5"/>
      ${[[90, 292, 0.9], [210, 284, 0.7], [560, 276, 0.8], [800, 280, 1], [930, 286, 0.75]].map(([x, y, s], i) => tree(x, y, s, puffs[i % 4])).join('')}
      <path d="M0 360 Q250 320 520 350 T1000 340 V420 H0z" fill="${near}" stroke="#17141f" stroke-width="2.5"/>`;
    const s = stage();
    s.hemi.intensity = night ? 1.3 : 2.4; s.hemi.color.set(night ? '#a9b4ff' : '#ffffff');
    s.dir.intensity = night ? 0.7 : 2.2; s.dir.color.set(night ? '#c9d0ff' : dusk ? '#ffc29a' : '#ffffff');
    s.warm.intensity = night ? 2.2 : 0;
  }
  function buildStage(a, c) {
    const s = stage(), T = kit.T(), info = E.info;
    for (const o of [...s.sc.children]) if (o.userData.meet) s.sc.remove(o);
    const col = groundCol(a, c);
    sceneSky(a, col);
    const pw = padFor(col, 2.1), py = padFor(col, 1.7);
    pw.position.set(...s.W0); py.position.set(...s.Y0); pw.userData.meet = py.userData.meet = true; s.sc.add(pw, py);
    const w = T.model(info.id); w.outer.scale.setScalar(info.size * 1.15 * 1.55); w.outer.userData.meet = true; s.sc.add(w.outer);
    const you = new T.Group(); T.Pe(T.player(a.xA.look || {}), you); you.scale.setScalar(1.15); you.userData.meet = true; s.sc.add(you);
    const sh = new T.Mesh(new T.Circle(0.7, 12), T.ot.shadow); sh.rotation.x = -Math.PI / 2; sh.userData.meet = true; s.sc.add(sh);
    sh.position.set(s.W0[0], 0.23, s.W0[2]);
    E.s = { w, you, sh, anim: null, yanim: null, proj: null, mate: null, t: 0 };
    const yawW = Math.atan2(s.Y0[0] - s.W0[0], s.Y0[2] - s.W0[2]);
    E.s.yawW = yawW; E.s.yawY = Math.atan2(s.W0[0] - s.Y0[0], s.W0[2] - s.Y0[2]);
  }
  function resize() {
    const s = ST, cv = s.r.domElement, w = cv.clientWidth, h = cv.clientHeight;
    if (!w || !h) return;
    if (cv.width !== Math.round(w * s.r.getPixelRatio()) || cv.height !== Math.round(h * s.r.getPixelRatio())) {
      s.r.setPixelRatio(Math.min(2, devicePixelRatio || 1)); s.r.setSize(w, h, false);
    }
    const asp = w / h; s.cam.aspect = asp;
    const back = asp < 1 ? 15.5 : asp < 1.4 ? 11.5 : 9.5;
    s.cam.fov = asp < 1 ? 46 : 36; s.cam.position.set(0.5, 2.7 + (asp < 1 ? 1.2 : 0), back); s.cam.lookAt(0.4, 1.1, 0); s.cam.updateProjectionMatrix();
  }
  function loop(now) {
    if (meet.hidden || !E) { raf = 0; return; }
    raf = requestAnimationFrame(loop);
    const s = ST, x = E.s, dt = Math.min(0.05, (now - (x.last || now)) / 1000); x.last = now; x.t += dt;
    resize();
    const info = E.info, t = x.t, W0 = s.W0, Y0 = s.Y0;
    // the wild creature
    let wx = W0[0], wz = W0[2], wy = 0.23 + (info.flyer ? 1.5 + Math.sin(t * 2) * 0.18 : Math.sin(t * 2.2) * 0.03), yaw = x.yawW, rz = 0, sy = 1 + Math.sin(t * 2.6) * 0.025;
    const an = x.anim;
    if (an) {
      an.t += dt; const k = Math.min(1, an.t / an.dur);
      if (an.kind === 'likes') wy += Math.abs(Math.sin(k * Math.PI * 2)) * 0.55;
      if (an.kind === 'loves') { wy += Math.abs(Math.sin(k * Math.PI * 3)) * 0.8; yaw += k * Math.PI * 2; }
      if (an.kind === 'meh') yaw += Math.sin(k * Math.PI) * 1.1;
      if (an.kind === 'dislikes') { const b = Math.sin(k * Math.PI); wx += 0.5 * b; wz -= 0.7 * b; rz = Math.sin(k * 40) * 0.18 * (1 - k); }
      if (an.kind === 'leave') { yaw = x.yawW + Math.PI * Math.min(1, k * 3); wx += Math.max(0, k - 0.3) * 9; wz -= Math.max(0, k - 0.3) * 6; wy += Math.abs(Math.sin(k * 14)) * 0.25; }
      if (an.kind === 'join') { const m = Math.min(1, k * 1.2); wx += (Y0[0] + 1.2 - W0[0]) * m * 0.62; wz += (Y0[2] - 0.6 - W0[2]) * m * 0.62; wy += Math.abs(Math.sin(k * Math.PI * 4)) * 0.6 * (1 - k * 0.5); }
      if (k >= 1 && an.kind !== 'leave' && an.kind !== 'join') x.anim = null;
    }
    x.w.outer.position.set(wx, wy, wz); x.w.outer.rotation.set(0, yaw, rz); x.w.inner.scale.set(1, sy, 1);
    if (x.w.wl) { const fl = info.id === 'eshvaur' ? Math.sin(t * 3) * 0.3 : Math.sin(t * 15) * 0.75; x.w.wl.rotation.z = fl; x.w.wr.rotation.z = -fl; }
    x.sh.position.set(wx, 0.23, wz); x.sh.scale.setScalar(info.flyer ? 0.7 : 1);
    // you
    let yy = 0.23 + Math.sin(t * 1.6) * 0.015, yrx = 0, yrz = 0;
    const ya = x.yanim;
    if (ya) {
      ya.t += dt; const k = Math.min(1, ya.t / ya.dur), b = Math.sin(k * Math.PI);
      if (ya.kind === 'quiet') yy -= 0.38 * b;
      if (ya.kind === 'hum') yrz = Math.sin(k * Math.PI * 4) * 0.08;
      if (ya.kind === 'food' || ya.kind === 'play') yrx = 0.22 * b;
      if (ya.kind === 'mimic') yy += Math.abs(Math.sin(k * Math.PI * 2)) * 0.4;
      if (ya.kind === 'sketch') yrx = -0.1 * b;
      if (k >= 1) x.yanim = null;
    }
    x.you.position.set(Y0[0], yy, Y0[2]); x.you.rotation.set(yrx, x.yawY, yrz);
    if (x.book) { x.book.visible = !!(ya && ya.kind === 'sketch'); x.book.position.set(Y0[0] + 0.1, 2.6 + Math.sin(t * 3) * 0.05, Y0[2] - 0.4); x.book.rotation.y = x.yawY + Math.PI; }
    if (x.mate) { x.mate.outer.position.set(Y0[0] + 1.3, 0.23 + Math.abs(Math.sin(t * 3)) * 0.1, Y0[2] - 0.5); x.mate.outer.rotation.y = x.yawY; }
    // something thrown
    const p = x.proj;
    if (p) {
      p.t += dt; const k = Math.min(1, p.t / p.dur);
      p.m.position.set(p.a[0] + (p.b[0] - p.a[0]) * k, p.a[1] + (p.b[1] - p.a[1]) * k + Math.sin(k * Math.PI) * 1.6, p.a[2] + (p.b[2] - p.a[2]) * k);
      p.m.rotation.x += dt * 9;
      if (k >= 1) { s.sc.remove(p.m); x.proj = null; }
    }
    // the reaction bubble follows the creature
    const bub = $('#meetBubble');
    if (!bub.hidden) {
      s.v.set(wx, wy + info.size * 1.9 + 0.6, wz).project(s.cam);
      const cv = s.r.domElement; bub.style.left = ((s.v.x * 0.5 + 0.5) * cv.clientWidth) + 'px'; bub.style.top = ((-s.v.y * 0.5 + 0.5) * cv.clientHeight) + 'px';
    }
    s.r.render(s.sc, s.cam);
  }
  function wildPos() { const p = E.s.w.outer.position; return { x: p.x, y: p.y + E.info.size * 1.4, z: p.z }; }
  function youPos() { return { x: ST.Y0[0], y: 2.4, z: ST.Y0[2] }; }
  function throwThing(model, ms) {
    const T = kit.T(), g = new T.Group(); T.Pe(model, g); ST.sc.add(g); g.userData.meet = true;
    E.s.proj = { m: g, a: [ST.Y0[0] + 0.3, 1.6, ST.Y0[2] - 0.4], b: [ST.W0[0] - 0.4, 0.6, ST.W0[2] + 0.6], t: 0, dur: ms / 1000 };
  }
  let typeT = 0;
  function say(text) {
    const el = $('#meetLine'); clearInterval(typeT); el.textContent = ''; let i = 0;
    typeT = setInterval(() => { i += 2; el.textContent = text.slice(0, i); if (i >= text.length) clearInterval(typeT); }, 16);
  }
  function bubble(kind) {
    const b = $('#meetBubble');
    b.innerHTML = kind === 'loves' ? `<span class="bh">${heartSvg}${heartSvg}</span>` : kind === 'likes' ? `<span class="bh">${heartSvg}</span>` : kind === 'meh' ? '<span class="bd">…</span>' : '<svg viewBox="0 0 40 24" class="bs"><path d="M4 12c4-8 8 8 12 0s8 8 12 0 8 8 8 0" fill="none" stroke="#17141f" stroke-width="3" stroke-linecap="round"/></svg>';
    b.className = 'meet-bubble ' + kind; b.hidden = false;
    clearTimeout(b._t); b._t = setTimeout(() => (b.hidden = true), 1700);
  }
  function renderCards() {
    const a = kit.A(), sp = E.info.id;
    $('#meetName').textContent = E.info.name;
    const tk = knowsTemp(sp);
    $('#meetTemp').textContent = tk ? TEMPS[E.info.temp].name : '?';
    $('#meetTemp').title = tk ? TEMPS[E.info.temp].desc : 'Naturalist level 3 reveals its temperament.';
    $('#meetTrust').innerHTML = team.hearts(E.trust);
    $('#meetTrustN').textContent = `Trust ${Math.round(E.trust)} of 100`;
    $('#meetYou').textContent = life.st.name || 'The naturalist';
    const emo = life.data.EMOTIONS[life.emotion()];
    $('#meetMood').textContent = emo.name; $('#meetMood').style.background = emo.col;
    $('#meetPat').innerHTML = Array.from({ length: E.maxPat }, (_, i) => `<span class="leaf ${i < E.pat ? 'on' : ''}">${leaf}</span>`).join('');
    const hintBits = [];
    if (tk) hintBits.push(`${TEMPS[E.info.temp].name}: ${TEMPS[E.info.temp].desc}`);
    if (knowsFood(sp)) hintBits.push(`Favourite food: ${ITEMS[E.info.food].name.toLowerCase()}.`);
    $('#meetHint').textContent = hintBits.join(' ');
  }
  function renderActs(view = 'main') {
    const box = $('#meetActs'), lvl = life.level('befriending'), h = hint(E.info.id).a;
    if (view === 'food') {
      const foods = Object.entries(life.st.satchel).filter(([k]) => ITEMS[k]?.food);
      box.innerHTML = `${foods.map(([k, n]) => `<button data-food="${k}"><span class="fc-dot" style="background:${ITEMS[k].col}"></span><b>${esc(ITEMS[k].name)}</b><small>×${n}${k === E.info.food && knowsFood(E.info.id) ? ' · its favourite' : k === 'cakes' ? ' · almost all love these' : ''}</small></button>`).join('') || '<p class="note">Your satchel has no food.</p>'}<button data-back class="ghost">${kit.icon('leave')}<b>Back</b></button>`;
      return;
    }
    box.innerHTML = ACTS.map((x) => {
      const lock = lvl < x.lvl, used = x.once && E.used.has(x.id), noTeam = x.id === 'introduce' && !st.members.length, noFood = x.id === 'food' && !Object.keys(life.st.satchel).some((k) => ITEMS[k]?.food);
      const tag = h[x.id] ? `<i class="tag ${h[x.id]}">${CLS[h[x.id]]}</i>` : '';
      const sub = lock ? `Befriending ${x.lvl}` : used ? 'Already shown' : noTeam ? 'Needs a companion' : noFood ? 'No food in your satchel' : x.id === 'food' ? 'Choose from your satchel' : x.id === 'introduce' ? `With ${esc(nick(st.members[0]))}` : '';
      return `<button data-act="${x.id}" ${lock || used || noTeam || noFood || E.busy ? 'disabled' : ''}>${kit.icon(x.icon)}<b>${x.name}</b><small>${sub}</small>${tag}</button>`;
    }).join('') + `<button data-act="leave" class="ghost" ${E.busy ? 'disabled' : ''}>${kit.icon('leave')}<b>Walk away</b><small>No harm done</small></button>`;
  }
  function openMeet(c, idx) {
    const a = kit.A(), info = team.info(c.sp.id);
    life.closePanel();
    E = { c, idx, wid: a.W.id, info, trust: 10, last: null, used: new Set(), busy: false, done: false };
    const calm = team.best('calm');
    E.calm = calm;
    E.maxPat = E.pat = Math.max(3, 4 + life.patienceBonus() + (calm ? 1 : 0) - (info.temp === 'shy' ? 1 : 0));
    kit.openModal('#meet');
    $('#meetJoin').hidden = true;
    buildStage(a, c);
    renderCards(); renderActs();
    const first = !Object.keys(hint(info.id).a).length;
    say(first ? `You crouch down. The ${info.name} has noticed you. How will you win its trust?` : `The ${info.name} eyes you. You’ve met its kind before.`);
    if (!raf) raf = requestAnimationFrame(loop);
    life.xp('befriending', 4);
  }
  team.openMeet = openMeet;
  function closeMeet() {
    meet.hidden = true; clearInterval(typeT);
    if (E?.s?.mate) ST.sc.remove(E.s.mate.outer);
    E = null; life.updateContext();
  }
  new MutationObserver(() => { if (meet.hidden && E) closeMeet(); }).observe(meet, { attributes: true, attributeFilter: ['hidden'] });

  async function act(id, food) {
    if (!E || E.busy || E.done) return;
    const info = E.info, temp = TEMPS[info.temp], x = E.s, T = kit.T(), g = T.geo;
    if (id === 'leave') {
      say(`You step back and let the ${info.name} be.`);
      E.busy = true; renderActs(); await wait(900); closeMeet(); return;
    }
    E.busy = true; renderActs();
    let aff = temp.aff[id], base = 18, f = '';
    if (id === 'food') {
      f = ITEMS[food].name.toLowerCase(); life.item(food, -1); base = 16;
      if (food === 'cakes') aff = 2.2;
      else if (food === info.food) { aff = Math.max(aff, 1) * 2.2; hint(info.id).food = true; }
      else if (ITEMS[food].meal) aff *= 1.25;
    }
    if (E.last === id && aff > 0) aff *= 0.6;
    E.last = id; if (ACTS.find((a) => a.id === id)?.once) E.used.add(id);
    const cls = classOf(aff);
    // your part
    x.yanim = { kind: id, t: 0, dur: id === 'quiet' ? 1.6 : 1.1 };
    if (id === 'hum') { for (let i = 0; i < 3; i++) setTimeout(() => E && kit.burst(youPos(), 'notes', 2, ST.sc, ST.cam), i * 260); }
    if (id === 'food') throwThing(new T.P().s(g.GA(0.16, 0), ITEMS[food].col, {}).g(g.GA(0.05, 0), '#ffffff', { p: [0.06, 0.08, 0.06] }).done(), 700);
    if (id === 'play') throwThing(new T.P().s(g.NA(0.15, 0.36, 6), '#8a5a3a', {}).s(g.NA(0.11, 0.24, 6), '#6b4a35', { p: [0, 0.1, 0] }).done(), 700);
    if (id === 'sketch') {
      if (!x.book) { const bk = new T.Group(); T.Pe(new T.P().s(g.W(0.62, 0.8, 0.06), '#c94f5c', {}).s(g.W(0.56, 0.74, 0.07), '#f3ead7', { p: [0, 0, 0.01] }).s(g.W(0.36, 0.04, 0.08), '#17141f', { p: [0, 0.1, 0.02] }).s(g.W(0.3, 0.04, 0.08), '#17141f', { p: [0, -0.05, 0.02] }).done(), bk); bk.userData.meet = true; ST.sc.add(bk); x.book = bk; }
    }
    if (id === 'introduce' && !x.mate) {
      const m0 = st.members[0]; x.mate = T.model(m0.sp); x.mate.outer.scale.setScalar(team.info(m0.sp).size * 1.15 * 0.9); x.mate.outer.userData.meet = true; ST.sc.add(x.mate.outer);
      kit.burst({ x: ST.Y0[0] + 1.3, y: 1.2, z: ST.Y0[2] - 0.5 }, 'gold', 5, ST.sc, ST.cam);
    }
    await wait(id === 'quiet' ? 1100 : 750);
    if (!E) return;
    // its part
    let gain;
    if (aff < 0) gain = base * aff;
    else gain = base * aff * life.trustMult() * (E.calm ? 1 + 0.1 * E.calm : 1);
    const cost = cls === 'loves' ? 0 : cls === 'likes' ? (Math.random() < 0.35 ? 1 : 0) : 1;
    E.trust = clamp(E.trust + gain, 0, 100); E.pat = Math.max(0, E.pat - cost);
    hint(info.id).a[id] = id === 'food' ? (classOf(aff) === 'loves' ? 'loves' : hint(info.id).a.food === 'loves' ? 'loves' : classOf(aff)) : cls;
    x.anim = { kind: cls, t: 0, dur: cls === 'loves' ? 1.3 : cls === 'dislikes' ? 1.1 : 1 };
    bubble(cls);
    if (cls === 'loves') kit.burst(wildPos(), 'hearts', 8, ST.sc, ST.cam);
    else if (cls === 'likes') kit.burst(wildPos(), 'hearts', 3, ST.sc, ST.cam);
    else if (cls === 'dislikes') kit.burst(wildPos(), 'puff', 4, ST.sc, ST.cam);
    const c0 = st.members[0] ? nick(st.members[0]) : '';
    say(LINES[id][cls].replace(/\{n\}/g, info.name).replace(/\{f\}/g, f).replace(/\{c\}/g, c0) + (cost && E.pat > 0 ? ' Its patience wears thinner.' : ''));
    life.xp('befriending', cls === 'loves' ? 16 : 8);
    S.saveSoon(); renderCards();
    await wait(1300);
    if (!E) return;
    if (E.trust >= 100) return join();
    if (E.pat <= 0) return leave();
    E.busy = false; renderActs();
  }
  async function leave() {
    const info = E.info; E.done = true;
    E.s.anim = { kind: 'leave', t: 0, dur: 1.8 };
    say(`The ${info.name} has had enough and slips away. Try again after a while.`);
    st.cool[info.id] = absNow() + 1; S.save();
    await wait(2400); if (E) closeMeet();
  }
  async function join() {
    const a = kit.A(), info = E.info; E.done = true;
    E.s.anim = { kind: 'join', t: 0, dur: 1.6 };
    say(`The ${info.name} trots over and leans against you. It wants to come along!`);
    for (let i = 0; i < 4; i++) setTimeout(() => E && kit.burst(wildPos(), i % 2 ? 'gold' : 'hearts', 6, ST.sc, ST.cam), i * 280);
    await wait(1600); if (!E) return;
    const full = st.members.length >= life.teamSlots(), ab = ABILITIES[info.ability], tp = TEMPS[info.temp];
    const thumb = kit.T().thumb(info.id);
    const j = $('#meetJoin');
    j.innerHTML = `<div class="mj-card"><div class="mj-ribbon">New friend!</div>${thumb ? `<img src="${thumb}" alt="">` : ''}<h2>The ${esc(info.name)} joins you</h2>
      <label class="mj-name">Give it a name <input id="meetNick" maxlength="18" placeholder="${esc(info.name)}" autocomplete="off"></label>
      <ul class="mj-facts"><li><span class="chip ab" style="--c:${ab.col}">${esc(ab.name)}</span> ${esc(ab.desc)}</li><li><span class="chip">${esc(tp.name)}</span> ${esc(tp.desc)}</li><li><span class="chip">Favourite</span> ${esc(ITEMS[info.food].name)}</li></ul>
      <p class="note">${full ? 'Your team is full, so it will wait for you at the Stacked Isle.' : 'It will follow you wherever you go.'}</p>
      <button class="fc-btn" id="meetWelcome">${full ? 'See you at the Isle' : 'Welcome to the team'}</button></div>`;
    j.hidden = false;
    setTimeout(() => $('#meetNick')?.focus(), 50);
    const done = () => {
      const nk = ($('#meetNick').value || '').trim().slice(0, 18);
      const m = { uid: 'c' + st.next++, sp: info.id, nick: nk, lvl: 1, xp: 0, bond: 10, met: { day: a.day, hour: a.hour, world: E.wid }, mem: [], lastPet: -1, paces: 0 };
      memory(m, `Met you ${a.W.id === 'region' ? 'out in the region' : 'in the ' + (a.W.id) + ' realm'} at ${kit.fmtHour(a.hour)}`);
      team.xpAll(25);
      (full ? st.box : st.members).push(m);
      st.wild.push([E.wid, E.idx]); E.c.outer.scale.setScalar(0);
      st.befriended[info.id] = (st.befriended[info.id] || 0) + 1; hint(info.id).temp = true;
      life.addMoodlet('friend'); life.need('social', 20); life.need('fun', 15); life.xp('befriending', 80);
      S.save(); rebuild(); closeMeet(); life.checkRank();
      kit.toast(`<b>${esc(nick(m))} joined ${full ? 'you (waiting at the Isle)' : 'your team'}</b><span>${esc(ab.name)}: ${esc(ab.desc)}</span>`);
      if (!full) { const f = fol.find((q) => q.uid === m.uid); if (f) setTimeout(() => kit.burst({ x: f.x, y: f.y + 1, z: f.z }, 'hearts', 8), 200); }
    };
    $('#meetWelcome').onclick = done;
    $('#meetNick').onkeydown = (e) => { if (e.key === 'Enter') done(); e.stopPropagation(); };
  }
  meet.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b || b.disabled || !E) return;
    if (b.dataset.act === 'food') { renderActs('food'); return; }
    if (b.dataset.back !== undefined) { renderActs(); return; }
    if (b.dataset.food) { act('food', b.dataset.food); return; }
    if (b.dataset.act) act(b.dataset.act);
  });
  kit.key('Escape', () => { if (!meet.hidden && E && !E.done) { closeMeet(); return true; } });
  // number keys pick actions on the meeting screen
  addEventListener('keydown', (e) => {
    if (meet.hidden || !E || E.busy || e.target.tagName === 'INPUT') return;
    const n = +e.key; if (!(n >= 1 && n <= 9)) return;
    const btn = $$('#meetActs button')[n - 1]; if (btn && !btn.disabled) btn.click();
  });
  const $$ = kit.$$;

  // ------------------------------------------------------------------ the Team tab
  let openUid = null, feedUid = null;
  const thumbOf = (sp) => kit.T().thumb(sp);
  function mateCard(m, where) {
    const info = team.info(m.sp), ab = ABILITIES[info.ability], a = kit.A(), th = thumbOf(m.sp);
    const petted = m.lastPet === a.day, open = openUid === m.uid, feeding = feedUid === m.uid;
    const foods = Object.entries(life.st.satchel).filter(([k]) => ITEMS[k]?.food);
    return `<article class="mate ${open ? 'open' : ''}" data-uid="${m.uid}">
      <div class="mate-pic" style="--c:${ab.col}">${th ? `<img src="${th}" alt="">` : kit.icon('befriending')}<span class="lvl">Lv ${m.lvl}</span></div>
      <div class="mate-main"><h4>${esc(nick(m))}${m.nick ? ` <small>${esc(info.name)}</small>` : ''}</h4>
        <div class="mate-row">${life.bar(m.lvl >= 10 ? 100 : (m.xp / xpNeed(m.lvl)) * 100, '#8a6cf0')}<small>${m.lvl >= 10 ? 'Top level' : `${Math.floor(m.xp)} / ${xpNeed(m.lvl)} XP`}</small></div>
        <div class="mate-row">${team.hearts(m.bond)}<small>${team.bondName(m.bond)}</small></div>
        <p class="mate-tags"><span class="chip ab" style="--c:${ab.col}" title="${esc(ab.desc)}">${esc(ab.name)} ${Math.round(strength(m) * 100)}%</span><span class="chip" title="${esc(TEMPS[info.temp].desc)}">${TEMPS[info.temp].name}</span><span class="chip">Loves ${esc(ITEMS[info.food].name.toLowerCase())}</span></p>
        <div class="mate-btns"><button data-pet ${petted ? 'disabled' : ''}>${petted ? 'Petted today' : 'Pet'}</button><button data-feed ${foods.length ? '' : 'disabled'}>Feed</button><button data-more>${open ? 'Less' : 'Memories'}</button>${where === 'team' ? '<button data-box>Send to the Isle</button>' : `<button data-bring ${window.__isle?.near?.() ? '' : 'disabled title="Visit the Stacked Isle to swap"'}>Bring along</button>`}</div>
        ${feeding ? `<div class="mate-feed">${foods.map(([k, n]) => `<button data-feedwith="${k}"><span class="fc-dot" style="background:${ITEMS[k].col}"></span>${esc(ITEMS[k].name)} ×${n}</button>`).join('')}</div>` : ''}
        ${open ? `<div class="mate-more"><label>Name <input data-rename value="${esc(m.nick || '')}" placeholder="${esc(info.name)}" maxlength="18"></label><p class="note">${esc(ab.desc)} Strength grows with level and bond.</p><ul class="mem">${(m.mem || []).map((x) => `<li><b>Day ${x.d}</b> ${esc(x.t)}</li>`).join('')}</ul></div>` : ''}
      </div></article>`;
  }
  team.mateCard = mateCard;
  function renderTeamTab() {
    const a = kit.A(), slots = life.teamSlots(), RANKS = life.data.RANKS;
    let html = `<div class="team-head"><p class="lead">Your team <b>${st.members.length} of ${slots}</b>. Befriend creatures you have sketched: walk up to one and press <kbd>F</kbd>.</p></div><div class="mates">`;
    html += st.members.map((m) => mateCard(m, 'team')).join('');
    for (let i = st.members.length; i < 6; i++) {
      const lockRank = RANKS.findIndex((r, j) => 3 + Math.min(3, j) > i);
      html += i < slots ? `<div class="mate empty">${kit.icon('befriending')}<span>An open place on your team</span></div>` : `<div class="mate empty locked">${kit.icon('skills')}<span>Opens at rank ${esc(RANKS[lockRank]?.name || '')}</span></div>`;
    }
    html += '</div>';
    if (st.box.length) html += `<h3>${kit.icon('isle')} Waiting at the Stacked Isle</h3><div class="mates">${st.box.map((m) => mateCard(m, 'box')).join('')}</div>`;
    const kinds = a.Zi.filter((e) => e.cat === 'Creatures');
    const seen = kinds.filter((e) => a.xA.found[e.id]);
    html += `<h3>${kit.icon('naturalist')} Friendship log</h3><p class="note">${Object.keys(st.befriended).length} of ${kinds.length} kinds befriended · ${seen.length} sketched. What you learn about each kind is kept here.</p><ul class="flog">${seen.map((e) => {
      const h = hint(e.id), info = team.info(e.id), th = thumbOf(e.id);
      return `<li>${th ? `<img src="${th}" alt="">` : ''}<span><b>${esc(e.name)}</b>${st.befriended[e.id] ? ` <i class="tag loves">Friend ×${st.befriended[e.id]}</i>` : ''}<small>${knowsTemp(e.id) ? TEMPS[info.temp].name : 'Temperament unknown'}${knowsFood(e.id) ? ` · loves ${esc(ITEMS[info.food].name.toLowerCase())}` : ''}${Object.keys(h.a).length ? ' · ' + Object.entries(h.a).map(([k, v]) => `${ACTS.find((x) => x.id === k)?.name.toLowerCase()}: ${CLS[v].toLowerCase()}`).join(', ') : ''}</small></span></li>`;
    }).join('') || '<li class="note">Sketch a creature first.</li>'}</ul>`;
    return html;
  }
  team.renderTeamTab = renderTeamTab;
  function onTeamClick(e, b) {
    const card = b.closest('[data-uid]'); if (!card) return;
    const m = team.get(card.dataset.uid); if (!m) return;
    if (b.dataset.pet !== undefined) team.pet(m);
    else if (b.dataset.feed !== undefined) feedUid = feedUid === m.uid ? null : m.uid;
    else if (b.dataset.feedwith) { team.feed(m, b.dataset.feedwith); feedUid = null; }
    else if (b.dataset.more !== undefined) openUid = openUid === m.uid ? null : m.uid;
    else if (b.dataset.box !== undefined) team.toBox(m.uid);
    else if (b.dataset.bring !== undefined) team.fromBox(m.uid);
    life.renderPanel(); window.__isle?.refresh?.();
  }
  team.onTeamClick = onTeamClick;
  life.registerTab('team', renderTeamTab, onTeamClick);
  document.addEventListener('change', (e) => {
    const inp = e.target.closest('input[data-rename]'); if (!inp) return;
    const m = team.get(inp.closest('[data-uid]')?.dataset.uid); if (!m) return;
    m.nick = inp.value.trim().slice(0, 18); S.save(); renderStrip(); life.renderPanel(true); window.__isle?.refresh?.();
  });

  // little faces of your team next to the portrait
  function renderStrip() {
    let el = $('#teamStrip');
    if (!el) { el = document.createElement('div'); el.id = 'teamStrip'; $('#lifeHud')?.appendChild(el); el.onclick = () => life.openPanel('team'); }
    el.innerHTML = st.members.map((m) => { const th = thumbOf(m.sp), ab = ABILITIES[team.info(m.sp).ability]; return `<span title="${esc(nick(m))}: ${esc(ab.name)}" style="--c:${ab.col}">${th ? `<img src="${th}" alt="">` : ''}</span>`; }).join('');
    el.hidden = !st.members.length;
  }
  team.renderStrip = renderStrip;

  // ------------------------------------------------------------------ boot
  kit.ready(() => {
    seedTrail(); hideWild(); rebuild();
    setTimeout(renderStrip, 1500);
    setInterval(S.save, 15000); addEventListener('pagehide', S.save);
  });
})();
