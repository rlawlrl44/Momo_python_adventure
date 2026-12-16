const assert=require('node:assert/strict'),vm=require('node:vm'),{readFileSync}=require('node:fs');
const {zones,fresh,shopItems,bossZones,bossMax}=require('../dist/world.js');
const art=vm.runInNewContext(readFileSync(require.resolve('../dist/round-art.js'),'utf8')+';paintedWorld;',{bossZones,bossMax});
const paint=art.draw;
const captured=[];
const context={
 beginPath(){},ellipse(){},fill(){},stroke(){},roundRect(){},moveTo(){},lineTo(){},quadraticCurveTo(){},bezierCurveTo(){},closePath(){},clip(){},save(){},translate(){},scale(){},restore(){},rotate(){},fillRect(){},clearRect(){},arc(){},
 createLinearGradient(){return{addColorStop(){}}},measureText(s){return{width:s.length*8}},fillText(s){captured.push(s)}
};
for(const item of shopItems){
 const canvas={width:110,height:110,getContext:()=>context};
 assert.doesNotThrow(()=>art.itemIcon(canvas,item.id));
 assert.doesNotThrow(()=>art.previewAvatar(canvas,'tiger',{[item.slot]:item.id}));
}
for(const expression of ['smile','wink','surprise','grin','sleepy'])for(const pose of ['wave','blossom','jump','sit'])
 assert.doesNotThrow(()=>art.previewAvatar({width:130,height:145,getContext:()=>context},'rabbit',{outfit:'leopard-dress',head:'dino-hood'},{expression,pose}));
