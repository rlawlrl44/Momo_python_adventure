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
captured.length=0;paint(context,{...view,hideOpenPortalLabel:new Set()});assert.equal(captured.includes('열린 포털'),true);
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
console.log('All outfit previews, portraits and 8 title tiers passed.');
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
assert.equal(new Set(towns.map(z=>z.eventHost)).size,8);
assert.deepEqual(towns.map(z=>[z.eventHost,z.eventKind,z.eventName]),[["스프링콩", "sprout", "새싹 징검다리 점프"], ["머쉬매치", "pair", "쌍둥이 버섯의 그림 짝 맞추기"], ["타임캡쳐", "timer", "7.00초를 맞춰라!"], ["에코비트", "note", "메아리 따라 연주하기"], ["넘버팝", "math", "별책 암산 스프린트"], ["스노우핑", "snow", "첫눈 반응 챌린지"], ["팥셰프", "bake", "붕어빵 주문대로 굽기"], ["코멧대시", "comet", "별똥별 피하기"]]);
assert.equal(new Set(towns.map(z=>JSON.stringify(z.stops))).size,8);
for(const z of towns)assert.deepEqual([z.stops.omok,z.stops.ranking,z.stops.photo].sort((a,b)=>a-b),[962.5,1087.5,1212.5]);
const rideArt=vm.runInNewContext(['animals','couture','round-art'].map(n=>readFileSync('dist/'+n+'.js','utf8')).join('\n')+';paintedWorld;', {bossZones,bossMax,zones,Path2D:class{ellipse(){}}});
for(const z of towns){
 captured.length=0;
 rideArt.draw(context,{...view,z,i:zones.indexOf(z)});
 assert.ok(captured.includes(z.eventHost));
}
for(const mount of ['horse','deer','fox'])for(const animal of require('../dist/world.js').animals){
 for(const head of shopItems.filter(it=>it.slot==='head')){
  for(const t of [103,311]){
   const feet=[];
   const ctx={...context,ellipse(x,y,a,b){if(a===8&&b===5)feet.push([x,y])}};
   rideArt.draw(ctx,{...view,t,walk:true,s:{...completed,animal,equipped:{mount,head:head.id}}});
   assert.ok(feet.some(([x,y])=>x===-1&&y===6));
  }
 }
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
for(const z of towns){
 const [upper,lower,restaurant]=z.platforms;
 assert.equal(z.platforms.length,3);
 assert.deepEqual(restaurant,[1368,279,164]);
 assert.equal(upper[2],375);
 assert.equal(lower[2]*3,500);
 const sorted=[z.stops.ranking,z.stops.photo,z.stops.omok].sort((a,b)=>a-b);
 sorted.forEach((x,j)=>assert.equal(x,upper[0]+(j+.5)*upper[2]/3));
 const center=upper[0]+upper[2]/2;
 assert.equal(center,lower[0]+lower[2]/2);
 for(const [x,y] of z.items)assert.ok(x>=lower[0]+24&&x<=lower[0]+lower[2]-24&&y===lower[1]-25);
 const actor={x:center,y:389,on:true,vy:0},sim={active:()=>z,state:{...fresh(),zone:zones.indexOf(z)},px:actor,npcX:195,gateX:()=>z.span-107,
  estate:{},groundItems:[],finalZone:47,GROUND:389,input:{left:new Set(),right:new Set()},jump:false,now:1000,dropUntil:0,charge:0,drops:[],camera:0,
  screenWidth:()=>650,clamp:(v,l,h)=>Math.max(l,Math.min(h,v)),hints(){},chime(){}};
 vm.runInNewContext(controls,sim);
 function move(up){
  sim.jump=up;if(!up)sim.dropUntil=sim.now+135;
  for(let k=0;k<48;k++){sim.now+=1000/60;sim.step(1);}
 }
 move(true);assert.equal(actor.y,279);
 actor.x=z.floors.restaurantX;assert.equal(sim.nearby()?.type,'hotpot');
 actor.x=center;move(true);assert.equal(actor.y,169);
 for(const type of ['ranking','photo','omok']){
  actor.x=z.stops[type];assert.equal(sim.nearby()?.type,type);
  for(const y of [389,279]){actor.y=y;assert.notEqual(sim.nearby()?.type,type);}
  actor.y=169;
 }
 for(actor.x=950;actor.x<=1225;actor.x++){sim.step(1);assert.equal(actor.y,169);}
 actor.x=center;move(false);assert.equal(actor.y,279);move(false);assert.equal(actor.y,389);
 actor.x=z.floors.restaurantX;assert.equal(sim.nearby(),undefined);
 actor.x=z.stops.forest;assert.equal(sim.nearby()?.type,'forest');
}
console.log('Eight villages: floor changes and station proximity verified.');
const hitCode=gameSource.slice(gameSource.indexOf('function mapTarget('),gameSource.indexOf("cv.addEventListener('pointermove'"));
const place=vm.runInNewContext(readFileSync('dist/curriculum.js','utf8')+';placeRestaurant');
for(const z of towns){
 const zone=z.chapter*6;
 for(const home of [null,{zone,x:465},{zone,x:510},{zone,x:555},{zone,x:1450},{zone,x:810},{zone,x:1365}]){
  place(z,home);
  assert.ok(z.guideX>=z.houses[0]+110);
  assert.ok(z.stops.forest-z.guideX>=96);
  assert.ok(z.stops.forest<=z.houses[1]-130);
  if(home)assert.ok(Math.abs(z.stops.forest-home.x)>=108);
  for(const [x,y,w] of z.platforms){
   assert.ok(w<=375);
   for(const [center,r] of [[170,100],[670,150],...(home?[[home.x,78]]:[])])assert.ok(x+w<center-r||x>center+r);
  }
  for(const width of [650,960]){
   const rect={left:10,top:151,width:width===650?414:960,height:width===650?293:460};
   const sim={active:()=>z,state:{zone},screenWidth:()=>width,cv:{getBoundingClientRect:()=>rect}};
   vm.runInNewContext(hitCode,sim);
   for(const [type,x,y] of [['npc',z.guideX,350],['forest',z.stops.forest,345],['hotpot',z.floors.restaurantX,210],...['omok','photo','ranking'].map(k=>[k,z.stops[k],140])]){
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
