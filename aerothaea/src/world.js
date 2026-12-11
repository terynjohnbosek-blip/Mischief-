import * as THREE from 'three';
import { heightAt, zoneAt, rng, pickSpots, smooth, vnoise, imgToWorld, snapLand, G, GROWK } from './engine.js';
import { veg, wordObj, plantModel, curioModel, Kit } from './models.js';
import { TREE_TYPES, TREE_META, oldTree } from './trees.js';
import { PLANTVEG, PLANT_META } from './plants.js';
import { WOBJ, LM, board, residentModel } from './structures.js';
import { PLANTS, CURIOS, WORDS, LANDMARKS, REALMS, RESIDENTS } from './data.js';
import { RVEG, RRULES, RLAND, realmSpawn } from './realms.js';

export const ENV = { night: 0 };
export const VEGU = { uPS: { value: new THREE.Vector2(-9999, -9999) }, uPD: { value: 0 }, uR: { value: 100 }, uTime: { value: 0 }, uNear: { value: 4.2 } };
export const MAT = {
  solid: new THREE.MeshLambertMaterial({ vertexColors: true }),
  glow: new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }),
  glass: new THREE.MeshLambertMaterial({ vertexColors: true, transparent: true, opacity: 0.55, depthWrite: false }),
  beam: new THREE.MeshBasicMaterial({ color: '#ffe08a', transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, toneMapped: false }),
  mote: new THREE.MeshBasicMaterial({ color: '#fff3b0', toneMapped: false }),
  shadow: new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: 0.22, depthWrite: false }),
};
// Cloud shadows: a soft tileable noise drifting over the land, the plants and everything built.
function cloudTex() {
  const N = 128, d = new Uint8Array(N * N * 4), sm = (t) => t * t * (3 - 2 * t);
  const oct = [[4, 0.55, 11], [8, 0.3, 23], [16, 0.15, 37]].map(([P, w, sd]) => { const L = []; let q = sd; for (let i = 0; i < P * P; i++) { q = (q * 16807) % 2147483647; L.push(q / 2147483647); } return { P, w, L }; });
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    let n = 0;
    for (const o of oct) { const fx = x / N * o.P, fy = y / N * o.P, ix = Math.floor(fx), iy = Math.floor(fy), tx = sm(fx - ix), ty = sm(fy - iy), g = (u, v) => o.L[(v % o.P) * o.P + (u % o.P)]; const A = g(ix, iy), B = g(ix + 1, iy), Cc = g(ix, iy + 1), D = g(ix + 1, iy + 1); n += o.w * (A + (B - A) * tx + (Cc - A) * ty + (A - B - Cc + D) * tx * ty); }
    const i = (y * N + x) * 4; d[i] = d[i + 1] = d[i + 2] = Math.round(n * 255); d[i + 3] = 255;
  }
  const t = new THREE.DataTexture(d, N, N, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t;
}
export const CLOUD = { uCloudTex: { value: cloudTex() }, uCloudOff: { value: new THREE.Vector2() }, uCloudAmt: { value: 0 } };
export function cloudPatch(sh) {
  Object.assign(sh.uniforms, CLOUD);
  sh.vertexShader = 'varying vec2 vCW;\n' + sh.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
  vec4 cw4 = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
  cw4 = instanceMatrix * cw4;
#endif
  vCW = (modelMatrix * cw4).xz;`);
  sh.fragmentShader = 'uniform sampler2D uCloudTex; uniform vec2 uCloudOff; uniform float uCloudAmt; varying vec2 vCW;\n' + sh.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
  diffuseColor.rgb *= 1.0 - uCloudAmt * smoothstep(0.44, 0.68, texture2D(uCloudTex, vCW * 0.0042 + uCloudOff).r);`);
}
MAT.solid.customProgramCacheKey = () => 'solid-cloud';
MAT.solid.onBeforeCompile = (sh) => cloudPatch(sh);
// Plants sway in the wind (tall trees less than a straight line would give), and go see-through
// near the camera and between the camera and you, so big canopies never hide the wanderer.
function vegPatch(mat, sway, key) {
  mat.customProgramCacheKey = () => key;
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, VEGU);
    if (mat.isMeshLambertMaterial) cloudPatch(sh);
    sh.vertexShader = 'uniform float uTime;\nvarying float vVD;\n' + sh.vertexShader
      .replace('#include <begin_vertex>', '#include <begin_vertex>\n' + (sway ? `#ifdef USE_INSTANCING
  vec3 ip = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
  float hh = max(position.y - 0.4, 0.0), amp = 0.03 * min(hh, 5.0) + 0.011 * max(hh - 5.0, 0.0);
  float sw = sin(uTime * 1.2 + ip.x * 0.21 + ip.z * 0.17) * amp;
  transformed.x += sw; transformed.z += sw * 0.6;
#endif` : ''))
      .replace('#include <project_vertex>', '#include <project_vertex>\n  vVD = -mvPosition.z;');
    sh.fragmentShader = 'uniform vec2 uPS; uniform float uPD; uniform float uR; uniform float uNear;\nvarying float vVD;\n' + sh.fragmentShader.replace('void main() {',
      `void main() {
  float dith = mod(floor(gl_FragCoord.x) + floor(gl_FragCoord.y), 2.0);
  if (vVD < uNear) { if (vVD < uNear * 0.55 || dith < 1.0) discard; }
  float dd = length((gl_FragCoord.xy - uPS) * vec2(1.0, 0.72));
  if (dd < uR && vVD < uPD - 1.0) { if (dd < uR * 0.7 || dith < 1.0) discard; }`);
  };
  return mat;
}
MAT.veg = vegPatch(new THREE.MeshLambertMaterial({ vertexColors: true }), true, 'veg-sway');
MAT.vegRigid = vegPatch(new THREE.MeshLambertMaterial({ vertexColors: true }), false, 'veg-rigid');
MAT.vegGlow = vegPatch(new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }), true, 'vegglow-sway');
MAT.vegGlowRigid = vegPatch(new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }), false, 'vegglow-rigid');
MAT.vegGlow.color = MAT.vegGlowRigid.color = MAT.glow.color; // glow brightens at night with everything else
const vegMat = (m, rigid) => m === MAT.solid ? (rigid ? MAT.vegRigid : MAT.veg) : m === MAT.glow ? (rigid ? MAT.vegGlowRigid : MAT.vegGlow) : m;
export function meshesFor(set, parent, inst = 0) {
  const out = [];
  for (const k of ['solid', 'glow', 'glass']) if (set[k]) {
    const m = inst ? new THREE.InstancedMesh(set[k], MAT[k], inst) : new THREE.Mesh(set[k], MAT[k]);
    if (k === 'glass') m.renderOrder = 2;
    parent.add(m); out.push(m);
  }
  return out;
}

