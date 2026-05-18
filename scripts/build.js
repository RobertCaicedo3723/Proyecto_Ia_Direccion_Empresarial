const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const dist = path.join(root, 'dist');
const source = path.join(root, 'equilibra.html');

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });

const html = fs.readFileSync(source, 'utf8');
fs.writeFileSync(path.join(dist, 'equilibra.html'), html);
fs.writeFileSync(path.join(dist, 'index.html'), html);

console.log('Built static site into dist/');
