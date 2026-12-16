'use strict';
const cv=document.getElementById('world'), ctx=cv.getContext('2d'), ui=Object.fromEntries(['map','quests','shop','special-shop','equipment','board','friends','chat-toggle','chat-close','chat-panel','chat-title','chat-presence','chat-messages','chat-form','chat-input','chat-error','room-chat-tab','global-chat-tab','friend-chat-tab','friend-choice','friend-select','coin','avatar','skill-select','attack','skill-tip','modal','panel','close','near','toast','level','rank','xp','health','area','objective','jump','talk'].map(k=>[k,document.getElementById(k)]));
const key='momo-quest-rpg-v1';
function read(k){try{return localStorage.getItem(k);}catch{return null;}}
function save(k,v){try{localStorage.setItem(k,v);return true;}catch{return false;}}
function restore(){try{return restoreProgress(JSON.parse(read(key)));}catch{return fresh();}}
const state=restore(), active=()=>zones[state.zone], px={x:103,y:GROUND,vy:0,on:true,face:1,hp:3,hurt:0,attackUntil:0,attackKind:'tap'};

let signedIn=false,nickname='',syncTimer=null,syncChain=Promise.resolve(),peers=[],pollStarted=false,chatMode='room',friendId='',lastRoomMessageId=0,lastPresenceAt=0,lastPresenceX=0,lastFloor=1;
let roomSince=Date.now()-6000,estateChecked=0,lastFriendMessageId=0;
const bubbles=new Map(),bubbleSeen=new Map();
let repaintWardrobe=null;
window.addEventListener('momo-outfit-art-ready',()=>repaintWardrobe?.());
const pendingSolo=[],pendingPickups=[],pendingAttempts=[];
async function recordAttempt(id,out,started,error=false){
 const line=out.trim().split(/\r?\n/).at(-1).trim();
 const value=line&&Number.isFinite(Number(line))?Number(line):
  Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(line))),n=>n.toString(16).padStart(2,'0')).join('');
 pendingAttempts.push({id,value,error,ms:Math.round(performance.now()-started),uid:crypto.randomUUID()});
 queueSync();
}
function queueSync(){
 if(!signedIn)return;
 clearTimeout(syncTimer);syncTimer=setTimeout(()=>{syncTimer=null;void flushSync();},450);
}
function flushSync(){
 if(syncTimer){clearTimeout(syncTimer);syncTimer=null;}
 if(!signedIn)return syncChain;
 const snapshot=JSON.parse(JSON.stringify(state));
 const pendingIds=new Set([...pendingPickups,...pendingAttempts,...pendingSolo]);
 syncChain=syncChain.catch(()=>{}).then(async()=>{
  const eligible=row=>pendingIds.has(row);
  const solo=pendingSolo.filter(eligible).slice(0,3),attempts=pendingAttempts.filter(eligible).slice(0,32),pickups=pendingPickups.filter(eligible).slice(0,20);
  const response=await fetch('./api/progress',{method:'PUT',headers:{'content-type':'application/json'},body:JSON.stringify({progress:snapshot,attempts,pickups,solo})});
  if(response.status===401){signedIn=false;showChatGPTLogin();return;}
  if(!response.ok){flash('서버 저장에 실패했어요. 잠시 후 다시 시도해 주세요.',3000);return false;}
  const saved=await response.json();
  if(state.coins===snapshot.coins&&saved.progress.coins!==state.coins){
   state.coins=saved.progress.coins;
   save(key,JSON.stringify(state));status();
  }
  pendingSolo.splice(0,solo.length);pendingPickups.splice(0,pickups.length);pendingAttempts.splice(0,attempts.length);
  if(pendingSolo.length||pendingAttempts.length||pendingPickups.length)queueSync();
  return true;
 }).catch(()=>{flash('서버 연결을 확인해 주세요.',3000);return false;});
 return syncChain;
}
function commit(){state.rides=1+experience(state)/90>=mountLevels.horse;state.position={x:Math.round(px.x)};if(!save(key,JSON.stringify(state)))flash('이 브라우저에서는 진행을 저장할 수 없어요.');queueSync();}
let camera=0, jump=false, downHeld=false, now=0, toastUntil=0, prev=0, worker=null, token=0, sound, lastAttack=-2000, burst=null, dropUntil=0,altJumpTimer=null;
let defeated=new Set(),drops=[];
const skills=[{id:'tap',name:'반짝 콩알',level:1,range:100,damage:1,color:'#ffe3a1',cooldown:680},{id:'star',name:'별빛 파동',level:2,range:140,damage:2,color:'#cfa7f4',cooldown:820},{id:'breeze',name:'바람 소용돌이',level:3,range:175,damage:3,color:'#8ee7d6',cooldown:920},{id:'rainbow',name:'무지개 폭발',level:4,range:215,damage:4,color:'#ff9ac2',cooldown:1100},{id:'meteor',name:'데이터 유성우',level:5,range:250,damage:5,color:'#ffc574',cooldown:1250},{id:'storm',name:'시간의 폭풍',level:6,range:285,damage:6,color:'#a8d8ff',cooldown:1450}];
let mobileDirections;const input={left:new Set(),right:new Set()};const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
const npcX=195, gateX=()=>active().span-(bossZones.includes(state.zone)?56:107), bossX=()=>gateX()-132, finalZone=101, foeHP=[];
const bountyZone=()=>{const i=advanced.isDungeon(state.zone)?advanced.bossFor(advanced.stageOf(state.zone)):state.zone;return i>=102&&i<=107?i-60:i;};
// The first 20 levels unlock skills. Mastery continues every four levels.
const attackPower=(skill,level)=>skill.damage+Math.floor((level-1)/4);
const foeMax=()=>Math.max(1,Math.min(3+experience(state)/90,Math.ceil(1+bountyZone()/3)));
['벚꽃 소나기','얼음 송곳','불꽃 질주','초승달 베기','번개 그물','바다의 물결','수정 기둥','나비 군무','회오리 잎새','태양 광선','별자리 연결','오로라 장막','쌍둥이 은하','별빛 대폭발'].forEach((name,j)=>{
 const level=j+7;
 skills.push({id:'nova'+level,name,level,damage:level,range:285+8*(level-6),cooldown:1450,color:['#ff9fc5','#a4efff','#ff894b','#fff4a2','#bcacff','#54d9ff','#cd98ff','#ffb0e6','#91ec91','#ffcf54','#a2eaff','#60ffd6','#c1b1ff','#ffdf83'][j]});
});
function resetFoes(){foeHP.splice(0,foeHP.length,...active().foes.map(()=>foeMax()));}
resetFoes();
function flash(msg,ms=2200){
 ui.toast.textContent='';
 // Avoid the OS-dependent silver coin emoji. Use our own gold icon everywhere.
 const parts=msg.split('🪙');parts.forEach((part,i)=>{if(i){const icon=node('span','','gold-coin');icon.setAttribute('aria-hidden','true');ui.toast.append(icon);}if(part)ui.toast.append(document.createTextNode(part));});
 toastUntil=performance.now()+ms;
}
function chime(freq=520){
 try{sound??=new (window.AudioContext||window.webkitAudioContext)();if(sound.state==='suspended')void sound.resume();const o=sound.createOscillator(),g=sound.createGain(),t=sound.currentTime;o.type='triangle';o.frequency.value=freq;g.gain.setValueAtTime(.035,t);g.gain.exponentialRampToValueAtTime(.0001,t+.17);o.connect(g);g.connect(sound.destination);o.start(t);o.stop(t+.18);}catch{}
}
const maxHearts=()=>Math.min(7,3+Math.floor(experience(state)/(3*90)));
function status(){
 const cap=maxHearts(),meter=ui.health;
 if(cap!==meter.children.length){
  px.hp=Math.min(cap,px.hp+Math.max(0,cap-meter.children.length));
  while(meter.children.length<cap)meter.append(meter.firstElementChild.cloneNode(true));
  while(meter.children.length>cap)meter.lastElementChild.remove();
  meter.setAttribute('aria-valuemax',cap);
 }
 const i=state.zone,z=active(),q=state.qs[i],n=count(state,i),xp=experience(state),lv=1+Math.floor(xp/90);
 ui.level.textContent='Lv. '+lv;ui.rank.textContent=state.bossWins.length?zones[advanced.bestBoss(state.bossWins)].honor:'새싹 탐험가';
 ui.coin.textContent=String(state.coins);ui.coin.setAttribute('aria-label','보유 코인 '+state.coins+'개');
 const unlocked=skills.filter(skill=>lv>=skill.level),chosen=ui['skill-select'].value;
 ui['skill-select'].replaceChildren(...(unlocked.length?unlocked.map(skill=>{const option=node('option',skill.name+' · Lv. '+skill.level+' · 공격력 '+attackPower(skill,lv));option.value=skill.id;return option;}):[Object.assign(node('option','Lv. 1에 잠금 해제'),{value:''})]));
 ui['skill-select'].value=unlocked.some(skill=>skill.id===chosen)?chosen:(unlocked.at(-1)?.id||'');
 ui['skill-select'].disabled=ui.attack.disabled=document.getElementById('basic-attack').disabled=!unlocked.length;
 ui['skill-tip'].textContent=unlocked.length?'Ctrl 기본 공격 '+attackPower(skills[0],lv)+' · F 선택 스킬 · 숫자 1~'+Math.min(9,unlocked.length)+'로 선택 · 몬스터 코인과 장비 획득':'Lv. 1부터 Ctrl 기본 공격이 열려요.';
 paintedWorld.portrait(ui.avatar,state.animal,state.equipped);

 ui.xp.max=advanced.baseCount;ui.xp.value=xp/90;ui.xp.title='학습 완료 '+xp/90+' / '+advanced.baseCount+' · 누적 '+xp+' XP';ui.health.setAttribute('aria-valuenow',px.hp);ui.health.dataset.danger=String(px.hp===1);
 ui.health.setAttribute('aria-valuetext','하트 '+cap+'개 중 '+px.hp+'개 남음');
 ui.health.querySelectorAll('.heart').forEach((heart,n)=>heart.classList.toggle('empty',n>=px.hp));
 ui.area.textContent=z.name;ui.objective.textContent=advanced.isDungeon(i)?'안내원에게 ↑ · '+(advanced.next(state,advanced.stageOf(i))?'새 심화 문제 풀기':'준비된 문제 모두 완료'):q===0?z.npc+'에게 퀘스트 받기':q===1?(n<3?(z.questType==='climb'?'높은 발판 끝의 보물 찾기':z.item+' '+n+' / 3'):'NPC에게 돌아가 코딩 시작'):q===2?'정답 확인 후 보상 받기':bossZones.includes(i)?(state.bossWins.includes(i)?'보스 처치! 오른쪽 포털로 이동':z.boss+' · 남은 HP '+state.bossHPs[i]):'오른쪽 포털 앞에서 ↑로 이동';
}
function screenWidth(){return matchMedia('(max-width:680px)').matches?650:960;}
function portalMarker(x,type){
 const decks=active().floors;
 const y=decks&&['ranking','omok','photo'].includes(type)?decks.social:type==='hotpot'?decks.dining:GROUND;
 return {x,r:decks?48:68,type,y};
}
function nearby(){
 if(active().village&&!px.on)return;
 const a=[portalMarker(active().guideX??npcX,'npc'),portalMarker(gateX(),'gate')];
 if(active().village)for(const [type,x] of Object.entries(active().stops))a.push(portalMarker(x,type));
 const loot=groundItems.find(d=>Math.abs(px.x-d.x)<45&&px.y>320);
 if(loot)return {type:'loot',loot};
 if(state.zone===finalZone)a.push(portalMarker(400,'board'));
 if(state.zone===0)a.push(portalMarker(670,'special'));
 if(estate.design?.zone===state.zone)a.push(portalMarker(estate.design.x,'house'));
 if(active().village)a.push(portalMarker(active().floors.restaurantX,'hotpot'));
 if(state.zone>0)a.push(portalMarker(48,'back'));
 return a.filter(m=>Math.abs(px.x-m.x)<m.r&&(active().village?px.y===m.y:px.y>GROUND-75)).sort((x,y)=>Math.abs(px.x-x.x)-Math.abs(px.x-y.x))[0];
}
function hints(){
 const label=state.equipped.mount==='dragon'?'비행':'점프';
 if(ui.jump.textContent!==label)ui.jump.textContent=label;
 const p=nearby();ui.near.hidden=!p||ui.modal.open;if(p)ui.near.textContent=({capsule:'가챠샵 · ↑',claw:'인형뽑기 · ↑',hotpot:'훠궈어때 · 무료 입장 ↑',house:'현관 · ↑',loot:'장비 줍기 · ↑',forest:'모모 오락실 · ↑',npc:active().npc+' · ↑',gate:advanced.isDungeon(state.zone)?'던전 출구 · ↑':state.zone===finalZone?'첫 마을로 · ↑':'다음 지역 · ↑',back:'이전 지역 · ↑',board:'컴퓨터 게시판 · ↑',special:'스페셜 상점 · ↑',omok:'오목 NPC · ↑',ranking:'랭킹 NPC · ↑',photo:'사진관 NPC · ↑'})[p.type];}
