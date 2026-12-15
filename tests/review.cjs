const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
function node(tag,text=''){
 return {value:'',setAttribute(){},tag,text,children:[],append(...xs){this.children.push(...xs);this.lastElementChild=xs.at(-1)},addEventListener(type,callback){this[type]=callback}};
}
const panel=node('section');
const context={action:(text,click)=>({text,click,dataset:{},classList:{toggle(){}},setAttribute(){}}),node,ui:{panel},show(){},key:'test',nickname:'test',read:()=>null};
vm.runInNewContext(['curriculum','advanced','world','journey','review'].map(n=>fs.readFileSync('dist/'+n+'.js','utf8')).join('\n')+`
const state=fresh();state.qs.fill(3);state.legacyReview=oldQuestList.map((q,i)=>({i,title:q.title,story:q.story,answer:q.answer}));
for(let i=0;i<17;i++)for(let j=0;j<16;j++)for(let n=0;n<10;n++)state.advancedClaims.push('a'+i+'-'+j+'-'+n);
showReviews();`,context);
assert.equal(panel.lastElementChild.children.length,2840);
for(const entry of panel.lastElementChild.children){
 entry.open=true;entry.toggle();
 const text=entry.children.map(n=>n.text);
 for(const heading of ['문제 코드','모범 풀이 · 전체 코드','정답','풀이 문법'])assert.ok(text.includes(heading));
 assert.ok(entry.lastElementChild.children.length);
}
console.log('2,840 journal entries with solution and grammar verified.');
for(const tab of panel.children[0].children.slice(1,18)){
 tab.click();assert.equal(panel.lastElementChild.children.filter(x=>!x.hidden).length,166);
}
