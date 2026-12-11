import * as THREE from 'three';
import { buildTerrain, buildWater, buildVegetation, buildFindables, updateMotes, buildLandmarks, MAT, meshesFor, VEGU, regionColor, ENV, buildTalkers, updateTalkers, pushOutTrunks, makeAvoid, VEG, CLOUD, SHADE_MAT, PAL } from './world.js';
import { oldTree, TREE_TYPES } from './trees.js';
import { setSound, updateSound, ding, clink, forged } from './audio.js';
import { spawnCreatures, updateCreatures, thumbSet, modelOf } from './creatures.js';
import { REGION, setGrid, heightAt, zoneAt, clamp, lerp, smooth, rng, pickSpots, GROWK } from './engine.js';
import { planTunnels, carveTunnels, buildTunnels, portalThumb, TUNNEL_FLOOR } from './tunnels.js';
import { makeInsects, updateInsects, insectThumb } from './insects.js';
import { makeCover, updateCover, makeDrifters, updateDrifters, makeShafts, updateShafts } from './cover.js';
import { FINDS, TOOLS, PICK_NAME, FORGE_NAME, BLADES, HILTS, POMMELS } from './data4.js';
import { placeNodes, buildNodes, showNode, findModel, pickModel, swordModel, swordName, forgeModel, makeChips, burst, updateChips, makeGlints, updateGlints } from './mining.js';
import { playerModel, plantModel, curioModel, wordObj, Kit, ico, dode, oct, cyl, cone, box, tor, sph } from './models.js';
// The Field Expedition's add-ons tune walking, reach, sketching and rumours through __fcK (1 when they are absent).
const fcK = (k) => (window.__fcK ? window.__fcK(k) : ({ rumours: 3 })[k] ?? 1);
import { WOBJ, LM } from './structures.js';
import { realmGrid, COLOR, RRULES, LOOK, layoutRegion, pathDistFn, realmSpawn } from './realms.js';
import { placeBuildings, buildBuildings, BUILD_THUMB, setSkyPath, houseModel } from './houses.js';
import { buildSky, updateSky, makeParticles, updateParticles, makeBirds, updateBirds, makeComposer } from './fx.js';
import * as UI from './ui.js';
import { PLACES, REALMS, TUNNEL_ID } from './data.js';

const $ = (s) => document.querySelector(s);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const step = (msg) => { const m = $('#loadMsg'); if (m) m.textContent = msg; return new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0))); };
const DAYLEN = 720;
const LMODEL = { 'lm-waystation': () => LM.waystation(), 'lm-lighthouse': () => LM.lighthouse(), 'lm-windmill': () => LM.windmill(), 'lm-landing': () => LM.landing(), 'lm-floating': () => LM.floating(1), 'lm-arch': () => LM.arch(), 'lm-stacks': () => LM.stack(), 'lm-hoodoos': () => LM.hoodoo(), 'lm-watchtower': () => LM.watchtower(), 'lm-stones': () => LM.stones(), 'lm-ruins': () => LM.ruins(), 'lm-geyser': () => LM.geyser(), 'lm-door-fabric': () => LM.door('#ff7bd0'), 'lm-door-clay': () => LM.door('#ff9a4a'), 'lm-door-artists': () => LM.door('#7b9cff'), 'lm-spools': () => LM.spool(), 'lm-needles': () => LM.needleTall(), 'lm-loom': () => LM.loomhouse(), 'lm-sails': () => WOBJ.sail(), 'lm-buttons': () => LM.button('#f5c65a'), 'lm-kiln': () => LM.kiln(), 'lm-coils': () => LM.coil(), 'lm-drying': () => LM.drying(), 'lm-wheel': () => LM.wheel(), 'lm-figures': () => LM.figures(), 'lm-scriptorium': () => LM.scriptorium(), 'lm-stage': () => WOBJ.stage(), 'lm-mural': () => WOBJ.mural(), 'lm-inkwell': () => LM.inkwell(), 'lm-sculpture': () => LM.sculpture(), 'lm-easel': () => LM.easel(), 'lm-oldtree': () => oldTree(), 'lm-tunnel': () => portalThumb('stone'), 'lm-seamtunnel': () => portalThumb('fabric'), 'lm-kilntunnel': () => portalThumb('clay'), 'lm-booktunnel': () => portalThumb('books') };

