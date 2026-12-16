const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const {zones,fresh,count,pick}=require('../dist/world');
const festival=fs.readFileSync('dist/festival.js','utf8'),game=fs.readFileSync('dist/game.js','utf8');
const art=fs.readFileSync('dist/round-art.js','utf8');
const segment=(source,a,b)=>source.slice(source.indexOf(a),source.indexOf(b,source.indexOf(a)));
const hold=zones.filter(z=>z.questType==='hold');assert.equal(hold.length,18);
for(const z of zones.slice(0,108)){
 if(!['order','hold','strike'].includes(z.questType))continue;
 assert.equal(z.items.length,3,z.name);assert.equal(new Set(z.items.map(JSON.stringify)).size,3,z.name);
 for(const [x,y] of z.items)assert.ok(z.platforms.some(([a,b,w])=>x>=a&&x<=a+w&&y===b-25),z.name);
}
assert.equal(new Set(zones.filter(z=>z.village).map(z=>z.eventHost)).size,1);
assert.equal(zones[0].eventHost,'모모 오락실');
const stepSource=segment(game,'function step(dt)','function render()');
for(const z of hold){
 const i=zones.indexOf(z),s=fresh();s.zone=i;s.qs[i]=1;
 const context={active:()=>({...z,foes:[]}),state:s,px:{x:z.items[0][0],y:z.items[0][1]+25,vy:0,on:true,face:1,hp:5,hurt:0},input:{left:{size:0},right:{size:0}},mountSpeed:{},GROUND:389,dropUntil:0,now:1000,downHeld:false,jump:false,charge:0,chargeTarget:null,defeated:new Set(),drops:[],camera:0,clamp:(n,min,max)=>Math.min(max,Math.max(min,n)),advanceTask:(i,n)=>pick(s,i,n),screenWidth:()=>960,hints(){},chime(){}};
 vm.runInNewContext(stepSource,context);
 for(let n=0;n<3;n++){
  const [x,y]=z.items[n];Object.assign(context.px,{x,y:y+25,vy:0,on:true});
  for(let frame=0;frame<44;frame++)context.step(1);
  assert.equal(count(s,i),n,'cannot collect before 45 frames: '+z.name);
  context.step(1);assert.equal(count(s,i),n+1,z.name);
 }
}
// Run the actual meteor loop with a deterministic clock and lane selection.
let time=0,raf=[],draws=[],finish=null;
const ctx={save(){},restore(){},fillRect(){},beginPath(){},ellipse(){},fill(){},fillText(t){draws.push(t)},strokeText(t){draws.push(t)}};
function node(tag,text=''){return {tag,textContent:text,children:[],style:{},dataset:{},isConnected:true,append(...xs){this.children.push(...xs)},replaceChildren(...xs){this.children=xs},insertBefore(x,y){this.children.splice(this.children.indexOf(y),0,x)},getContext:()=>ctx,setAttribute(){},focus(){}}}
const scene={performance:{now:()=>time},Math:Object.assign(Object.create(Math),{random:()=>0}),node,action:(t,click)=>Object.assign(node('button',t),{click}),ui:{modal:{open:true}},state:fresh(),paintedWorld:{trailHero(){}},window:{addEventListener(){},removeEventListener(){}},requestAnimationFrame:f=>raf.push(f),chime(){},finishEvent:(...args)=>finish=args};
vm.runInNewContext(segment(festival,'function prettyScore','const postTown')+'\n'+festival.slice(festival.indexOf('function playFestival')),scene);
assert.equal(scene.prettyScore(5,1403),'1.403초');assert.equal(scene.prettyScore(5,87),'0.087초');
const area=node('div');scene.playFestival(7,'abc',area);
const buttons=area.children.find(x=>x.tag==='div').children;buttons[0].click();
function tick(t){time=t;draws=[];const f=raf.shift();assert.ok(f);f();return draws}
assert.ok(tick(1000).includes('-1'));assert.equal(area.children[0].textContent,'0 / 30');assert.match(area.children[1].textContent,/피격 1회/);
buttons[2].click();assert.ok(tick(1500).includes('+1'));assert.equal(area.children[0].textContent,'1 / 30');
for(let n=2;n<29;n++)tick(1000+n*500);
buttons[0].click();assert.ok(tick(15500).includes('-1'));assert.equal(finish,null,'last hit remains visible');tick(16160);assert.equal(finish[1],2);assert.match(finish[3],/획득 별 28개/);
// Even an exact submission receives both the student's code and the model solution.
const panel=node('section'),q=zones[102],answerScene={node,action:scene.action,ui:{panel},zones,save(){},practiceKey:()=>'',rewardScreen(){}};
vm.runInNewContext(segment(game,'function showCorrectAnswer','function reopenCorrectAnswer'),answerScene);
answerScene.showCorrectAnswer(102,q.solution,q.answer,{},{});const answer=panel.children[0];
assert.equal(answer.children.filter(n=>n.tag==='pre'&&n.textContent===q.solution).length,2);
assert.ok(game.includes("direct.dataset.startCoding='true'"));assert.ok(game.includes('[data-start-coding]'));
assert.ok(art.includes('miniGameCabinet(c,z.stops.forest,389,t)'));assert.ok(fs.existsSync('dist/mini-arcade.webp'));
console.log('18 charging routes, 45-frame stops, sequential markers, unified arcade, reaction display, meteor hit/miss/last-hit feedback, and duplicate solution display passed.');
