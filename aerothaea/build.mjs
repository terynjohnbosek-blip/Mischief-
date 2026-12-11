import * as esbuild from 'esbuild';
import fs from 'fs';
const r = await esbuild.build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'iife', target: ['es2020', 'safari15'], write: false, loader: { '.json': 'json' }, legalComments: 'none', banner: { js: '/* Includes three.js r160, MIT License, Copyright 2010-2023 three.js authors. */' } });
const js = r.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
const map = 'data:image/jpeg;base64,' + fs.readFileSync('map.jpg').toString('base64');
let html = fs.readFileSync('index.template.html', 'utf8');
html = html.replace('<!--DATA-->', `<script>window.__MAP=${JSON.stringify(map)};document.getElementById('mapImg').src=window.__MAP;</script>`)
  .replace('<!--APP-->', () => `<script>${js}</script>`)
  // add-ons from the Field Expedition: styles and three small scripts in the head (they must run before the game builds
  // its terrain), the colour map and the add-on scripts after the game
  .replace('<!--ADDON_HEAD-->', () => `<style>\n${fs.readFileSync('addons/addons.css', 'utf8')}\n</style>\n` + ['head-0-restore', 'head-1-knobs', 'head-2-grow'].map((n) => `<script>${fs.readFileSync(`addons/${n}.js`, 'utf8')}</script>`).join('\n'))
  .replace('<!--ADDON_TAIL-->', () => fs.readdirSync('addons').filter((n) => n.startsWith('tail-')).sort().map((n) => `<script>${fs.readFileSync(`addons/${n}`, 'utf8').replace(/<\/script/gi, '<\\/script')}</script>`).join('\n'));
fs.mkdirSync('dist', { recursive: true });
fs.writeFileSync('dist/index.html', html);
console.log('dist/index.html', (html.length / 1024).toFixed(0) + ' KB', 'js', (js.length / 1024).toFixed(0) + ' KB');
