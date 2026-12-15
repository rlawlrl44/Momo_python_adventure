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
  const center=[1085,1000,1160,1040,1110,1165,1130,985,1085,1080][c%10];
  const width=[176,192,202,218,150,176,184,158,188,192][c%10];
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
 {name:"기초 문법",boss:"오타 수배범 세미콜론",tasks:[
 ["첫 출력과 더하기", "새벽 첫 배달 · 우편 요금을 같이 세어 줄래? 코인 7개에 보너스 5개를 더해서 보여 줘.", "coins = 7\nbonus = 5", "12", "print(coins + bonus)", "print(2 + 3)은 5를 보여 줘. 숫자 대신 coins와 bonus를 써도 돼.", "print는 괄호 안의 값을 화면에 보여 줘. 두 값을 합칠 기호를 골라 봐."],
 ["두 수 비교하기", "소풍 꾸러미 · 소풍 도시락에 열매가 충분한지 궁금해. 열매가 27개야. 25개보다 많은지 알려 줘.", "total = 27", "True", "print(total > 25)", "5 > 3은 5가 3보다 크다는 뜻이야. 맞으면 True가 나와.", "큰 쪽으로 입을 벌린 기호를 골라 봐."],
 ["이름으로 인사하기", "수신인 확인 · 우체통에 새 친구가 왔어! 이름은 name에 넣어 뒀어. 안녕, 모모라고 인사해 줘.", "name = \"모모\"", "안녕, 모모", "print(\"안녕, \" + name)", "\"안녕, \" + \"토끼\"는 두 글자 묶음을 이어서 \"안녕, 토끼\"로 만들어.", "이름을 담은 상자에 붙인 이름표를 찾아봐."],
 ["앞 두 글자 꺼내기", "길 잃은 봉투 · 모모에게 보낼 편지가 다른 마을에 갔어. word의 앞 두 글자를 area에 담고 출력해 줘.", "word = \"PYTHON\"", "PY", "area = word[:2]\nprint(area)", "word[:3]은 앞에서 세 글자를 꺼내. 두 글자라면 어느 숫자가 필요할까?", "앞에서 꺼낼 글자 수를 세어 봐."],
 ["대문자 만들기", "번진 우편 도장 · 주소는 찾았는데 인사 도장이 번졌어. nickname을 대문자로 바꾸고 HELLO, MOMO! 형식으로 인쇄해 줘.", "nickname = \"momo\"", "HELLO, MOMO!", "stamp = nickname.upper()\nmessage = \"HELLO, \" + stamp + \"!\"\nprint(message)", "\"hi\".upper()를 쓰면 \"HI\"가 돼. 점 뒤에 명령을 붙여 봐.", "큰 글자는 영어로 upper case라고 해."],
 ["첫 보스 · 상자 합치기", "마지막 배송표 · 세미콜론이 마지막 배송표를 지웠어! 두 상자의 수량을 더한 뒤 숫자를 글자로 바꿔 총 12개 형식으로 복구해 줘.", "count = 9\nextra = 3", "총 12개", "total = count + extra\nlabel = \"총 \" + str(total) + \"개\"\nprint(label)", "괄호 안에서 두 수를 먼저 더해. str은 숫자를 글자로 바꿔서 개를 붙일 수 있게 해 줘.", "처음에 코인을 합친 것처럼 두 수를 더해 봐."]]},
 {name:"자료구조",boss:"정리 거부왕 뒤죽박죽",tasks:[
 ["리스트와 append", "축제 창고 입고 · 막 도착한 씨앗 봉지를 재고에서 빠뜨렸어. 씨앗 목록에 8을 추가하고 모든 씨앗의 합을 출력해 줘.", "seeds = [2, 4, 6]", "20", "seeds.append(8)\nprint(sum(seeds))", "append()로 넣고 sum()으로 더해요.", "맨 뒤에 새 원소를 넣은 뒤 목록을 확인해."],
 ["상위 두 점수", "경기 보상 정산 · 포켓이 점수표를 작은 순서대로 정리했어. 마지막 두 점수의 합을 출력해 줘.", "scores = [5, 8, 11, 17, 20]", "37", "print(sum(scores[-2:]))", "scores[-2:]로 뒤의 두 점수를 꺼내 합쳐 봐.", "맨 뒤에 큰 점수가 모여 있어."],
 ["튜플", "창고의 좌표 자물쇠 · 금고의 두 눈금 차이가 비밀번호래. 좌표 튜플에서 x와 y의 차이를 출력해 줘.", "position = (17, 9)", "8", "print(position[0] - position[1])", "튜플도 두 변수로 나누어 받을 수 있어요.", "좌표 쌍을 두 변수로 풀어 봐."],
 ["딕셔너리", "찢어진 가격표 · 가격표가 떨어져서 장부를 다시 계산해야 해. 상품별 가격 딕셔너리의 모든 가격 합계를 출력해 줘. keys(), values(), items()를 살펴봐도 좋아.", "prices = {\"사과\": 4, \"배\": 7, \"귤\": 3}", "14", "amounts = prices.values()\nprint(sum(amounts))", ".values()가 값만 꺼내 줘요.", "이름 대신 가격 값만 모아 봐."],
 ["집합 set", "겹친 초대장 · 두 모둠에 동시에 신청한 친구가 있어. 기념품을 중복으로 주면 안 돼. 두 모둠에서 이름이 겹치지 않게 합친 뒤 학생 수를 출력해 줘.", "group_a = {\"가\", \"나\", \"다\"}\ngroup_b = {\"다\", \"라\"}", "4", "students = group_a | group_b\ncount = len(students)\nprint(count)", "두 집합 사이에 세로선 연산자(|)를 넣으면 중복을 뺀 합집합이 돼요.", "이름을 한데 모으고 중복을 지워."],
 ["자료상자 결전", "뒤죽박죽의 좌석표 · 뒤죽박죽이 출석부를 여러 번 복사해 버렸어. 의자를 몇 개 꺼낼까? 이름이 중복된 목록에서 서로 다른 이름을 세고, 가격표의 값 중 최댓값을 더해 출력해 줘.", "names = [\"봄\", \"별\", \"봄\", \"달\"]\nprice = {\"빵\": 6, \"우유\": 9}", "12", "guests = set(names)\nhighest = max(price.values())\nchairs = len(guests) + highest\nprint(chairs)", "set()은 중복을 제거해요.", "같은 이름은 한 자리만 차지해."]]},
 {name:"제어문",boss:"퇴근 못 한 무한 루프",tasks:[
 ["if·elif·else", "출발 배지 · 성적에 맞춰 배지를 나눠 줘야 해. 점수 73은 80 이상 A, 60 이상 B, 그 아래 C야. 등급을 출력해 줘.", "score = 73", "B", "if score >= 80:\n    grade = \"A\"\nelif score >= 60:\n    grade = \"B\"\nelse:\n    grade = \"C\"\nprint(grade)", "elif는 앞 조건이 거짓일 때 검사해요.", "높은 등급부터 차례대로 비교해."],
 ["회전목마와 range", "회전목마 출발 · 회전목마의 1~5번 칸에 번호만큼 손님이 탔어. range로 번호를 만들고 총인원을 출력해 줘.", "# 1번부터 5번까지", "15", "print(sum(range(1, 6)))", "range(1, 6)을 sum으로 더해 봐.", "마지막 번호보다 하나 큰 수에서 멈춰."],
 ["멈춘 뒤의 합계", "과적 경보 · 철교의 무게가 10을 넘으면 루프가 멈춰. 준비된 while문이 끝난 뒤 total을 출력해 줘.", "total = 0\nnumber = 1\nwhile True:\n    total += number\n    if total > 10:\n        break\n    number += 1", "15", "print(total)", "break를 만났을 때 total은 그대로 남아 있어.", "다시 반복할 필요 없이 계산된 변수만 확인해."],
 ["continue", "고장 난 신호등 · 0은 운행을 쉬는 정류장이야. 운행 기록만 남겨 줘. 목록에서 0을 건너뛰고 나머지 숫자만 더해 출력해 줘.", "values = [4, 0, 7, 0, 2]", "13", "total = 0\nfor value in values:\n    if value == 0:\n        continue\n    total += value\nprint(total)", "continue는 이번 반복의 남은 코드를 건너뛰어요.", "건너뛸 값부터 검사해."],
 ["리스트 컴프리헨션", "짝수 승강장 · 짝수 번 승강장에만 열차가 정차해. 1부터 8까지의 짝수를 한 줄의 리스트 컴프리헨션으로 골라 합계를 출력해 줘.", "numbers = range(1, 9)", "20", "evens = [n for n in numbers if n % 2 == 0]\ntotal = sum(evens)\nprint(total)", "if n % 2 == 0 조건을 붙여요.", "하나씩 꺼내 짝수 조건을 붙여."],
 ["반복 결전", "멈추지 않는 막차 · 무한 루프가 막차를 붙잡았어! 세 칸마다 켜지는 신호로 열차를 멈춰 줘. 1부터 12 중 3의 배수만 모아 평균을 출력해 루프 시계를 멈춰 줘.", "numbers = range(1, 13)", "7.5", "picked = []\nfor n in numbers:\n    if n % 3 == 0:\n        picked.append(n)\nprint(sum(picked) / len(picked))", "3, 6, 9, 12의 평균이에요.", "3으로 나눈 나머지가 0인 값만 골라."]]},
 {name:"함수",boss:"주문만 받는 노리턴",tasks:[
 ["def와 return", "식당 개점 준비 · 조리 전후의 무게 차이를 매번 손으로 계산하기 힘들어. 두 수의 차이를 돌려주는 함수를 만들고 19와 7에 적용해 출력해 줘.", "a = 19\nb = 7", "12", "def difference(x, y):\n    return x - y\nprint(difference(a, b))", "return은 함수의 계산 결과를 밖으로 돌려줘요.", "두 값을 받아 차이를 돌려줘."],
 ["기본값과 키워드 인자", "첫 할인 손님 · 리턴이 할인 함수를 만들어 뒀어. 기본 할인율 대신 20%를 지정해서 오늘의 가격을 출력해 줘.", "price = 100\ndef final_price(amount, discount=10):\n    return amount * (100 - discount) // 100", "80", "print(final_price(price, discount=20))", "함수를 호출할 때 discount=20을 넣어 줘.", "생략해도 쓸 할인율을 정해."],
 ["내장 함수", "재료 검수 · 가장 비싼 재료와 가장 싼 재료의 차이가 궁금해. 리스트의 최댓값과 최솟값 차이에 원소 개수를 더해 출력해 줘.", "values = [4, 11, 16, 7]", "16", "print(max(values) - min(values) + len(values))", "max, min, len을 써요.", "양 끝값을 구해 큰 쪽에서 작은 쪽을 빼."],
 ["zip과 enumerate", "흩어진 과일 가격표 · 과일값 표가 둘로 찢어졌어. 순서대로 짝을 맞춰 줘. 과일과 가격을 zip으로 짝지어 가격이 5보다 큰 과일 개수를 출력해 줘. enumerate로 순서도 살펴봐.", "fruits = [\"사과\", \"배\", \"귤\"]\nprices = [4, 8, 6]", "2", "pairs = zip(fruits, prices)\nexpensive = [f for f, p in pairs if p > 5]\nprint(len(expensive))", "zip()은 같은 위치를 짝지어요.", "같은 위치끼리 묶고 번호를 붙여."],
 ["lambda·map·filter", "두 배 주문 · 두 배로 만든 반죽 중 기준을 넘긴 것만 골라 줘. 숫자를 두 배로 바꾼 뒤 10보다 큰 결과만 남겨 합계를 출력해 줘.", "numbers = [2, 5, 7, 9]", "32", "doubled = map(lambda x: x * 2, numbers)\nlarge = filter(lambda x: x > 10, doubled)\nprint(sum(large))", "map으로 변환하고 filter로 조건을 골라요.", "변환을 먼저 하고 조건을 검사해."],
 ["함수 결전", "답이 없는 주문기 · 노리턴이 주방의 계산기를 망가뜨렸어! 짝수 주문을 처리할 함수를 만들어 줘. 숫자 리스트를 받아 짝수만 골라 총합을 반환하는 함수를 만들고 출력해 줘.", "numbers = [3, 4, 8, 11, 14]", "26", "def even_total(items):\n    evens = [n for n in items if n % 2 == 0]\n    return sum(evens)\nprint(even_total(numbers))", "함수 안에서 고르고 return으로 돌려줘요.", "짝수만 고른 뒤 함수 밖으로 결과를 돌려줘."]]},
 {name:"모듈과 라이브러리",boss:"대출 연체자 모듈낫파운드",tasks:[
 ["import math", "열람실 개장 · 원형 책상에 놓을 천을 재단해야 해. 원의 반지름이 3일 때 math.pi를 이용해 넓이를 계산하고 round(..., 2)로 소수 둘째 자리까지 출력해 줘.", "radius = 3", "28.27", "import math\nprint(round(math.pi * radius ** 2, 2))", "원의 넓이는 pi × 반지름²이에요.", "원의 넓이는 원주율 곱하기 반지름의 제곱이야."],
 ["제곱근 도구", "바닥 타일 복원 · 도서관 정사각형 타일의 넓이는 144야. 준비된 sqrt로 한 변의 길이를 정수로 출력해 줘.", "number = 144\nfrom math import sqrt", "12", "print(int(sqrt(number)))", "sqrt(number)를 int로 감싸 봐.", "한 변을 두 번 곱하면 넓이야."],
 ["as 별칭", "대출 기록 조사 · 책 대출 기간을 대표할 가운데 값이 필요해. statistics를 st로 준비했어. 중앙값을 출력해 줘.", "values = [3, 7, 9, 15, 20]\nimport statistics as st", "9", "print(st.median(values))", "import statistics as st로 짧게 불러요.", "통계 도구의 별명을 먼저 지어."],
 ["random 시드", "독서왕 추첨 · 같은 번호를 다시 뽑아야 추첨 결과를 검증할 수 있어. random.Random(42)를 만들어 1부터 10까지 난수 두 개를 더해 출력해 줘. 시드를 고정하면 결과를 다시 재현할 수 있어.", "import random", "3", "rng = random.Random(42)\nfirst = rng.randint(1, 10)\nprint(first + rng.randint(1, 10))", "같은 rng에서 두 번 뽑아야 해요.", "같은 출발값으로 추첨기를 만들어."],
 ["datetime", "반납일 계산 · 반납 예정일을 달력에 표시해 줄래? 2026년 1월 2일에서 2026년 1월 9일까지 며칠인지 출력해 줘. 패키지 설치는 Colab 안내의 %pip 셀에서 연습해요.", "from datetime import date", "7", "start = date(2026, 1, 2)\nend = date(2026, 1, 9)\nprint((end - start).days)", "날짜끼리 빼고 .days를 확인해요.", "날짜에 기간을 더해."],
 ["모듈 결전", "연체 도서 회수 · 모듈낫파운드가 책을 쌓아 두고 갔어. 남는 책도 상자에 넣어 줘! math.ceil()로 25개를 한 상자에 6개씩 나눌 때 필요한 상자 수를 출력해 줘.", "items = 25\ncapacity = 6", "5", "import math\nratio = items / capacity\nboxes = math.ceil(ratio)\nprint(boxes)", "나눗셈 결과를 올림해요.", "나머지가 조금이라도 있으면 상자가 더 필요해."]]},
 {name:"파일과 예외",boss:"저장 안 한 유령",tasks:[
 ["파일 쓰기·읽기", "복구팀 서명 · 점검 파일에 우리 팀의 서명을 남겨야 해. 임시 파일에 \"MOMO\"를 쓰고 다시 읽어 글자 수를 출력해 줘. 게임 안의 파일은 이 실행에서만 존재해.", "path = \"/tmp/note.txt\"", "4", "with open(path, \"w\") as file:\n    file.write(\"MOMO\")\nwith open(path) as file:\n    print(len(file.read()))", "with open(...)으로 파일을 닫아 줘요.", "쓰기와 읽기 모드를 나눠."],
 ["with 문", "점검 일지 · 패치가 파일의 줄을 lines에 읽어 뒀어. 복구한 줄 수를 출력해 줘.", "path = \"/tmp/lines.txt\"\nwith open(path, \"w\") as file:\n    file.write(\"봄\\n여름\\n가을\\n\")\nwith open(path) as file:\n    lines = file.readlines()", "3", "print(len(lines))", "lines는 줄마다 한 칸을 차지하는 리스트야.", "파일을 연 동안에 내용을 읽어."],
 ["CSV 수량 합치기", "창고 재고 · 사과, 배, 귤 수량을 CSV에서 qty로 읽어 뒀어. 창고에 남은 총수량을 출력해 줘.", "from io import StringIO\ncsv_text = \"name,qty\\n사과,3\\n배,5\\n귤,2\\n\"\nimport csv\nqty = [int(row[\"qty\"]) for row in csv.DictReader(StringIO(csv_text))]", "10", "print(sum(qty))", "숫자 목록 qty에 sum을 써 봐.", "세 품목의 수를 더해."],
 ["try·except", "손상된 수량표 · 수량 칸에 글자가 들어오면 계산대가 멈춰. 숫자로 바꿀 수 없는 \"없음\"은 0으로 처리하고 7을 더한 값을 출력해 줘.", "raw = \"없음\"", "7", "try:\n    value = int(raw)\nexcept ValueError:\n    value = 0\nprint(value + 7)", "int(raw)가 실패하면 ValueError를 잡아요.", "숫자로 바꾸는 부분만 예외 처리해."],
 ["CSV와 파일", "가격표 복구 · 유령이 가격표를 훼손했어. path의 CSV를 읽어 price 열을 정수로 바꾸고 총액을 출력해 줘.", "path = \"/tmp/prices.csv\"\nwith open(path, \"w\") as file:\n    file.write(\"item,price\\n빵,4\\n우유,6\\n\")", "10", "import csv\nwith open(path) as file:\n    rows = csv.DictReader(file)\n    prices = [int(row[\"price\"]) for row in rows]\nprint(sum(prices))", "DictReader로 행을 읽고 문자열 가격을 정수로 바꿔요.", "쓰는 작업이 끝난 뒤 다시 열어."],
 ["오류 유령 결전", "유령이 남긴 오류 · 유령이 잘못된 값을 섞었어. 멀쩡한 기록만 살려 줘! 잘못된 수량 문자열은 건너뛰고 변환 가능한 값만 더해 출력해 줘.", "raw_values = [\"8\", \"오류\", \"5\", \"12\"]", "25", "total = 0\nfor raw in raw_values:\n    try:\n        total += int(raw)\n    except ValueError:\n        continue\nprint(total)", "한 항목이 잘못돼도 반복을 계속해요.", "한 건이 실패해도 다음 건을 읽어."]]},
 {name:"객체지향 기초",boss:"나를 잊은 셀프봇",tasks:[
 ["클래스와 객체", "로봇 공방 개장 · 동전이 굴러다녀. 동전을 담아 둘 상자를 설계해 줘. CoinBox 클래스를 만들고 코인 9개를 가진 객체의 coins 값을 출력해 줘.", "start = 9", "9", "class CoinBox:\n    def __init__(self, coins):\n        self.coins = coins\nbox = CoinBox(start)\nprint(box.coins)", "__init__에서 self.coins를 저장해요.", "각 상자가 가진 값을 속성으로 보관해."],
 ["메서드 호출", "친구의 배터리 · 로봇 친구가 지쳤어. hero의 heal을 호출해 체력 4를 채우고 hp를 출력해 줘.", "class Hero:\n    def __init__(self):\n        self.hp = 6\n    def heal(self, points):\n        self.hp += points\nhero = Hero()", "10", "hero.heal(4)\nprint(hero.hp)", "객체.메서드(값)으로 호출해요.", "함수 안에서 자기 체력을 바꿔."],
 ["저금통에 입금하기", "로봇 저금통 · 로봇의 저금통 account에 15를 입금하고 잔액 balance를 출력해 줘.", "starting_balance = 20\nclass BankAccount:\n    def __init__(self, balance):\n        self.balance = balance\n    def deposit(self, amount):\n        self.balance += amount\naccount = BankAccount(starting_balance)", "35", "account.deposit(15)\nprint(account.balance)", "account.deposit(금액)을 먼저 호출해.", "저금통 하나의 잔액만 바꿔 봐."],
 ["객체 목록", "발명 대회 심사 · 심사위원 셋의 점수를 모아야 대회를 끝낼 수 있어. 객체 세 개의 score 속성을 읽어 평균을 출력해 줘.", "class Result:\n    def __init__(self, score):\n        self.score = score\nresults = [Result(6), Result(9), Result(12)]", "9", "scores = [r.score for r in results]\nprint(sum(scores) / len(scores))", "각 객체의 .score를 꺼내요.", "객체에서 점수만 꺼내 봐."],
 ["데이터프레임의 메서드", "기록 로봇 · 판다스 로봇에게 표를 정리하는 명령을 내리고 싶어. DataFrame도 객체야. .head() 메서드를 호출해 맨 앞 행의 sales 값을 출력해 줘.", "import pandas as pd\ndf = pd.DataFrame({\"sales\": [17, 23, 29]})", "17", "first = df.head(1)\nsales = first[\"sales\"]\nprint(sales.iloc[0])", "df.head(1)은 첫 행을 반환해요.", "표 뒤에 점을 찍고 표가 가진 기능을 호출해."],
 ["객체 결전", "셀프봇의 기억 · 셀프봇의 기억 장치가 꺼졌어! Counter를 새로 만들고 add로 5와 8을 차례로 더한 뒤 value를 출력해 줘.", "class Counter:\n    def __init__(self):\n        self.value = 0\n    def add(self, amount):\n        self.value += amount", "13", "counter = Counter()\ncounter.add(5)\ncounter.add(8)\nprint(counter.value)", "객체의 상태는 메서드 호출 뒤에도 유지돼요.", "하나의 계수기에 두 번 기록해."]]},
 {name:"EDA 핵심 라이브러리",boss:"결측치 먹는 블랙홀",tasks:[
 ["NumPy 배열·브로드캐스팅", "관측소 개점 · 측정기마다 똑같은 보정이 필요해. 배열 [2, 4, 6]에 3을 각각 더한 뒤 합계를 출력해 줘.", "import numpy as np\nvalues = np.array([2, 4, 6])", "21", "print((values + 3).sum())", "배열 + 3은 각 원소에 3을 더해요.", "모든 칸에 같은 수를 적용해."],
 ["Pandas Series·통계", "이상 매출 발견 · 유난히 큰 관측값 하나 때문에 대표값을 고르기 어려워. Series의 중앙값을 출력해 줘. 리스트와 달리 Series에는 .median() 메서드가 있어.", "import pandas as pd\nscores = pd.Series([3, 8, 12, 15, 22])", "12", "print(scores.median())", "scores.median()을 실행해요.", "크기순으로 놓고 가운데를 찾아."],
 ["첫 이틀의 매출", "첫 주 장부 · 관측소 매점에서 첫 이틀의 평균 매출이 필요해. 미리 읽어 둔 df에서 첫 두 행의 sales 평균을 출력해 줘.", "import pandas as pd\nfrom io import StringIO\nraw = \"day,sales\\nMon,10\\nTue,20\\nWed,50\\n\"\ndf = pd.read_csv(StringIO(raw))", "15", "print(df.head(2)[\"sales\"].mean())", "head(2)에서 sales 열을 골라 mean을 붙여 봐.", "첫 두 행만 평균에 포함해."],
 ["필터링·정렬·groupby", "팀별 조사 · 장터에서 잘 팔린 상품만 뽑아 보고서를 만들자. 매출 10 이상인 행을 골라 팀별 합계를 구해 줘. 그중 A팀의 합계를 출력하면 돼. sort_values()로 정렬도 살펴봐.", "import pandas as pd\ndf = pd.DataFrame({\"team\": [\"A\", \"B\", \"A\", \"A\"], \"sales\": [7, 11, 12, 14]})", "26", "filtered = df[df[\"sales\"] >= 10]\ntotals = filtered.groupby(\"team\")[\"sales\"].sum()\nprint(totals.loc[\"A\"])", "먼저 df[조건]으로 고른 뒤 groupby(\"team\")으로 팀별로 묶어요.", "행을 거르고 모둠별로 계산해."],
 ["결측치·병합", "빠진 수당 · 보너스 명단 일부가 사라졌어. 매출 장부와 맞춰 줘. 매출표와 보너스표를 merge하고 결측 보너스를 0으로 채운 뒤 합계를 출력해 줘.", "import pandas as pd\nsales = pd.DataFrame({\"id\": [1, 2, 3], \"amount\": [10, 20, 30]})\nbonus = pd.DataFrame({\"id\": [1, 3], \"extra\": [2, 5]})", "67", "merged = sales.merge(bonus, on=\"id\", how=\"left\")\nextra = merged[\"extra\"].fillna(0)\ntotal = merged[\"amount\"] + extra\nprint(total.sum())", "left merge 뒤 fillna(0)으로 빈 보너스를 채워요.", "공통 열을 찾고 빈칸 처리 규칙을 정해."],
 ["시각화·EDA 결전", "블랙홀의 보고서 · 블랙홀이 매점 보고서를 삼켰어! df의 열 정보와 기술 통계를 확인하고 day별 sales 막대그래프를 그려 줘. 마지막 줄에 평균 매출을 출력해 줘.", "import pandas as pd\nimport matplotlib.pyplot as plt\ndf = pd.DataFrame({\"day\": [\"Mon\", \"Tue\", \"Wed\"], \"sales\": [10, 20, 30]})", "20", "df.info()\nprint(df.describe())\ndf.plot.bar(x=\"day\", y=\"sales\")\naverage = df[\"sales\"].mean()\nprint(average)", "그래프를 그린 뒤 마지막에 평균을 print()로 출력해요.", "같은 매출 자료로 그림과 숫자를 만들어."]]}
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
const {weldSource,weldTarget,weldSplit}=typeof module!=='undefined'?require('./weld.js'):weldLab;
curriculumChapters.push({name:'데이터 준비',boss:routes[8][6],tasks:[
 ["관측값 세기", "온실 조사 · 온실에 화분을 몇 개 들여놓을까? 한 행이 꽃 한 송이야. 꽃이 몇 송이인지 출력해 줘.", "import pandas as pd\ndf = pd.DataFrame({\"키\":[3,5,7,9],\"잎\":[2,4,3,5],\"품종\":[0,0,1,1]})", "4", "print(df.shape[0])", "shape의 첫 숫자는 행 개수야.", "한 행이 한 송이야. 열과 구별해."],
 ["특성과 정답 분리", "품종표 봉인 · 칩이가 품종을 제외해 X를 준비했어. 온실의 센서 열이 몇 개인지 출력해 줘.", "import pandas as pd\ndf = pd.DataFrame({\"키\":[3,5,7],\"잎\":[2,4,3],\"품종\":[0,0,1]})\nX = df.drop(columns=[\"품종\"])", "2", "print(X.shape[1])", "shape에서 두 번째 값은 열 개수야.", "예측할 대상을 입력에서 빼."],
 ["사라진 키", "비어 있는 키 기록 · 센서가 한 번 멈춰 꽃의 키가 비었어. 학습용 꽃 키에서 빈칸을 중앙값으로 채우고 합계를 출력해 줘.", "import pandas as pd\nh = pd.Series([2,None,6,10])", "24", "print(h.fillna(h.median()).sum())", "median()은 정렬했을 때 가운데 값이야.", "빈칸을 제외한 가운데 값으로 채워."],
 ["시험지 따로 두기", "시험지 분리 · 연습용 꽃과 시험용 꽃이 뒤섞였어. 20개 중 25%를 시험용으로 분리하고 학습용 개수를 출력해 줘.", "from sklearn.model_selection import train_test_split\nX = [[i] for i in range(20)]", "15", "train, test = train_test_split(X, test_size=0.25, random_state=7)\nprint(len(train))", "test_size는 시험 데이터의 비율이야. random_state로 추첨을 재현해.", "시험용을 떼어 내고 남은 수를 구해."],
 ["단위를 맞춰요", "측정 단위 통일 · 같은 눈금으로 비교하도록 자의 기준을 정해 줘. StandardScaler를 train에 맞춘 뒤 학습한 평균을 출력해 줘.", "from sklearn.preprocessing import StandardScaler\ntrain = [[2],[4],[6],[8]]", "5", "scaler = StandardScaler()\nscaler.fit(train)\nprint(scaler.mean_[0])", "fit으로 기준을 구해. mean_[0]은 첫 열의 평균이야.", "학습 자료의 한가운데가 기준이야."],
 ["시험지 유출을 막아라", "누수범의 함정 · 누수범이 시험지를 훔쳐봤어! 연습 기록만 사용해 기준을 다시 세워 줘. train으로만 표준화 기준을 학습해. test의 첫 값을 변환해 출력하면 누수범의 방패가 풀려.", "from sklearn.preprocessing import StandardScaler\ntrain = [[2],[6]]\ntest = [[10]]", "3", "scaler = StandardScaler()\nscaler.fit(train)\nscaled = scaler.transform(test)\nprint(scaled[0, 0])", "시험 데이터에는 transform만 써. 학습 평균을 빼고 학습 표준편차로 나눠.", "훈련 평균과 표준편차를 시험 값에 그대로 써."]]}, {name:'KNN',boss:routes[9][6],tasks:[
 ["검사표 첫 장", "검사 의뢰 · 탐정 니어야. 용접 파이프 검사표가 도착했어! weld의 첫 다섯 행을 꺼내서 몇 행인지 출력해 줘.", weldSource, "5", "print(len(weld.head()))", "head()는 앞 5행을, shape[0]은 행 수를 알려 줘.", "한 행은 센서를 한 번 읽은 기록이야."],
 ["두 번 찍힌 기록", "중복 의심 · 검사표를 두 번 붙였다는 제보가 왔어. weld에서 모든 열이 같은 중복 행 수를 출력해 줘.", weldSource, "0", "print(weld.duplicated().sum())", "duplicated()는 중복된 행을 True로 표시해. sum()으로 세어 봐.", "같은 파이프도 측정값이 다르면 중복이 아니야."],
 ["거꾸로 켜진 경보", "불량 표식 · 불량 경보의 숫자가 반대로 연결됐어. FIN_JGMT가 0이면 불량 1, 나머지는 양품 0인 y를 만들고 불량 기록 수를 출력해 줘.", weldSource, "40", "y = (weld[\"FIN_JGMT\"] == 0).astype(int)\nprint(y.sum())", "조건식을 괄호로 묶어 .astype(int)를 붙여. y.sum()으로 불량을 세어.", "원래 판정이 0인 행을 True로 표시하면 돼."],
 ["세 개의 검사함", "검사함 봉인 · 니어가 불량 표시 y를 준비했어. 센서 다섯 열만 X에 담고 행을 훈련 80%, 검증 10%, 테스트 10%로 나눠 줘. 두 번 모두 random_state=42로 두고 세 행 수를 공백으로 구분해 한 줄에 출력해 줘.", weldTarget, "160 20 20", "X = weld[sensors]\nX_train, X_temp, y_train, y_temp = train_test_split(X, y, test_size=0.2, random_state=42)\nX_val, X_test, y_val, y_test = train_test_split(X_temp, y_temp, test_size=0.5, random_state=42)\nprint(len(X_train), len(X_val), len(X_test))", "train_test_split은 X 두 묶음 다음에 y 두 묶음을 돌려줘. test_size는 먼저 0.2, 남은 묶음에서 0.5야.", "파이프 번호와 최종 판정은 X에 넣지 않아. 먼저 훈련분을 떼고 나머지를 반으로 나눠."],
 ["전부 양품이라는 착각", "검사장과의 내기 · 검사장이 전부 양품으로 찍어도 충분하대. K=5로 훈련하고 검증 예측을 val_pred에 담아 비교해 줘. 검증 정확도(%), 예측 불량 수, 실제 불량 수, 전부 양품일 때 정확도(%)를 공백으로 출력해 줘. 퍼센트는 정수로 반올림해.", weldSplit, "80 3 5 75", "kn = KNeighborsClassifier(n_neighbors=5)\nkn.fit(X_train, y_train)\nval_pred = kn.predict(X_val)\naccuracy = accuracy_score(y_val, val_pred)\nbaseline = (y_val == 0).mean()\nprint(round(accuracy * 100), val_pred.sum(), y_val.sum(), round(baseline * 100))", "kn.fit(X_train, y_train) 후 kn.predict(X_val)을 사용해. accuracy_score와 양품 비율에 각각 100을 곱해 반올림해.", "불량은 1이라서 합계가 불량 수야. 전부 양품이라고 찍으면 실제 양품 비율만큼 맞아."],
 ["이웃왕의 최종 검사", "이웃왕의 최종 판정 · 이웃왕이 사람을 많이 부를수록 좋다고 우겨! K를 1, 5, 15, 51로 바꿔 검증 정확도와 예측 불량 수를 표로 비교해 줘. 검증 1위 best_k로 훈련한 뒤 테스트는 한 번만 해. 마지막 줄에 K, 테스트 정확도(정수 %), 예측 불량 수, 실제 불량 수를 공백으로 출력해 줘.", weldSplit, "15 70 1 7", "results = []\nfor k in [1, 5, 15, 51]:\n    kn = KNeighborsClassifier(n_neighbors=k)\n    kn.fit(X_train, y_train)\n    val_pred = kn.predict(X_val)\n    results.append([k, accuracy_score(y_val, val_pred), val_pred.sum()])\ntable = pd.DataFrame(results, columns=[\"K\", \"accuracy\", \"defects\"])\nprint(table)\nbest_k = int(table.loc[table[\"accuracy\"].idxmax(), \"K\"])\nkn = KNeighborsClassifier(n_neighbors=best_k)\nkn.fit(X_train, y_train)\ntest_pred = kn.predict(X_test)\nprint(best_k, round(accuracy_score(y_test, test_pred) * 100), test_pred.sum(), y_test.sum())", "각 K의 검증 결과를 리스트에 쌓아 표를 만들어. idxmax()로 최고 정확도 행을 찾아 K를 정하고 X_test를 예측해.", "검증 세트로 이웃 수를 고르고 마지막에만 봉인한 테스트 세트를 열어. 같은 파이프가 섞여 있으니 새 파이프에 대한 성능은 아니야."]]});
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
 '이웃사촌 골목|중복 탐지소|불량 신호등|분할 작업장|검증 관제탑|최종 검사장|참견쟁이 이웃왕|이웃 판별사'
].forEach((line,i)=>{routes[i]=[...line.split('|'),festivals[i].title];curriculumChapters[i].boss=routes[i][6]});
trails[9][3][0][0]-=70;trails[9][4][0][0]-=105;
const upperLessons=[
[["예측의 언덕", "기울기 방앗간", "절편 화덕", "두 재료 공방", "잔차 오솔길", "직선 제빵소", "직선 집착광", "회귀 제빵사"], "선형·다중회귀", "제빵사 밀키", "식빵이", "빵 수요 예측", [
 ["내일의 빵", "빵집 예보 · 손님 여섯 명이 온대. 빵이 모자라지 않게 도와줘! X와 y로 m을 학습하고 6명일 때 예상 판매량을 반올림해 출력해 줘.", "from sklearn.linear_model import LinearRegression\nX = [[1],[2],[3],[4]]  # 손님 수\ny = [5,8,11,14]  # 빵 판매량\nm = LinearRegression()\nA = [[0,0],[1,0],[0,1],[1,1]]  # 손님, 예약\nb = [2,5,7,10]", "20", "m.fit(X,y)\nprint(round(m.predict([[6]])[0]))", "fit으로 규칙을 익히고 predict에 [[6]]을 넣어."],
 ["한 명의 몫", "추가 주문 · 단체 손님이 한 명 늘었어. 손님 한 명당 늘어나는 빵 수를 반올림해 출력해 줘.", "from sklearn.linear_model import LinearRegression\nX = [[1],[2],[3],[4]]  # 손님 수\ny = [5,8,11,14]  # 빵 판매량\nm = LinearRegression()\nA = [[0,0],[1,0],[0,1],[1,1]]  # 손님, 예약\nb = [2,5,7,10]\nm.fit(X, y)", "3", "print(round(m.coef_[0]))", "기울기는 coef_의 첫 값이야."],
 ["빈 가게의 주문", "새벽 예약 · 문을 열기 전에도 예약이 있어. 손님이 0명일 때 예측값인 절편을 반올림해 출력해 줘.", "from sklearn.linear_model import LinearRegression\nX = [[1],[2],[3],[4]]  # 손님 수\ny = [5,8,11,14]  # 빵 판매량\nm = LinearRegression()\nA = [[0,0],[1,0],[0,1],[1,1]]  # 손님, 예약\nb = [2,5,7,10]\nm.fit(X, y)", "2", "print(round(m.intercept_))", "intercept_는 입력이 모두 0일 때의 값이야."],
 ["예약의 무게", "예약 장부 · 예약과 현장 판매를 구분해야 해. A와 b로 학습한 두 번째 계수를 반올림해 출력해 줘.", "from sklearn.linear_model import LinearRegression\nX = [[1],[2],[3],[4]]  # 손님 수\ny = [5,8,11,14]  # 빵 판매량\nm = LinearRegression()\nA = [[0,0],[1,0],[0,1],[1,1]]  # 손님, 예약\nb = [2,5,7,10]", "5", "m.fit(A, b)\nweights = m.coef_\nprint(round(weights[1]))", "두 번째 열의 인덱스는 1이야."],
 ["남는 빵", "남은 빵의 단서 · 손님 5명에게 실제로 19개를 팔았어. 실제 판매량에서 X와 y로 예측한 값을 빼고 반올림해 출력해 줘.", "from sklearn.linear_model import LinearRegression\nX = [[1],[2],[3],[4]]  # 손님 수\ny = [5,8,11,14]  # 빵 판매량\nm = LinearRegression()\nA = [[0,0],[1,0],[0,1],[1,1]]  # 손님, 예약\nb = [2,5,7,10]", "2", "m.fit(X, y)\nprediction = m.predict([[5]])[0]\nerror = 19 - prediction\nprint(round(error))", "잔차는 실제 값에서 예측값을 뺀 값이야."],
 ["두 주문의 결전", "직선 집착광의 도전 · 직선 집착광이 예약 장부를 무시했어! A와 b로 다중회귀를 학습해 손님 2명과 예약 3건의 예상 판매량을 반올림해 출력해 줘.", "from sklearn.linear_model import LinearRegression\nX = [[1],[2],[3],[4]]  # 손님 수\ny = [5,8,11,14]  # 빵 판매량\nm = LinearRegression()\nA = [[0,0],[1,0],[0,1],[1,1]]  # 손님, 예약\nb = [2,5,7,10]", "23", "model = LinearRegression()\nmodel.fit(A, b)\norder = [[2, 3]]\nforecast = model.predict(order)\nprint(round(forecast[0]))", "입력 순서는 손님, 예약이야. 한 행에 두 값을 넣어."]]],
[["확률의 갈림길", "확률 매표소", "경계선 나루", "신호등 거리", "문턱 계단", "확률 거래소", "확률 장사꾼", "확률 감별사"], "로지스틱 회귀", "역무원 로지", "표돌이", "통과 확률", [
 ["승차 판정", "첫 승객 · 점수 2인 손님이 기다려. 통과 여부를 0 또는 1로 출력해 줘.", "from sklearn.linear_model import LogisticRegression\nX = [[-3],[-2],[-1],[1],[2],[3]]\ny = [0,0,0,1,1,1]\ntest = [[-2],[2],[3]]\n# 1은 통과, 0은 대기\nm = LogisticRegression().fit(X,y)", "1", "print(m.predict([[2]])[0])", "분류 결과는 predict로 얻어."],
 ["확률표 읽기", "확률표 복구 · 개찰기에서 확률표 probs가 나왔어. 표의 열 수를 출력해 줘.", "from sklearn.linear_model import LogisticRegression\nX = [[-3],[-2],[-1],[1],[2],[3]]\ny = [0,0,0,1,1,1]\ntest = [[-2],[2],[3]]\n# 1은 통과, 0은 대기\nm = LogisticRegression().fit(X,y)\nprobs = m.predict_proba(test)", "2", "print(probs.shape[1])", "shape[1]은 열 수야."],
 ["갈림길 한가운데", "경계의 승객 · 점수 0인 손님이 승차할 확률을 알려 줘. probs의 첫 행에서 1번 열을 읽고 정수 퍼센트로 반올림해 줘.", "from sklearn.linear_model import LogisticRegression\nX = [[-3],[-2],[-1],[1],[2],[3]]\ny = [0,0,0,1,1,1]\ntest = [[-2],[2],[3]]\n# 1은 통과, 0은 대기\nm = LogisticRegression().fit(X,y)\nprobs = m.predict_proba([[0]])", "50", "print(round(probs[0, 1] * 100))", "첫 행의 1번 열을 읽어."],
 ["대기 인원", "대기석 집계 · 대기실 의자를 준비해야 해. test에서 대기로 예측한 수를 출력해 줘.", "from sklearn.linear_model import LogisticRegression\nX = [[-3],[-2],[-1],[1],[2],[3]]\ny = [0,0,0,1,1,1]\ntest = [[-2],[2],[3]]\n# 1은 통과, 0은 대기\nm = LogisticRegression().fit(X,y)", "1", "prediction = m.predict(test)\nprint(sum(prediction == 0))", "0인 결과를 세어 봐."],
 ["엄격한 검표", "엄격한 검표 · 통과 확률이 50%를 넘어야 문이 열려. test 중 통과할 인원수를 출력해 줘.", "from sklearn.linear_model import LogisticRegression\nX = [[-3],[-2],[-1],[1],[2],[3]]\ny = [0,0,0,1,1,1]\ntest = [[-2],[2],[3]]\n# 1은 통과, 0은 대기\nm = LogisticRegression().fit(X,y)", "2", "probs = m.predict_proba(test)\npassed = probs[:, 1] > 0.5\nprint(passed.sum())", "모든 행의 두 번째 열을 비교해."],
 ["장사꾼의 거짓말", "확률 장사꾼의 속임수 · 장사꾼이 모든 손님이 통과한다고 했어. test의 실제 결과 [0,1,0]과 예측을 비교한 정확도를 백분율로 반올림해 출력해 줘.", "from sklearn.linear_model import LogisticRegression\nX = [[-3],[-2],[-1],[1],[2],[3]]\ny = [0,0,0,1,1,1]\ntest = [[-2],[2],[3]]\n# 1은 통과, 0은 대기\nm = LogisticRegression().fit(X,y)", "67", "actual = [0, 1, 0]\npredicted = m.predict(test)\ncorrect = predicted == actual\nprint(round(correct.mean() * 100))", "score는 정답을 맞힌 비율이야."]]],
[["결정의 숲", "뿌리 갈림길", "잎사귀 초소", "분기 바위", "가지치기 언덕", "나무정령의 뜰", "우유부단 나무정령", "분기의 달인"], "의사결정나무", "숲지기 트리", "가지콩", "나무의 깊이", [
 ["꽃길 표지판", "숲길 실종 사건 · 숲길 3번 표지가 사라졌어. 3번의 예측 번호를 출력해 줘.", "from sklearn.tree import DecisionTreeClassifier\nX = [[1],[2],[3],[4],[5],[6]]\ny = [0,0,1,1,0,0]  # 1은 꽃길\nm = DecisionTreeClassifier(random_state=7).fit(X,y)", "1", "print(m.predict([[3]])[0])", "predict에 [[3]]을 넣어."],
 ["뿌리의 질문", "첫 갈림길 · 첫 갈림길에 선을 그어야 해. 첫 분기 기준값을 출력해 줘.", "from sklearn.tree import DecisionTreeClassifier\nX = [[1],[2],[3],[4],[5],[6]]\ny = [0,0,1,1,0,0]  # 1은 꽃길\nm = DecisionTreeClassifier(random_state=7).fit(X,y)", "2.5", "print(m.tree_.threshold[0])", "루트 노드는 0번이야."],
 ["도착지 개수", "출구 조사 · 길 끝마다 의자를 둘 거야. 잎 노드 수를 출력해 줘.", "from sklearn.tree import DecisionTreeClassifier\nX = [[1],[2],[3],[4],[5],[6]]\ny = [0,0,1,1,0,0]  # 1은 꽃길\nm = DecisionTreeClassifier(random_state=7).fit(X,y)", "3", "print(m.get_n_leaves())", "잎은 더 나뉘지 않는 노드야."],
 ["숲의 깊이", "최장 경로 · 가장 긴 길에 랜턴이 필요해. 나무 깊이를 출력해 줘.", "from sklearn.tree import DecisionTreeClassifier\nX = [[1],[2],[3],[4],[5],[6]]\ny = [0,0,1,1,0,0]  # 1은 꽃길\nm = DecisionTreeClassifier(random_state=7).fit(X,y)", "2", "depth = m.get_depth()\nprint(depth)", "뿌리에서 가장 먼 잎까지의 분기 수야."],
 ["한 번만 선택", "긴급 대피로 · 초보자용 산책로를 만들자. 깊이 1로 제한한 나무의 잎 수를 출력해 줘.", "from sklearn.tree import DecisionTreeClassifier\nX = [[1],[2],[3],[4],[5],[6]]\ny = [0,0,1,1,0,0]  # 1은 꽃길\nm = DecisionTreeClassifier(random_state=7).fit(X,y)", "2", "tree = DecisionTreeClassifier(max_depth=1)\ntree.fit(X, y)\nprint(tree.get_n_leaves())", "max_depth로 제한해."],
 ["정령의 결정", "나무정령의 미로 · 정령은 몇 번까지 갈라질지 못 정했어. 깊이 1, 2, 3 중 X에서 처음 100%를 맞히는 깊이를 출력해 줘.", "from sklearn.tree import DecisionTreeClassifier\nX = [[1],[2],[3],[4],[5],[6]]\ny = [0,0,1,1,0,0]  # 1은 꽃길\nm = DecisionTreeClassifier(random_state=7).fit(X,y)", "2", "for depth in [1, 2, 3]:\n    tree = DecisionTreeClassifier(max_depth=depth, random_state=7)\n    tree.fit(X, y)\n    if tree.score(X, y) == 1:\n        print(depth)\n        break", "각 깊이로 훈련한 뒤 score가 1인 최소 깊이를 찾아."]]],
[["랜덤포레스트 정글", "묘목 양성장", "투표 덩굴길", "확률 폭포", "특성 전망대", "정글 의회", "다수결 독재자", "앙상블 지휘자"], "앙상블·랜덤포레스트", "정글 대장 포레", "숲방울", "나무들의 투표", [
 ["숲의 대표단", "정글 회의 · 회의에 나온 나무를 세야 해. 학습된 나무 수를 출력해 줘.", "from sklearn.ensemble import RandomForestClassifier\nX = [[-3],[-2],[-1],[1],[2],[3]]\ny = [0,0,0,1,1,1]\ntest = [[-2],[2],[3]]\n# 1은 안전, 0은 위험\nm = RandomForestClassifier(n_estimators=5, bootstrap=False, random_state=7).fit(X,y)", "5", "print(len(m.estimators_))", "estimators_는 나무 목록이야."],
 ["묘목 늘리기", "추가 대표 · 다음 회의에 동원할 forest를 준비했어. 설정된 나무 수를 출력해 줘.", "from sklearn.ensemble import RandomForestClassifier\nX = [[-3],[-2],[-1],[1],[2],[3]]\ny = [0,0,0,1,1,1]\ntest = [[-2],[2],[3]]\n# 1은 안전, 0은 위험\nm = RandomForestClassifier(n_estimators=5, bootstrap=False, random_state=7).fit(X,y)\nforest = RandomForestClassifier(n_estimators=7)", "7", "print(forest.n_estimators)", "학습 전 설정값은 n_estimators에서 읽어."],
 ["정글의 판정", "첫 판정 · 2번 다리를 건너도 될까? 입력 2의 예측값을 출력해 줘.", "from sklearn.ensemble import RandomForestClassifier\nX = [[-3],[-2],[-1],[1],[2],[3]]\ny = [0,0,0,1,1,1]\ntest = [[-2],[2],[3]]\n# 1은 안전, 0은 위험\nm = RandomForestClassifier(n_estimators=5, bootstrap=False, random_state=7).fit(X,y)", "1", "print(m.predict([[2]])[0])", "여러 나무가 함께 분류해."],
 ["폭포의 안전도", "폭포 통과 · 안전할 확률을 알려 줘. 입력 2의 안전 확률을 백분율로 반올림해 출력해 줘.", "from sklearn.ensemble import RandomForestClassifier\nX = [[-3],[-2],[-1],[1],[2],[3]]\ny = [0,0,0,1,1,1]\ntest = [[-2],[2],[3]]\n# 1은 안전, 0은 위험\nm = RandomForestClassifier(n_estimators=5, bootstrap=False, random_state=7).fit(X,y)", "100", "probs = m.predict_proba([[2]])\nprint(round(probs[0, 1] * 100))", "각 나무의 클래스 확률을 평균해."],
 ["길잡이의 기준", "결정적 단서 · 어떤 단서가 가장 중요할까? 특성 중요도가 가장 높은 열 번호를 출력해 줘.", "from sklearn.ensemble import RandomForestClassifier\nX = [[-3],[-2],[-1],[1],[2],[3]]\ny = [0,0,0,1,1,1]\ntest = [[-2],[2],[3]]\n# 1은 안전, 0은 위험\nm = RandomForestClassifier(n_estimators=5, bootstrap=False, random_state=7).fit(X,y)", "0", "weights = m.feature_importances_\nindex = weights.argmax()\nprint(index)", "argmax는 최댓값 위치야."],
 ["의회의 재검표", "독재자의 재검표 · 독재자가 안전표를 숨겼어. 입력 2를 안전으로 예측한 개별 나무 수를 출력해 줘.", "from sklearn.ensemble import RandomForestClassifier\nX = [[-3],[-2],[-1],[1],[2],[3]]\ny = [0,0,0,1,1,1]\ntest = [[-2],[2],[3]]\n# 1은 안전, 0은 위험\nm = RandomForestClassifier(n_estimators=5, bootstrap=False, random_state=7).fit(X,y)", "5", "votes = []\nfor tree in m.estimators_:\n    votes.append(tree.predict([[2]])[0])\nprint(sum(votes))", "나무를 하나씩 꺼내 예측한 뒤 참인 개수를 세어."]]],
[["군집의 섬", "중심점 해변", "무리 나루", "산포 동굴", "팔꿈치 절벽", "슬라임 군도", "무리짓는 슬라임", "군집 항해사"], "K-Means·엘보우", "항해사 클러", "말랑이", "군집과 거리", [
 ["섬의 무리", "표류한 슬라임 · 슬라임들의 집을 지어야 해. 서로 다른 군집 수를 출력해 줘.", "from sklearn.cluster import KMeans\nX = [[0.],[1.],[2.],[10.],[11.],[12.]]\ndef cluster(k):\n    return KMeans(n_clusters=k,n_init=3,random_state=7).fit(X)\nm = cluster(2)", "2", "print(len(set(m.labels_)))", "labels_에 각 슬라임의 군집 번호가 있어."],
 ["서쪽 등대", "서쪽 등대 · 왼쪽 무리 중심에 등대를 세우자. 가장 작은 중심 좌표를 반올림해 출력해 줘.", "from sklearn.cluster import KMeans\nX = [[0.],[1.],[2.],[10.],[11.],[12.]]\ndef cluster(k):\n    return KMeans(n_clusters=k,n_init=3,random_state=7).fit(X)\nm = cluster(2)", "1", "print(round(m.cluster_centers_.min()))", "군집 번호 순서는 위치 순서와 다를 수 있어."],
 ["같은 배", "구조선 배정 · 0과 2의 슬라임이 함께 갈 수 있을까? 같은 군집이면 1 아니면 0을 출력해 줘.", "from sklearn.cluster import KMeans\nX = [[0.],[1.],[2.],[10.],[11.],[12.]]\ndef cluster(k):\n    return KMeans(n_clusters=k,n_init=3,random_state=7).fit(X)\nm = cluster(2)", "1", "print(int(m.labels_[0]==m.labels_[2]))", "두 라벨을 비교해."],
 ["흩어진 발자국", "흩어진 발자국 · 집에서 얼마나 멀리 갔는지 알고 싶어. 중심까지 거리 제곱의 합을 반올림해 출력해 줘.", "from sklearn.cluster import KMeans\nX = [[0.],[1.],[2.],[10.],[11.],[12.]]\ndef cluster(k):\n    return KMeans(n_clusters=k,n_init=3,random_state=7).fit(X)\nm = cluster(2)", "4", "distance = m.inertia_\nprint(round(distance))", "inertia_가 작으면 군집 안에서 더 가까워."],
 ["팔꿈치 찾기", "등대 추가 · 섬을 늘리면 이동 거리가 얼마나 줄까? K를 1에서 2로 늘릴 때 줄어든 관성 값을 반올림해 출력해 줘.", "from sklearn.cluster import KMeans\nX = [[0.],[1.],[2.],[10.],[11.],[12.]]\ndef cluster(k):\n    return KMeans(n_clusters=k,n_init=3,random_state=7).fit(X)\nm = cluster(2)", "150", "one = cluster(1).inertia_\ntwo = cluster(2).inertia_\nprint(round(one - two))", "이전 값에서 새 값을 빼."],
 ["슬라임의 이사", "슬라임의 이사 · 무리가 너무 흩어져 이사해야 해. K가 1, 2, 3일 때 관성이 처음 5 미만이 되는 K를 출력해 줘.", "from sklearn.cluster import KMeans\nX = [[0.],[1.],[2.],[10.],[11.],[12.]]\ndef cluster(k):\n    return KMeans(n_clusters=k,n_init=3,random_state=7).fit(X)\nm = cluster(2)", "2", "for k in [1, 2, 3]:\n    model = cluster(k)\n    if model.inertia_ < 5:\n        print(k)\n        break", "감소 폭이 꺾이는 곳을 보는 것이 엘보우야. 이번엔 기준값도 주어졌어."]]],
[["모델 평가 연구소", "정밀도 현미경실", "재현율 구조대", "조화평균 다리", "혼동행렬 금고", "최종 검증실", "과적합 박사", "평가 연구원"], "모델 평가", "연구원 에프원", "체크린", "오답 진단", [
 ["정확도 검사", "조난 신호 · 경보기가 얼마나 잘 맞혔는지 알려 줘. 정확도를 백분율로 반올림해 출력해 줘.", "from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, confusion_matrix\ny = [1,1,1,1,0,0,0,0] # 1은 구조 필요\np = [1,1,0,0,1,0,0,0] # 경보기 예측\ncm = confusion_matrix(y,p)", "62", "print(round(accuracy_score(y,p)*100))", "맞힌 개수를 전체로 나눠."],
 ["헛걸음 줄이기", "헛걸음 조사 · 출동한 곳 중 실제 구조 비율이 궁금해. 정밀도를 백분율로 반올림해 출력해 줘.", "from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, confusion_matrix\ny = [1,1,1,1,0,0,0,0] # 1은 구조 필요\np = [1,1,0,0,1,0,0,0] # 경보기 예측\ncm = confusion_matrix(y,p)", "67", "print(round(precision_score(y,p)*100))", "예측이 1인 경우만 분모에 넣어."],
 ["놓친 구조 신호", "누락된 구조 요청 · 구조 요청을 얼마나 찾았을까? 재현율을 백분율로 반올림해 출력해 줘.", "from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, confusion_matrix\ny = [1,1,1,1,0,0,0,0] # 1은 구조 필요\np = [1,1,0,0,1,0,0,0] # 경보기 예측\ncm = confusion_matrix(y,p)", "50", "print(round(recall_score(y,p)*100))", "실제가 1인 경우가 분모야."],
 ["두 지표의 균형", "두 기준의 균형 · 출동 낭비와 구조 실패를 함께 줄이자. F1을 백분율로 반올림해 출력해 줘.", "from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, confusion_matrix\ny = [1,1,1,1,0,0,0,0] # 1은 구조 필요\np = [1,1,0,0,1,0,0,0] # 경보기 예측\ncm = confusion_matrix(y,p)", "57", "score = f1_score(y, p)\nprint(round(score * 100))", "F1은 정밀도와 재현율의 조화평균이야."],
 ["혼동행렬 열쇠", "재수색 · 구조대가 놓친 신호를 찾아 줘. y와 p로 혼동행렬을 만들고 실제 1인데 예측 0인 건수를 출력해 줘.", "from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, confusion_matrix\ny = [1,1,1,1,0,0,0,0] # 1은 구조 필요\np = [1,1,0,0,1,0,0,0] # 경보기 예측", "2", "matrix = confusion_matrix(y, p)\nmissed = matrix[1, 0]\nprint(missed)", "행은 실제 값, 열은 예측값이야."],
 ["박사의 성적표", "박사의 부풀린 성적 · 박사가 훈련 정확도 100%만 보여 줬어. 100에서 검증 정확도 백분율을 뺀 차이를 반올림해 출력해 줘.", "from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, confusion_matrix\ny = [1,1,1,1,0,0,0,0] # 1은 구조 필요\np = [1,1,0,0,1,0,0,0] # 경보기 예측\ncm = confusion_matrix(y,p)", "38", "train = 100\nvalidation = accuracy_score(y, p) * 100\ngap = train - validation\nprint(round(gap))", "훈련과 검증의 격차가 크면 과적합을 의심해."]]],
[["하이퍼파라미터 성채", "교차검증 다리", "후보 조합실", "격자 탐색탑", "최적 설정 금고", "최종 튜닝실", "튜닝에 미친 과학자", "모델 조율사"], "교차검증·GridSearchCV", "조율사 그리드", "다이얼", "탐색 비용", [
 ["깊이 후보", "성문 암호 · 성문을 열려면 깊이 설정을 확인해야 해. max_depth 후보 개수를 출력해 줘.", "from sklearn.model_selection import GridSearchCV, ParameterGrid, cross_val_score\nfrom sklearn.tree import DecisionTreeClassifier\nX = [[i] for i in range(12)]\ny = [0]*6 + [1]*6\ntree = DecisionTreeClassifier(random_state=7)\ngrid = {\"max_depth\":[1,2,3], \"min_samples_leaf\":[1,2]}\nsearch = GridSearchCV(tree,grid,cv=3,n_jobs=1)", "3", "print(len(grid[\"max_depth\"]))", "딕셔너리 키로 목록을 읽어."],
 ["검증 다리", "검증 다리 · 검증 다리를 세 팀이 건넜어. cross_val_score 결과인 scores에 점수가 몇 개 있는지 출력해 줘.", "from sklearn.model_selection import GridSearchCV, ParameterGrid, cross_val_score\nfrom sklearn.tree import DecisionTreeClassifier\nX = [[i] for i in range(12)]\ny = [0]*6 + [1]*6\ntree = DecisionTreeClassifier(random_state=7)\ngrid = {\"max_depth\":[1,2,3], \"min_samples_leaf\":[1,2]}\nsearch = GridSearchCV(tree,grid,cv=3,n_jobs=1)\nscores = cross_val_score(tree, X, y, cv=3)", "3", "print(len(scores))", "점수가 담긴 배열에 len을 써 봐."],
 ["조합의 방", "조합의 방 · 실험용 책상 수가 필요해. ParameterGrid로 전체 조합 수를 출력해 줘.", "from sklearn.model_selection import GridSearchCV, ParameterGrid, cross_val_score\nfrom sklearn.tree import DecisionTreeClassifier\nX = [[i] for i in range(12)]\ny = [0]*6 + [1]*6\ntree = DecisionTreeClassifier(random_state=7)\ngrid = {\"max_depth\":[1,2,3], \"min_samples_leaf\":[1,2]}\nsearch = GridSearchCV(tree,grid,cv=3,n_jobs=1)", "6", "print(len(ParameterGrid(grid)))", "서로 다른 두 설정의 후보 수를 곱해."],
 ["탐색 비용", "전력 예산 · 모든 조합을 세 번씩 검사해야 해. 최종 재학습을 제외한 훈련 횟수를 출력해 줘.", "from sklearn.model_selection import GridSearchCV, ParameterGrid, cross_val_score\nfrom sklearn.tree import DecisionTreeClassifier\nX = [[i] for i in range(12)]\ny = [0]*6 + [1]*6\ntree = DecisionTreeClassifier(random_state=7)\ngrid = {\"max_depth\":[1,2,3], \"min_samples_leaf\":[1,2]}\nsearch = GridSearchCV(tree,grid,cv=3,n_jobs=1)", "18", "combinations = len(ParameterGrid(grid))\nprint(combinations * search.cv)", "조합 수에 분할 수를 곱해."],
 ["첫 번째 최적 설정", "열쇠 선택 · 가장 좋은 나무를 골라 줘. search를 학습한 뒤 best_params_의 max_depth를 출력해 줘.", "from sklearn.model_selection import GridSearchCV, ParameterGrid, cross_val_score\nfrom sklearn.tree import DecisionTreeClassifier\nX = [[i] for i in range(12)]\ny = [0]*6 + [1]*6\ntree = DecisionTreeClassifier(random_state=7)\ngrid = {\"max_depth\":[1,2,3], \"min_samples_leaf\":[1,2]}\nsearch = GridSearchCV(tree,grid,cv=3,n_jobs=1)", "1", "search.fit(X, y)\nparams = search.best_params_\nprint(params[\"max_depth\"])", "동점이면 먼저 검사한 조합을 선택해."],
 ["마지막 튜닝", "마지막 전력 계산 · 과학자가 마지막 재학습 전력을 빼먹었어! 학습한 search에서 후보 수와 분할 수를 읽고 최종 재학습 1회까지 더해 출력해 줘.", "from sklearn.model_selection import GridSearchCV, ParameterGrid, cross_val_score\nfrom sklearn.tree import DecisionTreeClassifier\nX = [[i] for i in range(12)]\ny = [0]*6 + [1]*6\ntree = DecisionTreeClassifier(random_state=7)\ngrid = {\"max_depth\":[1,2,3], \"min_samples_leaf\":[1,2]}\nsearch = GridSearchCV(tree,grid,cv=3,n_jobs=1)", "19", "search.fit(X, y)\ncandidates = len(search.cv_results_[\"params\"])\nfolds = search.n_splits_\ntotal = candidates * folds + 1\nprint(total)", "cv_results_의 params는 후보 목록이고 n_splits_는 분할 수야."]]]
];
upperLessons.forEach(([paths,name,npc,host,topic,tasks],j)=>{
 const title=topic+' 실험실';
 routes.push([...paths,title]);guidesByChapter.push(npc);
 festivals.push({host,kind:['math','note','sprout','pair','snow','timer','comet'][j],title});festivalHosts.push(host);
 curriculumChapters.push({name,boss:paths[6],tasks});
 villageHouses.push([165+j*2,655+j*3]);stationOrder.push(stationOrder[j]);
 const plan=JSON.parse(JSON.stringify(plazas[j]));
 plan[1]+=j%2?-4:4; plan[2]+=3;
 if(j===6)plan[1]=286;plan[2]=[170,168,168,173,182,172,170][j];
 if(j===0){plan[4]=[[1043,300]];plan[5]=[[1043,176]];plan[3]=[946,1043,1140];plan[6]=[983,1043,1103]}
 if(j===2){plan[4]=[[1043,300]];plan[3]=[947,1043,1139]}
 plazas.push(plan);
 trails.push(trails[j].map((row,r)=>row.map(([x,y,...rest],n)=>{
  const id=r===5?112+j:61+j*6+r;
  const dx=({62:38,63:38,64:38,71:38,73:-175,76:-80,77:65,79:38,80:-115,82:-80,83:-140,85:-80,91:38,93:38,94:38,97:-80,112:38,114:65,117:-115})[id]||0;
  return [x+40+dx+((id===74||id===99)&&n===0?-126:0),y,...rest]
 })));
});
const chapterStories=["첫 배송을 맡은 콤마가 세미콜론이 망가뜨린 우편 시스템을 수리하고 있어.", "포켓이 축제 창고를 열었는데 뒤죽박죽이 명단과 재고표를 섞어 놨어.", "루프가 축제 열차를 출발시키려는데 무한 루프 때문에 막차가 돌고 있어.", "주문기가 영수증을 내주지 않아 리턴이 손님과 주방 사이를 뛰어다녀.", "도서관 재개장 날, 임포트가 연체 도서를 되찾아 빈 서가를 채우려 해.", "저장 안 한 유령이 장부를 지웠어. 패치가 남은 파일로 재고를 복원 중이야.", "자기 일을 잊은 셀프봇을 위해 클래스가 기억 장치를 다시 만들고 있어.", "블랙홀이 매점 보고서를 삼켰어. 판다가 관측 자료로 오늘의 매출을 복원 중이야.", "칩이가 꽃 품종 시험을 준비하는데 누수범이 시험지를 몰래 보려 해.", "새 다리를 열기 전, 니어가 용접 센서 기록으로 이웃왕의 검사법을 검증하고 있어.", "예약 손님이 몰린 빵집에서 오븐을 켜기 전에 필요한 빵 수를 예측해야 해.", "막차가 곧 떠나는데 확률 장사꾼이 개찰기의 통과 기준을 바꿨어.", "안개가 표지판을 지웠어. 트리가 나무의 질문을 따라 출구를 복원하고 있어.", "다수결 독재자가 안전하다고 우기는 폭포를 건너기 전 나무들의 판단을 확인해야 해.", "폭풍에 흩어진 슬라임들이 가까운 친구들과 함께 살 곳을 찾고 있어.", "박사는 경보기가 완벽하다지만 구조대는 놓친 신호가 있다고 해.", "성채에 남은 전력으로 가장 좋은 설정을 찾아야 마지막 문을 열 수 있어."];
function scaffold(solution,hint,idea){
 const lines=solution.trim().split('\n');
 const steps=lines.length===1?'한 줄로 출력할 수 있어요.':('예시 풀이는 '+lines.length+'줄이에요. 위에서부터 차례대로 작성해 봐요.');
 return [idea,hint,steps+'\n'+solution];
}
function fieldLayout(chapter,index){
 const items=[];
 const platforms=trails[chapter][index].map(([x,y,w,target])=>{
  if(target)items[target-1]=[x,y-25];
  return [x-w/2,y,w];
 });
 return {platforms,items};
}