const flightKeys=new Set();
function resetKeys(){flightKeys.clear();input.left.clear();input.right.clear();jump=false;downHeld=false;clearTimeout(altJumpTimer);if(typeof mobileDirections!=='undefined')mobileDirections.clear();}
function travel(i){
 if(!canTravel(state,i))return false; const back=!ui.modal.open&&i===advanced.prevMap(state.zone);state.zone=i;groundItems=[];
 Object.assign(px,{x:back?(bossZones.includes(i)?gateX()-12:active().span-175):103,y:GROUND,vy:0,on:true,hurt:0,hp:maxHearts()});
 defeated=new Set();drops=[];burst=null;resetFoes();lastRoomMessageId=0;if(chatMode!=='friend')ui['chat-messages'].replaceChildren();
 peers=[];bubbles.clear();bubbleSeen.clear();roomSince=Date.now()-6000;void refreshWorld();
 camera=clamp(px.x-screenWidth()*.35,0,active().span-screenWidth());commit();hide();status();flash(active().name);chime(355);return true;
}
function node(tag,text='',cls=''){const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;return e;}
function action(text,fn,cls='primary'){const b=node('button',text,cls);b.type='button';b.addEventListener('click',fn);return b;}
function show(kicker,title,body){
 resetKeys();
 ui.modal.classList.remove('photo-modal','map-modal');
 const art=node('div','','quest-art');
 const img=node('img');const banner=kicker.includes('모모 오락실')||kicker==='마을 이벤트'?'mini-arcade':kicker==='마을 사진관'?'photo-studio':title==='오목 두기'?'omok-garden':title==='원정대 랭킹'?'ranking':title==='장비창'||kicker==='장비창'?'closet':title==='친구와 함께 놀기'?'friends':title.includes('게시판')?'board':title.includes('문법집')||kicker.includes('코딩')?'study':(title+kicker).includes('퀘스트')?'quest':null;
 img.src=banner?'./'+banner+'.webp':'./quest-garden.svg';img.alt='';
 if(banner==='photo-studio'||banner==='omok-garden'){
  img.alt=banner==='photo-studio'?'사진관에서 플래시가 터지는 순간 포즈를 취하는 모모와 곰 친구':'정원에서 흑돌과 백돌을 번갈아 놓으며 오목을 두는 모모와 곰 친구';
  art.style.height='auto';art.style.aspectRatio='1500 / 297';img.style.objectFit='contain';
 }
 if(banner==='mini-arcade'){img.alt='오락기 버튼을 누르며 미니게임을 즐기는 모모와 친구';art.style.height='auto';art.style.aspectRatio='3.5 / 1';img.style.objectFit='cover';img.style.objectPosition='center';}
 if(banner==='ranking'){img.alt='금빛 트로피를 든 모모와 시상대 위 친구들';art.style.height='auto';art.style.aspectRatio='5 / 1';img.style.objectPosition='center 46%';}
 art.append(img);
 ui.panel.replaceChildren(art,node('div',kicker,'kicker'),node('h2',title),node('p',body));if(!ui.modal.open)ui.modal.showModal();hints();
}
function hide(){if(!signedIn||state.animal===null)return;if(ui.modal.open)ui.modal.close();resetKeys();hints();}
ui.close.addEventListener('click',hide);
ui.modal.addEventListener('cancel',e=>{if(!signedIn||state.animal===null)e.preventDefault();});
ui.modal.addEventListener('close',()=>{stopOmokPoll();if(worker){worker.terminate();worker=null;token++;}resetKeys();hints();});
async function apiRequest(path,options){
 const response=await fetch('./api/'+path,options);
 const data=await response.json();if(!response.ok){const error=new Error(data.error||'서버에 연결하지 못했어요.');error.status=response.status;throw error;}return data;
}
function setProfile(profile){
 document.getElementById('reports').hidden=!profile.creator;
 nickname=profile.nickname;signedIn=true;roomSince=Date.now()-6000;estateChecked=Date.now();void loadEstate();
 Object.assign(state,restoreProgress(profile.progress));
 px.x=clamp(state.position?.x||103,20,active().span-28);px.y=GROUND;
 resetFoes();
 camera=clamp(px.x-screenWidth()*.35,0,active().span-screenWidth());
 save(key,JSON.stringify(state));save(key+'.nickname',nickname);status();
 ui.close.hidden=false;if(ui.modal.open)ui.modal.close();
 if(state.animal===null)chooseCharacter();else flash(nickname+'님, '+active().name+'에 돌아왔어요.',3000);
 ui['chat-panel'].hidden=false;ui['chat-toggle'].setAttribute('aria-expanded','true');void refreshWorld();if(!pollStarted){pollStarted=true;
  setInterval(pruneChatMessages,1000);
  // Stagger class-wide logins and wait for slow responses before scheduling another poll.
  function poll(ms,task){
   async function tick(){
    try{if(signedIn&&!document.hidden)await task();}catch{}finally{schedule();}
   }
   function schedule(){setTimeout(tick,ms*(.9+Math.random()*.1));}
   schedule();
  }
  poll(5000,()=>{if(standingFloor()!==lastFloor||Math.abs(px.x-lastPresenceX)>24||Date.now()-lastPresenceAt>25000)return refreshWorld(false);});
  poll(8000,()=>Promise.allSettled([refreshRoom(),refreshFriendChat().catch(err=>ui['chat-error'].textContent=err.message)]));
  document.addEventListener('visibilitychange',()=>{if(signedIn&&!document.hidden)void refreshWorld();});
 }
}
function showChatGPTLogin(message=''){
 signedIn=false;ui['chat-panel'].hidden=true;
 show('우리 반 원정대','ChatGPT로 접속하기','ChatGPT 계정으로 접속한 뒤 게임에서 사용할 닉네임을 한 번 정해 주세요. 게임용 비밀번호는 필요하지 않아요.');
 const link=node('a','ChatGPT로 로그인','primary sign-in-link');link.href='/signin-with-chatgpt?return_to=%2F';link.target='_top';
 ui.panel.append(document.querySelector('.privacy-note').cloneNode(true),link,node('p',message,'login-error'));ui.close.hidden=true;
}
function showLogin(message=''){
 signedIn=false;ui['chat-panel'].hidden=true;
 show('우리 반 원정대','게임 닉네임 정하기','ChatGPT 로그인은 완료됐어요. 반 친구들에게 보일 닉네임을 한 번 정해 주세요. 다음 접속부터 이 계정의 마지막 맵으로 돌아와요.');
 const form=node('form','','login-form');
 const nickLabel=node('label','닉네임 (한글·영문·숫자, 2~12자)'),nickInput=node('input');nickInput.name='nickname';nickInput.minLength=2;nickInput.maxLength=12;nickInput.required=true;nickInput.autocomplete='username';nickLabel.append(nickInput);
 nickInput.value=read(key+'.nickname')||'';
 const error=node('p',message,'login-error'),button=node('button','닉네임으로 시작','primary');button.type='submit';form.append(nickLabel,button,error);ui.panel.append(document.querySelector('.privacy-note').cloneNode(true),form);ui.close.hidden=true;
 form.addEventListener('submit',async e=>{
  e.preventDefault();button.disabled=true;error.textContent='접속 중…';
  try{
   const prior=read(key+'.nickname');
   const profile=await apiRequest('profile',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({nickname:nickInput.value.trim(),progress:!prior||prior===nickInput.value.trim()?state:null})});
   setProfile(profile);
  }catch(err){error.textContent=err.message;button.disabled=false;}
 });nickInput.focus();
}
async function bootstrap(){
 try{const profile=await apiRequest('me');setProfile(profile);}catch(err){
  if(err.status===404)showLogin();else if(err.status===401)showChatGPTLogin();else showChatGPTLogin('서버 연결을 확인하고 다시 접속해 주세요.');
 }
}
function standingFloor(){
 const f=active().floors;
 if(!f)return 1;
 return px.on?(px.y===f.social?3:px.y===f.dining?2:1):lastFloor;
}
async function refreshWorld(includeRoom=true){
 if(!signedIn)return;
 try{
  const zone=state.zone;
  const floor=standingFloor(),sentX=Math.round(px.x);
  await apiRequest('presence',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({zone,x:sentX,floor})});if(zone!==state.zone)return false;lastFloor=floor;lastPresenceAt=Date.now();lastPresenceX=sentX;
  if(active().village&&Date.now()-estateChecked>30000){estateChecked=Date.now();void loadEstate();}if(includeRoom)await refreshRoom();return true;
 }catch(err){if(chatMode==='room')ui['chat-error'].textContent=err.message;}
}
async function refreshRoom(){
 if(!signedIn)return;
 const mode=chatMode,zone=state.zone,after=lastRoomMessageId,result=await apiRequest('room?compact=1&zone='+zone+'&after='+after+(mode==='global'?'&global=1':mode==='friend'?'&silent=1':''));if(mode!==chatMode||zone!==state.zone)return;groundItems=result.loot||[];ui['global-chat-tab'].textContent='전체 서버 '+result.total+'명';
 if(zone!==state.zone)return;
 peers=result.players.map(row=>{
  if(!Array.isArray(row))return row;
  const [nickname,x,floor,rankTier,animal,gear]=row;
  const equipped=Array.isArray(gear)?Object.fromEntries(gear.map(i=>result.gearTable[i])):gear;
  return {nickname,x,floor,rankTier,animal,equipped,title:zones[rankTier*6-1]?.honor};
 }).filter(player=>player.nickname!==nickname);
 if(mode==='room')for(const message of result.messages){
  if(message.id<=(bubbleSeen.get(message.nickname)||0)||message.created_at<roomSince||message.created_at+600000<=Date.now())continue;
  bubbleSeen.set(message.nickname,message.id);bubbles.set(message.nickname,{text:message.body,until:performance.now()+3000});
 }
 if(chatMode==='friend')return;
 ui['chat-presence'].textContent=(mode==='global'?'전체 서버 '+result.total:'같은 맵 '+result.players.length)+'명 접속 · 채팅은 10분 뒤 삭제';
 ui['chat-title'].textContent=(mode==='global'?'전체 서버':active().name)+' 대화';
 const list=ui['chat-messages'];for(const message of result.messages){if(message.id<=lastRoomMessageId||message.created_at+600000<=Date.now())continue;const li=node('li');li.dataset.expiresAt=String(message.created_at+600000);if(message.nickname===nickname)li.classList.add('mine');li.append(node('strong',message.nickname),node('span',message.body));list.append(li);lastRoomMessageId=message.id;}while(list.children.length>40)list.firstChild.remove();pruneChatMessages();if(result.messages.length)list.scrollTop=list.scrollHeight;
}
function pruneChatMessages(){for(const li of ui['chat-messages'].children)if(Number(li.dataset.expiresAt)<=Date.now())li.remove();}
async function refreshFriendChat(){
 if(!signedIn||chatMode!=='friend'||!friendId)return;
 const selected=friendId,result=await apiRequest('friend-chat?friend_id='+encodeURIComponent(selected)+'&after='+lastFriendMessageId);
 if(selected!==friendId||chatMode!=='friend')return;
 const name=ui['friend-select'].selectedOptions[0]?.textContent||'친구';
 ui['chat-title'].textContent=name+'님과 대화';ui['chat-presence'].textContent='나와 '+name+'님만 볼 수 있어요 · 채팅은 10분 뒤 삭제';
 const list=ui['chat-messages'];
 const follow=!list.children.length||list.scrollHeight-list.clientHeight-list.scrollTop<12;
 let added=false;
 for(const message of result.messages){
  if(message.id<=lastFriendMessageId||message.created_at+600000<=Date.now())continue;
  lastFriendMessageId=message.id;
  const li=node('li');li.dataset.expiresAt=String(message.created_at+600000);
  if(message.own)li.classList.add('mine');
  li.append(node('strong',message.own?'나':name),node('span',message.body));list.append(li);added=true;
 }
 if(added&&follow){while(list.children.length>40)list.firstChild.remove();list.scrollTop=list.scrollHeight;}
}
async function setChatMode(mode,chosenFriend=''){
 if(mode==='room'&&chatMode!=='room')roomSince=Date.now();
 lastFriendMessageId=0;chatMode=mode;ui['chat-panel'].hidden=false;ui['chat-toggle'].setAttribute('aria-expanded','true');ui['chat-error'].textContent='';ui['chat-messages'].replaceChildren();
 for(const [id,value] of [['room-chat-tab','room'],['global-chat-tab','global'],['friend-chat-tab','friend']])ui[id].setAttribute('aria-pressed',String(value===mode));
 ui['friend-choice'].hidden=mode!=='friend';
 ui['chat-input'].placeholder=mode==='global'?'모든 맵에 메시지 보내기':mode==='room'?'같은 맵에 메시지 입력 (Enter로 보내기)':'친구에게 메시지 입력 (Enter로 보내기)';
 if(mode!=='friend'){lastRoomMessageId=0;ui['chat-form'].querySelector('button').disabled=false;await refreshWorld();return;}
 const data=await apiRequest('friends'),select=ui['friend-select'];select.replaceChildren();
 for(const friend of data.friends){const option=node('option',friend.nickname);option.value=friend.id;select.append(option);}
 friendId=data.friends.some(friend=>friend.id===chosenFriend)?chosenFriend:data.friends.some(friend=>friend.id===friendId)?friendId:data.friends[0]?.id||'';
 select.value=friendId;ui['chat-form'].querySelector('button').disabled=!friendId;
 if(friendId)await refreshFriendChat();else {ui['chat-title'].textContent='친구 대화';ui['chat-presence'].textContent='친구 탭에서 친구를 추가하고 서로 수락해 주세요.';}
}
ui['global-chat-tab'].onclick=()=>setChatMode('global');document.getElementById('books').onclick=()=>books();ui['room-chat-tab'].addEventListener('click',()=>void setChatMode('room').catch(err=>ui['chat-error'].textContent=err.message));
ui['friend-chat-tab'].addEventListener('click',()=>void setChatMode('friend').catch(err=>ui['chat-error'].textContent=err.message));
ui['friend-select'].addEventListener('change',()=>{lastFriendMessageId=0;ui['chat-messages'].replaceChildren();friendId=ui['friend-select'].value;void refreshFriendChat().catch(err=>ui['chat-error'].textContent=err.message);});
function focusChat(){
 if(!signedIn||ui.modal.open)return;
 resetKeys();ui['chat-panel'].hidden=false;
 ui['chat-toggle'].setAttribute('aria-expanded','true');
 ui['chat-input'].focus({preventScroll:true});
 ui['chat-input'].scrollIntoView({block:'nearest',behavior:'instant'});
}
function focusGame(){
 resetKeys();cv.focus({preventScroll:true});
 cv.scrollIntoView({block:'nearest',behavior:'instant'});
}
ui['chat-input'].addEventListener('focus',resetKeys);
ui['chat-toggle'].addEventListener('click',focusChat);
ui['chat-close'].addEventListener('click',focusGame);
ui['chat-panel'].addEventListener('keydown',e=>{
 if(e.key==='Escape'){e.preventDefault();e.stopPropagation();focusGame();}
 if(e.key==='Enter'&&e.repeat)e.preventDefault();
});
ui['chat-form'].addEventListener('submit',async e=>{
 e.preventDefault();const body=ui['chat-input'].value.trim();if(!body)return;
 try{
  if(chatMode==='friend'){if(!friendId)return;await apiRequest('friend-chat',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({friend_id:friendId,body})});await refreshFriendChat();}
  else {await apiRequest('chat',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({zone:state.zone,body,global:chatMode==='global'})});await refreshRoom();}
  if(ui['chat-input'].value.trim()===body)ui['chat-input'].value='';ui['chat-error'].textContent='';
 }
 catch(err){ui['chat-error'].textContent=err.message;}
});
async function openFriends(){
 if(!signedIn)return;
 show('친구 목록','친구와 함께 놀기','닉네임으로 친구 요청을 보내고, 친구가 수락하면 접속 상태를 확인할 수 있어요.');
 const form=node('form','','friend-form'),input=node('input');input.placeholder='친구 닉네임';input.maxLength=12;input.required=true;form.append(input,action('친구 요청',()=>{}));
 form.querySelector('button').type='submit';const feedback=node('p','','form-feedback'),list=node('div','','friend-list');ui.panel.append(form,feedback,list);
 form.addEventListener('submit',async e=>{e.preventDefault();try{await apiRequest('friends',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({nickname:input.value.trim()})});feedback.textContent='친구 요청을 보냈어요.';input.value='';await load();}catch(err){feedback.textContent=err.message;}});
 async function load(){try{
  const data=await apiRequest('friends');list.replaceChildren();
  if(!data.incoming.length&&!data.friends.length&&!data.outgoing.length)list.append(node('p','아직 친구가 없어요.'));
  for(const request of data.incoming){const row=node('div',request.nickname+'님의 친구 요청 · ','friend-row');row.append(action('수락',async()=>{await apiRequest('friends/accept',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({from_id:request.from_id})});await load();}));list.append(row);}
  for(const friend of data.friends){const row=node('div','','friend-row');row.append(node('span',friend.nickname+' · '+(friend.online?'접속 중'+(zones[friend.zone]?' · '+zones[friend.zone].name:''):'오프라인')),action('대화하기',()=>{hide();void setChatMode('friend',friend.id).catch(err=>ui['chat-error'].textContent=err.message);}));list.append(row);}
  for(const waiting of data.outgoing)list.append(node('p',waiting.nickname+' · 수락 대기 중','friend-row'));
 }catch(err){feedback.textContent=err.message;}}
 await load();
}
async function openBoard(){
 if(!signedIn)return;
 show('컴퓨터 도우미','같이 풀어보자 게시판','막힌 문제를 적고 친구의 힌트를 받아 보세요. 개인정보와 정답 전체는 올리지 말아 주세요.');
 const form=node('form','','board-form'),select=node('select'),input=node('textarea');
 zones.forEach((zone,i)=>{const option=node('option',zone.name);option.value=i;select.append(option);});select.value=String(state.zone);input.placeholder='어디에서 막혔나요? 예: 짝수를 고르는 조건을 모르겠어요.';input.maxLength=300;input.required=true;
 form.append(select,input,action('질문 올리기',()=>{}));form.querySelector('button').type='submit';const feedback=node('p','','form-feedback'),list=node('div','','board-list');ui.panel.append(form,feedback,list);
 form.addEventListener('submit',async e=>{e.preventDefault();try{await apiRequest('help',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({zone:Number(select.value),body:input.value.trim()})});input.value='';feedback.textContent='게시판에 올렸어요.';await load();}catch(err){feedback.textContent=err.message;}});
 async function load(){try{
  const data=await apiRequest('help');list.replaceChildren();
  if(!data.posts.length)list.append(node('p','아직 질문이 없어요. 첫 질문을 남겨 보세요.'));
  for(const post of data.posts){const item=node('details','','board-post'),head=node('summary',post.nickname+' · '+(zones[post.zone]?.name||'마을'));
   item.append(head,node('p',post.body));const replies=node('div','','board-replies'),replyForm=node('form','','reply-form'),replyInput=node('input');replyInput.placeholder='힌트나 응원 한마디';replyInput.maxLength=300;replyForm.append(replyInput,action('답글',()=>{}));replyForm.querySelector('button').type='submit';item.append(replies,replyForm);list.append(item);
   async function loadReplies(){const response=await apiRequest('help/replies?post='+post.id);replies.replaceChildren(...response.replies.map(reply=>node('p',reply.nickname+': '+reply.body)));}
   item.addEventListener('toggle',()=>{if(item.open)void loadReplies();});replyForm.addEventListener('submit',async e=>{e.preventDefault();try{await apiRequest('help/replies',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({post:post.id,body:replyInput.value.trim()})});replyInput.value='';await loadReplies();}catch(err){feedback.textContent=err.message;}});
  }
 }catch(err){feedback.textContent=err.message;}}
 await load();
}
let omokTimer=null;
async function levelRanking(target){
 target.append(node('p','완료 퀘스트 수가 같으면 보상을 먼저 받은 순서예요.'));
 try{const data=await apiRequest('ranking'),list=node('ol','','rank-list');
  for(const player of data.players){const row=node('li','','rank-row'),face=node('canvas');face.width=86;face.height=82;paintedWorld.previewAvatar(face,player.animal,player.equipped);row.append(face,node('strong',player.rank+'위 · '+player.nickname),node('span','Lv. '+player.level+' · '+(player.title||'탐험가')));list.append(row);}target.append(list);
 }catch(err){target.append(node('p',err.message));}
}
function openPhoto(){
 show('마을 사진관','우리들의 인생네컷','네 컷의 표정과 포즈를 각각 골라 보세요. 옆의 소품은 구매하지 않아도 사진에만 무료로 적용돼요.');
 ui.modal.classList.add('photo-modal');
 const canvas=node('canvas');canvas.width=600;canvas.height=760;canvas.className='photo-strip';
 const editor=node('div','','photo-editor'),side=node('div','','photo-studio-controls'),options=node('div','','community-actions');
 const looks=Array.from({length:4},(_,n)=>({expression:['smile','wink','surprise','grin'][n],pose:['wave','blossom','jump','sit'][n]}));
 const photoEquipped={...state.equipped};let group=false,category='all';const selectedFriends=new Set(),friendPicker=node('div','','photo-friends');friendPicker.hidden=true;
 const solo=action('혼자 찍기',()=>{group=false;updateMode();drawPhoto();},'photo-mode'),together=action('같은 맵 친구와 찍기',()=>{group=true;updateMode();void renderFriends();drawPhoto();},'photo-mode');
 options.append(solo,together);
 function updateMode(){solo.setAttribute('aria-pressed',String(!group));together.setAttribute('aria-pressed',String(group));friendPicker.hidden=!group;}
 async function renderFriends(){
  friendPicker.replaceChildren(node('strong','같은 맵에 있는 친구 선택 · 최대 3명'));
  try{await refreshRoom();const data=await apiRequest('friends'),online=data.friends.filter(f=>f.online&&f.zone===state.zone&&peers.some(p=>p.nickname===f.nickname));
   for(const friend of online){const label=node('label'),check=node('input');check.type='checkbox';check.checked=selectedFriends.has(friend.nickname);check.addEventListener('change',()=>{if(check.checked&&selectedFriends.size>=3){check.checked=false;flash('친구는 최대 세 명까지 함께 찍을 수 있어요.');return;}if(check.checked)selectedFriends.add(friend.nickname);else selectedFriends.delete(friend.nickname);drawPhoto();});label.append(check,node('span',friend.nickname));friendPicker.append(label);}
   if(!online.length)friendPicker.append(node('p','이 맵에 접속 중인 친구가 없어요. 친구 탭에서 서로 수락한 뒤 다시 확인해 주세요.'));
  }catch(err){friendPicker.append(node('p','친구 목록을 불러오지 못했어요. '+err.message));}
 }
 side.append(options,friendPicker,node('h3','컷별 표정과 포즈'));
 const expressions=[['smile','방긋 웃기'],['wink','윙크'],['surprise','깜짝'],['grin','활짝 웃기'],['sleepy','졸린 눈']];
 const poses=[['wave','손 흔들기'],['blossom','꽃받침'],['jump','폴짝 뛰기'],['sit','앉기']];
 for(let n=0;n<4;n++){
  const row=node('div','','photo-frame-choice'),title=node('strong',(n+1)+'번째 컷'),face=node('select'),pose=node('select');
  for(const [id,label] of expressions){const o=node('option',label);o.value=id;face.append(o);}
  for(const [id,label] of poses){const o=node('option',label);o.value=id;pose.append(o);}
  face.value=looks[n].expression;pose.value=looks[n].pose;
  face.setAttribute('aria-label',(n+1)+'번째 컷 표정');pose.setAttribute('aria-label',(n+1)+'번째 컷 포즈');
  face.addEventListener('change',()=>{looks[n].expression=face.value;drawPhoto();});
  pose.addEventListener('change',()=>{looks[n].pose=pose.value;drawPhoto();});
  row.append(title,face,pose);side.append(row);
 }
 side.append(node('h3','사진 소품 · 무료'),node('p','사진에만 입혀 볼 수 있어요. 게임 장비와 코인은 그대로예요.'));
 const tabs=node('div','','photo-categories'),list=node('div','','photo-props');
 for(const [id,label] of [['all','전체'],['outfit','옷'],['head','모자'],['accessory','액세서리'],['bag','가방'],['glasses','안경·선글라스'],['feet','신발'],['weapon','무기'],['charm','효과']]){
  const b=action(label,()=>{category=id;renderProps();},'photo-category');b.dataset.category=id;tabs.append(b);
 }
 side.append(tabs,list);
 function renderProps(){
  list.replaceChildren();
  for(const b of tabs.children)b.setAttribute('aria-pressed',String(b.dataset.category===category));
  const slots=category==='all'?['outfit','head','accessory','bag','glasses','feet','weapon','charm']:[category];
  for(const slot of slots){
   const none=action(({outfit:'기본 옷',head:'머리 장식 없음',bag:'가방 없음',glasses:'안경 없음',feet:'신발 없음',accessory:'액세서리 없음',weapon:'무기 없음',charm:'효과 없음'})[slot],()=>{delete photoEquipped[slot];renderProps();drawPhoto();},'photo-prop');
   none.setAttribute('aria-pressed',String(!photoEquipped[slot]));list.append(none);
  }
  for(const item of shopItems.filter(item=>category==='all'||item.slot===category)){
   const b=action('',()=>{photoEquipped[item.slot]=item.id;renderProps();drawPhoto();},'photo-prop'),icon=node('canvas');icon.width=icon.height=50;
   paintedWorld.itemIcon(icon,item.id);b.append(icon,node('span',item.name));b.setAttribute('aria-pressed',String(photoEquipped[item.slot]===item.id));list.append(b);
  }
 }
 editor.append(canvas,side);ui.panel.append(editor,action('사진 저장 · PNG',()=>{const a=document.createElement('a');a.download='모모의_인생네컷.png';a.href=canvas.toDataURL('image/png');a.click();}));
 function drawPhoto(){const c=canvas.getContext('2d');c.fillStyle='#f4d7df';c.fillRect(0,0,600,760);const friends=group?peers.filter(p=>selectedFriends.has(p.nickname)).slice(0,3):[];
  for(let n=0;n<4;n++){const x=24+(n%2)*286,y=24+Math.floor(n/2)*344;c.fillStyle=n%2?'#e7f0d8':'#fff8e9';c.fillRect(x,y,266,322);c.strokeStyle='#fff';c.lineWidth=6;c.strokeRect(x,y,266,322);
   const all=[{animal:state.animal,equipped:photoEquipped,nickname},...friends],width=Math.min(130,Math.floor(240/all.length)),height=width*145/130;
   all.forEach((person,j)=>{const avatar=document.createElement('canvas');avatar.width=130;avatar.height=145;paintedWorld.previewAvatar(avatar,person.animal,person.equipped,looks[n]);const ax=x+133-all.length*width/2+j*width,ay=y+116-height/2;c.drawImage(avatar,ax,ay,width,height);c.fillStyle='#41634b';c.font='bold '+(all.length>2?10:12)+'px system-ui';c.textAlign='center';c.fillText(person.nickname,ax+width/2,y+228,width-2);});
   c.fillStyle='#b07087';c.font='bold 24px system-ui';c.fillText(['♡','★','✿','☺'][n],x+133,y+48);c.font='bold 15px system-ui';c.fillText('MOMO PYTHON · '+(n+1),x+133,y+285);
  }c.fillStyle='#8a5270';c.font='bold 18px system-ui';c.textAlign='center';c.fillText('우리 반 원정대 · '+active().name,300,735);
 }updateMode();renderProps();drawPhoto();
}
let soloOmok={board:omokRules.empty(),result:'',bot:-1,at:-1};
function omokCanvas(onPlace){
 const board=node('canvas');board.width=board.height=480;board.className='omok-board';board.tabIndex=0;
 board.setAttribute('aria-label','오목판 15줄. 방향키로 자리를 고른 뒤 Enter로 돌을 놓을 수 있어요.');
 let cursor=112,stones=omokRules.empty(),last=-1;
 const draw=(value=stones,mark=last)=>{
  stones=value;last=mark;
  const c=board.getContext('2d');c.fillStyle='#e9d6aa';c.fillRect(0,0,480,480);c.strokeStyle='#9a8064';
  for(let j=0;j<15;j++){c.beginPath();c.moveTo(16+j*32,16);c.lineTo(16+j*32,464);c.moveTo(16,16+j*32);c.lineTo(464,16+j*32);c.stroke();}
  for(let p=0;p<225;p++)if(stones[p]!=='.'){
   const x=16+p%15*32,y=16+Math.floor(p/15)*32,black=stones[p]==='1';
   c.beginPath();c.arc(x,y,13,0,2*Math.PI);c.fillStyle=black?'#252a2c':'#fffdf4';c.fill();
   c.lineWidth=1.6;c.strokeStyle=black?'#111820':'#7a6c59';c.stroke();
   if(p===last){c.beginPath();c.arc(x,y,4.5,0,2*Math.PI);c.fillStyle='#e89399';c.fill();}
  }
  if(document.activeElement===board){
   c.lineWidth=2;c.strokeStyle='#497b61';c.strokeRect(3+(cursor%15)*32,3+Math.floor(cursor/15)*32,26,26);
  }
 };
 board.addEventListener('click',e=>{
  const box=board.getBoundingClientRect(),col=Math.round((e.clientX-box.left-box.width/30)*15/box.width),row=Math.round((e.clientY-box.top-box.height/30)*15/box.height);
  if(row<0||row>14||col<0||col>14)return;
  cursor=row*15+col;draw();onPlace(cursor);
 });
 board.addEventListener('keydown',e=>{
  const coord={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
  if(coord){e.preventDefault();e.stopPropagation();const x=cursor%15,y=Math.floor(cursor/15);cursor=clamp(y+coord[1],0,14)*15+clamp(x+coord[0],0,14);draw();}
  if(['Enter',' '].includes(e.key)){e.preventDefault();e.stopPropagation();if(!e.repeat)onPlace(cursor);}
 });
 board.addEventListener('focus',()=>draw());board.addEventListener('blur',()=>draw());
 return {board,draw};
}
function stopOmokPoll(){if(omokTimer){clearInterval(omokTimer);omokTimer=null;}}
function openOmok(){
 if(!active().village){flash('오목은 마을에서 시작해요.');return;}
 stopOmokPoll();
 show('마을 미니게임','오목 두기','흑돌부터 번갈아 놓고, 가로·세로·대각선 중 하나로 다섯 알을 이으면 이겨요.');
 const modes=node('div','','community-actions omok-modes'),area=node('div','','omok-area');
 let mode='',epoch=0;
 const solo=action('1인 · 시스템 대전',()=>switchMode('solo')),dual=action('2인 · 함께하기',()=>switchMode('multi'),'secondary');
 modes.setAttribute('role','group');modes.setAttribute('aria-label','오목 모드');
 modes.append(solo,dual);ui.panel.append(modes,area);
 function switchMode(next){
  if(mode===next)return;mode=next;epoch++;
  stopOmokPoll();
  solo.setAttribute('aria-pressed',String(next==='solo'));dual.setAttribute('aria-pressed',String(next==='multi'));
  area.replaceChildren();
  if(next==='solo')showSolo();else showMulti(epoch);
 }
 function showSolo(){
  const info=node('p');info.setAttribute('role','status');
  let thinking=false,timer=null;
  const active=()=>mode==='solo'&&ui.modal.open&&ui.panel.contains(area)&&area.contains(info);
  function render(){
   info.textContent=thinking?'시스템이 수를 고르고 있어요…':({win:'승리! 흑돌 다섯 개를 이었어요.',loss:'시스템이 이겼어요. 한 판 더 해볼까요?',draw:'무승부예요.'})[soloOmok.result]||'내 차례 · 흑돌';
   board.draw(soloOmok.board,soloOmok.bot>=0?soloOmok.bot:soloOmok.at);
  }
  const board=omokCanvas(at=>{
   if(thinking||soloOmok.result)return;
   if(!omokRules.valid(soloOmok.board,at)){info.textContent='이미 돌이 있어요. 빈 자리에 놓아 주세요.';return;}
   const play=omokRules.move(soloOmok.board,at);
   play.uid=soloOmok.uid||crypto.randomUUID();
   play.moves=[...(soloOmok.moves||[]),at];
   if(play.moves.length===1||play.result){
    pendingSolo.push({uid:play.uid,moves:play.moves});
    queueSync();
   }
   if(play.bot<0){soloOmok=play;render();return;}
   const beforeBot=omokRules.put(soloOmok.board,at,'1');
   soloOmok=play;thinking=true;info.textContent='시스템이 수를 고르고 있어요…';board.draw(beforeBot,at);
   timer=setTimeout(()=>{thinking=false;if(active())render();},240);
  });
  const restart=action('처음부터 두기',()=>{clearTimeout(timer);thinking=false;soloOmok={board:omokRules.empty(),result:'',bot:-1,at:-1};render();board.board.focus();},'secondary');
  area.append(info,board.board,restart);render();
 }
 function showMulti(id){
  const controls=node('div','','community-actions'),table=node('div'),err=node('p');err.setAttribute('role','status');
  const active=()=>id===epoch&&ui.modal.open&&ui.panel.contains(table);
  let inFlight=false,posting=false,signature='';
  async function send(actionName,data={}){
   if(posting)return;posting=true;err.textContent='';
   try{await apiRequest('omok',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({action:actionName,...data})});signature='';}
   catch(e){if(active())err.textContent=e.message;}
   finally{posting=false;if(active())void update();}
  }
  const create=action('새 대국 만들기',()=>send('create'));controls.append(create);area.append(controls,err,table);
  async function update(){
   if(!active()||inFlight||posting||document.hidden)return;inFlight=true;
   try{
    const data=await apiRequest('omok');
    if(!active())return;
    const g=data.game,stamp=JSON.stringify([g?.id,g?.board,g?.turn,g?.p2,g?.winner,data.open]);
    if(stamp===signature)return;signature=stamp;table.replaceChildren();
    create.hidden=!!g&&!g.winner;
    if(!g){
     table.append(node('p','친구가 만든 대국에 참가하거나 새 대국을 만들어요.'));
     for(const g of data.open)table.append(action(g.nickname+'님의 대국에 참가',()=>send('join',{id:g.id}),'omok-join'));
     return;
    }
    const p1=g.players.find(p=>p.id===g.p1),p2=g.players.find(p=>p.id===g.p2),turn=g.turn===data.me;
    const status=node('p',g.winner?(g.winner==='draw'?'무승부예요.':g.winner===data.me?'승리!':'상대가 이겼어요.'):p2?(p1?.nickname||'흑')+' vs '+p2.nickname+(turn?' · 내 차례':' · 상대 차례'):(p1?.nickname||'친구')+'님이 상대를 기다리는 중…');
    status.setAttribute('role','status');table.append(status);
    const board=omokCanvas(at=>{if(p2&&turn&&!g.winner&&omokRules.valid(g.board,at))void send('move',{id:g.id,at});});table.append(board.board);board.draw(g.board);
   }catch(e){if(active()){signature='';err.textContent='연결 확인 중: '+e.message;}}finally{inFlight=false;}
  }
  void update();
  omokTimer=setInterval(()=>{if(active())void update();else stopOmokPoll();},2200);
 }
 switchMode('solo');
}
ui.friends.addEventListener('click',()=>void openFriends());ui.board.addEventListener('click',()=>void openBoard());
function questJournal(){showReviews();}
ui.quests.addEventListener('click',questJournal);
function map(requestedPage){
 if(ui.modal.open){hide();return;}
 show('여행 지도','모모의 원정길','지도 핀으로 이동하거나 아래 문제를 눌러 바로 코딩해요. 처음 푼 일반·보스 문제마다 보상을 받으면 레벨이 1 올라요.');
 ui.modal.classList.add('map-modal');
 ui.panel.querySelector('.quest-art').remove();
 const chapters=node('div','','map-chapters'),viewport=node('div','','travel-viewport'),art=node('div','','travel-art'),canvas=node('canvas'),pins=node('div','','map-pins'),caption=node('p','','map-caption');
 canvas.width=920;canvas.height=330;art.append(canvas,pins);viewport.append(art);ui.panel.append(chapters,viewport,caption);
 const colors=[['#e9f5dc','#9bcbb0','#729b7c'],['#e8f2ed','#a3caba','#6e9e9e'],['#e7ecf5','#a3b8d1','#7386b2']];
 const groups=curriculumChapters.map((chapter,i)=>[zones[i*6].name+' · '+advanced.names[i],...colors[i%3]]);
 const spots=[[72,218],[202,130],[330,215],[460,122],[590,215],[720,120],[850,217]];
 let page=Number.isInteger(requestedPage)&&groups[requestedPage]?requestedPage:advanced.isDungeon(state.zone)?advanced.stageOf(state.zone):Math.floor(state.zone/6);
 const dungeonSlot=node('div','','dungeon-choice'),study=node('div','','study-links');
 ui.panel.append(study,dungeonSlot);
 function drawPage(){
  const [title,sky,hill,shade]=groups[page],c=canvas.getContext('2d'),unlocked=zones.map((z,i)=>({z,i})).filter(({i})=>i<advanced.baseCount&&Math.floor(i/6)===page&&canTravel(state,i));
  c.clearRect(0,0,920,330);
  const paper=c.createLinearGradient(0,0,0,330);paper.addColorStop(0,'#fff5d8');paper.addColorStop(1,'#f5e5bd');c.fillStyle=paper;c.fillRect(0,0,920,330);
  c.fillStyle=sky;c.beginPath();c.ellipse(270,132,390,145,0,0,Math.PI*2);c.ellipse(755,183,340,145,0,0,Math.PI*2);c.fill();
  c.fillStyle=hill;for(const [x,y,r] of [[30,280,210],[320,305,235],[685,295,245],[960,280,170]]){c.beginPath();c.ellipse(x,y,r,82,0,0,Math.PI*2);c.fill();}
  c.strokeStyle='#fff9e2';c.lineWidth=25;c.lineCap='round';c.beginPath();c.moveTo(0,260);c.bezierCurveTo(180,276,275,310,378,272);c.bezierCurveTo(545,218,705,290,930,265);c.stroke();
  c.strokeStyle='#bbd9d4';c.lineWidth=12;c.beginPath();c.moveTo(0,260);c.bezierCurveTo(180,276,275,310,378,272);c.bezierCurveTo(545,218,705,290,930,265);c.stroke();
  for(let n=0;n<32;n++){const x=35+n*29,y=45+(n*47)%205;if(spots.some(([px,py])=>Math.abs(px-x)<54&&Math.abs(py-y)<47))continue;
   c.fillStyle=n%3?'#94bd94':shade;c.beginPath();c.arc(x,y,8+n%4*2,0,Math.PI*2);c.fill();c.fillStyle='#876e58';c.fillRect(x-1,y+8,3,9);
  }
  for(const [x,y,r] of [[90,70,34],[530,45,22],[800,54,28]]){c.fillStyle='#fff8d5';c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();}
  for(const [x,y] of [[45,147],[315,89],[638,91],[776,283]]){c.fillStyle='#f1bf9e';c.beginPath();c.arc(x,y,5,0,Math.PI*2);c.fill();c.fillStyle='#fff5cd';c.beginPath();c.arc(x,y,2,0,Math.PI*2);c.fill();}
  c.strokeStyle='#fff8e7';c.lineWidth=18;c.beginPath();if(advanced.unlocked(state,page))unlocked.push({i:advanced.baseCount+page,z:zones[advanced.baseCount+page]});c.moveTo(...spots[0]);for(let n=1;n<unlocked.length;n++){const [x,y]=spots[n];c.lineTo(x,y);}c.stroke();
  c.strokeStyle='#b88d67';c.lineWidth=8;c.setLineDash([9,10]);c.stroke();c.setLineDash([]);
  c.fillStyle='#fffaf0e0';c.beginPath();c.roundRect(20,8,310,66,16);c.fill();
  c.fillStyle='#426955';c.font='bold 26px system-ui';c.fillText(title,33,39);
  c.fillStyle='#52725b';c.font='bold 14px system-ui';c.fillText('발자국을 눌러 이동해요',34,62);
  pins.replaceChildren();
  for(const {z,i} of unlocked){
   const [x,y]=spots[i>=advanced.baseCount?6:i%6],pin=action('',()=>travel(i),'map-pin'),dot=node('span',i===state.zone?'★':'●','map-pin-dot'),name=node('span',(state.qs[i]===3?'✓ ':'')+z.name,'map-pin-name');
   pin.style.left=x/920*100+'%';pin.style.top=y/330*100+'%';pin.setAttribute('aria-label',z.name+(i===state.zone?' · 현재 위치':' · 이동'));pin.setAttribute('aria-current',i===state.zone?'location':'false');pin.append(dot,name);pins.append(pin);
  }
  study.replaceChildren();
  for(let n=0;n<6;n++){
   const i=page*6+n,z=zones[i],q=state.qs[i];
   const b=action((q===3?'✓ ':n===5?'★ ':'')+z.title,()=>{
    if(!travel(i))return;
    if(q===3){if(n===5&&!state.bossWins.includes(i))flash('오른쪽 끝에서 보스와 대결하세요!');else showReviews(i);return;}
    if(q===2)return reopenCorrectAnswer(i);
    if(!q)accept(state,i);
    state.bags[i]=7;commit();status();notebook(i);
   },'secondary');
   b.append(node('small',q===3?(n===5&&!state.bossWins.includes(i)?'보스 대결':'복습'):q===2?'보상 받기':'바로 코딩'));
   study.append(b);
  }
  const unlockedDungeon=advanced.unlocked(state,page);
  dungeonSlot.replaceChildren(unlockedDungeon?action(advanced.names[page]+' 심화 던전 입장',()=>travel(advanced.baseCount+page)):node('p','이곳의 보스를 클리어하면 심화 던전이 열려요.'));
  dungeonSlot.append(action((page>=8&&page!==17?'실험 · ':'이벤트 · ')+zones[page*6].eventName,()=>villageEvent(page)),action('전체 이벤트 게임',()=>festivalMenu(page),'secondary'));caption.textContent='Lv. '+(1+experience(state)/90)+' · 전체 '+experience(state)/90+'/'+advanced.baseCount+' 완료 · '+advanced.names[page]+' · ✓ 보상 수령';
  for(const button of chapters.children)button.setAttribute('aria-pressed',String(Number(button.dataset.page)===page));
 }
 for(const p of advanced.stageOrder)if(zones.some((_,i)=>i<advanced.baseCount&&Math.floor(i/6)===p&&canTravel(state,i))){
  const button=action(zones[p*6].name+' · '+state.qs.slice(p*6,p*6+6).filter(v=>v===3).length+'/6',()=>{page=p;drawPage();},'map-chapter');button.dataset.page=p;chapters.append(button);
 }
 drawPage();
}
const animalNames={rabbit:'토끼',tiger:'호랑이',lion:'사자',fox:'여우',bear:'곰',cat:'고양이'};
function chooseCharacter(){
 show('나의 원정대','함께 떠날 동물을 골라 주세요','어떤 동물이든 같은 퀘스트를 즐길 수 있어요. 나중에 상점에서 옷과 액세서리를 꾸밀 수 있어요.');
 const grid=node('div','','animal-grid');
 for(const [id,name] of Object.entries(animalNames)){
  const pic=node('canvas');pic.width=pic.height=112;paintedWorld.portrait(pic,id,{});
  const b=action(name,()=>{chooseAnimal(state,id);commit();ui.close.hidden=false;ui.modal.close();status();flash(name+'와 함께 모험 시작!',3000);},'animal-choice');b.prepend(pic);grid.append(b);
 }
 ui.panel.append(grid);ui.close.hidden=true;
}
const slotNames={outfit:'옷',weapon:'무기',bag:'가방',glasses:'안경·선글라스',feet:'신발',accessory:'액세서리',head:'모자',charm:'머리 위 효과'};
function animateKeycap(model,equipment){
 const tick=t=>{
  if(!ui.modal.open||!model.isConnected)return;
  const wear=equipment();
  if(wear.keyring||wear.charm==='enter-key')paintedWorld.previewAvatar(model,state.animal,wear,{time:t});
  requestAnimationFrame(tick);
 };
 requestAnimationFrame(tick);
}
function openShop(initialPreview=null,special=false,initialCategory="all"){
 if(state.animal===null)return;
 show(special?'마을의 한정 상점':'꾸미기 상점',special?'스페셜 상점':'원정대 아이템 상점',special?'카페 간식과 특별 아이템을 모았어요. 그림을 누르면 내 캐릭터에 장난감 무기나 머리 위 효과를 미리 적용해 볼 수 있어요.':'아래 아이템 그림을 누르면 내 캐릭터에게 무료로 입혀볼 수 있어요. 구입하면 바로 착용되고, 장비창에서 다시 바꿀 수 있어요.');
 ui.panel.querySelector('.quest-art img').src='./boutique.webp';ui.panel.querySelector('.quest-art').style.height='156px';const balance=node('p','보유 코인: '+state.coins,'shop-balance'),categories=node('div','','shop-categories'),list=node('div','','shop-grid');
 const fitting=node('div','','fitting-room'),model=node('canvas'),info=node('div','','fitting-info');
 model.width=210;model.height=185;model.setAttribute('role','img');
 const gold=node('span','','gold-coin');gold.setAttribute('aria-hidden','true');balance.append(gold);
 fitting.append(model,info);ui.panel.append(balance,fitting,categories,list);
 const products=shopItems.filter(item=>(special===isSpecialItem(item)));
 let previewId=products.some(item=>item.id===initialPreview)?initialPreview:null;
 let selectedCategory=initialCategory;
 const matches=(item,key)=>key==='all'||key===item.slot;
 for(const [slot,label] of (special?[['all','전체'],['charm','머리 위 효과'],['weapon','장난감 무기']]:[['all','전체'],['outfit','옷'],['weapon','무기'],['accessory','액세서리'],['bag','가방'],['glasses','안경·선글라스'],['feet','신발'],['head','모자']])){
  const tab=action(label,()=>{selectedCategory=slot;if(slot!=="all"&&!products.some(item=>item.id===previewId&&matches(item,slot))){previewId=null;updatePreview();}updateCategory();},'shop-category');tab.dataset.slot=slot;categories.append(tab);
 }
 function updateCategory(){
  categories.querySelectorAll('button').forEach(tab=>{const active=tab.dataset.slot===selectedCategory;tab.classList.toggle('active',active);tab.setAttribute('aria-pressed',String(active));});
  list.querySelectorAll('.shop-item').forEach(card=>{card.hidden=!matches(card.dataset,selectedCategory);});
 }
 function outfitFor(id){const equipment={...state.equipped};const item=shopItems.find(entry=>entry.id===id);if(item)equipment[item.slot]=id;return equipment;}
 function updatePreview(){
  const selected=shopItems.find(item=>item.id===previewId);
  paintedWorld.previewAvatar(model,state.animal,outfitFor(previewId));
  info.replaceChildren(node('strong','내 캐릭터'));
  model.setAttribute('aria-label',selected?selected.name+' 착용 미리보기 · 내 캐릭터':'내 캐릭터');
  if(selected){
   info.append(node('p',selected.name+' · '+slotNames[selected.slot]+' · '+selected.price+'코인'));
   if(selected.description)info.append(node('p',selected.description));
   const owned=state.owned.includes(selected.id);
   info.append(node('p',owned?'이미 구매한 아이템이에요. 장비창에서 바꿔 입을 수 있어요.':'미리보기 중 · 아직 구매되지 않았어요.'));
   const buyButton=action(owned?'장비창 열기':state.coins<selected.price?'코인 부족':'구입하기',()=>{
    if(owned){openEquipment();return;}
    if(!buy(state,selected.id))return;commit();status();chime(660);openShop(selected.id,special,selectedCategory);
   });buyButton.disabled=!owned&&state.coins<selected.price;info.append(buyButton);
  }else info.append(node('p','아래 아이템 이미지를 눌러 입혀보세요.'));
  list.querySelectorAll('.shop-item').forEach(card=>card.classList.toggle('previewing',card.dataset.itemId===previewId));
 }
 for(const item of products){
  const card=node('button','','shop-item');card.type='button';
  card.dataset.itemId=item.id;
  card.dataset.slot=item.slot;
  card.setAttribute('aria-label',item.name+' · '+(state.owned.includes(item.id)?'보유 중':'가격 '+item.price+'코인')+' · 입어보기');
  const thumb=node('canvas');thumb.width=110;thumb.height=110;thumb.setAttribute('aria-hidden','true');
  card.append(thumb);
  paintedWorld.itemIcon(thumb,item.id);
  card.addEventListener('click',()=>{previewId=item.id;updatePreview();fitting.scrollIntoView({block:'nearest'});});list.append(card);
 }
 updateCategory();updatePreview();animateKeycap(model,()=>outfitFor(previewId));
 repaintWardrobe=()=>{
  if(!ui.panel.contains(model))return;
  paintedWorld.previewAvatar(model,state.animal,outfitFor(previewId));
  list.querySelectorAll('.shop-item').forEach(card=>paintedWorld.itemIcon(card.querySelector('canvas'),card.dataset.itemId));
 };
}
function openEquipment(category='all'){
 if(typeof category!=='string')category='all';
 if(state.animal===null)return;
 show('나의 소지품','장비창','사냥 코인과 장비는 나만 얻어요. 직접 버린 장비만 다른 사람이 주울 수 있어요.');
 const fitting=node('div','','fitting-room'),model=node('canvas'),info=node('div','','fitting-info');
 model.width=210;model.height=185;model.setAttribute('role','img');model.setAttribute('aria-label','현재 장비를 착용한 내 캐릭터');
 paintedWorld.previewAvatar(model,state.animal,state.equipped);
 info.append(node('strong','내 캐릭터'));
 for(const slot of ['outfit','weapon','accessory','bag','glasses','feet','head','charm'])info.append(node('p',slotNames[slot]+': '+(shopItems.find(item=>item.id===state.equipped[slot])?.name||(slot==='outfit'?'기본':'없음'))));
 fitting.append(model,info);ui.panel.append(fitting);
 animateKeycap(model,()=>state.equipped);stable();
 info.append(node('p','키링: '+ringName(state.equipped.keyring)));
 const tabs=node('div','','shop-categories'),list=node('div','','equipment-grid');
 for(const [slot,label] of Object.entries({all:'전체',keyring:'키링',...slotNames})){
  const tab=action(label,()=>openEquipment(slot),'shop-category');
  tab.classList.toggle('active',slot===category);tab.setAttribute('aria-pressed',String(slot===category));tabs.append(tab);
 }
 ui.panel.append(tabs);
 if(category==='keyring')ui.panel.append(node('p','키링 '+state.rings.length+' / 12 · 마을의 가챠샵과 인형뽑기에서만 얻어요. 가방이 없으면 허리에 달아요.'));
 if(category==='keyring'||category==='all')addRingCards(list,category);
 for(const id of new Set(state.owned)){
  const item=shopItems.find(entry=>entry.id===id);if(!item||(category!=='all'&&category!==item.slot))continue;
  const card=node('div','','equipment-item'),thumb=node('canvas');card.dataset.itemId=item.id;thumb.width=94;thumb.height=94;thumb.setAttribute('role','img');thumb.setAttribute('aria-label',item.name+' 이미지');paintedWorld.itemIcon(thumb,item.id);
  const wearing=state.equipped[item.slot]===item.id;
  const button=action(wearing?'벗기':'착용하기',()=>{if(!equip(state,id))return;commit();status();chime(620);openEquipment(category);});
  card.append(thumb,node('strong',item.name+' ×'+state.owned.filter(v=>v===id).length),button,action('판매 · '+Math.floor(item.price/2)+'코인',()=>confirmTrade(item,'sell'),'secondary'),action('버리기',()=>confirmTrade(item,'discard'),'secondary'));if(estate.gifted&&state.owned.filter(v=>v===id).length===1){card.lastChild.remove();card.lastChild.remove();card.append(node('small','드레스룸 선물'));}list.append(card);
 }
 if(!list.children.length)ui.panel.append(node('p',category==='all'?'보유한 장비가 없어요. 키링 탭에서 수집 목록을 확인하세요.':'보유한 '+slotNames[category]+' 아이템이 없어요.'));
 ui.panel.append(list);if(category!=='keyring')ui.panel.append(action('상점으로 가기',()=>openShop()));
 repaintWardrobe=()=>{
  if(!ui.panel.contains(model))return;
  paintedWorld.previewAvatar(model,state.animal,state.equipped);
  for(const card of list.children)if(card.dataset.itemId)paintedWorld.itemIcon(card.querySelector('canvas'),card.dataset.itemId);
 };
}
function rewardScreen(i){
 show('퀘스트 완료','보상 받기',zones[i].finish);
 const reward=action('보상 받기 · Enter · 90 XP + 20코인',async()=>{
  if(reward.disabled)return;reward.disabled=true;
  try{
   if(!await flushSync())throw Error('진행 기록을 저장한 뒤 다시 시도해 주세요.');
   const result=await apiRequest('reward',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({zone:i,progress:state,answer:read(practiceKey(i)+'.output')?.trim().split(/\r?\n/).at(-1)||undefined})});
   Object.assign(state,restoreProgress(result.progress));commit();status();hide();
   flash(result.claimed?'레벨업! Lv. '+(1+experience(state)/90)+'\n+90 XP · 🪙 20코인!':'이미 받은 퀘스트 보상이에요.',3500);chime(780);
  }catch(err){reward.disabled=false;flash(err.message,3000);}
 });
 reward.dataset.rewardClaim='true';reward.setAttribute('aria-keyshortcuts','Enter');ui.panel.append(reward);reward.focus();
}
function showCorrectAnswer(i,code,output,editor,run){
 editor.readOnly=true;run.disabled=true;
 save(practiceKey(i)+'.output',output);
 const lastLine=String(output).trim().split(/\r?\n/).at(-1)?.trim()||'';
 const result=node('div','','answer-review');
 result.append(node('strong','정답이에요! 다른 방식으로 풀어도 결과가 맞으면 성공이에요.'),
  node('p',zones[i].graphTask?'그래프 정답: '+zones[i].graphTask.label:'내가 출력한 답: '+lastLine+' · 목표 답: '+zones[i].answer),node('p','내가 작성한 전체 코드:'),node('pre',code));
 if(zones[i].solution)result.append(node('p','모범 풀이 · 함께 비교해 봐요:'),node('pre',zones[i].solution));
 if(i===58)result.append(node('p','K=5는 검증 정확도 80%, 전부 양품으로 찍으면 75%예요. 실제 불량은 5건인데 모델은 3건만 불량으로 판정했어요.'));
 if(i===59)result.append(node('p','K=15는 검증에서 95%, 마지막 시험에서 70%를 맞혔어요. 검증과 테스트 결과는 다를 수 있어요.'));
 const next=action('정답 확인했어요 · Enter로 보상 화면',()=>rewardScreen(i));
 next.dataset.successNext='true';next.setAttribute('aria-keyshortcuts','Enter');
 result.append(next);ui.panel.append(result);next.focus();
}
function reopenCorrectAnswer(i){
 show('파이썬 퀘스트 성공','내가 쓴 코드와 정답',zones[i].title);
 const saved=node('pre',read(solutionKey(i))?visibleSubmission(zones[i],read(solutionKey(i))):(read(practiceKey(i))??read(key+'.v2.code.'+i)??zones[i].code));
 saved.setAttribute('aria-label','내가 입력한 파이썬 코드');ui.panel.append(saved);
 const result=node('div','','answer-review');
 result.append(node('strong','정답: '+(zones[i].graphTask?.label||zones[i].answer)));
 if(zones[i].solution)result.append(node('p','풀이 예시:'),node('pre',zones[i].solution));
 const next=action('확인했어요 · Enter로 보상 화면',()=>rewardScreen(i));
 next.dataset.successNext='true';next.setAttribute('aria-keyshortcuts','Enter');result.append(next);ui.panel.append(result);next.focus();
}
function attack(skillId){
 if(ui.modal.open||state.animal===null)return;
 const skill=skills.find(x=>x.id===(typeof skillId==='string'?skillId:ui['skill-select'].value)),level=1+experience(state)/90;
 if(!skill||level<skill.level)return;
 const damage=attackPower(skill,level);
 if(performance.now()-lastAttack<skill.cooldown)return;
 lastAttack=performance.now();px.attackUntil=lastAttack+380;px.attackKind=skill.id;burst={x:px.x,y:px.y-27,started:now,range:skill.range,color:skill.color,id:skill.id,damage};chime(skill.id==='rainbow'?890:skill.id==='breeze'?720:540);
 let hits=0;
 if(active().questType==='strike')active().items.forEach(([x,y],n)=>{if(Math.abs(px.x-x)<=skill.range&&Math.abs(px.y-25-y)<65)advanceTask(state.zone,n)});
 active().foes.forEach((foe,index)=>{
  if(defeated.has(index)||Math.abs(px.x-enemyX(foe,now))>skill.range||Math.abs(px.y-GROUND)>95)return;
  foeHP[index]=Math.max(0,foeHP[index]-damage);if(foeHP[index]>0)return;
  defeated.add(index);if(active().questType==='hunt')advanceTask(state.zone,[0,1,2].find(j=>!(state.bags[state.zone]&(1<<j))));drops.push({foe:index,x:enemyX(foe,now),value:2+Math.floor(bountyZone()/3)+advanced.bonusCoin(state.zone,index)});hits++;void maybeDrop(index);
 });
 if(bossZones.includes(state.zone)&&state.qs[state.zone]===3&&!state.bossWins.includes(state.zone)&&Math.abs(px.x-bossX())<skill.range+35&&Math.abs(px.y-GROUND)<100){
  const i=state.zone;state.bossHPs[i]=Math.max(0,state.bossHPs[i]-Math.max(damage,Math.ceil(bossMax(i)/16)));
  if(state.bossHPs[i]===0){state.bossWins.push(i);state.bossDefeated=state.bossWins.includes(finalZone);state.coins+=20+i*2;flash(active().boss+' 처치! '+active().honor+' · '+advanced.names[Math.floor(i/6)]+' 심화 던전 개방!',3500);}
  else flash(active().boss+' 남은 HP '+state.bossHPs[i],1800);
  commit();status();chime(920);
  if(state.bossWins.includes(i)){bossChoices(i);if(state.qs.slice(0,48).every(q=>q===3))void flushSync().then(()=>loadEstate(true));}
 }
 if(hits&&active().questType!=='hunt')flash('슬라임 '+hits+'마리 처치! 내 전용 코인을 주워요.',1700);
}
async function maybeDrop(index){
 const i=state.zone,key=i+':'+index;if(state.monsterDrops.includes(key)||i===0)return;
 const bytes=new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(nickname+':'+i+':'+index)));
 if(!advanced.isDungeon(i)&&bytes[0]%10>=3)return;
 try{const result=await apiRequest('drop',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({zone:i,foe:index})});
  if(result.dropped){state.monsterDrops.push(key);if(!state.owned.includes(result.item))state.owned.push(result.item);commit();flash('내 전용 장비 획득! '+shopItems.find(item=>item.id===result.item)?.name+' · 장비창에서 확인',3000);}
 }catch{}
}
ui.attack.addEventListener('click',()=>attack());
document.getElementById('basic-attack').addEventListener('click',()=>attack('tap'));
document.getElementById('drop-platform').addEventListener('click',()=>{dropUntil=performance.now()+(active().village?135:420);});
function bossChoices(i){
 const stage=Math.floor(i/6);
 show(zones[i].boss+' 처치 · '+zones[i].honor,i===finalZone?'원정대 깃발을 올렸어!':'단원 보스 완료!',advanced.names[stage]+' 칭호를 얻었어요. 심화 던전은 지도에서 언제든 다시 방문할 수 있어요.');
 ui.panel.append(action(advanced.names[stage]+' 문법집 읽기',()=>books(stage)));
 if(i===finalZone&&!state.finale){state.finale=true;commit();status();}
 const enter=action('심화 던전 입장',async()=>{
  enter.disabled=true;await flushSync();if(!travel(advanced.baseCount+stage))enter.disabled=false;
 });
 ui.panel.append(enter,i!==finalZone?action('다음 마을',()=>travel(advanced.nextMap(i))):action('계속 탐험하기',hide,''));
}
function advancedBoard(stage){
 const q=advanced.next(state,stage),cleared=(state.advancedClaims||[]).filter(id=>id.startsWith('a'+stage+'-')).length;
 if(q){notebook(state.zone,q);return;}
 show('선택형 심화 던전', '새 문제가 없어요', '준비된 '+cleared+'문제를 모두 풀었어요. 완료한 문제는 Q 퀘스트 기록에서 다시 볼 수 있어요.');
 ui.panel.append(action('보스 맵으로 돌아가기',()=>travel(advanced.bossFor(stage))));
}
function advancedSolved(q,code,out,editor,run){
 editor.readOnly=true;run.disabled=true;
 const card=node('div','','answer-review');
 card.append(node('strong','맞았어요!'),node('p','내가 출력한 답: '+q.answer),node('pre',code),node('strong','풀이 예시'),node('pre',q.solution));
 const claim=action('보상 받기 · Enter · 30코인',async()=>{
  if(claim.disabled)return;claim.disabled=true;
  try{
   await flushSync();
   const r=await apiRequest('advanced/reward',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({id:q.id,output:out})});
   Object.assign(state,restoreProgress(r.progress));save(key,JSON.stringify(state));status();
   card.append(node('p',r.claimed?'30코인을 받았어요.':'이미 보상을 받은 문제예요.'),action('다음 심화 문제',()=>advancedBoard(q.stage)),action('던전 계속 둘러보기',hide,''));
   claim.remove();chime(720);
  }catch(err){claim.disabled=false;flash(err.message);}
 });
 claim.dataset.rewardClaim='true';card.append(claim);ui.panel.append(card);claim.focus();
}
function mapTarget(event){
 const rect=cv.getBoundingClientRect(),z=active();
 const x=camera+(event.clientX-rect.left)*screenWidth()/rect.width;
 const y=(event.clientY-rect.top)*460/rect.height;
 const hit=(cx,top,bottom,r)=>Math.abs(cx-x)<=r&&y>=top&&y<=bottom;
 if(hit(z.guideX??npcX,287,396,46))return {type:'npc'};
 if(!z.village)return;
 for(const type of ['capsule','claw'])if(hit(z.stops[type],297,412,48))return {type};
 if(hit(z.stops.forest,296,396,43))return {type:'forest'};
 for(const type of ['omok','ranking','photo']){
  if(hit(z.stops[type],z.floors.social-81,z.floors.social+22,type==='ranking'?51:45))return {type};
 }
 if(hit(z.floors.restaurantX,z.floors.dining-128,z.floors.dining+6,82))return {type:'hotpot'};
 if(state.zone===0&&hit(670,202,389,85))return {type:'special'};
}
cv.addEventListener('pointermove',event=>{
 if(event.pointerType==='mouse')cv.style.cursor=mapTarget(event)?'pointer':'';
});
// Browsers also dispatch click after a completed tap, but not after a scroll.
cv.addEventListener('click',event=>{
 if(ui.modal.open||!signedIn||!state.animal||event.button!==0)return;
 const target=mapTarget(event);if(target)interact(target);
});
function interact(target){
 if(ui.modal.open)return;
 const p=target||nearby(),i=state.zone,z=active(),q=state.qs[i];
 if(!p){flash('NPC나 포털 가까이에서 ↑를 눌러요.',1300);return;}
 if(p.type==='hotpot')return openHotpot();
 if(p.type==='house')return frontDoor();
 if(p.type==='forest')return festivalMenu(i/6);
 if(p.type==='loot')return trade('pickup',p.loot.item,p.loot.id);
 if(p.type==='board'){void openBoard();return;}
 if(p.type==='special'){openShop(null,true);return;}
 if(['capsule','claw'].includes(p.type))return openArcade(p.type);
 if(p.type==='omok'){void openOmok();return;}
 if(p.type==='ranking'){void openRanking();return;}
 if(p.type==='photo'){openPhoto();return;}
 if(advanced.isDungeon(i)){const stage=advanced.stageOf(i);if(p.type==='npc')advancedBoard(stage);else if(p.type==='back'||p.type==='gate')travel(advanced.bossFor(stage));return;}
 if(p.type==='back'){travel(advanced.prevMap(i));return;}
 if(p.type==='gate'){
  travel(advanced.nextMap(i));
  return;
 }
 if(q===0){
  show('새 퀘스트 · '+advanced.names[z.chapter]+' · 90 XP',z.npc,z.desc);
  ui.panel.append(node('p','먼저 해 볼 모험 · '+z.mission,'story-challenge'));
  const receive=action('퀘스트 받기 · Enter',()=>{if(accept(state,i)){if(z.questType==='hunt'){defeated.clear();resetFoes();}commit();status();chime(438);}hide();flash(z.title+' · 퀘스트 시작');});
  receive.dataset.questAccept='true';
  receive.setAttribute('aria-keyshortcuts','Enter');
  const choices=node('div','','modal-actions quest-choices');
  const direct=action('바로 코딩하기',()=>{if(accept(state,i)){state.bags[i]=7;commit();status();notebook(i);}},'secondary');
  direct.dataset.startCoding='true';direct.setAttribute('aria-keyshortcuts','Enter');choices.append(receive,direct);
  ui.panel.append(choices);
  receive.focus();
  return;
 }
 if(q===1&&count(state,i)===3){notebook(i);return;}
 if(q===1){show('진행 중',z.npc,z.questType==='climb'?'높은 발판 끝의 보물을 찾아 줘. ↓를 누른 채 Alt를 누르면 발판을 내려가요.':z.mission+' '+count(state,i)+' / 3');const direct=action('바로 코딩하기 · Enter',()=>{state.bags[i]=7;commit();status();notebook(i);});direct.dataset.startCoding='true';direct.setAttribute('aria-keyshortcuts','Enter');ui.panel.append(direct);direct.focus();return;}
 if(q===2){reopenCorrectAnswer(i);return;}
 show('완료한 퀘스트',z.npc,z.finish);
}
function notebook(i,extra,practice=false){
 ++token;
 const started=performance.now();
 const z=extra||zones[i],draft=practiceKey(extra?.id??i,practice);
 show(practice?'다시 풀기 · 복습 전용':extra?advanced.names[z.stage]+' 심화 던전 · 30코인':'코딩 퀘스트 · '+advanced.names[z.chapter]+' · '+z.name,z.title,z.story.split('\n')[0]);
 ui.panel.append(storyRequest(z.story));
 if(z.graphTask)ui.panel.append(node('small','그래프를 직접 그리면 정답을 확인해요. 숫자나 글자를 출력하지 않아도 돼요.','quest-answer-tip'));
 if(Number.isFinite(Number(z.answer)))ui.panel.append(node('small','답은 숫자만 출력해도 돼요. 정답을 만드는 방법과 변수 이름은 자유예요.','quest-answer-tip'));
 const guide=starterFor(z,extra?.id??i),data=lessonDataFor(z);
 const fixed=node('section','','quest-fixed'),setup=lessonDataPanel(z);
 fixed.hidden=!data;
 if(z.chapter>=8&&z.chapter!==9&&z.chapter!==17)ui.panel.append(machineLab(z.chapter));
 if(z.chapter===9){
  const notes=node('details','','quest-hint');
  notes.append(node('summary','실습 노트 · 데이터 확인과 분할 기준'),
   node('p','연습용 가상 데이터예요. 실제 과제처럼 센서값을 그대로 사용하고 파이프 번호와 최종 판정은 X에서 제외해요. 한 파이프가 여러 세트에 걸칠 수 있어 새 파이프에 대한 성능으로 해석할 수 없어요.'),
   node('pre','print(weld.head())\nweld.info()\nprint(weld.describe())\nprint(weld["FIN_JGMT"].value_counts())\nprint(weld["FIN_JGMT"].value_counts(normalize=True))\nprint(weld.isna().sum().sum())\nprint(weld.duplicated().sum())'),
   node('p','필요한 도구는 준비돼 있어요. train_test_split, KNeighborsClassifier, accuracy_score를 바로 사용하세요. 훈련과 검증에는 테스트 세트를 섞지 마세요.'));
  ui.panel.append(notes);
 }
 fixed.append(node('strong','주어진 데이터 · 이름과 실제 값'),setup);
 const colab=node('details','','colab-setup');colab.append(node('summary','모든 퀘스트 공통 · Colab 환경 준비 코드'),node('pre','%pip install koreanize-matplotlib -q  # 그래프 한글 글꼴\nimport os  # 폴더와 파일\nimport numpy as np  # 숫자 배열\nimport pandas as pd  # 표\nimport matplotlib.pyplot as plt  # 그래프\nimport seaborn as sns  # 통계 그래프\nimport plotly.express as px  # 대화형 그래프\nimport koreanize_matplotlib  # 한글 글꼴'));
 const editor=node('textarea','','quest-editor');editor.wrap='soft';const savedDraft=read(draft);
 const hasDraft=savedDraft?.split('\n').some(line=>line.trim()&&!line.trim().startsWith('#'));
 let guided=!!guide&&(!hasDraft||read(draft+'.mode')==='guide');
 editor.value=guided?(hasDraft?savedDraft:guide.template):(savedDraft??'');editor.setAttribute('aria-label','Python 풀이 입력창');editor.spellcheck=false;editor.autocapitalize='off';
 editor.addEventListener('input',()=>{save(draft,editor.value);save(draft+'.mode',guided?'guide':'free')});
 const helper=node('div','','gap-helper'),choices=node('div','','modal-actions'),feedback=node('span');
 feedback.setAttribute('role','status');
 function replaceCode(value){editor.value=value;editor.dispatchEvent(new Event('input',{bubbles:true}));}
 if(guide){
  const modes=node('div','','modal-actions'),toggle=action('',()=>{
   if(editor.readOnly||run.disabled)return;
   save(draft+(guided?'.guidedCopy':'.freeCopy'),editor.value);
   guided=!guided;
   replaceCode(read(draft+(guided?'.guidedCopy':'.freeCopy'))??(guided?guide.template:''));
   refresh();res.textContent='여기에 실행 결과가 나와요.';errBox.hidden=true;
  },'secondary');
  function refresh(){
   toggle.textContent=guided?'직접 작성하기':'빈칸으로 연습하기';
   choices.hidden=!guided;choices.style.display=guided?'flex':'none';
   feedback.textContent=guided?(editor.value.includes('___')?'___에 들어갈 보기를 고르거나 직접 써 보세요.':'코드 실행을 눌러 결과를 확인해 보세요.'):'원하는 방법으로 작성해 보세요.';
  }
  modes.append(node('strong','내 풀이'),toggle);
  for(const option of guide.options)choices.append(action(option,()=>{
   if(editor.readOnly||run.disabled)return;
   if(!editor.value.includes('___')){feedback.textContent='빈칸을 다시 보려면 빈칸 복원을 눌러 주세요.';return;}
   if(option!==guide.answer){feedback.textContent='다시 골라 봐요. '+prompts[0];return;}
   replaceCode(editor.value.replace('___',option));refresh();
  },'secondary'));
  choices.append(action('빈칸 복원',()=>{
   if(editor.readOnly||run.disabled)return;
   if(editor.value!==guide.template&&editor.value!==guide.template.replace('___',guide.answer)&&!window.confirm('작성한 부분을 지우고 처음 빈칸으로 돌아갈까요?'))return;
   replaceCode(guide.template);refresh();
  },'secondary'));
  helper.append(modes,feedback,choices);refresh();
 }else{
  const length=z.solution?.trim().split('\n').length||1;
  helper.append(node('strong',extra?.id?'심화 · 직접 작성':i%6<3?'짧게 써 보기':z.boss?'보스 · 종합 실습':'직접 코딩하기'),
   node('small','예시 풀이 기준 '+length+'줄 · 다른 방식도 정답으로 인정해요.'));
  editor.placeholder='여기에 직접 코드를 입력하세요.';
 }
 const prompts=z.hints?.length===3?[...z.hints]:scaffold(z.solution,z.hints?.[0]||'첫 줄부터 필요한 값을 정리해 봐.',z.story);
 if(guide)promptsForGap();
 function promptsForGap(){prompts[2]='이 부분을 채워 보세요. '+guide.answer+' 를 ___ 자리에 넣고 실행해 보세요.\n'+guide.template;}
 const hints=prompts.map((hint,n)=>{const details=node('details','','quest-hint');details.append(node('summary',['1단계 힌트 · 무엇을 구할까?','2단계 힌트 · 함수와 풀이 순서','3단계 힌트 · 풀이 예시'][n]),node(n===2?'pre':'p',hint));return details;});
 const res=node('pre','여기에 실행 결과가 나와요.');res.setAttribute('aria-label','실행 결과');
 const graphs=node('div','','quest-graphs');graphs.hidden=true;
 const errBox=node('div','','python-error');errBox.hidden=true;errBox.setAttribute('role','alert');
 const actions=node('div','','modal-actions'), label=node('span','Tab 들여쓰기 · Enter 자동 들여쓰기 · Ctrl+Enter 실행');label.setAttribute('role','status');
 const run=action('코드 실행',()=>{
  if(run.disabled||editor.readOnly)return;
  if(!editor.value.trim()||(guided&&editor.value.includes('___'))){label.textContent=guided?'먼저 빈칸을 채워 주세요.':'풀이를 한 줄 써 주세요.';editor.focus();return;}
  run.disabled=true;
  const submitted=editor.value;
  // Older drafts from the introductory quests may still use the original names.
  const compat=zones[i]===z?({1:'packs, per_pack, loose = 4, 6, 3',2:'def input(prompt=""): return "모모"',5:'count_text = "9"'})[i]:null;
  const prelude=[z.setup,compat].filter(Boolean).join('\n');
  const code=prelude?prelude+'\n'+submitted:submitted;errBox.hidden=true;
  let out='',timer,graphMatched=false,plotCount=0;
  graphs.textContent='';graphs.hidden=true;
  if(!worker)worker=new Worker('./worker.js?v=6.6.1');const id=++token;
  res.textContent='';label.textContent='Python 준비 중…';
  function finish(s){clearTimeout(timer);if(id===token){label.textContent=s;run.disabled=false;}}
  worker.onerror=()=>{if(id!==token)return;worker.terminate();worker=null;finish('Python을 불러오지 못했어요. 인터넷 연결을 확인해 주세요.');};
  worker.onmessage=({data:m})=>{
   if(id!==token||!ui.modal.open)return;
   if(m.type==='status')label.textContent=m.text;
   if(m.type==='output'){out+=m.text;res.textContent=out;}
   if(m.type==='failed'){
    const offset=prelude?prelude.split('\n').length:0;
    const support=renderPythonError(errBox,m.text.replace(/line (\d+)/g,(raw,n)=>Number(n)>offset?'line '+(Number(n)-offset):raw),submitted,{openHint:()=>{const first=hints[0];if(first){first.open=true;first.querySelector('summary').focus();first.scrollIntoView({block:'nearest'});}}});
    if(!out)res.textContent=support?'준비되면 여기서 결과를 다시 볼 수 있어요.':'아직 출력된 결과가 없어요.';
    finish(support?'서두르지 않아도 괜찮아요.':'고친 다음 Ctrl+Enter로 다시 해봐요.');
   }
   if(m.type==='plot'&&typeof m.src==='string'&&/^[A-Za-z0-9+/=]+$/.test(m.src)){const img=node('img');img.alt='코드로 만든 그래프';img.src='data:image/png;base64,'+m.src;graphs.append(img);graphs.hidden=false;plotCount++;graphMatched=graphMatched||m.matched===true;}
   const graded=z.graphTask?(graphMatched?z.answer:''):out;
   if(!practice&&(m.type==='done'||m.type==='failed'))void recordAttempt(extra?z.id:i,graded,started,m.type==='failed');
   if(m.type==='done'){
    if(!out&&plotCount)res.textContent='그래프 실행 결과';
    if(practice){
     const last=out.trim().split(/\r?\n/).at(-1)?.trim(),expected=String(z.answer).trim();
     const ok=z.graphTask?graphMatched:Boolean(last)&&(last===expected||advanced.validAnswer(last,Number(expected)));
     finish(ok?'정답이에요! 복습 성공 · 기존 보상과 정답은 그대로예요.':'다시 시도해 보세요. 마지막 출력값과 문제의 조건을 비교해 봐요.');
     res.textContent=(out|| (plotCount?'그래프 실행 결과':''))+'\n'+label.textContent;
     if(ok)chime(620);
     return;
    }
    if(extra&&advanced.validAnswer(out,z.answer)){clearTimeout(timer);label.textContent='정답을 확인했어요.';save(solutionKey(z.id),submitted);helper.hidden=true;advancedSolved(z,submitted,out,editor,run);}
    else if(!extra&&checkQuest(state,i,graded)){save(draft,submitted);save(solutionKey(i),submitted);helper.hidden=true;commit();status();chime(650);clearTimeout(timer);showCorrectAnswer(i,submitted,graded,editor,run);if(plotCount)graphs.scrollIntoView?.({block:'nearest'});}
    else finish(z.graphTask?'그래프 종류와 사용한 데이터가 문제와 같은지 확인해 봐요.':'모모: 코드는 잘 실행됐어요. 마지막 출력이 우리가 찾던 값인지 같이 확인해봐요.');
   }
  };
  timer=setTimeout(()=>{if(id===token&&worker){worker.terminate();worker=null;finish('실행 시간이 길어 중지했어요.');}},150000);
  worker.postMessage({code,chapter:z.chapter,graphTask:z.graphTask});
 });
 function edit(key,shift=false){const change=editPythonText(editor.value,editor.selectionStart,editor.selectionEnd,key,shift);if(!change)return;editor.value=change.value;editor.setSelectionRange(change.start,change.end);editor.dispatchEvent(new Event('input',{bubbles:true}));}
 editor.addEventListener('keydown',e=>{
  if(isRunShortcut(e)){e.preventDefault();e.stopPropagation();run.click();return;}
  if(editor.readOnly||e.isComposing||e.keyCode===229||e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.key==='Tab'||e.key==='Enter'){e.preventDefault();e.stopPropagation();edit(e.key,e.shiftKey);}
 });
 const indentButton=action('들여쓰기 4칸',()=>{if(!editor.readOnly){edit('Tab');editor.focus();}},'');
 const normalizeIndent=action('탭을 공백으로 정리',()=>{if(editor.readOnly)return;editor.value=editor.value.replace(/\t/g,'    ');editor.dispatchEvent(new Event('input',{bubbles:true}));editor.focus();},'');
 const tools=node('div','','modal-actions');
 if(Number.isInteger(z.chapter))tools.append(action('문법집 보기',()=>{if(!run.disabled){++token;books(z.chapter,()=>notebook(i,extra,practice))}},'secondary'));
 if(practice){
  tools.append(action('처음부터 다시',()=>{replaceCode(guided?guide.template:'');res.textContent='';errBox.hidden=true;editor.focus()},'secondary'),action('복습 목록',()=>{++token;showReviews()},'secondary'));
 }
 ui.panel.append(tools);
 actions.append(run,label);
 const extras=node('details','','quest-hint'),editing=node('div','','modal-actions');
 editing.append(indentButton,normalizeIndent);
 extras.append(node('summary','들여쓰기 도구와 코랩 설정'),editing,colab);
 ui.panel.append(fixed,helper,editor,actions,res,graphs,errBox,...hints,extras);
 ui.modal.scrollLeft=0;
 if(!window.CSS?.supports('field-sizing','content')){
  let width=0;
  function fit(){
   if(!editor.clientWidth)return;
   const top=ui.modal.scrollTop;
   editor.style.height='auto';
   editor.style.height=Math.ceil(editor.scrollHeight+editor.offsetHeight-editor.clientHeight+1)+'px';
   editor.scrollTop=0;
   ui.modal.scrollTop=top;
  }
  fit();
  editor.addEventListener('input',fit);
  const observer=new ResizeObserver(()=>{
   if(!editor.isConnected){observer.disconnect();return;}
   if(width!==editor.clientWidth){width=editor.clientWidth;fit();}
  });
  observer.observe(editor);
  ui.modal.addEventListener('close',()=>observer.disconnect(),{once:true});
 }
}
ui.talk.addEventListener('click',()=>interact());ui.near.addEventListener('click',()=>interact());ui.map.addEventListener('click',map);ui.shop.addEventListener('click',()=>openShop());ui['special-shop'].addEventListener('click',()=>openShop(null,true));ui.equipment.addEventListener('click',openEquipment);
ui.jump.addEventListener('pointerdown',e=>{
 e.preventDefault();jump=true;
 if(state.equipped.mount==='dragon'){
  ui.jump.setPointerCapture(e.pointerId);flightKeys.add(e.pointerId);
 }
});
for(const event of ['pointerup','pointercancel','lostpointercapture'])ui.jump.addEventListener(event,e=>flightKeys.delete(e.pointerId));
ui.jump.addEventListener('click',e=>{if(e.detail===0)jump=true;});
mobileDirections=installDirectionalControls(input,window,document.querySelectorAll('[data-hold]'),()=>ui.modal.open);
window.addEventListener('pagehide',resetKeys);
document.addEventListener('visibilitychange',()=>{if(document.hidden)resetKeys();});
const direction = e=>['ArrowLeft','KeyA'].includes(e.code)?'left':['ArrowRight','KeyD'].includes(e.code)?'right':null;
addEventListener('keydown',e=>{
 if(ui.modal.open){
  if(e.key==='Enter'&&!e.repeat&&!e.isComposing&&e.keyCode!==229&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.shiftKey){
   const selector='[data-quest-accept], [data-start-coding], [data-success-next], [data-reward-claim]';
   const target=e.target;
   // A focused choice takes priority. Otherwise keep the existing default accept/reward behavior.
   const receive=target?.matches?.(selector)?target:ui.panel.querySelector(selector);
   if(receive&&!receive.disabled&&(target===receive||!target?.closest?.('button,a,summary,input,textarea,select,[contenteditable="true"],[role="button"]'))){e.preventDefault();receive.click();}
  }
  return;
 }
 if(e.target instanceof HTMLInputElement||e.target instanceof HTMLTextAreaElement||e.target instanceof HTMLSelectElement||e.target.isContentEditable)return;
 if(e.key==='Enter'&&signedIn&&!e.isComposing&&e.keyCode!==229&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.shiftKey){
  if(e.target.closest?.('button,a,summary,[role="button"]')&&!input.left.size&&!input.right.size)return;
  e.preventDefault();if(!e.repeat)focusChat();return;
 }
 if(['KeyW','AltLeft','AltRight'].includes(e.code)&&state.equipped.mount==='dragon'&&!downHeld&&!e.ctrlKey&&!e.metaKey){
  e.preventDefault();if(!e.repeat){flightKeys.add(e.code);jump=true;}return;
 }
 if((e.code==='AltLeft'||e.code==='AltRight')&&!e.repeat){e.preventDefault();clearTimeout(altJumpTimer);if(downHeld){jump=false;dropUntil=performance.now()+(active().village?135:420);}else altJumpTimer=setTimeout(()=>{jump=true;},110);return;}
 if(e.code==='ArrowDown'){e.preventDefault();downHeld=true;if(e.altKey&&!e.repeat){clearTimeout(altJumpTimer);jump=false;dropUntil=performance.now()+(active().village?135:420);}return;}
 if((e.code==='ControlLeft'||e.code==='ControlRight')&&!e.repeat){e.preventDefault();attack('tap');return;}
 if(e.isComposing||e.keyCode===229||e.ctrlKey||e.metaKey||e.altKey)return;
 if(e.code==='Space'){e.preventDefault();if(!e.repeat)attack('tap');return;}
 if(e.code==='KeyF'&&!e.repeat){e.preventDefault();attack();return;}
 if(/^Digit[1-9]$/.test(e.code)){
  const skill=skills[Number(e.code.slice(-1))-1];if(skill.level<=1+experience(state)/90){ui['skill-select'].value=skill.id;flash(skill.name+' 선택',850);}return;
 }
 if(e.code==='ArrowUp'&&nearby()&&(!active().village||(!input.left.size&&!input.right.size))){e.preventDefault();if(!e.repeat)interact();return;}
 const d=direction(e);if(d){e.preventDefault();if(e.target!==cv)cv.focus({preventScroll:true});input[d].add(e.code);}
 if(['ArrowUp','KeyW'].includes(e.code)){e.preventDefault();if(!e.repeat)jump=true;}
 if(e.code==='KeyE'&&!e.repeat)interact();if(e.code==='KeyM'&&!e.repeat)map();if(e.code==='KeyQ'&&!e.repeat)questJournal();
});
addEventListener('keyup',e=>{flightKeys.delete(e.code);const d=direction(e);if(d)input[d].delete(e.code);if(e.code==='ArrowDown')downHeld=false;});addEventListener('blur',resetKeys);
function enemyX(e,t){return e[0]+Math.sin(t/870+e[0])*e[1];}
let charge=0,chargeTarget=null;
function advanceTask(i,n){
 if(n==null||!pick(state,i,n))return;
 commit();status();chime(640);flash(count(state,i)===3?'임무 성공! NPC에게 돌아가 코딩해 봐요.':zones[i].item+' '+count(state,i)+' / 3',1600);
}
function step(dt){
 const z=active(),i=state.zone,dir=Number(input.right.size>0)-Number(input.left.size>0);
 if(dir){px.face=dir;px.x=clamp(px.x+dir*(4.6*(1+(mountSpeed[state.equipped.mount]||0)/100))*dt,20,z.span-28);}
 const dragon=state.equipped.mount==='dragon',before=px.y;
 if(dragon&&!downHeld&&now>dropUntil){
  if(jump&&px.on)chime(490);
  if(flightKeys.size||jump)px.vy=jump?-6:Math.max(-6,px.vy-.95*dt);
  else px.vy=Math.min(2.25,px.vy+.3*dt);
  px.y=Math.max(110,px.y+px.vy*dt);
  if(px.y===110)px.vy=0;
 }else{
  if(jump&&px.on&&!dragon){px.vy=-13.6;chime(230);}
  px.vy+=.67*dt;px.y+=px.vy*dt;
 }
 jump=false;px.on=false;
 let landing=GROUND;
 for(const [x,y,w] of z.platforms)if(now>dropUntil&&px.x>=x-8&&px.x<=x+w+8&&before<=y+2&&px.y>=y&&px.vy>=0)landing=Math.min(y,landing);
 if(px.y>=landing){px.y=landing;px.vy=0;px.on=true;}
 if(px.hurt>0)px.hurt=Math.max(0,px.hurt-dt);
 for(const [foeIndex,e] of z.foes.entries()){
  if(defeated.has(foeIndex))continue;
  if(Math.abs(px.x-enemyX(e,now))<25&&px.y>GROUND-22&&px.hurt===0){
   if(before<GROUND-16&&px.vy>0){px.vy=-9.5;chime(320);continue;}
   px.hp--;px.hurt=95;px.x=clamp(px.x-px.face*48,20,z.span-28);px.vy=-5;chime(155);
   if(!px.hp){Object.assign(px,{x:103,y:GROUND,vy:0,face:1,hp:maxHearts(),on:true,hurt:0});flash('모모가 마을 입구에서 다시 일어났어요. 임무 진행도는 그대로예요.');}
   status();
  }
 }
 let charging=false;
 if(state.qs[i]===1&&!['hunt','strike'].includes(z.questType))z.items.forEach(([x,y],n)=>{
  if((state.bags[i]&(1<<n))||Math.abs(x-px.x)>=30||Math.abs(y-(px.y-25))>=26)return;
  if(z.questType==='order'&&n!==z.order.find(j=>!(state.bags[i]&(1<<j))))return;
  if(z.questType==='hold'){
   if(!px.on||dir||input.left.size||input.right.size)return;
   const target=i+':'+n;if(chargeTarget!==target){charge=0;chargeTarget=target;}
   charging=true;charge+=dt;
   if(charge<45)return;
   charge=0;
  }
  advanceTask(i,n);
 });
 if(!charging){charge=0;chargeTarget=null;}
 for(let n=drops.length-1;n>=0;n--)if(Math.abs(drops[n].x-px.x)<30&&px.y>GROUND-72){
  pendingPickups.push({zone:state.zone,foe:drops[n].foe,uid:crypto.randomUUID()});const amount=drops[n].value;drops.splice(n,1);state.coins+=amount;commit();status();flash('🪙 '+amount+'코인 획득!',1400);chime(820);
 }
 const w=screenWidth(),targetCamera=clamp(px.x-w*.38,0,z.span-w);
 camera=w===650?targetCamera:camera+(targetCamera-camera)*Math.min(.17*dt,1);
 hints();
}
function render(){
 const w=screenWidth(),dpr=Math.min(w===650?1.25:2,Math.max(1,devicePixelRatio||1));
 const sw=Math.round(w*dpr),sh=Math.round(460*dpr);
 if(cv.width!==sw||cv.height!==sh){cv.width=sw;cv.height=sh;}
 ctx.setTransform(cv.width/w,0,0,cv.height/460,0,0);
 ctx.imageSmoothingEnabled=true;
 const visibleBubbles={};for(const [name,bubble] of bubbles){if(bubble.until>now)visibleBubbles[name]=bubble.text;else bubbles.delete(name);}
 paintedWorld.draw(ctx,{home:estate.design,owner:estate.winner,w,camera,z:active(),i:state.zone,p:px,t:now,nickname,bubbles:visibleBubbles,npcX:active().guideX??npcX,gateX:gateX(),bossX:bossX(),q:state.qs[state.zone],s:state,enemyX,defeated,foeHP,foeMax:foeMax(),drops,burst,charge,peers,walk:input.left.size>0||input.right.size>0});drawGround();
}
function frame(t){
 if(prev&&t-prev>350)mobileDirections.clear();
 mobileDirections.expire(t);
 const dt=Math.min(2,(t-(prev||t))/16.666);prev=t;now=t;if(toastUntil&&t>toastUntil){ui.toast.textContent='';toastUntil=0;}
 if(!ui.modal.open)step(dt);render();requestAnimationFrame(frame);
}
status();hints();show('우리 반 원정대','저장된 기록 확인 중','서버에서 마지막 플레이 위치를 불러오고 있어요.');ui.close.hidden=true;void bootstrap();requestAnimationFrame(frame);

