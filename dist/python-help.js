'use strict';
function explainPythonError(raw, source=''){
 const trace=String(raw??'').trim();
 const lines=trace.split(/\r?\n/);
 const headline=lines.slice().reverse().map(l=>l.match(/^\s*(?:PythonError:\s*)?([\w.]+(?:Error|Exception|Interrupt))\s*:\s*(.*)$/)).find(Boolean);
 const type=headline?.[1]?.split('.').at(-1)??'실행 오류', detail=headline?.[2]??'';
 const frames=Array.from(trace.matchAll(/File "(?:<exec>|<string>|<input>|<console>|<stdin>)", line (\d+)/g));
 const lineno=Number(frames.at(-1)?.[1])||null;
 const statement=lineno?String(source).split(/\r?\n/)[lineno-1]?.trim():'';
 let why='파이썬이 이 코드를 끝까지 실행하지 못했어요.';
 let hint='아래 원문에서 마지막 줄에 적힌 오류 이름을 확인하고, 지목된 줄을 한 줄씩 실행해 보세요.';
 const quoted=(s)=>String(s??'').match(/['"]([^'"]+)['"]/)?.[1];
 const name=quoted(detail);
 if(type==='SyntaxError'){
   why='파이썬이 이 줄의 문법을 해석하지 못했어요. 바로 앞줄이 원인일 수도 있어요.';
   hint='해당 줄과 바로 윗줄의 괄호, 따옴표, 쉼표를 확인해 보세요.';
   if(/was never closed|unexpected EOF|incomplete input/i.test(detail)){why='열어 둔 괄호나 식이 끝나지 않았어요.';hint='( 에는 ), [ 에는 ], { 에는 }가 있는지 확인한 뒤 다시 실행해 보세요.';}
   else if(/unterminated.*string|EOL while scanning/i.test(detail)){why='문자열을 감싸는 따옴표가 닫히지 않았어요.';hint='시작한 따옴표와 같은 종류의 따옴표로 문자열 끝을 닫아 보세요.';}
   else if(/expected ':'/.test(detail)){why='if, for, while, def 등의 줄 끝에 콜론(:)이 빠졌어요.';hint='예를 들어 for x in items:처럼 줄 끝에 콜론을 붙이고 다음 줄을 들여쓰세요.';}
   else if(/did you mean.*==|cannot assign|invalid syntax.*==/i.test(detail)){why='대입 기호(=)가 값을 비교해야 하는 자리에 들어갔을 수 있어요.';hint='비교할 때는 if x == 1:처럼 ==를 쓰고, 값을 넣을 때는 x = 1처럼 =를 쓰세요.';}
   else if(/maybe you meant ==|perhaps you forgot a comma/i.test(detail)){hint='값을 나열하거나 함수에 전달할 때 값 사이에 쉼표(,)가 빠졌는지 확인해 보세요.';}
   else if(/invalid character/.test(detail)){why='파이썬 문법에서 쓸 수 없는 기호가 있어요.';hint='스마트 따옴표나 전각 괄호가 보이면 키보드의 작은따옴표, 큰따옴표 또는 일반 괄호로 바꿔 보세요.';}
 }else if(type==='IndentationError'||type==='TabError'){
   why='줄 앞의 들여쓰기 깊이가 파이썬 문법과 맞지 않아요.';
   hint=/expected an indented block/i.test(detail)?'바로 윗줄의 끝이 :인지 확인하고, 다음 실행 줄 맨 앞에 공백 4칸을 넣으세요. 편집기에서 그 줄을 클릭하고 Tab을 한 번 누르면 됩니다. 예: if x > 0:\n    print(x)':/unexpected indent/i.test(detail)?'표시된 줄 앞의 불필요한 공백을 지우세요. 같은 단계의 줄은 맨 앞 공백 수를 똑같이 맞추고, Shift+Tab으로 4칸씩 내어쓸 수 있어요.':/unindent does not match/i.test(detail)?'같은 if/for/def 블록의 줄은 공백 4칸, 그 안의 블록은 8칸으로 맞춰요. 줄 앞의 탭 문자가 섞였으면 아래 ‘탭을 공백으로 정리’ 버튼을 누르세요.':'표시된 줄 앞에 탭과 공백이 섞였어요. 아래 ‘탭을 공백으로 정리’를 누른 뒤, if/for/def 다음 줄은 Tab 한 번(공백 4칸), 같은 블록의 줄은 같은 깊이로 맞춰 실행하세요.';
 }else if(type==='NameError'||type==='UnboundLocalError'){
   why=name?'파이썬이 ‘'+name+'’이라는 이름에 들어 있는 값을 찾지 못했어요.':'정의되기 전에 변수나 함수를 사용했어요.';
   const suggested=detail.match(/Did you mean:\s*['"]([^'"]+)['"]/i)?.[1]??({pritn:'print',prit:'print',prnt:'print',lenght:'len',sroted:'sorted'}[name]);
   hint=suggested?'혹시 ‘'+suggested+'’을 쓰려던 건 아닌가요? 철자를 고쳐 다시 실행해 보세요.':'철자와 대소문자를 확인하고, 그 변수를 만드는 코드가 사용하기 전에 실행되는지 확인해 보세요.';
 }else if(type==='AttributeError'){
   const attr=detail.match(/attribute ['"]([^'"]+)['"]/)?.[1];
   const obj=detail.match(/['"]([^'"]+)['"] object/)?.[1];
   why=attr?'‘'+attr+'’은(는) '+(obj?'‘'+obj+'’':'이 값')+' 타입에서 바로 쓸 수 없는 기능이에요.':'이 값은 요청한 속성이나 메서드를 가지고 있지 않아요.';
   if(obj==='list'&&['mean','min','max','sum','median'].includes(attr)){
    hint=attr==='mean'?'리스트에서 .mean() 대신 sum(리스트)와 len(리스트)를 조합해 보세요.':attr==='median'?'리스트를 sorted()로 정렬한 뒤 가운데 위치를 확인하거나 statistics.median(리스트)를 써 보세요.':'리스트에서는 리스트.'+attr+'() 대신 '+attr+'(리스트)처럼 함수에 넣어 보세요.';
   }else if(obj==='NoneType'){hint='앞줄에서 값을 돌려주지 않는 함수의 결과를 변수에 저장했는지 확인해 보세요. 예를 들어 list.sort()는 원본을 정렬하지만 결과로 리스트를 돌려주지 않아요.';}
   else{hint='type(값)으로 값의 종류를 확인하고, 사용할 메서드의 철자와 그 종류에서 지원되는지 확인해 보세요.';}
 }else if(type==='TypeError'){
   why='값의 종류가 연산이나 함수가 기대하는 종류와 달라요.';
   if(/(?:must be|indices must be).*integers|list indices.*not/i.test(detail)){hint='리스트 안의 항목은 items[0]처럼 정수 위치로 꺼내 보세요.';}
   else if(/object is not callable/.test(detail)){why='함수가 아닌 값 뒤에 괄호 ()를 붙여 함수처럼 실행했어요.';hint='리스트의 한 칸을 꺼내려면 items[0]처럼 대괄호를 써요. print나 sum 같은 함수 이름을 변수로 덮어썼는지도 확인해 보세요.';}
   else if(/unsupported operand|can only concatenate|can't multiply/.test(detail)){
    const kinds=Array.from(detail.matchAll(/['"]([^'"]+)['"]/g),m=>m[1]);
    if(/list/.test(detail)&&/for \/|\/:|for \/\/|for -/.test(detail)){hint='리스트 전체를 숫자와 바로 계산할 수 없어요. 먼저 필요한 숫자를 리스트에서 꺼내거나 sum() 등으로 집계해 보세요.';}
    else if(kinds.includes('str')||/\bstr\b/.test(detail)){hint='문자열로 들어온 숫자라면 int()나 float()로 바꾼 뒤 계산해 보세요. 문장을 만들려면 숫자를 str()로 바꿔 보세요.';}
    else {hint='연산 기호 양쪽의 type()을 확인하고, 계산에 쓸 값을 먼저 숫자로 준비해 보세요.';}
   }else if(/positional argument|required.*argument|takes.*argument|unexpected keyword/.test(detail)){hint='함수에 넣은 값의 개수와 이름을 확인해 보세요. 예를 들어 max(리스트)는 리스트 하나를 전달하는 형태예요.';}
   else {hint='함수에 넣은 값의 종류와 개수를 확인해 보세요. type(값)으로 자료형을 확인할 수 있어요.';}
 }else if(type==='ValueError'){
   why='값의 종류는 허용되지만, 내용이나 모양이 맞지 않아요.';
   hint=/invalid literal|could not convert/.test(detail)?'숫자로 바꾸려는 값에 단위, 쉼표, 빈 문자열이 섞였는지 확인하세요. 소수라면 int() 대신 float()가 필요한지도 봐요.':/unpack/.test(detail)?'등호 왼쪽 변수의 개수와 오른쪽에 든 값의 개수를 맞춰 보세요.':'함수에 넘기는 값의 범위와 형식을 하나씩 확인해 보세요.';
 }else if(type==='IndexError'){
   why='리스트에 없는 위치를 꺼내려고 했어요.';
   hint='len(리스트)로 자료 개수를 확인하세요. 위치는 0부터 세고, 마지막 위치는 len(리스트) - 1이에요.';
 }else if(type==='KeyError'){
   why=name?'‘'+name+'’이라는 키나 컬럼을 찾을 수 없어요.':'요청한 키나 컬럼을 찾을 수 없어요.';
   hint='딕셔너리는 .keys(), 데이터프레임은 .columns로 실제 이름을 확인하고 공백과 대소문자를 비교해 보세요.';
 }else if(type==='ZeroDivisionError'){
   why='0으로 나눌 수 없어요.';hint='나누기 오른쪽 값이 왜 0인지 먼저 print()로 확인해 보세요. 빈 리스트의 길이가 0인 경우도 있어요.';
 }else if(type==='ModuleNotFoundError'||type==='ImportError'){
   why='이 브라우저의 파이썬이 요청한 라이브러리 또는 기능을 불러오지 못했어요.';
   hint='라이브러리 이름과 철자를 먼저 확인해 보세요. 이번 퀘스트의 계산은 별도 설치 없이 파이썬 기본 함수로도 할 수 있어요.';
 }else if(type==='FileNotFoundError'){
   why='코드에서 지정한 파일을 찾을 수 없어요.';hint='파일명과 경로를 확인하세요. 내 PC에만 있는 파일은 이 실습 환경에서 바로 찾을 수 없어요.';
 }else if(type==='KeyboardInterrupt'){
   why='코드 실행이 중지됐어요.';hint='반복문의 종료 조건과 코드가 멈추는 부분을 확인해 보세요.';
 }else if((!headline||type==='NetworkError')&&/fetch|network|importscripts|load pyodide/i.test(trace)){
   why='브라우저가 실행 환경이나 라이브러리를 불러오지 못했어요.';hint='이 경우는 코드 문법 문제가 아닐 수 있어요. 인터넷 연결을 확인하고 다시 실행해 보세요.';
 }
 return {type,lineno,statement,why,hint,trace};
}
function isFrustrationLine(statement){
 const original=String(statement??'').trim();
 const compact=original.replace(/[\s!！?？.~…ㅠㅜ]+/gu,'');
 if(/^(?:몰라(?:요)?|모르겠어(?:요)?|모르겠다|잘모르겠어(?:요)?|진짜모르겠어(?:요)?|못하겠어(?:요)?|못하겠다|어려워(?:요)?|너무어려워(?:요)?|어렵다|너무어렵다|안돼(?:요)?|안되네(?:요)?|멘붕|답답해(?:요)?)$/u.test(compact))return true;
 if(/^(?:아{2,}(?:악+)?|으+아*악+|악{2,}|으{2,}|하{3,}|[ㅠㅜ]{2,})$/u.test(original.replace(/[\s!！?？.~…]+/gu,'')))return true;
 return /^[ㄱ-ㅎㅏ-ㅣ]{4,}$/u.test(compact)&&new Set(compact).size>=2;
}
function renderPythonError(box,raw,source,{openHint}={}){
 const e=explainPythonError(raw,source);
 const support=['SyntaxError','NameError'].includes(e.type)&&isFrustrationLine(e.statement);
 function line(tag,text,cls){const el=document.createElement(tag);el.textContent=text;if(cls)el.className=cls;return el;}
 const headline=line('strong',support?'모모: 괜찮아요. 한 줄만 같이 해봐요.':'모모: 잠깐, 여기서 막혔어요.');
 const original=document.createElement('details');
 original.append(line('summary','파이썬 오류 원문'),line('pre',e.trace));
 box.dataset.tone=support?'support':'note';
 box.replaceChildren(headline);
 if(support){
  box.append(line('p','막힐 때도 있죠. 그 한 줄 맨 앞에 #을 붙이면 메모로 남고, 위에 쓴 코드는 그대로예요. 힌트 첫 번째만 보고 다시 해봐요.'));
  if(typeof openHint==='function'){
   const b=line('button','첫 힌트 같이 보기','help-hint');b.type='button';b.addEventListener('click',openHint);box.append(b);
  }
 }else{
  box.append(line('span',e.type+(e.lineno?' · '+e.lineno+'번째 줄':''),'error-tag'),line('p',e.why));
  if(e.statement)box.append(line('code',e.statement));
  box.append(line('p',e.hint));
 }
 box.append(original);box.hidden=false;return support;
}
function isRunShortcut(e){
 return e.key==='Enter'&&(!!(e.ctrlKey||e.metaKey))&&!e.altKey&&!e.shiftKey&&!e.repeat&&!e.isComposing&&e.keyCode!==229;
}
function editPythonText(value,start,end,key,shift=false){
 if(key==='Enter'){
  const line=value.slice(value.lastIndexOf('\n',start-1)+1,start),indent=(line.match(/^[ \t]*/)||[''])[0].replace(/\t/g,'    ');
  const spaces=indent+(line.trimEnd().endsWith(':')?'    ':'');
  const next=value.slice(0,start)+'\n'+spaces+value.slice(end),caret=start+1+spaces.length;
  return {value:next,start:caret,end:caret};
 }
 if(key!=='Tab')return null;
 const lineStart=value.lastIndexOf('\n',start-1)+1,selected=value.slice(start,end);
 if(!selected.includes('\n')){
  if(!shift){const next=value.slice(0,start)+'    '+value.slice(end);return {value:next,start:start+4,end:start+4};}
  const leading=(value.slice(lineStart).match(/^ {1,4}/)||[''])[0],remove=Math.min(leading.length,4);
  return {value:value.slice(0,lineStart)+value.slice(lineStart+remove),start:Math.max(lineStart,start-remove),end:Math.max(lineStart,end-remove)};
 }
 const blockEnd=end>start&&value[end-1]==='\n'?end-1:end;
 const lines=value.slice(lineStart,blockEnd).split('\n');
 const transformed=lines.map(line=>shift?line.replace(/^ {1,4}/,''):'    '+line).join('\n');
 const next=value.slice(0,lineStart)+transformed+value.slice(blockEnd);
 return {value:next,start:lineStart,end:lineStart+transformed.length};
}
if(typeof module!=='undefined')module.exports={explainPythonError,isRunShortcut,isFrustrationLine,editPythonText};