async function main() {
  const canvas = $('#c');
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: devicePixelRatio < 2, powerPreference: 'high-performance' }); }
  catch (e) { $('#loadMsg').textContent = 'This device could not start 3D graphics (WebGL). Try another browser.'; return; }
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  let pr = 1, comp = null, vegRadius = 230, fogFar = 230;
  const camera = new THREE.PerspectiveCamera(55, 1, 0.3, 520);
  const resize = () => { const w = innerWidth, h = innerHeight; renderer.setPixelRatio(pr); renderer.setSize(w, h, false); if (comp) { comp.composer.setPixelRatio(pr); comp.composer.setSize(w, h); } camera.aspect = w / h; camera.fov = w < h ? 62 : 52; camera.updateProjectionMatrix(); };
  addEventListener('resize', resize);

  await step('Reading your map and laying out paths…');
  const L = layoutRegion();
  const waterUni = { uTime: { value: 0 } }, shadowGeo = new THREE.CircleGeometry(0.55, 10), dummy = new THREE.Object3D();
  function realmMap(g, id) {
    const c = document.createElement('canvas'); c.width = g.GW + 1; c.height = g.GH + 1; const x = c.getContext('2d');
    for (let gy = 0; gy <= g.GH; gy++) for (let gx = 0; gx <= g.GW; gx++) { const i = gy * g.ROW + gx; x.fillStyle = '#' + COLOR[id](g.Z[i], (g.H0 || g.H)[i], 0, 0, gx, gy).getHexString(); x.fillRect(gx, gy, 1, 1); }
    if (g.tun) { x.strokeStyle = 'rgba(30,20,40,0.85)'; x.lineWidth = 1.4; x.setLineDash([2, 2]); for (const T of g.tun.tunnels) { x.beginPath(); x.moveTo(T.a[0] / g.CELL + g.GW / 2, T.a[1] / g.CELL + g.GH / 2); x.lineTo(T.b[0] / g.CELL + g.GW / 2, T.b[1] / g.CELL + g.GH / 2); x.stroke(); } }
    return c.toDataURL();
  }
  // ---------- tunnels: planned once per world, carved before anything stands on the ground ----------
  function tunnelsFor(g, id) {
    if (g.tun !== undefined) return g.tun;
    let T;
    if (id === 'region') {
      const pd = pathDistFn(L.paths), zs = (x, z) => { const zz = g.zoneAt(x, z); return zz === 7 ? 'mine' : zz === 2 ? 'ice' : zz === 3 || zz === 8 || zz === 10 ? 'root' : 'stone'; };
      const keep = [[...L.start, 30], [...L.hub, 34], [...L.landing, 16], ...Object.values(L.doors).map((d) => [...d, 18]), [...L.lighthouse, 16], ...L.windmills.map((w) => [...w, 14]), ...L.hoodoos.map((h) => [...h, 10]), [...L.watchtower, 14], [...L.stones, 14], [...L.ruins, 16], ...L.geysers.map((q) => [...q, 12]), ...(L.oldtree ? [[...L.oldtree, 24]] : [])];
      T = planTunnels(g, { seed: 41, count: 5, keep, spacing: 110, clear: 5.2, styleAt: zs, tries: 9000, perStyle: 2, bad: (x, z) => pd(x, z) < 9 || g.zoneAt(x, z) === 1 || g.zoneAt(x, z) === 9 });
    } else {
      const sp = realmSpawn(g);
      T = planTunnels(g, { seed: 17 + id.length, count: 2, keep: [[sp[0], sp[1], 28]], spacing: 60, clear: 5.0, styleAt: () => ({ fabric: 'fabric', clay: 'clay', artists: 'books' }[id]), maxLen: 90, minCover: 10 });
    }
    return (g.tun = T.length ? carveTunnels(g, T) : null);
  }
  const tunC = new THREE.Color();
  const tunnelColour = (base, g, tun) => (zone, h, slope, n, gx, gy, x, z, tri) => {
    if (tri && (g.cut[tri[0]] | g.cut[tri[1]] | g.cut[tri[2]])) { const q = tun.locate(x, z); if (q) { const [fl, wa] = TUNNEL_FLOOR[q.T.style]; tunC.set(slope < 0.55 ? fl : wa); if (slope >= 0.55 && Math.floor(h / 1.6) % 2) tunC.offsetHSL(0, 0, -0.05); return tunC; } }
    return base(zone, h, slope, n, gx, gy, x, z, tri);
  };
  // A flat spot near the waystation (or a realm's arrival point) for the forge or bench.
  function forgeSpot(id, g, lm, talk) {
    const c = id === 'region' ? L.hub : lm.spawn, r0 = id === 'region' ? 13 : 10, pdf = id === 'region' ? pathDistFn(L.paths) : null;
    for (let k = 0; k < 60; k++) {
      const a = k * 2.39996 + 0.7, rr = r0 + (k % 4) * 2.5, x = c[0] + Math.cos(a) * rr, z = c[1] + Math.sin(a) * rr, h = g.heightAt(x, z);
      if (h < 0.8 || (pdf && pdf(x, z) < 5) || (g.cutAt && g.cutAt(x, z))) continue;
      let flat = true; for (let q = 0; q < 6; q++) if (Math.abs(g.heightAt(x + Math.cos(q) * 3, z + Math.sin(q) * 3) - h) > 1.2) flat = false; if (!flat) continue;
      if (id !== 'region' && Math.hypot(x - (c[0] - 5), z - (c[1] - 7)) < 6) continue; // the realm's name sign
      if (lm.colliders.some((cc) => Math.hypot(cc.x - x, cc.z - z) < cc.r + 4) || lm.doors.some((d) => Math.hypot(d.x - x, d.z - z) < 8) || talk.some((t) => Math.hypot(t.x - x, t.z - z) < 4)) continue;
      return [x, z, Math.atan2(c[0] - x, c[1] - z)];
    }
    return [c[0] + r0, c[1], 0];
  }
  function buildWorld(id) {
    const g = id === 'region' ? REGION : realmGrid(id); setGrid(g);
    const tun = tunnelsFor(g, id);
    const scene = new THREE.Scene(); scene.fog = new THREE.Fog('#cfe9ff', 60, fogFar);
    const hemi = new THREE.HemisphereLight('#e4f4ff', '#6f8d5c', 1.5), sun = new THREE.DirectionalLight('#fff3dc', 2.2); scene.add(hemi, sun, sun.target);
    const pd = id === 'region' ? pathDistFn(L.paths) : null;
    const baseCol = id === 'region' ? regionColor(pd) : COLOR[id], CXn = id === 'region' ? 4 : 3, CZn = id === 'region' ? 6 : 3;
    buildTerrain(scene, g, tun ? tunnelColour(baseCol, g, tun) : baseCol, CXn, CZn, tun ? { filter: (a, b, c, x, z) => tun.triClass(a, b, c, x, z) !== 2 } : {});
    let tunBuilt = null;
    if (tun) { buildTerrain(scene, g, baseCol, CXn, CZn, { filter: (a, b, c, x, z) => tun.triClass(a, b, c, x, z) > 0, Hs: g.H0 }); tunBuilt = buildTunnels(scene, g, tun, MAT); }
    const water = buildWater(scene, g, waterUni, LOOK[id].water, LOOK[id].shallow), sky = buildSky(scene, g);
    const targets = [], F = buildFindables(scene, id, targets, id === 'region' ? L : null), lm = buildLandmarks(scene, id, targets, L);
    const creatures = spawnCreatures(scene, targets, id), talk = buildTalkers(scene, id, L, lm.spawn, lm.colliders);
    if (tun) for (const T of tun.tunnels) for (const [s, dir] of [[T.sIn, -1], [T.sOut, 1]]) { const x = T.a[0] + T.ux * (s + dir * 4), z = T.a[1] + T.uz * (s + dir * 4); targets.push({ kind: 'landmark', id: TUNNEL_ID[id], pos: new THREE.Vector3(x, T.floor(s) + 2, z), r: 10 }); }
    // things to mine, and the forge or bench
    const nodes = placeNodes(id, g, tun, id === 'region' ? L : null); buildNodes(scene, nodes);
    for (const n of nodes) { if (UI.S.mined[n.key] !== undefined) { n.hidden = true; showNode(n, false); } targets.push({ kind: 'vein', id: n.id, node: n, pos: new THREE.Vector3(n.x, n.y + 0.4, n.z), r: n.wall ? 3.2 : 2.4, inTunnel: n.wall || !!(tun && tun.inside(n.x, n.z, n.y + 0.5)) }); }
    const chips = makeChips(scene), glints = makeGlints(scene, nodes);
    const [fx, fz, fyaw] = forgeSpot(id, g, lm, talk), fg = new THREE.Group(); meshesFor(forgeModel(id), fg); fg.position.set(fx, g.heightAt(fx, fz) - 0.05, fz); fg.rotation.y = fyaw; scene.add(fg);
    lm.colliders.push({ x: fx, z: fz, r: 2.3 }); talk.push({ type: 'forge', x: fx, z: fz, label: 'Use ' + FORGE_NAME[id] });
    const rack = new THREE.Group(); fg.add(rack);
    // houses, carts, the wheel, the stilt village and the airship (all game proposals)
    if (id === 'region') setSkyPath(g.WW * 0.3, g.WH * 0.3);
    const fyy = g.heightAt(fx, fz) - 0.05, cF = Math.cos(fyaw), sF = Math.sin(fyaw), fsm = id === 'region' ? [[-0.36, 5.55, -0.13]] : id === 'clay' ? [[0, 2.75, 0]] : [];
    const blist = placeBuildings(id, g, { heightAt: g.heightAt, rnd: rng(id.length * 977 + 31), L, spawn: lm.spawn, colliders: lm.colliders, doors: lm.doors, talk, targets, pd: id === 'region' ? pathDistFn(L.paths) : null, covered: tun ? (x, z) => tun.coveredAt(x, z) : null, pickSpots, avoid: id === 'region' ? [[L.start[0], L.start[1], 12], ...(L.landing ? [[L.landing[0], L.landing[1], 135]] : [])] : [[lm.spawn[0] - 5, lm.spawn[1] - 7, 4], [lm.spawn[0], lm.spawn[1], 9]] });
    const B = buildBuildings(scene, blist, { meshesFor, heightAt: g.heightAt, extraSmoke: fsm.map(([x, y, z]) => [fx + x * cF + z * sF, fyy + y, fz - x * sF + z * cF]) });
    lm.colliders.push(...B.colliders); targets.push(...B.targets);
    // trees grow last, clear of paths, doors, buildings, things to find and people to talk to
    const keep = [];
    for (const c of lm.colliders) keep.push([c.x, c.z, c.r + 1.5]);
    for (const t of targets) if (!t.c && !t.roost && t.id !== 'lm-floating') keep.push([t.pos.x, t.pos.z, t.kind === 'landmark' ? (t.id === 'lm-oldtree' ? 9 : 6) : 2.2]);
    for (const tk of talk) keep.push([tk.x, tk.z, 2.5]);
    for (const d of lm.doors) keep.push([d.x, d.z, 6]);
    if (id !== 'region') keep.push([lm.spawn[0], lm.spawn[1], 12]);
    const tunAvoid = tun ? (x, z) => tun.dist(x, z) - tun.tunnels[0].w1 - 0.5 : () => 1e9;
    const avoid = makeAvoid(keep, id === 'region' ? (x, z) => Math.min(pd(x, z), Math.hypot(x - L.hub[0], z - L.hub[1]) - 9, tunAvoid(x, z)) : tunAvoid);
    const vegs = id === 'region' ? buildVegetation(scene, g, undefined, 2024, 3, 5, avoid) : buildVegetation(scene, g, RRULES[id], 31 + id.length, 2, 2, avoid);
    const shadows = new THREE.InstancedMesh(shadowGeo, MAT.shadow, Math.max(1, creatures.length)); shadows.renderOrder = 1; scene.add(shadows);
    const insects = makeInsects(scene, id); targets.push(...insects.targets);
    const cover = makeCover(scene, id), drift = makeDrifters(scene, id), shafts = id === 'region' ? makeShafts(scene) : null;
    const parts = makeParticles(scene, id), birds = id === 'region' ? makeBirds(scene, [[L.hub[0], L.hub[1] - 60, 34], [L.lighthouse[0] - 30, L.lighthouse[1], 40], [0, -220, 46]]) : null;
    return { id, g, tun, tunBuilt, insects, cover, drift, shafts, pd, nodes, chips, glints, rack, B, blist, scene, hemi, sun, water, sky, vegs, targets, F, lm, creatures, talk, shadows, parts, birds, look: LOOK[id], mapSrc: id === 'region' ? window.__MAP : realmMap(g, id) };
  }
  const WORLDS = {};
  await step('Growing the region: trees, crystals, ice and paths…');
  WORLDS.region = buildWorld('region');
  let W = WORLDS.region;

  // ---------- the wanderer ----------
  const P = { x: L.start[0], z: L.start[1], y: 0, yaw: Math.PI, moving: 0, swim: false, ph: 0 };
  if (UI.S.pos) { if (UI.S.grow !== GROWK.area) UI.S.pos = UI.S.pos.map((v) => v * Math.sqrt(GROWK.area / (UI.S.grow || 1))); P.x = UI.S.pos[0]; P.z = UI.S.pos[1]; }
  UI.S.grow = GROWK.area;
  const pg = new THREE.Group(), pbody = new THREE.Group(), held = new THREE.Group(); pg.add(pbody, held); pg.scale.setScalar(1.1);
  held.position.set(0.55, 0.42, 0.2); held.rotation.set(0.15, 0, -0.12); held.scale.setScalar(1.25);
  const FBY = Object.fromEntries(FINDS.map((f) => [f.id, f]));
  const myTier = () => (UI.S.tools['tl-ironpick'] ? 3 : UI.S.tools['tl-copperpick'] ? 2 : UI.S.tools['tl-stonepick'] ? 1 : 0);
  const carrying = () => UI.S.carry && UI.S.carry !== 'staff';
  const buildBody = (staff = !carrying()) => { while (pbody.children.length) pbody.remove(pbody.children[0]); meshesFor(playerModel(UI.S.look, staff), pbody); };
  let heldMode;
  const setHeld = (mode) => {
    const want = mode || (carrying() ? UI.S.carry : null); if (want === heldMode) return; heldMode = want;
    while (held.children.length) held.remove(held.children[0]); if (!want) return;
    const sp = want.startsWith('sw:') ? UI.S.swords[+want.slice(3)] : null, set = sp ? swordModel(sp) : pickModel(myTier());
    meshesFor(set, held);
  };
  buildBody(); setHeld();
  const nowD = () => day + hour / 24;
  const avail = (n) => UI.S.mined[n.key] === undefined || nowD() - UI.S.mined[n.key] >= 1;
  const chipCol = (id) => (BLADES[id] || HILTS[id] || POMMELS[id] || [0, '#b9b0a0'])[1];
  const lowc = (str) => str.charAt(0).toLowerCase() + str.slice(1);
  let mining = false, swingT = 0, blockToldAt = -9;
  const startMining = () => { mining = true; swingT = 0; if (myTier() > 0) { if (!carrying()) buildBody(false); setHeld('pick'); } };
  const stopMining = () => { mining = false; held.rotation.set(0.15, 0, -0.12); if (!carrying()) buildBody(); heldMode = undefined; setHeld(); };
  function mineDone(tg) {
    const n = tg.node, f = FBY[n.id], amt = f.sort === 'ore' ? 2 : 1, first = !UI.S.found[n.id];
    UI.S.inv[n.id] = (UI.S.inv[n.id] || 0) + amt; UI.S.mined[n.key] = nowD(); n.hidden = true; showNode(n, false);
    burst(W.chips, n.x, n.y + 0.4, n.z, chipCol(n.id));
    if (first) { UI.discover(n.id, true); ding(); UI.toast(`<b>${f.name}</b><span>Find added to your field notebook. ${amt} in your satchel.</span>`, thumb(n.id)); }
    else { clink(); UI.toast(`<b>+${amt} ${f.name}</b><span>${UI.S.inv[n.id]} in your satchel. It grows back in a day.</span>`, thumb(n.id)); }
    UI.save();
  }
  const pshadow = new THREE.Mesh(shadowGeo, MAT.shadow); pshadow.rotation.x = -Math.PI / 2; pshadow.renderOrder = 1;
  const lantern = new THREE.PointLight('#ffcf7a', 0, 14, 1.6);
  W.scene.add(pg, pshadow, lantern);
  let camYaw = 0, camPitch = 0.52, camDist = 13, hour = UI.S.hour || 8.5, day = UI.S.day || 1, running = false;

  let talk = null, placeId = null, busy = false;
  // ---------- notebook thumbnails ----------
  const tScene = new THREE.Scene(); tScene.add(new THREE.HemisphereLight('#ffffff', '#8a90a8', 2.4)); const tl = new THREE.DirectionalLight('#ffffff', 2.2); tl.position.set(3, 5, 4); tScene.add(tl);
  const tCam = new THREE.PerspectiveCamera(32, 1, 0.05, 400); let TS = 192, rt = new THREE.WebGLRenderTarget(TS, TS);
  const LUT = new Uint8Array(256); for (let i = 0; i < 256; i++) { const c = i / 255; LUT[i] = Math.round(255 * (c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055)); }
  const thumbs = {};
  const geoFor = (id) => { const e = UI.BYID[id]; if (!e) return null; if (e.cat === 'Creatures') return thumbSet(id); if (e.cat === 'Insects') return insectThumb(id); if (e.cat === 'Finds') return findModel(id); if (e.cat === 'Plants') return plantModel(e.model, e.col); if (e.cat === 'Curios') return curioModel(id); if (e.cat === 'Landmarks') return LMODEL[id] ? LMODEL[id]() : BUILD_THUMB[id] ? BUILD_THUMB[id]() : null; if (e.cat === 'Words' && e.obj !== 'ui' && e.obj !== 'sign') return (WOBJ[e.obj] || wordObj[e.obj])(); return null; };
  function thumb(id) {
    if (thumbs[id] !== undefined) return thumbs[id];
    const set = geoFor(id); if (!set) return (thumbs[id] = null);
    return (thumbs[id] = renderSet(set));
  }
  function renderSet(set, size = TS, yaw = -0.6) {
    if (size !== TS) { const keep = [TS, rt]; TS = size; rt = new THREE.WebGLRenderTarget(size, size); try { return renderSet(set, size, yaw); } finally { rt.dispose(); [TS, rt] = keep; } }
    const g = new THREE.Group(); meshesFor(set, g); g.rotation.y = yaw; tScene.add(g);
    const sph = new THREE.Box3().setFromObject(g).getBoundingSphere(new THREE.Sphere()), d = sph.radius / Math.sin(THREE.MathUtils.degToRad(16)) * 0.82;
    tCam.position.set(sph.center.x + d * 0.35, sph.center.y + d * 0.32, sph.center.z + d * 0.88); tCam.lookAt(sph.center);
    const gc = MAT.glow.color.clone(), ca = CLOUD.uCloudAmt.value; MAT.glow.color.setScalar(1.1); CLOUD.uCloudAmt.value = 0;
    renderer.setRenderTarget(rt); renderer.setClearColor(0x000000, 0); renderer.clear(); renderer.render(tScene, tCam);
    const px = new Uint8Array(TS * TS * 4); renderer.readRenderTargetPixels(rt, 0, 0, TS, TS, px); renderer.setRenderTarget(null); MAT.glow.color.copy(gc); CLOUD.uCloudAmt.value = ca; tScene.remove(g);
    const cv = document.createElement('canvas'); cv.width = cv.height = TS; const ctx = cv.getContext('2d'), im = ctx.createImageData(TS, TS);
    for (let y = 0; y < TS; y++) for (let x = 0; x < TS; x++) { const s = ((TS - 1 - y) * TS + x) * 4, o = (y * TS + x) * 4; im.data[o] = LUT[px[s]]; im.data[o + 1] = LUT[px[s + 1]]; im.data[o + 2] = LUT[px[s + 2]]; im.data[o + 3] = px[s + 3]; }
    ctx.putImageData(im, 0, 0); return cv.toDataURL('image/png');
  }
  const frac = (x, z) => [x / W.g.WW + 0.5, z / W.g.WH + 0.5];
  const mapInfo = () => {
    const pins = []; const seen = new Set();
    for (const t of W.targets) { if (!t.id || t.kind === 'vein' || seen.has(t.id) || !UI.S.found[t.id]) continue; seen.add(t.id); const x = t.c ? t.c.home[0] : t.pos.x, z = t.c ? t.c.home[1] : t.pos.z; const e = UI.BYID[t.id]; pins.push({ f: frac(x, z), x, z, travel: t.kind === 'landmark', label: e ? e.name : '' }); }
    const [fx, fz] = frac(P.x, P.z); return { src: W.mapSrc, pins, me: { fx, fz, yaw: -P.yaw + Math.PI }, realm: W.id !== 'region' };
  };
  function applyQuality() {
    const hi = UI.S.quality !== 'low';
    pr = hi ? Math.min(devicePixelRatio || 1, 1.6) : 1; vegRadius = hi ? 230 : 165; fogFar = hi ? 230 : 175;
    if (hi && !comp) comp = makeComposer(renderer, W.scene, camera);
    if (comp) comp.rp.scene = W.scene;
    for (const k in WORLDS) WORLDS[k].scene.fog.far = fogFar;
    resize();
  }
  const onTalk = () => {
    if (!talk) return;
    if (talk.type === 'board') { UI.speech({ title: 'The rumour board', lines: rumours() }); return; }
    if (talk.type === 'forge') { UI.openForge(forgeCtx()); return; }
    const e = UI.BYID[talk.word], fresh = UI.discover(talk.word, true); if (fresh) { ding(); UI.updateCount(); }
    UI.speech({ title: talk.role.charAt(0).toUpperCase() + talk.role.slice(1), quote: e ? e.ex : '', word: e, fresh });
  };
  function rumours() {
    const out = [], seen = new Set(), placeOf = (x, z) => { const zz = zoneAt(x, z), pl = PLACES.find((p) => (p.world || 'region') === W.id && p.zones.includes(zz)); return pl ? pl.name.replace(/^The /, 'the ') : 'the open water'; };
    const pool = W.targets.filter((t) => t.id && t.kind !== 'vein' && !UI.S.found[t.id]);
    for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    for (const t of pool) {
      if (out.length >= fcK('rumours')) break; if (seen.has(t.id)) continue; seen.add(t.id); const e = UI.BYID[t.id]; if (!e) continue;
      const where = placeOf(t.c ? t.c.home[0] : t.pos.x, t.c ? t.c.home[1] : t.pos.z), low = (s) => s.charAt(0).toLowerCase() + s.slice(1);
      out.push(e.cat === 'Creatures' ? `Something ${e.flyer === 'night' ? 'flutters after dark' : e.flyer === 'dusk' ? 'glides at dusk' : e.flyer === 'high' ? 'circles high overhead' : e.serpent ? 'swims in loops' : e.jumper ? 'leaps from the water' : e.big ? 'very large moves slowly' : 'moves about'} around ${where}. A note pinned here reads: “${e.habitat}.”`
        : e.cat === 'Insects' ? `Something small lives ${low(e.habitat)}.`
        : e.cat === 'Plants' ? `Look around ${where}. A plant there is said to grow in “${e.habitat.replace(/\.$/, '')}.”`
        : e.cat === 'Curios' ? `A light pillar stands over ${where}. Something small waits under it.`
        : e.cat === 'Words' ? `A word waits around ${where}, on something made or marked by hand.`
        : `Travellers keep mentioning ${low(e.name)}, around ${where}.`);
    }
    { const fp = FINDS.filter((f) => (f.world || 'region') === W.id && !UI.S.found[f.id]); if (fp.length && out.length < 4) { const f = fp[Math.floor(Math.random() * fp.length)]; out.push(`Something worth digging lies ${f.habitat.charAt(0).toLowerCase() + f.habitat.slice(1)}.`); } }
    const left = ['fabric', 'clay', 'artists'].filter((k) => !UI.S.found['pl-r-' + k]);
    if (left.length && W.id === 'region') out.push(`The signpost by this board points to three standing doors. ${left.length === 3 ? 'You have not walked through any of them yet.' : `${left.length === 1 ? 'One is' : 'Two are'} still unopened.`}`);
    if (!out.length) out.push('Nothing left to whisper about here. You have found it all.');
    return out;
  }
  async function travel(x, z) {
    if (busy) return; busy = true; UI.closeAll(); const fade = $('#fade'); $('#fadeMsg').textContent = 'Walking the long way round…'; fade.classList.add('on'); await sleep(380);
    let best = [x + 7, z]; for (let k = 0; k < 24; k++) { const a = k * 0.26, rr = 6 + (k % 3) * 3, px = x + Math.cos(a) * rr, pz = z + Math.sin(a) * rr; if (heightAt(px, pz) > 0.5 && !(W.tun && W.tun.coveredAt(px, pz)) && W.lm.colliders.every((c) => Math.hypot(px - c.x, pz - c.z) > c.r + 1)) { best = [px, pz]; break; } }
    best = pushOutTrunks(W.vegs.trunks, best[0], best[1], 0.8);
    P.x = best[0]; P.z = best[1]; P.y = heightAt(P.x, P.z); P.yaw = Math.atan2(x - P.x, z - P.z); camYaw = P.yaw + Math.PI; camera.position.set(P.x - Math.sin(P.yaw) * 12, heightAt(P.x, P.z) + 8, P.z - Math.cos(P.yaw) * 12);
    placeId = null; await sleep(150); fade.classList.remove('on'); busy = false;
  }
  const onLook = () => buildBody();
  const updateRack = () => { const rk = WORLDS.region.rack; while (rk.children.length) rk.remove(rk.children[0]); UI.S.swords.slice(-6).forEach((sp, i) => { const g2 = new THREE.Group(); meshesFor(swordModel(sp), g2); g2.position.set(-0.25 + i * 0.52, 1.83, -1.37); g2.rotation.set(0, 0, Math.PI); rk.add(g2); }); };
  const forgeCtx = () => ({ title: FORGE_NAME[W.id].charAt(0).toUpperCase() + FORGE_NAME[W.id].slice(1), thumb, preview: (spec) => renderSet(swordModel(spec)), swordName,
    onMade: (t) => { forged(); UI.toast(`<b>${t.name}</b><span>${t.does}</span>`); heldMode = undefined; setHeld(); UI.showSketch(null); },
    onForged: (spec) => { forged(); UI.toast(`<b>${spec.name}</b><span>Forged, and now in your hand.</span>`, renderSet(swordModel(spec))); buildBody(); heldMode = undefined; setHeld(); updateRack(); },
    onCarry: () => { buildBody(); heldMode = undefined; setHeld(); } });
  updateRack();
  UI.init({ thumb, mapInfo, onQuality: applyQuality, onRun: (v) => (running = v), onSound: (v) => setSound(v), onTalk, onTravel: travel, onLook });
  applyQuality();

  // ---------- doors between worlds ----------
  let cooldown = 2;
  async function enter(id, fromId) {
    if (busy) return; busy = true; UI.closeAll();
    const fade = $('#fade'); $('#fadeMsg').textContent = id === 'region' ? 'Back through the door…' : 'Through the door to ' + REALMS[id].name + '…'; fade.classList.add('on'); await sleep(420);
    if (!WORLDS[id]) { await new Promise((r) => requestAnimationFrame(() => setTimeout(r, 30))); WORLDS[id] = buildWorld(id); }
    W = WORLDS[id]; setGrid(W.g); W.scene.add(pg, pshadow, lantern); if (comp) comp.rp.scene = W.scene;
    if (id === 'region') { const d = L.doors[fromId] || L.start, dx = L.hub[0] - d[0], dz = L.hub[1] - d[1], l = Math.hypot(dx, dz) || 1; P.x = d[0] + dx / l * 5; P.z = d[1] + dz / l * 5; P.yaw = Math.atan2(dx, dz); }
    else { P.x = W.lm.spawn[0]; P.z = W.lm.spawn[1]; P.yaw = Math.PI; }
    P.y = heightAt(P.x, P.z);
    camYaw = P.yaw + Math.PI; camera.position.set(P.x - Math.sin(P.yaw) * 12, heightAt(P.x, P.z) + 8, P.z - Math.cos(P.yaw) * 12);
    UI.setWorld(id === 'region' ? null : REALMS[id].name); if (id !== 'region') { UI.discover('pl-r-' + id); UI.toast(`<b>${REALMS[id].name}</b><span>A door from the region. The door home stands beside you.</span>`); }
    UI.setPlace(id === 'region' ? 'Back in the region' : REALMS[id].name);
    placeId = null; cooldown = 2.5; await sleep(150); fade.classList.remove('on'); busy = false;
  }

  // ---------- input ----------
  const keys = {}; let joy = null, look = null, pinch = null, sketchHeld = false, sketchT = 0;
  addEventListener('keydown', (e) => { if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return; keys[e.code] = true; if (e.code === 'KeyN') UI.anyOpen() ? UI.closeAll() : UI.openBook(); if (e.code === 'KeyM') UI.anyOpen() ? UI.closeAll() : UI.openMap(); if (e.code === 'Escape') UI.closeAll(); if (e.code === 'KeyE') sketchHeld = true; });
  addEventListener('keyup', (e) => { keys[e.code] = false; if (e.code === 'KeyE') sketchHeld = false; });
  const joyEl = $('#joy'), knob = $('#knob');
  canvas.addEventListener('pointerdown', (e) => {
    canvas.setPointerCapture(e.pointerId);
    if (e.pointerType !== 'mouse' && e.clientX < innerWidth * 0.45 && !joy) { joy = { id: e.pointerId, x0: e.clientX, y0: e.clientY, x: 0, y: 0 }; joyEl.style.left = e.clientX + 'px'; joyEl.style.top = e.clientY + 'px'; joyEl.hidden = false; knob.style.transform = 'translate(-50%,-50%)'; }
    else if (!look) look = { id: e.pointerId, x: e.clientX, y: e.clientY };
    else if (!pinch && e.pointerType !== 'mouse') pinch = { id: e.pointerId, x: e.clientX, y: e.clientY, d0: Math.hypot(e.clientX - look.x, e.clientY - look.y), dist0: camDist };
  });
  canvas.addEventListener('pointermove', (e) => {
    if (joy && e.pointerId === joy.id) { let dx = e.clientX - joy.x0, dy = e.clientY - joy.y0; const l = Math.hypot(dx, dy), m = 46; if (l > m) { dx *= m / l; dy *= m / l; } joy.x = dx / m; joy.y = dy / m; knob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`; }
    else if (pinch && (e.pointerId === pinch.id || e.pointerId === look?.id)) { if (e.pointerId === pinch.id) { pinch.x = e.clientX; pinch.y = e.clientY; } else { look.x = e.clientX; look.y = e.clientY; } camDist = clamp(pinch.dist0 * pinch.d0 / Math.max(20, Math.hypot(pinch.x - look.x, pinch.y - look.y)), 5, 42); }
    else if (look && e.pointerId === look.id) { camYaw -= (e.clientX - look.x) * 0.006; camPitch = clamp(camPitch + (e.clientY - look.y) * 0.004, 0.08, 1.25); look.x = e.clientX; look.y = e.clientY; }
  });
  const up = (e) => { if (joy && e.pointerId === joy.id) { joy = null; joyEl.hidden = true; } if (pinch && e.pointerId === pinch.id) pinch = null; if (look && e.pointerId === look.id) { look = null; pinch = null; } };
  canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
  canvas.addEventListener('wheel', (e) => { e.preventDefault(); camDist = clamp(camDist * (1 + Math.sign(e.deltaY) * 0.1), 5, 42); }, { passive: false });
  const bS = $('#bSketch'); bS.addEventListener('pointerdown', (e) => { e.preventDefault(); sketchHeld = true; });
  for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) bS.addEventListener(ev, () => { sketchHeld = false; });

  // ---------- loop ----------
  const snd = { night: 0, world: 'region', height: 0, water: 0 };
  const clock = new THREE.Clock(); let t = 0, nextSlow = 0, saveAt = 5, perf = { n: 0, sum: 0, done: false }, near = null, camT = 0, dark = 0, vigSet = -1;
  const cTop = new THREE.Color(), cHor = new THREE.Color(), tmpC = new THREE.Color(), tmpV = new THREE.Vector3(), scr = new THREE.Vector3(), target = new THREE.Vector3();
  const NT = new THREE.Color(), NH = new THREE.Color(), DT = new THREE.Color(), DH = new THREE.Color(), KH = new THREE.Color(), WD = new THREE.Color(), WN = new THREE.Color();
  $('#loading').classList.add('done'); setTimeout(() => $('#loading')?.remove(), 900);

  function frame() {
    const raw = clock.getDelta(), dt = Math.min(0.05, raw); t += dt; cooldown -= dt;
    if (!perf.done && t > 2) { perf.n++; perf.sum += raw; if (perf.n > 150) { perf.done = true; if (perf.sum / perf.n > 0.034 && UI.S.quality !== 'low') { UI.S.quality = 'low'; UI.save(); applyQuality(); UI.refreshQuality(); UI.toast('<b>Lighter graphics</b><span>Switched to keep things smooth. Change it in the notebook.</span>'); } } }
    hour += dt * 24 / DAYLEN; if (hour >= 24) { hour -= 24; day++; }
    let mx = 0, mz = 0;
    if (!UI.anyOpen() && !busy) {
      let ix = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0), iy = (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0);
      if (joy) { ix = joy.x; iy = -joy.y; }
      const l = Math.hypot(ix, iy); if (l > 1) { ix /= l; iy /= l; }
      const sy = Math.sin(camYaw), cy = Math.cos(camYaw); mx = -sy * iy + cy * ix; mz = -cy * iy - sy * ix;
    }
    const tun = W.tun, gAt0 = tun ? (x, z) => tun.groundAt(x, z, P.y) : heightAt, dk = W.B.deckAt, gAt = dk ? (x, z) => Math.max(gAt0(x, z), dk(x, z)) : gAt0;
    const mag = Math.hypot(mx, mz), ground = gAt(P.x, P.z);
    P.swim = ground < -0.35;
    const speed = (P.swim ? 5.5 * fcK('swim') : (running || keys.ShiftLeft ? 15 : 9) * fcK('walk')) * mag;
    if (mag > 0.05) {
      let nx = clamp(P.x + mx / mag * speed * dt, -W.g.WW / 2 - 50, W.g.WW / 2 + 50), nz = clamp(P.z + mz / mag * speed * dt, -W.g.WH / 2 - 50, W.g.WH / 2 + 50);
      for (const c of W.lm.colliders) { const dx = nx - c.x, dz = nz - c.z, d = Math.hypot(dx, dz), rr = c.r + 0.45; if (d < rr && d > 0.001) { nx = c.x + dx / d * rr; nz = c.z + dz / d * rr; } }
      [nx, nz] = pushOutTrunks(W.vegs.trunks, nx, nz, 0.45);
      if (tun) [nx, nz] = tun.clamp(nx, nz, P.y);
      if (gAt(nx, nz) - ground < 1.2 * speed * dt + 0.25) { P.x = nx; P.z = nz; }
      const want = Math.atan2(mx, mz); let d = want - P.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); P.yaw += clamp(d, -10 * dt, 10 * dt);
      P.ph += dt * (P.swim ? 4 : running ? 13 : 9) * mag;
    }
    // the biggest animals are solid too, and nudge you aside as they pass
    for (const c of W.creatures) if (c.colR && c.outer.visible) { const dx = P.x - c.x, dz = P.z - c.z, d = Math.hypot(dx, dz), rr = c.colR + 0.5; if (d < rr && d > 0.001) { P.x = c.x + dx / d * rr; P.z = c.z + dz / d * rr; } }
    P.moving = lerp(P.moving, mag > 0.05 ? 1 : 0, Math.min(1, dt * 8));
    const gh = gAt(P.x, P.z);
    P.y = P.swim ? -0.75 + Math.sin(t * 2.2) * 0.08 : gh + Math.abs(Math.sin(P.ph)) * 0.12 * P.moving;
    pg.position.set(P.x, P.y, P.z); pg.rotation.set(P.swim ? 0.25 : Math.sin(P.ph) * 0.05 * P.moving, P.yaw, Math.sin(P.ph * 0.5) * 0.04 * P.moving);
    pshadow.visible = !P.swim; pshadow.position.set(P.x, gh + 0.06, P.z);

    // camera, kept above the ground between it and you; inside a tunnel it comes down behind you and looks along it
    const tc = tun ? tun.cam(P.x, P.z, P.y) : null; camT += ((tc ? tc.f : 0) - camT) * Math.min(1, dt * 3);
    if (tc && camT > 0.02) { const side = Math.sin(camYaw) * tc.T.ux + Math.cos(camYaw) * tc.T.uz >= 0 ? 1 : -1, want = Math.atan2(tc.T.ux * side, tc.T.uz * side); let dy = want - camYaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); camYaw += dy * Math.min(1, dt * 4 * camT); }
    const ePitch = lerp(camPitch, 0.1, camT), eDist = lerp(camDist, Math.min(camDist, 7), camT), hC = tun && camT < 0.5 ? tun.surfAt : heightAt;
    const cp = Math.cos(ePitch); target.set(P.x, P.y + lerp(2.4, 1.7, camT), P.z);
    let cx = P.x + Math.sin(camYaw) * cp * eDist, cz = P.z + Math.cos(camYaw) * cp * eDist, cyy = Math.max(P.y + 1.6 + Math.sin(ePitch) * eDist, Math.max(hC(cx, cz), 0) + 1.6);
    for (let k = 1; k < 6; k++) { const f = k / 6, need = Math.max(hC(lerp(cx, P.x, f), lerp(cz, P.z, f)), 0) + 1.2, lineY = lerp(cyy, target.y, f); if (lineY < need) cyy += (need - lineY) / (1 - f); }
    if (tc) { const sc = (cx - tc.T.a[0]) * tc.T.ux + (cz - tc.T.a[1]) * tc.T.uz; cyy = lerp(cyy, Math.min(cyy, tc.T.floor(sc) + tc.T.clear - 1.5), camT); }
    camera.position.lerp(tmpV.set(cx, cyy, cz), Math.min(1, dt * 10)); camera.lookAt(target);
    scr.set(P.x, P.y + 1.2, P.z).project(camera);
    { const bw = renderer.domElement.width, bh = renderer.domElement.height; VEGU.uPS.value.set((scr.x * 0.5 + 0.5) * bw, (scr.y * 0.5 + 0.5) * bh); VEGU.uR.value = bh * 0.17; VEGU.uNear.value = clamp(camDist * 0.45, 4.2, 16); VEGU.uPD.value = camera.position.distanceTo(target); VEGU.uTime.value = t; }

    // day and night, coloured per world
    const lk = W.look, a = (hour - 6) / 12 * Math.PI, elev = Math.sin(a), dayF = smooth(-0.12, 0.28, elev), duskF = Math.max(0, 1 - Math.abs(elev) * 3.2) * (1 - 0.3 * dayF);
    NT.set(lk.nightTop); NH.set(lk.nightHor); DT.set(lk.dayTop); DH.set(lk.dayHor); KH.set(lk.duskHor);
    cTop.copy(NT).lerp(DT, dayF).lerp(tmpC.set('#4a3f8f'), duskF * 0.4); cHor.copy(NH).lerp(DH, dayF).lerp(KH, duskF * 0.75);
    W.scene.fog.color.copy(cHor); updateSky(W.sky, camera, t, a, elev, dayF, duskF, cTop, cHor);
    if (elev > -0.08) { W.sun.position.set(P.x + Math.cos(a) * 120, Math.max(elev, 0.05) * 160, P.z + 60); W.sun.color.set('#fff3dc').lerp(tmpC.set('#ffb070'), duskF); W.sun.intensity = 0.4 + 2.1 * dayF; }
    else { W.sun.position.set(P.x - Math.cos(a) * 100, 120, P.z - 50); W.sun.color.set('#a9bcff'); W.sun.intensity = 0.95; }
    W.sun.target.position.set(P.x, 0, P.z);
    W.hemi.intensity = 1.1 + 0.55 * dayF; W.hemi.color.set('#e4f4ff').lerp(tmpC.set('#7f8fd8'), 1 - dayF);
    MAT.glow.color.setScalar(0.55 + 1.05 * (1 - dayF));
    dark += ((tun ? tun.depth(P.x, P.z, P.y) : 0) - dark) * Math.min(1, dt * 2.5);
    if (dark > 0.001) { W.hemi.intensity *= 1 - 0.62 * dark; W.sun.intensity *= 1 - 0.8 * dark; MAT.glow.color.setScalar(Math.max(0.55 + 1.05 * (1 - dayF), 0.55 + 1.15 * dark)); }
    lantern.intensity = Math.max((1 - dayF) * 22, dark * 26) * (UI.S.tools['tl-lantern'] ? 1.6 : 1); lantern.distance = UI.S.tools['tl-lantern'] ? 22 : 14;
    lantern.color.set(dark > 0.05 && tc ? ({ ice: '#cfeeff', clay: '#ffb27a', fabric: '#ffd6ea', books: '#ffe6b0' }[tc.T.style] || '#ffcf7a') : '#ffcf7a'); lantern.position.set(P.x + Math.sin(P.yaw + 0.5) * 0.7, P.y + 1.9, P.z + Math.cos(P.yaw + 0.5) * 0.7);
    waterUni.uTime.value = t; WD.set(lk.water); WN.set(lk.waterN); W.water.mat.color.copy(WN).lerp(WD, dayF); W.water.wu.uShallow.value.set(lk.shallowN).lerp(tmpC.set(lk.shallow), dayF);
    if (comp) comp.bloom.strength = Math.max(0.15 + 0.75 * (1 - dayF), 0.15 + 0.55 * dark);
    ENV.night = 1 - dayF; updateSound(dt, t, snd); snd.night = 1 - dayF; snd.world = W.id; snd.height = Math.max(0, P.y); snd.tunnel = dark;

    updateCreatures(W.creatures, dt, t, hour, P, W.shadows, dummy);
    snd.buzz = updateInsects(W.insects, P, dt, t, hour, { lamps: W.lm.lamps, trunks: W.vegs.trunks, glow: W.tunBuilt && W.tunBuilt.glow, inTunnel: dark > 0.3 });
    const low = UI.S.quality === 'low';
    updateCover(W.cover, P, { low, cut: !!W.tun, pd: W.pd, blk: W.B.blk });
    updateDrifters(W.drift, P, dt, t, { dark: dark > 0.4, low });
    if (W.shafts) updateShafts(W.shafts, P, { hour, amt: dayF * (1 - dark) * (low ? 0.6 : 1) });
    CLOUD.uCloudOff.value.x += dt * 0.0024; CLOUD.uCloudOff.value.y += dt * 0.001; CLOUD.uCloudAmt.value = (W.id === 'region' ? 0.2 : 0.14) * dayF * (1 - dark);
    W.water.wu.uSpark.value = 0.2 + 0.7 * dayF; SHADE_MAT.opacity = 0.42 * (0.3 + 0.7 * dayF) * (1 - 0.6 * dark);
    const vg = Math.round((0.2 + 0.4 * dark) * 50) / 50; if (vg !== vigSet) { vigSet = vg; document.documentElement.style.setProperty('--vg', vg); }
    for (const f of W.lm.anim) f(dt, t);
    updateParticles(W.parts, P, dt, t, dayF); updateTalkers(W.talk, P, dt, t);
    if (W.birds) updateBirds(W.birds, t);
    for (const d of W.lm.doors) if (cooldown <= 0 && !busy && Math.hypot(P.x - d.x, P.z - d.z) < 1.9) enter(d.to, W.id);
    if (t > nextSlow) {
      nextSlow = t + 0.25;
      for (const g of W.vegs.chunks) g.visible = Math.hypot(g.userData.c.x - P.x, g.userData.c.z - P.z) < vegRadius + 40;
      for (const g of W.vegs.small) g.visible = Math.hypot(g.userData.c.x - P.x, g.userData.c.z - P.z) < (UI.S.quality === 'low' ? 100 : 125);
      updateMotes(W.F, t, UI.S.found);
      { let wet = 0; for (let k = 0; k < 8; k++) if (heightAt(P.x + Math.cos(k * 0.785) * 12, P.z + Math.sin(k * 0.785) * 12) < 0) wet++; snd.water = wet / 8; }
      const z = zoneAt(P.x, P.z), pl = PLACES.find((p) => (p.world || 'region') === W.id && p.zones.includes(z));
      if (pl && pl.id !== placeId) { placeId = pl.id; UI.setPlace(pl.name); UI.discover(pl.id); }
      if (!pl && P.swim && placeId !== 'sea') { placeId = 'sea'; UI.setPlace('Open water'); }
      for (const n of W.nodes) if (n.hidden && avail(n)) { n.hidden = false; delete UI.S.mined[n.key]; showNode(n, true); }
      updateGlints(W.glints, W.nodes, P, !!UI.S.tools['tl-lens'], avail);
      const fresh = (tg) => (tg.kind === 'vein' ? avail(tg.node) : !UI.S.found[tg.id]);
      const locked = sketchT > 0 && near && fresh(near) && Math.hypot(near.pos.x - P.x, near.pos.z - P.z) < near.r * 1.7 * fcK('reach');
      if (locked && near.c) near.pos.set(near.c.x, near.c.y + 1, near.c.z);
      if (!locked) {
        near = null; let bd = 1e9;
        for (const tg of W.targets) {
          if (!tg.id || !fresh(tg)) continue;
          if (tg.c) { if (!tg.c.outer.visible) continue; tg.pos.set(tg.c.x, tg.c.y + 1, tg.c.z); }
          if (tg.roost && !tg.roost.roost.visible) continue;
          const dist = Math.hypot(tg.pos.x - P.x, tg.pos.z - P.z), d = dist - tg.r * fcK('reach'), dy = Math.abs(tg.pos.y - P.y);
          if (dark > 0.3 && !tg.inTunnel && dy > 3.5) continue; // inside a tunnel, only what is in there with you
          // something to mine wins only when you walk right up to it, so it never steals a creature from you
          const sc = tg.kind === 'vein' ? (dist < (tg.node.wall ? 3.2 : 1.7) && dy < 3 ? -100 + dist : d) : d;
          if (d < 0 && sc < bd && (tg.kind === 'landmark' || tg.tall || dy < 9)) { bd = sc; near = tg; }
        }
      }
      if (near && near.kind === 'vein') { const f = FBY[near.id]; near.blocked = f.tier > myTier(); near.label = near.blocked ? `${f.name}: needs ${PICK_NAME[f.tier]}` : f.tier ? `Hold to mine ${lowc(f.name)}` : `Hold to pick up ${lowc(f.name)}`; }
      talk = null; { let tb = 4.6; for (const tk of W.talk) { const d = Math.hypot(tk.x - P.x, tk.z - P.z); if (d < tb) { tb = d; talk = tk; } } }
      UI.showSketch(UI.anyOpen() ? null : near); UI.showTalk(UI.anyOpen() ? null : talk); UI.setClock(day, hour);
    }
    if (near && near.blocked && sketchHeld && t - blockToldAt > 4) { blockToldAt = t; const f = FBY[near.id]; UI.toast(`<b>${f.name}</b><span>You need ${PICK_NAME[f.tier]} for this. Make one at ${FORGE_NAME[W.id]}.</span>`, thumb(near.id)); }
    if (near && sketchHeld && !near.blocked && !UI.anyOpen()) {
      const vein = near.kind === 'vein', f = vein ? FBY[near.id] : null, need = vein ? (f.tier ? 1.0 : 0.55) : 0.9 * fcK('sketch'), before = sketchT;
      if (vein && !mining) startMining();
      sketchT += Math.min(0.25, raw); UI.setSketchProgress(sketchT / need);
      if (vein) {
        swingT += raw; P.yaw = Math.atan2(near.node.x - P.x, near.node.z - P.z);
        if (f.tier && Math.floor(before / 0.33) !== Math.floor(sketchT / 0.33)) { clink(); burst(W.chips, near.node.x, near.node.y + 0.35, near.node.z, chipCol(near.id)); }
      }
      if (sketchT >= need) { if (vein) mineDone(near); else { UI.discover(near.id); ding(); } sketchT = 0; sketchHeld = false; near = null; UI.showSketch(null); UI.setSketchProgress(0); }
    } else if (sketchT) { sketchT = 0; UI.setSketchProgress(0); }
    if (mining && (!sketchHeld || sketchT === 0)) stopMining();
    if (mining) held.rotation.set(0.15 - 0.4 - Math.sin(swingT * 9.5) * 0.9, 0, -0.12);
    updateChips(W.chips, dt); W.B.update(dt, t, P);
    if (t > saveAt) { saveAt = t + 5; if (W.id === 'region') UI.S.pos = [P.x, P.z]; UI.S.hour = hour; UI.S.day = day; UI.save(); }
    if (comp && UI.S.quality !== 'low') comp.composer.render(); else renderer.render(W.scene, camera);
    requestAnimationFrame(frame);
  }
  // what the Field Expedition's add-ons read: three.js classes and the game's own model builders, then the game state
  window.__aeroT = {
    Mesh: THREE.Mesh, Group: THREE.Group, Dodeca: THREE.DodecahedronGeometry, Ico: THREE.IcosahedronGeometry, Cyl: THREE.CylinderGeometry, Cone: THREE.ConeGeometry,
    Lambert: THREE.MeshLambertMaterial, Basic: THREE.MeshBasicMaterial, Color: THREE.Color, CanvasTexture: THREE.CanvasTexture, Plane: THREE.PlaneGeometry, Box: THREE.BoxGeometry,
    Sphere: THREE.SphereGeometry, Torus: THREE.TorusGeometry, Circle: THREE.CircleGeometry, PointLight: THREE.PointLight, Vec3: THREE.Vector3, Oct: THREE.OctahedronGeometry,
    Scene: THREE.Scene, Camera: THREE.PerspectiveCamera, Renderer: THREE.WebGLRenderer, Hemi: THREE.HemisphereLight, Dir: THREE.DirectionalLight, srgb: THREE.SRGBColorSpace,
    P: Kit, Pe: meshesFor, ot: MAT, Rc: PAL, he: TREE_TYPES, geo: { GA: ico, ce: dode, te: oct, J: cyl, NA: cone, W: box, re: tor, AA: sph },
    player: (look) => playerModel(look), thumb: (id) => thumb(id), model: (id) => modelOf(id),
    scatter: (z, n, seed, sp, f) => pickSpots(z, n, rng(seed), sp, f), zone: (x, z) => zoneAt(x, z),
  };
  window.__aero = { xA: UI.S, Wt: UI.BYID, Zi: UI.ENTRIES, toast: UI.toast, openBook: UI.openBook, close: UI.closeAll, cam: camera, h: heightAt, get hour() { return hour; }, get day() { return day; }, T: window.__aeroT, player: pg, lantern,
    P, get W() { return W; }, WORLDS, L, enter, setHour: (h) => (hour = h), setCam: (y, p, d) => { camYaw = y; camPitch = p; camDist = d; }, renderer, UI, camera, thumb, vegThumb: (type) => renderSet(VEG[type]()), houseShot: (kind, v, size, yaw) => renderSet(kind === 'thumb' ? BUILD_THUMB[v]() : houseModel(kind, v), size || 320, yaw ?? -0.6), info: () => { renderer.render(W.scene, camera); return { calls: renderer.info.render.calls, tris: renderer.info.render.triangles, veg: W.vegs.count, creatures: W.creatures.length, targets: W.targets.length }; } };
  UI.flushFinds();
  requestAnimationFrame(frame);
}
main().catch((e) => { console.error(e); const m = document.querySelector('#loadMsg'); if (m) m.textContent = 'Something broke while building the world: ' + e.message; });
