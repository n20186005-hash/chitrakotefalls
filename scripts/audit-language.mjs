import fs from 'node:fs';
const files=['src/pages/index.astro','src/pages/privacy-policy.astro','src/pages/terms.astro','src/pages/cookie-settings.astro','src/components/Footer.astro','src/components/Header.astro'];
const forbidden=['Baguio','zh-CN','zh-TW','ja-JP','Rawalpindi'];
let bad=[];for(const f of files){const t=fs.readFileSync(f,'utf8');for(const x of forbidden)if(t.includes(x))bad.push(`${f}: ${x}`)}
if(bad.length){console.error(bad.join('\n'));process.exit(1)}
console.log('language audit: PASS');
