const festivals=[
 {host:'스프링콩',kind:'sprout',title:'새싹 징검다리 점프'},
 {host:'머쉬매치',kind:'pair',title:'쌍둥이 버섯의 그림 짝 맞추기'},
 {host:'타임캡쳐',kind:'timer',title:'7.00초를 맞춰라!'},
 {host:'에코비트',kind:'note',title:'메아리 따라 연주하기'},
 {host:'넘버팝',kind:'math',title:'별책 암산 스프린트'},
 {host:'스노우핑',kind:'snow',title:'첫눈 반응 챌린지'},
 {host:'팥셰프',kind:'bake',title:'붕어빵 주문대로 굽기'},
 {host:'코멧대시',kind:'comet',title:'별똥별 피하기'}
];
festivals.push({host:'칩이',kind:'math',title:'데이터 분리 실험실'},{host:'니어',kind:'pair',title:'KNN 이웃 실험실'});
const festivalHosts=festivals.map(f=>f.host);
const villageHouses=[[171,670],[148,640],[174,699],[169,662],[163,637],[156,707],[170,651],[164,683]];
function guides(c,home){
 const [house,shop]=villageHouses[c];
 const occupied=home?.zone===c*6&&home.x>house&&home.x<shop;
 const leftHouse=occupied?Math.min(house,home.x-335):house;
 const left=leftHouse+80,right=occupied?home.x-78:shop-100;
 const mid=(left+right)/2,space=Math.max(96,(right-left)/2.5);
 return {leftHouse,shop,guideX:Math.round(mid-space/2),forest:Math.round(mid+space/2)};
}
// The three open stretches lie between buildings, beyond the shop and near the gate.
// Entries are [restaurant center, lower y, upper y, facility centers, upper spans,
// lower spans, quest centers]. The spans use center and width in world units.
const plazas=[
 [1450,279,169,[975,1085,1195],[[1085,332]],[[1085,176]],[1025,1085,1145]],
 [1465,273,180,[380,962,1112],[[380,132],[1037,264]],[[380,112],[998,164]],[380,957,1039]],
 [390,278,176,[957,1067,1177],[[1067,320]],[[1160,202]],[1090,1160,1230]],
 [1450,285,190,[950,1175,1280],[[950,104],[1228,210]],[[1044,208]],[976,1044,1112]],
 [383,279,170,[975,1115,1450],[[1045,246],[1450,154]],[[1080,152],[1450,100]],[1035,1125,1450]],
 [1480,276,183,[365,1120,1230],[[365,112],[1175,220]],[[365,156],[1220,130]],[323,407,1220]],
 [1450,295,192,[950,1055,1250],[[1003,210],[1250,102]],[[1130,184]],[1070,1130,1190]],
 [375,279,168,[950,1055,1390],[[1003,218],[1390,130]],[[1020,134],[1340,176]],[1020,1290,1390]]
];
const stationOrder=[[0,1,2],[2,0,1],[0,2,1],[2,1,0],[1,2,0],[1,0,2],[1,2,0],[0,2,1]];
villageHouses.push([170,660],[155,695]);
stationOrder.push([1,0,2],[2,1,0]);
plazas.push([1440,281,177,[960,1070,1180],[[1070,340]],[[1070,186]],[1010,1070,1130]],
 [390,277,179,[960,1080,1200],[[1080,350]],[[1080,192]],[1010,1080,1150]]);
