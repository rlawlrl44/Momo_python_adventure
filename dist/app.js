'use strict';
const el = id => document.getElementById(id);
const ui = Object.fromEntries(['lessons','level','rank','xpbar','xp','quest','answer-form','answer','answer-label','check','feedback','date','lesson-title','intro','question','hints','editor','reset','run','stop','status','clear','output','plots'].map(id=>[id,el(id)]));
const key = 'python-daily-lab.v1.';
const read = k=> {try{return localStorage.getItem(key+k);}catch{return null;}};
const save = (k,v)=>{try{localStorage.setItem(key+k,v);return true;}catch{return false;}};
const seoul = new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const patterns=[
 ['평균과 대표값','5일 평균을 구한다. 평균이 실제로 관측된 값인지 확인하고, 이 평균이 설명하는 것을 한 문장으로 적는다.','평균은 모든 값을 더해 개수로 나눈 값이에요.','mean()','수치 열을 선택한 뒤 평균을 계산해 출력해 보세요.'],
 ['중앙값과 평균 비교','평균과 중앙값을 각각 구하고, 큰 관측값을 빼면 두 값이 어떻게 달라지는지 비교한다.','중앙값은 정렬했을 때 가운데에 있는 값이에요.','mean(), median()','가장 높은 값을 가진 행을 뺀 비교용 데이터에서 다시 계산해 보세요.'],
 ['범위와 표준편차','최댓값과 최솟값의 차이, 표본 표준편차를 각각 구한다. 두 값이 무엇을 말해 주는지 구분한다.','범위는 양 끝값만 보고, 표준편차는 모든 값의 퍼진 정도를 봐요.','max(), min(), std(ddof=1)','각 결과를 따로 저장하고 원래 값의 단위와 함께 출력해 보세요.'],
 ['전날 대비 변화율','각 날이 전날보다 몇 퍼센트 올랐거나 내렸는지 계산한다. 첫날의 결과를 해석한다.','전날 값이 변화율 계산의 기준이에요.','pct_change(fill_method=None)','함수는 소수를 반환하니 100을 곱해 퍼센트로 표시해 보세요.'],
 ['결측값 확인','빠진 값의 수를 세고 관측된 값만 이용해 평균을 구한다. 결측값을 0으로 바꾸면 어떤 문제가 있는지 설명한다.','기록이 없다는 것과 값이 0이라는 것은 달라요.','isna(), sum(), mean()','빈 곳을 먼저 표시한 뒤 개수를 세어 보세요. 원본은 바꾸지 마세요.'],
 ['상승한 날 세기','첫날을 빼고 전날보다 값이 오른 날의 수를 센다. 변화가 없거나 이전 값이 없는 날은 어떻게 처리했는지 설명한다.','오른 날은 오늘 값에서 전날 값을 뺀 결과가 0보다 커요.','diff(), sum()','전날과의 차이를 구하고 양수인지 비교한 결과를 더해 보세요.']
];
const dateAt=n=>new Date(n).toISOString().slice(0,10);

