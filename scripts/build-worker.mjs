import {readdirSync,readFileSync,mkdirSync,writeFileSync} from 'node:fs';
import {join,extname} from 'node:path';
import {createRequire} from 'node:module';
const root=new URL('../',import.meta.url);
const publicDir=new URL('../dist/',import.meta.url);
const assets={};
function collect(directory,prefix=''){
 for(const entry of readdirSync(directory,{withFileTypes:true})){
  if(entry.name==='server')continue;
  const filename=prefix+entry.name,path=join(directory,entry.name);
  if(entry.isDirectory()){collect(path,filename+'/');continue;}
  if(!['.html','.js','.css','.svg','.png','.webp','.txt','.otf'].includes(extname(entry.name)))continue;
  assets[filename]=readFileSync(path).toString('base64');
 }
}
collect(publicDir.pathname);
if(!assets['index.html'])throw new Error('Game page is missing');
const {zones,themeGear,pandaGear,shopItems,isSpecialItem}=createRequire(import.meta.url)('../dist/world.js');
const source=readFileSync(new URL('../worker/index.js',import.meta.url),'utf8');
const advanced=readFileSync(new URL('../dist/weld.js',import.meta.url),'utf8')+'\n'+readFileSync(new URL('../dist/advanced.js',import.meta.url),'utf8');
const town=readFileSync(new URL('../dist/plots.js',import.meta.url),'utf8')+'\n'+readFileSync(new URL('../worker/town.js',import.meta.url),'utf8').replace('__ANSWERS__',JSON.stringify(zones.slice(0,108).map(z=>z.answer)));
const restaurant=['dist/menu.js','worker/hotpot.js'].map(f=>readFileSync(new URL('../'+f,import.meta.url),'utf8')).join('\n');
const arcade=['dist/omok.js','dist/ring-rules.js','worker/arcade.js'].map(f=>readFileSync(new URL('../'+f,import.meta.url),'utf8')).join('\n');
const metrics=readFileSync(new URL('../worker/metrics.js',import.meta.url),'utf8').replace('__RELEASE__',JSON.stringify(createRequire(import.meta.url)('../package.json').version));
const built=metrics+'\n'+arcade+'\n'+restaurant+'\n'+town+'\n'+advanced+'\n'+source
 .replace('__NORMAL_IDS__',JSON.stringify(shopItems.filter(i=>!isSpecialItem(i)).map(i=>i.id)))
 .replace('__GEAR_V7__',JSON.stringify(Object.fromEntries(pandaGear.map(i=>[i.id,i.price]))))
 .replace('__GEAR_V6__',JSON.stringify(Object.fromEntries(themeGear.map(i=>[i.id,i.price]))))
 .replace('const ASSETS = __ASSETS__;',`const ASSETS = ${JSON.stringify(assets)};`).replace('__FOE_COUNTS__',JSON.stringify(zones.map(z=>z.foes.length)));
const target=new URL('../dist/server/',import.meta.url);mkdirSync(target,{recursive:true});
writeFileSync(new URL('index.js',target),built);
writeFileSync(new URL('package.json',target),'{"type":"module"}\n');
console.log('Built Worker with',Object.keys(assets).length,'game assets.');