function placeRestaurant(z,home){
 const c=z.chapter,layout=guides(c,home);
 const plot=home?.zone===c*6?home.x:null;
 // Keep the right lot clear when a player builds near the exit.
 let plan=plazas[c];
 if(plot!==null&&plot>=1365){
  const center=[1085,1000,1160,1040,1110,1165,1130,985,1085,1080][c];
  const width=[176,192,202,218,150,176,184,158,188,192][c];
  const top=c%3===0?[[985,208],[1230,100]]:c%3===1?[[955,100],[1170,222]]:[[1090,330]];
  const centers=c%3===0?[950,1040,1230]:c%3===1?[955,1115,1225]:[980,1090,1200];
  plan=[375,plan[1],plan[2],centers,top,[[center,width]],[center-48,center,center+48]];
 }
 const [restaurant,dining,social,centers,top,steps,tokens]=plan;
 const shift=x=>plot!==null&&plot<=555&&x<520?Math.min(x,plot-166):x;
 const [o,r,p]=stationOrder[c].map(j=>shift(centers[j]));
 z.guideX=layout.guideX;
 z.stops={capsule:975+(c%3)*22,claw:1150+(c%3)*22,forest:layout.forest,omok:o,ranking:r,photo:p};
 z.houses=[layout.leftHouse,layout.shop];
 z.floors={ground:389,dining,social,restaurantX:shift(restaurant)};
 const ledges=(spans,y)=>spans.map(([x,w])=>[shift(x)-w/2,y,w]);
 z.platforms=[...ledges(top,social),...ledges(steps,dining),...ledges([[restaurant,164]],dining)];
 z.items=tokens.map(x=>[x<520?shift(steps[0][0])+x-steps[0][0]:x,dining-25]);
}
const routes=[
'달콩 마을|버섯 우편길|잉크빛 굴|엽서 나루|활자 시장|쉼표 우체국|오타 도둑 콤마|첫 문장의 배달부',
'보따리 마을|줄세움 언덕|쌍둥이 절벽|열쇠 골목|조약돌 정원|잠긴 보물창고|열쇠 먹는 꾸러기|천 개의 열쇠지기',
'물레별 마을|갈래 숲|태엽 계곡|건너뜀 다리|반딧불 뜰|돌고 도는 시계탑|태엽술사 루피|시간의 매듭술사',
'메아리 마을|소원 우물|종소리 광장|짝꿍 오솔길|종달새 공방|되울림 극장|목소리꾼 리턴|메아리 지휘자',
'별책 마을|책갈피 숲|필명 서점|주사위 섬|달력 전망대|끝없는 서가|미로 사서 모듈린|은하의 사서',
'눈편지 마을|봉인 서재|쉼표 설원|안전 그물길|기록의 빙하|잃어버린 기록실|지우개 유령 후우|사라진 기록의 복원사',
'붕어빵 마을|금형 제작소|단팥 공방|빵바구니 길|찻잔 테라스|자동 인형극장|재주 도둑 톱니콩|생명을 빚는 장인',
'은하수 마을|별무리 호수|관측 일지관|별자리 언덕|조각달 다리|빈별 천문대|별을 삼킨 공백왕|별자리 해독가'
].map((r,i)=>[...r.split('|'),festivals[i].title]);
'use strict';
// Five distinct lessons and one capstone boss in each chapter.
const curriculumChapters=[
 {name:'기초 문법',boss:'오타 도둑 콤마',tasks:[
 ['변수와 자료형','문자열로 기록된 코인 7개와 정수 5개를 더해 총 코인을 출력해 줘.','coins = "7"\nbonus = 5','12','print(int(coins) + bonus)','int()로 문자열 숫자를 바꿔요.'],
 ['산술·비교·논리 연산','가방에 6개씩 든 열매 4묶음과 낱개 3개가 있어. 전체가 25개보다 많은지 True 또는 False로 출력해 줘.','packs = 4\nper_pack = 6\nloose = 3','True','print(packs * per_pack + loose > 25)','먼저 곱하고 더한 뒤 >로 비교해요.'],
 ['입출력과 주석','방문자가 입력한 이름은 모의 입력으로 "모모"가 준비돼 있어. input()으로 받아 "안녕, 모모"를 출력해 줘. #으로 설명을 적어도 좋아.','from unittest.mock import patch\nfrom io import StringIO\n# 이 퀘스트의 input()에는 모모가 자동 입력돼요.\n_input = StringIO("모모\\n")\ndef input(prompt=""):\n    return _input.readline().rstrip("\\n")','안녕, 모모','name = input("이름: ")\nprint("안녕, " + name)','input()은 글자를 돌려줘요. print()로 인사해요.'],
 ['문자열 인덱싱과 슬라이싱','코드 PYTHON에서 처음 두 글자만 잘라 출력해 줘.','word = "PYTHON"','PY','print(word[:2])','처음 위치는 0, 끝 위치 2는 포함되지 않아요.'],
 ['f-string과 문자열 메서드','닉네임 앞뒤 공백을 없애고 대문자로 바꿔 "HELLO, MOMO!"를 출력해 줘.','nickname = "  momo  "','HELLO, MOMO!','print(f"HELLO, {nickname.strip().upper()}!")','.strip()과 .upper()를 차례로 써 봐요.'],
 ['문법 결전','문자열 수량 "9"와 정수 3을 더하고 f-string으로 "총 12개"를 출력해 문법 괴물의 암호를 풀어 줘.','count_text = "9"\nextra = 3','총 12개','print(f"총 {int(count_text) + extra}개")','문자열을 숫자로 바꾼 뒤 출력 형식을 맞춰요.']]},
 {name:'자료구조',boss:'열쇠 먹는 꾸러기',tasks:[
 ['리스트와 append','씨앗 목록에 8을 추가하고 모든 씨앗의 합을 출력해 줘.','seeds = [2, 4, 6]','20','seeds.append(8)\nprint(sum(seeds))','append()로 넣고 sum()으로 더해요.'],
 ['리스트 정렬·슬라이싱','점수를 작은 순서로 정리한 뒤 가장 큰 두 개의 합을 출력해 줘.','scores = [11, 5, 20, 8, 17]','37','ordered = sorted(scores)\nprint(sum(ordered[-2:]))','sorted() 결과에서 뒤의 두 개를 골라요.'],
 ['튜플','좌표 튜플에서 x와 y의 차이를 출력해 줘.','position = (17, 9)','8','x, y = position\nprint(x - y)','튜플도 두 변수로 나누어 받을 수 있어요.'],
 ['딕셔너리','상품별 가격 딕셔너리의 모든 가격 합계를 출력해 줘. keys(), values(), items()를 살펴봐도 좋아.','prices = {"사과": 4, "배": 7, "귤": 3}','14','print(sum(prices.values()))','.values()가 값만 꺼내 줘요.'],
 ['집합 set','두 모둠에서 이름이 겹치지 않게 합친 뒤 학생 수를 출력해 줘.','group_a = {"가", "나", "다"}\ngroup_b = {"다", "라"}','4','print(len(group_a | group_b))','두 집합 사이에 세로선 연산자(|)를 넣으면 중복을 뺀 합집합이 돼요.'],
 ['자료상자 결전','이름이 중복된 목록에서 서로 다른 이름을 세고, 가격표의 값 중 최댓값을 더해 출력해 줘.','names = ["봄", "별", "봄", "달"]\nprice = {"빵": 6, "우유": 9}','12','print(len(set(names)) + max(price.values()))','set()은 중복을 제거해요.']]},
 {name:'제어문',boss:'태엽술사 루피',tasks:[
 ['if·elif·else','점수 73은 80 이상 A, 60 이상 B, 그 아래 C야. 등급을 출력해 줘.','score = 73','B','if score >= 80:\n    grade = "A"\nelif score >= 60:\n    grade = "B"\nelse:\n    grade = "C"\nprint(grade)','elif는 앞 조건이 거짓일 때 검사해요.'],
 ['for와 range','1부터 5까지의 수를 반복해 모두 더한 값을 출력해 줘.','total = 0','15','for number in range(1, 6):\n    total += number\nprint(total)','range(1, 6)은 1~5예요.'],
 ['while과 break','1부터 차례로 더하다 합계가 10을 넘는 순간 멈춰. 멈춘 합계를 출력해 줘.','total = 0\nnumber = 1','15','while True:\n    total += number\n    if total > 10:\n        break\n    number += 1\nprint(total)','합계가 10을 넘으면 break해요.'],
 ['continue','목록에서 0을 건너뛰고 나머지 숫자만 더해 출력해 줘.','values = [4, 0, 7, 0, 2]','13','total = 0\nfor value in values:\n    if value == 0:\n        continue\n    total += value\nprint(total)','continue는 이번 반복의 남은 코드를 건너뛰어요.'],
 ['리스트 컴프리헨션','1부터 8까지의 짝수를 한 줄의 리스트 컴프리헨션으로 골라 합계를 출력해 줘.','numbers = range(1, 9)','20','evens = [n for n in numbers if n % 2 == 0]\nprint(sum(evens))','if n % 2 == 0 조건을 붙여요.'],
 ['반복 결전','1부터 12 중 3의 배수만 모아 평균을 출력해 루프 시계를 멈춰 줘.','numbers = range(1, 13)','7.5','picked = [n for n in numbers if n % 3 == 0]\nprint(sum(picked) / len(picked))','3, 6, 9, 12의 평균이에요.']]},
 {name:'함수',boss:'목소리꾼 리턴',tasks:[
 ['def와 return','두 수의 차이를 돌려주는 함수를 만들고 19와 7에 적용해 출력해 줘.','a = 19\nb = 7','12','def difference(x, y):\n    return x - y\nprint(difference(a, b))','return은 함수의 계산 결과를 밖으로 돌려줘요.'],
 ['기본값과 키워드 인자','할인율 기본값이 10%인 함수를 만들고 가격 100에 discount=20을 지정해 결과 가격을 출력해 줘.','price = 100','80','def final_price(amount, discount=10):\n    return amount * (100 - discount) // 100\nprint(final_price(price, discount=20))','키워드 이름을 써서 값을 전달해요.'],
 ['내장 함수','리스트의 최댓값과 최솟값 차이에 원소 개수를 더해 출력해 줘.','values = [4, 11, 16, 7]','16','print(max(values) - min(values) + len(values))','max, min, len을 써요.'],
 ['zip과 enumerate','과일과 가격을 zip으로 짝지어 가격이 5보다 큰 과일 개수를 출력해 줘. enumerate로 순서도 살펴봐.','fruits = ["사과", "배", "귤"]\nprices = [4, 8, 6]','2','print(sum(1 for fruit, price in zip(fruits, prices) if price > 5))','zip()은 같은 위치를 짝지어요.'],
 ['lambda·map·filter','숫자를 두 배로 바꾼 뒤 10보다 큰 결과만 남겨 합계를 출력해 줘.','numbers = [2, 5, 7, 9]','32','doubled = map(lambda x: x * 2, numbers)\nprint(sum(filter(lambda x: x > 10, doubled)))','map으로 변환하고 filter로 조건을 골라요.'],
 ['함수 결전','숫자 리스트를 받아 짝수만 골라 총합을 반환하는 함수를 만들고 출력해 줘.','numbers = [3, 4, 8, 11, 14]','26','def even_total(items):\n    return sum(n for n in items if n % 2 == 0)\nprint(even_total(numbers))','함수 안에서 고르고 return으로 돌려줘요.']]},
 {name:'모듈과 라이브러리',boss:'미로 사서 모듈린',tasks:[
 ['import math','원의 반지름이 3일 때 math.pi를 이용해 넓이를 계산하고 round(..., 2)로 소수 둘째 자리까지 출력해 줘.','radius = 3','28.27','import math\nprint(round(math.pi * radius ** 2, 2))','원의 넓이는 pi × 반지름²이에요.'],
 ['from ... import','math에서 sqrt만 가져와 144의 제곱근을 정수로 출력해 줘.','number = 144','12','from math import sqrt\nprint(int(sqrt(number)))','from math import sqrt를 써요.'],
 ['as 별칭','statistics 모듈을 st로 불러와 숫자의 중앙값을 출력해 줘.','values = [3, 7, 9, 15, 20]','9','import statistics as st\nprint(st.median(values))','import statistics as st로 짧게 불러요.'],
 ['random 시드','random.Random(42)를 만들어 1부터 10까지 난수 두 개를 더해 출력해 줘. 시드를 고정하면 결과를 다시 재현할 수 있어.','import random','3','rng = random.Random(42)\nprint(rng.randint(1, 10) + rng.randint(1, 10))','같은 rng에서 두 번 뽑아야 해요.'],
 ['datetime','2026년 1월 2일에서 2026년 1월 9일까지 며칠인지 출력해 줘. 패키지 설치는 Colab 안내의 %pip 셀에서 연습해요.','from datetime import date','7','print((date(2026, 1, 9) - date(2026, 1, 2)).days)','날짜끼리 빼고 .days를 확인해요.'],
 ['모듈 결전','math.ceil()로 25개를 한 상자에 6개씩 나눌 때 필요한 상자 수를 출력해 줘.','items = 25\ncapacity = 6','5','import math\nprint(math.ceil(items / capacity))','나눗셈 결과를 올림해요.']]},
 {name:'파일과 예외',boss:'지우개 유령 후우',tasks:[
 ['파일 쓰기·읽기','임시 파일에 "MOMO"를 쓰고 다시 읽어 글자 수를 출력해 줘. 게임 안의 파일은 이 실행에서만 존재해.','path = "/tmp/note.txt"','4','with open(path, "w") as file:\n    file.write("MOMO")\nwith open(path) as file:\n    print(len(file.read()))','with open(...)으로 파일을 닫아 줘요.'],
 ['with 문','준비된 텍스트 파일을 읽어 줄 수를 출력해 줘.','path = "/tmp/lines.txt"\nwith open(path, "w") as file:\n    file.write("봄\\n여름\\n가을\\n")','3','with open(path) as file:\n    print(len(file.readlines()))','readlines()는 줄의 리스트를 돌려줘요.'],
 ['CSV 읽기','준비된 CSV를 csv.DictReader로 읽어 수량의 합을 출력해 줘.','from io import StringIO\ncsv_text = "name,qty\\n사과,3\\n배,5\\n귤,2\\n"','10','import csv\nrows = csv.DictReader(StringIO(csv_text))\nprint(sum(int(row["qty"]) for row in rows))','CSV에서 읽은 qty는 문자열이라 int()로 바꿔요.'],
 ['try·except','숫자로 바꿀 수 없는 "없음"은 0으로 처리하고 7을 더한 값을 출력해 줘.','raw = "없음"','7','try:\n    value = int(raw)\nexcept ValueError:\n    value = 0\nprint(value + 7)','int(raw)가 실패하면 ValueError를 잡아요.'],
 ['CSV와 파일','임시 CSV 파일을 쓰고 다시 읽어 가격의 총합을 출력해 줘.','path = "/tmp/prices.csv"\nwith open(path, "w") as file:\n    file.write("item,price\\n빵,4\\n우유,6\\n")','10','import csv\nwith open(path) as file:\n    print(sum(int(row["price"]) for row in csv.DictReader(file)))','DictReader로 행을 읽고 문자열 가격을 정수로 바꿔요.'],
 ['오류 유령 결전','잘못된 수량 문자열은 건너뛰고 변환 가능한 값만 더해 출력해 줘.','raw_values = ["8", "오류", "5", "12"]','25','total = 0\nfor raw in raw_values:\n    try:\n        total += int(raw)\n    except ValueError:\n        continue\nprint(total)','한 항목이 잘못돼도 반복을 계속해요.']]},
 {name:'객체지향 기초',boss:'재주 도둑 톱니콩',tasks:[
 ['클래스와 객체','CoinBox 클래스를 만들고 코인 9개를 가진 객체의 coins 값을 출력해 줘.','start = 9','9','class CoinBox:\n    def __init__(self, coins):\n        self.coins = coins\nbox = CoinBox(start)\nprint(box.coins)','__init__에서 self.coins를 저장해요.'],
 ['메서드 호출','캐릭터의 체력을 회복하는 메서드를 호출한 뒤 남은 체력을 출력해 줘.','class Hero:\n    def __init__(self):\n        self.hp = 6\n    def heal(self, points):\n        self.hp += points\nhero = Hero()','10','hero.heal(4)\nprint(hero.hp)','객체.메서드(값)으로 호출해요.'],
 ['속성과 메서드','잔액을 저장하는 BankAccount 클래스를 만들고 deposit 메서드로 15를 입금해 잔액을 출력해 줘.','starting_balance = 20','35','class BankAccount:\n    def __init__(self, balance):\n        self.balance = balance\n    def deposit(self, amount):\n        self.balance += amount\naccount = BankAccount(starting_balance)\naccount.deposit(15)\nprint(account.balance)','메서드의 첫 매개변수 self가 객체 자신이에요. self.balance에 입금액을 더해요.'],
 ['객체 목록','객체 세 개의 score 속성을 읽어 평균을 출력해 줘.','class Result:\n    def __init__(self, score):\n        self.score = score\nresults = [Result(6), Result(9), Result(12)]','9','print(sum(result.score for result in results) / len(results))','각 객체의 .score를 꺼내요.'],
 ['데이터프레임의 메서드','DataFrame도 객체야. .head() 메서드를 호출해 맨 앞 행의 sales 값을 출력해 줘.','import pandas as pd\ndf = pd.DataFrame({"sales": [17, 23, 29]})','17','print(df.head(1)["sales"].iloc[0])','df.head(1)은 첫 행을 반환해요.'],
 ['객체 결전','Counter 객체의 add 메서드를 두 번 호출한 뒤 최종 값을 출력해 줘.','class Counter:\n    def __init__(self):\n        self.value = 0\n    def add(self, amount):\n        self.value += amount\ncounter = Counter()','13','counter.add(5)\ncounter.add(8)\nprint(counter.value)','객체의 상태는 메서드 호출 뒤에도 유지돼요.']]},
 {name:'EDA 핵심 라이브러리',boss:'별을 삼킨 공백왕',tasks:[
 ['NumPy 배열·브로드캐스팅','배열 [2, 4, 6]에 3을 각각 더한 뒤 합계를 출력해 줘.','import numpy as np\nvalues = np.array([2, 4, 6])','21','print((values + 3).sum())','배열 + 3은 각 원소에 3을 더해요.'],
 ['Pandas Series·통계','Series의 중앙값을 출력해 줘. 리스트와 달리 Series에는 .median() 메서드가 있어.','import pandas as pd\nscores = pd.Series([3, 8, 12, 15, 22])','12','print(scores.median())','scores.median()을 실행해요.'],
 ['read_csv·head·info·describe','문자열 CSV를 read_csv로 읽어 앞 두 행의 sales 평균을 출력해 줘. df.info()와 describe()로 표도 탐색해 봐.','import pandas as pd\nfrom io import StringIO\nraw = "day,sales\\nMon,10\\nTue,20\\nWed,50\\n"','15','df = pd.read_csv(StringIO(raw))\nprint(df.head(2)["sales"].mean())','StringIO(raw)를 파일처럼 read_csv에 전달해요.'],
 ['필터링·정렬·groupby','매출 10 이상인 행을 골라 팀별 합계를 구해 줘. 그중 A팀의 합계를 출력하면 돼. sort_values()로 정렬도 살펴봐.','import pandas as pd\ndf = pd.DataFrame({"team": ["A", "B", "A", "A"], "sales": [7, 11, 12, 14]})','26','filtered = df[df["sales"] >= 10]\nteam_totals = filtered.groupby("team")["sales"].sum()\nprint(team_totals.loc["A"])','먼저 df[조건]으로 고른 뒤 groupby("team")으로 팀별로 묶어요.'],
 ['결측치·병합','매출표와 보너스표를 merge하고 결측 보너스를 0으로 채운 뒤 합계를 출력해 줘.','import pandas as pd\nsales = pd.DataFrame({"id": [1, 2, 3], "amount": [10, 20, 30]})\nbonus = pd.DataFrame({"id": [1, 3], "extra": [2, 5]})','67','merged = sales.merge(bonus, on="id", how="left")\nprint((merged["amount"] + merged["extra"].fillna(0)).sum())','left merge 뒤 fillna(0)으로 빈 보너스를 채워요.'],
 ['시각화·EDA 결전','매출 세 값의 평균을 구하고 막대그래프를 그린 뒤 평균을 출력해 줘. 선·산점도·히스토그램·상자그림도 이후 자유롭게 연습해 봐.','import pandas as pd\nimport matplotlib.pyplot as plt\ndf = pd.DataFrame({"day": ["Mon", "Tue", "Wed"], "sales": [10, 20, 30]})','20','df.plot.bar(x="day", y="sales")\nprint(df["sales"].mean())','그래프를 그린 뒤 마지막에 평균을 print()로 출력해요.']]}
];
// Each row follows the five chapter routes, then its optional dungeon.
// Tuples are [center, surface height, width]. A fourth value assigns a quest target.
const trails=[
 [ // 달콩 · 우편길, 굴, 나루, 시장, 우체국
  [[410,302,160,1],[585,224,132],[785,164,160,2],[1410,284,174,3]],
  [[480,288,290],[935,222,136],[1070,313,125],[1350,287,250]],
  [[620,265,180,1],[895,320,210,2],[1160,281,150],[1295,196,180,3]],
  [[400,291,165],[573,198,145],[760,128,200,1],[1120,298,160]],
  [[490,285,210,1],[835,303,154],[980,207,210,2],[1360,272,135,3]],
  [[420,310,180],[589,219,145],[1090,310,180]]
 ],
 [ // 보따리 · 짝을 이룬 언덕과 층층이 쌓인 보관대
  [[450,302,170],[600,214,125],[1050,298,156],[1230,214,125]],
  [[453,300,198],[580,192,190,1],[900,286,118,2],[1230,192,190,3],[1360,300,198]],
  [[446,281,175,1],[755,316,128],[870,217,115],[975,133,141,2],[1410,281,164,3]],
  [[451,316,230],[1040,306,174],[1230,220,140],[1050,140,170,1]],
  [[564,303,176],[722,202,188,1],[890,310,300,2],[1185,202,188,3],[1330,300,146]],
  [[430,275,155],[606,198,126],[435,120,175],[884,302,305]]
 ],
 [ // 물레별 · 물결과 교차하는 시계추
  [[422,315,130,1],[618,266,184],[994,249,170,2],[1180,320,122],[1360,261,155,3]],
  [[460,289,226],[640,186,155,1],[820,279,137],[1010,188,155,2],[1200,282,158],[1390,180,154,3]],
  [[551,301,172],[802,215,258],[1220,315,137],[1430,275,122]],
  [[435,315,172],[1070,309,176],[1255,218,162],[1440,133,176,1]],
  [[410,310,156,1],[660,272,184],[843,198,128],[999,119,158,2],[1325,282,174,3]],
  [[405,300,125],[557,215,135],[762,307,202],[966,213,135],[1120,143,141]]
 ],
 [ // 메아리 · 우물 양쪽의 반향과 무대
  [[420,281,184,1],[523,164,160],[903,320,119,2],[1299,178,150],[1430,289,174,3]],
  [[760,276,175],[901,171,215],[1310,309,164]],
  [[443,291,202,1],[788,315,225],[957,212,145,2],[1200,312,131],[1365,241,176,3]],
  [[700,317,152],[880,226,150],[702,135,190,1],[1330,274,198]],
  [[462,296,196,1],[881,188,268,2],[1040,295,170],[1310,296,196,3]],
  [[563,239,127],[728,156,148],[894,237,128],[1036,320,155]]
 ],
 [ // 별책 · 겹친 서가와 책갈피
  [[494,294,265],[506,184,193],[1117,287,213],[1320,217,164],[1150,141,170]],
  [[419,303,150,1],[698,280,194],[703,171,184,2],[1230,266,180],[1403,190,143,3]],
  [[438,311,143],[595,216,121,1],[1020,319,120,2],[1220,276,232],[1270,169,150,3]],
  [[405,316,134],[561,244,134],[711,174,134],[872,119,166,1],[1034,304,210]],
  [[460,278,193],[452,172,154,1],[800,308,238,2],[1122,291,172],[1280,191,156,3]],
  [[500,286,270],[535,180,186],[824,263,172],[973,161,176]]
 ],
 [ // 눈편지 · 빙하 사이를 잇는 작은 얼음섬
  [[410,322,123,1],[575,283,119],[742,222,142,2],[1288,296,148,3]],
  [[464,283,202],[648,192,177,1],[897,304,144],[1080,213,177,2],[1290,164,178,3]],
  [[480,298,240],[689,245,141],[872,182,174],[1347,277,174]],
  [[420,300,189],[842,269,180],[1025,190,148],[1200,120,151,1]],
  [[465,285,200,1],[880,213,146],[1000,317,134,2],[1170,259,150],[1320,184,180,3]],
  [[380,315,118],[533,257,145],[732,196,182],[900,130,134]]
 ],
 [ // 붕어빵 · 금형, 작업대, 계단식 진열장
  [[490,314,265,1],[734,268,161],[878,168,152,2],[1338,314,302,3]],
  [[406,289,152],[570,211,123],[852,289,321],[1280,220,147],[1430,290,117]],
  [[442,306,180,1],[823,185,160,2],[1074,285,126],[1380,294,266,3]],
  [[432,290,208],[1042,201,201],[1193,302,107],[1364,208,132],[1210,117,135,1]],
  [[475,313,217],[620,211,160,1],[839,311,200],[1000,208,144,2],[1202,288,180],[1355,188,139,3]],
  [[650,277,181],[791,169,152],[935,280,163],[1150,316,155]]
 ],
 [ // 은하수 · 별자리와 관측탑
  [[421,301,143],[595,231,144],[768,152,138],[1090,312,151],[1258,209,163]],
  [[470,283,210,1],[835,277,164],[1004,182,161,2],[1400,318,176,3]],
  [[426,318,129],[570,222,169,1],[900,299,160,2],[1180,310,180],[1330,202,180,3]],
  [[645,266,190],[862,316,148],[1040,241,154],[886,148,156,1]],
  [[410,288,142],[578,191,166,1],[764,278,144],[885,168,170,2],[1047,277,164],[1204,189,157,3]],
  [[619,215,150],[780,306,184],[938,216,128],[1110,141,152],[1250,285,127]]
 ]
];
routes.push(['데이터 준비 마을','특성 농장','빈칸 샘터','분할 나루','표준화 언덕','봉인된 검증소','데이터 누수범','데이터 수호자',festivals[8].title],
 ['이웃사촌 마을','거리의 숲','투표 광장','경계선 언덕','채점 전망대','이웃 회의장','참견쟁이 이웃왕','이웃 판별사',festivals[9].title]);
