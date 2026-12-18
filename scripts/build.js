const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
fs.mkdirSync('www', { recursive: true });
for (const file of ['index.html', 'manifest.json', 'sw.js']) fs.copyFileSync(file, path.join('www', file));
fs.copyFileSync(require.resolve('xlsx/dist/xlsx.full.min.js'), path.join('www', 'xlsx.full.min.js'));
execFileSync('npx', ['esbuild', 'scanner.js', '--bundle', '--platform=browser', '--format=iife', '--outfile=www/scanner.js'], { stdio: 'inherit' });
execFileSync('npx', ['esbuild', 'export.js', '--bundle', '--platform=browser', '--format=iife', '--outfile=www/export.js'], { stdio: 'inherit' });