const mean = a => a.reduce((acc,x)=>acc+x,0)/a.length;
const stdev = a => Math.sqrt(a.reduce((acc,x)=>acc+(x-mean(a))**2,0)/(a.length-1));
const field = (label, value, decimals=0) => ({label, value, decimals});
const existing = {
 '001':field('5일 환율의 표본 표준편차 (원/달러, 소수점 둘째 자리)',stdev([1390,1402,1395,1410,1403]),2),
 '002':field('B 종목의 표본 표준편차 (원, 소수점 둘째 자리)',stdev([9500,10500,9800,10200,10000]),2),
 '003':field('평균 환율에서 중앙값을 뺀 차이 (원/달러)',mean([1390,1395,1400,1405,1500])-1400),
 '004':field('4일차를 뺀 뒤 평균 주가 (원)',mean([10000,10200,10100,10300,10400,10500])),
 '005':field('환율의 범위 (원/달러)',1418-1392)
};
for (const l of lessons) l.target=existing[l.id];
const last=lessons.at(-1)?.date ?? '2026-12-10';
const start=Date.parse(last+'T00:00:00Z');
const today=Date.parse(seoul+'T00:00:00Z');
let idx=0;
for(let d=start+86400000;d<=today;d+=86400000){
  if([0,6].includes(new Date(d).getUTCDay())) continue;
  idx++;
  
  const p=patterns[(idx-1)%patterns.length], fx=idx%2===1;
  const base=fx?1390+(idx%21):9900+(idx%21)*10;
  const offset=[0,4,-3,8,2].map((n,i)=>base+n*(fx?1:30)+((idx+i)%3)*(fx?1:10));
  if((idx-1)%6===1)offset[3]+=fx?70:1200;
  const values=offset.map((v,i)=>(idx-1)%6===4&&i===2?'None':String(v));
  const col=fx?'usd_krw':'price';
  const asset=fx?'원·달러 환율':'주가';
  const rateUnit=fx?'원/달러':'원';
  const target = [
   field('5일 평균 ('+rateUnit+', 소수점 둘째 자리)',mean(offset),2),
   field('가장 높은 값을 뺀 뒤 평균 ('+rateUnit+', 소수점 둘째 자리)',mean(offset.filter(v=>v!==Math.max(...offset))),2),
   field('최댓값과 최솟값의 차이 ('+rateUnit+')',Math.max(...offset)-Math.min(...offset)),
   field('2일차의 전날 대비 변화율 (%, 소수점 둘째 자리)',100*(offset[1]/offset[0]-1),2),
   field('결측값의 개수',1),
   field('전날보다 값이 오른 날의 수',offset.filter((x,i)=>i>0&&x>offset[i-1]).length)
  ][(idx-1)%6];
  lessons.push({target,id:String(Object.keys(existing).length+idx).padStart(3,'0'),date:dateAt(d),title:asset+' · '+p[0],intro:'초급 · 약 10~15분 · 실습용 가상 '+asset+' 데이터예요.',question:p[1],hints:[p[2],p[3],p[4]],code:`import pandas as pd

df = pd.DataFrame({
    'day': ['월', '화', '수', '목', '금'],
    '${col}': [${values.join(', ')}]
})
display(df)`});
}
const addText=(parent,str)=>{
 for(const [i,t] of String(str??'').split('`').entries()){
  if(i%2){const c=document.createElement('code');c.textContent=t;parent.append(c);}
  else parent.append(document.createTextNode(t));
 }
};
let lesson, worker = null, timer = null, busy = false, hasOutput = false, storageOK = true, lastSuccessfulCode = null, runCode = '';
function setBusy(v){busy=v;ui.run.disabled=v;ui.stop.disabled=!v;ui.lessons.disabled=v;ui.reset.disabled=v;renderCheck();}
function clearResult(message='여기에 결과가 표시돼요.'){el('error-help').hidden=true;ui.output.textContent=message;ui.plots.replaceChildren();hasOutput=false;}
function write(s){if(!hasOutput){ui.output.textContent='';hasOutput=true;}ui.output.textContent+=s;}
function inline(where,text){where.replaceChildren();addText(where,text);}
function selectOne(id){
 lesson=lessons.find(l=>l.id===id)||lessons.at(-1);
 ui.lessons.value=lesson.id;
 ui.date.textContent=`실습 ${lesson.id} · ${lesson.date}`;
 ui['lesson-title'].textContent=lesson.title;
 inline(ui.intro,lesson.intro);inline(ui.question,lesson.question);
 ui.hints.replaceChildren();
 lesson.hints.forEach((hint,i)=>{
  const d=document.createElement('details'), s=document.createElement('summary'), p=document.createElement('p');
  s.textContent=['힌트 1 · 개념','힌트 2 · 함수','힌트 3 · 코드 방향'][i]||'추가 힌트';
  addText(p,hint);d.append(s,p);ui.hints.append(d);
 });
 ui.editor.value=read('code.'+lesson.id)??starter();
 lastSuccessfulCode=null;ui.answer.value='';renderGame();clearResult();
 ui.status.textContent='실행 대기';
}
function starter(){return lesson.code+'\n\n# 여기에 풀이 코드를 작성하세요.\n';}

