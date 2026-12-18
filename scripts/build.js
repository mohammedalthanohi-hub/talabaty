const fs = require('fs');
const path = require('path');
fs.mkdirSync('www', { recursive: true });
for (const file of ['index.html', 'manifest.json', 'sw.js']) fs.copyFileSync(file, path.join('www', file));
const xlsx = require.resolve('xlsx/dist/xlsx.full.min.js');
fs.copyFileSync(xlsx, path.join('www', 'xlsx.full.min.js'));