// ---------- terrain (chunked so off-screen chunks are culled) ----------
const C = new THREE.Color(), T2 = new THREE.Color();
export const PAL = { 2: '#eaf4ff', 3: '#3f7f4e', 4: '#7f9a58', 5: '#5fbf9f', 6: '#79c48a', 7: '#7a7290', 8: '#3e9b56', 9: '#efe6db', 10: '#9ccc5a' };
const PAL2 = { 3: '#356f45', 4: '#94ad62', 5: '#6fd0ac', 6: '#93d39c', 8: '#4aa862', 10: '#b2d867', 7: '#857ca0', 9: '#f4e9e4' };
const ROCK = { 2: '#bfe3f7', 4: '#8a8299', 7: '#6e6784', 9: '#e3d6cf', 6: '#b8a98a' };
export function regionColor(pathDist) {
  return (zone, h, slope, n, gx, gy, x, z) => {
    if (h < -0.05) { C.set(zone === 1 ? '#4aa7a0' : '#2f8a96'); return C.lerp(T2.set('#18435a'), smooth(-0.2, -6, h)); }
    if (pathDist && h > 0.3 && slope < 0.6 && pathDist(x, z) < 2.3) { C.set(PAL[zone] || '#9ccc5a'); return C.lerp(T2.set(n > 0 ? '#d4b688' : '#c6a476'), 0.78); }
    if (h < 0.9 && zone !== 2 && zone !== 9 && slope < 0.45) return C.set('#e6d29c');
    if (h > 34 + n * 30) return C.set('#f4f8ff');
    if (slope > 0.7) { C.set(ROCK[zone] || '#8a8299'); if (Math.floor(h / 1.7) % 2) C.offsetHSL(0, 0, -0.06); return C; }
    C.set(PAL[zone] || '#9ccc5a'); if (PAL2[zone]) C.lerp(T2.set(PAL2[zone]), smooth(0.35, 0.65, vnoise(x * 0.025, z * 0.025, 3)));
    if (slope > 0.42) C.lerp(T2.set(ROCK[zone] || '#8a8299'), 0.45);
    if (zone === 9 && n > 0.03) C.set('#f3d3da');
    return C;
  };
}
export function buildTerrain(scene, g, colorFn, CXn = 4, CZn = 6, opt = {}) {
  // opt.filter(i0, i1, i2, x, z) keeps or drops a triangle; opt.Hs builds from other heights (a tunnel's roof)
  const ROW = g.ROW, H = opt.Hs || g.H, Z = g.Z, cw = Math.ceil(g.GW / CXn), ch = Math.ceil(g.GH / CZn), meshes = [], filter = opt.filter, TRI = [0, 0, 0];
  for (let cz = 0; cz < CZn; cz++) for (let cx = 0; cx < CXn; cx++) {
    const gx0 = cx * cw, gx1 = Math.min(g.GW, gx0 + cw), gy0 = cz * ch, gy1 = Math.min(g.GH, gy0 + ch);
    if (gx1 <= gx0 || gy1 <= gy0) continue;
    const tris = (gx1 - gx0) * (gy1 - gy0) * 2, pos = new Float32Array(tris * 9), col = new Float32Array(tris * 9); let o = 0;
    const put = (i0, i1, i2, a0, b0, a1, b1, a2, b2) => {
      const x = g.vx((a0 + a1 + a2) / 3), z = g.vz((b0 + b1 + b2) / 3);
      if (filter && !filter(i0, i1, i2, x, z)) return;
      const h0 = H[i0], h1 = H[i1], h2 = H[i2], h = (h0 + h1 + h2) / 3, zl = [Z[i0], Z[i1], Z[i2]];
      let zone = zl.find((q) => q > 1) || Math.max(zl[0], zl[1], zl[2]); if (g.name === 'region' && zl.includes(1) && h < 0) zone = 1;
      const slope = Math.max(Math.abs(h0 - h1), Math.abs(h1 - h2), Math.abs(h0 - h2)) / g.CELL;
      const rr = Math.sin(i0 * 12.9898 + i2 * 4.1) * 43758.5, n = (rr - Math.floor(rr) - 0.5) * 0.12;
      TRI[0] = i0; TRI[1] = i1; TRI[2] = i2;
      const c = colorFn(zone, h, slope, n, a0, b0, x, z, TRI); c.offsetHSL(0, 0, n * 0.6);
      for (const [gx, gy, hh] of [[a0, b0, h0], [a1, b1, h1], [a2, b2, h2]]) { pos[o] = g.vx(gx); pos[o + 1] = hh; pos[o + 2] = g.vz(gy); col[o] = c.r; col[o + 1] = c.g; col[o + 2] = c.b; o += 3; }
    };
    for (let gy = gy0; gy < gy1; gy++) for (let gx = gx0; gx < gx1; gx++) {
      const a = gy * ROW + gx, b = a + 1, cc = a + ROW, d = cc + 1;
      put(a, cc, b, gx, gy, gx, gy + 1, gx + 1, gy); put(b, cc, d, gx + 1, gy, gx, gy + 1, gx + 1, gy + 1);
    }
    if (!o) continue;
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(o < pos.length ? pos.slice(0, o) : pos, 3)); geo.setAttribute('color', new THREE.BufferAttribute(o < col.length ? col.slice(0, o) : col, 3)); geo.computeVertexNormals(); geo.computeBoundingSphere();
    const m = new THREE.Mesh(geo, MAT.solid); scene.add(m); meshes.push(m);
  }
  return meshes;
}

export function buildWater(scene, g, uni, color, shallow = '#59d6cf') {
  const W1 = g.GW + 1, H1 = g.GH + 1, data = new Uint8Array(W1 * H1 * 4);
  for (let i = 0; i < W1 * H1; i++) { const v = Math.max(0, Math.min(255, Math.round((g.H[i] + 8) / 9 * 255))); data[i * 4] = data[i * 4 + 1] = data[i * 4 + 2] = v; data[i * 4 + 3] = 255; }
  const htex = new THREE.DataTexture(data, W1, H1, THREE.RGBAFormat); htex.magFilter = htex.minFilter = THREE.LinearFilter; htex.needsUpdate = true;
  const wu = { uHeightTex: { value: htex }, uSize: { value: new THREE.Vector2(g.WW, g.WH) }, uShallow: { value: new THREE.Color(shallow) }, uSpark: { value: 0.8 } };
  const geo = new THREE.PlaneGeometry(g.WW + 700, g.WH + 700, Math.round((g.WW + 700) / 9), Math.round((g.WH + 700) / 9)); geo.rotateX(-Math.PI / 2);
  const mat = new THREE.MeshLambertMaterial({ color, transparent: true, opacity: 0.8, flatShading: true });
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uTime = uni.uTime; Object.assign(sh.uniforms, wu);
    sh.vertexShader = 'uniform float uTime;\nvarying vec3 vWP;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvec4 wp0 = modelMatrix * vec4(transformed, 1.0);\ntransformed.y += sin(wp0.x * 0.13 + uTime * 1.1) * 0.16 + cos(wp0.z * 0.11 + uTime * 0.8) * 0.16 + sin((wp0.x + wp0.z) * 0.31 + uTime * 1.7) * 0.06;\nvWP = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    Object.assign(sh.uniforms, CLOUD);
    sh.fragmentShader = 'uniform sampler2D uHeightTex; uniform vec2 uSize; uniform vec3 uShallow; uniform float uTime; uniform float uSpark; uniform sampler2D uCloudTex; uniform vec2 uCloudOff; uniform float uCloudAmt; varying vec3 vWP;\n' + sh.fragmentShader.replace('vec4 diffuseColor = vec4( diffuse, opacity );',
      'vec4 diffuseColor = vec4( diffuse, opacity );\n  float th = texture2D( uHeightTex, vWP.xz / uSize + 0.5 ).r * 9.0 - 8.0, depth = max(0.0, -th);\n  diffuseColor.rgb = mix(uShallow, diffuseColor.rgb, smoothstep(0.0, 3.5, depth));\n  float foam = (1.0 - smoothstep(0.0, 0.9, depth)) * (0.55 + 0.45 * sin(uTime * 2.0 + (vWP.x + vWP.z) * 0.35));\n  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0), foam * 0.7);\n  diffuseColor.a = mix(0.6, opacity, smoothstep(0.0, 2.0, depth));\n  float gl = sin(vWP.x * 1.7 + uTime * 2.3) * sin(vWP.z * 1.3 - uTime * 1.9) * sin((vWP.x + vWP.z) * 0.9 + uTime * 1.1);\n  float spark = smoothstep(0.8, 0.97, gl) * uSpark * smoothstep(0.5, 2.5, depth);\n  diffuseColor.rgb *= 1.0 - uCloudAmt * 0.6 * smoothstep(0.44, 0.68, texture2D(uCloudTex, vWP.xz * 0.0042 + uCloudOff).r);').replace('#include <opaque_fragment>', 'outgoingLight += vec3(1.0, 0.97, 0.88) * spark;\n#include <opaque_fragment>');
  };
  const m = new THREE.Mesh(geo, mat); m.position.y = -0.05; m.renderOrder = 1; scene.add(m); return { mesh: m, mat, wu };
}

