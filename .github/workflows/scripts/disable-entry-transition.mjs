import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('frontend-dist');
const htmlPath = path.join(root, 'index.html');
let html = fs.readFileSync(htmlPath, 'utf8');
const jsName = 'entry-loader.no-motion.js';
const cssName = 'entry-loader.no-motion.css';

html = html.replace(/\/entry\/entry-loader\.[a-f0-9]+\.js/g, `/entry/${jsName}`);
html = html.replace(/\/entry\/entry-loader\.[a-f0-9]+\.css/g, `/entry/${cssName}`);
fs.writeFileSync(htmlPath, html);

const entryDir = path.join(root, 'entry');
fs.mkdirSync(entryDir, { recursive: true });
fs.writeFileSync(path.join(entryDir, jsName), `(() => {
  const root = document.documentElement;
  const app = document.getElementById('app');
  window.__siteEntry = {
    updateConfig() {},
    preserveAnimations(callback) { return callback(); },
    finish() {
      root.classList.remove('entry-loading');
      app?.removeAttribute('inert');
      document.getElementById('entry-loader')?.remove();
      return Promise.resolve();
    }
  };
})();\n`);
fs.writeFileSync(path.join(entryDir, cssName), `html.entry-loading, html.entry-loading body { overflow: auto !important; }
html.entry-loading #app { visibility: visible !important; }
#entry-loader { display: none !important; }
`);
console.log(`Disabled startup splash and entry animations: ${jsName}, ${cssName}`);
