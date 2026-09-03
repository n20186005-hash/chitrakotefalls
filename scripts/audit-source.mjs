import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(scriptDir, '..');
const forbidden = ['example.com','localhost','chrome-extension://'];
const exts = new Set(['.astro','.ts','.js','.mjs','.css','.json','.jsonc','.md','.txt','.svg']);
let bad = [];
function walk(dir){for(const e of fs.readdirSync(dir,{withFileTypes:true})){if(['node_modules','dist','.astro','scripts'].includes(e.name))continue;const p=path.join(dir,e.name);if(e.isDirectory())walk(p);else if(exts.has(path.extname(e.name))){const t=fs.readFileSync(p,'utf8');for(const f of forbidden)if(t.includes(f))bad.push(`${path.relative(root,p)}: ${f}`);}}}
walk(root);
if(bad.length){console.error(bad.join('\n'));process.exit(1)}
console.log('source audit: PASS');
