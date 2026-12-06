import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { rng, heightAt, zoneAt } from './engine.js';

// ---------- sky: gradient dome, stars, sun, moon, drifting low-poly clouds ----------
export function buildSky(scene, g) {
  const uni = { top: { value: new THREE.Color() }, bot: { value: new THREE.Color() } };
  const dome = new THREE.Mesh(new THREE.SphereGeometry(420, 24, 12), new THREE.ShaderMaterial({ uniforms: uni, side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying float vY; void main(){ vY = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'uniform vec3 top; uniform vec3 bot; varying float vY; void main(){ gl_FragColor = vec4(mix(bot, top, smoothstep(-0.05, 0.55, vY)), 1.0); }' }));
  dome.renderOrder = -10; scene.add(dome);
  const r = rng(5), n = 900, p = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { const a = r() * 6.283, y = 0.05 + r() * 0.95, s = Math.sqrt(1 - y * y); p[i * 3] = Math.cos(a) * s * 400; p[i * 3 + 1] = y * 400; p[i * 3 + 2] = Math.sin(a) * s * 400; }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(p, 3));
  const stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: '#ffffff', size: 1.7, sizeAttenuation: false, transparent: true, opacity: 0, fog: false, depthWrite: false }));
  scene.add(stars);
  const disc = (c, s) => { const m = new THREE.Mesh(new THREE.CircleGeometry(s, 16), new THREE.MeshBasicMaterial({ color: c, fog: false, toneMapped: false, transparent: true })); m.renderOrder = -9; scene.add(m); return m; };
  const sun = disc('#fff2c4', 14), moon = disc('#e8ecff', 9);
  const parts = []; for (let i = 0; i < 5; i++) { const q = new THREE.IcosahedronGeometry(6 + (i % 3) * 2, 0); q.scale(1.3, 0.55, 1); q.translate((i - 2) * 6, (i % 2) * 1.5, (i % 3) * 3 - 3); parts.push(q); }
  const cg = mergeGeometries(parts); cg.computeVertexNormals();
  const cn = 34, clouds = new THREE.InstancedMesh(cg, new THREE.MeshLambertMaterial({ color: '#ffffff', fog: false, transparent: true, opacity: 0.95, flatShading: true }), cn);
  const cl = []; for (let i = 0; i < cn; i++) cl.push([(r() - 0.5) * (g.WW + 400), 70 + r() * 30, (r() - 0.5) * (g.WH + 400), 0.6 + r() * 1.2, r() * 6]);
  scene.add(clouds);
  return { dome, uni, stars, sun, moon, clouds, cl, g, d: new THREE.Object3D() };
}
const tc = new THREE.Color();
export function updateSky(S, cam, t, a, elev, dayF, duskF, top, hor) {
  S.uni.top.value.copy(top); S.uni.bot.value.copy(hor);
  S.dome.position.copy(cam.position); S.stars.position.copy(cam.position);
  S.stars.material.opacity = 1 - THREE.MathUtils.smoothstep(elev, -0.15, 0.1);
  const dir = new THREE.Vector3(Math.cos(a), Math.sin(a), 0.35).normalize();
  S.sun.position.copy(cam.position).addScaledVector(dir, 380); S.sun.lookAt(cam.position); S.sun.material.opacity = THREE.MathUtils.smoothstep(elev, -0.1, 0.05);
  S.moon.position.copy(cam.position).addScaledVector(dir, -380); S.moon.lookAt(cam.position); S.moon.material.opacity = 1 - THREE.MathUtils.smoothstep(elev, -0.15, 0.1);
  S.sun.material.color.set('#fff2c4').lerp(tc.set('#ff9a5a'), duskF);
  S.clouds.material.color.set('#ffffff').lerp(tc.set('#ffb3c2'), duskF * 0.8).lerp(tc.set('#3b4370'), 1 - dayF);
  const W = S.g.WW + 400, H = S.g.WH + 400;
  S.cl.forEach((c, i) => { c[0] += 0.02 * c[3]; if (c[0] > W / 2) c[0] -= W; S.d.position.set(c[0], c[1], c[2]); S.d.rotation.set(0, c[4], 0); S.d.scale.setScalar(c[3]); S.d.updateMatrix(); S.clouds.setMatrixAt(i, S.d.matrix); });
  S.clouds.instanceMatrix.needsUpdate = true;
}