function completed(){return lesson&&read('won.'+lesson.id)==='1';}
function message(s,win=false){ui.feedback.textContent=s;ui.feedback.classList.toggle('win',win);}
function renderCheck(){
 if(!lesson) return;
 ui.check.disabled=busy||completed()||!lesson.target||lastSuccessfulCode!==ui.editor.value;
 ui.answer.disabled=completed()||!lesson.target;
}
function renderGame(){
 const total=lessons.filter(l=>read('won.'+l.id)==='1').length*30;
 const lv=1+Math.floor(total/90), meter=total%90;
 ui.level.textContent='Lv. '+lv;
 ui.rank.textContent=['새싹 탐험가','숲길 탐험가','통계 수집가','데이터 길잡이'][Math.min(lv-1,3)];
 ui.xpbar.value=meter;ui.xp.textContent=meter+' / 90 XP · 누적 '+total+' XP';
 ui.quest.textContent=completed()?'미션 완료 · 30 XP 획득':'미션 보상 · 30 XP';
 ui['answer-label'].textContent=lesson.target?.label??'이 미션에는 숫자 확인이 없어요.';
 message(completed()?'모모와 함께 이 미션을 완료했어요.': '코드를 실행하면 정답을 확인할 수 있어요.',completed());
 renderCheck();
}
function submit(e){
 e.preventDefault();
 if(ui.check.disabled)return;
 const raw=ui.answer.value.trim().replaceAll(',','');
 if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw)){message('기호나 단위를 빼고 숫자만 입력해 주세요.');return;}
 const n=Number(raw), {value,decimals}=lesson.target;
 const tolerance=decimals?0.005000001:0.000001;
 if(!Number.isFinite(n)||Math.abs(value-n)>tolerance){message('아직 값이 맞지 않아요. 어떤 열과 함수를 골랐는지 힌트를 확인해 보세요.');return;}
 const oldLevel=ui.level.textContent;
 if(!save('won.'+lesson.id,'1')){message('숫자는 맞아요. 이 브라우저에서는 경험치를 저장할 수 없어요.');return;}
 renderGame();
 message(oldLevel!==ui.level.textContent?'레벨업! 모모가 새 칭호를 얻었어요. (+30 XP)':'정답이에요! 모모가 30 XP를 얻었어요.',true);
}
function persist(){storageOK=save('code.'+lesson.id,ui.editor.value);if(!storageOK&&!busy)ui.status.textContent='이 브라우저에서는 코드 저장이 안 돼요.';}
function stop(reason){worker?.terminate();worker=null;clearTimeout(timer);setBusy(false);ui.status.textContent=reason;}
function handle({data}){
 if(!busy)return;
 switch(data.type){
  case 'output': write(data.text);break;
  case 'status': ui.status.textContent=data.text;break;
  case 'plot': {
   const img=document.createElement('img');img.src='data:image/png;base64,'+data.src;img.alt='실행으로 생성된 그래프';ui.plots.append(img);break;
  }
  case 'failed':if(!hasOutput)ui.output.textContent='실행을 끝내지 못했어요.';renderPythonError(el('error-help'),data.text,runCode);clearTimeout(timer);setBusy(false);ui.status.textContent='오류를 고친 뒤 다시 실행해 보세요.';break;
  case 'done':lastSuccessfulCode=runCode;clearTimeout(timer);setBusy(false);if(!completed())message('좋아요. 실행 결과를 보고 숫자를 입력해 보세요.');ui.status.textContent='실행 완료';if(!hasOutput)ui.output.textContent=ui.plots.children.length?'그래프 실행 결과':'출력할 값이 없어요. print()로 확인해 보세요.';break;
 }
}
function run(){
 if(busy)return;
 if(!ui.editor.value.trim()){clearResult('실행할 코드를 입력해 주세요.');return;}
 persist();lastSuccessfulCode=null;runCode=ui.editor.value;clearResult('실행 준비 중…');setBusy(true);ui.status.textContent='실행 준비 중…';
 try{
  if(!worker){worker=new Worker('./worker.js?v=6.6.1');worker.onmessage=handle;worker.onerror=()=>{stop('Python을 불러오지 못했어요.');write('인터넷 연결을 확인한 뒤 다시 실행해 주세요.');};}
  timer=setTimeout(()=>{stop('실행 시간 초과');write('\n실행을 중지했어요. 코드에 반복문이 있는지 확인하고 다시 실행해 보세요.');},90000);
  worker.postMessage({code:runCode});
 }catch(e){stop('실행 환경을 열지 못했어요.');write(String(e));}
}
for(const l of [...lessons].reverse()){const o=document.createElement('option');o.value=l.id;o.textContent=`${l.id} · ${l.date} · ${l.title}`;ui.lessons.append(o);}
ui.lessons.addEventListener('change',()=>selectOne(ui.lessons.value));ui.editor.addEventListener('input',()=>{persist();renderCheck();});ui.run.addEventListener('click',run);
ui.stop.addEventListener('click',()=>{stop('실행 중지됨');write('\n실행을 중지했어요.');});
ui.clear.addEventListener('click',()=>clearResult());
ui['answer-form'].addEventListener('submit',submit);
ui.reset.addEventListener('click',()=>{if(ui.editor.value!==starter()&&confirm('이 문제의 작성 코드를 초기 코드로 바꿀까요?')){ui.editor.value=starter();lastSuccessfulCode=null;persist();renderCheck();clearResult();}});
ui.editor.addEventListener('keydown',e=>{if(isRunShortcut(e)){e.preventDefault();run();}});
selectOne(lessons.at(-1).id);
