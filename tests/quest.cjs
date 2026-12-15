const assert=require('node:assert/strict');
const {spawnSync}=require('node:child_process');
const w=require('../dist/world.js');
const s=w.fresh();
assert.equal(w.zones.length,70);
assert.equal(w.zones[0].name,"기초 문법 마을");
assert.deepEqual(w.bossZones,[5,11,17,23,29,35,41,47,53,59]);
assert.equal(new Set(w.zones.slice(0,60).map(z=>z.title)).size,60,'every map has a distinct coding objective');
assert.equal(w.canTravel(s,1),true,'free travel');
for(let i=0;i<60;i++){
 const z=w.zones[i];assert.equal(z.chapter,Math.floor(i/6));
 assert.ok(z.setup&&z.story&&z.solution&&z.hints.length===2);
 assert.equal(w.canTravel(s,i),true,'path unlocks in order: '+i);
 assert.equal(w.accept(s,i),true);
 for(let j=0;j<(z.questType==='climb'?1:3);j++)assert.equal(w.pick(s,i,j),true);
 assert.equal(w.count(s,i),3);
 const run=spawnSync('python',['-c','import os\nos.environ["MPLBACKEND"]="Agg"\n'+z.setup+'\n'+z.solution],{encoding:'utf8',timeout:18000});
 assert.equal(run.status,0,`${z.name}: ${run.stderr}`);
 assert.equal(w.checkQuest(s,i,run.stdout),true,`${z.name}: ${run.stdout} expected ${z.answer}`);
 assert.equal(w.claim(s,i),true);assert.equal(w.claim(s,i),false);
 if(w.bossZones.includes(i)){
  if(i+1<60)assert.equal(w.canTravel(s,i+1),true,'next village is always accessible');
  s.bossWins.push(i);
 }
 if(i+1<60)assert.equal(w.canTravel(s,i+1),true);
}
assert.equal(s.coins,60*20);assert.equal(w.experience(s),60*90);
const alternate=w.fresh();w.accept(alternate,0);for(let n=0;n<3;n++)w.pick(alternate,0,n);
assert.equal(w.checkQuest(alternate,0,'12.0\n'),true,'equivalent numeric output is accepted');
const restored=w.restoreProgress(JSON.parse(JSON.stringify(s)));
assert.equal(w.claim(restored,47),false,'reward cannot be claimed twice after restoring');
const old=w.restoreProgress({zone:5,qs:[3,3,3,3,3,3],bags:[7,7,7,7,7,7],bossWins:[5],coins:123,animal:'tiger'});
assert.equal(old.coins,123);assert.equal(old.zone,5);assert.equal(w.canTravel(old,6),true);
const era=w.restoreProgress({qs:Array(56).fill(0),bags:Array(56).fill(0),zone:55,bossWins:[47],advancedClaims:['a7-0-0'],coins:135});
assert.equal(era.zone,67);assert.equal(era.coins,135);assert.deepEqual(era.advancedClaims,['a7-0-0']);
assert.equal(w.restoreProgress(era).zone,67);
const wardrobe=w.fresh();wardrobe.coins=50;assert.equal(w.buy(wardrobe,'blue-coat'),true);assert.equal(wardrobe.equipped.outfit,'blue-coat');assert.equal(w.equip(wardrobe,'blue-coat'),true);
console.log('Sixty distinct Python solutions, staged bosses, migrated progress and one-time rewards verified.');

const unionQuest=w.zones.find(z=>z.title.includes('집합')&&z.hints[0].includes('|'));
assert.ok(unionQuest&&!unionQuest.hints[0].startsWith('|'));
const gameSource=require('node:fs').readFileSync('dist/game.js','utf8');
const fallback=gameSource.slice(gameSource.indexOf("if(!window.CSS?.supports('field-sizing'"),gameSource.indexOf("\n}",gameSource.indexOf("if(!window.CSS?.supports('field-sizing'")));
const field={style:{},clientWidth:330,clientHeight:113,offsetHeight:115,scrollHeight:460,addEventListener(k,f){this[k]=f},isConnected:true};
const modalFixture={scrollTop:55,addEventListener(){}};
let resizeEditor;
require('node:vm').runInNewContext(fallback,{window:{},editor:field,ui:{modal:modalFixture},ResizeObserver:class{constructor(f){resizeEditor=f}observe(){}}});
assert.equal(field.style.height,'463px');
field.scrollHeight=710;field.input();assert.equal(field.style.height,'713px');
field.clientWidth=570;field.scrollHeight=290;resizeEditor();assert.equal(field.style.height,'293px');
assert.equal(modalFixture.scrollTop,55);
