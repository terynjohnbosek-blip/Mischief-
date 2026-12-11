import { CREATURES, PLANTS, CURIOS, WORDS, PLACES, SOURCES, MAP_LABELS, LANDMARKS, REALMS, INSECTS } from './data.js';
import { FINDS, TOOLS, PICK_NAME, BLADES, HILTS, POMMELS, SHAPES as SWORD_SHAPES, FORGE_NAME } from './data4.js';

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const CATS = ['Creatures', 'Insects', 'Plants', 'Finds', 'Curios', 'Words', 'Landmarks', 'Places'];
export const ENTRIES = [
  ...CREATURES.map((c) => ({ ...c, cat: 'Creatures' })),
  ...INSECTS.map((c) => ({ ...c, cat: 'Insects' })),
  ...FINDS.map((f) => ({ ...f, cat: 'Finds', note: f.tier ? 'Mine it with ' + PICK_NAME[f.tier] + ' or better.' : 'Pick it up by hand.' })),
  ...PLANTS.map((p) => ({ ...p, cat: 'Plants', src: 'life' })),
  ...CURIOS.map((c) => ({ ...c, cat: 'Curios', src: 'curio' })),
  ...WORDS.map((w) => ({ ...w, name: w.word, cat: 'Words', src: w.src || 'dict' })),
  ...LANDMARKS.map((l) => ({ ...l, cat: 'Landmarks', src: 'game' })),
  ...PLACES.map((p) => ({ ...p, cat: 'Places', src: p.world && p.world !== 'region' ? 'game' : 'map' })),
];
export const BYID = Object.fromEntries(ENTRIES.map((e) => [e.id, e]));
const WORLDNAME = { region: 'Your map region', fabric: 'Fabric Realm', clay: 'Clay Realm', artists: 'Artists & Writers' };
const PLACE_CROP = { 'pl-crest': [300, 190], 'pl-pine': [430, 440], 'pl-west': [225, 590], 'pl-heart': [485, 720], 'pl-isles': [715, 560], 'pl-teeth': [110, 1080], 'pl-forest': [250, 840], 'pl-plain': [560, 1290], 'pl-river': [450, 1000] };
const SWATCH = { fabric: 'linear-gradient(135deg,#ff8fa0 0 25%,#f5c65a 25% 50%,#4fc1b5 50% 75%,#c2a8f0 75%)', clay: 'repeating-linear-gradient(0deg,#d9734e 0 14px,#e08a5a 14px 28px,#c86440 28px 42px)', artists: 'radial-gradient(circle at 30% 35%,#ff3d7f 0 14%,transparent 15%),radial-gradient(circle at 70% 60%,#00c2a8 0 16%,transparent 17%),radial-gradient(circle at 45% 75%,#ffd23f 0 10%,transparent 11%),#f7f5f0' };

// ---------- saved state (this browser only) ----------
const KEY = 'aerothaea-slice-one-v1';
export const S = { found: {}, stamps: {}, names: {}, region: undefined, hour: 8.5, day: 1, pos: null, seenHelp: false, quality: 'high', inv: {}, tools: {}, swords: [], carry: 'staff', mined: {} };
try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { /* no storage: play without saving */ }
export function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignore */ } }

