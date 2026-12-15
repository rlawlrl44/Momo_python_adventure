'use strict';
(()=>{
 const fields={
  id:'서버에서 부여한 사건 번호',actor:'가명 사용자 ID. 같은 이용자를 연결하는 분석용 값',
  ts:'기록 시각 또는 맵 입장 시각 (한국 시간)',version:'처리한 게임 서버 버전',kind:'행동 또는 거래 종류',
  zone:'맵 번호 (0부터 시작)',map_name:'맵 이름',subject:'상품 ID, 게임명, 음식명, 퀘스트 ID 또는 몬스터 번호',
  item_name:'상품 한글 이름',detail:'상점명, 육수 종류, 풀이 결과, 대국 번호와 결과 또는 게임 회차 식별값',
  quantity:'수량. 재료 주문은 접시, 섭취는 한입, 이용권은 매수',delta:'획득은 양수, 지출은 음수 (코인)',
  balance:'해당 거래 직후 코인 잔액. 미해당이면 빈칸',duration_ms:'밀리초. 맵 입장부터 마지막 접속 확인까지, 게임 시작부터 종료까지 또는 문제 창을 연 때부터 해당 실행까지',
  score:'미니게임 기록 (점프·짝맞추기·연주·암산·반응·붕어빵은 ms, 시간 맞추기는 0.01초 오차, 별똥별은 충돌 수, 오목은 칸 번호)'
 };
 const date=t=>new Date(t+32400000).toISOString().slice(0,10);
 const format=n=>n.toLocaleString('ko-KR');
 const csvCell=v=>{
  let s=String(v??'');
  if(typeof v==='string'&&/^[=+@-]/.test(s))s="'"+s;
  return '"'+s.replaceAll('"','""')+'"';
 };
 function download(name,rows){
  const data=rows.map(row=>row.map(csvCell).join(',')).join('\r\n');
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob(['\uFEFF',data],{type:'text/csv;charset=utf-8'}));
  a.download=name+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
 }
 document.getElementById('reports').onclick=()=>{
  show('제작자 전용','원정대 이용 통계','한국 시간 기준 · 최근 90일 · 새 기록부터 집계');
  const host=node('div','','insights');
  ui.panel.append(host);
  host.innerHTML=`<form><label>시작일<input type="date" required></label><label>종료일<input type="date" required></label><button class="primary">조회</button></form>
  <p role="status"></p><div class="export"><select aria-label="버전"><option>전체 버전</option></select>
  <button disabled>원본 CSV</button><button>한국어 컬럼 정의표</button></div>
  <article></article><small>맵 체류는 입장일 기준 추정치예요. 접속 확인 간격이 60초를 넘으면 새 방문으로 세고, 버전이 바뀌면 새로 집계해요. 접속 이력은 보유기간 안에서 비교해요. 정답률은 실행 오류를 포함한 전체 시도 기준이에요.</small>`;
  const [from,to]=host.querySelectorAll('input'),[run,raw,dict]=host.querySelectorAll('button');
  const form=host.querySelector('form'),msg=host.querySelector('p'),article=host.querySelector('article'),version=host.querySelector('select');
  from.value=date(Date.now()-6*86400000);to.value=date(Date.now());
  for(const el of [from,to]){el.min=date(Date.now()-89*86400000);el.max=date(Date.now());}
  let rows=[],shown=[];
  dict.onclick=()=>download('모모_컬럼정의표',[['컬럼명','한국어 정의 및 단위'],...Object.entries(fields)]);
  raw.onclick=()=>download('모모_'+from.value+'_'+to.value,[Object.keys(fields),...shown.map(r=>Object.keys(fields).map(k=>r[k]))]);
  function draw(){
   shown=rows.filter(r=>!version.value||r.version===version.value);
   raw.disabled=!shown.length;
   msg.textContent=shown.length?format(shown.length)+'건 · 가명 이용자 '+format(new Set(shown.map(r=>r.actor)).size)+'명':'기간 내 기록이 없어요.';
   article.replaceChildren();
   const attempts=shown.filter(r=>r.kind==='퀘스트 시도');
   const sum=fn=>shown.reduce((a,r)=>a+fn(r),0);
   const cards=node('div','','figures');
   for(const [title,value] of [['재방문',sum(r=>Number(r.kind==='접속'&&r.detail==='재방문'))+'회'],['정답률',attempts.length?Math.round(100*attempts.filter(r=>r.detail==='정답').length/attempts.length)+'%':'—'],['획득 코인',format(sum(r=>Math.max(r.delta,0)))],['사용 코인',format(sum(r=>Math.max(-r.delta,0)))]]){
    const card=node('div',title);card.append(node('strong',value));cards.append(card);
   }
   if(!shown.length)return;
   article.append(cards);
   function group(title,key,amount=()=>1){
    const totals=new Map();
    for(const row of shown){const k=key(row);if(k)totals.set(k,(totals.get(k)||0)+amount(row));}
    if(!totals.size)return;
    const details=node('details');details.open=article.children.length<4;
    details.append(node('summary',title));
    const max=Math.max(1,...totals.values());
    for(const [name,n] of [...totals].sort((a,b)=>b[1]-a[1])){
     const bar=node('div'),meter=node('meter');meter.max=max;meter.value=n;
     bar.append(node('span',name),meter,node('b',format(Math.round(n*10)/10)));details.append(bar);
    }
    article.append(details);
   }
   group('버전별 접속 횟수',r=>r.kind==='접속'&&r.version);
   group('미니게임 플레이 횟수',r=>['게임 시작','게임 완료'].includes(r.kind)&&r.subject);
   group('상점별 판매 수량',r=>r.kind==='구매'&&r.detail+' · '+(r.item_name||r.subject),r=>r.quantity);
   group('훠궈 주문과 섭취',r=>['육수 주문','재료 주문','차 주문','섭취'].includes(r.kind)&&r.kind+' · '+r.subject);
   group('맵별 체류 시간 (분)',r=>r.kind==='맵 방문'&&r.map_name,r=>r.duration_ms/60000);
   group('퀘스트별 시도',r=>r.kind==='퀘스트 시도'&&r.subject+' · '+r.detail);
   group('전체 행동별 건수',r=>r.kind);
  }
  version.onchange=draw;
  form.oninput=()=>{rows=[];draw();msg.textContent='조회 버튼을 눌러 주세요.';};
  form.onsubmit=async e=>{
   e.preventDefault();run.disabled=raw.disabled=from.disabled=to.disabled=version.disabled=true;
   rows=[];article.replaceChildren();msg.textContent='기록을 불러오는 중…';
   try{
    let after=0;
    while(host.isConnected){
     const data=await apiRequest('report?from='+from.value+'&to='+to.value+'&after='+after);
     for(const row of data.rows){
      row.ts=new Date(row.ts+32400000).toISOString().slice(0,-1).replace('T',' ');
      row.map_name=zones[/^6\.[012]\./.test(row.version)&&row.zone>=48?row.zone+54:/^6\.3\./.test(row.version)&&row.zone>=60?row.zone+42:row.zone]?.name||'';
      row.item_name=shopItems.find(i=>i.id===row.subject)?.name||'';
      rows.push(row);after=row.id;
     }
     if(data.rows.length<1000)break;
    }
    version.replaceChildren(new Option('전체 버전',''),...[...new Set(rows.map(r=>r.version))].map(v=>new Option(v,v)));
    draw();
   }catch(err){rows=[];msg.textContent=err.message;}
   finally{run.disabled=from.disabled=to.disabled=version.disabled=false;}
  };
  form.requestSubmit();
 };
})();
