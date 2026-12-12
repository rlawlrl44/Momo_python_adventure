'use strict';
let estate={};
const estateButton=document.getElementById('estate');
estateButton.onclick=()=>houseStudio();
function reflectEstate(data){
 estate=data;estateButton.hidden=!estate.mine;estateButton.textContent=estate.design?'내 집 관리':'내 집 짓기';
}
async function loadEstate(announce=false){
 try{
  reflectEstate(await apiRequest('estate'));
  if(announce&&ui.modal.open){
   ui.panel.append(node('p',estate.mine?'최초 완주 축하해요! 무료로 집을 지을 수 있어요.':'최초 완주자 · '+(estate.winner||'순위 확인 중')));
   if(estate.mine)ui.panel.append(action('건축 시작',houseStudio));
  }
 }catch(e){if(announce)flash(e.message);}
}
const houseNames=['부르즈 할리파','롯데월드타워','남산서울타워','에펠탑','마리나 베이 샌즈','버킹엄 궁전','직접 설계'];
const materials=['유리','벽돌','나무','대리석','금빛 금속'];
function doorField(){
 const p=node('input');p.type='password';p.placeholder='집 전용 비밀번호 6~64자';p.autocomplete='off';p.minLength=6;p.maxLength=64;p.setAttribute('aria-label',p.placeholder);return p;
}
function goHome(){
 const h=estate.design;
 if(!h||!travel(h.zone))return;
 px.x=h.x;camera=clamp(h.x-screenWidth()/2,0,active().span-screenWidth());commit();frontDoor();
}
function houseStudio(){
 if(!estate.mine)return;
 const h=estate.design?structuredClone(estate.design):{zone:0,x:1450,style:0,material:0,color:'#e57984',floors:60};
 h.grid||=Array.from({length:16},(_,y)=>'0'.repeat(12));
 show('최초 완주자 전용','나의 건축 공방','건축과 이사는 무료예요. 마을마다 초록색 구역에 집을 한 채 지을 수 있어요.');
 ui.panel.querySelector('.quest-art').remove();
 if(estate.design)ui.panel.append(action('우리 집 현관으로',goHome));
 const form=node('div','','draft-house'),view=node('canvas'),map=node('canvas'),styles=node('div','','styles'),controls=node('div','','house-options'),grid=node('div','','build-grid');
 const village=node('select'),mat=node('select'),floors=node('input'),paint=node('input'),lot=node('input'),pos=node('p'),err=node('p'),pass=doorField(),again=doorField();
 again.placeholder='비밀번호 다시 입력';again.setAttribute('aria-label',again.placeholder);
 function field(label,el){const l=node('label',label);l.append(el);controls.append(l);}
 function options(el,labels,v){labels.forEach((name,j)=>{const opt=node('option',name);opt.value=j;el.append(opt)});el.value=v;}
 options(village,routes.map(r=>r[0]),h.zone/6);options(mat,materials,h.material);
 floors.type='number';floors.min=1;floors.max=163;floors.value=h.floors;paint.type='color';paint.value=h.color;
 field('마을',village);field('자재',mat);field('층수 · 1~163',floors);field('강조 색상',paint);
 view.width=330;view.height=263;map.width=660;map.height=66;map.className='plot-map';
 lot.type='range';lot.min=0;lot.step=1;lot.setAttribute('aria-label','건축 위치');
 const place=node('div','','place'),custom=node('div','','custom');let erase=false;
 const eraseButton=action('지우개',()=>{erase=!erase;eraseButton.textContent=erase?'자재로 그리기':'지우개';},'secondary');
 custom.append(node('p','자재를 고르고 칸을 칠해요. 맨 아래 줄에서 시작하세요.'),eraseButton,action('도안 비우기',()=>{h.grid.fill('000000000000');renderPlan()},'secondary'),grid);
 const plan=node('div','','plan');plan.append(view,controls);
 place.append(pos,map,lot);form.append(plan,place,styles,custom,node('p','실제 계정 비밀번호는 사용하지 마세요. 설계를 저장하면 새 비밀번호가 적용돼요.'),pass,again,err);
 ui.panel.append(form);
 const allowed=()=>Array.from({length:villageWidths[h.zone/6]},(_,x)=>x).filter(x=>plotAllowed(h.zone,x));
 let plots=allowed();
 function move(x){h.x=plots.reduce((a,b)=>Math.abs(a-x)<Math.abs(b-x)?a:b);renderPlan();}
 lot.oninput=()=>{h.x=plots[+lot.value];renderPlan();};
 map.onclick=e=>{const b=map.getBoundingClientRect();move((e.clientX-b.left)*villageWidths[h.zone/6]/b.width)};
 village.onchange=()=>{h.zone=+village.value*6;plots=allowed();move(h.x);};
 mat.onchange=()=>{h.material=+mat.value;erase=false;eraseButton.textContent='지우개';renderPlan();};
 floors.oninput=()=>{h.floors=Math.min(163,Math.max(1,Math.round(+floors.value)));renderPlan();};
 floors.onchange=()=>floors.value=h.floors;
 paint.oninput=()=>{h.color=paint.value;renderPlan();};
 houseNames.forEach((name,j)=>{
  const b=action(name,()=>{h.style=j;renderPlan();if(j===6)custom.scrollIntoView({block:'nearest'});},'secondary');
  const pic=node('canvas');pic.width=124;pic.height=130;b.prepend(pic);styles.append(b);
 });
 const palette=['#fffaf1','#79c7ef','#c87157','#986545','#e1d2c1','#eaaf38'];
 for(let j=0;j<192;j++){
  const y=Math.floor(j/12),x=j%12;
  const b=action('',()=>{let r=h.grid[y];h.grid[y]=r.slice(0,x)+(erase?0:h.material+1)+r.slice(x+1);renderPlan()},'cell');
  b.setAttribute('aria-label',(y+1)+'행 '+(x+1)+'열');grid.append(b);
 }
 function renderPlan(){
  const c=view.getContext('2d');c.fillStyle='#d3eff6';c.fillRect(0,0,330,263);c.fillStyle='#a6d79e';c.fillRect(0,244,330,19);drawLandmark(c,165,247,h);
  custom.hidden=h.style!==6;
  if(!custom.hidden)Array.from(grid.children).forEach((b,k)=>b.style.background=palette[+h.grid[Math.floor(k/12)][k%12]]);
  Array.from(styles.children).forEach((b,j)=>{
   b.setAttribute('aria-pressed',String(j===h.style));const a=b.firstChild.getContext('2d');a.clearRect(0,0,124,130);a.save();a.scale(.5,.5);drawLandmark(a,124,125*2,{...h,style:j,grid:j===6&&!h.grid.some(r=>/[1-5]/.test(r))?h.grid.map((r,k)=>k>7?'001111111100':r):h.grid});a.restore();
  });
  const w=villageWidths[h.zone/6],m=map.getContext('2d');m.clearRect(0,0,660,66);m.fillStyle='#ebe3d9';m.fillRect(0,38,660,18);m.fillStyle='#5aab84';
  for(const x of plots)m.fillRect(x*660/w,38,1,18);
  m.fillStyle='#486056';m.textAlign='center';m.font='bold 12px sans-serif';
  const stops=villageStops[h.zone/6];
  for(const [x,name] of [[195,'안내'],[stops.forest,festivalHosts[h.zone/6]],[670,'상점'],[stops.omok,'3층 오목'],[stops.ranking,'3층 랭킹'],[stops.photo,'3층 사진관'],[1460,'2층 훠궈'],[w-107,'문']])m.fillText(name,x*660/w,21);
  m.fillStyle='#e46453';m.fillRect(h.x*660/w-4,29,8,35);lot.max=plots.length-1;lot.value=plots.indexOf(h.x);
  pos.textContent=routes[h.zone/6][0]+' · 위치 '+h.x+' · '+houseNames[h.style]+' '+h.floors+'층';
 }
 const build=action('무료로 설계 저장',async()=>{
  if(pass.value!==again.value){err.textContent='두 비밀번호가 달라요.';return;}
  build.disabled=true;
  try{
   reflectEstate(await postTown('estate',{op:'build',design:h,pin:pass.value}));
   pass.value=again.value='';
   show('건축 완료',routes[h.zone/6][0]+'에 집이 생겼어요','현관에서 비밀번호를 입력해 보세요. 첫 입장 시 드레스룸 전 품목을 선물로 받아요.');
   ui.panel.append(action('집으로 가기',goHome));
  }catch(e){err.textContent=e.message;build.disabled=false;}
 });
 form.append(build);renderPlan();
}
function frontDoor(){
 show('마을의 랜드마크',estate.winner+'의 집','초대받은 손님도 집 전용 비밀번호로 입장할 수 있어요.');
 const field=doorField(),msg=node('p'),enter=action('현관 열기',async()=>{
  enter.disabled=true;
  try{
   if(!await flushSync()||!await refreshWorld(false))throw Error('현관 위치를 다시 확인하세요.');
   const r=await postTown('estate',{op:'enter',pin:field.value});field.value='';
   if(r.gift){state.owned=r.gift;state.inventoryVersion=r.version;estate.gifted=true;save(key,JSON.stringify(state));}
   enterHome(r.owner,!!r.gift);
  }catch(e){msg.textContent=e.message;enter.disabled=false;}
 });
 field.onkeydown=e=>{if(e.key==='Enter')enter.click()};ui.panel.append(field,enter,msg);field.focus();
}
function enterHome(owner,first=false){
 show('홈 투어',estate.winner+'의 집',first?'드레스룸 '+shopItems.length+'종이 장비창에 도착했어요!':'실내를 눌러 이동하거나 방을 골라 보세요.');
 ui.panel.querySelector('.quest-art').remove();ui.modal.classList.add('map-modal');
 const v=node('canvas'),c=v.getContext('2d'),info=node('div','','home-info');v.width=900;v.height=420;v.className='interior';
 let x=145,dest=x,last=0;
 function visit(j,at){
  dest=at||[145,455,735][j];info.replaceChildren();
  if(!j)info.append(node('p','거실 · 소파에서 잠든 고양이가 기지개를 켜요.'),action('고양이 쓰다듬기',()=>{chime(360);info.firstChild.textContent='골골골… 고양이가 손에 볼을 비벼요.'},'secondary'));
  if(j===1){info.append(node('p','음악 서재 · 좋아하는 선율을 연주해 보세요.'));['도','레','미','파','솔','라','시','도♬'].forEach((k,n)=>info.append(action(k,()=>chime([262,294,330,349,392,440,494,523][n]),'secondary')));}
  if(j===2){
   info.append(node('p',owner?'일반 상점과 스페셜 상점 전 품목을 자유롭게 착용하세요. 선물 한 벌씩은 영구 보관돼요.':'집주인의 컬렉션을 구경할 수 있어요.'));
   const rack=node('div','','shop-grid');info.append(rack);
   for(const item of shopItems){
    const card=action(item.name,()=>{if(owner&&equip(state,item.id)){commit();status();visit(2);}},'volume');
    card.disabled=!owner;card.setAttribute('aria-pressed',String(state.equipped[item.slot]===item.id));
    const pic=node('canvas');pic.width=pic.height=88;paintedWorld.itemIcon(pic,item.id);card.prepend(pic);rack.append(card);
   }
  }
 }
 function draw(t){
  if(!v.isConnected||!ui.modal.open)return;
  const delta=Math.min(24,(t-last)*.55);last=t;x+=Math.max(-delta,Math.min(delta,dest-x));
  drawInterior(c,t,estate.design);paintedWorld.trailHero(c,x,360,state,t);requestAnimationFrame(draw);
 }
 v.onclick=e=>{const b=v.getBoundingClientRect(),at=Math.max(40,Math.min(860,(e.clientX-b.left)*900/b.width));visit(Math.floor(at/300),at)};
 ui.panel.append(v,...['거실','음악 서재','드레스룸'].map((name,j)=>action(name,()=>visit(j),'secondary')),action('마을로 나가기',hide),info);visit(0);requestAnimationFrame(draw);
}