// ---------- soft shade under trees ----------
const SHADE_GEO = new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2);
function shadeTex() { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), gr = x.createRadialGradient(32, 32, 2, 32, 32, 31); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.55, 'rgba(255,255,255,0.7)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
export const SHADE_MAT = new THREE.MeshBasicMaterial({ color: '#14202a', map: typeof document !== 'undefined' ? shadeTex() : null, transparent: true, opacity: 0.4, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
// ---------- scattered plants and props ----------
const SMALLVEG = {
  bushGreen: () => veg.bush('#4f9d45'), bushTeal: () => veg.bush('#2aa198'), bushBlossom: () => new Kit().s(veg.bush('#4f9d45').solid.clone(), '#4f9d45').g(new THREE.OctahedronGeometry(0.12), '#ff9ad5', { p: [0.3, 0.9, 0.2] }).g(new THREE.OctahedronGeometry(0.1), '#ffd1ec', { p: [-0.3, 0.75, 0.3] }).done(),
  crysOrange: () => veg.crystal('#ffa62b'), crysPink: () => veg.crystal('#ff6f9c'), crysBlue: () => veg.crystal('#4cc9f0'), crysIce: () => veg.crystal('#a8ecff'),
  rock: () => veg.rock('#958ea3'), rockWhite: () => veg.rock('#dfe8f2'), boulder: () => veg.boulder('#857e95'),
  ice: () => veg.ice(), mushTeal: () => veg.mushroom('#5ae8ff'), mushViolet: () => veg.mushroom('#c77dff'),
  salt: () => veg.salt(), grass: () => veg.grass('#6fae3e'), grassGold: () => veg.grass('#b9c34a'), reed: () => veg.reed(),
  flowerPink: () => veg.flower('#ff5d8f'), flowerGold: () => veg.flower('#ffd23f'), flowerBlue: () => veg.flower('#6ad5ff'), flowerViolet: () => veg.flower('#b388ff'),
  fern: () => { const k = new Kit(); for (let i = 0; i < 6; i++) { const a = i * 1.05; k.s(new THREE.ConeGeometry(0.2, 1.4, 3), i % 2 ? '#3f8f4a' : '#4fa458', { p: [Math.sin(a) * 0.5, 0.5, Math.cos(a) * 0.5], r: [1.05, a, 0], ro: 'YXZ', s: [1, 1, 0.3] }); } return k.done(); },
  berry: () => new Kit().s(new THREE.IcosahedronGeometry(0.55, 0), '#3f7f3a', { p: [0, 0.45, 0], s: [1.2, 0.8, 1.2], j: 0.15 }).g(new THREE.SphereGeometry(0.07, 4, 3), '#ff3d5a', { p: [0.4, 0.6, 0.2] }).g(new THREE.SphereGeometry(0.07, 4, 3), '#ff3d5a', { p: [-0.3, 0.7, 0.3] }).g(new THREE.SphereGeometry(0.07, 4, 3), '#ff3d5a', { p: [0.1, 0.8, -0.4] }).done(),
};
export const VEG = { ...SMALLVEG, ...TREE_TYPES, ...RVEG, ...PLANTVEG };
// Non-tree things that stand out at a distance (drawn farther away), plus which of them must not sway.
const FAR = /^(rock|rockWhite|boulder|ice|salt|crys|urn|totem|cactus|pencil|quill|coilPot|glaze|pincush|yarn)/;
const RIGID = /^(rock|rockWhite|boulder|ice|salt|crys|urn|totem|coilPot|glaze|pencil|cactus|crayon|pincush|buttonFl)/;
const metaCache = {};
function metaOf(type) {
  if (metaCache[type]) return metaCache[type];
  const t = TREE_META[type], pm = PLANT_META[type];
  const m = t ? { ...t } : pm ? { ...pm } : { big: !/grass|flower|reed|mush|fern|button|ribbon|crayon|brush|pompom|paper|bush|berry|inkBush/.test(type), rigid: RIGID.test(type), far: FAR.test(type), col: type === 'boulder' ? 1.6 : type === 'ice' ? 0.6 : type === 'salt' ? 0.55 : 0 };
  if (t) m.far = true;
  m.rock = /^(rock|boulder)/.test(type);
  return (metaCache[type] = m);
}
// Rules per zone: [type, chance per cell, min height, max height, grows in groves?]
const RULES = {
  1: [['lilyPad', 0.06, -1.6, -0.2]],
  2: [['frostPine', 0.012, 0.6, 30], ['deadPale', 0.004, 0.6, 99], ['ice', 0.08, 0.6, 99], ['crysIce', 0.04, 0.6, 99], ['rockWhite', 0.05, 0.4, 99]],
  3: [['fernTall', 0.04, 0.8, 99, 1], ['bluebell', 0.05, 0.8, 99, 1], ['heather', 0.04, 0.8, 99, 1], ['glowcap', 0.012, 0.8, 99], ['mossRock', 0.01, 0.8, 99], ['puffball', 0.01, 0.8, 99], ['firDark', 0.05, 0.8, 99, 1], ['firBlue', 0.03, 0.8, 99, 1], ['spruce', 0.025, 0.8, 99, 1], ['frostPine', 0.03, 14, 99], ['birch', 0.022, 0.8, 30, 1], ['birch2', 0.014, 0.8, 30, 1], ['redwood', 0.0025, 1, 40], ['deadTree', 0.004, 0.8, 99], ['saplingPine', 0.04, 0.8, 99], ['log', 0.008, 0.8, 99], ['stump', 0.005, 0.8, 99], ['fern', 0.12, 0.6, 99], ['mushTeal', 0.04, 0.6, 99], ['rock', 0.04, 0.5, 99], ['bushGreen', 0.04, 0.6, 99]],
  4: [['thistle', 0.05, 0.9, 99, 1], ['heather', 0.05, 0.9, 99, 1], ['wheat', 0.06, 0.9, 99, 1], ['succulent', 0.02, 0.9, 99], ['lavender', 0.04, 0.9, 99, 1], ['mossRock', 0.01, 1, 99], ['umbrella', 0.02, 0.9, 99, 1], ['baobab', 0.006, 0.9, 14], ['mapleRed', 0.012, 0.9, 99, 1], ['mapleGold', 0.012, 0.9, 99, 1], ['firDark', 0.015, 8, 99], ['deadTree', 0.005, 0.9, 99], ['sapling', 0.01, 0.9, 99], ['rock', 0.08, 0.5, 99], ['boulder', 0.03, 1, 99], ['crysOrange', 0.05, 1, 99], ['grassGold', 0.16, 0.6, 99], ['flowerViolet', 0.05, 0.6, 99]],
  5: [['cattail', 0.08, 0.2, 1.4], ['elephantEar', 0.025, 0.5, 99, 1], ['bamboo', 0.01, 0.6, 99, 1], ['glowcap', 0.02, 0.5, 99], ['bluebell', 0.04, 0.5, 99, 1], ['lilyPad', 0.06, -1.6, -0.15], ['willow', 0.03, 0.4, 3.5], ['treeFern', 0.03, 0.5, 99, 1], ['giantMushViolet', 0.012, 0.9, 99, 1], ['giantMushTeal', 0.008, 0.9, 99, 1], ['lanternTree', 0.012, 0.9, 99, 1], ['coralTree', 0.02, 0.5, 99, 1], ['crysTreeBlue', 0.01, 0.9, 99], ['oakTeal', 0.01, 1.5, 99], ['mushTeal', 0.07, 0.5, 99], ['mushViolet', 0.06, 0.5, 99], ['reed', 0.14, 0.2, 2], ['flowerBlue', 0.15, 0.5, 99], ['bushTeal', 0.04, 0.5, 99]],
  6: [['elephantEar', 0.02, 0.6, 99, 1], ['bamboo', 0.012, 0.6, 99, 1], ['succulent', 0.03, 0.6, 99], ['tulipRed', 0.03, 0.6, 99, 1], ['driftwood', 0.012, 0.2, 1.2], ['cattail', 0.03, 0.2, 1.2], ['palm', 0.05, 0.5, 99, 1], ['treeFern', 0.025, 0.6, 99], ['umbrellaTeal', 0.012, 0.8, 99], ['crysTreePink', 0.012, 0.9, 99], ['crysTreeGold', 0.006, 0.9, 99], ['coralTree', 0.02, 0.5, 99], ['crysPink', 0.07, 0.6, 99], ['crysBlue', 0.05, 0.6, 99], ['grass', 0.16, 0.5, 99], ['flowerPink', 0.1, 0.6, 99], ['bushTeal', 0.03, 0.5, 99]],
  7: [['succulent', 0.03, 0.8, 99], ['heather', 0.03, 0.8, 30], ['mossRock', 0.012, 0.8, 99], ['firDark', 0.03, 0.8, 18], ['spruceBlue', 0.015, 0.8, 22], ['deadTree', 0.01, 0.8, 99], ['deadPale', 0.004, 10, 99], ['rock', 0.1, 0.5, 99], ['boulder', 0.05, 1, 99], ['crysOrange', 0.05, 1, 99], ['grassGold', 0.06, 0.5, 12]],
  8: [['fernTall', 0.05, 0.9, 99, 1], ['bramble', 0.02, 0.9, 99], ['puffball', 0.02, 0.6, 99], ['glowcap', 0.02, 0.6, 99], ['fairyRing', 0.004, 0.9, 99], ['mossRock', 0.008, 0.9, 99], ['bluebell', 0.05, 0.6, 99, 1], ['foxglove', 0.02, 0.6, 99, 1], ['oakGreen', 0.035, 0.9, 99, 1], ['oakGreen2', 0.028, 0.9, 99, 1], ['oakDeep', 0.025, 0.9, 99, 1], ['oakTeal', 0.018, 0.9, 99, 1], ['oakBlue', 0.01, 0.9, 99, 1], ['banyan', 0.004, 0.9, 99, 1], ['lanternTree', 0.01, 0.9, 99, 1], ['spiralTree', 0.006, 0.9, 99, 1], ['redwood', 0.002, 0.9, 99], ['birch', 0.02, 0.9, 99, 1], ['blossomPink', 0.015, 0.9, 99, 1], ['blossomLilac', 0.008, 0.9, 99, 1], ['mapleRose', 0.01, 0.9, 99, 1], ['spruce', 0.012, 0.9, 99, 1], ['giantMushViolet', 0.003, 0.9, 99], ['crysTreeBlue', 0.004, 0.9, 99], ['sapling', 0.05, 0.6, 99], ['log', 0.008, 0.9, 99], ['stump', 0.006, 0.9, 99], ['bushGreen', 0.1, 0.6, 99], ['fern', 0.12, 0.6, 99], ['berry', 0.05, 0.6, 99], ['mushViolet', 0.05, 0.6, 99], ['flowerGold', 0.05, 0.6, 99]],
  9: [['succulent', 0.02, 0.5, 99], ['baobab', 0.004, 0.5, 99], ['deadPale', 0.004, 0.5, 99], ['salt', 0.07, 0.5, 99], ['crysPink', 0.03, 0.5, 99], ['rockWhite', 0.03, 0.5, 99]],
  10: [['sunflower', 0.012, 0.9, 99, 1], ['lupine', 0.03, 0.6, 99, 1], ['foxglove', 0.012, 0.6, 99], ['tulipRed', 0.015, 0.6, 99, 1], ['tulipGold', 0.015, 0.6, 99, 1], ['tulipPink', 0.012, 0.6, 99, 1], ['daisy', 0.035, 0.6, 99], ['lavender', 0.015, 0.6, 99, 1], ['wheat', 0.02, 0.6, 99, 1], ['cattail', 0.03, 0.3, 1.5], ['oakGreen', 0.008, 0.9, 99], ['oakLime', 0.008, 0.9, 99], ['umbrella', 0.008, 0.9, 99], ['cypress', 0.012, 0.9, 99, 1], ['blossomPink', 0.01, 0.9, 99, 1], ['blossomWhite', 0.008, 0.9, 99, 1], ['willow', 0.02, 0.4, 2.2], ['cloudTree', 0.0025, 0.9, 99], ['birch2', 0.006, 0.9, 99, 1], ['mapleGold', 0.005, 0.9, 99, 1], ['grass', 0.3, 0.5, 99], ['grassGold', 0.1, 0.5, 99], ['flowerPink', 0.08, 0.6, 99], ['flowerGold', 0.08, 0.6, 99], ['flowerViolet', 0.05, 0.6, 99], ['bushBlossom', 0.05, 0.6, 99], ['berry', 0.03, 0.6, 99], ['rock', 0.02, 0.5, 99], ['bushGreen', 0.03, 0.6, 99]],
};
// Gentle per-tree colour shifts (warm, cool, sunny, dusty) so no two neighbours match.
const TINTS = [[1, 1, 1], [1.05, 1.02, 0.9], [0.93, 1.0, 1.04], [1.03, 0.97, 0.93], [0.96, 1.04, 0.95]];
const HC = 10; // trunk grid cell
export function buildVegetation(scene, g, rules = RULES, seed = 2024, CXn = 3, CZn = 5, avoid) {
  const r = rng(seed), ROW = g.ROW, lists = {}, dummy = new THREE.Object3D(), trunks = new Map(), grove = {};
  const SX = CXn * 2, SZ = CZn * 2; let gs = 0;
  const fits = (x, z, sp) => { const ix = Math.floor(x / HC), iz = Math.floor(z / HC), R = sp > 4.5 ? 2 : 1; for (let a = -R; a <= R; a++) for (let b = -R; b <= R; b++) { const arr = trunks.get((ix + a) + ',' + (iz + b)); if (arr) for (const q of arr) if (Math.hypot(q[0] - x, q[1] - z) < (q[3] + sp) * 0.55) return false; } return true; };
  const addTrunk = (x, z, col, sp) => { const k = Math.floor(x / HC) + ',' + Math.floor(z / HC); let a = trunks.get(k); if (!a) trunks.set(k, (a = [])); a.push([x, z, col, sp]); };
  for (let gy = 1; gy < g.GH; gy++) for (let gx = 1; gx < g.GW; gx++) {
    const i = gy * ROW + gx, z = g.Z[i], h = g.H[i], rl = rules[z];
    if (!rl) continue;
    const wet = h < 0.2;
    const slope = Math.max(Math.abs(g.H[i + 1] - g.H[i - 1]), Math.abs(g.H[i + ROW] - g.H[i - ROW])) / (2 * g.CELL);
    const dens = g.name === 'region' && (z === 8 || z === 3) ? 0.6 + g.DEN[i] / 15 : 1;
    for (const [type, p, mn, mx, inGroves] of rl) {
      const meta = metaOf(type), big = meta.big;
      if (wet !== !!meta.water) continue;
      if (h < mn || h > mx || (big && slope > (meta.rock ? 1.4 : 0.8))) continue;
      let pp = p * dens;
      if (inGroves) { const s = (grove[type] ??= ++gs * 17.31); pp *= smooth(0.38, 0.7, vnoise(gx * 0.05 + s, gy * 0.05 - s, 7)) * 2.3; }
      if (r() < pp) {
        const x = g.vx(gx) + (r() - 0.5) * g.CELL, zz = g.vz(gy) + (r() - 0.5) * g.CELL, y = meta.water ? 0.08 : g.heightAt(x, zz);
        const clear = meta.tree ? meta.space * 0.9 + 1 : big ? 4 : 2.2;
        if (meta.water ? g.heightAt(x, zz) > -0.15 : y < 0.15) continue;
        if (avoid && avoid(x, zz) < clear) continue;
        if (meta.tree && !fits(x, zz, meta.space)) continue;
        const s = meta.tree ? (meta.smin ?? 0.8) + r() * ((meta.smax ?? 1.22) - (meta.smin ?? 0.8)) : 0.75 + r() * 0.6;
        if (meta.tree || meta.col) addTrunk(x, zz, meta.col * s, (meta.space || 0) * s);
        const far = meta.far, cx = far ? CXn : SX, cz = far ? CZn : SZ;
        const ck = (far ? 'b' : 's') + Math.min(cx - 1, Math.floor((x / g.WW + 0.5) * cx)) + ',' + Math.min(cz - 1, Math.floor((zz / g.WH + 0.5) * cz));
        const ys = meta.tree && !meta.rigid ? 0.9 + r() * 0.24 : meta.rock ? 0.7 + r() * 0.5 : 1;
        const lean = meta.tree ? (r() - 0.5) * 0.09 : 0, lean2 = meta.tree ? (r() - 0.5) * 0.09 : 0;
        ((lists[type] ||= {})[ck] ||= []).push([x, meta.water ? y : y - 0.05 - (meta.tree ? Math.min(slope, 0.6) * meta.col : 0), zz, r() * 6.283, s, ys, lean, lean2]);
      }
    }
  }
  const big = new Map(), small = new Map(), tint = new THREE.Color(); let count = 0;
  for (const type in lists) {
    const set = VEG[type](), meta = metaOf(type);
    for (const ck in lists[type]) {
      const items = lists[type][ck], far = ck[0] === 'b', pool = far ? big : small, cx = far ? CXn : SX, cz = far ? CZn : SZ;
      let grp = pool.get(ck); if (!grp) { grp = new THREE.Group(); const [a, b] = ck.slice(1).split(',').map(Number); grp.userData.c = new THREE.Vector3(((a + 0.5) / cx - 0.5) * g.WW, 0, ((b + 0.5) / cz - 0.5) * g.WH); pool.set(ck, grp); scene.add(grp); }
      const ms = meshesFor(set, grp, items.length);
      items.forEach((it, n) => {
        dummy.position.set(it[0], it[1], it[2]); dummy.rotation.set(it[6], it[3], it[7]); dummy.scale.set(it[4], it[4] * it[5], it[4]); dummy.updateMatrix();
        const tn = meta.rigid ? TINTS[0] : TINTS[(n * 7 + (it[3] * 10 | 0)) % 5], l = 0.88 + ((n * 7919) % 100) / 450;
        tint.setRGB(tn[0] * l, tn[1] * l, tn[2] * l);
        for (const m of ms) { m.setMatrixAt(n, dummy.matrix); if (m.material === MAT.solid) m.setColorAt(n, tint); }
      });
      for (const m of ms) { m.instanceMatrix.needsUpdate = true; m.computeBoundingSphere(); m.material = vegMat(m.material, meta.rigid); }
      count += items.length;
    }
  }
  // soft shade pooled under every canopy, tilted to the slope it sits on
  const shade = [];
  for (const [k, a] of trunks) for (const q of a) if (q[3] > 1.2) shade.push(q);
  let shadeMesh = null;
  if (shade.length) {
    shadeMesh = new THREE.InstancedMesh(SHADE_GEO, SHADE_MAT, shade.length); shadeMesh.renderOrder = 1; shadeMesh.frustumCulled = false;
    const up = new THREE.Vector3(0, 1, 0), nrm = new THREE.Vector3(), q4 = new THREE.Quaternion();
    shade.forEach((q, i) => {
      const y = g.heightAt(q[0], q[1]), e = 0.8; nrm.set(g.heightAt(q[0] - e, q[1]) - g.heightAt(q[0] + e, q[1]), 2 * e, g.heightAt(q[0], q[1] - e) - g.heightAt(q[0], q[1] + e)).normalize();
      q4.setFromUnitVectors(up, nrm); const rr = q[3] * 0.62; dummy.position.set(q[0], y + 0.07, q[1]); dummy.quaternion.copy(q4); dummy.scale.set(rr, 1, rr); dummy.updateMatrix(); shadeMesh.setMatrixAt(i, dummy.matrix);
    });
    dummy.quaternion.identity(); scene.add(shadeMesh);
  }
  // keep only real trunks for bumping into
  for (const [k, a] of trunks) { const f = a.filter((q) => q[2] > 0.05); if (f.length) trunks.set(k, f); else trunks.delete(k); }
  return { chunks: [...big.values()], small: [...small.values()], count, trunks, shade: shadeMesh };
}
// Push a point out of any tree trunk near it.
export function pushOutTrunks(trunks, x, z, pad = 0.45) {
  if (!trunks) return [x, z];
  const ix = Math.floor(x / HC), iz = Math.floor(z / HC);
  for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) {
    const arr = trunks.get((ix + a) + ',' + (iz + b)); if (!arr) continue;
    for (const q of arr) { const dx = x - q[0], dz = z - q[1], d = Math.hypot(dx, dz), rr = q[2] + pad; if (d < rr && d > 0.001) { x = q[0] + dx / d * rr; z = q[1] + dz / d * rr; } }
  }
  return [x, z];
}
// A fast "how far am I from anything that must stay clear" test, from points with radii.
export function makeAvoid(points, extra) {
  const C = 16, grid = new Map(); let maxR = 0;
  for (const p of points) { const k = Math.floor(p[0] / C) + ',' + Math.floor(p[1] / C); let a = grid.get(k); if (!a) grid.set(k, (a = [])); a.push(p); maxR = Math.max(maxR, p[2]); }
  const R = Math.ceil((maxR + 8) / C);
  return (x, z) => {
    let m = extra ? extra(x, z) : 1e9;
    const ix = Math.floor(x / C), iz = Math.floor(z / C);
    for (let a = -R; a <= R; a++) for (let b = -R; b <= R; b++) { const arr = grid.get((ix + a) + ',' + (iz + b)); if (arr) for (const p of arr) { const d = Math.hypot(x - p[0], z - p[1]) - p[2]; if (d < m) m = d; } }
    return m;
  };
}
export const REALM_RULES = RRULES;

// ---------- things to find in one world ----------
const inWorld = (e, w) => (e.world || 'region') === w;
export function buildFindables(scene, w, targets, L) {
  const r = rng(77 + w.length * 13), dummy = new THREE.Object3D(), motes = [], beams = [];
  const place = (set, spots, scale) => {
    const ms = meshesFor(set, scene, spots.length);
    spots.forEach((p, n) => { dummy.position.set(p[0], p[2], p[1]); dummy.rotation.set(0, p[3] ?? r() * 6.283, 0); dummy.scale.setScalar(scale); dummy.updateMatrix(); for (const m of ms) m.setMatrixAt(n, dummy.matrix); });
    for (const m of ms) { m.instanceMatrix.needsUpdate = true; m.computeBoundingSphere(); }
  };
  const anyZones = w === 'region' ? [10, 8, 3, 4, 5] : w === 'fabric' ? [1, 2, 3, 4, 5] : w === 'clay' ? [1, 2, 4] : [1, 2, 4];
  for (const pl of PLANTS.filter((p) => inWorld(p, w))) {
    const water = pl.zones === 'inlet';
    const spots = pickSpots(pl.zones, w === 'region' ? Math.round(7 * GROWK.mob) : 7, r, 14).map(([x, z]) => [x, z, water ? 0.05 : heightAt(x, z) - 0.05]);
    if (!spots.length) continue;
    place(plantModel(pl.model, pl.col), spots, 1.25);
    for (const s of spots) { targets.push({ kind: 'plant', id: pl.id, pos: new THREE.Vector3(s[0], s[2] + 0.8, s[1]), r: 4.5 }); motes.push({ id: pl.id, p: s }); }
  }
  const nearHub = (q) => L && Math.hypot(q[0] - L.hub[0], q[1] - L.hub[1]) < 26 && Math.hypot(q[0] - L.hub[0], q[1] - L.hub[1]) > 9;
  const onPath = () => { const out = []; if (!L) return out; for (const [a, b] of L.paths) { const t = 0.3 + r() * 0.4; const x = a[0] + (b[0] - a[0]) * t + 3, z = a[1] + (b[1] - a[1]) * t; if (heightAt(x, z) > 0.4) out.push([x, z]); } return out; };
  const OLD = { cairn: () => pickSpots('edge', 6, r, 30), marker: () => pickSpots('shore', 7, r, 45), branch: () => pickSpots([8], 7, r, 30), hollow: () => pickSpots([10, 8], 7, r, 30), fruit: () => { const c = pickSpots([10], 1, r, 1)[0]; return pickSpots([10], 40, r, 4, (q) => Math.hypot(q[0] - c[0], q[1] - c[1]) < 16).slice(0, 8); } };
  for (const wd of WORDS.filter((x) => inWorld(x, w) && x.obj !== 'ui' && x.obj !== 'talk')) {
    let spots;
    if (OLD[wd.obj] && !wd.where) spots = OLD[wd.obj]();
    else if (wd.where === 'hub') spots = pickSpots([10, 8], wd.n || 1, r, 5, nearHub);
    else if (wd.where === 'path') spots = onPath().slice(0, wd.n || 2);
    else if (wd.where === 'shore') spots = pickSpots('shore', wd.n || 2, r, 60);
    else spots = pickSpots(anyZones, wd.n || 1, r, 30);
    spots = spots.map(([x, z]) => [x, z, heightAt(x, z) - 0.05, L && wd.where === 'hub' ? Math.atan2(L.hub[0] - x, L.hub[1] - z) : r() * 6.28]);
    if (!spots.length) continue;
    if (wd.obj === 'sign') for (const s of spots) { const grp = new THREE.Group(); grp.position.set(s[0], s[2], s[1]); grp.rotation.y = s[3]; meshesFor(WOBJ.sign(), grp); const b = board(wd.word, { w: 2.2, h: 0.7 }); b.position.y = 2.0; grp.add(b); scene.add(grp); }
    else place((WOBJ[wd.obj] || wordObj[wd.obj])(), spots, wd.obj === 'fruit' ? 1.1 : 1.2);
    for (const s of spots) { targets.push({ kind: 'word', id: wd.id, pos: new THREE.Vector3(s[0], s[2] + 1, s[1]), r: 5 }); motes.push({ id: wd.id, p: s }); }
  }
  if (w === 'region') {
    const beamGeo = new THREE.CylinderGeometry(0.45, 0.9, 70, 8, 1, true);
    for (const cu of CURIOS) {
      const [x, z] = snapLand(cu.at[0], cu.at[1]), y = heightAt(x, z);
      const g = new THREE.Group(); g.position.set(x, y - 0.05, z); g.scale.setScalar(1.6); scene.add(g); meshesFor(curioModel(cu.id), g);
      const beam = new THREE.Mesh(beamGeo, MAT.beam); beam.position.set(x, y + 35, z); beam.renderOrder = 3; scene.add(beam);
      targets.push({ kind: 'curio', id: cu.id, pos: new THREE.Vector3(x, y + 1, z), r: 4.5 }); beams.push({ id: cu.id, beam });
    }
  }
  const moteMesh = new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.16, 0), MAT.mote, Math.max(1, motes.length)); scene.add(moteMesh);
  return { motes, moteMesh, beams, dummy };
}
export function updateMotes(F, t, found) {
  const { motes, moteMesh, dummy } = F;
  motes.forEach((m, n) => { dummy.position.set(m.p[0], m.p[2] + 2.2 + Math.sin(t * 2 + n) * 0.25, m.p[1]); dummy.rotation.set(0, t * 1.5 + n, 0); dummy.scale.setScalar(found[m.id] ? 0 : 1); dummy.updateMatrix(); moteMesh.setMatrixAt(n, dummy.matrix); });
  moteMesh.instanceMatrix.needsUpdate = true;
  for (const b of F.beams) b.beam.visible = !found[b.id];
}

