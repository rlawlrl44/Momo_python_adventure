"""Generate beginner-facing descriptions from the actual synthetic quest setup.
Only repository-authored setup code is run, never user-submitted code.
"""
import ast, contextlib, io, json, os, re, subprocess, tempfile, types, warnings
from pathlib import Path
os.environ.setdefault("OMP_NUM_THREADS","1")
os.environ.setdefault("OPENBLAS_NUM_THREADS","1")
os.environ.setdefault("MPLBACKEND","Agg")
import numpy as np
import pandas as pd
warnings.filterwarnings("ignore")
root=Path(__file__).resolve().parents[1]
js="""const w=require('./dist/world'),a=require('./dist/advanced');
const rows=w.zones.slice(0,108).map((q,i)=>({...q,key:q.title,index:i}));
for(let c=0;c<a.stageCount;c++)for(let r=0;r<16;r++)for(let n=0;n<10;n++){let q=a.quest('a'+c+'-'+r+'-'+n);rows.push({...q,key:q.id});}
console.log(JSON.stringify(rows.map(({key,index,chapter,setup,story,solution})=>({key,index,chapter,setup,story,solution}))));"""
quests=json.loads(subprocess.check_output(['node','-e',js],cwd=root))
columns={'day':'요일','sales':'매출','team':'팀 이름','id':'사람 또는 상품을 구분하는 번호','amount':'기본 금액','extra':'추가 금액(보너스)','name':'이름','qty':'수량','item':'상품 이름','price':'가격','PIPE_NO':'파이프 번호 (같은 번호는 같은 파이프)','FIN_JGMT':'원래 검사 판정 (0 불량, 1 양품)','K':'이웃 수','accuracy':'정확도','defects':'불량으로 예측한 수','키':'꽃의 높이','잎':'잎의 개수','품종':'꽃의 품종 번호 (0 또는 1)','값':'측정한 수치','물건':'상품 이름','개수':'판매 개수','모둠':'모둠 이름','점수':'받은 점수','가격':'상품 가격','수량':'상품 수량','코드':'상품을 구분하는 번호','단가':'한 개의 가격','구역':'장소 이름','방문':'방문한 사람 수'}
for c in ['DV_R','DA_R','AV_R','AA_R','PM_R']: columns[c]='센서 '+c+'의 측정값 (가상, 단위 미지정)'
names={'coins':'동전 수','bonus':'추가 보상 또는 보너스','count':'처음 수량','extra':'추가 수량','total':'전체 수량 또는 합계','nickname':'닉네임','word':'문자열','seeds':'씨앗 수 목록','scores':'점수 목록','score':'점수','prices':'가격 목록/가격표','price':'가격','position':'두 수를 담은 위치 정보','group_a':'A 모둠 명단','group_b':'B 모둠 명단','names':'이름 목록','values':'계산에 사용할 값','numbers':'숫자 목록','fruits':'과일 이름 목록','radius':'원의 반지름','number':'숫자','items':'물건 수','capacity':'한 상자의 최대 수량','path':'파일 이름/경로','lines':'파일에서 읽은 줄 목록','qty':'수량 목록','raw':'원본 값','raw_values':'변환할 원본 값 목록','start':'시작 값','starting_balance':'처음 잔액','hero':'체력 정보를 가진 캐릭터','account':'잔액을 가진 저금통','results':'심사 결과 객체 목록','h':'꽃의 키 목록','sensors':'센서 열 이름 5개를 담은 리스트 (표가 아님)','weld':'가상의 용접 센서 데이터프레임 (표 1행 = 검사 기록 1개)','X':'모델 입력 데이터(특성)','y':'실제 정답(목표값)','X_train':'훈련용 입력 데이터','X_val':'검증용 입력 데이터','X_test':'최종 시험용 입력 데이터','y_train':'훈련용 실제 정답','y_val':'검증용 실제 정답','y_test':'시험용 실제 정답','X_temp':'검증과 시험으로 나누기 전 입력 데이터','y_temp':'검증과 시험으로 나누기 전 실제 정답','test':'새로 예측할 입력 데이터','train':'훈련용 입력 데이터','m':'준비된 머신러닝 모델','forest':'랜덤포레스트 모델','search':'하이퍼파라미터 탐색 도구','grid':'설정 이름과 후보 값 목록을 담은 딕셔너리','cm':'혼동행렬 (행=실제, 열=예측, 0번=0, 1번=1)','p':'모델이 예측한 정답','probs':'예측 확률 표 (열 0: 클래스 0의 확률, 열 1: 클래스 1의 확률)','v':'크기 변환 연습용 입력','A':'입력 데이터 (손님 수, 예약 건수)','b':'목표값 (빵 판매량)','df':'실습용 데이터프레임','sales':'기본 금액이 들어 있는 데이터프레임','stock':'재고 정보가 들어 있는 데이터프레임'}
names.update({'sign':'표지판에 적힌 글자','discount':'할인 금액','guests':'손님 수','km':'킬로미터로 잰 거리','meters':'미터로 잰 거리','marker':'이름표 글자','space':'방의 자리 수','party':'일행의 인원 수','first':'첫 번째 값','second':'두 번째 값','ticket':'표 번호 문자열','notes':'메모에 적힌 숫자 목록','new':'추가로 들어온 수량','pos':'가로, 세로 위치를 담은 튜플','book':'이름과 값이 담긴 장부','orders':'상품 이름과 주문 수량','visits':'방문 기록','weight':'무게','counts':'개수 목록','boxes':'상자 목록','goal':'목표값','end':'끝 값','weights':'무게 목록','ids':'번호 목록','length':'길이','n':'계산할 숫자','d':'계산할 숫자','left':'첫 번째 목록','right':'두 번째 목록','xs':'계산할 수 목록','side':'한 변의 길이','x':'계산할 값','start_day':'시작한 날짜','point':'점수 또는 위치','index':'위치 번호 (0부터 시작)','fallback':'오류가 발생할 때 사용할 값','used':'이미 사용한 값','unit':'한 단위의 값','cap':'최대 수량','label':'이름표'})
def role(name,q,val):
    c=q['chapter']
    if name in ['y','y_train','y_val','y_test','y_temp']:
        return ('실제 정답 (0 양품, 1 불량)' if c==9 else '실제 정답 (빵 판매량)' if c==10 else '실제 정답 (0 대기, 1 통과)' if c==11 else '실제 정답 (0 일반 길, 1 꽃길)' if c==12 else '실제 정답 (0 위험, 1 안전)' if c==13 else '실제 정답 (0 정상, 1 구조 필요)' if c==15 else '실제 정답(목표값)')
    if name=='X':
        return {8:'입력 데이터 (꽃의 키 등의 특성)',9:'입력 데이터 (센서 5개 열)',10:'입력 데이터 (손님 수)',11:'입력 데이터 (승차 점수)',12:'입력 데이터 (길 번호)',13:'입력 데이터 (안전 점수)',14:'입력 데이터 (슬라임의 위치)',16:'입력 데이터 (연습용 숫자 특성)'}.get(c,names[name])
    if name=='price' and isinstance(val,pd.DataFrame):return '가격표 데이터프레임'
    if name=='bonus' and isinstance(val,pd.DataFrame):return '보너스 금액 데이터프레임'
    return names.get(name,'문제에 사용할 준비된 값')