const modelIdeas=[
 [
  "이미 아는 손님 수와 판매량으로 직선을 그려 새 손님 수에 대응하는 높이를 읽어 봐.",
  "손님이 한 명 더 오면 판매량이 얼마나 늘까? 그 변화량이 직선의 기울기야.",
  "손님 수가 0일 때 직선이 세로축과 만나는 지점을 찾아봐.",
  "손님 수를 고정하고 예약만 하나 늘리면 어떤 계수가 영향을 줄까?",
  "잔차는 실제로 관찰한 값에서 예측값을 뺀 차이야.",
  "두 조건을 가진 가게 한 곳이니까 입력 한 줄에 두 숫자가 나란히 들어가."
 ],
 [
  "승차 여부처럼 둘 중 하나를 고르는 문제에서는 분류 결과를 확인해.",
  "한 사람에게 가능한 선택지가 몇 가지일까? 각 선택지가 확률표의 한 열이야.",
  "두 방향의 가능성이 같아지는 경계에서 1번 방향의 확률을 백분율로 바꿔 봐.",
  "예측이 0인 사람에게만 표시한 뒤 그 표시를 세면 돼.",
  "정확히 절반인 사람도 제외해야 해. 크다와 크거나 같다는 달라.",
  "예측한 표와 실제 표를 한 장씩 맞춰 보고 맞힌 비율을 구해."
 ],
 [
  "나무를 따라 질문에 답하다 마지막 잎에 도착하면 그게 분류 결과야.",
  "나무 맨 위에서 처음으로 길을 나누는 숫자를 찾아봐.",
  "더는 갈림길이 없는 끝 지점만 세어 봐.",
  "뿌리에서 가장 먼 잎까지 몇 번 선택해야 할까?",
  "질문을 한 번만 할 수 있도록 나무의 깊이를 제한해 봐.",
  "얕은 나무부터 차례로 검사해서 처음으로 훈련 데이터를 전부 맞힌 깊이를 찾아."
 ],
 [
  "숲을 학습하고 나면 숲 안에 개별 나무들이 남아 있어.",
  "숲을 만들 때 나무가 몇 그루 자랄지 미리 정할 수 있어.",
  "여러 나무의 의견을 종합한 숲 전체의 분류 결과를 확인해.",
  "결과가 1인지와 1일 가능성이 얼마나 되는지는 서로 다른 질문이야.",
  "입력 항목마다 중요도가 있어. 가장 큰 값이 몇 번째에 있는지 찾아봐.",
  "나무 한 그루씩 따로 물어보고 1이라고 응답한 나무만 세어 봐."
 ],
 [
  "같은 번호표를 받은 점은 한 무리야. 번호표의 종류를 세어 봐.",
  "서쪽으로 갈수록 좌표가 작아져. 중심점끼리만 비교해.",
  "무리 번호는 바뀔 수 있어. 두 점의 번호가 같은지만 보면 돼.",
  "각 점과 자기 무리 중심 사이의 거리를 제곱해 모두 더한 값이야.",
  "무리를 하나 더 만들었을 때 흩어진 정도가 얼마나 줄었는지 비교해.",
  "무리 수를 작은 값부터 늘려 보고 흩어진 정도가 기준보다 작아지는 첫 순간을 찾아."
 ],
 [
  "전체 시도 중 정답과 예측이 일치하는 비율을 구해.",
  "구조가 필요하다고 예측한 사람을 분모로 놓고 그중 진짜 구조 대상이 몇 명인지 봐.",
  "실제 구조 대상 전체를 분모로 놓고 그중 몇 명을 발견했는지 봐.",
  "정밀도와 재현율 중 한쪽만 낮아도 점수가 떨어지는 조화평균을 생각해.",
  "혼동행렬에서 행은 실제 값, 열은 예측값이야. 놓친 구조 신호의 위치를 찾아.",
  "맞힌 비율과 틀린 비율을 합치면 100퍼센트야."
 ],
 [
  "설정 이름 하나에 후보 값이 여러 개 담겨 있어. 깊이 후보만 꺼내 봐.",
  "교차검증은 검증용 묶음을 번갈아 쓰고 차례마다 점수를 하나씩 남겨.",
  "각 설정에서 하나씩 고르는 모든 경우의 수를 구해.",
  "한 조합을 검증 묶음 수만큼 반복 학습해. 모든 조합이면 몇 번일까?",
  "가장 높은 검증 점수를 받은 설정 묶음에서 깊이만 찾아봐.",
  "교차검증이 끝나면 우승한 설정으로 전체 데이터를 한 번 더 학습해."
 ]
];
const endings=[
 '마지막 상자에 배송표가 붙었어. 이제 우편차가 출발할 수 있어!',
 '중복된 초대장을 걷어 내고 축제 좌석도 다 마련했어!',
 '신호가 제때 꺼졌어. 막차가 드디어 종점에 도착했어!',
 '주방에 주문 합계가 돌아왔어. 손님들이 따뜻할 때 먹을 수 있겠다!',
 '남은 책까지 상자에 들어갔어. 도서관을 다시 열자!',
 '깨진 기록을 건너뛰고 재고 장부를 복구했어!',
 '셀프봇이 두 번의 입력을 모두 기억해 냈어!',
 '사라진 매출표가 그래프로 돌아왔어. 매점 보고서를 제출할 수 있겠다!',
 '시험지에 손대지 않고 새 꽃의 키를 변환했어!',
 '정확도만 믿었다면 불량을 놓칠 뻔했어. 출고 전에 한 번 더 검사하기로 했어.',
 '예약 주문까지 계산했으니 알맞은 양의 빵을 구울 수 있어!',
 '검표 기록을 대조했더니 장사꾼의 과장이 드러났어!',
 '모든 표지판을 설명하는 가장 얕은 나무를 찾았어. 길이 열렸어!',
 '한 그루씩 표를 다시 세서 독재자가 숨긴 투표 기록을 찾았어!',
 '필요한 등대 수를 알아냈어. 이제 슬라임들이 집을 찾을 수 있어!',
 '훈련과 검증 성적의 차이가 드러났어. 구조팀이 경보기를 다시 점검한대.',
 '최종 학습 한 번까지 전력이 딱 맞아. 성문에 불이 들어왔어!'
];
function makeCurriculum(templates){
 const palette=templates.filter(z=>!z.boss);
 return curriculumChapters.flatMap((chapter,c)=>chapter.tasks.map(([title,story,setup,answer,solution,hint,idea],n)=>{
  const proto=templates[Math.min(palette.length-1,(c*5+n)%palette.length)];
  const boss=n===5,climb=n===4;
  const type=['gather',...['order','hunt','hold'].map((_,j)=>['order','hunt','hold'][(j+c)%3]),'climb','strike'][n];
  const token=['햇살 씨앗','꼬마 버섯','물방울','음표','별사탕','눈꽃','붕어빵','별똥별','데이터 칩','이웃 별','밀가루 포대','승차권','나뭇잎','투표함','슬라임','구급 상자','톱니바퀴'][c];
  const item={gather:token,order:'번호 순서대로',hunt:'몬스터 처치',hold:'멈춰서 충전',climb:'정상 보물',strike:'봉인 타격'}[type];
  const mission={gather:'마을 디딤대를 살펴보고 '+token+' 세 개를 찾아 줘.',order:'발판의 번호를 1 → 2 → 3 순서로 밟아 줘.',hunt:'몬스터 세 마리를 공격해 물리쳐 줘.',hold:'세 발판에서 각각 잠깐 멈춰 빛을 충전해 줘.',climb:'발판을 따라 올라가 가장 높은 곳의 보물 상자를 열어 줘.',strike:'발판 위의 봉인 세 개를 공격해서 깨 줘.'}[type];
  const layout=n===0?{}:fieldLayout(c,n-1);
  if(n===0){layout.chapter=c;placeRestaurant(layout,null);}
  return {...proto,...layout,name:routes[c][n],village:n===0,guideX:n===0?layout.guideX:195,honor:routes[c][7],eventKind:festivals[c].kind,eventHost:festivalHosts[c],eventName:routes[c][8],npc:guidesByChapter[c],
   title,story,chapterStory:chapterStories[c],setup,code:'',answer,solution,hints:scaffold(solution,hint,idea||modelIdeas[c-10]?.[n]||story.split(/(?<=[.!?]) /).slice(1).join(' ').replace('출력해 줘.','구하는 게 목표야.')),
   boss:boss?chapter.boss:undefined,chapter:c,questType:type,order:c%2?[1,0,2]:[0,2,1],
   desc:chapterStories[c]+' '+story.split(/(?<=[.!?]) /)[0]+' '+mission+' 돌아오면 코딩을 시작하자.',
   finish:boss?endings[c]+' 방패가 풀렸어! 보스에게 도전해 봐.':title+' 해결! 다음은 ‘'+chapter.tasks[n+1][0]+'’이야.',
   item,
   foes:boss?[[570,36],[740,52],[970,38],[1160,51],[1390,40],[1590,53]]:n===0?[]:type==='hunt'?[[454,54],[690,75],[960,52],[1230,63],[1480,47]]:proto.foes,
   span:climb?1800:Math.max(1750,proto.span)
  };
 }));
}
if(typeof module!=='undefined')module.exports={curriculumChapters,makeCurriculum,fieldLayout};
