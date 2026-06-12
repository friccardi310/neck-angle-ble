/**
 * copy-plugins.js
 * Copies pre-built Capacitor plugin UMD bundles from node_modules → www/js/
 * so the single-file index.html can load them with plain <script> tags.
 * Run: node scripts/copy-plugins.js  (or via: npm run build)
 */

const fs   = require('fs');
const path = require('path');

const ROOT   = path.join(__dirname, '..');
const DEST   = path.join(ROOT, 'www', 'js');

const PLUGINS = [
  {
    name: 'bluetooth-le',
    src:  'node_modules/@capacitor-community/bluetooth-le/dist/plugin.js',
    dest: 'bluetooth-le.js',
  },
  {
    name: 'admob',
    src:  'node_modules/@capacitor-community/admob/dist/plugin.js',
    dest: 'admob.js',
  },
  {
    name: 'haptics',
    src:  'node_modules/@capacitor/haptics/dist/plugin.js',
    dest: 'haptics.js',
  },
  {
    name: 'local-notifications',
    src:  'node_modules/@capacitor/local-notifications/dist/plugin.js',
    dest: 'local-notifications.js',
  },
  {
    name: 'status-bar',
    src:  'node_modules/@capacitor/status-bar/dist/plugin.js',
    dest: 'status-bar.js',
  },
  {
    name: 'app',
    src:  'node_modules/@capacitor/app/dist/plugin.js',
    dest: 'app.js',
  },
];

fs.mkdirSync(DEST, { recursive: true });

let ok = 0;
let warn = 0;

for (const plugin of PLUGINS) {
  const srcPath  = path.join(ROOT, plugin.src);
  const destPath = path.join(DEST, plugin.dest);

  if (fs.existsSync(srcPath)) {
    fs.copyFileSync(srcPath, destPath);
    console.log(`  ✓  ${plugin.name} → www/js/${plugin.dest}`);
    ok++;
  } else {
    console.warn(`  ⚠  ${plugin.name}: not found at ${plugin.src} (run npm install first)`);
    warn++;
  }
}

console.log(`\nDone: ${ok} copied, ${warn} skipped.`);
if (warn > 0) {
  console.log('Run `npm install` then retry `npm run build`.');
}