function festivalMenu(page){
 show('모모 오락실','오늘은 어떤 게임을 할까요?','레벨 1부터 모든 게임에 참여할 수 있어요. 게임을 선택하면 규칙과 시작 버튼이 나와요.');
 const menu=node('div','','shop-categories');
 for(let i=0;i<8;i++)menu.append(action(festivals[i].title,()=>forestRun(i),'secondary'));
 ui.panel.append(menu);
 if(page>=8&&page!==17)ui.panel.append(action('현재 마을의 머신러닝 실험실',()=>villageEvent(page),'secondary'));
 ui.panel.append(action('지도 보기',()=>{hide();map(page)}));
}
function villageEvent(stage){
 if(stage===17)return festivalMenu(stage);
 if(stage<8)return forestRun(stage);
 show('머신러닝 마을',festivals[stage].title,stage>=10?'설정을 바꾸면서 결과가 어떻게 달라지는지 확인해 봐요.':stage===8?'시험용 데이터는 학습할 때 보이지 않도록 따로 보관해요.':'지도를 눌러 새 이웃을 놓고 K를 바꿔 보세요. 가까운 순서대로 투표해요.');
 ui.panel.querySelector('.quest-art').remove();
 ui.panel.append(action('전체 이벤트 게임',()=>festivalMenu(stage),'secondary'),machineLab(stage,true));
}
function machineLab(stage,open=false){
 if(stage>=10)return modelLab(stage,open);
 const wrap=node('details','','ml-lab'),knn=stage===9;
 wrap.open=open;
 const surface=node('canvas'),controls=node('div','','ml-buttons'),note=node('p'),tip=node('small');
 surface.width=840;surface.height=366;surface.setAttribute('role','img');
 note.setAttribute('aria-live','polite');
 wrap.append(node('summary',knn?'KNN 실험실 · 이웃 수 바꾸기':'데이터 실험실 · 학습과 시험 나누기'),surface,controls,note,tip);
 const c=surface.getContext('2d'),colors=['#097976','#bb4a36'];
 const points=[[53,45,0],[87,122,0],[132,72,0],[176,42,1],[218,121,0],[267,68,1],[310,123,1],[358,39,1],[368,98,1]];
 let x=194,y=74;
 function nearest(u,v){return points.slice().sort(([a,b],[d,e])=>((u-a)**2+(v-b)**2)-((u-d)**2+(v-e)**2))}
 function draw(k){
  c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,420,183);
  for(const button of controls.children)button.setAttribute('aria-pressed',String(+button.value===k));
  if(!knn){
   for(let i=0;i<20;i++){
    const a=20+i%5*78,b=10+Math.floor(i/5)*43;
    c.fillStyle=colors[Number(i>=20-k)];c.beginPath();c.roundRect(a,b,68,34,9);c.fill();
    c.fillStyle='white';c.font='bold 14px sans-serif';c.textAlign='center';c.fillText((i>=20-k?'시험 ':'학습 ')+(i+1),a+34,b+22);
   }
   note.textContent='학습 '+(20-k)+'개  ·  시험 '+k+'개  ·  test_size = '+k/20;
   tip.textContent='전체 20개 중 시험용 비율을 바꿔 보세요. 표준화 기준은 학습용으로만 구해요.';
  }else{
   const votes=(u,v)=>nearest(u,v).slice(0,k).reduce((sum,p)=>sum+p[2],0);
   for(let a=0;a<420;a+=4)for(let b=0;b<183;b+=4){c.fillStyle=votes(a+2,b+2)>k/2?'#ffdfcc':'#c5eee6';c.fillRect(a,b,4,4)}
   c.lineWidth=1.6;c.strokeStyle='#594a62';c.setLineDash([4,3]);
   for(const [a,b] of nearest(x,y).slice(0,k)){c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.stroke()}
   c.setLineDash([]);
   for(const [a,b,g] of points){
    c.save();c.translate(a,b);c.fillStyle=colors[g];
    for(const d of [-1,1]){c.beginPath();c.ellipse(d*6,-9,4,g?6:10,d*.36,0,7);c.fill()}
    c.beginPath();c.ellipse(0,0,13,11,0,0,7);c.fill();c.fillStyle='white';
    for(const d of [-1,1]){c.beginPath();c.arc(d*4,-1,1.8,0,7);c.fill()}
    c.restore();
   }
   c.fillStyle='#fff';c.strokeStyle='#554261';c.lineWidth=2;c.beginPath();c.arc(x,y,12,0,7);c.fill();c.stroke();
   c.fillStyle='#554261';c.font='bold 17px sans-serif';c.textAlign='center';c.fillText('?',x,y+6);
   const fox=votes(x,y);
   note.textContent='토끼 '+(k-fox)+'표 · 여우 '+fox+'표  →  '+(fox>k/2?'여우':'토끼')+'로 예측';
   tip.textContent='초록은 토끼, 주황은 여우예요. 그림을 누르거나 방향키로 ?를 옮겨 보세요. 연습용 그림은 문제 데이터와 달라요.';
  }
  surface.setAttribute('aria-label',note.textContent);
 }
 let selected=knn?3:5;
 for(const k of knn?[1,3,5,7,9]:[2,4,5,8,10]){
  const b=action(knn?'K='+k:k*5+'%',()=>draw(selected=k),'secondary');b.value=k;controls.append(b);
 }
 if(knn){
  surface.tabIndex=0;
  surface.onclick=e=>{const r=surface.getBoundingClientRect();x=clamp((e.clientX-r.left)*420/r.width,13,407);y=clamp((e.clientY-r.top)*183/r.height,13,170);draw(selected)};
  surface.onkeydown=e=>{if(!e.key.startsWith('Arrow'))return;e.preventDefault();e.stopPropagation();x=clamp(x+({ArrowRight:10,ArrowLeft:-10}[e.key]||0),13,407);y=clamp(y+({ArrowDown:10,ArrowUp:-10}[e.key]||0),13,170);draw(selected)};
 }
 if(open)draw(selected);
 wrap.ontoggle=()=>{if(wrap.open)draw(selected)};
 return wrap;
}

