'use strict';
// Each template exercises a different skill. Batches substitute purpose-built data,
// keep the target concept, and never recycle the same displayed problem.
const advanced=(()=>{
const names=['기초 문법','자료구조','제어문','함수','모듈','파일·예외','객체지향','EDA','데이터 준비','KNN',"선형·다중회귀","로지스틱 회귀","의사결정나무","앙상블·랜덤포레스트","K-Means·엘보우","모델 평가","교차검증·GridSearchCV"];
const themes=['별사탕 창고','바람개울 선착장','솔잎 우체국','구름 공방','달빛 도서관','노을 장터','수정 온실','새벽 찻집','민들레 광장','비밀 정원','호두 역','달콩 농장','은방울 숲','온기 부엌','바다 전망대','별무리 식당'];
// [title, setup, mission, method hint, example, expected numeric answer]
const levels=[
 [
 ['동전 봉투 정리','coins = @a',"다람쥐가 동전 네 개씩 봉투에 담아요. 마지막 봉투를 채울 수 있을까요?\ncoins를 4로 나눈 나머지를 구해요.",'나머지는 %로 구해.','print(coins % 4)',(a)=>a%4],
 ['위치 표지 읽기','sign = "AB@a"',"팻말의 앞 두 글자는 마을 이름이에요. 배달할 집은 그 뒤에 적힌 번호의 바로 다음 집이래요.\nsign의 앞 두 글자를 빼고 남은 숫자에 1을 더해요.",'sign[2:]로 처음 두 글자를 제외하고 int()로 바꿔.','print(int(sign[2:]) + 1)',a=>a+1],
 ['할인 받은 값','price = @a * 100\ndiscount = @b * 10',"토끼가 할인권을 내밀었어요. 집까지 배달하려면 동전 50개가 더 필요해요.\nprice에서 discount를 빼고 50을 더해요.",'가격에서 할인액을 빼고 50을 더해.','print(price - discount + 50)',(a,b)=>a*100-b*10+50],
 ['짝수 손님','guests = @a',"꼬마들이 둘씩 손을 잡고 떠나요. 혼자 남는 친구가 있을까요?\nguests가 짝수면 1, 홀수면 0을 구해요.",'2로 나눈 나머지가 0인지 비교하고 int()를 써 봐.','print(int(guests % 2 == 0))',a=>1-a%2],
 ['미터로 바꾸기','km = @a\nmeters = @b * 10',"모모가 걸어온 길이 두 팻말에 나뉘어 적혀 있어요.\nkm를 미터로 바꾸고 meters를 더해요.",'킬로미터를 먼저 미터로 바꾸고 더해.','print(km * 1000 + meters)',(a,b)=>a*1000+b*10],
 ['묶음당 평균','total = @a + @b',"다람쥐 형제가 도토리를 똑같이 나누려고 해요.\ntotal을 2로 나눠 한 명의 몫을 구해요.",'나눗셈에는 /를 써.','print(total / 2)',(a,b)=>(a+b)/2],
 ['공백 뺀 이름','marker = "  모모@a  "',"이름표 양쪽에 하얀 눈이 붙었어요. 눈을 털면 몇 글자가 남을까요?\nmarker 양끝의 공백을 없애고 글자 수를 세요.",'strip()으로 공백을 제거하고 len()으로 글자 수를 세어 봐.','print(len(marker.strip()))',a=>2+String(a).length],
 ['작은 방 안전 검사','space = @a\nparty = @b',"작은 방에 친구들이 다 들어갈 수 있을까요? 방은 스무 자리 이하여야 해요.\nspace가 20 이하이고 party가 space 이하면 1, 아니면 0이에요.",'두 조건을 and로 연결하고 참이면 int()가 1로 바꿔 줘.','print(int(space <= 20 and party <= space))',(a,b)=>+(a<=20&&b<=a)],
 ['징검다리 사이','first = @a\nsecond = @b',"두 친구가 징검다리에서 마주 봐요. 몇 칸 떨어져 있을까요?\nfirst와 second를 뺀 값의 절댓값을 구해요.",'(앞으로 간 거리 - 뒤로 간 거리)의 절댓값 abs()를 써 봐.','print(abs(first - second))',(a,b)=>Math.abs(a-b)],
 ['뒤집힌 티켓','ticket = "@a"',"바람이 장난을 쳐서 표 번호가 거꾸로 찍혔어요.\nticket을 뒤집어 읽고 정수로 바꿔요.",'[::-1]로 순서를 뒤집고 int()로 바꿔.','print(int(ticket[::-1]))',a=>Number(String(a).split('').reverse().join(''))],
 ],
 [
 ['첫 두 칸의 메모','notes = [@b, @a, 8, 4]',"창고에서 찾은 쪽지의 첫 두 칸에만 보물 수가 적혀 있어요.\nnotes의 앞 두 수를 더해요.",'[:2]로 목록 앞 두 칸만 가져와.','print(sum(notes[:2]))',(a,b)=>a+b],
 ['재고 줄에 추가','stock = [@a, 5]\nnew = @b',"마지막 수레가 도착했어요. 아침과 지금의 짐 수를 비교해 봐요.\nstock 끝에 new를 넣고 첫 수에서 마지막 수를 빼요.",'append() 뒤에 stock[0]과 stock[-1]을 사용해.','stock.append(new)\nprint(stock[0] - stock[-1])',(a,b)=>a-b],
 ['두 번째 작은 값','scores = [@a, @b, 7, 1000]',"두 번째로 낮은 점수를 받은 친구가 열쇠를 가지고 있어요.\nscores를 작은 순서로 정렬하고 두 번째 수를 찾아요.",'sort()로 정렬하고 인덱스 1을 읽어.','scores.sort()\nprint(scores[1])',(a,b)=>[a,b,7,1000].sort((a,b)=>a-b)[1]],
 ['지도 한 쌍','pos = (@a, @b)',"지도에서 가로로 한 칸 가면 동전 두 개, 세로로 한 칸 가면 하나가 필요해요.\npos에서 x와 y를 꺼내 x의 두 배에 y를 더해요.",'x, y = pos로 각각 꺼낼 수 있어.','x, y = pos\nprint(2*x + y)',(a,b)=>2*a+b],
 ['장부 두 칸','book = {"잎": @a, "돌": @b, "씨": 9}',"새싹 요정은 장부에서 잎과 씨만 찾고 있어요.\nbook에서 ‘잎’과 ‘씨’에 적힌 수를 더해요.",'book["잎"]처럼 이름으로 값을 읽어.','print(book["잎"] + book["씨"])',a=>a+9],
 ['이름표 개수','book = {"@a번": 2, "둘째": @b, "셋째": 0}',"포켓이 물건마다 다른 이름표를 하나씩 달고 있어요.\nbook에 있는 이름표인 키가 몇 개인지 세요.",'keys()에 len()을 사용해 봐.','print(len(book.keys()))',()=>3],
 ['판매 기록 합계','orders = {"빵": @a, "차": @b, "잼": 7}',"가게 문을 닫기 전에 오늘 주문을 모두 세기로 했어요.\norders에 적힌 값들을 더해요.",'values()가 수량을 모아 줘.','print(sum(orders.values()))',(a,b)=>a+b+7],
 ['중복 방문 제외','visits = [@a, @b, @a, 8, @b]',"같은 친구가 축제에 여러 번 들렀어요. 기념품은 한 명에 하나씩만 줘요.\nvisits에서 같은 이름을 한 번만 세요.",'set()으로 중복을 없앤 뒤 len()을 써.','print(len(set(visits)))',(a,b)=>new Set([a,b,8]).size],
 ['두 모둠의 공통 번호','first = {@a, 2, 7}\nsecond = {@a, @b, 7}',"두 모둠이 모두 고른 번호에 별을 붙였어요.\nfirst와 second에 모두 들어 있는 번호만 더해요.",'& 연산자는 교집합이야.','print(sum(first & second))',(a,b)=>[...new Set([a,2,7])].filter(v=>[a,b,7].includes(v)).reduce((p,v)=>p+v,0)],
 ['한 모둠만의 표식','first = {@a, @b, 6}\nsecond = {@a, 6}',"첫 모둠만 찾은 보물의 번호가 궁금해요.\nfirst에 있지만 second에는 없는 번호만 더해요.",'집합에서 -를 쓰면 차집합이 나와.','print(sum(first - second))',(a,b)=>[a,6].includes(b)?0:b],
 ],
 [
 ['가방 안내판','weight = @a',"기차에 짐을 실으려면 무게에 맞는 칸을 골라야 해요.\nweight가 15 이하면 1, 15보다 크고 25 이하면 2, 나머지는 3이에요.",'if 다음 elif, 그리고 else로 세 구간을 나눠.','if weight <= 15:\n    print(1)\nelif weight <= 25:\n    print(2)\nelse:\n    print(3)',a=>a<=15?1:a<=25?2:3],
 ['아래쪽 바구니','counts = [@a, @b, 8, 19]',"바구니에 사과가 열 개 이상이면 큰 수레로 옮겨요.\ncounts에서 10 이상인 수가 몇 개인지 세요.",'for로 각 값을 확인하고 조건을 만족할 때만 1을 더해.','n = 0\nfor x in counts:\n    if x >= 10:\n        n += 1\nprint(n)',(a,b)=>[a,b,8,19].filter(x=>x>=10).length],
 ['건너뛸 동전','coins = [@a, 0, @b, 0, 3]',"길에 동전과 납작한 돌이 섞여 있어요. 돌에는 0이 적혀 있어요.\ncoins에서 0은 건너뛰고 나머지 수를 더해요.",'if에 continue를 넣어 0이면 이번 반복만 넘겨.','total = 0\nfor x in coins:\n    if x == 0:\n        continue\n    total += x\nprint(total)',(a,b)=>a+b+3],
 ['닫힌 문 전까지만','boxes = [@a, @b, -1, 100]',"상자를 열다가 문에 자물쇠가 보이면 멈춰야 해요.\nboxes에서 처음으로 -1이 나오기 전까지의 수만 더해요.",'-1을 만나면 더하기 전에 break해.','total = 0\nfor x in boxes:\n    if x == -1:\n        break\n    total += x\nprint(total)',(a,b)=>a+b],
 ['세 칸마다 세기','goal = @a',"개구리가 한 번에 세 칸씩 뛰어요. 깃발을 지나쳐도 괜찮대요.\n0에서 시작해 goal에 닿거나 넘어설 때까지 몇 번 뛰는지 세요.",'while 위치 < 목표인 동안 위치와 횟수를 갱신해.','place = count = 0\nwhile place < goal:\n    place += 3\n    count += 1\nprint(count)',a=>Math.ceil(a/3)],
 ['짝수 칸의 합','end = @a',"짝수 칸에만 달빛이 내려앉았어요.\n2부터 end까지 짝수만 더해요. end가 짝수라면 함께 넣어요.",'range(2, end+1, 2)에서 +1은 끝 숫자를 포함하기 위해 필요해.','print(sum(range(2, end+1, 2)))',a=>Math.floor(a/2)*(Math.floor(a/2)+1)],
 ['두 배 목록','weights = [@a, @b, 4]',"마법 저울에 짐을 올리면 무게가 두 배로 보여요.\nweights의 값을 모두 두 배로 만들고 두 번째 값을 찾아요.",'[x * 2 for x in weights]를 만들어 봐.','doubled = [x * 2 for x in weights]\nprint(doubled[1])',(a,b)=>2*b],
 ['규칙에 맞춘 표지','ids = [@a, @b, 9, 12]',"세 번째마다 새긴 표지가 반짝여요.\nids에서 3의 배수만 골라 더해요.",'목록 표현식 끝에 if x % 3 == 0을 붙여 봐.','print(sum([x for x in ids if x % 3 == 0]))',(a,b)=>[a,b,9,12].filter(x=>x%3===0).reduce((p,x)=>p+x,0)],
 ['첫 당첨 위치','boxes = [3, @a, @b, 1000]',"구슬이 열 개 이상 든 첫 상자에 당첨 쪽지가 있어요.\nboxes에서 처음으로 10 이상인 수가 나온 위치를 찾아요. 맨 앞은 0번이에요.",'range와 인덱스로 찾고, 발견하자마자 break해.','for i in range(len(boxes)):\n    if boxes[i] >= 10:\n        print(i)\n        break',(a,b)=>[3,a,b,1000].findIndex(x=>x>=10)],
 ['곱셈 울타리','length = @a',"울타리 다섯 칸마다 꽃을 한 송이씩 심었어요.\n1부터 length까지 5의 배수가 몇 개인지 세요.",'i % 5 == 0 조건을 만족할 때만 횟수를 올려.','marked = 0\nfor i in range(1, length+1):\n    if i % 5 == 0:\n        marked += 1\nprint(marked)',a=>Math.floor(a/5)],
 ],
 [
 ['두 배 수선비','n=@a',"신발 한 켤레를 고칠 때마다 동전 두 개가 들어요. 기본값은 다섯 개예요.\nrepair 함수가 n의 두 배에 5를 더해 돌려주도록 만들어요. n을 넣어 봐요.",'def로 선언하고 return에 식을 써.','def repair(n):\n    return 2*n+5\nprint(repair(n))',a=>2*a+5],
 ['기본 차값','n=@a',"찻집에서 찻값에 꿀값 세 닢을 더해 받아요.\ndrink 함수의 extra 기본값을 3으로 정해요. 가격 n만 넣어 꿀을 더한 값을 구해요.",'extra=3을 선언에 적고 호출할 땐 price만 넣어.','def drink(price, extra=3):\n    return price+extra\nprint(drink(n))',a=>a+3],
 ['이름 붙인 할인','n=@a\nd=@b',"빵집에 할인권이 도착했어요. 얼마만 내면 될까요?\nnet 함수가 가격에서 할인액을 빼도록 만들어요. price=n, discount=d로 불러요.",'net(price=n, discount=d)처럼 호출해.','def net(price, discount):\n    return price-discount\nprint(net(price=n, discount=d))',(a,b)=>a-b],
 ['헌책 가격 차이','stock=[@a,@b,9]',"헌책방에서 가장 비싼 책과 가장 싼 책을 찾아요.\nspread 함수로 stock의 가장 큰 수와 가장 작은 수의 차이를 구해요.",'max()와 min()을 빼서 return해.','def spread(xs):\n    return max(xs)-min(xs)\nprint(spread(stock))',(a,b)=>Math.max(a,b,9)-Math.min(a,b,9)],
 ['묶음별 합','left=[@a,4]\nright=[@b,8]',"주문 수와 가격이 서로 다른 종이에 적혀 있어요.\nleft와 right를 같은 자리끼리 곱하고 결과를 모두 더해요.",'zip(left, right)에서 x와 y를 한 쌍씩 꺼내.','print(sum(x*y for x,y in zip(left,right)))',(a,b)=>a*b+32],
 ['마지막 좌표 기록','xs=[@a,@b,7]',"보물섬의 마지막 팻말에는 번호와 숫자를 곱하라고 적혀 있어요.\nenumerate로 xs에 1부터 번호를 붙여요. 마지막 번호와 마지막 값을 곱해요.",'반복문이 끝나면 순번과 값이 마지막 칸을 가리켜.','for i,x in enumerate(xs,start=1):\n    pass\nprint(i*x)',()=>21],
 ['되돌려 받은 순서','xs=[@a,@b,12]',"친구들이 큰 것부터 줄을 섰어요. 맨 앞의 숫자가 궁금해요.\nxs를 큰 순서로 정렬해 첫 수를 골라요.",'sorted에 reverse=True를 줄 수 있어.','print(sorted(xs,reverse=True)[0])',(a,b)=>Math.max(a,b,12)],
 ['선물값 보정','xs=[@a,@b,6]',"모든 선물 상자에 사탕 네 개씩 더 넣었어요.\nmap으로 xs의 각 수에 4를 더한 뒤 모두 합쳐요.",'lambda x: x+4를 map에 넣어.','print(sum(map(lambda x:x+4,xs)))',(a,b)=>a+b+18],
 ['기준 넘긴 기록','xs=[@a,@b,10,12]',"꼬마 요리사가 열 개 넘게 팔린 빵만 모아 봐요.\nfilter로 xs에서 10보다 큰 값만 골라 더해요.",'lambda 함수가 참인 항목만 filter가 통과시켜.','print(sum(filter(lambda x:x>10,xs)))',(a,b)=>[a,b,10,12].filter(x=>x>10).reduce((p,v)=>p+v,0)],
 ['물통 한 개당','xs=[@a,@b,7]',"물통마다 든 물의 양을 고르게 맞추려고 해요.\navg 함수로 xs의 평균을 구해요. 목록이 비어 있으면 0을 돌려줘요.",'빈 목록을 확인한 뒤 sum(xs)/len(xs)를 return해.','def avg(xs):\n    return sum(xs)/len(xs) if xs else 0\nprint(avg(xs))',(a,b)=>(a+b+7)/3]
 ],
 [
 ['상자 올림','n=@a',"한 상자에는 책이 여섯 권 들어가요. 한 권도 두고 갈 수 없어요.\nmath.ceil로 n권을 담을 상자 수를 구해요.",'n/6을 올림하면 남는 물건도 담을 수 있어.','import math\nprint(math.ceil(n/6))',a=>Math.ceil(a/6)],
 ['가득 찬 자루','n=@a',"한 자루에 도토리를 네 개씩 넣어요. 꽉 찬 자루만 수레에 실어요.\nmath를 m으로 불러와 n을 4로 나누고 소수점 아래를 버려요.",'m.floor(n/4)는 소수점 아래를 내려.','import math as m\nprint(m.floor(n/4))',a=>Math.floor(a/4)],
 ['정사각형 화단','side=@a',"정사각형 화단 옆에 길을 두 칸 더 내려고 해요.\nisqrt로 넓이 side * side에서 한 변을 구한 뒤 2를 더해요.",'from math import isqrt로 필요한 함수만 가져와.','from math import isqrt\nprint(isqrt(side*side)+2)',a=>a+2],
 ['계단과 복도','x=@a\ny=@b',"계단과 복도 사이로 지름길을 만들어요.\nmath.hypot에 x와 y를 넣어 길이를 구해요. 소수 둘째 자리까지 반올림해요.",'round(math.hypot(x,y), 2)로 반올림해.','import math\nprint(round(math.hypot(x,y),2))',(a,b)=>Math.round(Math.hypot(a,b)*100)/100],
 ['똑같은 나눔','x=@a\ny=@b',"두 종류의 과자를 남김없이 똑같이 나눠 담고 싶어요.\nx와 y를 둘 다 나누어떨어지게 하는 가장 큰 수를 구해요.",'math.gcd는 최대공약수를 알려 줘.','import math\nprint(math.gcd(x,y))',(a,b)=>{while(b)[a,b]=[b,a%b];return a}],
 ['동시에 울리는 종','x=@a\ny=@b',"두 종이 서로 다른 간격으로 울려요. 언제 다시 함께 울릴까요?\nx의 배수이면서 y의 배수인 가장 작은 양의 수를 구해요.",'math.lcm은 최소공배수야.','import math\nprint(math.lcm(x,y))',(a,b)=>{let n=a;while(n%b)n+=a;return n}],
 ['모임 날짜 넘기기','extra=@b\nstart_day=@a % 8 + 1',"소풍날이 며칠 뒤로 밀렸어요. 새 달력에 동그라미를 쳐 주세요.\n2026년 5월 start_day일에서 extra일 뒤가 며칠인지 날짜의 일만 구해요.",'date로 만들고 timedelta(days=extra)를 더한 뒤 .day를 읽어.','from datetime import date,timedelta\nprint((date(2026,5,start_day)+timedelta(days=extra)).day)',(a,b)=>(a%8+b)%31+1],
 ['두 날짜 사이','x=@a\ny=@b',"두 친구가 새해 첫날부터 각자 여행을 떠났어요.\n1월 1일에서 x일 뒤와 y일 뒤가 며칠 차이인지 양수나 0으로 구해요.",'두 date 사이 차이에서 .days를 읽고 abs()를 써.','from datetime import date,timedelta\ns=date(2026,1,1)\nprint(abs(((s+timedelta(days=x))-(s+timedelta(days=y))).days))',(a,b)=>Math.abs(a-b)],
 ['추첨 주머니','point=@a',"주머니에 똑같은 점수표가 세 장 있어요. 두 번 뽑아서 합쳐요.\n[point, point, point]에서 random.choice로 두 번 골라 더해요.",'[point, point, point]에서 어떤 것을 골라도 값은 같아.','import random\nprint(random.choice([point]*3)+random.choice([point]*3))',a=>2*a],
 ['중앙값 확인','xs=[@a,@b,12]',"책을 읽은 날 수를 작은 순서로 줄 세웠어요.\nstatistics의 median으로 xs의 가운데 값을 구해요.",'평균이 아니라 정렬했을 때 중간 값이야.','from statistics import median\nprint(median(xs))',(a,b)=>[a,b,12].sort((a,b)=>a-b)[1]]
 ],
 [
 ['메모 숫자 읽기','raw="@a\\n"',"수첩에 남은 숫자는 어제의 마지막 번호예요.\nnote.txt에 raw를 쓰고 다시 읽어요. 정수로 바꿔 1을 더해요.",'with open을 쓰기 w, 읽기 r로 각각 사용해.','with open("note.txt","w") as f:\n    f.write(raw)\nwith open("note.txt") as f:\n    print(int(f.read())+1)',a=>a+1],
 ['줄 수 세기','raw="모모@a\\n콩@b\\n루루\\n"',"일기장에 빈 줄이 섞였어요. 글이 있는 줄만 세어 봐요.\nraw를 note.txt에 쓰고 다시 읽어요. 공백만 있는 줄도 빼고 세요.",'파일 내용을 읽고 splitlines()로 나눠.','with open("note.txt","w") as f:\n    f.write(raw)\nwith open("note.txt") as f:\n    print(len([s for s in f.read().splitlines() if s.strip()]))',()=>3],
 ['장부에 한 줄 더','first="@a\\n"\nsecond="@b\\n"',"장부에 두 번째 손님의 기록을 덧붙여요.\nnote.txt에 first를 쓴 뒤 second를 이어 써요. 다시 읽고 각 줄의 숫자를 더해요.",'open의 두 번째 인자 a가 덧붙이기 모드야.','with open("note.txt","w") as f:\n    f.write(first)\nwith open("note.txt","a") as f:\n    f.write(second)\nwith open("note.txt") as f:\n    print(sum(int(s) for s in f))',(a,b)=>a+b],
 ['CSV 첫 기록','raw="name,value\\nseed,@a\\nstar,@b\\n"',"주문표 맨 위에 첫 손님이 고른 개수가 있어요.\nraw를 CSV로 읽고 첫 기록의 value를 정수로 바꿔요.",'csv.DictReader는 첫 줄을 열 이름으로 써.','import csv,io\nprint(int(next(csv.DictReader(io.StringIO(raw)))["value"]))',a=>a],
 ['CSV 장부의 합계','raw="name,value\\nseed,@a\\nstar,@b\\n"',"오늘 팔린 빵 수를 모두 모아 봐요.\nraw를 CSV로 읽어요. 각 줄의 value를 정수로 바꿔 더해요.",'DictReader가 만드는 각 행에서 value를 int로 바꿔.','import csv,io\nprint(sum(int(r["value"]) for r in csv.DictReader(io.StringIO(raw))))',(a,b)=>a+b],
 ['올바른 가격만','raw=["@a","없음","@b"]',"얼룩이 묻어 읽을 수 없는 가격표가 있어요.\nraw에서 정수로 바꿀 수 있는 값만 더해요. 나머지는 건너뛰어요.",'int 변환에서 ValueError를 처리해.','total=0\nfor s in raw:\n    try:\n        total+=int(s)\n    except ValueError:\n        pass\nprint(total)',(a,b)=>a+b],
 ['손님 없는 날','guests=0\ntotal=@a',"손님이 한 명도 없으면 케이크를 자르지 않아요.\ntotal을 guests로 나눠요. 0으로 나눌 수 없을 때는 total을 그대로 써요.",'ZeroDivisionError를 잡아서 total을 출력해.','try:\n    print(total/guests)\nexcept ZeroDivisionError:\n    print(total)',a=>a],
 ['비어 있는 자리','values=[@a,@b]\nindex=8',"원하는 자리가 없으면 맨 뒷자리에 앉기로 했어요.\nvalues에서 index 자리를 찾아요. 범위를 벗어나면 마지막 값을 골라요.",'IndexError를 처리할 때 values[-1]을 써.','try:\n    print(values[index])\nexcept IndexError:\n    print(values[-1])',(a,b)=>b],
 ['없는 파일의 예비값','fallback=@a\npath="no_note_@b_file.txt"',"지도 파일이 없을 때를 위해 예비 번호를 적어 뒀어요.\npath 파일의 숫자를 정수로 읽어요. 파일이 없으면 fallback을 써요.",'FileNotFoundError는 파일이 없을 때 발생해.','try:\n    with open(path) as f:\n        print(int(f.read()))\nexcept FileNotFoundError:\n    print(fallback)',a=>a],
 ['두 종류의 오류','raw=["@a","손상","@b","0"]',"나눔 상자에 숫자도 아닌 쪽지와 0이 섞여 있어요.\nraw의 각 수로 100을 나눈 몫을 더해요. 정수가 안 되거나 0이면 건너뛰어요.",'except (ValueError, ZeroDivisionError)로 둘 다 잡아.','total=0\nfor s in raw:\n    try:\n        total+=100//int(s)\n    except (ValueError,ZeroDivisionError):\n        pass\nprint(total)',(a,b)=>Math.floor(100/a)+Math.floor(100/b)]
 ],
 [
 ['첫 텃밭 만들기','n=@a',"꼬마 로봇이 첫 텃밭에 씨앗을 심어요.\nGarden을 만들고 씨앗 수 n을 seeds에 저장한 뒤 그 값을 읽어요.",'__init__에서 self.seeds에 n을 보관해.','class Garden:\n    def __init__(self,n):\n        self.seeds=n\nprint(Garden(n).seeds)',a=>a],
 ['꽃씨를 더 심기','n=@a\nextra=@b',"나비가 꽃씨를 더 가져왔어요.\nPlant에 처음 개수 n을 담아요. add로 extra를 더하고 count를 확인해요.",'add 메서드에서 self.count에 extra를 더해.','class Plant:\n    def __init__(self,n):\n        self.count=n\n    def add(self,amount):\n        self.count+=amount\np=Plant(n)\np.add(extra)\nprint(p.count)',(a,b)=>a+b],
 ['정원 둘 비교','x=@a\ny=@b',"두 정원의 꽃 수가 얼마나 다른지 살펴봐요.\nGarden 두 개에 x와 y를 넣어요. 첫 정원의 count에서 둘째 정원의 count를 빼요.",'객체를 두 번 만들고 각 .count를 읽어.','class Garden:\n    def __init__(self,n):\n        self.count=n\na,b=Garden(x),Garden(y)\nprint(a.count-b.count)',(a,b)=>a-b],
 ['물조리개 사용','start=@a\nused=@b',"물뿌리개에 물이 모자라면 남은 물만 써요.\nCan에 start만큼 채워요. use로 used만큼 쓰고 남은 양을 구해요. 0보다 작아질 수 없어요.",'max(0, 남을 물)을 새 속성값으로 저장해.','class Can:\n    def __init__(self,n):\n        self.amount=n\n    def use(self,n):\n        self.amount=max(0,self.amount-n)\nc=Can(start)\nc.use(used)\nprint(c.amount)',(a,b)=>Math.max(0,a-b)],
 ['물품 계산서','unit=@a\ncount=@b',"화분 가게에서 같은 값의 화분을 여러 개 사요.\nOrder의 total에서 화분 하나의 값 unit과 개수 count를 곱해요.",'return self.unit * count에서 속성과 매개변수를 함께 써.','class Order:\n    def __init__(self,unit):\n        self.unit=unit\n    def total(self,count):\n        return self.unit*count\nprint(Order(unit).total(count))',(a,b)=>a*b],
 ['자라난 키의 합','x=@a\ny=@b',"두 줄기 중 두 번째 줄기가 밤새 3만큼 자랐어요.\nPlant 두 개를 x와 y 크기로 만들어요. 둘째만 grow로 3만큼 키우고 두 키를 더해요.",'둘째 객체에만 grow(3)을 호출해.','class Plant:\n    def __init__(self,h):\n        self.h=h\n    def grow(self,n):\n        self.h+=n\na,b=Plant(x),Plant(y)\nb.grow(3)\nprint(a.h+b.h)',(a,b)=>a+b+3],
 ['화단의 빈자리','cap=@a\nused=@b%5',"빈자리에 모종을 더 심고 싶어요.\nBed의 free가 전체 자리 cap에서 쓴 자리 used를 뺀 값을 돌려주게 해요.",'생성자에서 속성 두 개를 저장하고 메서드에서 그 차를 돌려줘.','class Bed:\n    def __init__(self,cap,used):\n        self.cap=cap\n        self.used=used\n    def free(self):\n        return self.cap-self.used\nprint(Bed(cap,used).free())',(a,b)=>a-b%5],
 ['이름표 길이','label="모모@a"',"이름표에 글자 하나마다 구슬 하나를 달아요.\nTag의 length로 label의 글자 수를 구해요.",'len(self.label)을 메서드에서 반환해.','class Tag:\n    def __init__(self,label):\n        self.label=label\n    def length(self):\n        return len(self.label)\nprint(Tag(label).length())',a=>2+String(a).length],
 ['도장 찍고 세기','start=@a\ncount=@b%5',"도장 기계가 누를 때마다 하나씩 세어요.\nStamp를 start에서 시작해요. hit을 count번 부르고 total을 읽어요.",'for와 range 안에서 같은 객체의 hit()를 호출해.','class Stamp:\n    def __init__(self,n):\n        self.total=n\n    def hit(self):\n        self.total+=1\ns=Stamp(start)\nfor _ in range(count):\n    s.hit()\nprint(s.total)',(a,b)=>a+b%5],
 ['화분 목록의 가장 큰 값','xs=[@a,@b,16]',"키가 가장 큰 꽃에 왕관을 씌우고 싶어요.\nxs의 수마다 Plant를 만들고 height 중 가장 큰 값을 찾아요.",'[Plant(x) for x in xs]를 만든 뒤 max에 각 객체 높이를 넘겨.','class Plant:\n    def __init__(self,h):\n        self.height=h\nplants=[Plant(x) for x in xs]\nprint(max(p.height for p in plants))',(a,b)=>Math.max(a,b,16)],
 ],
 [
 ['가격표 두 칸씩','xs=np.array([@a,3,@b,4])',"상인이 가격표를 하나 걸러 하나씩 표시했어요.\nxs의 첫 칸부터 한 칸씩 건너뛰며 고른 수를 더해요.",'[::2]는 0번에서 두 칸씩 건너뛰어.','print(xs[::2].sum())',(a,b)=>a+b],
 ['배달비 더하기','xs=np.array([@a,@b,4])',"상품마다 배달비가 두 닢씩 붙어요.\nxs의 수마다 2를 더하고 모두 합쳐요.",'배열에 숫자 하나를 더하면 항목마다 더해져.','print((xs + 2).sum())',(a,b)=>a+b+10],
 ['장터 중간값','xs=np.array([@a,@b,13])',"시장 한가운데 걸어 둘 대표 가격을 정해요.\nnp.median으로 xs의 중앙값을 찾아요.",'np.median xs를 함수 괄호에 넣어 봐.','print(np.median(xs))',(a,b)=>[a,b,13].sort((a,b)=>a-b)[1]],
 ['결측값 빼고 평균','df=pd.DataFrame({"값":[@a,None,@b]})',"비에 젖어 비어 버린 칸은 빼고 계산해요.\ndf의 ‘값’ 열에서 빈칸을 빼고 평균을 구해요.",'dropna()로 결측값을 제거한 뒤 mean()을 써.','print(df["값"].dropna().mean())',(a,b)=>(a+b)/2],
 ['특정 물건만 판매 합','df=pd.DataFrame({"물건":["차","잼","차"],"개수":[@a,99,@b]})',"차를 몇 잔 팔았는지 찻집 주인이 궁금해해요.\ndf에서 물건이 ‘차’인 줄만 골라 ‘개수’를 더해요.",'df.loc[조건, "개수"]로 고를 수 있어.','print(df.loc[df["물건"]=="차","개수"].sum())',(a,b)=>a+b],
 ['모둠별 장부','df=pd.DataFrame({"모둠":["나무","바다","나무"],"점수":[@a,9,@b]})',"나무 모둠이 축제에서 받은 점수를 모아요.\ndf를 모둠별로 나눠 점수를 더하고 ‘나무’ 모둠의 값을 찾아요.",'groupby("모둠") 뒤 점수 열에 sum()을 사용해.','print(df.groupby("모둠")["점수"].sum()["나무"])',(a,b)=>a+b],
 ['높은 가격 먼저','df=pd.DataFrame({"가격":[@a,@b,14]})',"두 번째로 비싼 물건에 별을 붙이려고 해요.\ndf를 가격이 높은 순서로 정리하고 두 번째 가격을 찾아요.",'sort_values에서 ascending=False, 두 번째 행은 iloc[1]이야.','print(df.sort_values("가격",ascending=False)["가격"].iloc[1])',(a,b)=>[a,b,14].sort((a,b)=>b-a)[1]],
 ['없는 수량 기본값','df=pd.DataFrame({"수량":[@a,None,@b,None]})',"주인이 개수를 안 적은 꾸러미에는 두 개씩 들어 있어요.\ndf의 ‘수량’에서 빈칸을 2로 채운 뒤 합을 구해요.",'fillna(2)로 대체하고 sum()해.','print(df["수량"].fillna(2).sum())',(a,b)=>a+b+4],
 ['두 장부 이어 붙이기','price=pd.DataFrame({"코드":[1,2],"단가":[@a,@b]})\nstock=pd.DataFrame({"코드":[2,1],"수량":[3,2]})',"가격표와 재고표의 같은 번호끼리 짝을 지어요.\nprice와 stock을 ‘코드’로 합쳐요. 코드 2의 단가와 수량을 곱해요.",'merge(stock,on="코드") 뒤 코드 2의 행을 선택해.','df=price.merge(stock,on="코드")\nr=df.loc[df["코드"]==2].iloc[0]\nprint(r["단가"]*r["수량"])',(a,b)=>3*b],
 ['막대그래프에서 체크','df=pd.DataFrame({"구역":["동","서","남"],"방문":[@a,@b,17]})',"어느 골목에 손님이 가장 많이 왔을까요?\n구역별 방문 수를 막대그래프로 그려요. 방문 수 중 가장 큰 값을 구해요.",'plt.bar에 가로축과 세로축 데이터를 넣고, 가장 큰 값은 max()로 구해.','plt.bar(df["구역"], df["방문"])\nplt.show()\nprint(df["방문"].max())',(a,b)=>Math.max(a,b,17)],
 ]
];
const prep='from sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler, MinMaxScaler\nX = np.arange(@a * 4).reshape(-1,1)\nv = [[0],[@b * 2]]';
const {weldSource,weldSplit}=typeof module!=='undefined'?require('./weld.js'):weldLab;
function batch(source,rows){return rows.map(([title,story,hint,expr,answer])=>[title,source,story,hint,'print('+expr+')',answer]);}
levels.push(batch(prep,[
 ['훈련 창고',"온실에서 네 장에 한 장씩 시험 카드를 빼 둬요.\nX의 25%를 시험용으로 나누고 훈련용으로 남은 줄 수를 세요.",'분할 결과의 첫 배열을 사용해.','len(train_test_split(X,test_size=.25)[0])',a=>3*a],
 ['절반 검증',"두 친구가 꽃 카드를 반씩 나눠 가져요.\nX를 반으로 나눠 시험용 묶음의 줄 수를 세요.",'test_size=.5를 사용해.','len(train_test_split(X,test_size=.5)[1])',a=>2*a],
 ['마지막 표본',"카드를 섞지 않고 뒤쪽 묶음부터 시험을 봐요.\nshuffle=False로 X의 뒤 25%를 떼어요. 시험용 첫 줄의 첫 값을 찾아요.",'shuffle=False를 써.','train_test_split(X,test_size=.25,shuffle=False)[1][0,0]',a=>3*a],
 ['학습 중심',"칩이가 꽃들의 평균 키에 표시를 해요.\nStandardScaler에 v를 학습시켜 첫 열의 평균을 구해요.",'mean_을 확인해.','StandardScaler().fit(v).mean_[0]',(a,b)=>b],
 ['퍼진 정도',"꽃들의 키가 평균에서 얼마나 떨어져 있는지 살펴봐요.\nStandardScaler에 v를 학습시켜 첫 열의 분산 var_를 읽어요.",'var_에 저장돼.','StandardScaler().fit(v).var_[0]',(a,b)=>b*b],
 ['표준편차',"꽃의 키를 같은 자로 재려면 기준이 필요해요.\nStandardScaler에 v를 학습시켜 첫 열의 크기 기준 scale_을 찾아요.",'scale_을 봐.','StandardScaler().fit(v).scale_[0]',(a,b)=>b],
 ['최대 높이',"온실에서 가장 큰 꽃을 찾고 있어요.\nMinMaxScaler에 X를 학습시켜 첫 열의 최댓값을 찾아요.",'data_max_에 있어.','MinMaxScaler().fit(X).data_max_[0]',a=>4*a-1],
 ['폭 재기',"가장 큰 꽃과 가장 작은 꽃의 키 차이가 궁금해요.\nMinMaxScaler에 v를 학습시켜 첫 열의 범위 data_range_를 찾아요.",'data_range_를 봐.','MinMaxScaler().fit(v).data_range_[0]',(a,b)=>2*b],
 ['원래 크기',"키를 0과 1 사이로 바꿔 썼더니 원래 키를 잊었어요.\nMinMaxScaler에 v를 학습시킨 뒤 0.5를 원래 값으로 되돌려요.",'inverse_transform을 써.','MinMaxScaler().fit(v).inverse_transform([[.5]])[0,0]',(a,b)=>b],
 ['표본 확인',"칩이가 오늘 연습에 쓴 꽃 카드를 세고 있어요.\nStandardScaler에 X를 학습시켜 본 카드 수 n_samples_seen_을 확인해요.",'n_samples_seen_을 봐.','StandardScaler().fit(X).n_samples_seen_',a=>4*a]
]),[
 ['공장 파일 복구',weldSource+'\nweld.to_csv("weld_raw.csv", index=False)',"니어가 사라졌던 파이프 검사 파일을 찾았어요.\nweld_raw.csv를 pd.read_csv로 읽어요. info와 describe로 살펴본 뒤 열 수를 구해요.",'파이프 번호와 판정도 열에 포함해.','df = pd.read_csv("weld_raw.csv")\ndf.info()\nprint(df.describe())\nprint(df.shape[1])',()=>7],
 ['비어 있는 기록',weldSource,"정전이 된 사이에 기계가 적지 못한 값이 있을까요?\nweld 전체에서 비어 있는 칸 수를 구해요.",'isna() 다음에 열별 합, 전체 합을 차례로 구해.','missing = weld.isna().sum()\nprint(missing.sum())',()=>0],
 ['불량률 보고서',weldSource,"공장장이 고쳐야 할 파이프 기록이 얼마나 되는지 물어봤어요.\nFIN_JGMT 값별로 개수와 비율을 구해요. 불량인 0의 비율에 100을 곱해 반올림해요.",'value_counts(normalize=True)에서 원래 판정 0을 찾아.','counts = weld["FIN_JGMT"].value_counts()\nratio = weld["FIN_JGMT"].value_counts(normalize=True)\nprint(counts, ratio)\nprint(round(ratio.loc[0] * 100))',()=>20],
 ['비밀 번호 제거',weldSource,"니어는 번호나 정답을 엿보지 않고 센서만 보려고 해요.\nweld에서 PIPE_NO와 FIN_JGMT를 빼고 X에 남은 열 수를 세요.",'drop에 columns를 지정하거나 sensors로 골라.','X = weld.drop(columns=["PIPE_NO", "FIN_JGMT"])\nprint(X.shape[1])',()=>5],
 ['검증함 봉인',weldSplit,"검사팀이 세 상자에 빨간 표가 몇 장씩 있는지 물어요.\n훈련, 검증, 테스트의 y에서 0과 1의 수를 세요. 마지막 답은 검증 묶음의 불량 수예요.",'불량은 1이므로 합계를 내면 돼.','for labels in [y_train, y_val, y_test]:\n    print(labels.value_counts())\nprint(y_val.sum())',()=>5],
 ['다섯 명의 판정',weldSplit,"가장 닮은 다섯 이웃이 빨간 표를 붙였어요.\nK=5로 훈련하고 X_val을 예측해요. 불량으로 본 수를 구해요.",'훈련 세트로 fit한 뒤 X_val로 predict해.','kn = KNeighborsClassifier(n_neighbors=5)\nkn.fit(X_train, y_train)\nval_pred = kn.predict(X_val)\nprint(val_pred.sum())',()=>3],
 ['빈 검사대',weldSplit,"검사원이 자리를 비워서 모두 양품 도장을 찍었어요.\ny_val에서 양품인 0의 비율에 100을 곱하고 반올림해요.",'실제 검증 자료에서 양품이 차지하는 비율을 구해.','baseline = (y_val == 0).mean()\nprint(round(baseline * 100))',()=>75],
 ['검사의 가치',weldSplit,"공장장이 묻네요. “기계가 검사하면 얼마나 더 잘 맞힐까?”\nK=5의 검증 정확도에서 모두 양품으로 찍을 때의 정확도를 빼요. 100을 곱하고 반올림해요.",'두 정확도를 뺀 뒤 100을 곱해 반올림해.','kn = KNeighborsClassifier(n_neighbors=5)\nkn.fit(X_train, y_train)\ngain = kn.score(X_val, y_val) - (y_val == 0).mean()\nprint(round(gain * 100))',()=>5],
 ['검증 대회',weldSplit,"이웃왕이 가장 잘 맞히는 팀을 뽑는대요.\nK를 1, 5, 15, 51로 바꿔요. 검증 정확도가 가장 높은 K를 찾아요.",'K별로 score를 저장하고 가장 큰 점수의 키를 찾아.','scores = {}\nfor k in [1, 5, 15, 51]:\n    kn = KNeighborsClassifier(n_neighbors=k).fit(X_train, y_train)\n    scores[k] = kn.score(X_val, y_val)\nprint(max(scores, key=scores.get))',()=>15],
 ['최종 출고 판정',weldSplit,"마지막 트럭이 떠나기 전이에요. 고칠 곳을 놓치지 않았는지 확인해요.\nK=15로 훈련해 X_test를 예측해요. 실제로는 1인데 0으로 본 수를 세요.",'실제 1과 예측 0을 괄호로 각각 묶고 &로 연결해.','kn = KNeighborsClassifier(n_neighbors=15).fit(X_train, y_train)\npred = kn.predict(X_test)\nmissed = (y_test == 1) & (pred == 0)\nprint(missed.sum())',()=>6]
]);
levels.push([["단골 예약", "빵집에 단골 일곱 명이 찾아온대요.", "X와 y로 m을 학습해요. 7명일 때 팔릴 빵 수를 예상해 반올림해요.", "predict에 새 행을 넘겨.", "print(round(m.fit(X,y).predict([[7]])[0]))", 23.0],
 ["배달 두 곳", "두 곳에서 각각 두 명, 다섯 명이 빵을 기다려요.", "X와 y로 m을 학습해요. 두 곳의 예상 판매량을 더해 반올림해요.", "두 행을 넣고 sum을 써.", "print(round(m.fit(X,y).predict([[2],[5]]).sum()))", 25.0],
 ["최대 판매", "주인이 가장 바쁜 날에 쓸 큰 바구니를 찾고 있어요.", "X와 y로 배운 m이 X에서 예상한 판매량 중 가장 큰 값을 반올림해요.", "max를 써.", "print(round(m.fit(X,y).predict(X).max()))", 14.0],
 ["묶음 주문", "손님 한 명과 예약 한 건이 함께 늘었어요.", "A와 b로 m을 학습해요. 빵 수가 얼마나 늘지 두 계수를 더해 반올림해요.", "두 효과를 더해.", "print(round(m.fit(A,b).coef_.sum()))", 8.0],
 ["예약 전용", "오늘은 가게 문을 닫고 예약 빵만 구워요.", "A와 b로 배운 m에 손님 0명과 예약 4건을 넣어요. 예상 판매량을 반올림해요.", "첫 열을 0으로 둬.", "print(round(m.fit(A,b).predict([[0,4]])[0]))", 22.0],
 ["현장 전용", "손님 세 명이 왔어요. 예약 전화는 없었대요.", "A와 b로 배운 m에 손님 3명과 예약 0건을 넣어요. 예상 판매량을 반올림해요.", "예약을 0으로 둬.", "print(round(m.fit(A,b).predict([[3,0]])[0]))", 11.0],
 ["입력 점검", "기계가 빵 수를 정할 때 몇 가지 단서를 봤는지 궁금해요.", "A와 b로 m을 학습해요. 사용한 열 수 n_features_in_을 읽어요.", "정답 열은 제외해.", "print(m.fit(A,b).n_features_in_)", 2.0],
 ["두 날의 차이", "어제는 세 명, 오늘은 여덟 명이 왔어요.", "X와 y로 배운 m을 써요. 8명일 때 예상값에서 3명일 때 예상값을 빼고 반올림해요.", "두 예측의 차이야.", "m.fit(X,y)\nprint(round(m.predict([[8]])[0]-m.predict([[3]])[0]))", 15.0],
 ["설명력", "빵집 주인이 예전 장부와 예상값을 비교하고 싶대요.", "X와 y로 m을 학습해요. 같은 X와 y에 대한 score에 100을 곱하고 반올림해요.", "회귀의 score는 R²야. 새 데이터 성능과 구분해.", "print(round(m.fit(X,y).score(X,y)*100))", 100.0],
 ["추가 포장", "열 명의 빵 외에 이웃에게 줄 두 개도 포장해요.", "X와 y로 배운 m으로 10명일 때를 예상해요. 반올림한 뒤 2를 더해요.", "예측 후 예비분을 더해.", "print(round(m.fit(X,y).predict([[10]])[0])+2)", 34.0]].map(([title,reason,job,hint,solution,value])=>[title,"from sklearn.linear_model import LinearRegression\nX = [[1],[2],[3],[4]]  # 손님 수\ny = [5,8,11,14]  # 빵 판매량\nm = LinearRegression()\nA = [[0,0],[1,0],[0,1],[1,1]]  # 손님, 예약\nb = [2,5,7,10]",reason+"\n"+job,hint,solution,()=>value]));
levels.push([["첫 열 확인", "로지가 표를 나누다가 맨 앞 번호를 잊었어요.", "m이 기억한 분류 번호 목록 classes_의 첫 값을 찾아요.", "classes_ 순서가 확률 열 순서야.", "print(m.classes_[0])", 0.0],
 ["반대 승강장", "반대편 승강장에서 점수가 -3인 친구가 기다려요.", "m으로 -3인 손님의 탑승 여부를 예상해요.", "입력은 2차원이야.", "print(m.predict([[-3]])[0])", 0.0],
 ["전체 통과자", "역무원이 기차에 실을 간식을 나누고 있어요.", "m으로 X를 예측하고 탈 수 있다는 답인 1을 세요.", "통과가 1이야.", "print(m.predict(X).sum())", 3.0],
 ["확률 합계", "첫 승객의 두 표를 한 장으로 합치고 싶어요.", "test 첫 손님의 두 확률을 더한 뒤 반올림해요.", "두 사건의 합을 봐.", "print(round(m.predict_proba(test)[0].sum()))", 1.0],
 ["확신 점검", "세 사람 중 어느 손님이 탈 가능성이 가장 클까요?", "test에서 탑승 확률이 가장 높은 줄 번호를 찾아요. 첫 줄은 0번이에요.", "argmax로 위치를 찾아.", "print(m.predict_proba(test)[:,1].argmax())", 2.0],
 ["표의 크기", "확률표를 그리려면 네모 칸이 몇 개 필요할까요?", "test의 확률표에 들어 있는 숫자 개수를 모두 세요.", "행과 열 개수를 곱해.", "print(m.predict_proba(test).size)", 6.0],
 ["신호 방향", "신호등 화살표가 위로 향하는지 확인해요.", "m의 첫 계수가 0보다 크면 1, 아니면 0이에요.", "계수의 부호를 봐.", "print(int(m.coef_[0,0]>0))", 1.0],
 ["원점 신호", "점수가 0인 표를 검사기에 넣었어요.", "m의 decision_function에 0을 넣고 나온 첫 값을 반올림해요.", "decision_function은 확률 변환 전 점수야.", "print(round(m.decision_function([[0]])[0]))", 0.0],
 ["놓친 승객", "남은 승객에게 따뜻한 차를 나눠 주려고 해요.", "test에서 m이 탑승으로 고르지 않은 사람 수를 세요.", "실제 값과 다른 예측을 세어.", "print(sum(m.predict(test)!=1))", 1.0],
 ["통과율", "기차에 탈 사람들의 비율을 역장에게 알려 줘요.", "test에서 탑승으로 예상한 비율에 100을 곱하고 반올림해요.", "0과 1의 평균이 비율이야.", "print(round(m.predict(test).mean()*100))", 67.0]].map(([title,reason,job,hint,solution,value])=>[title,"from sklearn.linear_model import LogisticRegression\nX = [[-3],[-2],[-1],[1],[2],[3]]\ny = [0,0,0,1,1,1]\ntest = [[-2],[2],[3]]\n# 1은 통과, 0은 대기\nm = LogisticRegression().fit(X,y)",reason+"\n"+job,hint,solution,()=>value]));
levels.push([["갈림길 안내판", "트리가 숲 지도에 갈림길과 길 끝을 모두 표시하려고 해요.", "m에서 갈림길과 길 끝을 합한 전체 지점 수를 구해요.", "tree_ 안에 있어.", "print(m.tree_.node_count)", 5.0],
 ["꽃길 지도", "꽃길로 가는 친구들에게 꽃 한 송이씩 나눠 줘요.", "m이 X에서 꽃길인 1을 고른 횟수를 세요.", "예측을 비교해.", "print(sum(m.predict(X)==1))", 2.0],
 ["그늘길", "그늘길로 가는 친구들에게 작은 등을 나눠 줘요.", "m이 X에서 그늘길인 0을 고른 횟수를 세요.", "조건의 합을 써.", "print(sum(m.predict(X)==0))", 4.0],
 ["입구 표식", "숲 입구에서 모두 발도장을 찍었어요.", "m의 맨 첫 지점을 지난 학습 자료 수를 구해요.", "첫 노드를 봐.", "print(m.tree_.n_node_samples[0])", 6.0],
 ["나뭇잎 출입증", "3번 길에서 출발한 친구의 오두막을 찾아요.", "m.apply에 3을 넣어 도착한 잎의 번호를 찾아요.", "apply로 도착 노드를 찾아.", "print(m.apply([[3]])[0])", 3.0],
 ["숲의 표정", "길 끝에 서로 다른 색의 깃발을 걸어요.", "m이 고를 수 있는 답의 종류가 몇 개인지 세요.", "n_classes_를 살펴봐.", "print(m.n_classes_)", 2.0],
 ["진짜 질문", "길을 고르는 곳에만 안내원을 세워요.", "m의 전체 지점 수에서 마지막 잎 수를 빼요.", "전체에서 잎을 빼.", "print(m.tree_.node_count-m.get_n_leaves())", 2.0],
 ["첫 질문의 열", "트리가 맨 처음 꺼낸 질문 카드를 찾아요.", "m이 첫 갈림길에서 사용한 열 번호를 읽어요.", "번호는 0부터야.", "print(m.tree_.feature[0])", 0.0],
 ["같은 목적지", "3번과 4번 길에서 출발한 친구들이 만날 수 있을까요?", "두 길이 같은 잎에 닿으면 1, 다르면 0이에요.", "apply로 두 결과를 비교해.", "print(int(m.apply([[3]])[0]==m.apply([[4]])[0]))", 1.0],
 ["짧은 길의 대가", "지름길 표지만 믿었다가 길을 잃은 친구가 있대요.", "깊이 1인 나무를 X와 y로 학습해요. X에 낸 답이 y와 다른 수를 세요.", "예측 배열과 y를 비교해.", "print(sum(DecisionTreeClassifier(max_depth=1).fit(X,y).predict(X)!=y))", 2.0]].map(([title,reason,job,hint,solution,value])=>[title,"from sklearn.tree import DecisionTreeClassifier\nX = [[1],[2],[3],[4],[5],[6]]\ny = [0,0,1,1,0,0]  # 1은 꽃길\nm = DecisionTreeClassifier(random_state=7).fit(X,y)",reason+"\n"+job,hint,solution,()=>value]));
levels.push([["첫 대표", "첫 번째 나무가 손을 번쩍 들었어요.", "m의 첫 나무가 -2를 보고 내린 답을 구해요.", "첫 나무는 0번이야.", "print(m.estimators_[0].predict([[-2]])[0])", 0.0],
 ["잎사귀 예산", "잎마다 작은 등불을 달아 줄 거예요.", "m의 나무마다 잎이 몇 개인지 세고 모두 더해요.", "나무별 잎을 더해.", "print(sum(t.get_n_leaves() for t in m.estimators_))", 10.0],
 ["경계 지점", "위험한 다리 앞에 빨간 깃발을 꽂아요.", "m이 test에서 위험하다는 답인 0을 몇 번 골랐는지 세요.", "예측 0을 세어.", "print(sum(m.predict(test)==0))", 1.0],
 ["탐사 허가", "포레가 안전한 길에만 통행증을 나눠 줘요.", "m이 test에서 안전하다는 답인 1을 몇 번 골랐는지 세요.", "안전은 1이야.", "print(sum(m.predict(test)))", 2.0],
 ["회의록 칸", "모든 나무가 손님마다 한 칸씩 도장을 찍어요.", "m.apply에 test를 넣은 결과의 전체 칸 수를 구해요.", "apply 결과의 행과 열을 곱해.", "print(m.apply(test).size)", 15.0],
 ["가장 큰 나무", "정글에서 가장 깊은 나무를 찾는 대회가 열렸어요.", "m에 있는 나무들의 깊이 중 가장 큰 값을 찾아요.", "반복해서 깊이를 구해.", "print(max(t.get_depth() for t in m.estimators_))", 1.0],
 ["확률 확인", "포레가 -1번 다리를 건너기 전에 잠시 멈췄어요.", "m에서 -1을 위험한 0으로 볼 확률에 100을 곱하고 반올림해요.", "위험은 첫 열이야.", "print(round(m.predict_proba([[-1]])[0,0]*100))", 100.0],
 ["갈림길 총계", "숲 전체에 안내판을 세우려고 해요.", "나무마다 갈림길과 길 끝을 모두 센 뒤 합쳐요.", "tree_의 node_count를 더해.", "print(sum(t.tree_.node_count for t in m.estimators_))", 15.0],
 ["실전 시험", "포레가 다리 세 곳을 직접 돌아보고 왔어요.", "test의 실제 답은 [0, 1, 0]이에요. m의 정확도에 100을 곱하고 반올림해요.", "score에 실제값을 넣어.", "print(round(m.score(test,[0,1,0])*100))", 67.0],
 ["합의 확인", "나무들이 다 같은 대답을 했는지 궁금해요.", "나무마다 3을 넣어 봐요. 서로 다른 답이 몇 종류인지 세요.", "집합으로 중복을 지워.", "print(len(set(t.predict([[3]])[0] for t in m.estimators_)))", 1.0]].map(([title,reason,job,hint,solution,value])=>[title,"from sklearn.ensemble import RandomForestClassifier\nX = [[-3],[-2],[-1],[1],[2],[3]]\ny = [0,0,0,1,1,1]\ntest = [[-2],[2],[3]]\n# 1은 안전, 0은 위험\nm = RandomForestClassifier(n_estimators=5, bootstrap=False, random_state=7).fit(X,y)",reason+"\n"+job,hint,solution,()=>value]));
levels.push([["동쪽 등대", "동쪽 등대를 세울 자리를 찾아요.", "m의 무리 중심 중 가장 큰 위치 값을 반올림해요.", "max를 써.", "print(round(m.cluster_centers_.max()))", 11.0],
 ["등대 간격", "두 등대 사이에 줄을 걸려고 해요.", "m의 두 중심 위치를 뺀 뒤 절댓값을 구하고 반올림해요.", "abs로 방향을 무시해.", "print(round(abs(m.cluster_centers_[0,0]-m.cluster_centers_[1,0])))", 10.0],
 ["첫 배 인원", "첫 슬라임과 같은 배를 탈 친구들을 불러요.", "첫 번째와 같은 무리인 점의 수를 세요. 첫 번째도 포함해요.", "자신도 포함해.", "print(sum(m.labels_==m.labels_[0]))", 3.0],
 ["낯선 방문자", "9번 자리에 새 친구가 도착했어요.", "위치 9에서 가장 가까운 무리의 중심까지 거리를 반올림해요.", "transform은 각 중심까지의 거리야.", "print(round(m.transform([[9]])[0].min()))", 2.0],
 ["한 섬의 중심", "모두 한 섬에 모여 잔치를 열어요.", "cluster(1)로 구한 한 무리의 중심 위치를 반올림해요.", "중심은 평균이야.", "print(round(cluster(1).cluster_centers_[0,0]))", 6.0],
 ["분리 확인", "맨 앞과 맨 뒤 친구가 다른 배에 올랐는지 확인해요.", "첫 점과 마지막 점의 무리가 다르면 1, 같으면 0이에요.", "첫 값과 마지막 값을 비교해.", "print(int(m.labels_[0]!=m.labels_[-1]))", 1.0],
 ["항해표", "선장이 섬까지의 거리를 표에 적고 싶대요.", "m.transform에 X를 넣어서 만든 거리표의 전체 칸 수를 세요.", "한 행에 두 거리야.", "print(m.transform(X).size)", 12.0],
 ["여섯 섬", "슬라임 여섯 마리가 집을 한 채씩 가졌어요.", "cluster(6)으로 집에서 흩어진 정도인 관성을 구하고 반올림해요.", "자기 자신이 중심이 돼.", "print(round(cluster(6).inertia_))", 0.0],
 ["표류자", "위치 3에서 온 친구가 첫 번째 배에 타고 싶대요.", "m이 위치 3에 붙인 번호가 첫 점의 무리 번호와 같으면 1, 아니면 0이에요.", "새 위치에는 predict를 써.", "print(int(m.predict([[3]])[0]==m.labels_[0]))", 1.0],
 ["추가 섬의 효과", "섬을 하나 더 만들면 친구들이 얼마나 가까워질까요?", "두 무리의 관성에서 세 무리의 관성을 빼요. 10을 곱하고 반올림해요.", "첫 감소 폭과 비교해 봐.", "print(round((m.inertia_-cluster(3).inertia_)*10))", 15.0]].map(([title,reason,job,hint,solution,value])=>[title,"from sklearn.cluster import KMeans\nX = [[0.],[1.],[2.],[10.],[11.],[12.]]\ndef cluster(k):\n    return KMeans(n_clusters=k,n_init=3,random_state=7).fit(X)\nm = cluster(2)",reason+"\n"+job,hint,solution,()=>value]));
levels.push([["오경보", "경보가 울려 달려갔더니 빈집이었어요.", "표 cm에서 실제 0인데 경보가 1인 집 수를 찾아요.", "실제 0, 예측 1이야.", "print(cm[0,1])", 1.0],
 ["정상 확인", "조용히 잠든 집에는 경보도 울리지 않았어요.", "cm에서 실제와 경보가 모두 0인 수를 찾아요.", "둘 다 0인 칸이야.", "print(cm[0,0])", 3.0],
 ["성공 구조", "경보기 덕분에 제때 구조한 집에 별을 붙여요.", "cm에서 실제와 경보가 모두 1인 수를 찾아요.", "둘 다 1인 칸이야.", "print(cm[1,1])", 2.0],
 ["대각선의 비밀", "경보기가 맞힌 집을 모두 세고 싶어요.", "cm에서 왼쪽 위와 오른쪽 아래의 값을 더해요.", "trace는 두 대각 원소를 더해.", "print(cm.trace())", 5.0],
 ["오류 총계", "구조대가 경보기가 틀린 곳을 다시 방문해요.", "cm에서 잘못 울린 수와 울려야 했는데 조용했던 수를 더해요.", "대각선 밖을 더해.", "print(cm[1,0]+cm[0,1])", 3.0],
 ["출동 횟수", "경보가 울릴 때마다 구조차가 한 번씩 떠나요.", "cm에서 경보가 1인 열을 모두 더해요.", "두 번째 열을 더해.", "print(cm[:,1].sum())", 3.0],
 ["요청 건수", "도움이 필요했던 집에 편지를 보내려고 해요.", "cm에서 실제가 1인 행의 값을 모두 더해요.", "두 번째 행의 합이야.", "print(cm[1].sum())", 4.0],
 ["안전 판정", "안전한 집은 조용히 쉬게 해 주고 싶어요.", "실제 0인 집 중 경보도 0인 비율에 100을 곱하고 반올림해요.", "0을 관심 대상으로 삼아.", "print(round(recall_score(y,p,pos_label=0)*100))", 75.0],
 ["불시 점검", "모든 집에서 경보가 울리면 얼마나 맞힐까요?", "전부 1로 예상한 답을 y와 비교해요. 정확도에 100을 곱해 반올림해요.", "예측을 모두 1로 바꿔.", "print(round(accuracy_score(y,[1]*len(y))*100))", 50.0],
 ["누락 비용", "놓친 집에는 동전 다섯 개, 헛걸음에는 두 개씩 들어요.", "cm에서 놓친 수에 5를 곱하고 잘못 울린 수에 2를 곱해 더해요.", "각 오류 수에 다른 가중치를 곱해.", "print(5*cm[1,0]+2*cm[0,1])", 12.0]].map(([title,reason,job,hint,solution,value])=>[title,"from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, confusion_matrix\ny = [1,1,1,1,0,0,0,0] # 1은 구조 필요\np = [1,1,0,0,1,0,0,0] # 경보기 예측\ncm = confusion_matrix(y,p)",reason+"\n"+job,hint,solution,()=>value]));
levels.push([["잎 후보", "그리드가 나뭇잎 크기를 정할 쪽지를 준비해요.", "grid에서 min_samples_leaf로 고를 수 있는 값의 개수를 세요.", "두 번째 설정의 길이야.", "print(len(grid[\"min_samples_leaf\"]))", 2.0],
 ["조합의 시작", "첫 번째 열쇠에 깊이 번호를 새겨요.", "ParameterGrid로 만든 첫 조합의 max_depth를 찾아요.", "목록의 시작은 0이야.", "print(ParameterGrid(grid)[0][\"max_depth\"])", 1.0],
 ["검증 횟수", "성문을 시험할 팀이 모두 모였어요.", "search에 X와 y를 학습시켜 나눈 묶음 수 n_splits_를 읽어요.", "fit 후 n_splits_를 읽어.", "print(search.fit(X,y).n_splits_)", 3.0],
 ["보고서 길이", "시험 점수마다 빈 종이가 한 장씩 필요해요.", "search를 학습한 뒤 mean_test_score에 담긴 평균 점수 개수를 세요.", "후보마다 평균 점수가 있어.", "print(len(search.fit(X,y).cv_results_[\"mean_test_score\"]))", 6.0],
 ["최적 잎 크기", "가장 잘 맞힌 열쇠의 잎 모양을 살펴봐요.", "search를 학습한 뒤 best_params_에서 min_samples_leaf를 찾아요.", "best_params_는 딕셔너리야.", "print(search.fit(X,y).best_params_[\"min_samples_leaf\"])", 1.0],
 ["새로운 손님", "11번 손님이 성문 앞에 서 있어요.", "X와 y로 학습한 search에 11을 넣어 답을 예상해요.", "기본 refit은 참이야.", "print(search.fit(X,y).predict([[11]])[0])", 1.0],
 ["다시 학습한 나무", "마지막에 뽑힌 나무가 얼마나 깊은지 궁금해요.", "search를 학습한 뒤 가장 잘한 나무 best_estimator_의 깊이를 구해요.", "best_estimator_를 사용해.", "print(search.fit(X,y).best_estimator_.get_depth())", 1.0],
 ["다섯 팀", "다섯 팀이 모든 열쇠를 한 번씩 시험해요.", "ParameterGrid로 센 조합 수에 5를 곱해요. 마지막 학습은 빼요.", "모든 조합에 5를 곱해.", "print(5*len(ParameterGrid(grid)))", 30.0],
 ["새 기준", "깊이 다이얼에 4와 5만 남았어요.", "grid의 max_depth만 [4, 5]로 바꾸고 전체 조합 수를 세요.", "기존 딕셔너리에서 깊이만 바꿔.", "print(len(ParameterGrid(dict(grid,max_depth=[4,5]))))", 4.0],
 ["결승 표식", "왕관을 받을 열쇠의 순서를 확인해요.", "search를 학습하고 최고 점수를 받은 조합의 번호 best_index_를 읽어요. 첫 번호는 0이에요.", "best_index_는 결과표의 행 번호야.", "print(search.fit(X,y).best_index_)", 0.0]].map(([title,reason,job,hint,solution,value])=>[title,"from sklearn.model_selection import GridSearchCV, ParameterGrid, cross_val_score\nfrom sklearn.tree import DecisionTreeClassifier\nX = [[i] for i in range(12)]\ny = [0]*6 + [1]*6\ntree = DecisionTreeClassifier(random_state=7)\ngrid = {\"max_depth\":[1,2,3], \"min_samples_leaf\":[1,2]}\nsearch = GridSearchCV(tree,grid,cv=3,n_jobs=1)",reason+"\n"+job,hint,solution,()=>value]));
names.push('그래프 그리기');
levels.push([["막대그래프", "labels = [\"A\", \"B\", \"C\"]\ndays = [1, 2, 3]\nvalues = [@a, @b, 4]", "토리가 새 전시를 준비해요.\n막대그래프를 그려 보고 values의 합계를 숫자로 출력해요. 이름 목록은 labels, 날짜는 days예요.", "plt.bar()와 sum(values)를 써요.", "plt.bar(labels, values)\nplt.show()\nprint(sum(values))", (a,b)=>a+b+4], ["선그래프", "labels = [\"A\", \"B\", \"C\"]\ndays = [1, 2, 3]\nvalues = [@a, @b, 4]", "토리가 새 전시를 준비해요.\n선그래프를 그려 보고 values의 합계를 숫자로 출력해요. 이름 목록은 labels, 날짜는 days예요.", "plt.plot()와 sum(values)를 써요.", "plt.plot(days, values)\nplt.show()\nprint(sum(values))", (a,b)=>a+b+4], ["산점도", "labels = [\"A\", \"B\", \"C\"]\ndays = [1, 2, 3]\nvalues = [@a, @b, 4]", "토리가 새 전시를 준비해요.\n산점도를 그려 보고 values의 합계를 숫자로 출력해요. 이름 목록은 labels, 날짜는 days예요.", "plt.scatter()와 sum(values)를 써요.", "plt.scatter(days, values)\nplt.show()\nprint(sum(values))", (a,b)=>a+b+4], ["히스토그램", "labels = [\"A\", \"B\", \"C\"]\ndays = [1, 2, 3]\nvalues = [@a, @b, 4]", "토리가 새 전시를 준비해요.\n히스토그램를 그려 보고 values의 합계를 숫자로 출력해요. 이름 목록은 labels, 날짜는 days예요.", "plt.hist()와 sum(values)를 써요.", "plt.hist(values)\nplt.show()\nprint(sum(values))", (a,b)=>a+b+4], ["상자그림", "labels = [\"A\", \"B\", \"C\"]\ndays = [1, 2, 3]\nvalues = [@a, @b, 4]", "토리가 새 전시를 준비해요.\n상자그림를 그려 보고 values의 합계를 숫자로 출력해요. 이름 목록은 labels, 날짜는 days예요.", "plt.boxplot()와 sum(values)를 써요.", "plt.boxplot(values)\nplt.show()\nprint(sum(values))", (a,b)=>a+b+4], ["원그래프", "labels = [\"A\", \"B\", \"C\"]\ndays = [1, 2, 3]\nvalues = [@a, @b, 4]", "토리가 새 전시를 준비해요.\n원그래프를 그려 보고 values의 합계를 숫자로 출력해요. 이름 목록은 labels, 날짜는 days예요.", "plt.pie()와 sum(values)를 써요.", "plt.pie(values, labels=labels)\nplt.show()\nprint(sum(values))", (a,b)=>a+b+4], ["막대와 제목", "labels = [\"A\", \"B\", \"C\"]\ndays = [1, 2, 3]\nvalues = [@a, @b, 4]", "토리가 새 전시를 준비해요.\n막대와 제목를 그려 보고 values의 합계를 숫자로 출력해요. 이름 목록은 labels, 날짜는 days예요.", "plt.bar()와 sum(values)를 써요.", "plt.bar(labels, values)\nplt.title(\"Sales\")\nplt.show()\nprint(sum(values))", (a,b)=>a+b+4], ["선과 축 이름", "labels = [\"A\", \"B\", \"C\"]\ndays = [1, 2, 3]\nvalues = [@a, @b, 4]", "토리가 새 전시를 준비해요.\n선과 축 이름를 그려 보고 values의 합계를 숫자로 출력해요. 이름 목록은 labels, 날짜는 days예요.", "plt.plot()와 sum(values)를 써요.", "plt.plot(days, values)\nplt.xlabel(\"Day\")\nplt.show()\nprint(sum(values))", (a,b)=>a+b+4], ["산점도 크기", "labels = [\"A\", \"B\", \"C\"]\ndays = [1, 2, 3]\nvalues = [@a, @b, 4]", "토리가 새 전시를 준비해요.\n산점도 크기를 그려 보고 values의 합계를 숫자로 출력해요. 이름 목록은 labels, 날짜는 days예요.", "plt.scatter()와 sum(values)를 써요.", "plt.scatter(days, values, s=40)\nplt.show()\nprint(sum(values))", (a,b)=>a+b+4], ["히스토그램 구간", "labels = [\"A\", \"B\", \"C\"]\ndays = [1, 2, 3]\nvalues = [@a, @b, 4]", "토리가 새 전시를 준비해요.\n히스토그램 구간를 그려 보고 values의 합계를 숫자로 출력해요. 이름 목록은 labels, 날짜는 days예요.", "plt.hist()와 sum(values)를 써요.", "plt.hist(values, bins=3)\nplt.show()\nprint(sum(values))", (a,b)=>a+b+4]]);
function migrate(s){
 const previous=s.qs.length;
 const from=previous===56?48:previous===70?60:previous===119?102:null;
 if(from!==null){
  const shift=baseCount-from;
  for(const a of [s.qs,s.bags]){a.splice(from,0,...Array(shift).fill(0));while(a.length<baseCount+stageCount)a.push(0)}
  if(s.zone>=from&&s.zone<previous)s.zone+=shift;
  if(Array.isArray(s.monsterDrops))s.monsterDrops=s.monsterDrops.map(key=>String(key).replace(/^(\d+):/,(_,n)=>(+n>=from&&+n<previous?+n+shift:n)+':'));
 }
 return s;
}
const baseCount=108,maxRounds=themes.length, perRound=10, stageCount=levels.length;
const bossFor=stage=>stage*6+5;
const isDungeon=zone=>Number.isInteger(zone)&&zone>=baseCount&&zone<baseCount+stageCount;
const unlocked=(s,stage)=>Number.isInteger(stage)&&stage>=0&&stage<stageCount&&s.bossWins?.includes(bossFor(stage));
const stageOf=zone=>zone-baseCount;
const ids=new RegExp('^a([0-9]|1[0-7])-([0-9]|1[0-5])-([0-9])$');
function scaffold(solution,hint,idea){
 return [idea,hint,'한 줄씩 직접 입력하고 출력값을 확인해 봐요.\n'+solution];
}
function quest(id){
 const m=ids.exec(id);if(!m)return null;
 const [stage,round,n]=m.slice(1).map(Number),[title,source,story,hint,solution,answer]=levels[stage][n];
 const a=7+((stage*7+n*3)%26)+round*2, b=5+((stage*3+n*7)%14)+round;
 const notes=source.replaceAll('@a',a).replaceAll('@b',b);
 // After the first set, each venue adds a real second calculation as well as changing the data.
 const offset=round?2+round*2+n%3:0, op=round%3===0?'*':round%3===1?'+':'-';
 const result=answer(a,b), changed=op==='*'?result*offset:op==='+'?result+offset:result-offset;
 const [scene,task]=story.split('\n');
 const amount=offset+(/[013678]$/.test(String(offset))?'을':'를');
 const instructions=offset?'마지막에 할 일 · '+(op==='*'?'구한 값에 '+amount+' 곱해요.':op==='+'?'구한 값에 '+amount+' 더해요.':'구한 값에서 '+amount+' 빼요.')+' 숫자 결과만 출력해요.':'답은 숫자만 출력해요.';
 const example=offset?solution.replace(/^(\s*)print\((.*)\)$/gm,(line,indent,expr,pos)=>stage===9&&pos+line.length<solution.length?line:indent+'print(('+expr+') '+op+' '+offset+')'):solution;
 const tale=round?themes[round]+'에서 편지가 왔어요. “'+scene+'”':scene;
 return {id,stage,round,title:round?themes[round]+' · '+title:title,story:tale+'\n'+task+'\n'+instructions,setup:notes,chapter:stage,hints:scaffold(example,hint,task),solution:example,answer:offset?changed:result};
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
const stageOrder=[0,1,2,3,4,5,6,17,7,8,9,10,11,12,13,14,15,16];
const mapOrder=stageOrder.flatMap(c=>Array.from({length:6},(_,n)=>c*6+n));
const nextMap=i=>mapOrder[(mapOrder.indexOf(i)+1)%mapOrder.length];
const prevMap=i=>mapOrder[Math.max(0,mapOrder.indexOf(i)-1)];
const bestBoss=wins=>wins.reduce((best,i)=>mapOrder.indexOf(i)>mapOrder.indexOf(best)?i:best,-1);
return {stageOrder,nextMap,prevMap,bestBoss,migrate,names,baseCount,maxRounds,perRound,stageCount,bossFor,isDungeon,unlocked,stageOf,quest,cleanClaims,next,validAnswer,bonusCoin};
})();
if(typeof module!=='undefined')module.exports=advanced;