// ---------- particles that follow the wanderer ----------
function dotTexture() { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), gr = x.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,0.8)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); }
let DOT = null;
const KIND = { region: { col: '#d8ff7a', size: 0.5, night: true, fall: 0 }, fabric: { col: '#ffd1ec', size: 0.45, night: false, fall: -0.15 }, clay: { col: '#ffae5a', size: 0.4, night: false, fall: -0.5 }, artists: { col: '#ffffff', size: 0.5, night: false, fall: 0.25 } };
export function makeParticles(scene, w) {
  DOT ||= dotTexture();
  const n = 260, p = new Float32Array(n * 3), seed = [], r = rng(9);
  for (let i = 0; i < n; i++) { p[i * 3] = (r() - 0.5) * 70; p[i * 3 + 1] = r() * 14; p[i * 3 + 2] = (r() - 0.5) * 70; seed.push(r() * 100); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(p, 3));
  const k = KIND[w], mat = new THREE.PointsMaterial({ color: k.col, size: k.size, map: DOT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
  const pts = new THREE.Points(geo, mat); pts.frustumCulled = false; scene.add(pts);
  return { pts, p, seed, k, w, n };
}
export function updateParticles(PT, P, dt, t, dayF) {
  const { p, seed, k, n } = PT, crest = PT.w === 'region' && zoneAt(P.x, P.z) === 2;
  const night = 1 - dayF, on = crest ? 1 : k.night ? night : 0.8;
  PT.pts.material.opacity = on; PT.pts.visible = on > 0.02;
  PT.pts.material.color.set(crest ? '#ffffff' : k.col); PT.pts.material.size = crest ? 0.35 : k.size;
  const fall = crest ? -2.2 : k.fall;
  for (let i = 0; i < n; i++) {
    let x = p[i * 3], y = p[i * 3 + 1], z = p[i * 3 + 2]; const s = seed[i];
    x += Math.sin(t * 0.7 + s) * dt * 0.8; z += Math.cos(t * 0.6 + s * 1.3) * dt * 0.8; y += (fall + Math.sin(t * 1.3 + s) * 0.3) * dt;
    const wx = P.x + x, wz = P.z + z, gy = Math.max(heightAt(wx, wz), 0);
    if (x > 35) x -= 70; if (x < -35) x += 70; if (z > 35) z -= 70; if (z < -35) z += 70;
    if (y < gy - P.y + 0.2 || y > 16) y = fall < 0 ? 14 : gy - P.y + 0.5 + (s % 1) * 2;
    p[i * 3] = x; p[i * 3 + 1] = y; p[i * 3 + 2] = z;
  }
  PT.pts.position.set(P.x, P.y, P.z); PT.pts.geometry.attributes.position.needsUpdate = true;
}

// ---------- a few bird flocks over the region ----------
export function makeBirds(scene, centers) {
  const v = new THREE.BufferGeometry(); v.setAttribute('position', new THREE.BufferAttribute(new Float32Array([0, 0, 0.4, -0.9, 0.15, -0.2, 0, 0.05, -0.1, 0, 0, 0.4, 0, 0.05, -0.1, 0.9, 0.15, -0.2]), 3)); v.computeVertexNormals();
  const n = centers.length * 9, m = new THREE.InstancedMesh(v, new THREE.MeshBasicMaterial({ color: '#2a2433', side: THREE.DoubleSide }), n); m.frustumCulled = false; scene.add(m);
  return { m, centers, d: new THREE.Object3D() };
}
export function updateBirds(B, t) {
  let i = 0;
  for (const [cx, cz, h] of B.centers) for (let j = 0; j < 9; j++, i++) {
    const a = t * 0.18 + j * 0.13 + cx, rad = 22 + (j % 3) * 2.5;
    B.d.position.set(cx + Math.cos(a) * rad, h + Math.sin(t * 0.7 + j) * 1.5 + (j % 3), cz + Math.sin(a) * rad);
    B.d.rotation.set(0, -a, Math.sin(t * 9 + j) * 0.35); B.d.scale.set(1.2, 1 + Math.sin(t * 9 + j) * 0.6, 1.2); B.d.updateMatrix(); B.m.setMatrixAt(i, B.d.matrix);
  }
  B.m.instanceMatrix.needsUpdate = true;
}

// ---------- bloom (high graphics only) ----------
export function makeComposer(renderer, scene, camera) {
  const composer = new EffectComposer(renderer), rp = new RenderPass(scene, camera);
  const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.7, 0.55, 0.92);
  composer.addPass(rp); composer.addPass(bloom); composer.addPass(new OutputPass());
  return { composer, rp, bloom };
}