def brief(x):
    if isinstance(x,(np.generic,)):x=x.item()
    if isinstance(x,str):return json.dumps(x,ensure_ascii=False)
    if isinstance(x,float):return 'NaN' if np.isnan(x) else repr(round(x,5))
    if x is None:return 'None'
    if isinstance(x,(int,bool)):return str(x)
    if isinstance(x,dict):return '{'+', '.join(f'{brief(k)}: {brief(v)}' for k,v in list(x.items())[:12])+(', …' if len(x)>12 else '')+'}'
    if isinstance(x,(list,tuple,set,range)):
        vals=list(x) if not isinstance(x,set) else sorted(x,key=str)
        return ('(' if isinstance(x,tuple) else '{' if isinstance(x,set) else '[')+', '.join(brief(v) for v in vals[:8])+(', …' if len(vals)>8 else '')+(')' if isinstance(x,tuple) else '}' if isinstance(x,set) else ']')
    if isinstance(x,np.ndarray):return brief(x.tolist())
    if hasattr(x,'__dict__') and not type(x).__module__.startswith(('sklearn','numpy','pandas')):
        d={k:v for k,v in vars(x).items() if not k.startswith('_') and isinstance(v,(str,int,float,bool))}
        if d:return type(x).__name__+'('+', '.join(k+'='+brief(v) for k,v in d.items())+')'
    return type(x).__name__