// ---------- landmarks, signs and doors ----------
const DOORCOL = { fabric: '#ff7bd0', clay: '#ff9a4a', artists: '#7b9cff', region: '#7dffe0' };
export function buildLandmarks(scene, w, targets, L) {
  const anim = [], doors = [], colliders = [], lamps = [], r = rng(555 + w.length);
  const put = (set, x, z, { s = 1, yaw = 0, dy = 0, id, col } = {}) => { if (col) colliders.push({ x, z, r: col * s }); const g = new THREE.Group(); g.position.set(x, (dy === null ? 0 : heightAt(x, z)) + (dy || 0) - 0.05, z); g.rotation.y = yaw; g.scale.setScalar(s); meshesFor(set, g); scene.add(g); if (id) targets.push({ kind: 'landmark', id, pos: new THREE.Vector3(x, g.position.y + 2, z), r: 10 * Math.max(1, s * 0.8) }); return g; };
  const face = (a, b) => Math.atan2(b[0] - a[0], b[1] - a[1]);
  const door = (to, x, z, yaw) => {
    put(LM.door(DOORCOL[to]), x, z, { yaw, id: w === 'region' ? 'lm-door-' + to : null }); for (const sd of [-2, 2]) colliders.push({ x: x + Math.cos(yaw) * sd, z: z - Math.sin(yaw) * sd, r: 0.8 });
    const veil = put(LM.veil(DOORCOL[to]), x, z, { yaw }); anim.push((dt, t) => { veil.children[0].scale.set(1 + Math.sin(t * 2) * 0.04, 1, 1); });
    const sg = board(to === 'region' ? 'Door home' : REALMS[to].name.replace('The ', ''), { w: 3.4, h: 0.6, bg: '#fcfbf8' }); sg.position.set(x, heightAt(x, z) + 7.4, z); sg.rotation.y = yaw; scene.add(sg);
    doors.push({ to, x, z, yaw });
  };
  if (w === 'region') {
    const ws = put(LM.waystation(), L.hub[0], L.hub[1], { yaw: face(L.hub, L.start), id: 'lm-waystation', col: 4.2 });
    const sb = board('The waystation', { w: 3, h: 0.6 }); sb.position.set(0, 3.6, 2.6); ws.add(sb);
    const lh = put(LM.lighthouse(), L.lighthouse[0], L.lighthouse[1], { id: 'lm-lighthouse', col: 2.2 });
    { const bm = new THREE.Mesh(new THREE.ConeGeometry(4.5, 44, 12, 1, true), new THREE.MeshBasicMaterial({ color: '#fff3b0', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false, toneMapped: false })); bm.rotation.z = Math.PI / 2; bm.position.x = 22; const pv = new THREE.Group(); pv.position.y = 14.3; pv.add(bm); lh.add(pv); anim.push((dt) => { pv.rotation.y += dt * 0.55; bm.material.opacity = ENV.night * 0.2; }); }
    // the hamlet: cottages ringed around the waystation, facing it
    { const pd = (x, z) => { let m = 1e9; for (const [a, b] of L.paths) { const dx = b[0] - a[0], dz = b[1] - a[1], l2 = dx * dx + dz * dz || 1, tt = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / l2)); m = Math.min(m, Math.hypot(x - a[0] - dx * tt, z - a[1] - dz * tt)); } return m; };
      const roofs = ['#9e3b2f', '#4d6fb3', '#2f8f6a', '#c9862e', '#7b4fb0', '#b8394f']; let placed = 0;
      for (let k = 0; k < 60 && placed < 6; k++) { const ang = k * 2.39996, rad = 22 + (k % 4) * 6, x = L.hub[0] + Math.cos(ang) * rad, z = L.hub[1] + Math.sin(ang) * rad, h = heightAt(x, z); if (h < 1 || pd(x, z) < 5 || Math.abs(heightAt(x + 2, z) - heightAt(x - 2, z)) > 1.6) continue; put(LM.cottage(roofs[placed % 6]), x, z, { yaw: face([x, z], L.hub), id: 'lm-hamlet', col: 2.4 }); placed++; } }
    // lantern posts along the paths
    { const spots = []; for (const [a, b] of L.paths) { const len = Math.hypot(b[0] - a[0], b[1] - a[1]); for (let d = 8, i = 0; d < len - 4; d += 15, i++) { const tt = d / len, nx = -(b[1] - a[1]) / len, nz = (b[0] - a[0]) / len, sd = i % 2 ? 2.8 : -2.8, x = a[0] + (b[0] - a[0]) * tt + nx * sd, z = a[1] + (b[1] - a[1]) * tt + nz * sd; if (heightAt(x, z) > 0.3) spots.push([x, z]); } }
      const ms = meshesFor(LM.lamppost(), scene, Math.max(1, spots.length)), dm = new THREE.Object3D(); spots.forEach((p, i) => { lamps.push([p[0] + Math.cos(i) * 0.42, heightAt(p[0], p[1]) + 2.25, p[1] - Math.sin(i) * 0.42]); dm.position.set(p[0], heightAt(p[0], p[1]) - 0.05, p[1]); dm.rotation.set(0, i, 0); dm.scale.setScalar(1); dm.updateMatrix(); for (const m of ms) m.setMatrixAt(i, dm.matrix); }); for (const m of ms) { m.instanceMatrix.needsUpdate = true; m.computeBoundingSphere(); } }
    // a signpost where you arrive
    { const sx = L.start[0] + 4, sz = L.start[1] + 3, s2 = new THREE.Group(); s2.position.set(sx, heightAt(sx, sz), sz); meshesFor(new Kit().s(new THREE.CylinderGeometry(0.12, 0.14, 3.6, 6), '#5b3f2c', { p: [0, 1.8, 0] }).done(), s2); scene.add(s2);
      [['The waystation', L.hub], ['Ferry landing', L.landing]].forEach(([txt, tg], i) => { const b = board(txt, { w: 2.6, h: 0.5, arrow: 'r' }), aa = Math.atan2(tg[1] - sz, tg[0] - sx); b.position.set(Math.cos(aa) * 1.3, 3.0 - i * 0.62, Math.sin(aa) * 1.3); b.rotation.y = -aa; s2.add(b); }); }
    for (const p of L.windmills) { const m = put(LM.windmill(), p[0], p[1], { yaw: r() * 6, id: 'lm-windmill', col: 2 }); const bl = new THREE.Group(); bl.position.set(0, 6.6, 1.7); meshesFor(LM.blades(), bl); m.add(bl); anim.push((dt) => { bl.rotation.z += dt * 0.7; }); }
    put(LM.landing(), L.landing[0], L.landing[1], { yaw: face(L.start, L.landing), dy: null, id: 'lm-landing' });
    for (const [x, z, y, s] of L.floating) { const f = put(LM.floating(s), x, z, { dy: null, s: 1.4 }); f.position.y = y; targets.push({ kind: 'landmark', id: 'lm-floating', pos: new THREE.Vector3(x, 1, z), r: 34 }); anim.push((dt, t) => { f.position.y = y + Math.sin(t * 0.4 + x) * 0.6; }); }
    for (const p of L.arches) put(LM.arch(), p[0], p[1], { yaw: r() * 6, dy: null, s: 1.3, id: 'lm-arch' });
    for (const p of L.stacks) put(LM.stack(), p[0], p[1], { yaw: r() * 6, dy: null, s: 0.7 + r() * 0.6, id: 'lm-stacks' }).position.y = -2;
    for (const p of L.hoodoos) put(LM.hoodoo(), p[0], p[1], { yaw: r() * 6, s: 0.8 + r() * 0.5, id: 'lm-hoodoos', col: 1.4 });
    put(LM.watchtower(), L.watchtower[0], L.watchtower[1], { id: 'lm-watchtower', col: 2.2 });
    put(LM.stones(), L.stones[0], L.stones[1], { id: 'lm-stones' });
    put(LM.ruins(), L.ruins[0], L.ruins[1], { yaw: 0.4, id: 'lm-ruins' });
    for (const p of L.geysers) put(LM.geyser(), p[0], p[1], { id: 'lm-geyser', col: 2.2 });
    if (L.oldtree) { // the oldest tree: see-through like the forest around it when it stands between you and the camera
      const [ox, oz] = L.oldtree, ot = put(oldTree(), ox, oz, { yaw: 0.7, col: 5.4 });
      ot.traverse((o) => { if (o.isMesh) o.material = vegMat(o.material, true); });
      targets.push({ kind: 'landmark', id: 'lm-oldtree', pos: new THREE.Vector3(ox, ot.position.y + 4, oz), r: 26 });
    }
    for (const k of ['fabric', 'clay', 'artists']) { const p = L.doors[k]; door(k, p[0], p[1], face(p, L.hub)); }
    // signpost at the hub
    const sp = new THREE.Group(); const px = L.hub[0] + 7, pz = L.hub[1] + 6; sp.position.set(px, heightAt(px, pz), pz); meshesFor(new Kit().s(new THREE.CylinderGeometry(0.12, 0.14, 4.6, 6), '#5b3f2c', { p: [0, 2.3, 0] }).done(), sp); scene.add(sp);
    [['Fabric Realm', L.doors.fabric], ['Clay Realm', L.doors.clay], ['Artists & Writers', L.doors.artists], ['Ferry landing', L.landing]].forEach(([txt, tgt], i) => { const b = board(txt, { w: 2.6, h: 0.5, arrow: 'r' }); b.position.set(0, 3.9 - i * 0.62, 0); const a = Math.atan2(tgt[1] - pz, tgt[0] - px); b.rotation.y = -a; b.position.x = Math.cos(a) * 1.3; b.position.z = Math.sin(a) * 1.3; sp.add(b); });
    return { anim, doors, spawn: L.start, colliders, lamps };
  }
  const spawn = realmSpawn(G);
  let dp = [spawn[0] + 15, spawn[1] + 5];
  for (const [ox, oz] of [[15, 5], [-15, 5], [12, 14], [-12, 14], [16, -8], [-16, -8]]) { if (heightAt(spawn[0] + ox, spawn[1] + oz) > 0.8) { dp = [spawn[0] + ox, spawn[1] + oz]; break; } }
  door('region', dp[0], dp[1], face(dp, spawn));
  { const wx = spawn[0] - 5, wz = spawn[1] - 7, gs = new THREE.Group(); gs.position.set(wx, heightAt(wx, wz), wz); gs.rotation.y = face([wx, wz], spawn); meshesFor(WOBJ.sign(), gs); const b = board(REALMS[w].name.replace('The ', ''), { w: 2.3, h: 0.7 }); b.position.y = 2.0; gs.add(b); scene.add(gs); }
  for (const [id, model, n, where] of RLAND[w]) {
    if (model === 'buttons') { const pts = pickSpots('inlet', 7, r, 5, (q) => heightAt(q[0], q[1]) > -1.9); pts.forEach((p, i) => put(LM.button(['#f5c65a', '#ff8fa0', '#4fc1b5', '#c2a8f0'][i % 4]), p[0], p[1], { dy: null, yaw: r() * 6, id })); continue; }
    const spots = pickSpots(where, n, r, 40, (q) => Math.hypot(q[0] - spawn[0], q[1] - spawn[1]) > 18);
    for (const p of spots) {
      if (model === 'sails') { for (let i = 0; i < 5; i++) put(WOBJ.sail(), p[0] + i * 4, p[1] + Math.sin(i) * 2, { s: 1.7, yaw: 0.5, id }); continue; }
      const set = model === 'stageBig' ? WOBJ.stage() : model === 'muralBig' ? WOBJ.mural() : LM[model]();
      const COL = { spool: 3.2, loomhouse: 5.5, kiln: 5.2, coil: 2.6, wheel: 4.4, scriptorium: 3, inkwell: 4.2, needleTall: 0.7, stageBig: 2 };
      put(set, p[0], p[1], { yaw: r() * 6, s: model === 'stageBig' ? 1.8 : model === 'muralBig' ? 1.7 : 1, id, col: COL[model] });
    }
  }
  return { anim, doors, spawn, colliders, lamps };
}