const completed=fresh();completed.qs[0]=3;completed.bags[0]=7;
const view={i:0,z:zones[0],s:completed,p:{x:200,y:389,face:1,vy:0,hurt:0,on:true},q:3,t:9e5,w:960,camera:0,npcX:195,gateX:zones[0].span-107,enemyX:e=>e[0],walk:false};
captured.length=0;paint(context,{...view,hideOpenPortalLabel:new Set([0])});assert.equal(captured.includes('열린 포털'),false);
captured.length=0;paint(context,{...view,hideOpenPortalLabel:new Set()});assert.equal(captured.includes('열린 포털'),false);
captured.length=0;
paint(context,{...view,nickname:'모모',bubbles:{모모:'같이 풀어보자!',루루:'안녕!'},peers:[{nickname:'루루',x:270,animal:'cat',equipped:{charm:'fruit-mochi'}}]});
assert.ok(captured.includes('모모')&&captured.includes('루루'));
assert.ok(captured.includes('같이 풀어보자!')&&captured.includes('안녕!'));
for(let i=0;i<zones.length;i++)for(const q of [0,1,2,3]){
 const z=zones[i],s=fresh(),p={x:240,y:389,face:-1,vy:-4,hurt:0,on:q%2===0};
 assert.doesNotThrow(()=>paint(context,{i,z,s,p,q,t:9e5,w:q%2?650:960,camera:125,npcX:195,gateX:z.span-107,enemyX:e=>e[0],walk:true}));
 p.attackUntil=9e5+200;p.face=1;s.animal='tiger';s.equipped.accessory='green-bag';
 assert.doesNotThrow(()=>paint(context,{i,z,s,p,q,t:9e5,w:960,camera:125,npcX:195,gateX:z.span-107,enemyX:e=>e[0],walk:false}));
}
console.log('Rounded renderer smoke-tested for all zones and quest states.');
const fullArt=vm.runInNewContext(['couture','round-art'].map(n=>readFileSync('dist/'+n+'.js','utf8')).join('\n')+';paintedWorld;', {bossZones,bossMax,zones,Path2D:class{ellipse(){}}});
for(const animal of require('../dist/world.js').animals)for(const item of shopItems){
 const pic={width:210,height:185,getContext:()=>context},eq={[item.slot]:item.id};
 fullArt.previewAvatar(pic,animal,eq,{time:245});
 fullArt.portrait(pic,animal,eq);
}
for(const i of bossZones){
 captured.length=0;
 fullArt.draw(context,{...view,s:{...completed,bossWins:[i],equipped:{charm:'enter-key'}},t:245});
 assert.ok(captured.includes(zones[i].honor));
}
console.log('All outfit previews, portraits and 17 title tiers passed.');
const poseAt=vm.runInNewContext(readFileSync('dist/hotpot.js','utf8')+';teaPose;');
for(let i=0;i<=240;i++){
 const pose=poseAt(i/240);
 assert.ok(pose.rim>=22&&pose.rim<=30);
 assert.ok(pose.tilt>=0&&pose.tilt<.1);
 assert.ok(pose.rim+16+1+11*Math.sin(pose.tilt)<48,'cup clears name plate');
 if(i>0)assert.ok(Math.abs(pose.rim-poseAt((i-1)/240).rim)<.35);
}
assert.equal(poseAt(.5).rim,22);
assert.equal(poseAt(0).alpha+poseAt(1).alpha,0);
const biteAt=vm.runInNewContext(readFileSync('dist/hotpot.js','utf8')+';bitePose;');
const phases=new Set();
for(let i=0;i<=240;i++){
 const {size,travel,expression}=biteAt(i/240);
 assert.ok(travel>=0&&travel<=1&&size>=0&&size<=1);
 if(i>=87)assert.equal(size,0);
 if(expression)phases.add(expression);
 fullArt.portrait({getContext:()=>context},'rabbit',{},expression);
}
assert.deepEqual([...phases],['taste','bite','puff','munch','yummy']);
assert.equal(biteAt(.34).expression,'bite');
assert.equal(biteAt(.34).travel,1);
assert.equal(biteAt(1).expression,undefined);
const cocoaColors=[];
const cocoaContext={...context,fill(){cocoaColors.push(this.fillStyle)}};
const cocoaCanvas={width:108,height:108,getContext:()=>cocoaContext};
fullArt.itemIcon(cocoaCanvas,'choco-baguette');
assert.equal(cocoaColors.filter(c=>c==='#ffce88').length,5);
for(const face of [-1,1]){
 for(const step of [30,265,520]){
  cocoaColors.length=0;
  fullArt.draw(cocoaContext,{...view,p:{...view.p,face,attackUntil:view.t+100},s:{...completed,equipped:{weapon:'choco-baguette'}},burst:{x:220,y:360,id:'normal',range:220,color:'#fff',started:view.t-step}});
  assert.ok(cocoaColors.includes('#743239'));
  assert.ok(cocoaColors.includes('#ffda70'));
 }
}
const towns=zones.filter(z=>z.village);
assert.deepEqual([...new Set(towns.map(z=>z.eventHost))],['모모 오락실']);
assert.deepEqual(towns.slice(0,10).map(z=>[z.eventKind,z.eventName]),[["sprout", "새싹 징검다리 점프"], ["pair", "쌍둥이 버섯의 그림 짝 맞추기"], ["timer", "7.00초를 맞춰라!"], ["note", "메아리 따라 연주하기"], ["math", "별책 암산 스프린트"], ["snow", "첫눈 반응 챌린지"], ["bake", "붕어빵 주문대로 굽기"], ["comet", "별똥별 피하기"],["math","데이터 분리 실험실"],["pair","KNN 이웃 실험실"]]);
assert.equal(new Set(towns.map(z=>JSON.stringify(z.stops))).size,18);
const rideArt=vm.runInNewContext(['animals','couture','round-art'].map(n=>readFileSync('dist/'+n+'.js','utf8')).join('\n')+';paintedWorld;', {bossZones,bossMax,zones,Path2D:class{ellipse(){}}});
for(const z of towns){
 captured.length=0;
 rideArt.draw(context,{...view,z,i:zones.indexOf(z)});
 assert.ok(captured.includes(z.eventHost));
}
for(const mount of ['horse','deer','fox','dragon'])for(const animal of require('../dist/world.js').animals){
 for(const head of shopItems.filter(it=>it.slot==='head')){
  for(const t of [103,311]){
   const feet=[];
   const ctx={...context,ellipse(x,y,a,b){if(a===8&&b===5)feet.push([x,y])}};
   rideArt.draw(ctx,{...view,t,walk:true,s:{...completed,animal,equipped:{mount,head:head.id}}});
   assert.ok(feet.some(([x,y])=>x===-1&&y===6));
  }
 }
}
// Weapon grip is on the trailing side for every mount and both facing directions.
for(const mount of [null,'horse','deer','fox','dragon'])for(const face of [-1,1]){
 let sign=1;const stack=[],grips=[];
 const ctx={...context,save(){stack.push(sign)},restore(){sign=stack.pop()},scale(x){sign*=Math.sign(x)},translate(x,y){if(x===23&&y===-17)grips.push(sign)}};
 rideArt.draw(ctx,{...view,p:{...view.p,face},s:{...completed,animal:'rabbit',equipped:{mount,weapon:'star-wand'}}});
 assert.equal(grips.at(-1),face*(mount?-1:1),[mount,face,grips].join('/'));
}
for(const item of shopItems.filter(v=>v.slot==='head')){
 let earCount=0;
 const ctx={...context,ellipse(x,y,a,b){if(a===7.3&&b===16)earCount++}};
 rideArt.previewAvatar({width:180,height:185,getContext:()=>ctx},'rabbit',{head:item.id});
 assert.equal(earCount,['red-bow','star-clip','flower-pin','moon-crown','butterfly-headband'].includes(item.id)?2:0,item.id);
}
const world=require('../dist/world.js'), outfitState=fresh();
outfitState.coins=500;
for(const id of ['green-bag','narrow-shades','mint-clogs','pearl-necklace'])assert.ok(world.buy(outfitState,id));
const restored=world.restoreProgress(JSON.parse(JSON.stringify(outfitState)));
for(const item of shopItems.filter(i=>outfitState.owned.includes(i.id))){
 assert.equal(restored.equipped[item.slot],item.id);
 assert.equal(world.restoreProgress({...outfitState,equipped:{accessory:item.id}}).equipped[item.slot],item.id);
}
world.equip(restored,'narrow-shades');
assert.equal(restored.equipped.bag,'green-bag');assert.equal(restored.equipped.feet,'mint-clogs');
assert.equal(world.restoreProgress({...fresh(),owned:['ugly-boots'],equipped:{accessory:'ugly-boots'}}).equipped.feet,'ugly-boots');
for(let lv=7;lv<=20;lv++)paint(context,{...view,burst:{started:view.t-200,id:'nova'+lv,range:300,color:'#ffe',x:200,y:360}});
// Exercise the actual jump physics and interaction radius at every stop.
const gameSource=readFileSync('dist/game.js','utf8');
const controls=gameSource.slice(gameSource.indexOf('function portalMarker'),gameSource.indexOf('function hints()'))+
 gameSource.slice(gameSource.indexOf('function step(dt)'),gameSource.lastIndexOf('function render()'));
