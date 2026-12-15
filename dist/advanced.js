'use strict';
// Each template exercises a different skill. Batches substitute purpose-built data,
// keep the target concept, and never recycle the same displayed problem.
const advanced=(()=>{
const names=['기초 문법','자료구조','제어문','함수','모듈','파일·예외','객체지향','EDA','데이터 준비','KNN',"선형·다중회귀","로지스틱 회귀","의사결정나무","앙상블·랜덤포레스트","K-Means·엘보우","모델 평가","교차검증·GridSearchCV"];
const themes=['별사탕 창고','바람개울 선착장','솔잎 우체국','구름 공방','달빛 도서관','노을 장터','수정 온실','새벽 찻집','민들레 광장','비밀 정원','호두 역','달콩 농장','은방울 숲','온기 부엌','바다 전망대','별무리 식당'];
// [title, setup, mission, method hint, example, expected numeric answer]
const levels=[
 [
 ['동전 봉투 정리','coins = @a','동전을 4개씩 봉투에 넣고 남는 동전의 수를 출력해 줘.','나머지는 %로 구해.','print(coins % 4)',(a)=>a%4],
 ['위치 표지 읽기','sign = "AB@a"','표지의 숫자 부분만 잘라 정수로 바꾼 뒤 1을 더해 출력해 줘.','sign[2:]로 처음 두 글자를 제외하고 int()로 바꿔.','print(int(sign[2:]) + 1)',a=>a+1],
 ['할인 받은 값','price = @a * 100\ndiscount = @b * 10','할인받고 동전 50개를 더 썼어. 총 지출을 출력해 줘.','가격에서 할인액을 빼고 50을 더해.','print(price - discount + 50)',(a,b)=>a*100-b*10+50],
 ['짝수 손님','guests = @a','손님 수가 짝수면 1, 홀수면 0을 출력해 줘.','2로 나눈 나머지가 0인지 비교하고 int()를 써 봐.','print(int(guests % 2 == 0))',a=>1-a%2],
 ['미터로 바꾸기','km = @a\nmeters = @b * 10','두 거리의 합을 미터로 출력해 줘. 1km는 1000m야.','킬로미터를 먼저 미터로 바꾸고 더해.','print(km * 1000 + meters)',(a,b)=>a*1000+b*10],
 ['묶음당 평균','total = @a + @b','두 꾸러미에 똑같이 나누면 하나당 몇 개인지 출력해 줘. 반쪽도 그대로 출력해.','나눗셈에는 /를 써.','print(total / 2)',(a,b)=>(a+b)/2],
 ['공백 뺀 이름','marker = "  모모@a  "','양끝 공백을 뗀 이름의 글자 수를 출력해 줘.','strip()으로 공백을 제거하고 len()으로 글자 수를 세어 봐.','print(len(marker.strip()))',a=>2+String(a).length],
 ['작은 방 안전 검사','space = @a\nparty = @b','자리 수가 20 이하이고 손님이 들어갈 수 있으면 1, 아니면 0을 출력해 줘.','두 조건을 and로 연결하고 참이면 int()가 1로 바꿔 줘.','print(int(space <= 20 and party <= space))',(a,b)=>+(a<=20&&b<=a)],
 ['양날의 이동','first = @a\nsecond = @b','처음에는 앞으로, 그다음에는 뒤로 걸었어. 출발점과 현재 위치 사이 거리를 출력해 줘.','(앞으로 간 거리 - 뒤로 간 거리)의 절댓값 abs()를 써 봐.','print(abs(first - second))',(a,b)=>Math.abs(a-b)],
 ['뒤집힌 티켓','ticket = "@a"','티켓 숫자 문자열을 거꾸로 읽고 정수로 출력해 줘.','[::-1]로 순서를 뒤집고 int()로 바꿔.','print(int(ticket[::-1]))',a=>Number(String(a).split('').reverse().join(''))],
 ],
 [
 ['맨 끝의 메모','notes = [@b, @a, 8, 4]','앞의 두 기록만 잘라 그 둘의 합을 출력해 줘.','[:2]로 목록 앞 두 칸만 가져와.','print(sum(notes[:2]))',(a,b)=>a+b],
 ['재고 줄에 추가','stock = [@a, 5]\nnew = @b','새 기록을 맨 뒤에 추가하고 맨 앞과 맨 뒤 값의 차이를 출력해 줘.','append() 뒤에 stock[0]과 stock[-1]을 사용해.','stock.append(new)\nprint(stock[0] - stock[-1])',(a,b)=>a-b],
 ['두 번째 작은 값','scores = [@a, @b, 7, 1000]','점수를 정렬한 다음 두 번째로 작은 값을 출력해 줘.','sort()로 정렬하고 인덱스 1을 읽어.','scores.sort()\nprint(scores[1])',(a,b)=>[a,b,7,1000].sort((a,b)=>a-b)[1]],
 ['지도 한 쌍','pos = (@a, @b)','튜플을 x와 y로 꺼내서 x의 두 배와 y를 더해 줘.','x, y = pos로 각각 꺼낼 수 있어.','x, y = pos\nprint(2*x + y)',(a,b)=>2*a+b],
 ['장부 두 칸','book = {"잎": @a, "돌": @b, "씨": 9}','장부에서 잎과 씨만 골라 더해 출력해 줘.','book["잎"]처럼 이름으로 값을 읽어.','print(book["잎"] + book["씨"])',a=>a+9],
 ['이름표 개수','book = {"@a번": 2, "둘째": @b, "셋째": 0}','장부 키의 개수를 출력해 줘.','keys()에 len()을 사용해 봐.','print(len(book.keys()))',()=>3],
 ['판매 기록 합계','orders = {"빵": @a, "차": @b, "잼": 7}','품목 이름이 아닌 수량을 모두 더해 줘.','values()가 수량을 모아 줘.','print(sum(orders.values()))',(a,b)=>a+b+7],
 ['중복 방문 제외','visits = [@a, @b, @a, 8, @b]','중복을 빼고 방문 번호가 몇 종류인지 출력해 줘.','set()으로 중복을 없앤 뒤 len()을 써.','print(len(set(visits)))',(a,b)=>new Set([a,b,8]).size],
 ['두 모둠의 공통 번호','first = {@a, 2, 7}\nsecond = {@a, @b, 7}','두 모둠에 모두 있는 번호들의 합을 출력해 줘.','& 연산자는 교집합이야.','print(sum(first & second))',(a,b)=>[...new Set([a,2,7])].filter(v=>[a,b,7].includes(v)).reduce((p,v)=>p+v,0)],
 ['한 모둠만의 표식','first = {@a, @b, 6}\nsecond = {@a, 6}','첫 모둠에만 있는 번호의 합을 출력해 줘.','집합에서 -를 쓰면 차집합이 나와.','print(sum(first - second))',(a,b)=>[a,6].includes(b)?0:b],
 ],
 [
 ['가방 안내판','weight = @a','무게가 15 이하면 1, 25 이하면 2, 그보다 무거우면 3을 출력해 줘.','if 다음 elif, 그리고 else로 세 구간을 나눠.','if weight <= 15:\n    print(1)\nelif weight <= 25:\n    print(2)\nelse:\n    print(3)',a=>a<=15?1:a<=25?2:3],
 ['아래쪽 바구니','counts = [@a, @b, 8, 19]','10 이상인 바구니가 몇 개인지 출력해 줘.','for로 각 값을 확인하고 조건을 만족할 때만 1을 더해.','n = 0\nfor x in counts:\n    if x >= 10:\n        n += 1\nprint(n)',(a,b)=>[a,b,8,19].filter(x=>x>=10).length],
 ['건너뛸 동전','coins = [@a, 0, @b, 0, 3]','0은 continue로 넘기고 남은 동전을 더해 줘.','if에 continue를 넣어 0이면 이번 반복만 넘겨.','total = 0\nfor x in coins:\n    if x == 0:\n        continue\n    total += x\nprint(total)',(a,b)=>a+b+3],
 ['닫힌 문 전까지만','boxes = [@a, @b, -1, 100]','-1은 닫힌 문이야. 문 앞까지만 더한 값을 출력해 줘.','-1을 만나면 더하기 전에 break해.','total = 0\nfor x in boxes:\n    if x == -1:\n        break\n    total += x\nprint(total)',(a,b)=>a+b],
 ['세 칸마다 세기','goal = @a','0에서 시작해 3씩 올라가다가 목표 이상이 되면 멈춰. 몇 번 움직였는지 출력해 줘.','while 위치 < 목표인 동안 위치와 횟수를 갱신해.','place = count = 0\nwhile place < goal:\n    place += 3\n    count += 1\nprint(count)',a=>Math.ceil(a/3)],
 ['짝수 칸의 합','end = @a','2부터 end까지 짝수만 모두 더해 줘.','range(2, end+1, 2)에서 +1은 끝 숫자를 포함하기 위해 필요해.','print(sum(range(2, end+1, 2)))',a=>Math.floor(a/2)*(Math.floor(a/2)+1)],
 ['두 배 목록','weights = [@a, @b, 4]','리스트 컴프리헨션으로 각 무게를 두 배로 만든 뒤 두 번째 값을 출력해 줘.','[x * 2 for x in weights]를 만들어 봐.','doubled = [x * 2 for x in weights]\nprint(doubled[1])',(a,b)=>2*b],
 ['규칙에 맞춘 표지','ids = [@a, @b, 9, 12]','3으로 나누어떨어지는 번호만 골라 더해 줘.','목록 표현식 끝에 if x % 3 == 0을 붙여 봐.','print(sum([x for x in ids if x % 3 == 0]))',(a,b)=>[a,b,9,12].filter(x=>x%3===0).reduce((p,x)=>p+x,0)],
 ['첫 당첨 위치','boxes = [3, @a, @b, 1000]','두 자리 이상인 상자가 처음 나오는 위치를 출력해 줘. 첫 칸은 0번이야.','range와 인덱스로 찾고, 발견하자마자 break해.','for i in range(len(boxes)):\n    if boxes[i] >= 10:\n        print(i)\n        break',(a,b)=>[3,a,b,1000].findIndex(x=>x>=10)],
 ['곱셈 울타리','length = @a','1부터 length까지 돌면서 5의 배수마다 표시해. 표시 횟수를 출력해 줘.','i % 5 == 0 조건을 만족할 때만 횟수를 올려.','marked = 0\nfor i in range(1, length+1):\n    if i % 5 == 0:\n        marked += 1\nprint(marked)',a=>Math.floor(a/5)],
 ],
 [
 ['두 배 수선비','n=@a','함수 repair에 수량을 넣으면 두 배에 5를 더한 비용을 돌려주게 만들고 결과를 출력해 줘.','def로 선언하고 return에 식을 써.','def repair(n):\n    return 2*n+5\nprint(repair(n))',a=>2*a+5],
 ['기본 차값','n=@a','기본 추가금이 3인 drink(price, extra) 함수를 만들고 기본값으로 결과를 출력해 줘.','extra=3을 선언에 적고 호출할 땐 price만 넣어.','def drink(price, extra=3):\n    return price+extra\nprint(drink(n))',a=>a+3],
 ['이름 붙인 할인','n=@a\nd=@b','함수 net(price, discount)를 만들고 할인값을 키워드로 전달해 남은 금액을 출력해 줘.','net(price=n, discount=d)처럼 호출해.','def net(price, discount):\n    return price-discount\nprint(net(price=n, discount=d))',(a,b)=>a-b],
 ['헌책 가격 차이','stock=[@a,@b,9]','가격 목록을 받으면 가장 비싼 값과 싼 값의 차를 돌려주는 함수를 만들어 줘.','max()와 min()을 빼서 return해.','def spread(xs):\n    return max(xs)-min(xs)\nprint(spread(stock))',(a,b)=>Math.max(a,b,9)-Math.min(a,b,9)],
 ['묶음별 합','left=[@a,4]\nright=[@b,8]','두 줄을 zip()으로 묶어 같은 위치의 값끼리 곱한 뒤 그 곱의 합을 출력해 줘.','zip(left, right)에서 x와 y를 한 쌍씩 꺼내.','print(sum(x*y for x,y in zip(left,right)))',(a,b)=>a*b+32],
 ['마지막 좌표 기록','xs=[@a,@b,7]','enumerate(xs, start=1)로 마지막 순번과 마지막 값의 곱을 출력해 줘.','반복문이 끝나면 순번과 값이 마지막 칸을 가리켜.','for i,x in enumerate(xs,start=1):\n    pass\nprint(i*x)',()=>21],
 ['되돌려 받은 순서','xs=[@a,@b,12]','큰 값부터 정렬하고 원래 목록은 유지한 채 첫 값을 출력해 줘.','sorted에 reverse=True를 줄 수 있어.','print(sorted(xs,reverse=True)[0])',(a,b)=>Math.max(a,b,12)],
 ['선물값 보정','xs=[@a,@b,6]','map과 lambda로 각 값에 4를 더한 뒤 전체 합을 출력해 줘.','lambda x: x+4를 map에 넣어.','print(sum(map(lambda x:x+4,xs)))',(a,b)=>a+b+18],
 ['기준 넘긴 기록','xs=[@a,@b,10,12]','filter와 lambda로 10보다 큰 값만 남겨 합해 줘.','lambda 함수가 참인 항목만 filter가 통과시켜.','print(sum(filter(lambda x:x>10,xs)))',(a,b)=>[a,b,10,12].filter(x=>x>10).reduce((p,v)=>p+v,0)],
 ['물통 한 개당','xs=[@a,@b,7]','목록이 비면 0, 아니면 평균을 돌려주는 함수를 만들어 이 목록의 평균을 출력해 줘.','빈 목록을 확인한 뒤 sum(xs)/len(xs)를 return해.','def avg(xs):\n    return sum(xs)/len(xs) if xs else 0\nprint(avg(xs))',(a,b)=>(a+b+7)/3]
 ],
 [
 ['상자 올림','n=@a','math.ceil을 써서 물건 n개를 상자 6칸씩 담을 때 필요한 상자 수를 출력해 줘.','n/6을 올림하면 남는 물건도 담을 수 있어.','import math\nprint(math.ceil(n/6))',a=>Math.ceil(a/6)],
 ['가득 찬 자루','n=@a','math 모듈을 m으로 불러오고, 4칸짜리 자루가 몇 개 꽉 차는지 출력해 줘.','m.floor(n/4)는 소수점 아래를 내려.','import math as m\nprint(m.floor(n/4))',a=>Math.floor(a/4)],
 ['정사각형 화단','side=@a','화단의 넓이를 만든 뒤 math.isqrt로 변 길이를 다시 찾아 2를 더해 출력해 줘.','from math import isqrt로 필요한 함수만 가져와.','from math import isqrt\nprint(isqrt(side*side)+2)',a=>a+2],
 ['계단과 복도','x=@a\ny=@b','직각 통로 길이 x,y의 빗변을 math.hypot으로 구해 소수 둘째 자리까지 출력해 줘.','round(math.hypot(x,y), 2)로 반올림해.','import math\nprint(round(math.hypot(x,y),2))',(a,b)=>Math.round(Math.hypot(a,b)*100)/100],
 ['똑같은 나눔','x=@a\ny=@b','두 통의 물을 남김없이 같은 크기로 나눌 때 가능한 가장 큰 묶음 크기를 구해 줘.','math.gcd는 최대공약수를 알려 줘.','import math\nprint(math.gcd(x,y))',(a,b)=>{while(b)[a,b]=[b,a%b];return a}],
 ['동시에 울리는 종','x=@a\ny=@b','각각 x분, y분마다 울리는 두 종이 다시 동시에 울릴 시간을 구해 줘.','math.lcm은 최소공배수야.','import math\nprint(math.lcm(x,y))',(a,b)=>{let n=a;while(n%b)n+=a;return n}],
 ['모임 날짜 넘기기','extra=@b\nstart_day=@a % 8 + 1','5월 start_day일부터 extra일 뒤의 일자를 출력해 줘. 날짜는 일요일 같은 요일이 아니라 며칠인지야.','date로 만들고 timedelta(days=extra)를 더한 뒤 .day를 읽어.','from datetime import date,timedelta\nprint((date(2026,5,start_day)+timedelta(days=extra)).day)',(a,b)=>(a%8+b)%31+1],
 ['두 날짜 사이','x=@a\ny=@b','2026년 1월 1일에서 각각 x일 뒤와 y일 뒤를 만들고, 두 날짜의 간격을 일수로 출력해 줘.','두 date 사이 차이에서 .days를 읽고 abs()를 써.','from datetime import date,timedelta\ns=date(2026,1,1)\nprint(abs(((s+timedelta(days=x))-(s+timedelta(days=y))).days))',(a,b)=>Math.abs(a-b)],
 ['추첨 주머니','point=@a','random.choice로 점수가 모두 똑같은 주머니에서 두 번 뽑고 합을 출력해 줘.','[point, point, point]에서 어떤 것을 골라도 값은 같아.','import random\nprint(random.choice([point]*3)+random.choice([point]*3))',a=>2*a],
 ['중앙값 확인','xs=[@a,@b,12]','statistics.median으로 중간에 오는 값을 출력해 줘.','평균이 아니라 정렬했을 때 중간 값이야.','from statistics import median\nprint(median(xs))',(a,b)=>[a,b,12].sort((a,b)=>a-b)[1]]
 ],
 [
 ['메모 숫자 읽기','raw="@a\\n"','note.txt에 raw를 쓰고 다시 읽어 정수로 바꾼 뒤 1을 더해 줘.','with open을 쓰기 w, 읽기 r로 각각 사용해.','with open("note.txt","w") as f:\n    f.write(raw)\nwith open("note.txt") as f:\n    print(int(f.read())+1)',a=>a+1],
 ['줄 수 세기','raw="모모@a\\n콩@b\\n루루\\n"','메모를 파일로 작성하고 비어 있지 않은 줄의 수를 출력해 줘.','파일 내용을 읽고 splitlines()로 나눠.','with open("note.txt","w") as f:\n    f.write(raw)\nwith open("note.txt") as f:\n    print(len([s for s in f.read().splitlines() if s.strip()]))',()=>3],
 ['장부에 한 줄 더','first="@a\\n"\nsecond="@b\\n"','파일의 첫 줄을 쓴 다음 append 모드로 둘째 줄을 추가하고 두 값을 더해 줘.','open의 두 번째 인자 a가 덧붙이기 모드야.','with open("note.txt","w") as f:\n    f.write(first)\nwith open("note.txt","a") as f:\n    f.write(second)\nwith open("note.txt") as f:\n    print(sum(int(s) for s in f))',(a,b)=>a+b],
 ['CSV 첫 기록','raw="name,value\\nseed,@a\\nstar,@b\\n"','CSV를 읽어 첫 데이터 행 value를 정수로 출력해 줘.','csv.DictReader는 첫 줄을 열 이름으로 써.','import csv,io\nprint(int(next(csv.DictReader(io.StringIO(raw)))["value"]))',a=>a],
 ['CSV 장부의 합계','raw="name,value\\nseed,@a\\nstar,@b\\n"','CSV를 읽어 value 열의 합을 출력해 줘.','DictReader가 만드는 각 행에서 value를 int로 바꿔.','import csv,io\nprint(sum(int(r["value"]) for r in csv.DictReader(io.StringIO(raw))))',(a,b)=>a+b],
 ['올바른 가격만','raw=["@a","없음","@b"]','잘못된 숫자는 건너뛰고 읽을 수 있는 값의 합을 출력해 줘.','int 변환에서 ValueError를 처리해.','total=0\nfor s in raw:\n    try:\n        total+=int(s)\n    except ValueError:\n        pass\nprint(total)',(a,b)=>a+b],
 ['0명일 때 회피','guests=0\ntotal=@a','인당 나눗셈을 시도하고 0으로 나누게 되면 전체 수량을 대신 출력해 줘.','ZeroDivisionError를 잡아서 total을 출력해.','try:\n    print(total/guests)\nexcept ZeroDivisionError:\n    print(total)',a=>a],
 ['비어 있는 자리','values=[@a,@b]\nindex=8','values[index]를 읽어 보되 범위를 벗어나면 마지막 값을 대신 출력해 줘.','IndexError를 처리할 때 values[-1]을 써.','try:\n    print(values[index])\nexcept IndexError:\n    print(values[-1])',(a,b)=>b],
 ['없는 파일의 예비값','fallback=@a\npath="no_note_@b_file.txt"','파일에서 숫자를 읽되 파일이 없으면 예비값을 출력해 줘.','FileNotFoundError는 파일이 없을 때 발생해.','try:\n    with open(path) as f:\n        print(int(f.read()))\nexcept FileNotFoundError:\n    print(fallback)',a=>a],
 ['두 종류의 오류','raw=["@a","손상","@b","0"]','각 값을 정수로 바꿔 100을 나누되 손상된 값과 0은 건너뛰어. 몫을 더해 출력해 줘.','except (ValueError, ZeroDivisionError)로 둘 다 잡아.','total=0\nfor s in raw:\n    try:\n        total+=100//int(s)\n    except (ValueError,ZeroDivisionError):\n        pass\nprint(total)',(a,b)=>Math.floor(100/a)+Math.floor(100/b)]
 ],
 [
 ['첫 텃밭 만들기','n=@a','Garden 객체를 만들고 첫 씨앗 수를 속성으로 저장한 뒤 출력해 줘.','__init__에서 self.seeds에 n을 보관해.','class Garden:\n    def __init__(self,n):\n        self.seeds=n\nprint(Garden(n).seeds)',a=>a],
 ['꽃씨를 더 심기','n=@a\nextra=@b','Plant 객체가 받은 수만큼 씨앗을 늘리도록 add 메서드를 만들고 늘어난 수를 출력해 줘.','add 메서드에서 self.count에 extra를 더해.','class Plant:\n    def __init__(self,n):\n        self.count=n\n    def add(self,amount):\n        self.count+=amount\np=Plant(n)\np.add(extra)\nprint(p.count)',(a,b)=>a+b],
 ['정원 둘 비교','x=@a\ny=@b','서로 다른 두 Garden 객체에 씨앗 수를 저장하고 첫 정원에서 두 번째 정원의 수를 빼서 출력해 줘.','객체를 두 번 만들고 각 .count를 읽어.','class Garden:\n    def __init__(self,n):\n        self.count=n\na,b=Garden(x),Garden(y)\nprint(a.count-b.count)',(a,b)=>a-b],
 ['물조리개 사용','start=@a\nused=@b','Can의 use 메서드로 물을 쓰고 남은 양을 출력해 줘. 물은 0보다 적어질 수 없어.','max(0, 남을 물)을 새 속성값으로 저장해.','class Can:\n    def __init__(self,n):\n        self.amount=n\n    def use(self,n):\n        self.amount=max(0,self.amount-n)\nc=Can(start)\nc.use(used)\nprint(c.amount)',(a,b)=>Math.max(0,a-b)],
 ['물품 계산서','unit=@a\ncount=@b','Order 객체에 단가를 저장하고 total(count) 메서드가 수량에 따른 값을 돌려주게 해 줘.','return self.unit * count에서 속성과 매개변수를 함께 써.','class Order:\n    def __init__(self,unit):\n        self.unit=unit\n    def total(self,count):\n        return self.unit*count\nprint(Order(unit).total(count))',(a,b)=>a*b],
 ['자라난 키의 합','x=@a\ny=@b','두 Plant 객체에 키를 저장하고 둘째 화분만 3cm 자란 뒤 두 키의 합을 출력해 줘.','둘째 객체에만 grow(3)을 호출해.','class Plant:\n    def __init__(self,h):\n        self.h=h\n    def grow(self,n):\n        self.h+=n\na,b=Plant(x),Plant(y)\nb.grow(3)\nprint(a.h+b.h)',(a,b)=>a+b+3],
 ['화단의 빈자리','cap=@a\nused=@b%5','Bed 객체에 자릿수와 쓰는 자리를 저장하고 free 메서드로 빈자리를 구해 줘.','생성자에서 속성 두 개를 저장하고 메서드에서 그 차를 돌려줘.','class Bed:\n    def __init__(self,cap,used):\n        self.cap=cap\n        self.used=used\n    def free(self):\n        return self.cap-self.used\nprint(Bed(cap,used).free())',(a,b)=>a-b%5],
 ['이름표 길이','label="모모@a"','Tag 객체에 이름표 문구를 보관하고 length()로 글자 수를 출력해 줘.','len(self.label)을 메서드에서 반환해.','class Tag:\n    def __init__(self,label):\n        self.label=label\n    def length(self):\n        return len(self.label)\nprint(Tag(label).length())',a=>2+String(a).length],
 ['도장 찍고 세기','start=@a\ncount=@b%5','Stamp 객체에 시작값을 저장해. hit()를 count번 부르면 매번 1씩 늘어나게 한 뒤 결과를 출력해 줘.','for와 range 안에서 같은 객체의 hit()를 호출해.','class Stamp:\n    def __init__(self,n):\n        self.total=n\n    def hit(self):\n        self.total+=1\ns=Stamp(start)\nfor _ in range(count):\n    s.hit()\nprint(s.total)',(a,b)=>a+b%5],
 ['화분 목록의 가장 큰 값','xs=[@a,@b,16]','각 키로 Plant 객체를 하나씩 만들어 목록에 넣고, 객체의 키 중 가장 큰 값을 출력해 줘.','[Plant(x) for x in xs]를 만든 뒤 max에 각 객체 높이를 넘겨.','class Plant:\n    def __init__(self,h):\n        self.height=h\nplants=[Plant(x) for x in xs]\nprint(max(p.height for p in plants))',(a,b)=>Math.max(a,b,16)],
 ],
 [
 ['가격표 두 칸씩','xs=np.array([@a,3,@b,4])','NumPy 배열에서 0번, 2번만 슬라이싱해 두 값의 합을 출력해 줘.','[::2]는 0번에서 두 칸씩 건너뛰어.','print(xs[::2].sum())',(a,b)=>a+b],
 ['배송 문자와 계산','xs=np.array([@a,@b,4])','각 수량에 배송비 2를 NumPy 브로드캐스팅으로 더하고 전체 합을 출력해 줘.','배열에 숫자 하나를 더하면 항목마다 더해져.','print((xs + 2).sum())',(a,b)=>a+b+10],
 ['장터 중간값','xs=np.array([@a,@b,13])','NumPy로 세 값의 중앙값을 구해 출력해 줘.','np.median xs를 함수 괄호에 넣어 봐.','print(np.median(xs))',(a,b)=>[a,b,13].sort((a,b)=>a-b)[1]],
 ['결측값 빼고 평균','df=pd.DataFrame({"값":[@a,None,@b]})','값 열에서 비어 있는 칸은 빼고 평균을 출력해 줘.','dropna()로 결측값을 제거한 뒤 mean()을 써.','print(df["값"].dropna().mean())',(a,b)=>(a+b)/2],
 ['특정 물건만 판매 합','df=pd.DataFrame({"물건":["차","잼","차"],"개수":[@a,99,@b]})','차를 판매한 행만 골라 개수 합을 출력해 줘.','df.loc[조건, "개수"]로 고를 수 있어.','print(df.loc[df["물건"]=="차","개수"].sum())',(a,b)=>a+b],
 ['모둠별 장부','df=pd.DataFrame({"모둠":["나무","바다","나무"],"점수":[@a,9,@b]})','모둠별 점수 합을 낸 다음 나무 모둠 값만 출력해 줘.','groupby("모둠") 뒤 점수 열에 sum()을 사용해.','print(df.groupby("모둠")["점수"].sum()["나무"])',(a,b)=>a+b],
 ['높은 가격 먼저','df=pd.DataFrame({"가격":[@a,@b,14]})','비싼 순서로 정렬한 다음 두 번째로 비싼 가격을 출력해 줘.','sort_values에서 ascending=False, 두 번째 행은 iloc[1]이야.','print(df.sort_values("가격",ascending=False)["가격"].iloc[1])',(a,b)=>[a,b,14].sort((a,b)=>b-a)[1]],
 ['없는 수량 기본값','df=pd.DataFrame({"수량":[@a,None,@b,None]})','빈 수량을 각각 2로 채운 후 수량을 모두 더해 줘.','fillna(2)로 대체하고 sum()해.','print(df["수량"].fillna(2).sum())',(a,b)=>a+b+4],
 ['두 장부 이어 붙이기','price=pd.DataFrame({"코드":[1,2],"단가":[@a,@b]})\nstock=pd.DataFrame({"코드":[2,1],"수량":[3,2]})','코드로 두 표를 합친 뒤 코드 2의 단가와 수량을 곱해 줘.','merge(stock,on="코드") 뒤 코드 2의 행을 선택해.','df=price.merge(stock,on="코드")\nr=df.loc[df["코드"]==2].iloc[0]\nprint(r["단가"]*r["수량"])',(a,b)=>3*b],
 ['막대그래프에서 체크','df=pd.DataFrame({"구역":["동","서","남"],"방문":[@a,@b,17]})','구역별 방문자 수를 막대그래프로 그리고 가장 높은 막대의 높이를 출력해 줘.','df.plot.bar에서 x와 y에 열 이름을 넣고, 높이는 max()로 구해.','df.plot.bar(x="구역",y="방문")\nprint(df["방문"].max())',(a,b)=>Math.max(a,b,17)],
 ]
];
const prep='from sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler, MinMaxScaler\nX = np.arange(@a * 4).reshape(-1,1)\nv = [[0],[@b * 2]]';
const {weldSource,weldSplit}=typeof module!=='undefined'?require('./weld.js'):weldLab;
function batch(source,rows){return rows.map(([title,story,hint,expr,answer])=>[title,source,story,hint,'print('+expr+')',answer]);}
levels.push(batch(prep,[
 ['훈련 창고','X에서 25%를 시험용으로 떼어 내고 훈련 행 수를 출력해.','분할 결과의 첫 배열을 사용해.','len(train_test_split(X,test_size=.25)[0])',a=>3*a],
 ['절반 검증','X를 절반으로 나눈 뒤 검증용 행 수를 출력해.','test_size=.5를 사용해.','len(train_test_split(X,test_size=.5)[1])',a=>2*a],
 ['마지막 표본','순서를 섞지 않고 X의 마지막 25%를 떼어 첫 시험 값을 출력해.','shuffle=False를 써.','train_test_split(X,test_size=.25,shuffle=False)[1][0,0]',a=>3*a],
 ['학습 중심','v로 표준화 기준을 만들고 평균을 출력해.','mean_을 확인해.','StandardScaler().fit(v).mean_[0]',(a,b)=>b],
 ['퍼진 정도','v의 모집단 분산을 출력해.','var_에 저장돼.','StandardScaler().fit(v).var_[0]',(a,b)=>b*b],
 ['표준편차','v의 표준화에 쓰는 표준편차를 출력해.','scale_을 봐.','StandardScaler().fit(v).scale_[0]',(a,b)=>b],
 ['최대 높이','MinMaxScaler가 X에서 찾은 최댓값을 출력해.','data_max_에 있어.','MinMaxScaler().fit(X).data_max_[0]',a=>4*a-1],
 ['폭 재기','v에서 최댓값과 최솟값의 차이를 출력해.','data_range_를 봐.','MinMaxScaler().fit(v).data_range_[0]',(a,b)=>2*b],
 ['원래 크기','v로 0~1 변환을 학습해. 변환값 0.5의 원래 값을 출력해.','inverse_transform을 써.','MinMaxScaler().fit(v).inverse_transform([[.5]])[0,0]',(a,b)=>b],
 ['표본 확인','X로 표준화를 학습한 뒤 학습한 행 수를 출력해.','n_samples_seen_을 봐.','StandardScaler().fit(X).n_samples_seen_',a=>4*a]
]),[
 ['공장 파일 복구',weldSource+'\nweld.to_csv("weld_raw.csv", index=False)','검사 파일을 되찾았어! weld_raw.csv를 pd.read_csv로 읽고 info와 describe로 확인한 뒤 열 개수를 마지막에 출력해 줘.','파이프 번호와 판정도 열에 포함해.','df = pd.read_csv("weld_raw.csv")\ndf.info()\nprint(df.describe())\nprint(df.shape[1])',()=>7],
 ['비어 있는 기록',weldSource,'전원이 잠깐 나갔대. 센서 장부 전체에 비어 있는 값이 몇 개인지 알려 줘.','isna() 다음에 열별 합, 전체 합을 차례로 구해.','missing = weld.isna().sum()\nprint(missing.sum())',()=>0],
 ['불량률 보고서',weldSource,'공장장이 양품과 불량의 개수와 비율을 보고 싶대. FIN_JGMT별로 집계하고 불량 비율을 정수 %로 출력해 줘.','value_counts(normalize=True)에서 원래 판정 0을 찾아.','counts = weld["FIN_JGMT"].value_counts()\nratio = weld["FIN_JGMT"].value_counts(normalize=True)\nprint(counts, ratio)\nprint(round(ratio.loc[0] * 100))',()=>20],
 ['비밀 번호 제거',weldSource,'파이프 번호가 학습표에 들어갔어! 번호와 최종 판정을 제외하고 X에 남은 열 개수를 출력해 줘.','drop에 columns를 지정하거나 sensors로 골라.','X = weld.drop(columns=["PIPE_NO", "FIN_JGMT"])\nprint(X.shape[1])',()=>5],
 ['검증함 봉인',weldSplit,'공장 감사팀이 세 묶음의 불량 개수를 비교한대. 각 묶음의 y를 집계한 뒤 검증용 불량 수를 마지막에 출력해 줘.','불량은 1이므로 합계를 내면 돼.','for labels in [y_train, y_val, y_test]:\n    print(labels.value_counts())\nprint(y_val.sum())',()=>5],
 ['다섯 명의 판정',weldSplit,'다섯 이웃이 불량이라고 판단한 검증 기록은 몇 건일까? K=5로 학습해 예측 불량 수를 출력해 줘.','훈련 세트로 fit한 뒤 X_val로 predict해.','kn = KNeighborsClassifier(n_neighbors=5)\nkn.fit(X_train, y_train)\nval_pred = kn.predict(X_val)\nprint(val_pred.sum())',()=>3],
 ['빈 검사대',weldSplit,'검사원이 퇴근해서 모두 양품 도장을 찍었어. 검증 정확도를 정수 %로 계산해 줘.','실제 검증 자료에서 양품이 차지하는 비율을 구해.','baseline = (y_val == 0).mean()\nprint(round(baseline * 100))',()=>75],
 ['검사의 가치',weldSplit,'검사장이 기계를 끌까 고민 중이야. K=5의 검증 정확도가 모두 양품일 때보다 몇 퍼센트포인트 높은지 정수로 출력해 줘.','두 정확도를 뺀 뒤 100을 곱해 반올림해.','kn = KNeighborsClassifier(n_neighbors=5)\nkn.fit(X_train, y_train)\ngain = kn.score(X_val, y_val) - (y_val == 0).mean()\nprint(round(gain * 100))',()=>5],
 ['검증 대회',weldSplit,'이웃왕이 대표를 뽑는대. K 후보 1, 5, 15, 51 중 검증 정확도가 가장 높은 K를 출력해 줘.','K별로 score를 저장하고 가장 큰 점수의 키를 찾아.','scores = {}\nfor k in [1, 5, 15, 51]:\n    kn = KNeighborsClassifier(n_neighbors=k).fit(X_train, y_train)\n    scores[k] = kn.score(X_val, y_val)\nprint(max(scores, key=scores.get))',()=>15],
 ['최종 출고 판정',weldSplit,'검증에서 선택한 K=15가 테스트에서 놓친 불량 수를 확인해야 해. 실제 불량인데 양품으로 예측한 건수를 출력해 줘.','실제 1과 예측 0을 괄호로 각각 묶고 &로 연결해.','kn = KNeighborsClassifier(n_neighbors=15).fit(X_train, y_train)\npred = kn.predict(X_test)\nmissed = (y_test == 1) & (pred == 0)\nprint(missed.sum())',()=>6]
]);
levels.push([["단골 예약", "단골 7명이 온대.", "X와 y로 예측한 빵 수를 반올림해 출력해 줘.", "predict에 새 행을 넘겨.", "print(round(m.fit(X,y).predict([[7]])[0]))", 23.0],
 ["배달 두 곳", "두 상점에 한 번에 보내야 해.", "손님 2명과 5명일 때 예측량 합을 반올림해 출력해 줘.", "두 행을 넣고 sum을 써.", "print(round(m.fit(X,y).predict([[2],[5]]).sum()))", 25.0],
 ["최대 판매", "가장 바쁜 날의 재료를 챙겨야 해.", "X에서 최대 예측량을 반올림해 출력해 줘.", "max를 써.", "print(round(m.fit(X,y).predict(X).max()))", 14.0],
 ["묶음 주문", "손님과 예약이 하나씩 늘었어.", "A로 학습한 계수 합을 반올림해 출력해 줘.", "두 효과를 더해.", "print(round(m.fit(A,b).coef_.sum()))", 8.0],
 ["예약 전용", "오늘은 예약 네 건뿐이야.", "A로 판매량을 예측하고 반올림해 출력해 줘.", "첫 열을 0으로 둬.", "print(round(m.fit(A,b).predict([[0,4]])[0]))", 22.0],
 ["현장 전용", "예약 없이 세 명이 왔어.", "A로 판매량을 예측하고 반올림해 출력해 줘.", "예약을 0으로 둬.", "print(round(m.fit(A,b).predict([[3,0]])[0]))", 11.0],
 ["입력 점검", "새 장부의 칸 수가 헷갈려.", "A로 학습한 특성 수를 출력해 줘.", "정답 열은 제외해.", "print(m.fit(A,b).n_features_in_)", 2.0],
 ["두 날의 차이", "토요일 손님 8명, 일요일 3명이래.", "X로 예측한 토요일 판매량에서 일요일 값을 빼고 반올림해 출력해 줘.", "두 예측의 차이야.", "m.fit(X,y)\nprint(round(m.predict([[8]])[0]-m.predict([[3]])[0]))", 15.0],
 ["설명력", "옛 장부를 얼마나 잘 설명하는지 궁금해.", "X 학습 데이터의 결정계수에 100을 곱해 반올림해 출력해 줘.", "회귀의 score는 R²야. 새 데이터 성능과 구분해.", "print(round(m.fit(X,y).score(X,y)*100))", 100.0],
 ["추가 포장", "손님 열 명의 빵을 담아야 해.", "X로 얻은 판매량을 반올림하고 예비 2개를 더해 출력해 줘.", "예측 후 예비분을 더해.", "print(round(m.fit(X,y).predict([[10]])[0])+2)", 34.0]].map(([title,reason,job,hint,solution,value])=>[title,"from sklearn.linear_model import LinearRegression\nX = [[1],[2],[3],[4]]  # 손님 수\ny = [5,8,11,14]  # 빵 판매량\nm = LinearRegression()\nA = [[0,0],[1,0],[0,1],[1,1]]  # 손님, 예약\nb = [2,5,7,10]",reason+" "+job,hint,solution,()=>value]));
levels.push([["첫 열 확인", "대기표 코드를 잊었어.", "첫 클래스 번호를 출력해 줘.", "classes_ 순서가 확률 열 순서야.", "print(m.classes_[0])", 0.0],
 ["반대 승강장", "점수 -3인 손님이 도착했어.", "예측 번호를 출력해 줘.", "입력은 2차원이야.", "print(m.predict([[-3]])[0])", 0.0],
 ["전체 통과자", "연습 손님들이 줄을 섰어.", "X의 예측값 합을 출력해 줘.", "통과가 1이야.", "print(m.predict(X).sum())", 3.0],
 ["확률 합계", "확률표가 올바른지 살펴봐야 해.", "test 첫 행의 확률 합을 반올림해 출력해 줘.", "두 사건의 합을 봐.", "print(round(m.predict_proba(test)[0].sum()))", 1.0],
 ["확신 점검", "가장 확실한 손님을 표시해야 해.", "test 중 통과 확률이 가장 높은 행 번호를 0부터 세어 출력해 줘.", "argmax로 위치를 찾아.", "print(m.predict_proba(test)[:,1].argmax())", 2.0],
 ["표의 크기", "전광판 칸을 정해야 해.", "test 확률표의 전체 칸 수를 출력해 줘.", "행과 열 개수를 곱해.", "print(m.predict_proba(test).size)", 6.0],
 ["신호 방향", "점수가 늘면 더 잘 통과할까?", "계수가 양수면 1 아니면 0을 출력해 줘.", "계수의 부호를 봐.", "print(int(m.coef_[0,0]>0))", 1.0],
 ["원점 신호", "검표기의 기준점을 보정해야 해.", "0에서 결정 함수 값을 반올림해 출력해 줘.", "decision_function은 확률 변환 전 점수야.", "print(round(m.decision_function([[0]])[0]))", 0.0],
 ["놓친 승객", "모두 실제로는 통과 대상이었어.", "test에서 놓친 사람 수를 출력해 줘.", "실제 값과 다른 예측을 세어.", "print(sum(m.predict(test)!=1))", 1.0],
 ["통과율", "오늘 수송 비율을 보고해야 해.", "test 예측 통과율을 백분율로 반올림해 출력해 줘.", "0과 1의 평균이 비율이야.", "print(round(m.predict(test).mean()*100))", 67.0]].map(([title,reason,job,hint,solution,value])=>[title,"from sklearn.linear_model import LogisticRegression\nX = [[-3],[-2],[-1],[1],[2],[3]]\ny = [0,0,0,1,1,1]\ntest = [[-2],[2],[3]]\n# 1은 통과, 0은 대기\nm = LogisticRegression().fit(X,y)",reason+" "+job,hint,solution,()=>value]));
levels.push([["갈림길 안내판", "모든 지점에 번호판을 달 거야.", "전체 노드 수를 출력해 줘.", "tree_ 안에 있어.", "print(m.tree_.node_count)", 5.0],
 ["꽃길 지도", "꽃길만 표시할래.", "X 중 1로 예측한 수를 출력해 줘.", "예측을 비교해.", "print(sum(m.predict(X)==1))", 2.0],
 ["그늘길", "꽃이 없는 길을 칠할래.", "0인 예측 수를 출력해 줘.", "조건의 합을 써.", "print(sum(m.predict(X)==0))", 4.0],
 ["입구 표식", "입구에 손님이 모였어.", "루트의 표본 수를 출력해 줘.", "첫 노드를 봐.", "print(m.tree_.n_node_samples[0])", 6.0],
 ["나뭇잎 출입증", "3번 길의 도착지를 적어야 해.", "잎 노드 번호를 출력해 줘.", "apply로 도착 노드를 찾아.", "print(m.apply([[3]])[0])", 3.0],
 ["숲의 표정", "갈 수 있는 길 종류가 궁금해.", "클래스 수를 출력해 줘.", "n_classes_를 살펴봐.", "print(m.n_classes_)", 2.0],
 ["진짜 질문", "의자 대신 화살표가 필요한 곳을 세자.", "전체 노드 중 잎이 아닌 개수를 출력해 줘.", "전체에서 잎을 빼.", "print(m.tree_.node_count-m.get_n_leaves())", 2.0],
 ["첫 질문의 열", "어떤 표지판부터 읽을까?", "루트가 쓴 특성 번호를 출력해 줘.", "번호는 0부터야.", "print(m.tree_.feature[0])", 0.0],
 ["같은 목적지", "두 손님을 함께 안내할까?", "3번과 4번의 도착 잎이 같으면 1 아니면 0을 출력해 줘.", "apply로 두 결과를 비교해.", "print(int(m.apply([[3]])[0]==m.apply([[4]])[0]))", 1.0],
 ["짧은 길의 대가", "가지치기 뒤 놓친 길이 있어.", "깊이 1인 나무가 X에서 틀린 개수를 출력해 줘.", "예측 배열과 y를 비교해.", "print(sum(DecisionTreeClassifier(max_depth=1).fit(X,y).predict(X)!=y))", 2.0]].map(([title,reason,job,hint,solution,value])=>[title,"from sklearn.tree import DecisionTreeClassifier\nX = [[1],[2],[3],[4],[5],[6]]\ny = [0,0,1,1,0,0]  # 1은 꽃길\nm = DecisionTreeClassifier(random_state=7).fit(X,y)",reason+" "+job,hint,solution,()=>value]));
levels.push([["첫 대표", "첫 나무의 견해가 궁금해.", "그 나무가 -2에서 내린 판정을 출력해 줘.", "첫 나무는 0번이야.", "print(m.estimators_[0].predict([[-2]])[0])", 0.0],
 ["잎사귀 예산", "잎마다 깃발을 꽂자.", "전체 잎 수의 합을 출력해 줘.", "나무별 잎을 더해.", "print(sum(t.get_n_leaves() for t in m.estimators_))", 10.0],
 ["경계 지점", "경비가 필요한 곳을 세자.", "test 위험 예측 개수를 출력해 줘.", "예측 0을 세어.", "print(sum(m.predict(test)==0))", 1.0],
 ["탐사 허가", "허가증을 인쇄해야 해.", "test 중 안전 예측 수를 출력해 줘.", "안전은 1이야.", "print(sum(m.predict(test)))", 2.0],
 ["회의록 칸", "표 크기를 결정하자.", "test에 대한 나무별 도착 잎 번호의 총 개수를 출력해 줘.", "apply 결과의 행과 열을 곱해.", "print(m.apply(test).size)", 15.0],
 ["가장 큰 나무", "가장 높은 사다리가 필요해.", "최대 깊이를 출력해 줘.", "반복해서 깊이를 구해.", "print(max(t.get_depth() for t in m.estimators_))", 1.0],
 ["확률 확인", "위험 안내문에 쓸 거야.", "입력 -1의 위험 확률을 백분율로 반올림해 출력해 줘.", "위험은 첫 열이야.", "print(round(m.predict_proba([[-1]])[0,0]*100))", 100.0],
 ["갈림길 총계", "노드마다 팻말이 필요해.", "나무들의 노드 수 합계를 출력해 줘.", "tree_의 node_count를 더해.", "print(sum(t.tree_.node_count for t in m.estimators_))", 15.0],
 ["실전 시험", "세 다리의 실제 안전 여부는 0,1,0이야.", "test 정확도를 백분율로 반올림해 출력해 줘.", "score에 실제값을 넣어.", "print(round(m.score(test,[0,1,0])*100))", 67.0],
 ["합의 확인", "의원 전원이 동의했을까?", "입력 3에 대한 서로 다른 예측값 개수를 출력해 줘.", "집합으로 중복을 지워.", "print(len(set(t.predict([[3]])[0] for t in m.estimators_)))", 1.0]].map(([title,reason,job,hint,solution,value])=>[title,"from sklearn.ensemble import RandomForestClassifier\nX = [[-3],[-2],[-1],[1],[2],[3]]\ny = [0,0,0,1,1,1]\ntest = [[-2],[2],[3]]\n# 1은 안전, 0은 위험\nm = RandomForestClassifier(n_estimators=5, bootstrap=False, random_state=7).fit(X,y)",reason+" "+job,hint,solution,()=>value]));
levels.push([["동쪽 등대", "동쪽 선착장 위치가 필요해.", "큰 중심값을 반올림해 출력해 줘.", "max를 써.", "print(round(m.cluster_centers_.max()))", 11.0],
 ["등대 간격", "밧줄 길이를 정해 줘.", "두 중심 차이의 절댓값을 반올림해 출력해 줘.", "abs로 방향을 무시해.", "print(round(abs(m.cluster_centers_[0,0]-m.cluster_centers_[1,0])))", 10.0],
 ["첫 배 인원", "첫 슬라임을 따라갈 인원을 세자.", "첫 슬라임과 같은 군집의 전체 개체 수를 출력해 줘.", "자신도 포함해.", "print(sum(m.labels_==m.labels_[0]))", 3.0],
 ["낯선 방문자", "좌표 9에 손님이 왔어.", "가까운 중심까지 거리를 반올림해 출력해 줘.", "transform은 각 중심까지의 거리야.", "print(round(m.transform([[9]])[0].min()))", 2.0],
 ["한 섬의 중심", "다 함께 모이면 어디일까?", "K=1 중심을 반올림해 출력해 줘.", "중심은 평균이야.", "print(round(cluster(1).cluster_centers_[0,0]))", 6.0],
 ["분리 확인", "양 끝 슬라임을 분리해야 해.", "두 끝의 라벨이 다르면 1 아니면 0을 출력해 줘.", "첫 값과 마지막 값을 비교해.", "print(int(m.labels_[0]!=m.labels_[-1]))", 1.0],
 ["항해표", "각자 두 등대까지 거리를 적어 줘.", "거리표의 칸 수를 출력해 줘.", "한 행에 두 거리야.", "print(m.transform(X).size)", 12.0],
 ["여섯 섬", "한 마리당 집 한 채면 어떨까?", "K=6일 때 관성을 반올림해 출력해 줘.", "자기 자신이 중심이 돼.", "print(round(cluster(6).inertia_))", 0.0],
 ["표류자", "좌표 3의 손님이 왔어.", "첫 슬라임과 같은 무리면 1 아니면 0을 출력해 줘.", "새 위치에는 predict를 써.", "print(int(m.predict([[3]])[0]==m.labels_[0]))", 1.0],
 ["추가 섬의 효과", "세 번째 등대 예산을 심사해 줘.", "K=2에서 3으로 줄어든 관성에 10을 곱해 반올림해 출력해 줘.", "첫 감소 폭과 비교해 봐.", "print(round((m.inertia_-cluster(3).inertia_)*10))", 15.0]].map(([title,reason,job,hint,solution,value])=>[title,"from sklearn.cluster import KMeans\nX = [[0.],[1.],[2.],[10.],[11.],[12.]]\ndef cluster(k):\n    return KMeans(n_clusters=k,n_init=3,random_state=7).fit(X)\nm = cluster(2)",reason+" "+job,hint,solution,()=>value]));
levels.push([["오경보", "빈집에 출동한 수를 세 줘.", "거짓 양성 수를 출력해 줘.", "실제 0, 예측 1이야.", "print(cm[0,1])", 1.0],
 ["정상 확인", "안전한 집을 표시할래.", "참 음성 수를 출력해 줘.", "둘 다 0인 칸이야.", "print(cm[0,0])", 3.0],
 ["성공 구조", "구조에 성공한 수를 알려 줘.", "참 양성 수를 출력해 줘.", "둘 다 1인 칸이야.", "print(cm[1,1])", 2.0],
 ["대각선의 비밀", "정답 건수를 집계해야 해.", "행렬의 대각선 합계를 출력해 줘.", "trace는 두 대각 원소를 더해.", "print(cm.trace())", 5.0],
 ["오류 총계", "재점검할 기록 수가 필요해.", "오답 수를 출력해 줘.", "대각선 밖을 더해.", "print(cm[1,0]+cm[0,1])", 3.0],
 ["출동 횟수", "출동 비용을 계산할 거야.", "예측 양성 건수를 출력해 줘.", "두 번째 열을 더해.", "print(cm[:,1].sum())", 3.0],
 ["요청 건수", "실제 신고서를 세야 해.", "실제 양성 건수를 출력해 줘.", "두 번째 행의 합이야.", "print(cm[1].sum())", 4.0],
 ["안전 판정", "안전한 집을 잘 구별할까?", "특이도를 백분율로 반올림해 출력해 줘.", "0을 관심 대상으로 삼아.", "print(round(recall_score(y,p,pos_label=0)*100))", 75.0],
 ["불시 점검", "항상 1을 외치는 기계가 있어.", "이 기계의 정확도를 백분율로 반올림해 출력해 줘.", "예측을 모두 1로 바꿔.", "print(round(accuracy_score(y,[1]*len(y))*100))", 50.0],
 ["누락 비용", "놓치면 5코인, 헛걸음은 2코인이야.", "총 손실을 출력해 줘.", "각 오류 수에 다른 가중치를 곱해.", "print(5*cm[1,0]+2*cm[0,1])", 12.0]].map(([title,reason,job,hint,solution,value])=>[title,"from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, confusion_matrix\ny = [1,1,1,1,0,0,0,0] # 1은 구조 필요\np = [1,1,0,0,1,0,0,0] # 경보기 예측\ncm = confusion_matrix(y,p)",reason+" "+job,hint,solution,()=>value]));
levels.push([["잎 후보", "잎 조건마다 메모가 필요해.", "최소 표본 수 후보 개수를 출력해 줘.", "두 번째 설정의 길이야.", "print(len(grid[\"min_samples_leaf\"]))", 2.0],
 ["조합의 시작", "첫 번째 실험을 복원해 줘.", "첫 조합의 깊이를 출력해 줘.", "목록의 시작은 0이야.", "print(ParameterGrid(grid)[0][\"max_depth\"])", 1.0],
 ["검증 횟수", "설정과 실제 분할이 같은지 확인해 줘.", "학습 후 분할 수를 출력해 줘.", "fit 후 n_splits_를 읽어.", "print(search.fit(X,y).n_splits_)", 3.0],
 ["보고서 길이", "결과표를 인쇄해야 해.", "평균 점수 개수를 출력해 줘.", "후보마다 평균 점수가 있어.", "print(len(search.fit(X,y).cv_results_[\"mean_test_score\"]))", 6.0],
 ["최적 잎 크기", "선택된 잎 조건을 복원하자.", "최적 min_samples_leaf를 출력해 줘.", "best_params_는 딕셔너리야.", "print(search.fit(X,y).best_params_[\"min_samples_leaf\"])", 1.0],
 ["새로운 손님", "입력 11이 왔어.", "최적 모델의 예측값을 출력해 줘.", "기본 refit은 참이야.", "print(search.fit(X,y).predict([[11]])[0])", 1.0],
 ["다시 학습한 나무", "최종 나무의 높이가 궁금해.", "최적 모델의 실제 깊이를 출력해 줘.", "best_estimator_를 사용해.", "print(search.fit(X,y).best_estimator_.get_depth())", 1.0],
 ["다섯 팀", "검증을 5회로 늘려 달래.", "재학습 제외 총 훈련 횟수를 출력해 줘.", "모든 조합에 5를 곱해.", "print(5*len(ParameterGrid(grid)))", 30.0],
 ["새 기준", "깊이를 4, 5로만 한정할 거야.", "다른 조건은 유지한 후보 조합 수를 출력해 줘.", "기존 딕셔너리에서 깊이만 바꿔.", "print(len(ParameterGrid(dict(grid,max_depth=[4,5]))))", 4.0],
 ["결승 표식", "좋은 조합이 몇 번째인지 궁금해.", "학습 후 최적 후보 번호를 0부터 세어 출력해 줘.", "best_index_는 결과표의 행 번호야.", "print(search.fit(X,y).best_index_)", 0.0]].map(([title,reason,job,hint,solution,value])=>[title,"from sklearn.model_selection import GridSearchCV, ParameterGrid, cross_val_score\nfrom sklearn.tree import DecisionTreeClassifier\nX = [[i] for i in range(12)]\ny = [0]*6 + [1]*6\ntree = DecisionTreeClassifier(random_state=7)\ngrid = {\"max_depth\":[1,2,3], \"min_samples_leaf\":[1,2]}\nsearch = GridSearchCV(tree,grid,cv=3,n_jobs=1)",reason+" "+job,hint,solution,()=>value]));
function migrate(s){
 const previous=s.qs.length;
 const from=previous===56?48:previous===70?60:null;
 if(from!==null){
  const shift=baseCount-from;
  for(const a of [s.qs,s.bags]){a.splice(from,0,...Array(shift).fill(0));while(a.length<baseCount+stageCount)a.push(0)}
  if(s.zone>=from&&s.zone<previous)s.zone+=shift;
  if(Array.isArray(s.monsterDrops))s.monsterDrops=s.monsterDrops.map(key=>String(key).replace(/^(\d+):/,(_,n)=>(+n>=from&&+n<previous?+n+shift:n)+':'));
 }
 return s;
}
const baseCount=102,maxRounds=themes.length, perRound=10, stageCount=levels.length;
const bossFor=stage=>stage*6+5;
const isDungeon=zone=>Number.isInteger(zone)&&zone>=baseCount&&zone<baseCount+stageCount;
const unlocked=(s,stage)=>Number.isInteger(stage)&&stage>=0&&stage<stageCount&&s.bossWins?.includes(bossFor(stage));
const stageOf=zone=>zone-baseCount;
const ids=new RegExp('^a([0-9]|1[0-6])-([0-9]|1[0-5])-([0-9])$');
function scaffold(solution,hint,idea){
 return [idea,hint,'한 줄씩 직접 입력하고 출력값을 확인해 봐요.\n'+solution];
}
const tasksByStage=['우체국 마감 전에 배달표를 고쳐야 해','창고 실사 중 장부와 재고가 달라졌어','막차가 떠나기 전에 통행 기록을 다시 세야 해','주방의 주문 계산기가 고장 났어','도서관 행사 준비를 오늘 마쳐야 해','정전으로 기록 일부가 손상됐어','정원 로봇이 어제 수치를 잊었어','야시장 결산 보고서가 비어 있어','분석가에게 넘길 학습 자료를 점검하고 있어','다리 개통 전에 용접 품질을 다시 검사해야 해'];
function quest(id){
 const m=ids.exec(id);if(!m)return null;
 const [stage,round,n]=m.slice(1).map(Number),[title,source,story,hint,solution,answer]=levels[stage][n];
 const a=7+((stage*7+n*3)%26)+round*2, b=5+((stage*3+n*7)%14)+round;
 const notes=source.replaceAll('@a',a).replaceAll('@b',b);
 // After the first set, each venue adds a real second calculation as well as changing the data.
 const offset=round?2+round*2+n%3:0, op=round%3===0?'*':round%3===1?'+':'-';
 const result=answer(a,b), changed=op==='*'?result*offset:op==='+'?result+offset:result-offset;
 const instructions=offset?' '+(op==='*'?'마지막에는 계산한 값의 '+offset+'배를 출력해 줘.':op==='+'?'마지막에는 계산한 값에 보너스 '+offset+'를 더해 출력해 줘.':'마지막에는 계산한 값에서 정리비 '+offset+'를 빼고 출력해 줘.'):'';
 const example=offset?solution.replace(/^(\s*)print\((.*)\)$/gm,(line,indent,expr,pos)=>stage===9&&pos+line.length<solution.length?line:indent+'print(('+expr+') '+op+' '+offset+')'):solution;
 const optional=stage===0&&round===0&&n<2?' 선택 연습도 해 볼래? 답을 result에 담았다면 print(f"{result}")로도 같은 값이 나와.':"";
 return {id,stage,round,title:round?themes[round]+' · '+title:title,story:(stage<10?themes[round]+"에서 "+tasksByStage[stage]+". ‘"+title+"’ 항목을 맡아 줄래? ":"")+story+instructions+optional,setup:notes,chapter:stage,hints:scaffold(example,hint,(round?'추가 계산은 마지막에 남겨 두자. ':'')+'먼저 '+title+'에 필요한 값을 구해 보자. '+story.split('. ').at(-1)),solution:example,answer:offset?changed:result};
}
function cleanClaims(input){return Array.isArray(input)?[...new Set(input.filter(id=>typeof id==='string'&&ids.test(id)))]:[];}
function next(s,stage){
 if(!unlocked(s,stage))return null;
 const completed=new Set(s.advancedClaims||[]);
 for(let r=0;r<maxRounds;r++)for(let n=0;n<perRound;n++){const id='a'+stage+'-'+r+'-'+n;if(!completed.has(id))return quest(id);}
 return null;
}
function validAnswer(value,expected){
 const v=String(value??'').trim().split(/\r?\n/).at(-1)?.trim();
 return Boolean(v&&/^-?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(v)&&Number.isFinite(Number(v))&&Math.abs(Number(v)-expected)<1e-8);
}
const bonusCoin=(zone,n)=>isDungeon(zone)?1+(n%2):0;
return {migrate,names,baseCount,maxRounds,perRound,stageCount,bossFor,isDungeon,unlocked,stageOf,quest,cleanClaims,next,validAnswer,bonusCoin};
})();
if(typeof module!=='undefined')module.exports=advanced;
