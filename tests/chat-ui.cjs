const assert=require('node:assert/strict'),vm=require('node:vm');
const code=require('node:fs').readFileSync('dist/game.js','utf8');
const list={children:[],scrollHeight:600,clientHeight:100,scrollTop:48,append(li){this.children.push(li)}};
const ui={'chat-messages':list,'friend-select':{selectedOptions:[{textContent:'동료'}]},'chat-title':{},'chat-presence':{},'global-chat-tab':{}};
let result,clock=500;
const sim={ui,state:{zone:0},signedIn:true,chatMode:'room',lastRoomMessageId:0,friendId:'a',lastFriendMessageId:0,
 roomSince:Date.now()-18000,bubbles:new Map(),bubbleSeen:new Map(),performance:{now:()=>clock},
 active:()=>({name:'마을'}),nickname:'나',zones:[{},{},{},{},{},{honor:'칭호'}],
 node:()=>({dataset:{},append(){},classList:{add(){}}}),apiRequest:async()=>result};
vm.runInNewContext(code.slice(code.indexOf('async function refreshRoom'),code.indexOf('async function setChatMode')),sim);
(async()=>{
 const msg={id:5,nickname:'동료',body:'안녕',created_at:Date.now()-12000};
 result={total:2,gearTable:[['feet','mint-clogs']],players:[['동료',105,3,1,'cat',[0]]],messages:[{...msg,id:4,nickname:'과거',created_at:Date.now()-90000},msg]};
 await sim.refreshRoom();assert.equal(sim.bubbles.size,1);assert.equal(sim.bubbles.get('동료').until,3500);
 assert.equal(sim.peers[0].title,'칭호');assert.equal(sim.peers[0].equipped.feet,'mint-clogs');
 clock=2000;await sim.refreshRoom();assert.equal(sim.bubbles.get('동료').until,3500);
 sim.chatMode='friend';list.children=[];result={messages:[msg]};await sim.refreshFriendChat();
 list.scrollTop=48;result={messages:[]};await sim.refreshFriendChat();assert.equal(list.scrollTop,48);
 result={messages:[msg,{...msg,id:6}]};await sim.refreshFriendChat();assert.equal(list.children.length,2);assert.equal(list.scrollTop,48);
 list.scrollTop=500;result={messages:[{...msg,id:7}]};await sim.refreshFriendChat();assert.equal(list.scrollTop,600);
 console.log('Delayed chat, duplicate suppression, compact gear and reading position passed.');
})();

{
 const keys={},panel={},input={left:new Set(),right:new Set()};
 let focused='';
 class Field{}
 const cv={focus(){focused='game'},scrollIntoView(){}};
 const ui={modal:{open:false},'chat-panel':{addEventListener(k,f){panel[k]=f}},'chat-input':Object.assign(new Field(),{focus(){focused='chat'},addEventListener(){},scrollIntoView(){}}),'chat-close':{addEventListener(){}},'chat-toggle':{addEventListener(){},setAttribute(){}}};
 const env={flightKeys:new Set(),state:{equipped:{}},cv,ui,input,signedIn:true,HTMLInputElement:Field,HTMLSelectElement:Field,HTMLTextAreaElement:Field,HTMLButtonElement:Field,addEventListener(k,f){keys[k]=f},clearTimeout,altJumpTimer:null,jump:false,downHeld:false};
 vm.runInNewContext(code.slice(code.indexOf('function resetKeys()'),code.indexOf('function travel('))+code.slice(code.indexOf('function focusChat()'),code.indexOf("ui['chat-form'].addEventListener"))+code.slice(code.indexOf('const direction = e=>'),code.indexOf('function enemyX(')),env);
 const press=(key,target=cv)=>keys.keydown({key,code:key,target,preventDefault(){}});
 env.state.equipped.mount='dragon';
 press('KeyW');assert.ok(env.flightKeys.has('KeyW'));keys.keyup({code:'KeyW'});assert.equal(env.flightKeys.size,0);
 const touch={};ui.jump={setPointerCapture(){},addEventListener(k,f){touch[k]=f}};
 vm.runInNewContext(code.slice(code.indexOf("ui.jump.addEventListener('pointerdown'"),code.indexOf("ui.jump.addEventListener('click'")),env);
 for(const event of ['pointerup','pointercancel','lostpointercapture']){
  touch.pointerdown({pointerId:3,preventDefault(){}});assert.ok(env.flightKeys.has(3));touch[event]({pointerId:3});assert.equal(env.flightKeys.size,0);
 }
 press('KeyW');
 press('ArrowRight');assert.equal(input.right.size,1);press('Enter');assert.equal(focused,'chat');assert.equal(input.right.size,0);assert.equal(env.flightKeys.size,0);
 press('ArrowLeft',ui['chat-input']);assert.equal(input.left.size,0);
 panel.keydown({key:'Escape',preventDefault(){},stopPropagation(){}});assert.equal(focused,'game');
 press('ArrowLeft');assert.equal(input.left.size,1);
}