const splitSource='from sklearn.model_selection import train_test_split\nX = [[i] for i in range(20)]';
const knnSource='from sklearn.neighbors import KNeighborsClassifier\nX = [[1],[3],[4],[7],[9]]\ny = [0,0,1,1,1]  # 0 토끼, 1 여우';
curriculumChapters.push({name:'데이터 준비',boss:routes[8][6],tasks:[
 ['관측값 세기','한 행이 꽃 한 송이야. 꽃이 몇 송이인지 출력해 줘.','import pandas as pd\ndf = pd.DataFrame({"키":[3,5,7,9],"잎":[2,4,3,5],"품종":[0,0,1,1]})','4','print(df.shape[0])','shape의 첫 숫자는 행 개수야.'],
 ['특성과 정답 분리','품종은 예측할 정답이야. 품종 열을 뺀 X의 열 개수를 출력해 줘.','import pandas as pd\ndf = pd.DataFrame({"키":[3,5,7],"잎":[2,4,3],"품종":[0,0,1]})','2','X = df.drop(columns=["품종"])\nprint(X.shape[1])','drop(columns=[열 이름])으로 정답을 제외해.'],
 ['사라진 키','학습용 꽃 키에서 빈칸을 중앙값으로 채우고 합계를 출력해 줘.','import pandas as pd\nh = pd.Series([2,None,6,10])','24','print(h.fillna(h.median()).sum())','median()은 정렬했을 때 가운데 값이야.'],
 ['시험지 따로 두기','20개 중 25%를 시험용으로 분리하고 학습용 개수를 출력해 줘.',splitSource,'15','train, test = train_test_split(X, test_size=0.25, random_state=7)\nprint(len(train))','test_size는 시험 데이터의 비율이야. random_state로 추첨을 재현해.'],
 ['단위를 맞춰요','StandardScaler를 train에 맞춘 뒤 학습한 평균을 출력해 줘.','from sklearn.preprocessing import StandardScaler\ntrain = [[2],[4],[6],[8]]','5','scaler = StandardScaler().fit(train)\nprint(scaler.mean_[0])','fit으로 기준을 구해. mean_[0]은 첫 열의 평균이야.'],
 ['시험지 유출을 막아라','train으로만 표준화 기준을 학습해. test의 첫 값을 변환해 출력하면 누수범의 방패가 풀려.','from sklearn.preprocessing import StandardScaler\ntrain = [[2],[6]]\ntest = [[10]]','3','s = StandardScaler().fit(train)\nprint(s.transform(test)[0,0])','시험 데이터에는 transform만 써. 학습 평균을 빼고 학습 표준편차로 나눠.']
]}, {name:'KNN',boss:routes[9][6],tasks:[
 ['이웃을 몇 명 부를까','KNeighborsClassifier로 이웃 세 명을 보는 분류기를 만들어 설정한 이웃 수를 출력해 줘.',knnSource,'3','model = KNeighborsClassifier(n_neighbors=3)\nprint(model.n_neighbors)','n_neighbors가 K야.'],
 ['가까운 집 찾기','위치 6에서 가장 가까운 학습점까지의 거리를 출력해 줘.',knnSource,'1','m = KNeighborsClassifier(n_neighbors=1).fit(X,y)\nd, idx = m.kneighbors([[6]])\nprint(d[0,0])','kneighbors는 거리와 행 번호를 순서대로 돌려줘.'],
 ['세 이웃의 투표','K=3으로 학습하고 위치 5의 동물 번호를 예측해 출력해 줘.',knnSource,'1','m = KNeighborsClassifier(n_neighbors=3).fit(X,y)\nprint(m.predict([[5]])[0])','fit(X,y) 뒤 predict에 2차원 목록을 전달해.'],
 ['한 명의 의견','K=1로 바꾸고 위치 3.4에서 예측한 번호를 출력해 줘.',knnSource,'0','m = KNeighborsClassifier(n_neighbors=1).fit(X,y)\nprint(m.predict([[3.4]])[0])','가장 가까운 집 하나가 결과를 정해.'],
 ['채점 전망대의 정확도','K=3으로 학습하고 시험 세 건의 정확도를 백분율로 반올림해 정수로 출력해 줘.',knnSource+'\ntest = [[2],[6],[8]]\ntruth = [0,0,1]','67','m = KNeighborsClassifier(n_neighbors=3).fit(X,y)\nprint(round(m.score(test,truth)*100))','score는 맞힌 비율이야. 100을 곱한 뒤 round를 써.'],
 ['참견쟁이의 최적 K','K를 1, 3, 5로 바꿔 가며 검증 데이터에서 정확도가 가장 높은 K를 출력해 줘.',knnSource+'\nvalid = [[3.7],[2],[6]]\nlabels = [0,0,1]','3','scores = {}\nfor k in [1,3,5]:\n    m = KNeighborsClassifier(n_neighbors=k).fit(X,y)\n    scores[k] = m.score(valid,labels)\nprint(max(scores,key=scores.get))','검증용 데이터로 K를 고르고 최종 시험 데이터는 남겨 둬.']
]});
for(const [source,offset] of [[2,75],[6,-119]])trails.push(trails[source].map(row=>row.map(([x,...rest])=>[x+offset,...rest])));
const guidesByChapter=['우체부 콤마','수납왕 포켓','신호수 루프','요리사 리턴','사서 임포트','수리공 패치','발명가 클래스','관측사 판다','연구원 칩이','탐정 니어'];
[
 '기초 문법 마을|연산 놀이터|입출력 우체국|문자열 가위길|포맷 인쇄소|문법 재판소|오타 수배범 세미콜론|문장의 달인',
 '자료구조 마을|정렬 계단|튜플 금고|딕셔너리 열쇠길|집합 교차로|자료 보관소|정리 거부왕 뒤죽박죽|수납의 달인',
 '제어문 마을|for 회전목마|while 철교|건너뛰기 신호등|압축 오솔길|무한 순환역|퇴근 못 한 무한 루프|루프 탈출자',
 '함수 마을|매개변수 식당|내장 함수 시장|짝꿍 산책길|람다 언덕|반환 주방|주문만 받는 노리턴|함수 요리사',
 '모듈 마을|모듈 수입항|별명 서점|랜덤 주사위길|날짜 전망대|패키지 도서관|대출 연체자 모듈낫파운드|패키지 사서',
 '파일과 예외 마을|기록 보관실|CSV 정거장|예외 대피소|복구 언덕|오류 수리소|저장 안 한 유령|파일 구조대',
 '객체지향 마을|메서드 공방|속성 골목|객체 목록 거리|데이터프레임 전시장|복제 연구소|나를 잊은 셀프봇|객체 설계자',
 'EDA 마을|판다스 호수|통계 관측소|필터 시장|결측치와 병합 언덕|데이터 천문대|결측치 먹는 블랙홀|데이터 탐정',
 '데이터 준비 마을|특성 농장|빈칸 샘터|분할 나루|표준화 언덕|봉인된 검증소|데이터 누수범|데이터 수호자',
 'KNN 이웃사촌 마을|거리의 숲|투표 광장|경계선 언덕|채점 전망대|이웃 회의장|참견쟁이 이웃왕|이웃 판별사'
].forEach((line,i)=>{routes[i]=[...line.split('|'),festivals[i].title];curriculumChapters[i].boss=routes[i][6]});
trails[9][3][0][0]-=70;trails[9][4][0][0]-=105;
function fieldLayout(chapter,index){
 const items=[];
 const platforms=trails[chapter][index].map(([x,y,w,target])=>{
  if(target)items[target-1]=[x,y-25];
  return [x-w/2,y,w];
 });
 return {platforms,items};
}