let thumbFn = () => null, mapFn = () => null, qualityFn = () => {}, runFn = () => {}, soundFn = () => false, talkFn = () => {}, travelFn = () => {}, lookFn = () => {}, worldName = null;
export function init({ thumb, mapInfo, onQuality, onRun, onSound, onTalk, onTravel, onLook }) {
  thumbFn = thumb; mapFn = mapInfo; qualityFn = onQuality; runFn = onRun; soundFn = onSound; talkFn = onTalk; travelFn = onTravel; lookFn = onLook;
  $('#bTalk').onclick = () => talkFn(); $('#forge [data-close]').onclick = () => ($('#forge').hidden = true); $('#forgeBody').addEventListener('click', onForgeClick); $('#speech [data-close]').onclick = () => ($('#speech').hidden = true); $('#bLook').onclick = openLook; $('#ward [data-close]').onclick = () => ($('#ward').hidden = true);
  $('#mapPins').onclick = (ev) => { const b = ev.target.closest('button[data-x]'); if (b) travelFn(+b.dataset.x, +b.dataset.z); };
  const snd = $('#bSound'); let sOn = false; const setS = (v) => { sOn = v && soundFn(v); if (!v) soundFn(false); snd.textContent = 'Sound: ' + (sOn ? 'On' : 'Off'); };
  snd.onclick = () => setS(!sOn); $('#help .withSound').onclick = () => { setS(true); $('#help').hidden = true; S.seenHelp = true; save(); };
  $('#bBook').onclick = () => openBook();
  $('#bMap').onclick = openMap;
  for (const b of document.querySelectorAll('[data-close]')) b.onclick = closeAll;
  $('#book').addEventListener('click', onBookClick);
  $('#bCopy').onclick = copyStamps;
  refreshQuality(); $('#bQuality').onclick = () => { S.quality = S.quality === 'low' ? 'high' : 'low'; save(); refreshQuality(); qualityFn(); };
  const run = $('#bRun'); run.onclick = () => { const on = run.getAttribute('aria-pressed') !== 'true'; run.setAttribute('aria-pressed', on); runFn(on); };
  updateCount();
  if (S.region === undefined) openSlip(); else { setRegion(); maybeHelp(); }
}
export function refreshQuality() { $('#bQuality').textContent = 'Graphics: ' + (S.quality === 'low' ? 'Light' : 'Full'); }
export const anyOpen = () => !!document.querySelector('[data-fc-modal]:not([hidden])') || ($('#craft') && !$('#craft').hidden) || !$('#book').hidden || !$('#map').hidden || !$('#slip').hidden || !$('#speech').hidden || !$('#ward').hidden || !$('#forge').hidden;
export function closeAll() { document.querySelectorAll('[data-fc-modal]').forEach((e) => (e.hidden = true)); if ($('#craft')) $('#craft').hidden = true; $('#book').hidden = true; $('#map').hidden = true; $('#speech').hidden = true; $('#ward').hidden = true; $('#forge').hidden = true; if (S.region !== undefined) $('#slip').hidden = true; }
let talkTarget = null;
export function showTalk(t) { if (t === talkTarget) return; talkTarget = t; const b = $('#bTalk'); b.hidden = !t; if (t) b.textContent = t.type === 'board' ? 'Read the rumour board' : t.type === 'forge' ? t.label : 'Talk to ' + t.role; }
export function speech({ title, quote, word, fresh, lines }) {
  const s = $('#speech'); s.hidden = false;
  $('#speechBody').innerHTML = `<h2>${esc(title)}</h2>` + (lines ? `<ul class="rumours">${lines.map((l) => `<li>${esc(l)}</li>`).join('')}</ul><p class="note">Rumours point at things you have not found yet. Read the board again for new ones.</p>`
    : `<p class="quote">“${esc(quote)}”</p>${word ? `<p class="note">${fresh ? 'New word in your notebook: ' : 'From your dictionary: '}<b>${esc(word.word)}</b> (${esc(word.id)}). The speaker is a game proposal; the line is your example sentence.</p><button class="open" data-word="${esc(word.id)}">Open in notebook</button>` : ''}`);
  const o = s.querySelector('.open'); if (o) o.onclick = () => { s.hidden = true; openBook('Words', o.dataset.word); };
}
const SHAPES = [['wanderer', 'Hooded wanderer'], ['sprite', 'Round sprite'], ['heron', 'Tall heron'], ['clay', 'Clay figure']];
const CLOAKS = ['#ff5d8f', '#13a89c', '#f5a60f', '#6e4cf0', '#2f6b45', '#e85d3a', '#4d6fb3', '#1d1822'], ACCENTS = ['#7dfff0', '#ffd23f', '#ff9ad5', '#b8ff6a', '#ffffff', '#ff8a3d'];
function openLook() {
  const L0 = S.look || {}, w = $('#ward'); w.hidden = false;
  const row = (name, opts, key, cur) => `<h3>${name}</h3><div class="sw">${opts.map((c) => `<button data-k="${key}" data-v="${c}" aria-pressed="${c === cur}" style="--c:${c}" aria-label="${c}"></button>`).join('')}</div>`;
  $('#wardBody').innerHTML = `<h2>Your look</h2><p class="note">Your resident's species is left open; these are game proposals.</p><h3>Shape</h3><div class="shapes">${SHAPES.map(([v, l]) => `<button data-k="shape" data-v="${v}" aria-pressed="${(L0.shape || 'wanderer') === v}">${l}</button>`).join('')}</div>` + row('Cloak', CLOAKS, 'cloak', L0.cloak || '#ff5d8f') + row('Glow', ACCENTS, 'accent', L0.accent || '#7dfff0');
  $('#wardBody').onclick = (ev) => { const b = ev.target.closest('button[data-k]'); if (!b) return; S.look = { ...(S.look || {}), [b.dataset.k]: b.dataset.v }; save(); lookFn(); openLook(); };
}

