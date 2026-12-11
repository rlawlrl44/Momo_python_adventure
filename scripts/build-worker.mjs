import {readdirSync,readFileSync,mkdirSync,writeFileSync} from 'node:fs';
import {join,extname} from 'node:path';
const root=new URL('../',import.meta.url);
const publicDir=new URL('../dist/',import.meta.url);
const assets={};
for(const filename of readdirSync(publicDir)){
 if(!['.html','.js','.css','.svg','.png'].includes(extname(filename)))continue;
 assets[filename]=readFileSync(join(publicDir.pathname,filename)).toString('base64');
}
if(!assets['index.html'])throw new Error('Game page is missing');
const source=readFileSync(new URL('../worker/index.js',import.meta.url),'utf8');
const built=source.replace('const ASSETS = __ASSETS__;',`const ASSETS = ${JSON.stringify(assets)};`);
const target=new URL('../dist/server/',import.meta.url);mkdirSync(target,{recursive:true});
writeFileSync(new URL('index.js',target),built);
writeFileSync(new URL('package.json',target),'{"type":"module"}\n');
console.log('Built Worker with',Object.keys(assets).length,'game assets.');
