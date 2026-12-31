const babel = require('@babel/core');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const presets = [['@babel/preset-react', { runtime: 'classic' }]];
const srcDir = path.join(__dirname, 'src');
// Shown in the footer as "Last updated · <Month YYYY>".
const buildDate = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

// 1. Compile src/*.jsx → root *.js
for (const file of fs.readdirSync(srcDir).filter(f => f.endsWith('.jsx'))) {
  const src = fs.readFileSync(path.join(srcDir, file), 'utf8');
  let { code } = babel.transformSync(src, { presets, filename: file });
  const out = file.replace('.jsx', '.js');
  if (file === 'data.jsx') code += `\nwindow.BUILD_DATE = ${JSON.stringify(buildDate)};\n`;
  fs.writeFileSync(path.join(__dirname, out), code);
  console.log(`src/${file} → ${out}`);
}

// 2. Pre-render the page into index.html so it has real content before (and without) JS.
//    The npm react/react-dom versions must match vendor/ (18.3.1) or hydration can break.
const React = require('react');
const { renderToString } = require('react-dom/server');
const vendorVersion = fs.readFileSync(path.join(__dirname, 'vendor/react.production.min.js'), 'utf8')
  .match(/18\.\d+\.\d+/)[0];
if (React.version !== vendorVersion) {
  throw new Error(`npm react ${React.version} != vendored ${vendorVersion}; align them first`);
}

const sandbox = { React, console };
sandbox.window = sandbox; // the browser scripts read and write globals via window.*
vm.createContext(sandbox);
for (const f of ['data.js', 'components.js', 'app.js']) {
  vm.runInContext(fs.readFileSync(path.join(__dirname, f), 'utf8'), sandbox, { filename: f });
}
const html = renderToString(React.createElement(sandbox.App));

const indexPath = path.join(__dirname, 'index.html');
const index = fs.readFileSync(indexPath, 'utf8');
const rootRe = /<div id="root">[\s\S]*?<\/div>(?=\n<\/div>\n\n<script)/;
if (!rootRe.test(index)) throw new Error('index.html: <div id="root">…</div> right before the .shell </div> not found');
// Add ?v=<content hash> to our CSS and JS so a deploy never pairs the new page with a cached old script.
const hash = (f) => crypto.createHash('sha256').update(fs.readFileSync(path.join(__dirname, f))).digest('hex').slice(0, 8);
const newIndex = index.replace(rootRe, () => `<div id="root">${html}</div>`)
  .replace(/(href|src)="(styles\.css|data\.js|components\.js|app\.js)(?:\?v=[0-9a-f]+)?"/g, (_, attr, f) => `${attr}="${f}?v=${hash(f)}"`);
fs.writeFileSync(indexPath, newIndex);
console.log(`pre-rendered App → index.html (${(html.length / 1024).toFixed(1)} KB)`);

// 3. Stamp sitemap <lastmod> with today's date, but only when the page content changed.
//    Ignore the footer's "Last updated · <Month YYYY>" so a new month alone doesn't count.
//    React puts a <!-- --> before the date, so match up to the closing </div>. The © year and ?v= hashes don't count either.
const content = (s) => s.replace(/Last updated · [\s\S]*?<\/div>/, '').replace(/© [\s\S]*?Michael/, '').replace(/\?v=[0-9a-f]+/g, '');
if (content(newIndex) !== content(index)) {
  const sitemapPath = path.join(__dirname, 'sitemap.xml');
  const today = new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD, local time
  const sitemap = fs.readFileSync(sitemapPath, 'utf8');
  fs.writeFileSync(sitemapPath, sitemap.replace(/<lastmod>[^<]*<\/lastmod>/, `<lastmod>${today}</lastmod>`));
  console.log(`page content changed → sitemap lastmod ${today}`);
}