// ---------- the forge ----------
let forgeCtx = null; const draft = { blade: null, hilt: null, pommel: null, shape: 'straight' };
const FBY = Object.fromEntries(FINDS.map((f) => [f.id, f]));
const have = (id) => S.inv[id] || 0;
const needText = (needs) => Object.entries(needs).map(([id, n]) => `<span class="${have(id) >= n ? 'ok' : 'miss'}">${n} ${esc(FBY[id].name.toLowerCase())} (${have(id)})</span>`).join(', ');
export function openForge(ctx) { forgeCtx = ctx; $('#forge').hidden = false; renderForge(); }
export function renderForge() {
  const c = forgeCtx; if (!c) return;
  for (const k of ['blade', 'hilt', 'pommel']) { const need = k === 'blade' ? 3 : k === 'hilt' ? 2 : 1; if (draft[k] && have(draft[k]) < need) draft[k] = null; }
  const items = FINDS.filter((f) => have(f.id) > 0);
  const satchel = items.length ? `<div class="satchel">${items.map((f) => `<span class="it"><img src="${c.thumb(f.id)}" alt="">${esc(f.name)} <b>${have(f.id)}</b></span>`).join('')}</div>` : `<p class="note">Your satchel is empty. Look for glints in the tunnels, on rocky ground and along the beaches.</p>`;
  const tools = TOOLS.map((t) => { const made = !!S.tools[t.id], locked = t.after && !S.tools[t.after], ok = Object.entries(t.needs).every(([id, n]) => have(id) >= n);
    return `<div class="tool"><div><b>${esc(t.name)}</b>${made ? ' <span class="ok">made</span>' : ''}<br><small>${esc(t.does)}</small>${made ? '' : `<br><small>Needs ${needText(t.needs)}${locked ? `, and ${esc(TOOLS.find((q) => q.id === t.after).name.toLowerCase())} first` : ''}</small>`}</div>${made ? '' : `<button data-make="${t.id}" ${ok && !locked ? '' : 'disabled'}>Make</button>`}</div>`; }).join('');
  const choose = (k, table, need, optional) => { const opts = Object.keys(table).filter((id) => have(id) >= need); if (!opts.length && !optional) return `<p class="note">You need ${need} of the same find for a ${k}.</p>`;
    return `<div class="choose">${optional ? `<button data-part="${k}" data-v="" aria-pressed="${!draft[k]}">None</button>` : ''}${opts.map((id) => `<button data-part="${k}" data-v="${id}" aria-pressed="${draft[k] === id}">${esc(FBY[id].name)} (${have(id)})</button>`).join('')}</div>`; };
  const cost = {}; for (const [k, n] of [['blade', 3], ['hilt', 2], ['pommel', 1]]) if (draft[k]) cost[draft[k]] = (cost[draft[k]] || 0) + n;
  const short = Object.entries(cost).filter(([id, n]) => have(id) < n).map(([id]) => FBY[id].name.toLowerCase());
  const ready = draft.blade && draft.hilt && !short.length;
  const spec = { ...draft }, name = ready ? c.swordName(spec) : '';
  const sw = `<h3>Make a sword</h3><p class="note">A blade takes 3 of one find, a hilt 2, a pommel 1.</p>
    <div class="lbl">Blade</div>${choose('blade', BLADES, 3)}<div class="lbl">Hilt</div>${choose('hilt', HILTS, 2)}<div class="lbl">Pommel</div>${choose('pommel', POMMELS, 1, true)}
    <div class="lbl">Shape</div><div class="choose">${SWORD_SHAPES.map(([v]) => `<button data-part="shape" data-v="${v}" aria-pressed="${draft.shape === v}">${v[0].toUpperCase() + v.slice(1)}</button>`).join('')}</div>
    ${short.length ? `<p class="note">Not enough ${esc(short.join(' or '))} for all of those parts at once.</p>` : ''}${ready ? `<div class="preview"><img src="${c.preview(spec)}" alt=""><div><b>${esc(name)}</b><br><button data-forge class="open">Forge this sword</button></div></div>` : ''}`;
  const carryBtn = (v, label) => `<button data-carry="${v}" aria-pressed="${S.carry === v}">${esc(label)}</button>`;
  const picks = ['tl-ironpick', 'tl-copperpick', 'tl-stonepick'].find((id) => S.tools[id]);
  const carry = `<h3>Carry</h3><div class="choose">${carryBtn('staff', 'Staff')}${picks ? carryBtn('pick', TOOLS.find((t) => t.id === picks).name) : ''}${S.swords.map((w, i) => carryBtn('sw:' + i, w.name)).join('')}</div>`;
  $('#forgeBody').innerHTML = `<h2>${esc(c.title)}</h2><p class="note">Everything you make here is a game proposal.</p><h3>Your satchel</h3>${satchel}<h3>Tools</h3><div class="tools">${tools}</div>${sw}${carry}`;
}
function onForgeClick(ev) {
  const b = ev.target.closest('button'); if (!b || b.disabled) return; const c = forgeCtx;
  if (b.dataset.make) { const t = TOOLS.find((q) => q.id === b.dataset.make); for (const [id, n] of Object.entries(t.needs)) S.inv[id] -= n; S.tools[t.id] = Date.now(); save(); c.onMade(t); renderForge(); }
  else if (b.dataset.part) { draft[b.dataset.part] = b.dataset.v || null; renderForge(); }
  else if ('forge' in b.dataset) { const spec = { blade: draft.blade, hilt: draft.hilt, pommel: draft.pommel, shape: draft.shape }; S.inv[spec.blade] -= 3; S.inv[spec.hilt] -= 2; if (spec.pommel) S.inv[spec.pommel] -= 1; spec.name = c.swordName(spec); spec.at = Date.now(); S.swords.push(spec); S.carry = 'sw:' + (S.swords.length - 1); save(); c.onForged(spec); renderForge(); }
  else if (b.dataset.carry) { S.carry = b.dataset.carry; save(); c.onCarry(); renderForge(); }
}