def python_literal(x):
    """Return exact, replayable Python literals only; never disguise previews as assignments."""
    if isinstance(x,np.generic):x=x.item()
    if x is None or isinstance(x,(bool,int,str)):return repr(x)
    if isinstance(x,float):return repr(x) if np.isfinite(x) else None
    if isinstance(x,range):return repr(x)
    if isinstance(x,(list,tuple,set,dict)):
        if len(x)>80:return None
        if isinstance(x,dict):
            pairs=[(python_literal(k),python_literal(v)) for k,v in x.items()]
            if any(k is None or v is None for k,v in pairs):return None
            return '{'+', '.join(k+': '+v for k,v in pairs)+'}'
        values=[python_literal(v) for v in x]
        if any(v is None for v in values):return None
        if isinstance(x,list):return '['+', '.join(values)+']'
        if isinstance(x,tuple):return '('+', '.join(values)+(',' if len(values)==1 else '')+')'
        return '{'+', '.join(sorted(values))+'}' if values else 'set()'
    return None
def describe(q,scope):
    parts=[]
    # Only authored symbols; never show package imports, intermediate synthetic RNG internals, file handles.
    visible=q['story']+'\n'+q['solution']
    for name,val in sorted(scope.items(),key=lambda pair: 0 if pair[0]=='weld' else 1):
        if name.startswith('_') or name in ('np','pd','plt','rng','base','file','csv_text','raw') and name not in visible:continue
        if isinstance(val,types.ModuleType) or name in ('file','rng','base'):continue
        if 'weld' in scope and name in ('a','base','rng'):continue
        if isinstance(val,io.IOBase):continue
        # keep actual tables, entry values and names mentioned in the assignment. Skip unrelated models.
        if not re.search(r'(?<![\w])'+re.escape(name)+r'(?![\w])',visible) and name not in ('weld','sensors') and not (isinstance(val,pd.DataFrame) and not name.startswith('X')):continue
        if isinstance(val,pd.DataFrame):
            parts.append(f'데이터프레임 이름: {name} · {role(name,q,val)} ({len(val)}행 × {len(val.columns)}열)')
            parts.append('열 이름: '+', '.join(map(str,val.columns)))
            if not name.startswith('X_'):
                sensor_cols=[str(col) for col in val.columns if str(col) in ('DV_R','DA_R','AV_R','AA_R','PM_R')]
                for col in val.columns:
                    if str(col) in sensor_cols:
                        if str(col)==sensor_cols[0]:parts.append('  '+', '.join(sensor_cols)+': 각 센서 측정값 (가상, 단위 미지정)')
                    else:parts.append(f'  {col}: {columns.get(str(col),str(col)+" 정보")}')
            if not name.startswith('X_') or name in visible:
                head=val.head(4).map(lambda v: round(v,4) if isinstance(v,float) else v)
                parts.append('실제 데이터'+(' (앞 4행)' if len(val)>4 else '')+':\n'+head.to_string(index=False))
        elif isinstance(val,pd.Series):
            parts.append(f'{name} · Series(한 열), {role(name,q,val)} · {len(val)}개\n값: {brief(val.tolist())}')
        elif isinstance(val,type):
            if val.__module__=='builtins' or not val.__module__.startswith('sklearn'):
                if val.__module__=='__quest__':parts.append(f'{name} · 준비된 클래스 (객체를 만드는 설계도)')
            continue
        elif callable(val):
            if getattr(val,'__module__','')=='__quest__':
                import inspect
                parts.append(f'{name}{inspect.signature(val)} · 준비된 함수')
        elif type(val).__module__.startswith('sklearn'):
            parts.append(f'{name} · {type(val).__name__} 모델'+(' (학습 완료)' if any(k.endswith('_') and not k.startswith('_') for k in vars(val)) else ' (학습 전)'))
        elif isinstance(val,np.ndarray):
            parts.append(f'{name} · NumPy 배열, {role(name,q,val)} · 크기 {val.shape}\n값: {brief(val)}')
        elif isinstance(val,(str,int,float,list,tuple,dict,set,range,np.generic)) or hasattr(val,'__dict__'):
            literal=python_literal(val)
            if literal is not None and len(literal)<=800:
                # Intro problems use bare assignments; analytical variables keep their role as Python comments.
                note='  # '+role(name,q,val) if (q['chapter']>=7 and q['chapter']!=17) or name=='sensors' else ''
                parts.append(f'{name} = {literal}{note}')
                continue
            kind='리스트' if isinstance(val,list) else '딕셔너리' if isinstance(val,dict) else '튜플' if isinstance(val,tuple) else '집합' if isinstance(val,set) else '범위' if isinstance(val,range) else '값'
            if hasattr(val,'__dict__') and name in ('account','hero'):
                methods=' / 사용 가능한 메서드: '+('deposit(금액)' if name=='account' else 'heal(회복량)')
            else:methods=''
            parts.append(f'{name} · {role(name,q,val)} ({kind}){methods}\n값: {brief(val)}')
    if q['chapter']==5 and isinstance(scope.get('raw'),str) and scope['raw'].startswith('name,value\n'):
        parts.append('CSV 열 이름: name (상품 이름), value (숫자 값)\n실제 데이터:\n'+scope['raw'].strip())
    if 'weld' in scope:
        if 'weld_raw.csv' in q['setup']:parts.append('파일 이름: weld_raw.csv · 위 weld 표를 CSV로 저장한 파일')
        parts.append('주의: PIPE_NO는 번호, FIN_JGMT는 원래 판정이에요. X에 넣는 센서는 sensors에 적힌 5개 열만 사용해요.')
    if q.get('index')==34:parts.append('CSV 열 이름: item (상품 이름), price (가격)\n실제 데이터:\nitem,price\n빵,4\n우유,6')
    if q.get('index')==32:parts.append('CSV 열 이름: name (과일 이름), qty (수량)\n실제 데이터:\nname,qty\n사과,3\n배,5\n귤,2')
    return '\n\n'.join(parts) or '미리 주어진 표나 변수는 없어요. 문제에 나온 값으로 바로 코드를 작성해요.'
