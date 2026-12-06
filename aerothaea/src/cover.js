// Close-up detail around the wanderer: dense ground cover that follows you, things drifting through the air,
// and shafts of light slanting through the forests. All game proposals; none of it is in the notebook.
import * as THREE from 'three';
import { Kit, ico, dode, oct, cyl, cone, box } from './models.js';
import { heightAt, zoneAt, cutAt, smooth } from './engine.js';
import { MAT } from './world.js';

// ---------- ground cover ----------
const COVER_GEO = {
  tuft: () => { const k = new Kit(); for (let i = 0; i < 5; i++) { const a = i * 1.26; k.s(cone(0.045, 0.42 + (i % 3) * 0.1, 3), '#ffffff', { p: [Math.cos(a) * 0.06, 0.2, Math.sin(a) * 0.06], r: [Math.sin(a) * 0.3, 0, -Math.cos(a) * 0.3], gy: 0.35 }); } return k.done().solid; },
  floret: () => new Kit().s(cyl(0.01, 0.012, 0.3, 3), '#9aba8a', { p: [0, 0.15, 0] }).s(oct(0.06), '#ffffff', { p: [0, 0.32, 0], s: [1.2, 0.7, 1.2] }).s(cyl(0.012, 0.012, 0.22, 3), '#9aba8a', { p: [0.09, 0.11, 0.03], r: [0, 0, -0.3] }).s(oct(0.045), '#ffffff', { p: [0.13, 0.23, 0.03], s: [1.2, 0.7, 1.2] }).done().solid,
  leaflet: () => { const k = new Kit(); for (let i = 0; i < 3; i++) { const a = i * 2.09; k.s(cyl(0.07, 0.07, 0.015, 5), '#ffffff', { p: [Math.cos(a) * 0.07, 0.07, Math.sin(a) * 0.07], r: [Math.sin(a) * 0.35, 0, -Math.cos(a) * 0.35] }); } k.s(cyl(0.008, 0.008, 0.07, 3), '#d8e8d0', { p: [0, 0.035, 0] }); return k.done().solid; },
  pebble: () => new Kit().s(dode(0.12), '#ffffff', { p: [0, 0.03, 0], s: [1.2, 0.55, 1], j: 0.05 }).s(dode(0.07), '#e8e8e8', { p: [0.15, 0.02, 0.06], s: [1, 0.6, 1.1], j: 0.03 }).done().solid,
  disc: () => new Kit().s(cyl(0.16, 0.16, 0.014, 5), '#ffffff', { p: [0, 0.02, 0], r: [0.12, 0, 0.08], j: 0.03 }).done().solid,
};
const MODELS = Object.keys(COVER_GEO);
// [model, weight, colours] per zone, with an overall density
const T = (density, list) => ({ density, list });
const PAL = {
  region: {
    10: T(0.85, [['tuft', 0.55, ['#6fae3e', '#86c24a', '#5f9f3a', '#9ccc5a']], ['floret', 0.25, ['#ffffff', '#ffd23f', '#ff6f9c', '#b388ff', '#6ad5ff', '#ff8a3d']], ['leaflet', 0.15, ['#4f9d45', '#5aa83c']], ['pebble', 0.05, ['#a8a2b0']]]),
    8: T(0.75, [['tuft', 0.25, ['#3f8f4a', '#4f9a48']], ['leaflet', 0.3, ['#3f8f4a', '#2f7a3e', '#5aa83c']], ['disc', 0.25, ['#b8743a', '#d8a040', '#8a5a2a', '#c8603a']], ['floret', 0.08, ['#ffffff', '#7d8cff']], ['pebble', 0.12, ['#8a8299']]]),
    3: T(0.6, [['tuft', 0.3, ['#4f7a3e', '#5f8a4a']], ['disc', 0.35, ['#7a5a3a', '#8a6a40', '#9a7a50']], ['pebble', 0.15, ['#8a8299']], ['leaflet', 0.2, ['#3f6f45']]]),
    4: T(0.7, [['tuft', 0.6, ['#b9c34a', '#c8b04a', '#9cb84a']], ['floret', 0.12, ['#b388ff', '#ffd23f']], ['pebble', 0.28, ['#9a8a7a', '#b0a090']]]),
    5: T(0.8, [['tuft', 0.55, ['#5fbf7a', '#4fae6a']], ['floret', 0.2, ['#6ad5ff', '#ffffff', '#7dfff0']], ['leaflet', 0.2, ['#3f9a68']], ['pebble', 0.05, ['#a8a2b0']]]),
    6: T(0.75, [['tuft', 0.5, ['#79c48a', '#93d39c']], ['floret', 0.3, ['#ff6f9c', '#ffd1ec', '#ffffff']], ['pebble', 0.2, ['#fff4e0', '#e6d29c']]]),
    2: T(0.45, [['pebble', 0.5, ['#dfe8f2', '#cfe0ee']], ['tuft', 0.2, ['#9ab0a0']], ['disc', 0.3, ['#ffffff', '#eef6ff']]]),
    7: T(0.55, [['pebble', 0.6, ['#8a8299', '#7a7290', '#9a94a6']], ['tuft', 0.4, ['#a8a85a', '#9a9a50']]]),
    9: T(0.4, [['pebble', 0.5, ['#f4efe8', '#f3d3da']], ['disc', 0.5, ['#ffffff', '#f8e8ec']]]),
    beach: T(0.5, [['pebble', 0.5, ['#f4efe4', '#e8dcc8', '#ffd1dc']], ['disc', 0.3, ['#d8cfc0', '#efe6d6']], ['tuft', 0.2, ['#b8c46a']]]),
    path: T(0.15, [['pebble', 1, ['#b9a17e', '#a89070']]]),
  },
  fabric: {
    1: T(0.75, [['tuft', 0.45, ['#ff8fa0', '#ffffff', '#ffd1dc']], ['floret', 0.25, ['#f5c65a', '#4fc1b5', '#ffffff']], ['disc', 0.2, ['#f5c65a', '#ff5d8f', '#3a6fd8']], ['pebble', 0.1, ['#ffe1ec']]]),
    2: T(0.75, [['tuft', 0.45, ['#3fb8af', '#a8e6cf']], ['floret', 0.25, ['#ff8fa0', '#fffaf0']], ['disc', 0.2, ['#ffffff', '#f5c65a']], ['leaflet', 0.1, ['#a8e6cf']]]),
    3: T(0.75, [['tuft', 0.45, ['#f5c65a', '#ffe08a']], ['floret', 0.25, ['#c2a8f0', '#ff5d8f']], ['disc', 0.2, ['#4fc1b5', '#ffffff']], ['pebble', 0.1, ['#fff4d0']]]),
    4: T(0.75, [['tuft', 0.45, ['#b79ced', '#d8c8f8']], ['floret', 0.25, ['#a8e6cf', '#ffd23f']], ['disc', 0.2, ['#ff8fa0', '#ffffff']], ['leaflet', 0.1, ['#c2a8f0']]]),
    5: T(0.5, [['disc', 0.6, ['#ffffff', '#c2e8ff', '#ffd1ec']], ['tuft', 0.4, ['#a8d8f0']]]),
    6: T(0.5, [['tuft', 0.5, ['#e8e8f0', '#c0c0d0']], ['pebble', 0.5, ['#ff5d8f', '#f5c65a']]]),
    beach: T(0.4, [['disc', 0.6, ['#ffffff', '#fff4d0']], ['pebble', 0.4, ['#f5c65a', '#ff8fa0']]]),
  },
  clay: {
    1: T(0.7, [['pebble', 0.4, ['#c86440', '#e08a5a', '#b55a35']], ['disc', 0.3, ['#26c2b0', '#e0a458', '#f2ece4']], ['tuft', 0.3, ['#d9734e', '#c86440']]]),
    2: T(0.6, [['pebble', 0.6, ['#c86440', '#a0522d', '#d9734e']], ['disc', 0.25, ['#e0a458', '#b55a35']], ['tuft', 0.15, ['#d9734e']]]),
    3: T(0.5, [['pebble', 0.7, ['#f2ece4', '#e8dcc8']], ['disc', 0.3, ['#ffffff', '#f2ece4']]]),
    4: T(0.6, [['disc', 0.5, ['#26c2b0', '#8ff2e0', '#3fa6d8']], ['pebble', 0.3, ['#e8f4ff', '#c86440']], ['tuft', 0.2, ['#7bd3b9']]]),
    beach: T(0.4, [['pebble', 0.6, ['#e0a458', '#f2ece4']], ['disc', 0.4, ['#26c2b0']]]),
  },
  artists: {
    1: T(0.7, [['disc', 0.45, ['#fbfaf5', '#f2e8d0', '#e8dcc0']], ['tuft', 0.25, ['#e8c79a', '#d8b888']], ['floret', 0.15, ['#1d1636', '#ff3d7f', '#00c2a8']], ['pebble', 0.15, ['#ff9fb2', '#fbfaf5']]]),
    2: T(0.75, [['disc', 0.5, ['#ff3d7f', '#00c2a8', '#ffd23f', '#7b5cff', '#ff8a3d']], ['floret', 0.3, ['#ffd23f', '#ff3d7f', '#ffffff']], ['tuft', 0.2, ['#7bd389', '#00c2a8']]]),
    3: T(0.55, [['disc', 0.6, ['#fbfaf5', '#f2e8d0']], ['pebble', 0.4, ['#7a1f2b', '#1f3a7a', '#c8a24a']]]),
    4: T(0.6, [['disc', 0.5, ['#2a2350', '#3a3168']], ['pebble', 0.3, ['#1d1636', '#4a3f80']], ['floret', 0.2, ['#7b5cff', '#ffffff']]]),
    beach: T(0.4, [['disc', 0.6, ['#2a2350', '#fbfaf5']], ['pebble', 0.4, ['#1d1636']]]),
  },
};
const hash = (x, z, k) => { const h = Math.sin(x * 127.1 + z * 311.7 + k * 74.7) * 43758.5453; return h - Math.floor(h); };
const C = new THREE.Color();
export function makeCover(scene, world) {
  const pal = PAL[world], cap = 1700, st = { pal, world, meshes: {}, last: [1e9, 1e9], R: 30, step: 1.3 };
  for (const m of MODELS) {
    const mesh = new THREE.InstancedMesh(COVER_GEO[m](), m === 'pebble' || m === 'disc' ? MAT.vegRigid : MAT.veg, cap);
    mesh.count = 0; mesh.frustumCulled = false; mesh.setColorAt(0, C.set('#ffffff')); scene.add(mesh); st.meshes[m] = mesh;
  }
  return st;
}
const dm = new THREE.Object3D();
export function updateCover(st, P, ctx) {
  const R = ctx.low ? 20 : 27, step = st.step;
  if (Math.hypot(P.x - st.last[0], P.z - st.last[1]) < 2.6 && st.R === R && !ctx.force) return;
  st.last = [P.x, P.z]; st.R = R;
  const n = {}; for (const m of MODELS) n[m] = 0;
  const x0 = Math.floor((P.x - R) / step), x1 = Math.ceil((P.x + R) / step), z0 = Math.floor((P.z - R) / step), z1 = Math.ceil((P.z + R) / step);
  for (let iz = z0; iz <= z1; iz++) for (let ix = x0; ix <= x1; ix++) {
    const x = (ix + hash(ix, iz, 1)) * step, z = (iz + hash(ix, iz, 2)) * step, d = Math.hypot(x - P.x, z - P.z);
    if (d > R) continue;
    const h = heightAt(x, z); if (h < 0.12) continue;
    if (ctx.cut && cutAt(x, z)) continue;
    if (ctx.blk && ctx.blk(x, z)) continue;
    let p = h < 0.9 && st.world !== 'artists' ? st.pal.beach : st.pal[zoneAt(x, z)];
    if (ctx.pd && ctx.pd(x, z) < 2.2) p = st.pal.path;
    if (!p || hash(ix, iz, 3) > p.density) continue;
    let w = hash(ix, iz, 4), pick = p.list[p.list.length - 1]; for (const e of p.list) { if (w < e[1]) { pick = e; break; } w -= e[1]; }
    const [model, , cols] = pick, mesh = st.meshes[model], i = n[model]; if (i >= mesh.instanceMatrix.count) continue;
    const fade = 1 - smooth(R * 0.72, R, d), s = (0.75 + hash(ix, iz, 5) * 0.6) * fade;
    dm.position.set(x, h - 0.02, z); dm.rotation.set(0, hash(ix, iz, 6) * 6.283, 0); dm.scale.setScalar(Math.max(0.001, s)); dm.updateMatrix();
    mesh.setMatrixAt(i, dm.matrix); C.set(cols[(hash(ix, iz, 7) * cols.length) | 0]); C.offsetHSL(0, 0, (hash(ix, iz, 8) - 0.5) * 0.08); mesh.setColorAt(i, C); n[model] = i + 1;
  }
  for (const m of MODELS) { const mesh = st.meshes[m]; mesh.count = n[m]; mesh.instanceMatrix.needsUpdate = true; if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true; }
}
export function setCoverVisible(st, v) { for (const m of MODELS) st.meshes[m].visible = v; }