// ---------- HUD ----------
export function setRegion() { $('#regionName').textContent = worldName || (S.region ? S.region : 'Unnamed region'); }
export function setWorld(name) { worldName = name; setRegion(); document.body.dataset.world = name ? 'realm' : 'region'; }
export function setPlace(name) { $('#placeName').textContent = name; }
export function setClock(day, hour) { const h = Math.floor(hour), m = Math.floor((hour - h) * 60); $('#clock').textContent = `Day ${day} · ${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`; }
export function updateCount() { const n = ENTRIES.filter((e) => S.found[e.id]).length; $('#count').textContent = `${n} of ${ENTRIES.length} found`; }
export function toast(html, img) {
  const t = document.createElement('div'); t.className = 'toast';
  t.innerHTML = (img ? `<img src="${img}" alt="">` : '') + `<div>${html}</div>`;
  $('#toasts').appendChild(t); setTimeout(() => t.classList.add('out'), 4200); setTimeout(() => t.remove(), 5000);
}
const WHAT = { Creatures: 'Creature', Insects: 'Insect', Plants: 'Plant', Finds: 'Find', Curios: 'Curio', Words: 'Word', Places: 'Place', Landmarks: 'Landmark' };
// The add-ons hear about each find. Finds made while the world is still being set up wait until the game is reachable.
const earlyFinds = [];
function emitFound(id) { if (window.__fc) window.__fc.onFound(id); window.dispatchEvent(new CustomEvent('aero:found', { detail: id })); }
export function flushFinds() { while (earlyFinds.length) emitFound(earlyFinds.shift()); }
export function discover(id, quiet) {
  if (S.found[id]) return false;
  S.found[id] = Date.now(); save(); updateCount();
  if (window.__aero) emitFound(id); else earlyFinds.push(id);
  const e = BYID[id]; if (!e || quiet) return true;
  toast(`<b>${esc(e.name)}</b><span>${WHAT[e.cat]} added to your field notebook</span>`, e.cat === 'Places' ? null : thumbFn(id));
  return true;
}
let sketchTarget = null;
let sketchLabel = '';
export function showSketch(t) {
  const b = $('#bSketch'), label = t ? t.label || { creature: 'Hold to sketch this creature', insect: 'Hold to sketch this insect', plant: 'Hold to sketch this plant', curio: 'Hold to sketch this object', word: 'Hold to sketch this', landmark: 'Hold to sketch this landmark' }[t.kind] || 'Hold to sketch' : '';
  if (t === sketchTarget && label === sketchLabel) return; sketchTarget = t; sketchLabel = label;
  b.hidden = !t;
  if (t) { b.querySelector('span').textContent = label; b.dataset.mode = t.kind === 'vein' ? 'mine' : 'sketch'; b.classList.toggle('blocked', !!t.blocked); }
}
export function setSketchProgress(p) { $('#bSketch').style.setProperty('--p', Math.round(p * 100) + '%'); }

