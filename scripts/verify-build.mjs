import fs from 'node:fs';import path from 'node:path';
const dist='dist';if(!fs.existsSync(dist)){console.error('dist missing');process.exit(1)}
const forbidden=['example.com','localhost','chrome-extension://','<lastmod>'];let bad=[];
function walk(d){for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name);if(e.isDirectory())walk(p);else{const b=fs.readFileSync(p);if(!b.includes(0)){const t=b.toString('utf8');for(const f of forbidden)if(t.includes(f))bad.push(`${p}: ${f}`)}}}}
walk(dist);if(bad.length){console.error(bad.join('\n'));process.exit(1)}
console.log('build audit: PASS');
