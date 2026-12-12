'use strict';
// The same miniature artwork is used in the cabinet, wardrobe and world.
const toyArt=(()=>{
 const paths=new Map();
 const ink='#573741',cream='#fff6d9',gold='#ffce60',pink='#ff8999';
 function brush(c){
  c.lineCap=c.lineJoin='round';
  function draw(fill,edge=ink,width=2){
   if(fill){c.fillStyle=fill;c.fill();}
   if(edge){c.lineWidth=width;c.strokeStyle=edge;c.stroke();}
  }
  function oval(x,y,w,h,color,edge=ink,l=2){c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);draw(color,edge,l);}
  function box(x,y,w,h,r,color,edge=ink,l=2){c.beginPath();c.roundRect(x,y,w,h,r);draw(color,edge,l);}
  function path(d,color,edge=ink,l=2){
   if(!paths.has(d))paths.set(d,new Path2D(d));
   const p=paths.get(d);
   if(color){c.fillStyle=color;c.fill(p);}
   if(edge){c.lineWidth=l;c.strokeStyle=edge;c.stroke(p);}
  }
  return {oval,box,path};
 }
 function toy(c,id,x,y,size,loop=false){
  const i=ringRules.ids.indexOf(id);if(i<0)return;
  const fill=['#ff9298','#b9dd83','#ffd673','#ffc782','#ffa7b7','#fff6e5','#80dccc','#d48652','#c59479','#9991ef','#ffdc65','#83bafa'][i];
  c.save();c.translate(x,y);c.scale(size/54,size/54);
  const {oval:o,path:p,box:b}=brush(c);
  if(loop){o(0,-26,6,7,null,ink,4);o(0,-26,6,7,null,gold,2);b(-3,-23,6,7,3,gold);}
  if(i===0||i===1||i===10){
   p('M0 -13 Q-18 -26 -10 -26 Q-2 -26 0 -19 Q4 -29 13 -26 Q12 -17 0 -13Z','#78bd85');
   if(i===1)p('M-21 1 Q-26 -30 -10 -13 L11 -13 Q24 -29 21 2Z',fill);
  }
  if(i===3||i===8||i===5)for(const sign of [-1,1])o(17*sign,i===3?1:-12,i===3?9:7,i===3?15:7,i===3?'#a65f42':fill);
  if(i===4)for(let n=-2;n<=2;n++)o(n*8,13,4.7,7+(n%2)*2,n%2?'#fb95b8':'#ffe1c7');
  if(i===6){
   p('M-16 -9 Q-24 -30 -10 -20L-5 -9M8 -8 Q14 -32 19 -22L17 -7',gold);
   p('M-16 -2 Q-33 -14 -24 7L-17 11M15 -2Q33 -14 24 7L16 11',fill);
  }
  if(i===7){o(16,5,10,15,'#af5d40');p('M18 13 Q27 0 17 -1 Q12 0 15 4',null,cream,3);}
  if(i===11)p('M12 3 Q16 -19 27 -15L24 -7Q31 0 17 4',fill);
  if(i===2)p('M-4 -19 Q0 -28 5 -18L10 -10L21 -9Q30 -8 22 1L15 8L17 18Q17 25 8 20L0 16L-10 21Q-19 24 -16 13L-15 7L-23 -2Q-28 -10 -16 -10L-9 -11Z',fill);
  else if(i===5)p('M-19 3 Q-30 -9 -17 -12Q-16 -24 -5 -19Q4 -28 11 -17Q23 -19 21 -7Q31 1 21 9Q21 22 10 18Q0 26 -9 18Q-23 23 -21 10Q-30 6 -19 3',fill);
  else if(i===9)p('M0 -17 C12 -17 14 -7 26 -8 Q27 5 10 12 Q0 25 -10 12 Q-27 5 -26 -8 C-14 -7 -12 -17 0 -17',fill);
  else if(i===4)p('M-23 9 C-27 -27 23 -30 23 9Q18 15 12 10Q5 15 0 10Q-6 15 -12 10Q-19 15 -23 9Z',fill);
  else p('M-21 2 Q-21 -17 0 -17 Q20 -17 21 2 C26 24 -25 24 -21 2Z',fill);
  if([0,1,5,6,7,8,11].includes(i))o(0,6,16,10,i===5?'#ffcfaa':cream,null);
  if(i===3||i===7){p('M-20 -7Q-17 -20 0 -19Q19 -19 20 -7Q16 -3 11 -7Q5 1 0 -6Q-10 -1 -11 -7Q-16 -4 -20 -7',i===3?'#ad603c':'#784631');o(0,-20,5,5,i===3?'#ff626a':'#805537');}
  if(i===11)p('M-4 -16Q-16 -26 -7 -26Q0 -26 0 -19Q5 -30 10 -24Q14 -20 3 -16','#69dbea');
  if(i===0||i===9||i===4)for(const n of [-1,0,1])o(n*8,-9+Math.abs(n)*2,1.5,2.3,cream,null);
  for(const sign of [-1,1]){
   o(sign*12,6,3.5,2.1,'#ef838e',null);
   o(sign*8,1.5,2.15,3,ink,null);o(sign*8-.5,.5,.7,.9,'white',null);
  }
  if(i===0||i===10)p('M-4 4Q0 0 4 4L0 8Z',gold,ink,1.4);
  else if(i===1||i===3||i===8)p('M-5 5Q-3 9 0 5Q3 9 5 5M0 5V3',null,ink,1.6);
  else p('M-3 4 Q0 9 3 4',null,ink,1.8);
  o(-11,-10,3,1.6,'#ffffff99',null);c.restore();
 }
 function cabinet(c,x,y,claw,t){
  c.save();c.translate(x,y);const {box:b,oval:o,path:p}=brush(c);
  const color=claw?'#8bcfcf':'#ff8b92';
  b(-30,-10,60,10,5,'#684454');b(-34,-34,68,30,9,color);
  if(claw){
   b(-34,-77,68,52,7,'#edfffc');b(-36,-83,72,13,6,color);
   for(let i=0;i<3;i++)toy(c,ringRules.ids[i+4],(i-1)*19,-36,21);
   c.save();c.translate(13*Math.sin(t/680),-70);p('M0 0V10M-5 22Q-14 18 0 10Q14 18 5 22',null,ink,2.8);o(0,10,4,4,gold);c.restore();
   b(-36,-28,72,10,4,'#b4e8e0');o(-17,-26,5,5,'#ff7788');o(17,-25,6,3,gold);
  }else{
   o(0,-52,33,31,'#e4faff');for(let j=0;j<7;j++){
    const a=j*2.4+t/3000;const u=Math.cos(a)*(j?19:0),v=-50+Math.sin(a)*(j?18:0);
    o(u,v,9,9,[pink,gold,'#85d5c3','#bdaaff'][j%4]);o(u-3,v-3,3,2,cream,null);
   }
   b(-22,-88,44,10,5,color);b(-33,-32,66,27,7,color);o(-13,-19,10,10,cream);b(-21,-22,16,6,3,gold);b(5,-24,19,14,5,ink);
  }
  p('M-23 -61L-18 -66 M-23 -53L-13 -63',null,'#fff',3);c.restore();
 }
 function wear(c,a,gait){
  if(!a.equipped?.keyring)return;
  c.save();c.translate(a.equipped.bag?-18:-13,a.equipped.bag?-14:-16);
  c.rotate(.36+gait*.18+Math.sin(a.time/340)*.055);
  const {oval}=brush(c);oval(0,0,1.9,2.3,null,ink,1.8);oval(0,0,1.9,2.3,null,gold,.85);
  toy(c,a.equipped.keyring,0,8.6,14.2,true);c.restore();
 }
 return {toy,cabinet,wear,brush};
})();
function ringName(id){return ringRules.names[ringRules.ids.indexOf(id)]||'없음';}
function ringCard(id){
 const thumb=node('canvas');thumb.width=thumb.height=144;thumb.style.width='100%';thumb.style.maxWidth='84px';
 thumb.setAttribute('aria-label',ringName(id));toyArt.toy(thumb.getContext('2d'),id,72,83,113,true);
 return thumb;
}
function toggleRing(id){
 if(!state.rings.includes(id))return;
 state.equipped.keyring=state.equipped.keyring===id?null:id;
 commit();status();chime(710);openEquipment('keyring');
}
function addRingCards(list,category){
 for(const [n,id] of ringRules.ids.entries()){
  const have=state.rings.includes(id);if(!have&&category==='all')continue;
  const card=node('div','','equipment-item mini-card');
  const pic=ringCard(id);if(!have)pic.style.opacity='.48';
  card.append(pic,node('strong',ringName(id)),node('small',n<4?'가챠샵 전용':'인형뽑기 전용'));
  card.append(have?action(state.equipped.keyring===id?'벗기':'착용하기',()=>toggleRing(id)):node('small','미획득'));
  list.append(card);
 }
}
function openArcade(game){
 const claw=game==='claw',pool=ringRules.prizes(game);
 show('모모의 키링 공방',claw?'인형뽑기':'가챠샵',claw?'집게가 원하는 인형 위에 오면 내려 보세요. 성공과 실패 모두 한 번씩 사용해요.':'손잡이를 돌리면 아직 없는 키링 한 개가 나와요. 네 종류를 다 모으면 뽑기가 끝나요.');
 ui.panel.querySelector('.quest-art').remove();
 const wrap=node('div','','toy-room'),canvas=node('canvas'),ctx=canvas.getContext('2d');
 canvas.width=800;canvas.height=432;ctx.scale(2,2);
 canvas.setAttribute('aria-label',claw?'좌우로 움직이는 집게와 인형 네 개':'파스텔 캡슐 뽑기 기계');
 const wallet=node('div','','toy-wallet'),buttons=node('div','','toy-buttons'),note=node('div','','toy-note'),collection=node('div','','toy-shelf');
 note.setAttribute('role','status');
 wrap.append(wallet,canvas,buttons,note);
 if(claw)wrap.append(node('small','남은 횟수는 다음 방문에도 유지돼요. 이미 보유한 인형을 뽑으면 키링은 추가되지 않아요.'));
 wrap.append(collection);ui.panel.append(wrap);
 let busy=false,row,elapsed=390,origin=performance.now()-390,stop=null,prize=null,playAt=0,lastFrame=-100,kind='';
 function render(){
  row=ringRules.row(state.rings,(state.inventoryVersion||0)+(state.tickets?0:1));
  const count=pool.filter(id=>state.rings.includes(id)).length;
  wallet.replaceChildren(node('strong',state.coins+' 코인'),node('span','수집 '+count+' / '+pool.length),node('strong',claw?'남은 횟수 '+state.tickets+'회':'캡슐 1개 30코인'));
  buttons.replaceChildren();collection.replaceChildren();
  if(claw&&state.tickets){
   buttons.append(action('집게 내리기 · 1회 사용',()=>play('grab')));
  }else if(count===pool.length)buttons.append(node('strong','모두 모았어요!'));
  else if(claw){
   for(const [n,price] of ringRules.packs){
    const b=action(n+'회 구매',()=>play('tickets',n));b.append(node('small',price+'코인'));b.disabled=state.coins<price;buttons.append(b);
   }
  }else{
   const b=action('손잡이 돌리기 · 30코인',()=>play('capsule'));b.disabled=state.coins<30;buttons.append(b);
  }
  if(!note.textContent)note.textContent=(!claw&&state.coins<30&&count<4)||(claw&&!state.tickets&&state.coins<20&&count<8)?'코인이 부족해요. 퀘스트와 사냥으로 모아 보세요.':count===pool.length?'장비창에서 키링을 달아 보세요.':claw?(state.tickets?'보유 인형은 다시 뽑아도 추가 지급되지 않아요.':'구매한 횟수는 모든 마을에서 이어 쓸 수 있어요.'):'남은 '+(4-count)+'종이 같은 확률로 나와요.';
  for(const id of pool){
   const item=node('div'),have=state.rings.includes(id);
   item.append(ringCard(id),node('small',ringName(id)),node('span',have?'보유':'미획득'));collection.append(item);
  }
  const wardrobe=action('키링 장비창',()=>openEquipment('keyring'),'secondary');buttons.append(wardrobe);
 }
 async function play(op,quantity){
  if(busy)return;
  busy=true;stop=elapsed;kind=op;prize=null;playAt=performance.now();
  for(const b of buttons.querySelectorAll('button'))b.disabled=true;
  note.textContent=op==='grab'?'집게가 내려가요…':op==='tickets'?'이용권을 저장하고 있어요…':'캡슐을 열고 있어요…';
  try{
   if(!await flushSync())throw Error('저장 후 다시 시도해 주세요.');
   if(Date.now()-lastPresenceAt>40000&&!await refreshWorld(false))throw Error('마을 위치를 다시 확인해 주세요.');
   if(!wrap.isConnected||!ui.modal.open)return;
   const r=await apiRequest('arcade',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({zone:state.zone,op,quantity,elapsed:stop,version:state.inventoryVersion||0})});
   Object.assign(state,{tickets:r.tickets,rings:r.rings,coins:r.coins,inventoryVersion:r.version});
   save(key,JSON.stringify(state));status();prize=r.prize;
   await new Promise(done=>setTimeout(done,Math.max(0,(op==='grab'?1450:op==='capsule'?1160:0)-(performance.now()-playAt))));
   if(!wrap.isConnected||!ui.modal.open)return;
   if(prize){
    note.replaceChildren(ringCard(prize),node('strong',ringName(prize)+(r.duplicate?' · 이미 보유':' 획득!')),action('착용하기',()=>toggleRing(prize)));
    chime(880);
   }else note.textContent=op==='tickets'?quantity+'회 충전 완료! 집게를 내려 보세요.':'아슬아슬하게 놓쳤어요. 인형 가운데를 노려 보세요!';
  }catch(err){
   note.textContent=err.message;
   try{
    const {progress:p}=await apiRequest('me');
    if((p.inventoryVersion||0)>(state.inventoryVersion||0)){
     Object.assign(state,restoreProgress(p));save(key,JSON.stringify(state));status();note.textContent='서버의 최신 잔액과 수집 내역을 불러왔어요.';
    }
   }catch{}
  }finally{
   busy=false;stop=null;kind='';elapsed=390;origin=performance.now()-390;if(wrap.isConnected)render();
  }
 }
 function draw(t){
  if(!ui.modal.open||!wrap.isConnected)return;
  requestAnimationFrame(draw);if(t-lastFrame<30)return;lastFrame=t;
  elapsed=stop??Math.max(0,Math.round(t-origin));
  const {box:b,oval:o,path:p}=toyArt.brush(ctx),edge='#553844',gold='#ffca65',white='#fff9de';
  const dt=Math.max(0,t-playAt);
  ctx.clearRect(0,0,400,216);
  b(2,2,396,212,24,claw?'#74bdbd':'#ed8088',edge,3);
  b(10,10,380,184,18,claw?'#d9f4eb':'#ffdfc9');
  for(let x=26;x<390;x+=25)o(x,204,4,4,(Math.floor(t/450)+x)%2?white:gold,null);
  if(claw){
   b(24,25,352,8,4,'#b1a0b7');b(20,166,360,16,8,'#84d2bf');
   const x=ringRules.rail(elapsed),phase=kind==='grab'?Math.min(1,dt/1300):0;
   const depth=Math.min(1,phase*2.4,(1-phase)*2.4),y=54+depth*64;
   const caught=phase>.48?ringRules.caught(elapsed):-1;
   for(const [j,id] of row.entries()){
    const u=ringRules.centers[j];o(u,162,27,4,'#50887c35',null);
    if(j!==caught)toyArt.toy(ctx,id,u,138,63);
    if(state.rings.includes(id)){ctx.fillStyle=edge;ctx.font='bold 11px sans-serif';ctx.textAlign='center';ctx.fillText('보유',u,178);}
   }
   if(caught>=0)toyArt.toy(ctx,row[caught],x,y+20,63);
   ctx.save();ctx.translate(x,y);
   b(-4,28-y,8,y-25,4,'#bfaec6');b(-19,17-y,38,21,7,gold);
   for(const side of [-1,1]){
    ctx.save();ctx.scale(side,1);ctx.rotate(caught>=0?.32:0);
    p('M0 0 Q-36 5 -25 33 L-18 27 Q-23 12 0 8Z','#94859b');ctx.restore();
   }
   o(0,2,11,10,gold);o(0,2,4,4,white);ctx.restore();
  }else{
   for(let j=0;j<4;j++)toyArt.toy(ctx,pool[j],j%2?335:65,j<2?66:142,66,true);
   ctx.save();ctx.translate(200,183);ctx.scale(1.84,1.84);toyArt.cabinet(ctx,0,0,false,kind==='capsule'?dt*17:t);ctx.restore();
   if(kind==='capsule'){
    const y=136+Math.min(1,dt/850)*25;
    o(219,y,20,20,white);b(199,y,40,18,[0,0,18,18],'#ff97ad');
    if(dt>850&&prize)toyArt.toy(ctx,prize,218,118,81,true);
   }
  }
 }
 render();requestAnimationFrame(draw);
}
