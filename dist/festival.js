'use strict';
const eventRules=[
 '별이 초록 구간에 들어올 때 점프해요. 실수마다 2초가 추가돼요.',
 '같은 그림 두 장을 찾아 여섯 쌍을 완성하세요. 틀린 짝마다 1초가 추가돼요.',
 '시작 후 2초가 지나면 숫자가 사라져요. 감으로 7.00초에 멈추세요. 오차가 작을수록 높은 순위예요.',
 '빛나는 음표 순서를 기억하고 따라 연주해요. 3음부터 5음까지 세 곡에 도전하세요.',
 '덧셈, 뺄셈, 곱셈 다섯 문제를 풀어요. 틀릴 때마다 2초가 추가돼요.',
 '기다리다가 첫눈이 내리면 누르세요. 세 번의 평균 반응 시간으로 겨뤄요. 미리 누르면 1초가 추가돼요.',
 '주문서 순서대로 속을 넣고 구워서 다섯 판을 완성해요. 잘못 넣으면 1초가 추가돼요.',
 '15초 동안 세 길을 옮겨 다니며 유성을 피하세요. 한 번 피할 때마다 별 한 개, 최대 30개예요.'
];
function prettyScore(i,s){
 if(i===2)return '오차 '+(s/100).toFixed(2)+'초';
 if(i===5)return (s/1000).toFixed(3)+'초';
 if(i===7)return (30-s)+'개';
 return (s/1000).toFixed(2)+'초';
}
const postTown=(route,body)=>apiRequest(route,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)});
function openRanking(i=-1){
 show('명예의 전당','원정대 랭킹',estate.winner?'최초 완주자 · '+estate.winner:'기본 이야기의 첫 완주자에게 마을 건축권을 드려요.');
 const tabs=node('div','','fest-tabs'),body=node('section');ui.panel.append(tabs,body);
 function select(idx){
  for(const b of tabs.children)b.setAttribute('aria-pressed',String(+b.dataset.idx===idx));
  const target=node('div');body.replaceChildren(target);
  if(idx===-1)return levelRanking(target);
  target.append(node('h3',festivalHosts[idx]+' · '+routes[idx][8]),node('p',eventRules[idx]));
  if(canTravel(state,idx*6))target.append(action('바로 도전',()=>forestRun(idx)));
  const list=node('ol','','results');target.append(list);
  apiRequest('scores?game='+idx).then(({rows})=>{
   if(!rows.length)list.append(node('p','첫 기록을 남겨 보세요.'));
   for(const r of rows){const li=node('li');li.append(node('b',r.place+'위'),node('span',r.nickname),node('strong',prettyScore(idx,r.score)));if(r.nickname===nickname)li.className='mine';list.append(li);}
  }).catch(e=>list.append(node('p',e.message)));
 }
 for(let n=-1;n<8;n++){const b=action(n<0?'레벨':routes[n][0].split(' ')[0]+' · '+routes[n][8],()=>select(n),'secondary');b.dataset.idx=n;tabs.append(b);}
 select(i);
}
async function finishEvent(i,score,session,detail=''){
 show(routes[i][0]+' · '+festivalHosts[i],routes[i][8],detail);
 const box=node('div','','festival');ui.panel.append(box);box.append(node('strong',prettyScore(i,score),'big-score'),node('p','기록 확인 중…'));
 try{
  const r=await postTown('event',{op:'finish',game:i,score,perfect:detail.startsWith("실수 0회"),token:session});
  const coins=r.coins;
  state.coins+=coins;if(i===0){state.records||={};state.records[0]=r.best/1000;}commit();status();chime(970);
  box.lastChild.textContent='내 최고 '+prettyScore(i,r.best)+' · '+r.rank+'위 · +'+coins+'코인';
 }catch(e){box.lastChild.textContent=e.message;}
 box.append(action('다시 도전',()=>forestRun(i)),action('순위 보기',()=>openRanking(i),'secondary'));
}
function forestRun(i){
 if(!canTravel(state,i*6))return;
 show(routes[i][0]+' · '+festivalHosts[i],routes[i][8],eventRules[i]);
 const area=node('div','','festival'),mascot=node('canvas');mascot.width=134;mascot.height=105;
 mascot.setAttribute('aria-label',festivalHosts[i]);paintedWorld.miniGameCabinet(mascot.getContext('2d'),67,100,0);
 const btn=action('도전 시작',async()=>{
  btn.disabled=true;
  try{
   const {token}=await postTown('event',{op:'start',game:i,actionId:crypto.randomUUID()});
   if(!area.isConnected||!ui.modal.open)return;
   if(!i)return jumpingRun(i,token);
   playFestival(i,token,area);
  }catch(e){btn.disabled=false;area.append(node('p',e.message));}
 });
 area.append(mascot,btn,action('랭킹',()=>openRanking(i),'secondary'));ui.panel.append(area);
}
function playFestival(i,session,area){
 area.replaceChildren();
 const msg=node('strong','','big-score'),hint=node('p'),grid=node('div','','games-grid');
 area.append(msg,hint,grid);
 let over=false,n=0,penalty=0;
 const start=performance.now(),ms=()=>Math.round(performance.now()-start);
 const alive=()=>!over&&area.isConnected&&ui.modal.open;
 function done(score=ms()+penalty,desc=''){if(alive()){over=true;void finishEvent(i,score,session,desc);}}
 const later=(fn,t)=>setTimeout(()=>{if(alive())fn()},t);
 const rand=k=>Math.floor(Math.random()*k);
 const shuffle=a=>{for(let j=a.length-1;j>0;j--){let k=rand(j+1);[a[j],a[k]]=[a[k],a[j]];}return a};
 function pad(text,handler){const b=action(text,()=>{if(alive())handler(b)},'play-pad');grid.append(b);return b;}
 if(i===1){
  grid.style.gridTemplateColumns='repeat(4,1fr)';
  const cards=shuffle(Array.from('🍄🌰🌱🍓🌻🫐'.repeat(2)));let first=null,busy=false;
  msg.textContent='0 / 6';
  cards.forEach(icon=>pad('?',b=>{
   if(busy||b===first||b.disabled)return;b.textContent=icon;
   if(!first){first=b;return;}
   if(first.textContent===icon){b.disabled=first.disabled=true;first=null;chime(720);msg.textContent=++n+' / 6';if(n===6)done();}
   else{busy=true;penalty+=1000;hint.textContent='추가 시간 '+penalty/1000+'초';later(()=>{first.textContent=b.textContent='?';first=null;busy=false},550);}
  }));
 }else if(i===2){
  grid.style.gridTemplateColumns='1fr';
  function tick(){if(!alive())return;msg.textContent=ms()<2000?(ms()/1000).toFixed(2)+'초':'?.??초';requestAnimationFrame(tick)}
  const stop=pad('멈추기',()=>{const cs=Math.round(ms()/10);if(cs>1400||cs<100){over=true;show(routes[i][0]+' · '+festivalHosts[i],routes[i][8],'1초부터 14초 사이에 멈춰야 기록이 남아요.');ui.panel.append(action('다시 도전',()=>forestRun(i)));return;}done(Math.abs(cs-700),'멈춘 시각 '+(cs/100).toFixed(2)+'초');});
  hint.textContent='버튼 또는 스페이스로 멈춰요';stop.focus();tick();
 }else if(i===3){
  grid.style.gridTemplateColumns='repeat(4,1fr)';
  let song=[],cursor=0,listen=true;
  const keys=['도','미','솔','시'].map((name,k)=>pad(name,b=>{
   if(listen)return;chime([262,330,392,494][k]);
   if(song[cursor]!==k){penalty+=1000;hint.textContent='다시 들어 봐요 · +1초';play();return;}
   if(++cursor===song.length){if(++n===3)return done();round();}
   else hint.textContent=cursor+'음 성공';
  }));
  function play(){listen=true;cursor=0;msg.textContent='잘 들어 봐요';song.forEach((k,j)=>later(()=>{keys[k].classList.add('lit');chime([262,330,392,494][k]);later(()=>keys[k].classList.remove('lit'),330)},400+j*550));later(()=>{listen=false;msg.textContent='따라 연주해요'},400+song.length*550);}
  function round(){song=Array.from({length:n+3},()=>rand(4));hint.textContent=(n+1)+' / 3곡';play();}round();
 }else if(i===4){
  function problem(){
   grid.replaceChildren();const a=rand(9)+5,b=rand(5)+2,k=rand(3),v=[a+b,a-b,a*b][k];
   msg.textContent=a+' '+['+','−','×'][k]+' '+b+' = ?';hint.textContent=(n+1)+' / 5문제';
   for(const x of shuffle([v,v+1+rand(3),v-1-rand(2)]))pad(x,b=>{if(x===v){chime(640);if(++n===5)done();else problem();}else{b.disabled=true;penalty+=2000;hint.textContent='다시 계산해요 · +2초'}});
  }problem();
 }else if(i===5){
  grid.style.gridTemplateColumns='1fr';let ready=0,total=0,early=false;
  const bell=pad('기다려요',b=>{
   if(!ready){if(!early){penalty+=1000;early=true;hint.textContent='조금 빨랐어요 · +1초';}return;}
   const response=Math.max(80,ms()-ready);total+=response;chime(880);hint.textContent=prettyScore(5,response);
   if(++n===3)return done(Math.round(total/3)+penalty);wait();
  });
  function wait(){early=false;ready=0;msg.textContent=(n+1)+' / 3';bell.classList.remove('lit');bell.textContent='기다려요';later(()=>{bell.classList.add('lit');bell.textContent='❄ 첫눈이다!';ready=ms()},950+rand(2100));}wait();
 }else if(i===6){
  const flavors=['팥','슈크림','치즈'];let order=[],batch=[];
  function orderNext(){order=Array.from({length:2+rand(2)},()=>rand(3));batch=[];msg.textContent=order.map(x=>flavors[x]).join(' · ');hint.textContent=(n+1)+' / 5판 · 속을 골라요';}
  flavors.forEach((f,k)=>pad(f,()=>{if(batch.length<order.length)batch.push(k);hint.textContent='틀 안에 '+batch.map(x=>flavors[x]).join(' · ');}));
  const bake=pad('노릇하게 굽기',()=>{if(order.join()===batch.join()){chime(750);if(++n===5)done();else orderNext();}else{batch=[];penalty+=1000;hint.textContent='주문과 달라요 · 다시 넣기 +1초';}});bake.style.gridColumn='1/-1';orderNext();
 }else{
  const field=node('canvas');field.width=450;field.height=225;field.className='meteor';area.insertBefore(field,grid);
  const c=field.getContext('2d'),lanes=Array.from({length:30},()=>rand(3));let lane=1,hits=0,impact=null,finishAt=null;
  ['왼쪽','가운데','오른쪽'].forEach((v,k)=>pad(v,()=>lane=k));
  function move(e){if(!alive())return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();lane=Math.max(0,Math.min(2,lane+(e.key==='ArrowLeft'?-1:1)));}}
  window.addEventListener('keydown',move);
  function step(){
   const t=ms();if(!alive()){window.removeEventListener('keydown',move);return;}
   while(n<30&&t>=1000+n*500){
    const missed=lanes[n]===lane;
    if(missed){hits++;chime(180);}
    impact={at:t,x:75+150*lane,missed};n++;
   }
   if(n===30&&finishAt===null)finishAt=t+660;
   if(finishAt!==null&&t>=finishAt){window.removeEventListener('keydown',move);return done(hits,'획득 별 '+(30-hits)+'개 · 피격 '+hits+'회');}
   const recent=impact&&t-impact.at<640;
   msg.textContent=(n-hits)+' / 30';
   hint.textContent=(recent&&impact.missed?'피격! 별 1개 놓쳤어요 · ':'')+'피격 '+hits+'회 · '+Math.max(0,Math.ceil((15500-t)/1000))+'초';
   c.fillStyle='#303257';c.fillRect(0,0,450,225);c.fillStyle='#474974';c.fillRect(150,0,150,225);
   c.textAlign='center';c.font='bold 35px system-ui';c.fillStyle='#ffda7b';
   for(let k=n;k<Math.min(n+3,30);k++)c.fillText('★',75+150*lanes[k],190-(1000+k*500-t)*.19);
   const age=impact?t-impact.at:Infinity;
   if(impact?.missed&&age<220){c.fillStyle='rgba(246,91,111,'+(.2*(1-age/220))+')';c.fillRect(0,0,450,225);}
   c.save();const shake=impact?.missed&&age<300?Math.sin(age*.07)*5*(1-age/300):0;
   paintedWorld.trailHero(c,75+150*lane+shake,219,state,t);c.restore();
   if(impact&&age<640){
    const u=age/640,color=impact.missed?'#ff6f88':'#ffe58d';
    c.save();c.globalAlpha=Math.min(1,(1-u)*2.2);
    for(let p=0;p<8;p++){const a=p*Math.PI/4,r=10+u*42;c.fillStyle=color;c.beginPath();c.ellipse(impact.x+Math.cos(a)*r,179+Math.sin(a)*r*.7,3+2*(1-u),2.3,0,0,Math.PI*2);c.fill();}
    c.font='900 28px system-ui';c.lineWidth=5;c.strokeStyle='#3a294d';c.fillStyle=color;c.textAlign='center';
    const text=impact.missed?'-1':'+1',y=145-38*u;
    c.strokeText(text,impact.x,y);c.fillText(text,impact.x,y);c.restore();
   }
   requestAnimationFrame(step);
  }step();
 }
}