// ---------- naming slip ----------
function openSlip() {
  const s = $('#slip'); s.hidden = false; discover('LEX-0035', true); $('#slipName').value = '';
  $('#slipWrite').onclick = () => { S.region = $('#slipName').value.trim().slice(0, 40); save(); setRegion(); s.hidden = true; maybeHelp(); };
  $('#slipBlank').onclick = () => { S.region = ''; save(); setRegion(); s.hidden = true; maybeHelp(); };
}
function maybeHelp() { if (S.seenHelp) return; $('#help').hidden = false; $('#help .go').onclick = () => { $('#help').hidden = true; S.seenHelp = true; save(); }; }

// ---------- notebook ----------
let tab = 'Creatures', openId = null;
export function openBook(t, id) { if (t) tab = t; openId = id || null; discover('LEX-0034', true); $('#book').hidden = false; renderBook(); }
function margin(e) { return `<span class="tag">${esc(SOURCES[e.src] || e.src)}</span>`; }
const worldTag = (e) => `<span class="tag w">${esc(WORLDNAME[e.world || 'region'])}</span>`;
function renderBook() {
  $('#tabs').innerHTML = CATS.map((c) => { const all = ENTRIES.filter((e) => e.cat === c), n = all.filter((e) => S.found[e.id]).length; return `<button data-tab="${c}" aria-pressed="${c === tab}">${c} <small>${n}/${all.length}</small></button>`; }).join('');
  if (openId) return renderEntry(BYID[openId]);
  const items = ENTRIES.filter((e) => e.cat === tab);
  const groups = ['region', 'fabric', 'clay', 'artists'].map((w) => [w, items.filter((e) => (e.world || 'region') === w)]).filter(([, l]) => l.length);
  $('#page').innerHTML = (tab === 'Places' ? `<p class="note">${esc(MAP_LABELS)}</p>` : '') + groups.map(([w, list]) => `<h3 class="grp">${esc(WORLDNAME[w])} <small>${list.filter((e) => S.found[e.id]).length}/${list.length}</small></h3><div class="grid">${list.map((e) => {
    const f = S.found[e.id], st = S.stamps[e.id];
    return `<button class="card ${f ? '' : 'unseen'}" data-id="${e.id}">${f ? pic(e) : '<div class="blank">tazhekhi<br><small>not seen yet</small></div>'}<b>${f ? esc(S.names[e.id] || e.name) : '·  ·  ·'}</b>${st ? `<i class="stamp s-${st}">${st}</i>` : ''}</button>`;
  }).join('')}</div>`).join('');
}
function pic(e) {
  if (e.cat === 'Places') { const c = PLACE_CROP[e.id]; if (c) return `<div class="crop" style="background-image:url(${window.__MAP});background-position:${(c[0] / 855 * 100).toFixed(1)}% ${(c[1] / 1499 * 100).toFixed(1)}%"></div>`; return `<div class="crop swatch" style="background:${SWATCH[e.world] || '#eee'}"></div>`; }
  const src = thumbFn(e.id); if (src) return `<img src="${src}" alt="">`;
  return `<div class="blank word">${esc(e.word || e.name)}</div>`;
}
function renderEntry(e) {
  const f = S.found[e.id];
  if (!f) { $('#page').innerHTML = `<button class="back" data-back>← Back to ${esc(e.cat)}</button><div class="entry"><div class="blank big">tazhekhi<br><small>not seen yet</small></div><p class="note">Find it ${e.world && e.world !== 'region' ? 'in the ' + esc(WORLDNAME[e.world]) : 'in the world'} and hold Sketch to fill in this page.</p></div>`; return; }
  const chosen = S.names[e.id] || e.name, st = S.stamps[e.id], names = e.alts ? [e.name, ...e.alts] : null;
  let body = '';
  if (e.cat === 'Words') body = `<p class="pron">${esc(e.pos)} · ${esc(e.pron)}</p><p>${esc(e.def)}</p><p class="ex">${e.src === 'textile' ? esc(e.ex) : '“' + esc(e.ex) + '”'}</p>`;
  else body = (e.habitat ? `<p class="hab">${esc(e.habitat)}</p>` : '') + (e.kind ? `<p class="hab">${esc(e.kind)}</p>` : '') + `<p>${esc(e.text)}</p>` + (e.note ? `<p class="note">${esc(e.note)}</p>` : '');
  if (e.arrive && REALMS[e.world]) body += `<p>${esc(REALMS[e.world].text)}</p>`;
  const where = e.cat === 'Creatures' && e.src === 'bestiary' ? 'Where it lives in this game is a game proposal: your bestiary assigns no ranges yet.' : ['Plants', 'Curios'].includes(e.cat) || (e.cat === 'Words' && e.obj !== 'ui') ? 'Where it sits in this game is a game proposal.' : '';
  $('#page').innerHTML = `<button class="back" data-back>← Back to ${esc(e.cat)}</button>
  <article class="entry">
    <div class="pic">${pic(e)}</div>
    <h2>${esc(chosen)}</h2>${margin(e)}${worldTag(e)}${/^(PL|LEX|TEXT)-/.test(e.id) ? `<span class="tag id">${esc(e.id)}</span>` : ''}
    ${body}
    ${where ? `<p class="note">${esc(where)}</p>` : ''}
    ${names ? `<h3>Names in play</h3><div class="names">${names.map((n) => `<button data-name="${esc(n)}" aria-pressed="${n === chosen}">${esc(n)}</button>`).join('')}</div><p class="note">Pick one to use in this notebook. Your register stays as it is.</p>` : ''}
    <h3>Your stamp</h3>
    <div class="stamps">${['keep', 'revise', 'hold'].map((s) => `<button data-stamp="${s}" class="s-${s}" aria-pressed="${st === s}">${s[0].toUpperCase() + s.slice(1)}</button>`).join('')}</div>
  </article>`;
}
function onBookClick(ev) {
  const b = ev.target.closest('button'); if (!b || !$('#page').contains(b) && !$('#tabs').contains(b)) return;
  if (b.dataset.tab) { tab = b.dataset.tab; openId = null; renderBook(); $('#page').scrollTop = 0; }
  else if (b.dataset.id) { openId = b.dataset.id; renderBook(); $('#page').scrollTop = 0; }
  else if ('back' in b.dataset) { openId = null; renderBook(); }
  else if (b.dataset.name) { if (b.dataset.name === BYID[openId].name) delete S.names[openId]; else S.names[openId] = b.dataset.name; save(); renderBook(); }
  else if (b.dataset.stamp) { if (S.stamps[openId] === b.dataset.stamp) delete S.stamps[openId]; else S.stamps[openId] = b.dataset.stamp; save(); renderBook(); }
}
export function stampText() {
  const lines = [`Aerothaea game: notebook stamps (${new Date().toLocaleDateString()})`, `Region name: ${S.region ? S.region : '(left blank)'}`, ''];
  for (const s of ['keep', 'revise', 'hold']) {
    const ids = Object.keys(S.stamps).filter((k) => S.stamps[k] === s);
    lines.push(s.toUpperCase() + (ids.length ? '' : ' (none)'));
    for (const id of ids) { const e = BYID[id]; if (e) lines.push(`- ${e.name}${S.names[id] ? ` (playing as ${S.names[id]})` : ''} · ${e.cat} · ${WORLDNAME[e.world || 'region']} · ${SOURCES[e.src] || e.src}`); }
    lines.push('');
  }
  const nm = Object.keys(S.names); if (nm.length) { lines.push('NAMES CHOSEN IN PLAY'); for (const id of nm) lines.push(`- ${BYID[id]?.name} → ${S.names[id]}`); }
  return lines.join('\n');
}
async function copyStamps() {
  const txt = stampText(), out = $('#copyOut');
  try { await navigator.clipboard.writeText(txt); $('#bCopy').textContent = 'Copied'; setTimeout(() => ($('#bCopy').textContent = 'Copy my stamps'), 1800); }
  catch (e) { out.hidden = false; out.value = txt; out.focus(); out.select(); }
}