catalog={}
cache={}
with tempfile.TemporaryDirectory(prefix='momo-quest-fixtures-') as temp:
    os.chdir(temp)
    for q in quests:
        setup=q['setup']
        if setup not in cache:
            scope={'np':np,'pd':pd,'__name__':'__quest__'}
            with contextlib.redirect_stdout(io.StringIO()), contextlib.redirect_stderr(io.StringIO()):
                exec(compile(setup,'<quest-setup>','exec'),scope)
            cache[setup]={k:v for k,v in scope.items() if k not in ('__name__','__builtins__','np','pd')}
        catalog[q['key']]=describe(q,cache[setup])
# Make a static, deduplicated catalog so all questions have context without new API requests.
unique=list(dict.fromkeys(catalog.values()))
indices={text:i for i,text in enumerate(unique)}
out='// Generated by scripts/quest-data.py; synthetic quest fixtures only.\nconst questData=(()=>{const data='+json.dumps(unique,ensure_ascii=False,separators=(',',':'))+';const ids='+json.dumps({k:indices[v] for k,v in catalog.items()},ensure_ascii=False,separators=(',',':'))+';return q=>data[ids[q.id||q.title]];})();\n'
(root/'dist/quest-data.js').write_text(out,encoding='utf8')
print(f'{len(quests)} quests, {len(cache)} distinct setups, {len(unique)} display cards, {len(out.encode())} bytes')
