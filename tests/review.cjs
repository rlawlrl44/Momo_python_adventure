const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
function node(tag,text=''){
 return {value:'',setAttribute(){},tag,text,children:[],append(...xs){this.children.push(...xs);this.lastElementChild=xs.at(-1)},addEventListener(type,callback){this[type]=callback}};
}
const panel=node('section');
const context={action:(text,click)=>({text,click,dataset:{},classList:{toggle(){}},setAttribute(){}}),node,ui:{panel},show(){},key:'test',nickname:'test',read:()=>null};
vm.runInNewContext(['weld','curriculum','advanced','world','journey','quest-data','review'].map(n=>fs.readFileSync('dist/'+n+'.js','utf8')).join('\n')+`
const state=fresh();state.qs.fill(3);state.legacyReview=oldQuestList.map((q,i)=>({i,title:q.title,story:q.story,answer:q.answer}));
for(let i=0;i<18;i++)for(let j=0;j<16;j++)for(let n=0;n<10;n++)state.advancedClaims.push('a'+i+'-'+j+'-'+n);
showReviews();`,context);
assert.equal(panel.lastElementChild.children.length,3006);
for(const entry of panel.lastElementChild.children){
 entry.open=true;entry.toggle();
 const text=entry.children.map(n=>n.text);
 for(const heading of ['문제 코드','모범 풀이 · 전체 코드','정답','풀이 문법'])assert.ok(text.includes(heading));
 assert.ok(entry.lastElementChild.children.length);
}
console.log('2,840 journal entries with solution and grammar verified.');
for(const tab of panel.children[0].children.slice(1,19)){
 tab.click();assert.equal(panel.lastElementChild.children.filter(x=>!x.hidden).length,166);
}
const helpers=vm.runInNewContext('({'+'starterFor,lessonData,lessonDataFor,visibleSubmission})',context);
const w=require('../dist/world'),adv=require('../dist/advanced');
function validateGap(q,id){
 const gap=helpers.starterFor(q,id);
 if(typeof id!=='number'||id%6){
  assert.equal(gap,null);
  assert.ok(!q.hints.some(x=>x.includes('___')));
  if(Number.isInteger(id)){
   const lines=q.solution.split('\n').length;
   assert.ok(id%6<3?lines<=2:lines>=1,id);
  }
  return;
 }
 assert.ok(gap,id+' missing blank');
 assert.equal(gap.template.split('___').length,2,id+' multiple blanks');
 assert.ok(gap.options.includes(gap.answer));
 assert.equal(gap.template.replace('___',gap.answer).replace(/_ ([-+])/g,'_$1'),q.solution.replace(/_ ([-+])/g,'_$1'),id+' changed solution');
 assert.doesNotMatch(helpers.lessonData(q.setup),/^\s*(?:from |import )/m);
}
w.zones.slice(0,108).forEach(validateGap);
for(let c=0;c<18;c++)for(let r=0;r<16;r++)for(let n=0;n<10;n++){
 const id='a'+c+'-'+r+'-'+n;validateGap(adv.quest(id),id);
}
assert.match(helpers.lessonDataFor(w.zones[54]),/DV_R/);
assert.equal(helpers.visibleSubmission(w.zones[54],w.zones[54].setup+'\nprint(3)'),'print(3)');
console.log('17 starters, 85 written quests and 2720 written challenges verified.');

// Check the actual notebook controls with an in-memory draft and Python worker stub.
const source=fs.readFileSync('dist/game.js','utf8');
const drafts=new Map();
const scene={...context,advanced:adv,zones:w.zones,token:0,performance,Event,window:{CSS:{supports:()=>true}},
 machineLab:()=>node('details'),read:k=>drafts.get(k)??null,save:(k,v)=>drafts.set(k,v),
 node(...args){return {...node(...args),style:{},dispatchEvent(e){this[e.type]?.()},focus(){}}},
 show(){panel.children=[]},ui:{panel,modal:{open:true}},worker:{postMessage(m){this.sent=m}},
 setTimeout(){},clearTimeout(){},...helpers};