// ---------- things drifting through the air ----------
const DRIFT = {
  region: { 8: ['fall', ['#c87a3a', '#d8a040', '#8a5a2a', '#5aa83c', '#e0b050']], 3: ['fall', ['#8a6a40', '#7a5a3a', '#a08050']], 10: ['petal', ['#ffd1ec', '#ffffff', '#ffb3cf', '#fff4d0']], 6: ['petal', ['#ffd1ec', '#ff9ad5', '#ffffff']], 5: ['rise', ['#bfffe9', '#e8fff8', '#c8f0ff']], 4: ['petal', ['#f4f0d8', '#e8e0b8']] },
  fabric: { all: ['petal', ['#ff8fa0', '#f5c65a', '#4fc1b5', '#c2a8f0', '#a8e6cf', '#ffffff']] },
  clay: { all: ['rise', ['#8a8a8a', '#b0b0b0', '#ff8a3d', '#d9734e']] },
  artists: { all: ['fall', ['#fbfaf5', '#f2e8d0', '#e8dcc0', '#ffffff']] },
};
export function makeDrifters(scene, world) {
  // a small leaf folded along its middle
  const geo = new THREE.BufferGeometry(), tail = [0, 0, -0.11], left = [-0.09, 0.025, 0], tip = [0, 0.045, 0.12], right = [0.09, 0.025, 0];
  geo.setAttribute('position', new THREE.Float32BufferAttribute([...tail, ...right, ...tip, ...tail, ...tip, ...left], 3)); geo.computeVertexNormals();
  const mat = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide }), N = 130, mesh = new THREE.InstancedMesh(geo, mat, N); mesh.frustumCulled = false; scene.add(mesh);
  const ps = []; for (let i = 0; i < N; i++) { ps.push({ x: 0, y: -999, z: 0, ph: Math.random() * 100, sp: 0.5 + Math.random() * 0.6, ax: Math.random() * 6, rs: 1 + Math.random() * 3 }); mesh.setColorAt(i, C.set('#ffffff')); }
  return { mesh, ps, world, mode: null };
}
export function updateDrifters(D, P, dt, t, ctx) {
  const tbl = DRIFT[D.world], z = zoneAt(P.x, P.z), cfg = tbl.all || tbl[z];
  const on = !!cfg && !ctx.dark && !ctx.low;
  D.mesh.visible = on; if (!on) return;
  const [mode, cols] = cfg, n = D.ps.length;
  D.ps.forEach((p, i) => {
    const gy = Math.max(heightAt(p.x, p.z), 0);
    const dx = p.x - P.x, dz = p.z - P.z, out = Math.abs(dx) > 20 || Math.abs(dz) > 20;
    if (p.y < -900 || out || (mode === 'rise' ? p.y > gy + 9 : p.y < gy)) {
      p.x = P.x + (Math.random() - 0.5) * 38; p.z = P.z + (Math.random() - 0.5) * 38;
      p.y = (mode === 'rise' ? Math.max(heightAt(p.x, p.z), 0) + Math.random() * 1.5 : Math.max(heightAt(p.x, p.z), 0) + 4 + Math.random() * 9);
      C.set(cols[(Math.random() * cols.length) | 0]); D.mesh.setColorAt(i, C); D.mesh.instanceColor.needsUpdate = true;
    }
    p.ph += dt;
    if (mode === 'rise') p.y += p.sp * 0.35 * dt; else p.y -= p.sp * (mode === 'petal' ? 0.45 : 0.75) * dt;
    p.x += (Math.sin(p.ph * 0.9 + i) * 0.5 + 0.35) * dt; p.z += Math.cos(p.ph * 0.7 + i * 0.3) * 0.4 * dt;
    dm.position.set(p.x, p.y, p.z); dm.rotation.set(p.ph * p.rs, p.ax + p.ph * 0.6, Math.sin(p.ph * 2) * 0.8); dm.scale.setScalar(mode === 'rise' ? 0.6 : 1.0); dm.updateMatrix(); D.mesh.setMatrixAt(i, dm.matrix);
  });
  D.mesh.instanceMatrix.needsUpdate = true;
}

