
/* FIELD CRAFT add-on for Aerothaea slice one.
   Reads the game through window.__aero (exposed by a few one-line hooks in the bundle) and keeps its own save,
   so the notebook's save format is untouched. Everything here is a game proposal, and the panel says so. */
(() => {
  'use strict';
  const KEY = 'aerothaea-slice-one-fieldcraft-v1';
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const st = Object.assign({ learned: {}, studies: null, studyInk: 0, notes: {}, cairns: {}, trail: {}, log: {}, paces: 0, swum: 0 }, (() => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { return {}; } })());
  let saveT = 0;
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch { /* storage full or blocked */ } };
  const saveSoon = () => { clearTimeout(saveT); saveT = setTimeout(save, 400); };

  // ------------------------------------------------------------------ the tree
  const BRANCHES = [
    { id: 'look', name: 'Looking', col: '#13a89c', ink: '#0d7d74', blurb: 'noticing what is there' },
    { id: 'draw', name: 'Drawing', col: '#f0446f', ink: '#b8264f', blurb: 'the hand and the page' },
    { id: 'wander', name: 'Wandering', col: '#f5a60f', ink: '#9a6500', blurb: 'feet, water and ways back' },
  ];
  const SKILLS = [
    { id: 'patient', br: 0, tier: 0, col: 0, cost: 3, req: [], name: 'A patient eye', desc: 'You can sketch things from about a third further away.' },
    { id: 'needle', br: 0, tier: 1, col: -1, cost: 6, req: ['patient'], name: 'The seeking needle', desc: 'A needle on your screen points to the nearest thing not yet in your notebook, within 60 paces, and says what kind of thing it is. It leaves creatures alone.' },
    { id: 'rumour', br: 0, tier: 1, col: 1, cost: 6, req: ['patient'], name: 'Reading between rumours', desc: 'The rumour board gives you five rumours instead of three.' },
    { id: 'dusk', br: 0, tier: 2, col: -1, cost: 10, req: ['needle'], name: 'Dusk hours', desc: 'The needle also follows creatures while they are out, and your clock slip notes when the dusk and night flyers are about.' },
    { id: 'pencil', br: 0, tier: 3, col: 0, cost: 16, req: ['dusk', 'rumour'], name: 'Pencilled margins', desc: 'Things you have not found yet, within 70 paces of you, show on your map as faint pencil rings.' },
    { id: 'charcoal', br: 1, tier: 0, col: 0, cost: 3, req: [], name: 'Quick charcoal', desc: 'Sketching takes a quarter less time.' },
    { id: 'margin', br: 1, tier: 1, col: -1, cost: 6, req: ['charcoal'], name: 'Margin notes', desc: 'Write a line of your own under any entry in your notebook. Copy them all from this page.' },
    { id: 'stampink', br: 1, tier: 1, col: 1, cost: 6, req: ['charcoal'], name: 'Stamp ink', desc: 'Each entry you stamp (keep, revise or hold) gives two drops of ink instead of one.' },
    { id: 'wash', br: 1, tier: 2, col: -1, cost: 10, req: ['margin'], name: 'Watercolour wash', desc: 'Your sketches in the notebook get a soft wash behind them, one colour for each kind of thing.' },
    { id: 'living', br: 1, tier: 3, col: 0, cost: 16, req: ['wash', 'stampink'], name: 'Living sketches', desc: 'Creature and plant sketches breathe on the page, and each entry remembers the day and hour you sketched it.' },
    { id: 'stride', br: 2, tier: 0, col: 0, cost: 3, req: [], name: 'Long stride', desc: 'Walk and run about an eighth faster.' },
    { id: 'river', br: 2, tier: 1, col: -1, cost: 6, req: ['stride'], name: 'River legs', desc: 'Swim almost half again as fast.' },
    { id: 'cairn', br: 2, tier: 1, col: 1, cost: 6, req: ['stride'], name: 'Cairns', desc: 'Press C, or the cairn button, to stack a small cairn where you stand. Six per world. Each shows on your map as a dot you can travel to.' },
    { id: 'trail', br: 2, tier: 2, col: 1, cost: 10, req: ['cairn'], name: 'Pencil trail', desc: 'Your map shows a dotted line where you have walked, so the parts you have not seen stand out.' },
    { id: 'longway', br: 2, tier: 3, col: 0, cost: 16, req: ['trail', 'river'], name: 'The long way round', desc: 'Every dot on your notebook map becomes a place you can travel to, not only landmarks.' },
  ];
  const SK = Object.fromEntries(SKILLS.map((s) => [s.id, s]));
  const has = (id) => !!st.learned[id];
  const reqMet = (s) => s.req.every(has);

  // ink: one drop per thing in the notebook, one (or two) per stamped entry, plus field studies
  const A = () => window.__aero;
  const X = () => A()?.xA;
  function inkParts() {
    const x = X(); if (!x) return { finds: 0, stamps: 0, studies: st.studyInk, spent: 0 };
    const Wt = A().Wt || {};
    const finds = Object.keys(x.found || {}).filter((k) => Wt[k]).length;
    const stamps = Object.keys(x.stamps || {}).filter((k) => x.stamps[k]).length * (has('stampink') ? 2 : 1);
    const spent = SKILLS.reduce((t, s) => t + (has(s.id) ? s.cost : 0), 0);
    return { finds, stamps, studies: st.studyInk, spent };
  }
  const inkLeft = () => { const p = inkParts(); return p.finds + p.stamps + p.studies - p.spent; };
  const canLearn = (s) => !has(s.id) && reqMet(s) && inkLeft() >= s.cost;

  // values the bundle reads through window.__fcK (see the hooks)
  window.__fc = {
    st, save,
    k(key) {
      switch (key) {
        case 'walk': return has('stride') ? 1.125 : 1;
        case 'swim': return has('river') ? 1.45 : 1;
        case 'reach': return has('patient') ? 1.33 : 1;
        case 'sketch': return has('charcoal') ? 0.75 : 1;
        case 'rumours': return has('rumour') ? 5 : 3;
      }
      return 1;
    },
    onFound(id) { foundQueue.push(id); },
  };

  // ------------------------------------------------------------------ hand-drawn SVG helpers
  function rnd(seed) { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const hash = (s) => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  function wobblyCircle(cx, cy, r, seed, j = 1.6) { // an inked circle that doesn't quite close
    const R = rnd(seed), n = 18, pts = [];
    for (let i = 0; i <= n + 1; i++) { const a = (i / n) * Math.PI * 2 - 0.4; const rr = r + (R() - 0.5) * j * 2; pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); }
    return 'M' + pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L');
  }
  function wobblyLine(x1, y1, x2, y2, seed, bend = 0) {
    const R = rnd(seed), mx = (x1 + x2) / 2 + bend + (R() - 0.5) * 8, my = (y1 + y2) / 2 + (R() - 0.5) * 6;
    return `M${x1} ${y1} Q${mx.toFixed(1)} ${my.toFixed(1)} ${x2} ${y2}`;
  }
  const GLYPH = { // tiny ink drawings, about 20 units across
    patient: '<path d="M-10 0 Q0 -9 10 0 Q0 9 -10 0 Z"/><circle r="3.4"/><circle r="1.2" class="fill"/>',
    needle: '<circle r="9"/><path d="M0 -7.5 L2.8 0 L0 7.5 L-2.8 0 Z"/><path d="M0 -7.5 L2.8 0 L-2.8 0 Z" class="fill"/>',
    rumour: '<path d="M-7 -8 H7 V8 H-7 Z"/><path d="M-4 -3 H4 M-4 1 H4 M-4 5 H1"/><circle cy="-8" r="1.8" class="fill"/>',
    dusk: '<path d="M3 -9 A9 9 0 1 0 3 9 A7 7 0 1 1 3 -9 Z"/><path d="M7 -6 l1 2 2 1 -2 1 -1 2 -1 -2 -2 -1 2 -1z" class="fill"/>',
    pencil: '<path d="M-8 8 L-6 2 L5 -9 L9 -5 L-2 6 Z"/><path d="M-6 2 L-2 6 M3 -7 L7 -3"/>',
    charcoal: '<path d="M-9 5 L5 -9 L9 -5 L-5 9 Z" class="fill"/><path d="M-9 9 Q-2 6 2 9 T10 8"/>',
    margin: '<path d="M-8 -7 V8 M-5 -5 H8 M-5 -1 H8 M-5 3 H8 M-5 7 H3"/>',
    stampink: '<path d="M-8 9 H8 V5 H-8 Z M-3 5 V-2 H3 V5 M-5 -2 H5 Q5 -9 0 -9 Q-5 -9 -5 -2"/>',
    wash: '<path d="M0 -9 Q8 1 0 8 Q-8 1 0 -9 Z"/><path d="M-3 2 Q0 6 3 2" />',
    living: '<path d="M0 9 V-1 M0 -1 Q-8 -3 -7 -9 Q0 -8 0 -1 M0 2 Q7 0 8 -5 Q2 -6 0 2"/>',
    stride: '<path d="M-5 -9 V2 H5 Q9 2 9 6 V8 H-7 Q-7 0 -5 -9 Z"/><path d="M-6 5 H9"/>',
    river: '<path d="M-9 -3 Q-6.5 -6 -4.5 -3 T0 -3 T4.5 -3 T9 -3 M-9 3 Q-6.5 0 -4.5 3 T0 3 T4.5 3 T9 3"/>',
    cairn: '<ellipse cy="6" rx="8" ry="3"/><ellipse cy="0" rx="6" ry="2.6"/><ellipse cy="-5" rx="4" ry="2.2"/><circle cy="-8.6" r="1.6" class="fill"/>',
    trail: '<path d="M-9 8 Q-4 0 0 2 T9 -8" stroke-dasharray="1.5 3.2"/><circle cx="9" cy="-8" r="2" class="fill"/>',
    longway: '<circle r="9"/><path d="M0 -12 V12 M-12 0 H12" stroke-dasharray="2 2.5"/><path d="M0 -6 L2 0 L0 6 L-2 0 Z" class="fill"/>',
  };

  // ------------------------------------------------------------------ the panel
  const BX = [120, 360, 600], TY = [380, 286, 192, 98];
  const pos = (s) => [BX[s.br] + s.col * 64, TY[s.tier]];
  function label(x, y, text, size, fill, cls = '') { // one or two hand-lettered lines with a paper halo, so ink lines pass behind
    let lines = [text];
    if (text.length > 14) { const mid = text.length / 2; let best = -1; for (let i = 0; i < text.length; i++) if (text[i] === ' ' && (best < 0 || Math.abs(i - mid) < Math.abs(best - mid))) best = i; if (best > 0) lines = [text.slice(0, best), text.slice(best + 1)]; }
    return `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" fill="${fill}" class="halo ${cls}">${lines.map((l, i) => `<tspan x="${x}" dy="${i ? size * 1.02 : 0}">${esc(l)}</tspan>`).join('')}</text>`;
  }
  let sel = 'patient', rubArmed = false;
  function renderTree() {
    let svg = `<defs>
      <filter id="fcWash" x="-30%" y="-30%" width="160%" height="160%"><feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="9"/><feGaussianBlur stdDeviation="0.8"/></filter>
      <filter id="fcInk" filterUnits="userSpaceOnUse" x="0" y="0" width="720" height="500"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" seed="2"/><feDisplacementMap in="SourceGraphic" scale="1.4"/></filter></defs>`;
    // the inkwell every branch grows from
    svg += `<g filter="url(#fcInk)" stroke="#17141f" stroke-width="2" fill="none">
      <path d="M336 494 Q333 474 345 469 L375 469 Q387 474 384 494 Z" fill="#17141f"/><path d="M349 469 V461 H371 V469"/>
      <path d="M366 464 L410 446" stroke-width="1.6"/><path d="M410 446 C420 436 438 430 450 428 C444 437 428 447 412 450 Z" fill="#fffdf7"/><path d="M414 447 L444 431" stroke-width="1"/></g>
      <text x="420" y="490" class="hand" font-size="17" fill="#5b5566">ink well</text>`;
    // stems from the inkwell to each branch root
    BRANCHES.forEach((b, i) => {
      const [x, y] = [BX[i], TY[0]], d = i === 1 ? `M357 461 L357 ${y + 24}` : `M${i ? 370 : 350} 466 C${i ? 470 : 250} 470 ${x} 462 ${x} ${y + 24}`;
      svg += `<path d="${d}" stroke="#17141f" stroke-width="1.8" fill="none" filter="url(#fcInk)"/>`;
    });
    for (const s of SKILLS) for (const r of s.req) {
      const [x1, y1] = pos(SK[r]), [x2, y2] = pos(s), on = has(r);
      svg += `<path d="${wobblyLine(x1, y1 - 27, x2, y2 + 27, hash(r + s.id), (x2 - x1) * -0.15)}" stroke="${on ? '#17141f' : '#a49dab'}" stroke-width="${on ? 1.8 : 1.4}" ${on ? '' : 'stroke-dasharray="4 5"'} fill="none" filter="url(#fcInk)"/>`;
    }
    BRANCHES.forEach((b, i) => {
      svg += `<text x="${BX[i]}" y="34" text-anchor="middle" font-size="25" fill="#17141f">${esc(b.name)}</text><text x="${BX[i]}" y="53" text-anchor="middle" class="hand halo" font-size="17" fill="${b.ink}">${esc(b.blurb)}</text>`;
    });
    for (const s of SKILLS) {
      const [x, y] = pos(s), b = BRANCHES[s.br], own = has(s.id), ok = reqMet(s), av = canLearn(s), h = hash(s.id), R = s.tier === 3 ? 27 : 23;
      svg += `<g class="node ${own ? 'own' : ''} ${av ? 'avail' : ''} ${s.id === sel ? 'sel' : ''}" data-id="${s.id}" tabindex="0" role="button" aria-label="${esc(s.name)}${own ? ', learned' : ''}">`;
      svg += `<circle cx="${x}" cy="${y}" r="${R + 8}" fill="transparent"/>`;
      if (own) svg += `<circle cx="${x}" cy="${y}" r="${R + 2}" fill="${b.col}" opacity=".5" filter="url(#fcWash)"/>`;
      svg += `<path class="ring" d="${wobblyCircle(x, y, R, h)}" stroke="${ok || own ? '#17141f' : '#a49dab'}" stroke-width="${own ? 2.4 : 1.8}" fill="${own ? 'none' : '#fffdf7'}" ${ok || own ? '' : 'stroke-dasharray="3 4"'}/>`;
      if (own) svg += `<path d="${wobblyCircle(x, y, R - 3.5, h + 7, 1.1)}" stroke="#17141f" stroke-width="1" fill="none" opacity=".55"/>`;
      if (av) svg += `<path class="pencil" d="${wobblyCircle(x, y, R + 5, h + 3, 2.2)}" stroke="${b.col}" stroke-width="2.2" stroke-dasharray="5 4" fill="none"/>`;
      svg += `<path class="selring" d="${wobblyCircle(x, y, R + 10, h + 5, 2)}" stroke="#f5a60f" stroke-width="2.6" stroke-dasharray="2 6" stroke-linecap="round" fill="none"/>`;
      svg += `<g transform="translate(${x} ${y}) scale(${s.tier === 3 ? 1.25 : 1.05})" stroke="${ok || own ? '#17141f' : '#a49dab'}" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round">${GLYPH[s.id].replace(/class="fill"/g, `fill="${ok || own ? '#17141f' : '#a49dab'}"`)}</g>`;
      svg += label(x, y + R + 17, s.name, 14.5, ok || own ? '#17141f' : '#8d8696');
      if (!own) { const dx = x + R + 1 + String(s.cost).length * 8.4 + 3; svg += `<text x="${x + R + 1}" y="${y - R + 5}" class="hand halo" font-size="17" fill="${b.ink}">${s.cost}</text><path d="M${dx} ${y - R - 6} q3.4 5 0 7.6 q-3.4 -2.6 0 -7.6z" fill="${b.ink}"/>`; }
      svg += '</g>';
    }
    $('#fcTree').innerHTML = svg;
  }
  function renderInfo() {
    const s = SK[sel], b = BRANCHES[s.br], own = has(s.id), left = inkLeft();
    let why = '';
    if (!own && !reqMet(s)) why = `First learn ${s.req.map((r) => SK[r].name.toLowerCase()).join(' and ')}.`;
    else if (!own && left < s.cost) why = `You need ${s.cost - left} more drop${s.cost - left === 1 ? '' : 's'} of ink.`;
    $('#fcInfo').innerHTML = `<span class="tag" style="border-color:${b.col};color:${b.ink}">${esc(b.name)}</span>
      <h2>${esc(s.name)}</h2><div class="fc-cost">${own ? 'Learned' : `${s.cost} drops of ink`}</div><p>${esc(s.desc)}</p>
      ${why ? `<p class="fc-why">${esc(why)}</p>` : ''}
      <button class="fc-learn" ${canLearn(s) ? '' : 'disabled'}>${own ? 'Learned' : 'Learn it'}</button>`;
  }
  function renderFoot() {
    const p = inkParts(), left = p.finds + p.stamps + p.studies - p.spent;
    $('#fcInkLine').innerHTML = `<b>${left}</b> drop${left === 1 ? '' : 's'} of ink to spend · ${p.finds} from your notebook, ${p.stamps} from stamps, ${p.studies} from field studies · ${p.spent} spent`;
    $('#fcRub').textContent = rubArmed ? 'Really? Click again' : 'Rub it all out';
    $('#fcRub').hidden = !p.spent;
    $('#fcCopy').hidden = !Object.values(st.notes).some((n) => n && n.trim());
  }
  function renderCraft() { renderTree(); renderInfo(); renderStudies(); renderFoot(); }
  function openCraft() {
    if (!$('#slip').hidden) return; // the naming slip comes first
    if (A()?.close) A().close();
    $('#craft').hidden = false; rubArmed = false;
    if (!canLearn(SK[sel])) { const first = SKILLS.find(canLearn); if (first) sel = first.id; }
    renderCraft();
  }
  const closeCraft = () => { $('#craft').hidden = true; };

  $('#fcTree').addEventListener('click', (e) => { const n = e.target.closest('.node'); if (!n) return; sel = n.dataset.id; rubArmed = false; renderCraft(); });
  $('#fcTree').addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('.node')) { e.preventDefault(); sel = e.target.closest('.node').dataset.id; renderCraft(); $(`#fcTree .node[data-id="${sel}"]`)?.focus(); } });
  $('#fcInfo').addEventListener('click', (e) => {
    if (!e.target.closest('.fc-learn')) return;
    const s = SK[sel]; if (!canLearn(s)) return;
    st.learned[s.id] = Date.now(); save(); applyLooks();
    A()?.toast?.(`<b>${esc(s.name)}</b><span>Learned. ${esc(s.desc)}</span>`);
    renderCraft(); updateBadge();
  });
  $('#fcRub').addEventListener('click', () => {
    if (!rubArmed) { rubArmed = true; renderFoot(); return; }
    rubArmed = false; st.learned = {}; save(); applyLooks(); renderCraft(); updateBadge();
    A()?.toast?.('<b>Rubbed out</b><span>Every drop of ink is back in the well.</span>');
  });
  $('#fcCopy').addEventListener('click', async () => {
    const Wt = A()?.Wt || {}, x = X() || {};
    const lines = ['Aerothaea game: margin notes (' + new Date().toLocaleDateString() + ')', ''];
    for (const [id, n] of Object.entries(st.notes)) if (n && n.trim()) lines.push(`- ${Wt[id]?.name || id}${x.names?.[id] ? ` (playing as ${x.names[id]})` : ''} · ${Wt[id]?.cat || ''}: ${n.trim()}`);
    const t = lines.join('\n');
    try { await navigator.clipboard.writeText(t); $('#fcCopy').textContent = 'Copied'; setTimeout(() => { $('#fcCopy').textContent = 'Copy my margin notes'; }, 1800); }
    catch { const o = $('#fcCopyOut'); o.hidden = false; o.value = t; o.focus(); o.select(); }
  });
  $('#bCraft').addEventListener('click', () => ($('#craft').hidden ? openCraft() : closeCraft()));
  addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    if (e.code === 'KeyK') { $('#craft').hidden ? openCraft() : closeCraft(); }
    if (e.code === 'KeyC' && has('cairn') && $('#craft').hidden) stackCairn();
  });

  // ------------------------------------------------------------------ field studies: three small goals each game day
  const STUDIES = [
    { id: 'two', text: 'Add two new things to your notebook', goal: 2, ev: 'found' },
    { id: 'plant', text: 'Sketch a plant', goal: 1, ev: 'found:Plants' },
    { id: 'creature', text: 'Sketch a creature', goal: 1, ev: 'found:Creatures' },
    { id: 'curio', text: 'Sketch a curio', goal: 1, ev: 'found:Curios' },
    { id: 'word', text: 'Pick up a new word', goal: 1, ev: 'found:Words' },
    { id: 'place', text: 'Arrive somewhere new', goal: 1, ev: 'found:Places' },
    { id: 'night', text: 'Sketch something between dusk and dawn', goal: 1, ev: 'found:night' },
    { id: 'paces', text: 'Walk 600 paces', goal: 600, ev: 'paces' },
    { id: 'swim', text: 'Swim 80 paces of open water', goal: 80, ev: 'swim' },
    { id: 'rumour', text: 'Read the rumour board', goal: 1, ev: 'rumour' },
    { id: 'talk', text: 'Talk to someone', goal: 1, ev: 'talk' },
    { id: 'stamp', text: 'Stamp two entries in your notebook', goal: 2, ev: 'stamp' },
    { id: 'door', text: 'Step through one of the standing doors', goal: 1, ev: 'door' },
  ];
  const STUDY_BY = Object.fromEntries(STUDIES.map((s) => [s.id, s]));
  function feasible(s) {
    const a = A(); if (!a) return false;
    const x = a.xA, Zi = a.Zi || [];
    const unfound = (cat) => Zi.some((e) => (!cat || e.cat === cat) && !x.found[e.id]);
    if (s.ev === 'found' ) return Zi.filter((e) => !x.found[e.id]).length >= 2;
    if (s.ev === 'found:night') return unfound(null);
    if (s.ev.startsWith('found:')) return unfound(s.ev.slice(6));
    if (s.ev === 'stamp') return Object.keys(x.found).filter((k) => a.Wt[k] && !x.stamps[k]).length >= 2;
    return true;
  }
  function ensureStudies() {
    const a = A(); if (!a) return;
    const day = a.day;
    if (st.studies && st.studies.day === day) return;
    const R = rnd(hash('day' + day)), pool = STUDIES.filter(feasible);
    for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    st.studies = { day, picks: pool.slice(0, 3).map((s) => s.id), prog: {}, done: {}, page: false };
    saveSoon();
  }
  function studyEvent(ev, n = 1) {
    ensureStudies(); const S = st.studies; if (!S) return;
    for (const id of S.picks) {
      const s = STUDY_BY[id];
      if (S.done[id] || !(s.ev === ev || (s.ev === 'found' && ev.startsWith('found:') && ev !== 'found:night'))) continue;
      S.prog[id] = Math.min(s.goal, (S.prog[id] || 0) + n);
      if (S.prog[id] >= s.goal) {
        S.done[id] = true; st.studyInk += 3;
        A()?.toast?.(`<b>Field study done</b><span>${esc(s.text)} · three drops of ink</span>`);
        if (!S.page && S.picks.every((p) => S.done[p])) { S.page = true; st.studyInk += 2; setTimeout(() => A()?.toast?.('<b>A full page of studies</b><span>Two more drops of ink for finishing all three today.</span>'), 1200); }
        updateBadge();
      }
    }
    saveSoon();
    if (!$('#craft').hidden) renderStudies();
  }
  function renderStudies() {
    ensureStudies(); const S = st.studies; if (!S) return;
    $('#fcStudies').innerHTML = `<h3>Today's field studies <small>day ${S.day}</small></h3><ul>${S.picks.map((id) => {
      const s = STUDY_BY[id], p = S.prog[id] || 0, d = S.done[id];
      return `<li class="${d ? 'done' : ''}"><i>${d ? '✓' : ''}</i><span>${esc(s.text)}${s.goal > 1 && !d ? `<small>${Math.floor(p)} of ${s.goal}</small>` : ''}</span></li>`;
    }).join('')}</ul><p class="note">Three drops of ink for each, and two more for finishing all three. New studies come with each new day.</p>`;
  }

  // ------------------------------------------------------------------ watching the game
  const foundQueue = [];
  let lastStampCount = null, lastWorld = null, last = null, trailT = 0, needleTarget = null, prevLearnable = 0;
  function handleFound(id) {
    const a = A(), e = a?.Wt?.[id]; if (!e) return;
    const hour = a.hour, night = hour > 17.6 || hour < 5.5;
    st.log[id] = { day: a.day, hour: Math.round(hour * 100) / 100, world: a.W?.id || 'region' };
    studyEvent('found:' + e.cat);
    if (night && ['Creatures', 'Plants', 'Curios', 'Landmarks', 'Words'].includes(e.cat)) studyEvent('found:night');
    updateBadge(); saveSoon();
  }
  function tick() {
    const a = A(); if (!a || !a.xA) return;
    while (foundQueue.length) handleFound(foundQueue.shift());
    ensureStudies();
    // stamps given
    const sc = Object.keys(a.xA.stamps || {}).filter((k) => a.xA.stamps[k]).length;
    if (lastStampCount !== null && sc > lastStampCount) { studyEvent('stamp', sc - lastStampCount); updateBadge(); }
    lastStampCount = sc;
    // doors
    const wid = a.W?.id;
    if (lastWorld && wid && wid !== lastWorld) { if (wid !== 'region') studyEvent('door'); last = null; buildCairns(); }
    lastWorld = wid;
    // paces and swimming
    const P = a.P;
    if (last) {
      const d = Math.hypot(P.x - last[0], P.z - last[1]);
      if (d > 0.05 && d < 8) { if (P.swim) { st.swum += d; studyEvent('swim', d); } else { st.paces += d; studyEvent('paces', d); } }
    }
    last = [P.x, P.z];
    // the pencil trail, one point every few paces
    trailT -= 0.25;
    if (trailT <= 0) {
      trailT = 1.5;
      const tr = (st.trail[wid] ||= []), lp = tr[tr.length - 1];
      if (!lp || Math.hypot(lp[0] - P.x, lp[1] - P.z) > 2.5) { tr.push([Math.round(P.x * 10) / 10, Math.round(P.z * 10) / 10]); if (tr.length > 1500) tr.splice(0, tr.length - 1500); saveSoon(); }
    }
    updateNeedle(); updateStir();
  }
  setInterval(tick, 250);

  // rumour board and conversations: watch the speech sheet open
  const speechSeen = new MutationObserver(() => {
    const sp = $('#speech'); if (sp.hidden) return;
    const t = $('#speechBody h2')?.textContent || '';
    if (t) studyEvent(t === 'The rumour board' ? 'rumour' : 'talk');
  });
  speechSeen.observe($('#speech'), { attributes: true, attributeFilter: ['hidden'] });
  speechSeen.observe($('#speechBody'), { childList: true });

  function updateBadge() {
    const n = SKILLS.filter(canLearn).length, b = $('#fcBadge');
    b.textContent = inkLeft(); b.classList.toggle('on', n > 0);
    if (n > 0 && prevLearnable === 0 && A()) A().toast?.('<b>Enough ink</b><span>You can learn something new in your field craft. Press K or tap Craft.</span>');
    prevLearnable = n;
  }

  // ------------------------------------------------------------------ the seeking needle
  const KIND = { Creatures: 'Something that moves', Plants: 'A plant', Curios: 'A curio', Words: 'A word to learn', Landmarks: 'A landmark' };
  function targetXZ(t) { return t.c ? [t.c.x, t.c.z] : [t.pos.x, t.pos.z]; }
  function updateNeedle() {
    const a = A(), el = $('#fcNeedle');
    if (!has('needle') || !a || !a.cam || a.close && !$('#book').hidden || !$('#map').hidden || !$('#craft').hidden) { el.hidden = true; return; }
    const P = a.P, x = a.xA; let best = null, bd = 60;
    for (const t of a.W.targets) {
      if (!t.id || x.found[t.id]) continue;
      if (t.c && (!has('dusk') || !t.c.outer.visible)) continue;
      if (t.roost && !t.roost.roost.visible) continue;
      const [tx, tz] = targetXZ(t), d = Math.hypot(tx - P.x, tz - P.z);
      if (d < t.r * window.__fc.k('reach')) continue; // already offered by the sketch button: point at the next one
      if (d < bd) { bd = d; best = t; }
    }
    needleTarget = best;
    if (!best) { el.hidden = true; return; }
    el.hidden = false;
    const [tx, tz] = targetXZ(best), cam = a.cam.position, fx = P.x - cam.x, fz = P.z - cam.z, vx = tx - P.x, vz = tz - P.z;
    const ang = Math.atan2(fx * vz - fz * vx, fx * vx + fz * vz);
    $('#fcNeedle .arm').style.transform = `rotate(${(ang * 180 / Math.PI).toFixed(1)}deg)`;
    const e = a.Wt[best.id];
    $('#fcNeedleWhat').textContent = KIND[e?.cat] || 'Something';
    $('#fcNeedleHow').textContent = `about ${Math.max(5, Math.round(bd / 5) * 5)} paces`;
  }
  function updateStir() {
    const a = A(), el = $('#fcStir'); if (!a) return;
    if (!has('dusk')) { el.textContent = ''; return; }
    const h = a.hour;
    el.textContent = h > 19.5 || h < 5.5 ? 'night and dusk flyers are about' : h > 17.6 ? 'dusk flyers are about' : '';
  }

  // ------------------------------------------------------------------ cairns
  const cairnMeshes = {};
  function makeCairn(T, seed) {
    const g = new T.Group(), R = rnd(seed), cols = ['#9c94a8', '#b9b1a4', '#7f7890', '#c9c0d8'];
    let y = 0;
    for (let i = 0; i < 4; i++) {
      const r = 0.42 - i * 0.08 + R() * 0.05;
      const m = new T.Mesh(new T.Dodeca(r, 0), new T.Lambert({ color: cols[i % 4], flatShading: true }));
      m.scale.set(1, 0.55, 1); y += r * 0.55 * (i ? 1.6 : 1); m.position.set((R() - 0.5) * 0.1, y, (R() - 0.5) * 0.1); m.rotation.set(R(), R() * 6, R());
      g.add(m); y += r * 0.25;
    }
    const tip = new T.Mesh(new T.Dodeca(0.09, 0), new T.Basic({ color: '#f5a60f' })); tip.position.y = y + 0.28; g.add(tip);
    g.userData.tip = tip;
    return g;
  }
  function buildCairns() {
    const a = A(); if (!a || !a.T) return;
    for (const wid in a.WORLDS) {
      const sc = a.WORLDS[wid].scene;
      for (const m of cairnMeshes[wid] || []) sc.remove(m);
      cairnMeshes[wid] = [];
      if (!has('cairn')) continue;
      for (const c of st.cairns[wid] || []) { const m = makeCairn(a.T, hash(wid + c[0] + c[1])); m.position.set(c[0], c[2], c[1]); sc.add(m); cairnMeshes[wid].push(m); }
    }
  }
  function stackCairn() {
    const a = A(); if (!a || !has('cairn') || a.P.swim) { if (a?.P?.swim) a.toast?.('<b>No cairn here</b><span>Stones sink. Try dry land.</span>'); return; }
    const wid = a.W.id, list = (st.cairns[wid] ||= []), y = a.h ? a.h(a.P.x, a.P.z) : a.P.y;
    let msg = 'Stacked where you stand. It is on your map now.';
    if (list.length >= 6) { list.shift(); msg = 'Stacked. Your oldest cairn here was taken back by the wind.'; }
    list.push([Math.round(a.P.x * 10) / 10, Math.round(a.P.z * 10) / 10, Math.round(y * 100) / 100]);
    save(); buildCairns();
    a.toast?.(`<b>A cairn</b><span>${msg}</span>`);
  }
  $('#fcCairn').addEventListener('click', stackCairn);
  let cairnSpin = 0;
  (function spin() { cairnSpin += 0.03; for (const k in cairnMeshes) for (const m of cairnMeshes[k]) { m.userData.tip.position.y += Math.sin(cairnSpin * 2 + m.position.x) * 0.002; m.userData.tip.rotation.y = cairnSpin; } requestAnimationFrame(spin); })();

  // ------------------------------------------------------------------ map overlays
  function mapF(x, z) { const g = A().W.g; return [x / g.WW + 0.5, z / g.WH + 0.5]; }
  const pct = (f) => `left:${(f[0] * 100).toFixed(2)}%;top:${(f[1] * 100).toFixed(2)}%`;
  function decorateMap() {
    const a = A(), pins = $('#mapPins');
    if (!a || $('#map').hidden || pins.querySelector('.fc')) return;
    let html = '';
    const wid = a.W.id, x = a.xA;
    if (has('trail')) {
      const tr = st.trail[wid] || [];
      if (tr.length > 1) html += `<svg class="fc fc-trail" viewBox="0 0 1000 1000" preserveAspectRatio="none"><polyline points="${tr.map(([px, pz]) => { const f = mapF(px, pz); return (f[0] * 1000).toFixed(1) + ',' + (f[1] * 1000).toFixed(1); }).join(' ')}"/></svg>`;
    }
    if (has('pencil')) {
      const seen = new Set();
      for (const t of a.W.targets) {
        if (!t.id || x.found[t.id] || seen.has(t.id)) continue;
        const [tx, tz] = t.c ? t.c.home : targetXZ(t);
        if (Math.hypot(tx - a.P.x, tz - a.P.z) > 70) continue;
        seen.add(t.id); html += `<i class="fc fc-ring" style="${pct(mapF(tx, tz))}" title="Not in your notebook yet"></i>`;
      }
    }
    if (has('longway')) {
      const seen = new Set();
      for (const t of a.W.targets) {
        if (!t.id || !x.found[t.id] || seen.has(t.id) || t.kind === 'landmark') continue;
        seen.add(t.id);
        const [tx, tz] = t.c ? t.c.home : [t.pos.x, t.pos.z], name = a.Wt[t.id] ? (x.names[t.id] || a.Wt[t.id].name) : 'this spot';
        html += `<button class="dot go fc fc-far" data-x="${tx}" data-z="${tz}" style="${pct(mapF(tx, tz))}" title="Travel to ${esc(name)}" aria-label="Travel to ${esc(name)}"></button>`;
      }
    }
    if (has('cairn')) for (const c of st.cairns[wid] || []) html += `<button class="dot go fc fc-cairn" data-x="${c[0]}" data-z="${c[1]}" style="${pct(mapF(c[0], c[1]))}" title="Travel to your cairn" aria-label="Travel to your cairn"></button>`;
    if (!html) return;
    const me = pins.querySelector('.me');
    pins.insertAdjacentHTML('afterbegin', html);
    if (me) pins.appendChild(me); // keep the pink arrow on top
    {
      const cap = $('#mapCap'), bits = [];
      if (has('trail')) bits.push('the dotted line is where you have walked');
      if (has('pencil')) bits.push('pencil rings are things nearby you have not found');
      if (has('cairn')) bits.push('grey dots are your cairns');
      if (has('longway')) bits.push('dashed dots can be travelled to');
      if (bits.length) cap.textContent += ' Field craft: ' + bits.join('; ') + '.';
    }
  }
  new MutationObserver(decorateMap).observe($('#mapPins'), { childList: true });

  // ------------------------------------------------------------------ notebook: margin notes, washes, living sketches
  let lastEntry = null;
  $('#book').addEventListener('click', (e) => { const c = e.target.closest('button[data-id]'); if (c) lastEntry = c.dataset.id; }, true);
  $('#speech').addEventListener('click', (e) => { const o = e.target.closest('.open'); if (o) lastEntry = o.dataset.word; }, true);
  function decorateBook() {
    const a = A(); if (!a || $('#book').hidden) return;
    for (const c of document.querySelectorAll('#page .card[data-id]')) {
      if (c.dataset.fcCat) continue;
      const e = a.Wt[c.dataset.id]; if (!e) continue;
      c.dataset.fcCat = e.cat;
      if (!c.classList.contains('unseen') && (e.cat === 'Creatures' || e.cat === 'Plants')) c.classList.add('fc-alive');
    }
    const art = $('#page article.entry');
    if (art && !art.dataset.fc) {
      const h2 = art.querySelector('h2')?.textContent, label = (k) => a.xA.names[k] || a.Wt[k].name;
      let id = lastEntry && a.Wt[lastEntry] && label(lastEntry) === h2 ? lastEntry : null;
      if (!id) id = (a.Zi.find((z) => a.xA.found[z.id] && label(z.id) === h2) || {}).id;
      if (!id) return;
      const e = a.Wt[id];
      art.dataset.fc = id; art.dataset.fcCat = e.cat;
      if (e.cat === 'Creatures' || e.cat === 'Plants') art.classList.add('fc-alive');
      if (has('living') && st.log[id]) {
        const L = st.log[id], hh = Math.floor(L.hour), mm = Math.floor((L.hour - hh) * 60);
        art.querySelector('h2').insertAdjacentHTML('afterend', `<p class="fc-when">Sketched on day ${L.day} at ${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}</p>`);
      }
      if (has('margin')) {
        art.insertAdjacentHTML('beforeend', `<div class="fc-note-wrap"><h3>Your margin note</h3><textarea class="fc-note" maxlength="400" placeholder="A line of your own…" aria-label="Your margin note">${esc(st.notes[id] || '')}</textarea><p class="note">Kept in this browser with your field craft. Copy them all from the Field craft page.</p></div>`);
        art.querySelector('.fc-note').addEventListener('input', (ev) => { st.notes[id] = ev.target.value; saveSoon(); });
      }
    }
  }
  new MutationObserver(decorateBook).observe($('#page'), { childList: true });

  function applyLooks() {
    document.body.classList.toggle('fc-wash', has('wash'));
    document.body.classList.toggle('fc-living', has('living'));
    $('#fcCairn').hidden = !has('cairn');
    buildCairns();
  }

  // ------------------------------------------------------------------ start once the world is built
  (function boot() {
    const a = A();
    if (!a || !a.xA || !a.W) { setTimeout(boot, 300); return; }
    lastWorld = a.W.id;
    applyLooks(); ensureStudies(); updateBadge();
    // cairns for realms built later
    let known = Object.keys(a.WORLDS).length;
    setInterval(() => { const n = Object.keys(a.WORLDS).length; if (n !== known) { known = n; buildCairns(); } }, 1000);
  })();
})();