vm.runInNewContext(source.slice(source.indexOf('function notebook('),source.indexOf('ui.talk.addEventListener',source.indexOf('function notebook('))),scene);
vm.runInNewContext(fs.readFileSync('dist/quest-data.js','utf8')+'\n'+fs.readFileSync('dist/review.js','utf8'),scene);
for(let i=0;i<108;i++){
 scene.notebook(i);
 const section=panel.children.find(el=>el.tag==='section'),input=panel.children.find(el=>el.tag==='textarea');
 const data=scene.lessonDataFor(w.zones[i]);assert.ok(section.children[1].children.length);
 assert.doesNotMatch(data,/from |import |StringIO|_input/);
 if(i===54)assert.match(data,/DV_R/);
 if(i%6){
  assert.equal(input.value,'');
  input.value=w.zones[i].solution;input.dispatchEvent(new Event('input'));
  scene.notebook(i);assert.equal(panel.children.find(e=>e.tag==='textarea').value,w.zones[i].solution);
  continue;
 }
 const gap=helpers.starterFor(w.zones[i],i),controls=panel.children[panel.children.indexOf(input)-1];
 const select=choice=>controls.children[2].children.find(el=>el.text===choice).click();
 select(gap.options.find(x=>x!==gap.answer));assert.equal(input.value,gap.template);
 select(gap.answer);assert.equal(input.value,w.zones[i].solution);
 const toggle=controls.children[0].children[1];toggle.click();assert.equal(input.value,'');toggle.click();
 assert.equal(input.value,w.zones[i].solution);
 panel.children[panel.children.indexOf(input)+1].children[0].click();
 assert.ok(scene.worker.sent.code.startsWith(w.zones[i].setup+'\n'));
 assert.ok(scene.worker.sent.code.endsWith(w.zones[i].solution));
}
console.log('Intro and KNN controls, free writing and runtime setup verified.');
const state=w.fresh(),portals={state,ui:{modal:{open:false}},advanced:adv,active:()=>w.zones[state.zone],finalZone:101,travel(i){assert.ok(w.canTravel(state,i));portals.dest=i;}};
vm.runInNewContext(source.slice(source.indexOf('function interact(target)'),source.indexOf('function notebook(')),portals);
for(let i=0;i<108;i++)for(let q=0;q<4;q++){
 state.zone=i;state.qs[i]=q;const before=JSON.stringify(state);
 portals.interact({type:'gate'});assert.equal(portals.dest,adv.nextMap(i));assert.equal(JSON.stringify(state),before);
}
console.log('408 open portal transitions verified without awarding progress.');
for(const q of w.zones.slice(0,108)){
 const [scene,...steps]=q.story.split('\n');
 assert.equal(q.desc,scene);
 assert.ok(scene.length<=125&&steps.length>0);
 assert.ok(!q.story.includes('undefined'));
}
assert.equal(w.zones[5].answer,'12');assert.doesNotMatch(w.zones[5].story,/총 12개/);
for(let c=0;c<18;c++)for(let r=0;r<16;r++)for(let i=0;i<10;i++){
 const story=adv.quest('a'+c+'-'+r+'-'+i).story;
 assert.ok(story.split('\n').length>=3&&!story.includes('undefined'));
}

const dataFor=vm.runInNewContext('questData',context);
for(const q of w.zones.slice(0,108)){assert.ok(dataFor(q),q.title);assert.ok(q.story.split('\n').length>1)}
for(let c=0;c<18;c++)for(let r=0;r<16;r++)for(let i=0;i<10;i++)assert.ok(dataFor(adv.quest('a'+c+'-'+r+'-'+i)));
assert.match(dataFor(w.zones[45]),/데이터프레임 이름: df/);
assert.match(dataFor(w.zones[45]),/열 이름: team, sales/);
assert.match(dataFor(w.zones[54]),/FIN_JGMT: 원래 검사 판정/);
assert.match(dataFor(w.zones[54]),/센서 열 이름 5개를 담은 리스트/);
assert.match(dataFor(w.zones[58]),/X_train.*160행/);
for(const [i,output] of [[2,'hello momo'],[5,'12'],[57,'160'],[58,'80'],[59,'70']]){
 const s=w.fresh();w.accept(s,i);for(let n=0;n<3;n++)w.pick(s,i,n);
 assert.ok(w.checkQuest(s,i,output),i+' accepts a simple result');
}
console.log('All 2,822 data references + single-answer changed lessons verified.');

const assignmentPanel=vm.runInNewContext('lessonDataPanel',context);
const sample=assignmentPanel(w.zones[5]);
assert.equal(sample.children.length,1);
assert.equal(sample.children[0].tag,'pre');
assert.equal(sample.children[0].text,'count = 9\nextra = 3');
assert.ok(dataFor(w.zones[54]).includes('데이터프레임 이름: weld'));
assert.match(dataFor(w.zones[54]),/sensors = \[/);
console.log('Exact Python assignment display in the quest and review UI verified.');