// ---------- light through the trees ----------
export function makeShafts(scene) {
  // two crossed planes, bright at the top and fading to nothing at the ground and at the edges
  const pos = [], shade = [];
  for (const rot of [0, Math.PI / 2]) {
    const c = Math.cos(rot), s = Math.sin(rot), quad = [[-0.5, 0], [0.5, 0], [0.5, 1], [-0.5, 0], [0.5, 1], [-0.5, 1]], mid = [[0, 0], [0, 0], [0, 1], [0, 0], [0, 1], [0, 1]];
    for (const half of [-1, 1]) for (let k = 0; k < 6; k++) { const [u, y] = quad[k], uu = half < 0 ? Math.min(u, 0) : Math.max(u, 0); pos.push(uu * c, y, uu * s); shade.push(Math.abs(uu) < 0.01 ? y : 0); }
  }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('shade', new THREE.Float32BufferAttribute(shade, 1));
  const mat = new THREE.ShaderMaterial({
    uniforms: { uAmt: { value: 0 }, uCol: { value: new THREE.Color('#fff2c8') } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: 'attribute float shade; varying float vA; varying float vD; void main(){ vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0); vD = -mv.z; vA = shade; gl_Position = projectionMatrix * mv; }',
    fragmentShader: 'uniform float uAmt; uniform vec3 uCol; varying float vA; varying float vD; void main(){ float a = vA * uAmt * smoothstep(12.0, 26.0, vD) * (1.0 - smoothstep(60.0, 90.0, vD)); gl_FragColor = vec4(uCol * a, 1.0); }',
  });
  const N = 16, mesh = new THREE.InstancedMesh(geo, mat, N); mesh.frustumCulled = false; mesh.count = 0; scene.add(mesh);
  return { mesh, mat, last: [1e9, 1e9], N, n: 0, hour: -1 };
}
const UP = new THREE.Vector3(0, 1, 0), SUN = new THREE.Vector3(), Q = new THREE.Quaternion();
export function updateShafts(S, P, ctx) {
  const forest = ctx.zones || [8, 3, 5];
  if (Math.hypot(P.x - S.last[0], P.z - S.last[1]) > 7 || Math.abs(ctx.hour - S.hour) > 0.25) {
    S.last = [P.x, P.z]; S.hour = ctx.hour; let n = 0;
    const a = Math.max(0.25, Math.min(Math.PI - 0.25, (ctx.hour - 6) / 12 * Math.PI)); SUN.set(Math.cos(a) * 0.55, 1, 0.25).normalize(); Q.setFromUnitVectors(UP, SUN);
    for (let k = 0; k < 60 && n < S.N; k++) {
      const an = hash(k, Math.floor(P.x / 40), Math.floor(P.z / 40)) * 6.283, d = 16 + hash(k, 3, 9) * 34, x = P.x + Math.cos(an) * d, z = P.z + Math.sin(an) * d, h = heightAt(x, z);
      if (h < 0.5 || !forest.includes(zoneAt(x, z)) || cutAt(x, z)) continue;
      dm.position.set(x, h - 0.5, z); dm.quaternion.copy(Q); const sw = 2.5 + hash(k, 1, 1) * 2.5; dm.scale.set(sw, 16 + hash(k, 2, 2) * 8, sw); dm.updateMatrix(); S.mesh.setMatrixAt(n++, dm.matrix);
    }
    dm.quaternion.identity(); S.n = n; S.mesh.count = n; S.mesh.instanceMatrix.needsUpdate = true;
  }
  S.mat.uniforms.uAmt.value = ctx.amt * 0.17;
  S.mesh.visible = S.n > 0 && ctx.amt > 0.02;
}
