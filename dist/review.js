'use strict';
const pastAnswers=[
'print(sum(records) / len(records))','print(max(prices) - min(prices))','print(sorted(crystals)[len(crystals)//2])',
'count = 0\nfor weight in weights:\n    if weight >= 10:\n        count += 1\nprint(count)',
'picked = [p for p in prices if p <= 1200]\nprint(sum(picked) / len(picked))',
'selected = [s for s in scores if s >= 15 and s % 2 == 0]\nprint(sum(selected) / len(selected))',
'print(len(labels))','print(rows[1][1])','print(values.count(None))','print(sorted(scores)[0])',
'values = [row[1] for row in rows]\nprint(sum(values) / len(values))',
'valid = [v for v in values if v is not None]\nprint(sum(valid) / len(valid))',
'print(values.count(None))','print(sorted(numbers)[len(numbers)//2])',
'print(sum(group_a)/len(group_a) - sum(group_b)/len(group_b))','print(rates[-1] - rates[0])',
'print(sum(visitors[-3:]) / 3)','print(visitors[-1] + (visitors[-1] - visitors[-2]))'
];
const syntaxNotes=[
 [/\bprint\(/,'print(값)은 괄호 안을 계산한 결과를 화면에 보여 줘요.'],
 [/\blen\(/,'len(목록)은 원소 개수를 세요. 마지막 위치는 개수에서 1을 뺀 값이에요.'],
 [/\bsum\(/,'sum(목록)은 숫자를 모두 더해요. 합계를 개수로 나누면 평균이 돼요.'],
 [/\b(?:max|min)\(/,'max는 가장 큰 값, min은 가장 작은 값을 꺼내요.'],
 [/\bsorted\(/,'sorted(목록)은 원래 목록을 유지하고 정렬된 새 목록을 만들어요.'],
 [/\.count\(/,'.count(값)은 그 값이 몇 번 등장하는지 세요.'],
 [/\bNone\b/,'None은 값이 없다는 뜻이에요. is not None으로 값이 있는 항목만 남겨요.'],
 [/\[-?\d/,'대괄호 안 숫자는 위치예요. [0]은 첫 번째, [-1]은 마지막이에요.'],
 [/\[[^\]]*:[^\]]*\]/,'[시작:끝]은 시작 위치부터 끝 위치 바로 앞까지 잘라요.'],
 [/\bfor .+ in /,'for 변수 in 목록은 원소를 하나씩 변수에 담아 같은 계산을 반복해요.'],
 [/\bif\b/,'if 뒤의 조건이 참일 때만 해당 부분을 실행하거나 항목을 골라요.'],
 [/\bwhile\b/,'while은 조건이 참인 동안 들여쓴 코드를 반복해요.'],
 [/\bdef /,'def로 계산을 함수에 담고, return으로 결과를 호출한 곳에 돌려줘요.'],
 [/\bint\(/,'int는 정수로 변환해요. 예를 들어 int("7")은 숫자 7이에요.'],
 [/%/,'%는 나머지를 구해요. 7 % 2는 1이에요.'],
 [/\/\//,'//는 나눈 결과를 내림해요. 7 // 2는 3이에요.'],
 [/\+=/,'x += 1은 x에 1을 더한 뒤 다시 x에 저장해요.'],
 [/\bimport /,'import는 파이썬에 필요한 도구를 불러와요. as 뒤에는 짧은 이름을 붙여요.'],
 [/\.groupby\(/,'groupby는 같은 값을 가진 행을 묶어 모둠별 계산을 준비해요.'],
 [/\.mean\(/,'.mean()은 고른 숫자들의 산술평균을 구해요.'],
 [/\bclass /,'class는 객체의 속성과 동작을 정의해요. self는 작업 중인 객체를 가리켜요.'],
 [/\bwith open/,'with open으로 파일을 열면 들여쓰기 구간이 끝날 때 자동으로 닫혀요.']
];
function solutionKey(id){return key+'.passed.'+nickname+'.'+id;}
function storyRequest(story){
 const [, ...steps]=story.split('\n');
 const card=node('div','','story-request');
 if(!steps.length)return card;
 card.append(node('strong','구할 것'));
 const list=node(steps.length>1?'ol':'div');
 for(const text of steps)list.append(node(steps.length>1?'li':'p',text));
 card.append(list);
 return card;
}
function reviewEntry(parent,q,label,id,draft,passed,explanation){
 const el=node('details','','journal-entry');
 el.append(node('summary',label+' · '+q.title));parent.append(el);
 function fill(){
  if(el.children.length>1)return;
  if(passed)el.append(action('다시 풀기',()=>notebook(id,q,true),'primary'));
  const example=[q.chapter===9?q.setup:lessonData(q.setup),q.solution].filter(Boolean).join('\n');
  el.append(node('p',q.story.split('\n')[0],'story-tale'),storyRequest(q.story),node('strong','주어진 데이터'),lessonDataPanel(q),node('strong','문제 코드'),node('pre',starterFor(q,id)?.template||'# 직접 코드를 작성하는 문제예요.'));
  const submitted=read(solutionKey(id)),saved=read(practiceKey(id))??(read(draft+'.mode')==='guide'?null:read(draft));
  el.append(node('strong',submitted?(q.chapter===9&&!q.id&&!read(practiceKey(id))?'이전 KNN 문제에서 통과한 코드':'내가 통과한 코드'):'내가 작성한 코드'));
  if(submitted)el.append(node('pre',visibleSubmission(q,submitted)));
  else if(saved){el.append(node('small','이 브라우저에 마지막으로 저장한 코드'),node('pre',saved));}
  else el.append(node('p','이 브라우저에 남아 있는 작성 코드가 없어요.'));
  if(!passed)return;
  el.append(node('strong','모범 풀이 · 전체 코드'),node('pre',example),node('strong','정답'),node('pre',String(q.graphTask?.label||q.answer)),node('strong','풀이 문법'));
  const notes=node('ul');
  const tips=[explanation,q.id?q.hints?.at(-1):null,...syntaxNotes.filter(([rx])=>rx.test(example)).map(([,tip])=>tip)];
  for(const tip of new Set(tips.filter(Boolean)))notes.append(node('li',tip));
  el.append(notes);
 }
 el.addEventListener('toggle',()=>{if(el.open)fill()});
}
function showReviews(focusId){
 show('코드 복습','내 퀘스트 기록','문제를 펼치면 준비 코드부터 풀이 문법까지 볼 수 있어요. 직접 작성한 코드는 이 브라우저에 저장돼요.');
 const list=node('div','','quest-journal'),filter=node('input','','review-search');
 filter.placeholder='마을, 주제, 문제 이름으로 찾기';filter.setAttribute('aria-label',filter.placeholder);
 const empty=node('p','일치하는 기록이 없어요.');empty.hidden=true;
 const entries=[];
 function add(q,label,id,draft,passed,tip){
  reviewEntry(list,q,label,id,draft,passed,tip);entries.push([list.lastElementChild,[label,q.title,q.story].join(' ').toLowerCase(),q.chapter??q.stage??-2]);
 }
 for(let i=advanced.baseCount-1;i>=0;i--){
  const solved=state.qs[i]>=2;
  if(!solved&&i!==state.zone&&state.qs[i]!==1)continue;
  const q=zones[i];
  add(q,(solved?'완료':'진행 중')+' · '+q.name+' · '+advanced.names[q.chapter],i,key+'.v2.code.'+i,solved,bookNotes[q.chapter][i%6]+' '+q.hints[0]);
 }
 const ids=new Set(state.advancedClaims||[]);
 for(let i=0;i<advanced.stageCount;i++){const q=advanced.next(state,i);if(q&&read(solutionKey(q.id)))ids.add(q.id);}
 for(const id of [...ids].reverse()){
  const q=advanced.quest(id);if(q)add(q,advanced.names[q.stage]+' 심화 · '+(q.round+1)+'회차',id,key+'.advanced.'+id,true,q.round?'마지막 print에서 괄호 안의 값을 먼저 구한 뒤 문제의 추가 계산을 적용해요.':'');
 }
 for(const old of state.legacyReview||[]){
  const z=oldQuestList[old.i];if(!z)continue;
  const setup=z.code.split('\n').slice(0,old.i===14?2:1).join('\n');
  add({...z,...old,setup,code:'',solution:pastAnswers[old.i]},'이전 원정 · '+z.name,'legacy'+old.i,key+'.code.'+old.i,true,z.hints?.[0]);
 }
 const tabs=node('div','','shop-categories'),total=node('p');let selected=-1;
 function update(){
  let count=0;
  for(const [el,text,stage] of entries){
   el.hidden=(selected!==-1&&selected!==stage)||!text.includes(filter.value.trim().toLowerCase());
   if(!el.hidden)count++;
  }
  for(const b of tabs.children){const on=Number(b.dataset.stage)===selected;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));}
  empty.hidden=count>0;total.textContent='기록 '+count+'개';
 }
 for(const stage of [-1,...advanced.stageOrder,-2]){
  if(stage===-2&&!entries.some(e=>e[2]===-2))continue;
  const b=action(stage===-1?'전체':stage===-2?'이전 원정':zones[stage*6].name,()=>{selected=stage;update()},'shop-category');
  b.dataset.stage=stage;tabs.append(b);
 }
 filter.oninput=update;ui.panel.append(tabs,filter,total,empty,list);if(Number.isInteger(focusId))filter.value=zones[focusId].title;update();if(Number.isInteger(focusId)){const match=entries.find(([el])=>!el.hidden);if(match)match[0].open=true;}
}

// Only the first lesson of each chapter offers a choice.
const firstGaps=['+ -','append remove','>= <=','return yield','pi e','write read','start box','sum mean','0 1','head sum','predict fit','predict predict_proba','predict fit','estimators_ classes_','set list','accuracy_score recall_score','len sum','bar plot'];
function starterFor(q,id){
 if(!Number.isInteger(id)||id<0||id>=108||id%6||q.id)return null;
 const options=firstGaps[id/6].split(' '),answer=options[0];
 const at=q.solution.lastIndexOf(answer);
 if(at<0)return null;
 const template=q.solution.slice(0,at)+'___'+q.solution.slice(at+answer.length);
 if(id%12===0)options.reverse();
 return {answer,template,options};
}
function practiceKey(id,retry=false){
 return key+'.typing65.'+nickname+(retry?'.retry.':'.draft.')+id;
}
function lessonDataFor(q){
 const prepared=typeof questData==='function'?questData(q):null;
 return prepared??lessonData(q.setup);
}
// Keep table and column names readable even on a narrow phone. Only the
// tabular sample itself scrolls sideways; the reference is never a tiny scroll box.
function lessonDataPanel(q){
 const box=node('div','','quest-context');
 const data=lessonDataFor(q);
 let assignments=[];
 function flushAssignments(){
  if(!assignments.length)return;
  box.append(node('pre',assignments.join('\n'),'data-assignments'));
  assignments=[];
 }
 for(const part of data.split(/\n\n+/).filter(Boolean)){
  const [header,...lines]=part.split('\n');
  if(!lines.length&&/^[\p{L}_][\p{L}\p{N}_]* = /u.test(header)){assignments.push(header);continue;}
  flushAssignments();
  if(header.startsWith('실제 데이터')||header.startsWith('CSV 열 이름:')&&lines.includes('실제 데이터:')){
   if(header.startsWith('CSV 열 이름:'))box.append(node('p',header,'data-column-name'));
   const preview=node('details','','data-preview');
   preview.open=!header.includes('앞 4행');
   const table=header.startsWith('CSV 열 이름:')?lines.slice(lines.indexOf('실제 데이터:')+1):lines;
   preview.append(node('summary',header.startsWith('CSV 열 이름:')?'CSV 데이터 미리보기':header.replace(/:$/,'')),node('pre',table.join('\n'),'data-table-preview'));
   box.append(preview);continue;
  }
  const klass=header.startsWith('데이터프레임 이름:')?'data-frame-name':header.startsWith('열 이름:')?'data-column-name':header.startsWith('  ')?'data-column-definition':header.startsWith('주의:')?'data-note':'data-value-name';
  box.append(node('p',header.trim(),klass));
  if(lines.length)box.append(node('p',lines.join('\n'),'data-value'));
 }
 flushAssignments();
 return box;
}
function visibleSubmission(q,code){
 if(!code)return '';
 const prefix=(q.setup||'')+'\n';
 if(code.startsWith(prefix))return code.slice(prefix.length);
 return code.replace(/^from unittest\.mock import patch\nfrom io import StringIO\n# 이 퀘스트의 input[^]*?return _input\.readline\(\)\.rstrip\([^\n]*\)\n/,'');
}
function lessonData(setup=''){
 return setup.split('\n').filter(line=>!/^\s*(?:from\s+\S+\s+import\s|import\s)/.test(line)).join('\n').trim();
}
