import * as esbuild from 'esbuild';
import fs from 'fs';
const r = await esbuild.build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'iife', target: ['es2020', 'safari15'], write: false, loader: { '.json': 'json' }, legalComments: 'none', banner: { js: '/* Includes three.js r160, MIT License, Copyright 2010-2023 three.js authors. */' } });
const js = r.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
const map = 'data:image/jpeg;base64,' + fs.readFileSync('map.jpg').toString('base64');
let html = fs.readFileSync('index.template.html', 'utf8');
html = html.replace('<!--DATA-->', `<script>window.__MAP=${JSON.stringify(map)};document.getElementById('mapImg').src=window.__MAP;</script>`)
  .replace('<!--APP-->', () => `<script>${js}</script>`);
fs.mkdirSync('dist', { recursive: true });
fs.writeFileSync('dist/index.html', html);
console.log('dist/index.html', (html.length / 1024).toFixed(0) + ' KB', 'js', (js.length / 1024).toFixed(0) + ' KB');