// ---------- people to talk to and the rumour board ----------
export function buildTalkers(scene, w, L, spawn, colliders = []) {
  const r = rng(808 + w.length * 7), out = [];
  const ok = (x, z) => heightAt(x, z) > 0.6 && colliders.every((c) => Math.hypot(x - c.x, z - c.z) > c.r + 1.2) && out.every((o) => Math.hypot(x - o.x, z - o.z) > 3);
  const around = (cx, cz, r0, r1) => { for (let t = 0; t < 60; t++) { const a = r() * 6.283, d = r0 + r() * (r1 - r0), x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d; if (ok(x, z)) return [x, z]; } return [cx + r1, cz]; };
  RESIDENTS.filter((e) => e.world === w).forEach((e, i) => {
    let p;
    if (e.near === 'hub') p = around(L.hub[0], L.hub[1], 8, 22);
    else if (e.near === 'landing') p = around(L.landing[0], L.landing[1], 4, 14);
    else if (e.near === 'path') { const [a, b] = L.paths[1] || L.paths[0]; p = around((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 2, 6); }
    else if (e.near.startsWith('door:')) { const d = L.doors[e.near.slice(5)]; p = around(d[0], d[1], 6, 13); }
    else p = around(spawn[0], spawn[1], 9, 36);
    const g = new THREE.Group(); g.position.set(p[0], heightAt(p[0], p[1]) - 0.05, p[1]); g.rotation.y = r() * 6.28; g.scale.setScalar(1.05); meshesFor(residentModel(i * 3 + w.length), g); scene.add(g);
    out.push({ ...e, type: 'resident', x: p[0], z: p[1], g, ph: r() * 10, base: g.position.y });
  });
  if (w === 'region') {
    const bx = L.hub[0] - 8, bz = L.hub[1] + 6, g = new THREE.Group(); g.position.set(bx, heightAt(bx, bz) - 0.05, bz); g.rotation.y = face2([bx, bz], L.start); meshesFor(WOBJ.hookboard(), g);
    const b = board('Rumours', { w: 1.6, h: 0.45 }); b.position.y = 2.35; g.add(b); scene.add(g); out.push({ type: 'board', x: bx, z: bz, g });
  }
  return out;
}
const face2 = (a, b) => Math.atan2(b[0] - a[0], b[1] - a[1]);
export function updateTalkers(list, P, dt, t) {
  for (const tk of list) {
    if (tk.type !== 'resident') continue;
    const dx = P.x - tk.x, dz = P.z - tk.z, d = Math.hypot(dx, dz);
    if (d > 120) continue;
    tk.g.position.y = tk.base + Math.abs(Math.sin(t * 1.6 + tk.ph)) * 0.05;
    if (d < 9) { let want = Math.atan2(dx, dz), dy = want - tk.g.rotation.y; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); tk.g.rotation.y += dy * Math.min(1, dt * 4); }
    else tk.g.rotation.y += Math.sin(t * 0.3 + tk.ph) * dt * 0.2;
  }
}