function makeCurriculum(templates){
 const palette=templates.filter(z=>!z.boss);
 return curriculumChapters.flatMap((chapter,c)=>chapter.tasks.map(([title,story,setup,answer,solution,hint],n)=>{
  const proto=templates[Math.min(palette.length-1,(c*5+n)%palette.length)];
  const boss=n===5,climb=n===4;
  const type=['gather',...['order','hunt','hold'].map((_,j)=>['order','hunt','hold'][(j+c)%3]),'climb','strike'][n];
  const token=['햇살 씨앗','꼬마 버섯','물방울','음표','별사탕','눈꽃','붕어빵','별똥별','데이터 칩','이웃 별'][c];
  const item={gather:token,order:'번호 순서대로',hunt:'몬스터 처치',hold:'멈춰서 충전',climb:'정상 보물',strike:'봉인 타격'}[type];
  const mission={gather:'마을 디딤대를 살펴보고 '+token+' 세 개를 찾아 줘.',order:'발판의 번호를 1 → 2 → 3 순서로 밟아 줘.',hunt:'몬스터 세 마리를 공격해 물리쳐 줘.',hold:'세 발판에서 각각 잠깐 멈춰 빛을 충전해 줘.',climb:'발판을 따라 올라가 가장 높은 곳의 보물 상자를 열어 줘.',strike:'발판 위의 봉인 세 개를 공격해서 깨 줘.'}[type];
  const layout=n===0?{}:fieldLayout(c,n-1);
  if(n===0){layout.chapter=c;placeRestaurant(layout,null);}
  return {...proto,...layout,name:routes[c][n],village:n===0,guideX:n===0?layout.guideX:195,honor:routes[c][7],eventKind:festivals[c].kind,eventHost:festivalHosts[c],eventName:routes[c][8],npc:guidesByChapter[c],
   title,story,setup,code:'# 여기에 풀이 코드를 작성해요.\n',answer,solution,hints:[hint,'정답을 마지막에 print()로 출력하고 Ctrl+Enter로 실행해 봐요.'],
   boss:boss?chapter.boss:undefined,chapter:c,questType:type,order:c%2?[1,0,2]:[0,2,1],
   desc:title+' · '+mission+' 돌아오면 코딩을 시작하자.',
   finish:boss?'방패가 풀렸어! 보스를 공격하고 심화 던전에 도전해 봐.':'좋아! 지도에서 다음 문제를 골라 봐.',
   item,
   foes:boss?[[570,36],[740,52],[970,38],[1160,51],[1390,40],[1590,53]]:n===0?[]:type==='hunt'?[[454,54],[690,75],[960,52],[1230,63],[1480,47]]:proto.foes,
   span:climb?1800:Math.max(1750,proto.span)
  };
 }));
}
if(typeof module!=='undefined')module.exports={curriculumChapters,makeCurriculum,fieldLayout};