// Drive the same gravity and one-way collision code as the live game.
// Keep combat out of the simulation, and test without any speed equipment.
function simulator(z){
 const actor={x:103,y:389,on:true,vy:0},sim={active:()=>({...z,foes:[]}),state:{...fresh(),zone:zones.indexOf(z)},px:actor,npcX:195,gateX:()=>z.span-107,
  estate:{},groundItems:[],finalZone:47,GROUND:389,input:{left:{size:0},right:{size:0}},jump:false,now:1000,dropUntil:0,charge:0,chargeTarget:null,drops:[],camera:0,
  screenWidth:()=>650,clamp:(v,l,h)=>Math.max(l,Math.min(h,v)),hints(){},chime(){},mountSpeed:{}};
 vm.runInNewContext(controls,sim);return sim;
}
for(const [mount,min] of Object.entries({horse:10,deer:20,fox:30,dragon:40})){
 for(const lv of [min-1,min]){
  const save=fresh();save.qs.fill(3,0,lv-1);save.equipped.mount=mount;
  assert.equal(world.restoreProgress(save).equipped.mount,lv===min?mount:undefined);
 }
}
for(const dt of [.5,1,1.8]){
 const sim=simulator(zones[0]),p=sim.px;
 sim.state.equipped.mount='dragon';sim.flightKeys=new Set(['KeyW']);sim.downHeld=false;
 const [x,y,w]=zones[0].platforms.reduce((a,b)=>a[1]<b[1]?a:b);
 p.x=x+w/2;
 for(let i=0;i<160;i++)sim.step(dt);
 assert.equal(p.y,110);assert.equal(p.on,false);
 sim.flightKeys.clear();
 for(let i=0;i<300;i++)sim.step(dt);
 assert.equal(p.y,y);assert.equal(p.on,true);
 sim.downHeld=true;sim.dropUntil=1500;
 for(let i=0;i<100;i++)sim.step(dt);
 assert.equal(p.y,389);
}
function verifyRoute(z,dt){
 const sim=simulator(z),p=sim.px;
 const ground=[20,389,z.span-48],reachable=new Set([ground]);
 for(const [x,y,w] of reachable){
  for(const goal of z.platforms){
   if(reachable.has(goal))continue;
   const [left,top,width]=goal,right=left+width;
   if(y-top>137||left>x+w+232||right<x-232)continue;
   for(const target of [left+width/2,left+17,right-17]){
    const start=Math.max(x+12,Math.min(target,x+w-12));
    Object.assign(p,{x:start,y,vy:0,on:true});
    sim.jump=true;
    for(let frame=0;frame<70/dt;frame++){
     sim.input.left.size=+(p.x>target+2.3*dt);
     sim.input.right.size=+(p.x<target-2.3*dt);
     sim.step(dt);
     if(p.on)break;
    }
    if(p.y===top&&p.x>=left+8&&p.x<=right-8){reachable.add(goal);break;}
   }
  }
 }
 for(const ledge of z.platforms)assert.ok(reachable.has(ledge),z.name+' unreachable '+ledge+' dt='+dt);
 for(const [x,y] of z.items)assert.ok(z.platforms.some(([a,h,w])=>h===y+25&&a+20<=x&&x<=a+w-20),z.name+' unsupported item');
 if(!z.village)return;
 for(const type of ['ranking','photo','omok','hotpot','npc','forest','capsule','claw']){
  const {social,dining,restaurantX}=z.floors;
  p.x=type==='hotpot'?restaurantX:type==='npc'?z.guideX:z.stops[type];
  const level=type==='hotpot'?dining:['npc','forest','capsule','claw'].includes(type)?389:social;
  assert.ok([...reachable].some(([a,h,w])=>h===level&&p.x>=a+20&&p.x<=a+w-20));
  for(const y of [389,dining,social]){
   p.on=true;p.y=y;assert.equal(sim.nearby()?.type===type,y===level,z.name+' '+type);
  }
 }
}
assert.equal(new Set(zones.map(z=>JSON.stringify(z.platforms))).size,zones.length);
for(const z of zones)for(const dt of [1,2])verifyRoute(z,dt);
console.log('All 119 maps have distinct routes reachable on foot at both simulation steps.');
const hitCode=gameSource.slice(gameSource.indexOf('function mapTarget('),gameSource.indexOf("cv.addEventListener('pointermove'"));
const place=vm.runInNewContext(readFileSync('dist/weld.js','utf8')+readFileSync('dist/curriculum.js','utf8')+';placeRestaurant');
for(const z of towns){
 const zone=z.chapter*6;
 for(const home of [null,{zone,x:465},{zone,x:510},{zone,x:555},{zone,x:1450},{zone,x:810},{zone,x:1365}]){
  place(z,home);verifyRoute(z,2);
  assert.ok(z.guideX>=z.houses[0]+110);
  assert.ok(z.stops.forest-z.guideX>=96);
  assert.ok(z.stops.forest<=z.houses[1]-130);
  if(home)assert.ok(Math.abs(z.stops.forest-home.x)>=108);
  for(const [x,y,w] of z.platforms){
   assert.ok(w<=375);
   for(const [center,r] of [[z.houses[0],80],[z.houses[1],110],...(home?[[home.x,78]]:[])])assert.ok(x+w<center-r||x>center+r);
  }
  for(const width of [650,960]){
   const rect={left:10,top:151,width:width===650?414:960,height:width===650?293:460};
   const sim={active:()=>z,state:{zone},screenWidth:()=>width,cv:{getBoundingClientRect:()=>rect}};
   vm.runInNewContext(hitCode,sim);
   for(const [type,x,y] of [['npc',z.guideX,350],['forest',z.stops.forest,345],['capsule',z.stops.capsule,342],['claw',z.stops.claw,342],['hotpot',z.floors.restaurantX,z.floors.dining-60],...['omok','photo','ranking'].map(k=>[k,z.stops[k],z.floors.social-30])]){
    sim.camera=Math.min(z.span-width,Math.max(0,x-width/2));
    const click={clientX:rect.left+(x-sim.camera)*rect.width/width,clientY:rect.top+y*rect.height/460};
    assert.equal(sim.mapTarget(click)?.type,type);
   }
  }
 }
 place(z,null);
}
const hpState=fresh();
const hearts=vm.runInNewContext(gameSource.match(/const maxHearts=.*;/)[0]+';maxHearts', {state:hpState,experience:world.experience});
for(let level=1;level<=49;level++){
 assert.equal(hearts(),level<4?3:level<7?4:level<10?5:level<13?6:7,'Lv.'+level);
 hpState.qs[level-1]=3;
}
console.log('Heart limits verified for Lv.1–49.');
const allowed=vm.runInNewContext(readFileSync('dist/plots.js','utf8')+';plotAllowed');
let checked=0;
for(const z of towns){
 const zone=z.chapter*6;
 for(let x=101;x<z.span;x++)if(allowed(zone,x)){
  place(z,{zone,x});checked++;
  const buildings=[[z.houses[0],80],[z.houses[1],110],[x,78]];
  for(const [u,r] of buildings){
   for(const [a,,w] of z.platforms)assert.ok(a+w<u-r||a>u+r,z.name+' platform at plot '+x);
   for(const cx of [z.guideX,...Object.values(z.stops),z.floors.restaurantX])assert.ok(Math.abs(cx-u)>r+30,z.name+' NPC at plot '+x);
  }
 }
 place(z,null);
}
console.log(checked+' housing placements checked for conflicts.');
// Compare silhouettes in broad cells, ignoring small offsets and widths.
const shapes=new Set();
for(const z of zones){
 const shape=z.platforms.map(([x,y,w])=>[x+w/2,y]).sort((a,b)=>a[0]-b[0])
  .map(([x,y])=>[Math.round(x/190),Math.round((389-y)/85)]).join('|');
 assert.ok(!shapes.has(shape),z.name+' repeated silhouette');
 shapes.add(shape);
 for(const [a,y,w] of z.platforms){
  if(z.village&&y===z.floors.dining)assert.ok(w<=218);
  for(const [b,h] of z.platforms)if(b>a&&Math.abs(h-y)<36)assert.ok(b-a-w>=85,z.name+' parallel steps');
 }
}
console.log('Distinct coarse silhouettes and step spacing:',shapes.size);
const mini=vm.runInNewContext(['ring-rules','arcade','animals','couture','round-art'].map(n=>readFileSync('dist/'+n+'.js','utf8')).join('\n')+';({toyArt,ringRules,paintedWorld});',{bossZones,bossMax,zones,Path2D:class{ellipse(){}}});
const bags=shopItems.filter(item=>item.slot==='bag').map(item=>item.id);
for(const id of mini.ringRules.ids){
 for(const bag of [null,...bags]){
  for(const mount of [null,'horse','deer','fox','dragon']){
   mini.paintedWorld.previewAvatar({width:210,height:185,getContext:()=>context},'rabbit',{keyring:id,bag,mount,feet:'mint-clogs',head:'moon-crown',glasses:'star-glasses'});
  }
 }
}
for(const v of towns)mini.paintedWorld.draw(context,{...view,z:v,i:v.chapter*6});
console.log(mini.ringRules.ids.length*(bags.length+1)*5,'keyring, bag and mount combinations and 17 arcade locations rendered.');