// Small deterministic examples. Each diagram runs locally, independently of the Python worker.
function modelLab(stage,open){
 const frame=node('details','','ml-lab'),canvas=node('canvas'),bar=node('div','','ml-buttons'),result=node('p'),explain=node('small');
 const j=stage-10,topic=festivals[stage].title;
 frame.open=open;frame.append(node('summary',topic+' · 직접 실험'),canvas,bar,result,explain);
 result.setAttribute('aria-live','polite');canvas.width=800;canvas.height=340;canvas.setAttribute('role','img');
 const c=canvas.getContext('2d'),ink='#305856',mint='#168475',rose='#c05246',gold='#edaa44';
 const line=(x,y,u,v,col=ink)=>{c.strokeStyle=col;c.lineWidth=2;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()};
 const dot=(x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()};
 const text=(str,x,y,col=ink)=>{c.fillStyle=col;c.font='bold 13px system-ui';c.textAlign='center';c.fillText(str,x,y)};
 const choices=[[1,2,3,4,5],[-2,-1,0,1,2],[1,2,3,4],[1,3,5,7,9],[1,2,3,4,5],[.1,.3,.5,.7,.9],[2,3,4,5]][j];
 const prefixes=['기울기 ','점수 ','깊이 ','나무 ','K=','기준 ','cv='];
 bar.style.gridTemplateColumns='repeat('+choices.length+',1fr)';
 function render(v){
  c.setTransform(2,0,0,2,0,0);c.fillStyle='#fffdf3';c.fillRect(0,0,400,170);
  for(const b of bar.children)b.setAttribute('aria-pressed',String(+b.value===v));
  let label,detail;
  if(j<2){
   line(32,12,32,143);line(32,143,386,143);
   const f=x=>j?133-118/(1+Math.exp(-(x-200)/37)):143-5*(2+v*(x-32)/68);
   for(let x=32;x<372;x++)line(x,f(x),x+1,f(x+1),mint);
   if(!j){
    for(let n=1;n<=4;n++){const x=32+68*n,y=143-5*(2+3*n);line(x,y,x,f(x),gold);dot(x,y,5,rose);text(n,x,160)}
    dot(372,f(372),6,gold);text('5명',372,160);
    label='예측식  '+v+' × 손님 수 + 2  →  5명일 때 빵 '+(5*v+2)+'개';
    detail='빨간 점은 실제 판매량이에요. 기울기를 바꿔 점과 선 사이의 차이를 줄여 봐요.';
   }else{
    const x=200+37*v;line(32,74,382,74,'#e6b770');dot(x,f(x),7,rose);
    for(let n=-4;n<=4;n++)text(n,200+n*37,160);
    label='점수 '+v+' → 통과 확률 '+Math.round(100/(1+Math.exp(-v)))+'%';
    detail='예시 모델은 점수 0에서 통과 확률이 50%예요. 점수가 커져도 확률은 100%를 넘지 않아요.';
   }
  }else if(j===2){
   for(let d=0;d<=v;d++)for(let n=0;n<2**d;n++){
    const x=400*(n+.5)/2**d,y=18+33*d;
    if(d)line(400*(Math.floor(n/2)+.5)/2**(d-1),y-33,x,y,'#94b296');
    dot(x,y,9,d===v?gold:mint);
   }
   label='깊이 '+v+' · 끝까지 둘씩 나누면 최대 '+2**v+'개의 잎';
   detail='깊어질수록 더 세밀하게 나눌 수 있어요. 학습 결과가 좋아져도 검증 점수는 떨어질 수 있어요.';
  }else if(j===3){
   const probs=[.1,.9,.8,.2,.3,.8,.95,.7,.1].slice(0,v);
   probs.forEach((p,n)=>{const x=200+40*(n-(v-1)/2);line(x,80,x,120,ink);for(let r=0;r<3;r++)dot(x,50+15*r,10+3*r,p>.5?mint:rose);text(Math.round(100*p)+'%',x,142)});
   const mean=probs.reduce((a,b)=>a+b,0)/v;
   label='평균 안전 확률 '+Math.round(100*mean)+'% · '+(mean>.5?'안전':'위험');
   detail='각 나무가 예측한 안전 확률을 평균해요. 참여하는 나무 수를 바꿔 봐요.';
  }else if(j===4){
   const data=[0,1,2,10,11,12],centers=[[6],[1,11],[1,10,11.5],[0,1.5,10,11.5],[0,1,2,10,11.5]][v-1];
   const colors=[mint,rose,'#7971b6',gold,'#2e83ba'];let inertia=0;
   line(16,94,384,94);
   for(const p of data){
    const ix=centers.map(x=>Math.abs(x-p)),d=Math.min(...ix),idx=ix.indexOf(d);inertia+=d*d;
    line(32+p*28,94,32+centers[idx]*28,41,colors[idx]);dot(32+p*28,94,7,colors[idx]);text(p,32+p*28,122);
   }
   centers.forEach((x,n)=>dot(32+x*28,41,9,colors[n]));
   label='K='+v+' · 거리 제곱의 합 '+inertia;
   detail='아래 점을 가장 가까운 위쪽 중심에 연결했어요. K를 하나씩 늘려 감소 폭이 급격히 작아지는 곳을 찾아요.';
  }else if(j===5){
   let tp=0,fp=0;
   [.95,.85,.65,.25,.75,.45,.15,.05].forEach((p,n)=>{
    const x=53+n*42,yes=p>=v;if(yes)n<4?tp++:fp++;
    c.fillStyle=n<4?mint:rose;c.fillRect(x-10,137-p*119,20,p*119);text(n<4?'구조':'안전',x,156);
   });
   line(20,137-v*119,380,137-v*119,ink);
   label='정밀도 '+Math.round(100*tp/(tp+fp))+'% · 재현율 '+Math.round(100*tp/4)+'% · F1 '+Math.round(200*tp/(4+tp+fp))+'%';
   detail='막대가 기준선을 넘으면 출동해요. 초록은 구조가 필요한 집이고 빨강은 안전한 집이에요.';
  }else{
   for(let n=0;n<v;n++)for(let i=0;i<v;i++){c.fillStyle=i===n?rose:mint;c.fillRect(28+i*346/v,12+n*148/v,346/v-4,148/v-4);text(i===n?'검증':'학습',26+(i+.5)*346/v,15+(n+.5)*148/v,'white')}
   label='후보 6개 × '+v+'회 검증 + 최종 재학습 1회 = 총 '+(6*v+1)+'회';
   detail='행마다 한 번씩 훈련해요. 매번 다른 묶음을 검증용으로 남겨 모든 묶음이 한 번씩 시험을 봐요.';
  }
  result.textContent=label;explain.textContent=detail;canvas.setAttribute('aria-label',label);
 }
 for(const v of choices){const b=action(prefixes[j]+v,()=>render(v),'secondary');b.value=v;bar.append(b)}
 render(choices[1]);return frame;
}
