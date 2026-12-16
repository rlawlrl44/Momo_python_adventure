'use strict';
let groundItems=[],exchanging=false;
const bookNotes=[
["print(2 + 3)은 5를 보여 줘요. coins = 7은 7에 coins라는 이름을 붙여요.", "5 > 3은 참(True), 5 < 3은 거짓(False)이에요.", "글자는 따옴표로 감싸요. name은 이름을 담은 변수예요. 직접 입력받는 파이썬에서는 name = input()을 써요. # 뒤는 메모예요.", "word[:2]는 맨 앞 두 글자예요. 첫 글자만 꺼낼 때는 word[0]을 써요.", "upper()는 소문자를 대문자로 바꿔요. 글자끼리 +로 이을 수도 있어요.", "str(2 + 3)은 숫자 5를 글자 \"5\"로 바꿔요."],
['리스트는 순서가 있는 바구니예요. append는 원래 리스트 끝에 한 개를 더해요. 결과를 다시 대입하면 None이 돼요.','sorted는 정렬한 새 목록을 줘요. [:2]는 맨 앞 두 개예요.','튜플은 만든 뒤 각 칸을 바꿀 수 없어요. 좌표처럼 짝을 유지할 때 편해요.','딕셔너리는 이름표인 키로 값을 찾아요. 없는 키에는 get으로 기본값을 줄 수 있어요.','set은 중복을 한 번만 남겨요. 순서가 필요하면 sorted로 다시 정렬해요.','먼저 바깥 자료형을 확인하고 한 겹씩 값을 꺼내세요.'],
['if부터 차례로 검사하고 처음 참이 된 갈래만 실행해요. 어느 조건도 맞지 않으면 else로 가요.','range의 끝 숫자는 포함하지 않아요. range(3)은 0, 1, 2를 차례로 줘요.','while은 조건이 참인 동안 반복해요. 매번 조건이 바뀌게 하거나 break로 빠져나오세요.','continue를 만나면 이번 차례의 나머지만 건너뛰어요.','[식 for 값 in 목록 if 조건]은 조건을 통과한 값으로 새 목록을 만들어요.','합계를 담는 변수는 반복문 밖에서 한 번만 초기화해요.'],
['def로 함수에 이름을 붙이고 return으로 계산한 값을 호출한 곳에 돌려줘요.','기본값은 인자를 생략할 때 사용해요. 이름을 지정하면 순서를 기억하지 않아도 돼요.','len은 개수, sum은 합계, max는 최댓값을 구해요. 빈 목록의 평균은 개수가 0인지 먼저 살펴요.','zip은 같은 위치끼리 묶고 enumerate는 순번을 붙여요. zip은 짧은 쪽이 끝나면 멈춰요.','lambda는 한 식으로 쓰는 함수예요. map은 변환하고 filter는 조건에 맞는 값만 남겨요.','화면에 출력하는 print와 값을 돌려주는 return의 차이를 확인하세요.'],
['import로 도구를 가져와요. math.pi처럼 모듈 이름 뒤에 점을 찍어 안의 값을 써요.','from으로 한 기능만 꺼내면 앞에 모듈 이름을 붙이지 않아도 돼요.','as는 긴 이름에 별명을 붙여요. 별명으로 불러왔다면 아래에서도 같은 별명을 쓰세요.','같은 환경에서 같은 시드로 시작해 같은 순서로 뽑으면 결과를 재현할 수 있어요.','날짜끼리 빼면 시간 간격이 돼요. .days로 며칠 차이인지 꺼내요.','상자 한 칸만 더 필요해도 한 상자를 더 준비해야 하니 ceil로 올림해요.'],
['open의 w는 기존 내용을 지우고 새로 써요. 이어 쓰려면 a를 선택하세요.','with 블록을 벗어나면 오류가 발생해도 파일이 자동으로 닫혀요.','DictReader는 첫 행을 키로 사용해요. 수량도 문자열로 들어오므로 계산 전에 변환해요.','실패할 수 있는 줄을 try에 넣고 예상한 오류만 except에서 처리해요.','쓴 파일을 닫고 다시 열면 첫 줄부터 읽을 수 있어요.','파일이 없는 경우와 값 변환이 안 되는 경우를 구별하세요.'],
['클래스는 설계도예요. 같은 설계도로 여러 객체를 만들고 각자 다른 값을 저장할 수 있어요.','객체 뒤에 점과 메서드 이름, 괄호를 붙여 동작을 실행해요. self는 그 동작을 하는 객체예요.','속성은 보관한 값이고 메서드는 그 값을 이용하는 동작이에요.','목록을 순회하면서 각 객체의 같은 속성을 꺼내 합산할 수 있어요.','표의 한 열을 고르면 Series가 돼요. 그 뒤에 .mean()을 붙이면 평균이 나와요.','객체를 만든 다음 속성이 어떻게 바뀌는지 순서대로 따라가세요.'],
['NumPy 배열에 숫자를 더하면 모든 원소에 같은 계산이 적용돼요. 이를 브로드캐스팅이라고 해요.','Series는 이름표가 붙은 한 줄의 값이에요. mean은 평균, median은 정렬했을 때 중앙값이에요.','head는 첫 행들을, info는 자료형과 값이 있는 개수를, describe는 요약 통계를 보여 줘요.','조건으로 행을 고른 다음 groupby로 묶고 그룹별로 집계해요.','isna로 빈칸을 먼저 세세요. merge는 공통 열로 표를 합쳐요. 양쪽 키가 중복되면 행이 늘 수 있어요.','범주별 크기는 막대, 시간에 따른 변화는 선, 두 수치의 관계는 산점도로 살펴요.']
];
bookNotes.push(...curriculumChapters.slice(8).map(ch=>ch.tasks.map(t=>t[5])));
bookNotes.push(['plt.bar(x, y)는 항목별 크기를 비교해요.','plt.plot(x, y)는 값의 흐름을 선으로 나타내요.','plt.scatter(x, y)는 두 값의 관계를 점으로 나타내요.','plt.hist(values, bins=5)는 숫자의 분포를 보여 줘요.','plt.boxplot(values)는 중앙값, 사분위수와 이상치를 볼 수 있어요.','plt.pie(values, labels=names)는 전체에서 각 항목이 차지하는 비율을 보여 줘요.']);
function books(page=zones[state.zone].chapter,back){
 if(!state.animal)return;
 show('모모의 서재','파이썬 문법집','전 18권 · 원하는 단원을 골라 개념과 예제 코드를 확인해요.');
 if(back)ui.panel.append(action('작성하던 문제로 돌아가기',back));
 const shelf=node('div','','shelf');ui.panel.append(shelf);
 advanced.stageOrder.forEach(i=>{const chapter=curriculumChapters[i];

  const b=action(chapter.name,()=>books(i,back),'volume');
  b.append(node('small',routes[i][0]));b.setAttribute('aria-pressed',String(page===i));shelf.append(b);
 });

 const c=curriculumChapters[page];ui.panel.append(node('h3',c.name+' · '+routes[page][7]));
 c.tasks.forEach(([title,story,setup,answer,solution,hint,idea,graphTask],j)=>{
  const d=node('details','','lesson');d.open=j===0;
  d.append(node('summary',title),node('p',bookNotes[page][j]),node('strong','따라 해 보기'),node('p',story.split('\n')[0],'story-tale'),storyRequest(story),node('pre',[page===9?setup:lessonData(setup),solution].filter(Boolean).join('\n')),node('b','결과  '+(graphTask?.label||answer)),node('p',hint));ui.panel.append(d);
 });
}
const mountSpeed={horse:20,deer:30,fox:40,dragon:50};
function stable(){
 const el=node('div','','stable');el.append(node('strong','탈것'));const level=1+experience(state)/90;
 for(const [id,label] of [['horse','조랑말'],['deer','꽃사슴'],['fox','여우'],['dragon','별구름 용']]){
  const lv=mountLevels[id];
  const riding=state.equipped.mount===id,b=action(label,()=>{
   state.equipped.mount=riding?null:id;commit();openEquipment();
  },'volume');b.disabled=level<lv;
  const pic=node('canvas');pic.width=110;pic.height=70;mountArt(pic.getContext('2d'),52,62,{time:600,grounded:true,face:1,walk:false,equipped:{mount:id}});b.prepend(pic);b.append(node('small','이동속도 +'+mountSpeed[id]+'%','speed'),node('small','Lv. '+lv+(riding?' · 내리기':level>=lv?' · 타기':'')));el.append(b);
 }
 el.append(node('p','별구름 용을 타고 W 또는 비행 버튼을 길게 누르면 올라가요. 놓으면 천천히 내려와요.'));
 ui.panel.append(el);
}
function confirmTrade(item,op){
 show('장비창',item.name+' 한 개 '+(op==='sell'?'판매':'버리기'),(op==='sell'?Math.floor(item.price/2)+'코인을 받아요.':'같은 맵의 다른 사람만 10분 동안 주울 수 있어요. 본인은 되찾을 수 없어요.')+' 마지막 한 개면 착용도 해제돼요.');
 ui.panel.append(action('취소',openEquipment,'secondary'),action(op==='sell'?'판매 확정':'버리기 확정',()=>trade(op,item.id)));
}
async function trade(op,item,id){
 if(exchanging)return;exchanging=true;
 show('장비창','장비 확인 중','잠시만 기다려 주세요.');ui.close.hidden=true;
 try{
  if(!await flushSync()||!await refreshWorld(false))throw new Error('기록과 위치를 저장한 뒤 다시 시도해 주세요.');
  const {progress:s}=await apiRequest('gear',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({op,item,id,version:state.inventoryVersion||0})});
  Object.assign(state,{inventoryVersion:s.inventoryVersion,owned:s.owned,coins:s.coins,equipped:s.equipped});
  save(key,JSON.stringify(state));status();chime(690);
  if(op==='pickup'){groundItems=groundItems.filter(x=>x.id!==id);hide();flash(shopItems.find(v=>v.id===item).name+' 획득!');}
  else {openEquipment();ui.panel.querySelector('p').textContent=op==='sell'?'판매 완료 · 보유 '+state.coins+'코인':'이 자리에 장비 한 개를 내려놓았어요.';}
 }catch(e){show('장비창','거래 확인',e.message);ui.panel.append(action('장비창으로',openEquipment));}
 finally{exchanging=false;ui.close.hidden=false;void refreshRoom().catch(()=>{});}
}
const groundIcons=new Map();
function drawGround(){
 if(!groundItems.length)return;
 groundItems=groundItems.filter(d=>d.expires>Date.now());
 for(const d of groundItems){
  if(!groundIcons.has(d.item)){const pic=node('canvas');pic.width=pic.height=92;paintedWorld.itemIcon(pic,d.item);groundIcons.set(d.item,pic);}
  ctx.drawImage(groundIcons.get(d.item),d.x-camera-20,345+3*Math.sin(now/300),40,40);
 }
}
function jumpingRun(i,session){
 if(!canTravel(state,i*6))return;
 const title=routes[i][8],steps=6+Math.floor(i/2),seed=Math.random()*6;
 const colors=['#a9e5cb','#ffcdb8','#98d6e7','#ffe6a0','#edc396','#b4dcfa','#fac5dd','#aca2eb'];
 state.records||={};
 show(routes[i][0]+' · '+festivalHosts[i]+'의 부탁',title,'별이 초록 구간에 들어오면 점프! 발판 '+steps+'개를 건너 도착점에서 '+festivalHosts[i]+' 만나기. 놓쳐도 그 자리에서 계속할 수 있어요.');
 ui.panel.querySelector('.quest-art').remove();
 const canvas=node('canvas'),c=canvas.getContext('2d'),readout=node('p'),go=action('점프 · Space',leap);
 canvas.width=660;canvas.height=350;canvas.className='forest';ui.panel.append(canvas,readout,go);go.focus();

 const start=performance.now(),pads=Array.from({length:steps+1},(_,k)=>[45+k*566/steps,224-k*10+Math.sin(k*1.7+seed)*16]);
 let n=0,miss=0,streak=0,flight=0,win=false,target=0,pos=0,width=0;
 function leap(){
  if(!width||flight||n===steps||!ui.modal.open||!canvas.isConnected)return;
  win=Math.abs(pos-target)<=width;flight=performance.now();chime(win?550+n*43:210);
 }
 canvas.onclick=leap;
 function keyJump(e){if(e.code==='Space'&&canvas.isConnected&&ui.modal.open){e.preventDefault();if(!e.repeat)leap();}}
 window.addEventListener('keydown',keyJump);
 function tick(t){
  if(!ui.modal.open||!canvas.isConnected){window.removeEventListener('keydown',keyJump);return;}
  const sec=(t-start)/1000;
  if(flight&&t-flight>=430){
   flight=0;
   if(win){n++;streak=0;}else{miss++;streak++;}
   if(n===steps){
    finishEvent(i,Math.round((sec+miss*2)*1000),session,'실수 '+miss+'회 · 회당 2초 추가');window.removeEventListener('keydown',keyJump);return;
   }
  }
  if(!flight){
   pos=330+247*Math.sin(sec*(1.68+i*.095+n*.054)+seed);
   target=330+120*Math.sin(seed+n*2.4)+i*4*Math.sin(sec*1.2);
   width=Math.min(170,85-i*3-n*1.8+streak*25);
  }
  const grad=c.createLinearGradient(0,0,0,350);grad.addColorStop(0,colors[i]);grad.addColorStop(1,'#fff6d6');c.fillStyle=grad;c.fillRect(0,0,660,350);
  function oval(x,y,w,h,color){c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,0,0,7);c.fill();}
  for(let k=0;k<14;k++){oval(k*56,290,86,80+53*Math.sin(k+i),'#508e843b');oval(k*56+8,312,62,78+26*Math.cos(k+i),'#35888055');}
  for(let k=0;k<33;k++)oval((k*149+10*sec)%660,25+(k*79)%218+Math.sin(sec+k)*6,3,3,'#fff9da');
  pads.forEach(([x,y],k)=>{oval(x,y+7,31,13,'#855d4e');oval(x,y+3,32,12,'#bf895c');oval(x,y,33,10,k<=n?'#72c795':k===n+1?'#ffbc53':'#fff4cf');oval(x-10,y-3,10,2,'#fff9db');});
  festivalArt(c,...pads[steps],festivals[i].kind,t);
  const u=flight?Math.min(1,Math.max(0,(t-flight)/430)):0,f=win?u:Math.sin(u*Math.PI)*.38;
  const [x,y]=pads[n],[dx,dy]=pads[n+1];
  paintedWorld.trailHero(c,x+(dx-x)*f,y+(dy-y)*f-Math.sin(u*Math.PI)*65,state,t);
  function bar(left,size,color){c.fillStyle=color;c.beginPath();c.roundRect(left,277,size,32,16);c.fill();}
  bar(44,572,'#375765');bar(target-width,width*2,'#78eb92');
  c.textAlign='center';c.font='bold 40px sans-serif';c.strokeStyle='#89582d';c.lineWidth=4;c.strokeText('★',pos,306);c.fillStyle='#ffe576';c.fillText('★',pos,306);
  c.fillStyle='#304859';c.font='bold 19px sans-serif';c.fillText(n+' / '+steps+'   ·   '+(streak?'조금 더 넓어졌어요!':flight&&win?'잘했어요!':'초록빛에 맞춰 뛰어요'),330,35);
  readout.textContent='진행 '+sec.toFixed(1)+'초 · 실수당 2초 추가 · 최고 '+(state.records[i]?state.records[i]+'초':'도전 전');
  requestAnimationFrame(tick);
 }
 requestAnimationFrame(tick);
}