// ---------- map ----------
export function openMap() {
  const m = mapFn(); if (!m) return;
  $('#map').hidden = false;
  const img = $('#mapImg'); if (img.getAttribute('src') !== m.src) img.src = m.src;
  img.classList.toggle('realm', !!m.realm);
  $('#mapCap').textContent = m.realm ? 'A realm reached through a door. The pink arrow is you; dots are things in your notebook. Tap a gold dot to travel to that landmark.' : 'The pink arrow is you. Dots mark things in your notebook; tap a gold one to travel to that landmark.';
  let html = m.pins.map((p) => p.travel ? `<button class="dot go" data-x="${p.x}" data-z="${p.z}" style="left:${p.f[0] * 100}%;top:${p.f[1] * 100}%" title="Travel to ${esc(p.label)}" aria-label="Travel to ${esc(p.label)}"></button>` : `<i class="dot" style="left:${p.f[0] * 100}%;top:${p.f[1] * 100}%"></i>`).join('');
  html += `<i class="me" style="left:${m.me.fx * 100}%;top:${m.me.fz * 100}%;--r:${m.me.yaw}rad"></i>`;
  const wrap = $('#mapPins'); wrap.innerHTML = html;
  const me = wrap.querySelector('.me'); if (me) setTimeout(() => me.scrollIntoView({ block: 'center', inline: 'center' }), 30);
}
