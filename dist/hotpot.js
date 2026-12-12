'use strict';

function hotTools(c){
 const brown='#663728';
 function box(x,y,w,h,r,col,edge=brown,lw=2){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=col;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=lw;c.stroke();}}
 function oval(x,y,a,b,col,edge='',lw=2,angle=0){c.beginPath();c.ellipse(x,y,a,b,angle,0,7);c.fillStyle=col;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=lw;c.stroke();}}
 function path(d,col,edge='',w=2){const p=new Path2D(d);if(col){c.fillStyle=col;c.fill(p);}if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke(p);}}
 function text(s,x,y,size,col='#fff5d8'){c.fillStyle=col;c.font='900 '+size+'px system-ui,sans-serif';c.textAlign='center';c.fillText(s,x,y,size<=12?141:280);}
 function lantern(x,y,k){
  c.save();c.translate(x,y);c.scale(k,k);box(-1,-38,2,32,1,brown,null);
  box(-2,16,4,15,2,'#ffbc50',null);box(-8,-21,16,42,2,'#ffca76');
  oval(0,0,18,17,'#e64735',brown);oval(0,0,11,17,'#ff7450','#c93826',1.6);
  oval(-4,-4,3,7,'#ffd393');box(-15,7,30,2,1,'#ffcf76',null);c.restore();
 }
 c.lineCap=c.lineJoin='round';return {box,oval,path,text,lantern};
}
function hotStore(c,x,y,t){
 c.save();c.translate(x,y);c.scale(.8,.72);
 const {box,oval,path,text,lantern}=hotTools(c);
 oval(0,-1,102,9,'#54352535');
 box(-84,-116,168,114,6,'#ffd68c','#683429',4);
 for(const a of [-72,37]){
  box(a,-77,35,62,3,'#ffefae');box(a+15,-76,4,60,0,'#a84e35',null);
  box(a,-48,35,5,0,'#aa5539',null);
 }
 box(-28,-82,56,82,10,'#703333');box(-22,-71,44,68,6,'#ffae5b');
 for(let i=-2;i<=2;i++){box(i*32-15,-108,31,37,7,'#bc3e2c');oval(i*32,-84,5,5,'#ffcb71');}
 path('M-66 -149 H66 Q77 -117 103 -122 Q92 -97 0 -104 Q-92 -97 -103 -122 Q-77 -117 -66 -149Z','#38645d','#472e2c',4);
 for(let i=-4;i<=4;i++)path('M'+(i*14)+' -144 l'+(i*6)+' 31',null,'#769886',3);
 box(-63,-141,126,38,9,'#922f23','#ffc870',3);text('훠궈어때',0,-115,21);
 for(const a of [-80,80])lantern(a,-87,.79);
 box(-35,-7,70,8,3,'#e8a56d');
 oval(0,-159,28,10,'#ffda84','#50372d',3);
 path('M-28 -159 Q-23 -128 0 -135 Q23 -128 28 -159 Q0 -147 -28 -159Z','#c13a28','#50372d',3);
 oval(0,-160,22,6,'#e54f2b');
 for(let j=-1;j<=1;j++){c.save();c.translate(j*10,-170+Math.sin(t/335+j)*3);path('M0 0 Q6 -5 0 -10 T0 -21',null,'#fffce5',4);c.restore();}
 c.restore();
}
function hotBite(c,d,x,y,k=1){
 const {oval,box,path}=hotTools(c),kind=hotMenu.dishes[d][2];
 c.save();c.translate(x,y);c.scale(k,k);
 if(d<5){
  c.rotate(-.35);
  for(const a of [-6,4]){
   c.save();c.translate(a,a*.4);
   path('M-10 -10 Q-3 -15 10 -10 L9 9 Q3 13 -10 9Z',['#d94b46','#c54334','#ef8273','#e76a58','#f4b064'][d],'#8c4535',1.5);
   path('M-8 -6 Q1 -3 8 -7 M-9 2 Q1 6 8 2',null,'#ffe5c9',3);
   oval(0,9,9,3,'#fff0ce','#a64d3a',1.2);oval(0,9,5,1.5,'#de7054');c.restore();
  }
 }else if(d<10){
  for(let i=0;i<4;i++){
   c.save();c.rotate(i*.55);const col=['#f5c88b','#ffcb33','#fff2cb','#fff8e5','#ffc64e'][d-5];
   const strand=kind==='stick'?'M-10 -6 Q-3 2 12 -8':'M-13 6 C-17 -18 17 -18 12 2 S-3 11 -4 1';
   path(strand,null,'#b87b32',kind==='stick'?8:5);path(strand,null,col,kind==='stick'?6:3);c.restore();
  }
 }else if(d===10||d===11){
  for(let i=-1;i<=1;i++){c.save();c.rotate(i*.66);oval(0,-5,8,12,d===10?'#52aa54':'#b7d752','#387348',1.4);path('M0 -7 L0 11',null,'#eff7c1',5);c.restore();}
 }else if(kind==='lotus'){
  oval(0,0,15,14,'#ffe7be','#b57750');for(let i=0;i<7;i++)oval(9*Math.cos(i*.9),9*Math.sin(i*.9),2.5,3,'#b77b55');
 }else if(kind==='enoki'){
  for(let i=-2;i<=2;i++){c.save();c.rotate(i*.35);box(-2,-12,4,25,2,'#fff4ce','#c89856',1);oval(0,-12,4,4,'#ffefbc','#ac7945',1);c.restore();}
 }else if(kind==='cap'){
  oval(0,0,15,13,'#985238','#60382a');path('M-10 0 L10 0 M-6 -7 L6 7 M6 -7 L-6 7',null,'#ffe8bb',3);
 }else if(kind==='shrimp'){
  path('M-9 8 C-22 -16 17 -20 11 1 Q8 12 -2 7',null,'#f58559',10);path('M-14 -3 L-6 -1 M-3 -14 L0 -6 M13 -6 L7 -4',null,'#ffebc4',3);
 }else if(kind==='fish'){
  for(let j=0;j<6;j++)oval(Math.cos(j*1.05)*8,Math.sin(j*1.05)*8,7,7,'#fff6d8');
  path('M0 0 q4 4 5 -1 q0 -7 -7 -5 q-9 3 -2 12',null,'#f67783',3);
 }else{
  for(const a of [-6,6]){c.save();c.translate(a,0);c.rotate(.35);box(-7,-10,14,21,d===15?7:3,d===16?'#f7b648':'#ffe9cb','#b36236',1.5);oval(0,-5,4,2,'#fffadc');c.restore();}
 }
 c.restore();
}
// In the 96px portrait the lower lip is at (+3, +21). Anchor the rim there.
function bitePose(q){
 const u=Math.min(1,q/.34), travel=u*u*(3-2*u);
 const chew=q>=.38&&q<.78;
 const expression=q<.22?undefined:q<.26?'taste':q<.36?'bite':q<.38?'taste':
  chew?(Math.floor((q-.38)*15)%2?'munch':'puff'):q<.96?'yummy':undefined;
 return {travel,expression,size:(1-.55*travel)*Math.max(0,1-Math.max(0,q-.30)/.06)};
}
function teaPose(q){
 const ease=(a,b)=>{const u=Math.max(0,Math.min(1,(q-a)/(b-a)));return u*u*(3-2*u);};
 const lift=ease(.06,.39)-ease(.61,.95);
 const sip=ease(.36,.46)-ease(.54,.65);
 return {lift,sip,alpha:ease(0,.09)-ease(.91,1),rim:30-6*lift-2*sip,tilt:.095*sip};
}
function hotSip(c,x,y,q,dir){
 const {oval,path}=hotTools(c),{lift,alpha,rim,tilt}=teaPose(q);
 c.save();c.globalAlpha*=alpha;
 c.translate(x+3+dir*(40-38*lift),y+rim);
 c.scale(dir,1);c.rotate(-tilt);
 // A shallow teacup held in both paws, with steam drifting away from the face.
 path('M-11 3 Q-10 16 0 16 Q10 16 11 3Z','#79bfaa','#5b4035',1.7);
 oval(0,3,11,3,'#fff6d7','#5b4035',1.5);
 oval(0,3,8,1.8,'#b47b34');
 path('M-4 8 Q0 8 0 13 Q-4 12 -4 8 M0 13 Q0 8 4 8 Q4 12 0 13','#fffbe1');
 for(const side of [-1,1])oval(side*10,11,4.3,4,'#fff1cd','#72452e',1.4);
 c.globalAlpha*=.65*(1-lift);
 c.translate(7,-1);c.rotate(.13*Math.sin(q*16));
 path('M0 0 q5 -4 2 -8 t3 -8',null,'#fffaf0',1.8);
 c.restore();
}
function hotDining(c,soups,food,t,clock,part,emptyCount=1){
 const {box,oval,path,text}=hotTools(c);
 for(const x of [-1,1])box(x*131-24,-22,48,44,12,'#ffbd5c','#643b2a',5);
 oval(0,7,137,137,'#95462c','#573426',5);
 oval(0,0,137,137,'#ffe4aa','#683a28',4);oval(0,0,126,126,'#715244');
 const count=soups.length||emptyCount;
 for(let i=0;i<count;i++){
  const x=count===1?0:i%2===0?-56:56,y=count!==4?0:i<2?-55:55;
  c.save();c.beginPath();c.arc(0,0,122,0,Math.PI*2);c.clip();
  if(count!==1){c.beginPath();c.rect(x<0?-124:3,count===2?-124:y<0?-124:3,121,count===2?248:121);c.clip();}
  const soup=hotMenu.soups[soups[i]];
  box(-125,-125,250,250,0,soup?.[1]||'#cbd3d2',null);
  if(!soup){
   oval(0,0,113,113,'#e4e9e6','#aab9bc',3);
   path('M-98 -24 Q-84 -83 -23 -98 M23 98 Q84 83 98 24',null,'#ffffffcc',6);
   if(part!==-1)text(count===1?'빈 냄비':(i+1)+'번 칸',x,y+6,18,'#59666c');
  }else{
   for(let j=0;j<48;j++){
    const a=Math.cos(j*9)*((j*43)%123),b=Math.sin(j*9)*((j*43)%123);
    oval(a,b,1.6+j%4,1.6+j%4,'#ffe09860','#fffac878',1);
   }
   for(let j=0;j<13;j++){
    const a=x+Math.sin(32*j+t/4000)*49,b=y+Math.cos(71*j+t/3500)*48;
    oval(a,b,4+3*Math.sin(j+t/210),3,'#fff4b172','#fff6c385',1.2);

   }
   const items=food.filter(f=>f.part===i);
   items.forEach((v,j)=>{
    const u=x+(j%2?21:-21),b=y+(j<2?-20:21)+3*Math.sin(t/550+j);
    hotBite(c,v.dish,u,b,clock<v.ready?.85:1.14);
   });
   if(!items.length)text(soup[0],x,y+5,15,[1,4].includes(soups[i])?'#81432c':'#fff8d9');
  }
  if(part===i&&count>1){c.strokeStyle='#ffdf6c';c.lineWidth=9;c.beginPath();c.arc(0,0,121,0,7);c.stroke();}
  c.restore();
 }
 if(soups.length){
  for(let j=0;j<5;j++){
   const q=(t/2300+j*.26)%1;c.save();c.translate(-72+j*35,-65-q*94);
   c.globalAlpha=Math.sin(q*Math.PI)*.6;path('M0 0 Q12 -13 0 -24 T0 -49',null,'#fffce8',6);c.restore();
  }
 }
}
function hotRoom(c,t){
 const {box,oval,path,text,lantern}=hotTools(c);
 box(0,0,720,470,0,'#ffcc8d',null);
 for(let i=0;i<12;i++){
  box(i*62,0,61,160,0,'#dc8957','#c57948',1);
  box(0,117+i*32,720,32,0,i%2?'#f4bd80':'#f4b579','#d79054',1);
  for(let j=0;j<5;j++)box(j*155+i%2*72,117+i*32,1,32,0,'#d79054',null);
 }
 for(const x of [58,483]){
  box(x,4,179,97,12,'#fff2b9','#79412f',6);
  oval(x+103,36,19,19,'#ff995c');
  for(let i=0;i<5;i++)oval(x+25+i*32,73,24,18+Math.sin(i)*9,i%2?'#97b67d':'#628b72');
  box(x,71,179,29,4,'#a6be81',null);
  for(let j=0;j<5;j++)box(x+j*44,3,4,96,1,'#79412f',null);
  box(x,59,179,4,0,'#79412f',null);box(x-9,96,198,9,4,'#99442d');
 }
 box(0,0,720,14,1,'#70392d',null);box(0,110,720,10,1,'#70392d',null);
 for(const x of [28,264,456,692])lantern(x,51+Math.sin(t/800+x)*3,1.35);
 box(295,29,130,55,9,'#923627','#ffda8e',4);text('훠궈어때',360,66,25);
}
function openHotpot(){
 if(ui.modal.open)return;
 resetKeys();
 const modal=ui.modal,panel=ui.panel;
 modal.classList.remove('map-modal','photo-modal');modal.classList.add('hot-modal');
 const title=node('h2','훠궈어때'),balance=node('b','','hp-balance'),top=node('div','','hp-top');
 top.append(title,balance);
 const msg=node('div','따끈한 냄비를 준비하고 있어요.','hp-message'),wrap=node('div','','hp-wrap');
 msg.setAttribute('role','status');panel.replaceChildren(top,wrap,msg);modal.showModal();hints();
 const {soups,dishes,groups}=hotMenu;
 let tables=[],table=null,selection=[0,1],part=0,tab=0,busy=false,closed=false,offset=0,signature='',last=0;
 const portraits=new Map(),clock=()=>Date.now()+offset;
 const post=data=>apiRequest('hotpot',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(data),keepalive:true});
 function portrait(c,seat,x,y,r,expression){
  const {oval,text}=hotTools(c);
  oval(x,y,r,r,'#fff1c4','#743c2a',3);
  if(!seat){text('+',x,y+6,19,'#b56840');return;}
  const portraitKey=JSON.stringify([seat.name,seat.animal,seat.equipped,expression]);
  if(!portraits.has(portraitKey)){
   const canvas=node('canvas');canvas.width=canvas.height=112;paintedWorld.portrait(canvas,seat.animal,seat.equipped,expression);portraits.set(portraitKey,canvas);
  }
  c.save();c.beginPath();c.arc(x,y,r-1,0,7);c.clip();c.drawImage(portraits.get(portraitKey),x-r,y-r,r*2,r*2);c.restore();
 }
 const frame=node('div','','hp-frame'),canvas=node('canvas'),side=node('div','','hp-side'),hud=node('div','','hp-hud'),under=node('div','','hp-under'),scene=node('div','','hp-scene');
 canvas.width=1440;canvas.height=940;canvas.setAttribute('aria-label','훠궈어때 식당');canvas.setAttribute('role','img');
 const c=canvas.getContext('2d');c.scale(2,2);
 const history=node('details','','hp-history'),summary=node('summary'),orders=node('ol');
 history.append(summary,orders);history.hidden=true;
 function showOrders(){
  const entries=table?.orders||[];
  history.hidden=!table;
  if(!table){history.open=false;return;}
  const label=entries[0]?.label||'아직 주문이 없어요.';
  summary.textContent='주문 내역 · '+label;
  orders.replaceChildren(...entries.map(entry=>node('li',entry.label+(entry.cost?' · '+entry.cost+'코인':''))));
 }
 const chat=node('form','','hp-chat'),draft=node('input'),submit=node('button','보내기','hp-btn');
 chat.hidden=true;draft.maxLength=20;draft.placeholder='이 테이블에만 한마디 · 20자';
 draft.setAttribute('aria-label','같은 테이블에 메시지 보내기');draft.autocomplete='off';
 draft.enterKeyHint='send';submit.type='submit';chat.append(draft,submit);
 const bubbles=Array.from({length:4},()=>{
  const el=node('div','','hp-speech');el.hidden=true;el.setAttribute('role','status');return el;
 });
 function syncSpeech(){
  bubbles.forEach((el,i)=>{
   const guest=table?.seats[i],speech=guest?.speech;
   if(!speech||speech.until<=clock()){el.hidden=true;el.textContent='';return;}
   el.classList.toggle('mine',guest.me);
   el.setAttribute('aria-label',guest.name+' '+speech.text);
   if(el.textContent!==speech.text)el.textContent=speech.text;
   el.hidden=false;
  });
 }
 draft.addEventListener('keydown',e=>{
  if(e.isComposing||e.keyCode===229)return;
  if(e.key==='Escape'){e.stopPropagation();e.preventDefault();draft.blur();}
 });
 chat.addEventListener('submit',e=>{
  e.preventDefault();
  const text=draft.value.trim();
  if(table&&text)void send('say',{text});
 });
 frame.append(canvas,hud,...bubbles);scene.append(frame,chat,under,history);wrap.append(scene,side);
 const pos=i=>[120+i%3*240,196+Math.floor(i/3)*177];
 function draw(t){
  if(closed||!modal.open||!wrap.isConnected)return;
  requestAnimationFrame(draw);
  if(t-last<45)return;last=t;
  const {oval,box,text,path}=hotTools(c);
  hotRoom(c,t);
  if(!table){
   tables.forEach((r,i)=>{
    const [x,y]=pos(i);
    oval(x,y+11,101,57,'#95462155');
    box(x-88,y-43,176,99,29,'#9b4830','#7f412c',3);
    box(x-88,y-48,176,94,29,'#f9d299','#773928',3);
    c.save();c.translate(x,y);c.scale(.31,.31);hotDining(c,r.soups,[],t,clock(),-1);c.restore();
    for(let j=0;j<4;j++)portrait(c,r.seats[j],x+(j%2?68:-68),y+(j<2?-31:31),23);
   });
   return;
  }
  oval(360,298,331,178,'#a95132','#773825',4);
  oval(360,285,330,175,'#ffd597','#8e492c',4);
  oval(360,285,301,155,'#f8bf7d','#e5995b',3);
  // Condiments appear only with an ingredient order.
  for(const sign of [-1,1]){
   c.save();c.translate(360+sign*222,265);c.scale(sign,1);
   if(table.food.length){
    oval(-35,0,23,20,'#fff8d9','#984c29',2);oval(-35,0,17,14,'#a53b22');
   for(let i=0;i<7;i++)oval(-35+Math.sin(i*2)*10,Math.cos(i*3)*8,3,2,i%2?'#ffdf88':'#8eba45');
   }
   path('M40 -17 L73 47 M47 -21 L80 44',null,'#88402a',5);
   path('M40 -17 L47 -3 M47 -21 L54 -7',null,'#ea6440',5);
   c.restore();
  }
  const emptyCount=table.seats[0]?.me?selection.length:1;
  c.save();c.translate(360,274);c.scale(1.12,1.12);hotDining(c,table.soups,table.food,t,clock(),part,emptyCount);c.restore();
  for(let i=0;i<4;i++){
   const x=i%2?587:133,y=i<2?167:338,a=table.seats[i];
   const e=table.event,q=e?(clock()-e.at)/4000:2,eating=a&&a.name===e?.name&&q>=0&&q<1;
   const drinking=eating&&e.dish===-1;
   const bite=eating&&!drinking?bitePose(q):null;
   portrait(c,a,x,y,48,drinking&&q>.37&&q<.63?'sleepy':bite?.expression);
   box(x-78,y+48,156,31,14,a?.me?'#366554':a?'#8c3e27':'#ac7956',null);
   text(a?(a.me?'나 · ':'')+a.name:'빈자리',x,y+69,(a?.name.length||0)>7?12:17);
   if(drinking)hotSip(c,x,y,q,i%2?-1:1);
   else if(eating){
    const {travel:v,size}=bite;
    c.save();
    if(size>0){
     const dir=i%2?-1:1;
     c.translate(360+(x+3-360)*v,274+(y+21-274)*v-24*Math.sin(v*Math.PI));
     c.scale(dir,1);
     c.globalAlpha=Math.min(1,size*4);
     path('M4 -2 L63 -16 M4 3 L63 -5',null,'#6a3426',3);
     hotBite(c,e.dish,0,0,size);
    }else if(q>.69){
     c.globalAlpha=Math.sin(Math.PI*(q-.69)/.31);
     text('♥',x+(i%2?-40:40),y-24-75*(q-.69),25,'#e43247');
    }
    c.restore();
   }
  }
 }
 function btn(label,fn,on=false){
  const b=action(label,fn,'hp-btn');if(on)b.classList.add('chosen');return b;
 }
 function row(...children){const el=node('div','','hp-row');el.append(...children);return el;}
 function paint(force=false){
  balance.textContent=state.coins+' 코인';
  const keyNow=JSON.stringify([state.coins,(table?[table]:tables).map(v=>[v.id,v.seats.map(a=>a.name),v.soups]),table?.id,table?.food?.map(f=>[f.key,f.left,clock()>=f.ready])]);
  if(!force&&keyNow===signature)return;signature=keyNow;
  const scroll=side.scrollTop;
  hud.replaceChildren();side.replaceChildren();under.replaceChildren();
  if(!table){
   title.textContent='훠궈어때';under.append(node('strong','입장 무료 · 테이블당 1~4인'),node('span','빈자리나 테이블 번호를 눌러 앉으세요.'));
   side.append(node('h3','오늘의 자리'),node('p','어느 마을에서 오든 같은 식당에서 만나요.'));
   tables.forEach((r,i)=>{
    const [x,y]=pos(i),sit=()=>send('join',{id:r.id});
    const b=btn((i+1)+'번 · '+r.seats.length+'/4',sit);
    b.classList.add('hp-seat');b.style.left=x/7.2+'%';b.style.top=(y+78)/4.7+'%';
    b.disabled=r.seats.length===4;hud.append(b);
    const names=r.seats.map(a=>a.name).join(', ');
    const item=btn((i+1)+'번　'+(names||'빈 테이블'),sit);
    item.classList.add('hp-table');item.append(node('small',b.disabled?'만석':names?'합석':'앉기'));item.disabled=b.disabled;side.append(item);
   });
   side.append(node('p','냄비 무료 · 육수 한 칸 1코인 · 재료 한 접시 1~3코인'));
   return;
  }
  title.textContent='훠궈어때 · '+table.id+'번 테이블';
  under.append(row(btn('따뜻한 차 · 무료',()=>send('tea')),btn('자리에서 일어나기',()=>send('leave'))));
  const order=(label,cost,fn)=>{
   const b=btn(label+' · '+cost+'코인',fn);b.classList.add('hp-order');b.disabled=state.coins<cost;
   side.append(b);if(b.disabled)side.append(node('p','코인이 부족해요. 차는 무료예요.'));
  };
  if(!table.soups.length){
   if(!table.seats[0].me){
    side.append(node('h3','육수를 기다려요'),node('p',table.seats[0].name+'님이 냄비를 고르고 있어요. 함께 차 한잔할까요?'));return;
   }
   side.append(node('h3','냄비 고르기'),row(...[1,2,4].map(n=>btn(n+'구',()=>{selection=[0,1,2,3].slice(0,n);part=0;paint(true);},selection.length===n))),node('h3','칸마다 육수 선택'));
   selection.forEach((v,i)=>{
    const select=node('select');select.setAttribute('aria-label',(i+1)+'번 칸 육수');
    soups.forEach(([name],j)=>select.add(new Option(name,j,false,j===v)));
    select.onchange=()=>{selection[i]=+select.value;part=i;};
    const line=row(node('b',selection.length===1?'한 냄비':selection.length===2?['왼쪽','오른쪽'][i]:['왼쪽 위','오른쪽 위','왼쪽 아래','오른쪽 아래'][i]),select);
    side.append(line);
   });
   side.append(node('p','주문하면 빈 냄비에 육수가 담겨요. 한 칸에 1코인입니다. 주문한 냄비는 마지막 손님이 나갈 때까지 유지돼요.'));
   order('육수 주문',selection.length,()=>send('pot',{soups:selection}));return;
  }
  const parts=table.soups;
  side.append(node('h3','재료 넣을 칸'),row(...parts.map((v,i)=>btn((i+1)+' '+soups[v][0],()=>{part=i;paint(true);},i===part))));
  side.append(node('h3','메뉴판'),row(...groups.map((name,i)=>btn(name,()=>{tab=i;paint(true);},tab===i))));
  const full=table.food.filter(f=>f.part===part).length>=4;
  dishes.slice(tab*5,tab*5+5).forEach(([name,cost],j)=>{
   const d=tab*5+j,b=btn(name,()=>send('add',{dish:d,part}));
   const pic=node('canvas');pic.width=pic.height=80;hotBite(pic.getContext('2d'),d,40,40,1.9);
   b.classList.add('hp-dish');b.prepend(pic);b.append(node('small',cost+'코인'));b.disabled=full||cost>state.coins;side.append(b);
  });
  side.append(node('p',full?'이 칸은 가득 찼어요. 다른 칸을 고르거나 먼저 드세요.':'누르면 내 코인으로 바로 주문해요. 한 접시는 네 입, 한 칸에 최대 네 접시예요.'));
  const bites=node('div','','hp-bites');
  under.prepend(bites);
  if(!table.food.length)bites.append(node('span','메뉴에서 재료를 골라 넣으면 4초 뒤에 먹을 수 있어요.'));
  for(const f of table.food){
   const ready=clock()>=f.ready;
   const b=btn((f.part+1)+'번 칸 '+dishes[f.dish][0]+' · '+(ready?'한입 먹기 ×'+f.left:'익는 중'),()=>send('eat',{key:f.key}),ready);
   b.disabled=!ready;bites.append(b);
  }
  side.scrollTop=scroll;
 }
 function hold(e){e.preventDefault();}
 async function send(op,params={}){
  if(closed)return;
  if(busy){if(op!=='poll'&&op!=='list')msg.textContent='테이블을 확인하고 있어요. 잠시 뒤 다시 눌러 주세요.';return;}
  busy=true;
  const paying=op==='pot'||op==='add';
  if(paying){ui.close.disabled=true;modal.addEventListener('cancel',hold);}
  if(!['poll','list','say'].includes(op))wrap.inert=true;
  const id=params.id||table?.id;
  try{
   const data=await post({op,id,...(['eat','tea'].includes(op)?{actionId:crypto.randomUUID()}:{}),version:state.inventoryVersion||0,...params});
   if(closed){if(op==='join')void post({op:'leave',id}).catch(()=>{});return;}
   offset=data.time-Date.now();tables=data.tables;
   const prior=table?.id;table=tables.find(v=>v.seats.some(a=>a.me));
   if(table?.id!==prior){draft.value='';chat.hidden=!table;part=tab=0;selection=[0,1];modal.scrollTop=side.scrollTop=0;}
   if(op==='say'&&draft.value.trim()===params.text)draft.value='';
   syncSpeech();
   if(table?.soups.length&&part>=table.soups.length)part=0;
   if(data.version!==(state.inventoryVersion||0)){
    if(paying){state.inventoryVersion=data.version;state.coins=data.coins;}
    else{
     const fresh=await apiRequest('me');
     if(closed)return;
     Object.assign(state,restoreProgress(fresh.progress));
    }
    save(key,JSON.stringify(state));status();
   }
   showOrders();paint();
   if(!['poll','list','say'].includes(op))chime(op==='eat'?830:540);
   if(op!=='poll'||table?.note!==msg.dataset.last)msg.textContent=table?.note||'마지막 손님이 일어나면 테이블이 정리돼요.';
   msg.dataset.last=table?.note||'';
  }catch(err){msg.textContent=err.message;}
  finally{busy=false;wrap.inert=false;ui.close.disabled=false;modal.removeEventListener("cancel",hold);}
 }
 let timer,refresh;
 async function start(){
  if(!await flushSync()){
   msg.textContent='진행을 저장하지 못했어요. 다시 입장해 주세요.';return;
  }
  if(closed)return;
  requestAnimationFrame(draw);await send('list');
  if(closed)return;
  timer=setInterval(()=>{if(!document.hidden)send(table?'poll':'list');},3000);
  refresh=setInterval(()=>{if(table){syncSpeech();if(!busy)paint();}},450);
 }
 const exitDining=()=>{if(modal.open)modal.close();cleanup();};
 function cleanup(){
  if(closed)return;
  window.removeEventListener('pagehide',exitDining);
  closed=true;clearInterval(timer);clearInterval(refresh);modal.classList.remove('hot-modal');
  if(table)void post({op:'leave',id:table.id}).catch(()=>{});
 }
 window.addEventListener('pagehide',exitDining);
 modal.addEventListener('close',cleanup,{once:true});
 void start();
}