const panda=fresh();panda.coins=119;
for(const item of world.pandaGear){
 assert(!world.isSpecialItem(item));
 assert(world.buy(panda,item.id));
 assert.equal(panda.equipped[item.slot],item.id);
}
assert.equal(panda.coins,0);
assert.equal(Object.keys(panda.equipped).filter(k=>panda.equipped[k]).length,4);
for(const animal of world.animals)fullArt.previewAvatar({width:180,height:185,getContext:()=>context},animal,panda.equipped);
const effects={bamboo:'#79ce75','gent-umbrella':'#70cbf5','stone-bone':'#93513b','astral-wand':'#c8a4ff'};
for(const [weapon,color] of Object.entries(effects)){
 const strokes=new Set();
 const ctx={...context,stroke(){strokes.add(this.strokeStyle)},fill(){strokes.add(this.fillStyle)}};
 for(const t of [0,260,550])fullArt.draw(ctx,{...view,t,s:{...completed,equipped:{weapon}},burst:{id:'tap',started:0,x:200,y:360,range:160,color:'#fff'}});
 assert(strokes.has(color),weapon);
}

// A worn bag must be painted before the face, with no icon handle.
const layers=[];
 const renderer=vm.runInNewContext(readFileSync('dist/round-art.js','utf8')+';paintedWorld;',{
  bossZones,bossMax,zones,couture(c,id,worn){if(bags.includes(id))layers.push(worn?'bag':'icon');return true}
 });
for(const bag of bags)for(const animal of world.animals)for(const pose of [undefined,'wave','sit','jump','blossom']){
 layers.length=0;
 const ctx={...context,ellipse(x,y,rx,ry){
  if(x===1&&y===-34&&rx===25&&ry===19)layers.push('face');
 }};
 renderer.previewAvatar({width:210,height:220,getContext:()=>ctx},animal,{bag},{pose});
 assert.deepEqual(layers,['bag','face'],[bag,animal,pose].join(' '));
}
