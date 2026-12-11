
/* Shared helpers for the add-ons: storage, events, a 4 Hz tick with game-hour deltas, keys, modals and small 3D effects.
   The game is reached through window.__aero (state) and window.__aeroT (its own model builder and three.js classes). */
(() => {
  'use strict';
  const kit = (window.__fcKit = {});
  const $ = (kit.$ = (s, r = document) => r.querySelector(s));
  kit.$$ = (s, r = document) => [...r.querySelectorAll(s)];
  kit.esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  kit.rnd = (seed) => { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  kit.hash = (s) => { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  kit.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  kit.grew = window.__fcGrew || 1; // >1 when this save was made on a smaller world
  kit.mob = window.__fcGrowK?.mob || 1; kit.area = window.__fcGrowK?.area || 1;
  kit.A = () => window.__aero;
  kit.T = () => window.__aeroT;
  kit.toast = (html) => kit.A()?.toast?.(html);
  kit.fmtHour = (h) => { h = ((h % 24) + 24) % 24; const hh = Math.floor(h), mm = Math.floor((h - hh) * 60); return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`; };
  kit.night = (h) => h > 19.5 || h < 5.5;
  kit.dusk = (h) => h > 17.6 || h < 5.5;

  // ---- storage: one key per add-on, merged over defaults
  kit.store = (key, defaults) => {
    let st; try { st = JSON.parse(localStorage.getItem(key) || '{}'); } catch { st = {}; }
    st = Object.assign(structuredClone(defaults), st);
    let t = 0;
    const save = () => { try { localStorage.setItem(key, JSON.stringify(st)); } catch { /* storage full or blocked */ } };
    return { st, save, saveSoon: () => { clearTimeout(t); t = setTimeout(save, 500); } };
  };

  // ---- events
  const subs = {};
  kit.on = (ev, fn) => (subs[ev] ||= []).push(fn);
  kit.emit = (ev, data) => { for (const fn of subs[ev] || []) { try { fn(data); } catch (e) { console.error('[add-on]', ev, e); } } };
  addEventListener('aero:found', (e) => kit.emit('found', e.detail));

  // ---- modifiers the bundle reads through __fcK (walk, swim, reach, sketch, rumours)
  window.__fcMods ||= [];
  kit.mod = (fn) => window.__fcMods.push(fn);

  // ---- panels
  const GAME_PANELS = ['#book', '#map', '#slip', '#speech', '#ward', '#forge'];
  kit.modalOpen = () => !!document.querySelector('[data-fc-modal]:not([hidden])') || GAME_PANELS.some((s) => $(s) && !$(s).hidden);
  kit.openModal = (sel) => { kit.A()?.close?.(); const el = $(sel); el.hidden = false; kit.emit('modal', sel); return el; };
  kit.closeModal = (sel) => { const el = $(sel); if (el) el.hidden = true; };

  // ---- keys (ignored while typing)
  const keys = {};
  kit.key = (code, fn) => (keys[code] ||= []).push(fn);
  addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.repeat) return;
    for (const fn of keys[e.code] || []) if (fn(e) === true) break;
  });

  // ---- ready: once the world is built
  const readyFns = [];
  kit.ready = (fn) => readyFns.push(fn);
  (function boot() {
    const a = kit.A();
    if (!a || !a.xA || !a.W || !kit.T() || !a.cam) { setTimeout(boot, 250); return; }
    for (const fn of readyFns) { try { fn(a); } catch (e) { console.error('[add-on] boot', e); } }
    startTick();
  })();

  // ---- the tick: 4 Hz, with how far the player moved and how many game hours passed
  let last = null, lastHour = null, lastWorld = null;
  function startTick() {
    setInterval(() => {
      const a = kit.A(), P = a.P, wid = a.W.id, h = a.hour;
      let dh = lastHour === null ? 0 : h - lastHour; if (dh < -12) dh += 24; if (dh < 0 || dh > 6) dh = 0;
      lastHour = h;
      let moved = 0;
      if (last && wid === lastWorld) { const d = Math.hypot(P.x - last[0], P.z - last[1]); if (d > 0.02 && d < 8) moved = d; }
      if (wid !== lastWorld) { if (lastWorld) kit.emit('world', wid); lastWorld = wid; }
      last = [P.x, P.z];
      kit.emit('tick', { dh, moved, swim: !!P.swim, P, a, hour: h, day: a.day, wid });
    }, 250);
  }

  // ---- 3D: billboards and small particle bursts
  const live = [];
  kit.canvasTex = (w, h, draw) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
    const T = kit.T(), t = new T.CanvasTexture(c); t.colorSpace = 'srgb'; return t;
  };
  const texCache = {};
  kit.tex = (name, draw, w = 128, h = 128) => (texCache[name] ||= kit.canvasTex(w, h, draw));
  kit.heartTex = () => kit.tex('heart', (g, w) => {
    g.translate(w / 2, w / 2 + 6); g.beginPath();
    g.moveTo(0, 30); g.bezierCurveTo(-58, -6, -30, -52, 0, -22); g.bezierCurveTo(30, -52, 58, -6, 0, 30); g.closePath();
    g.fillStyle = '#ff5d8f'; g.fill(); g.lineWidth = 7; g.strokeStyle = '#17141f'; g.stroke();
    g.beginPath(); g.ellipse(-18, -18, 8, 5, -0.6, 0, 7); g.fillStyle = 'rgba(255,255,255,.75)'; g.fill();
  });
  kit.sparkTex = (col = '#ffe27a') => kit.tex('spark' + col, (g, w) => {
    g.translate(w / 2, w / 2); g.beginPath();
    for (let i = 0; i < 8; i++) { const r = i % 2 ? 12 : 50, an = (i / 8) * Math.PI * 2; g.lineTo(Math.cos(an) * r, Math.sin(an) * r); }
    g.closePath(); g.fillStyle = col; g.fill(); g.lineWidth = 5; g.strokeStyle = '#17141f'; g.stroke();
  });
  kit.noteTex = () => kit.tex('note', (g) => {
    g.fillStyle = '#6e4cf0'; g.strokeStyle = '#17141f'; g.lineWidth = 6;
    g.beginPath(); g.ellipse(44, 92, 20, 15, -0.4, 0, 7); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(62, 88); g.lineTo(62, 22); g.quadraticCurveTo(84, 30, 96, 50); g.stroke();
  });
  kit.puffTex = () => kit.tex('puff', (g, w) => {
    g.fillStyle = '#d9d4e2'; g.strokeStyle = '#17141f'; g.lineWidth = 6;
    g.beginPath(); [[40, 70, 26], [70, 52, 30], [92, 76, 22], [62, 84, 22]].forEach(([x, y, r]) => { g.moveTo(x + r, y); g.arc(x, y, r, 0, 7); });
    g.fill(); g.stroke(); g.fillStyle = '#d9d4e2'; g.beginPath(); g.arc(64, 70, 24, 0, 7); g.fill();
  });
  kit.billboard = (tex, size = 1) => {
    const T = kit.T();
    const m = new T.Mesh(new T.Plane(size, size), new T.Basic({ map: tex, transparent: true, depthWrite: false, fog: false }));
    m.renderOrder = 5; m.userData.billboard = true;
    return m;
  };
  kit.burst = (pos, kind = 'hearts', n = 7, scene, cam) => {
    const a = kit.A(), sc = scene || a.W.scene;
    const tex = kind === 'hearts' ? kit.heartTex() : kind === 'notes' ? kit.noteTex() : kind === 'puff' ? kit.puffTex() : kit.sparkTex(kind === 'gold' ? '#ffd23f' : kind === 'teal' ? '#7dfff0' : '#ffe27a');
    for (let i = 0; i < n; i++) {
      const m = kit.billboard(tex, kind === 'hearts' ? 0.55 : 0.45);
      m.position.set(pos.x + (Math.random() - 0.5) * 0.8, pos.y + Math.random() * 0.4, pos.z + (Math.random() - 0.5) * 0.8);
      sc.add(m);
      live.push({ m, sc, t: 0, life: 1.3 + Math.random() * 0.7, vx: (Math.random() - 0.5) * 0.9, vy: 1.2 + Math.random() * 1.1, vz: (Math.random() - 0.5) * 0.9, spin: (Math.random() - 0.5) * 3, cam });
    }
  };
  const frameFns = [];
  kit.frame = (fn) => frameFns.push(fn);
  let lt = performance.now();
  (function loop(now) {
    const dt = Math.min(0.1, (now - lt) / 1000); lt = now;
    const a = kit.A();
    if (a && a.cam) {
      for (let i = live.length - 1; i >= 0; i--) {
        const p = live[i]; p.t += dt;
        p.m.position.x += p.vx * dt; p.m.position.y += p.vy * dt; p.m.position.z += p.vz * dt; p.vy -= 0.6 * dt;
        p.m.quaternion.copy((p.cam || a.cam).quaternion); p.m.rotateZ(p.spin * p.t);
        const k = p.t / p.life; p.m.material.opacity = k < 0.7 ? 1 : 1 - (k - 0.7) / 0.3; p.m.scale.setScalar(k < 0.15 ? k / 0.15 : 1);
        if (p.t >= p.life) { p.sc.remove(p.m); p.m.geometry.dispose(); p.m.material.dispose(); live.splice(i, 1); }
      }
      for (const fn of frameFns) { try { fn(dt, now / 1000, a); } catch (e) { console.error('[add-on] frame', e); } }
    }
    requestAnimationFrame(loop);
  })(lt);

  // ---- tiny inline icons, drawn as ink strokes (24 x 24)
  const I = {
    energy: '<path d="M13 2 5 13h6l-1 9 8-12h-6z"/>',
    hunger: '<path d="M7 3v8a3 3 0 0 0 6 0V3M10 3v19M17 3c-2 2-2 7 0 9v10"/>',
    fun: '<circle cx="12" cy="12" r="9"/><path d="M8 14c1.5 2.5 6.5 2.5 8 0M9 9h.01M15 9h.01"/>',
    social: '<path d="M4 6h11v8H9l-4 3v-3H4zM15 10h5v7h-1v3l-3-3h-4v-2"/>',
    comfort: '<path d="M3 13c0-4 4-7 9-7s9 3 9 7v4H3zM3 17v3M21 17v3M7 13h10"/>',
    wonder: '<path d="M12 2l2.4 6.6L21 9l-5 4.4L17.6 21 12 17.3 6.4 21 8 13.4 3 9l6.6-.4z"/>',
    sketch: '<path d="M4 20l1-5L16 4l4 4L9 19zM14 6l4 4"/>',
    naturalist: '<path d="M4 4h7a3 3 0 0 1 3 3v13a3 3 0 0 0-3-3H4zM20 4h-3a3 3 0 0 0-3 3"/>',
    wayfinding: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
    swimming: '<path d="M2 15c2-2 3-2 5 0s3 2 5 0 3-2 5 0 3 2 5 0M2 20c2-2 3-2 5 0s3 2 5 0 3-2 5 0 3 2 5 0M9 11l3-5 4 2"/><circle cx="17" cy="5" r="1.5"/>',
    befriending: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    foraging: '<path d="M12 21V11M12 11c-4 0-6-3-6-7 4 0 6 3 6 7zM12 14c3 0 5-2 5-5-3 0-5 2-5 5z"/>',
    cooking: '<path d="M4 11h16v3a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6zM8 8c0-2 1-2 1-4M12 8c0-2 1-2 1-4M16 8c0-2 1-2 1-4"/>',
    needs: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    mood: '<circle cx="12" cy="12" r="9"/><path d="M8 14.5c2 2 6 2 8 0M9 9.5h.01M15 9.5h.01"/>',
    skills: '<path d="M12 3l9 5-9 5-9-5zM6 10.5V16c3 2.5 9 2.5 12 0v-5.5"/>',
    traits: '<path d="M12 3a9 9 0 1 0 0 18M12 3a9 9 0 0 1 0 18M12 3v18M4 9h16M4 15h16"/>',
    team: '<circle cx="8" cy="9" r="3"/><circle cx="16.5" cy="10" r="2.5"/><path d="M3 19c0-3 2.5-5 5-5s5 2 5 5M13 18c.4-2.4 2-3.6 3.5-3.6S20 15.6 21 18"/>',
    people: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>',
    satchel: '<path d="M5 9h14l-1 11H6zM9 9V6a3 3 0 0 1 6 0v3M5 9l-1-2h16l-1 2"/>',
    camp: '<path d="M12 3c2 3-1 4 1 7 1-1 2-2 2-3 2 2 3 4 3 6a6 6 0 0 1-12 0c0-3 3-5 6-10zM4 21l16-3M4 18l16 3"/>',
    isle: '<path d="M3 20h18M7 20V9h4v11M11 20V5h5v15M16 20v-8h3v8M7 9l2-2 2 2M11 5l2.5-2L16 5"/>',
    lift: '<path d="M8 2v20M16 2v20M6 10h12v6H6z"/>',
    quiet: '<circle cx="12" cy="5" r="2.5"/><path d="M12 8v6M6 21l3-5h6l3 5M8 12l4 2 4-2"/>',
    berry: '<circle cx="9" cy="15" r="4"/><circle cx="16" cy="14" r="3.5"/><path d="M11 11c0-3 1-5 4-7M15 4c2 0 3 1 3 3"/>',
    mimic: '<path d="M7 20c-2 0-3-2-2-4l2-4M10 20c0-2 1-3 1-5M17 4c2 0 3 2 2 4l-2 4M14 4c0 2-1 3-1 5"/>',
    note: '<path d="M9 18V5l10-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',
    cone: '<path d="M12 3c4 3 6 7 5 11-1 4-3 7-5 7s-4-3-5-7c-1-4 1-8 5-11zM8 9h8M7.5 13h9M9 17h6"/>',
    leave: '<path d="M10 5 3 12l7 7M3 12h12a6 6 0 0 1 6 6"/>',
    home: '<path d="M3 11 12 4l9 7M5 10v10h14V10M10 20v-6h4v6"/>',
  };
  kit.icon = (name, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${I[name] || ''}</svg>`;
})();
