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
const answers=[15,550,25,3,1000,26,4,15,2,3,15,20,2,7,4,10,18,25];
const solve=[
 c=>c+'\nprint(sum(records)/len(records))',
 c=>c+'\nprint(max(prices)-min(prices))',
 c=>c+'\nprint(sorted(crystals)[2])',
 c=>c.replace('count += 0','count += 1'),
 c=>c+'\nprint(sum(picked)/len(picked))',
 c=>c.replace('    pass','    if score >= 15 and score % 2 == 0:\n        selected.append(score)')+'\nprint(sum(selected)/len(selected))',
 c=>c+'\nprint(len(labels))',c=>c+'\nprint(rows[1][1])',c=>c+'\nprint(values.count(None))',c=>c+'\nprint(sorted(scores)[0])',c=>c+'\nprint(sum(values)/len(values))',c=>c+'\nprint(sum(valid)/len(valid))',
 c=>c+'\nprint(values.count(None))',c=>c+'\nprint(sorted(numbers)[3])',c=>c+'\nprint(sum(group_a)/len(group_a)-sum(group_b)/len(group_b))',c=>c+'\nprint(rates[-1]-rates[0])',c=>c+'\nprint(sum(visitors[-3:])/3)',c=>c+'\nprint(visitors[-1]+visitors[-1]-visitors[-2])'
];
assert.equal(w.zones.length,answers.length);
for(let i=0;i<answers.length;i++){
 assert.equal(w.canTravel(s,i),true);
 if(i<answers.length-1)assert.equal(w.canTravel(s,i+1),false);
 assert.equal(w.accept(s,i),true);assert.equal(w.accept(s,i),false);
 assert.equal(w.checkQuest(s,i,String(answers[i])),false);
 for(let j=0;j<(w.zones[i].questType==='climb'?1:3);j++){assert.equal(w.pick(s,i,j),true);assert.equal(w.pick(s,i,j),false);}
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
 if(w.bossZones.includes(i)){assert.equal(w.canTravel(s,i+1),false);s.bossWins.push(i);}
 assert.equal(w.experience(s),(i+1)*90);
 let y=389,v=-13.6,highest=y;
 for(let n=0;n<40;n++){v+=.67;y+=v;highest=Math.min(highest,y);}
 if(z.questType!=='climb')for(const [_x,h,_width] of z.platforms)assert.ok(highest<h);
 else for(let j=1;j<z.platforms.length;j++)assert.ok(z.platforms[j-1][1]-z.platforms[j][1]<100,'climb step reachable from previous platform');
}
const midway=w.restoreProgress({zone:1,qs:[3,1,0],bags:[7,3,0],crown:false});
assert.deepEqual(midway.qs.slice(0,6),[3,1,0,0,0,0]);assert.deepEqual(midway.bags.slice(0,6),[7,3,0,0,0,0]);assert.equal(midway.zone,1);
assert.equal(w.experience(midway),90);assert.equal(w.canTravel(midway,3),false);
assert.equal(midway.coins,20,'old saves receive coins for claimed quests');
assert.deepEqual(midway.rewardClaims,[0],'old completed quests migrate to claimed rewards');
const prior=w.restoreProgress({zone:2,qs:[3,3,3],bags:[7,7,7],crown:true});
assert.equal(w.experience(prior),270);assert.equal(w.canTravel(prior,3),true);assert.equal(w.canTravel(prior,4),false);
assert.equal(w.restoreProgress({...s,zone:4}).zone,4);
const special=w.fresh();special.coins=100;
assert.equal(w.shopItems.filter(item=>item.slot==='charm').length,7);
assert.equal(w.buy(special,'dujjonku'),true);assert.equal(special.coins,75);
assert.equal(w.equip(special,'dujjonku'),true);assert.equal(special.equipped.charm,null);
assert.equal(w.equip(special,'dujjonku'),true);
assert.equal(w.buy(special,'wax-ball'),true);assert.equal(special.equipped.weapon,'wax-ball');
assert.equal(w.restoreProgress(special).equipped.charm,'dujjonku');
assert.deepEqual(w.bossZones,[5,11,17]);assert.equal(w.zones[9].questType,'climb');
console.log('Eighteen Python solutions, chapter bosses, climb quests, one-time rewards and old saves verified.');
