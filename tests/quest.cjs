const assert=require('node:assert/strict');
const {spawnSync}=require('node:child_process');
const w=require('../dist/world.js');
const s=w.fresh();
const portal=w.fresh();w.accept(portal,0);for(let n=0;n<3;n++)w.pick(portal,0,n);
assert.equal(w.canTravel(portal,1),true,'all three letters open the first portal');
assert.equal(w.canTravel(portal,2),false);
const wardrobe=w.fresh();assert.equal(w.chooseAnimal(wardrobe,'tiger'),true);
assert.equal(w.buy(wardrobe,'red-bow'),false);
wardrobe.coins=20;assert.equal(w.buy(wardrobe,'red-bow'),true);
assert.equal(wardrobe.coins,5);assert.equal(w.buy(wardrobe,'red-bow'),false);
assert.equal(w.equip(wardrobe,'red-bow'),true);assert.equal(wardrobe.equipped.head,null);
assert.equal(w.restoreProgress(JSON.parse(JSON.stringify(wardrobe))).animal,'tiger');
assert.equal(w.restoreProgress(JSON.parse(JSON.stringify(wardrobe))).coins,5);
assert.ok(w.shopItems.length>=12,'shop offers expanded item choices');
wardrobe.coins=100;
assert.equal(w.buy(wardrobe,'mint-coat'),true);
assert.equal(wardrobe.equipped.outfit,'mint-coat','buying equips immediately');
assert.equal(w.buy(wardrobe,'purple-cape'),true);
assert.equal(w.equip(wardrobe,'mint-coat'),true,'owned clothing can replace current outfit');
assert.equal(w.restoreProgress(JSON.parse(JSON.stringify(wardrobe))).equipped.outfit,'mint-coat');
const answers=[15,550,25,3,1000,26];
const solve=[
 c=>c+'\nprint(sum(records)/len(records))',
 c=>c+'\nprint(max(prices)-min(prices))',
 c=>c+'\nprint(sorted(crystals)[2])',
 c=>c.replace('count += 0','count += 1'),
 c=>c+'\nprint(sum(picked)/len(picked))',
 c=>c.replace('    pass','    if score >= 15 and score % 2 == 0:\n        selected.append(score)')+'\nprint(sum(selected)/len(selected))'
];
assert.equal(w.zones.length,answers.length);
for(let i=0;i<answers.length;i++){
 assert.equal(w.canTravel(s,i),true);
 if(i<answers.length-1)assert.equal(w.canTravel(s,i+1),false);
 assert.equal(w.accept(s,i),true);assert.equal(w.accept(s,i),false);
 assert.equal(w.checkQuest(s,i,String(answers[i])),false);
 for(let j=0;j<3;j++){assert.equal(w.pick(s,i,j),true);assert.equal(w.pick(s,i,j),false);}
 assert.equal(w.count(s,i),3);
 assert.equal(w.claim(s,i),false);assert.equal(w.checkQuest(s,i,'0'),false);
 const z=w.zones[i];
 assert.equal(z.hints.length,2);
 const p=spawnSync('python',['-c',solve[i](z.code)],{encoding:'utf8'});
 assert.equal(p.status,0,p.stderr);assert.equal(Number(p.stdout.trim()),answers[i]);
 assert.equal(w.checkQuest(s,i,p.stdout),true);
 assert.equal(w.claim(s,i),true);assert.equal(w.claim(s,i),false);
 assert.equal(s.coins,(i+1)*20,'each quest awards coins exactly once');
 const reloaded=w.restoreProgress(JSON.parse(JSON.stringify(s)));
 assert.equal(w.claim(reloaded,i),false,'reward remains claimed after reload');
 assert.equal(reloaded.coins,(i+1)*20);
 if(i===2){assert.equal(w.canTravel(s,3),false);s.crown=true;}
 assert.equal(w.experience(s),(i+1)*90);
 let y=389,v=-13.6,highest=y;
 for(let n=0;n<40;n++){v+=.67;y+=v;highest=Math.min(highest,y);}
 for(const [_x,h,_width] of z.platforms)assert.ok(highest<h);
}
const midway=w.restoreProgress({zone:1,qs:[3,1,0],bags:[7,3,0],crown:false});
assert.deepEqual(midway.qs,[3,1,0,0,0,0]);assert.deepEqual(midway.bags,[7,3,0,0,0,0]);assert.equal(midway.zone,1);
assert.equal(w.experience(midway),90);assert.equal(w.canTravel(midway,3),false);
assert.equal(midway.coins,20,'old saves receive coins for claimed quests');
assert.deepEqual(midway.rewardClaims,[0],'old completed quests migrate to claimed rewards');
const prior=w.restoreProgress({zone:2,qs:[3,3,3],bags:[7,7,7],crown:true});
assert.equal(w.experience(prior),270);assert.equal(w.canTravel(prior,3),true);assert.equal(w.canTravel(prior,4),false);
assert.equal(w.restoreProgress({...s,zone:4}).zone,4);
const special=w.fresh();special.coins=100;
assert.equal(w.shopItems.filter(item=>item.slot==='charm').length,6);
assert.equal(w.buy(special,'dujjonku'),true);assert.equal(special.coins,75);
assert.equal(w.equip(special,'dujjonku'),true);assert.equal(special.equipped.charm,null);
assert.equal(w.equip(special,'dujjonku'),true);
assert.equal(w.buy(special,'wax-ball'),true);assert.equal(special.equipped.weapon,'wax-ball');
assert.equal(w.restoreProgress(special).equipped.charm,'dujjonku');
console.log('Five Python solutions, progressive gates, pickups, one-time rewards, platforms and old saves verified.');
