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
 ["첫 출력과 더하기", "우체부 콤마가 주머니를 톡톡 털었어요. 동전 7개와 심부름 값으로 받은 동전 5개가 또르르 굴러 나왔어요.\ncoins와 bonus를 더해요. 동전이 모두 몇 개인지 print로 보여 주세요.", "coins = 7\nbonus = 5", "12", "print(coins + bonus)", "print(2 + 3)은 5를 보여 줘. 숫자 대신 coins와 bonus를 써도 돼.", "print는 괄호 안의 값을 화면에 보여 줘. 두 값을 합칠 기호를 골라 봐."],
 ["두 수 비교하기", "콤마가 소풍 갈 친구들에게 줄 열매를 셌어요. “25명에게 하나씩 나눠 주고도 남을까?”\n열매 수 total이 25보다 큰지 비교해요. 맞으면 True, 아니면 False를 출력해요.", "total = 27", "True", "print(total > 25)", "5 > 3은 5가 3보다 크다는 뜻이야. 맞으면 True가 나와.", "큰 쪽으로 입을 벌린 기호를 골라 봐."],
 ["이름으로 인사하기", "모모가 우체국에 왔어요. 콤마가 인사를 건네요.\n화면에 hello momo를 출력해 주세요. 변수는 만들지 않아도 돼요.", "# 준비할 데이터 없음", "hello momo", "print(\"hello momo\")", "글자를 출력할 때는 따옴표로 감싸요.", "print()를 사용해 인사말을 그대로 보여 주세요."],
 ["앞 두 글자 꺼내기", "바람에 편지 봉투가 뒤섞였어요. 봉투 앞 두 글자가 마을 이름이래요.\nword에서 앞의 두 글자를 출력해요.", "word = \"PYTHON\"", "PY", "print(word[:2])", "word[:2]로 앞의 두 글자를 꺼내요.", "문자열에서 맨 앞 글자의 위치는 0이에요."],
 ["대문자 만들기", "도장 요정이 작은 영어 글자를 큰 글자로 바꿔 달라고 해요.\nnickname을 모두 대문자로 바꿔 출력해요.", "nickname = \"momo\"", "MOMO", "print(nickname.upper())", "문자열 뒤에 .upper()를 붙이면 모두 대문자로 바뀌어요.", "새 변수나 인사말을 만들 필요 없어요."],
 ["콤마의 마지막 선물 상자", "우체부 콤마가 선물 상자 두 개를 열었어요. 하나에 9개, 다른 하나에 3개가 들어 있어요.\n선물은 모두 몇 개인가요? 두 수를 더한 숫자만 출력해요.", "count = 9\nextra = 3", "12", "print(count + extra)", "두 수를 더하는 기호는 +예요.", "숫자만 출력하면 돼요. 글자를 붙이지 않아도 돼요."]]},
 {name:"자료구조",boss:"정리 거부왕 뒤죽박죽",tasks:[
 ["리스트와 append", "포켓이 축제 화단에 심을 씨앗을 세고 있었어요. 그때 다람쥐가 씨앗 8개를 더 가져왔어요.\nseeds 맨 뒤에 8을 넣어요. 모든 수를 더해 출력해요.", "seeds = [2, 4, 6]", "20", "seeds.append(8)\nprint(sum(seeds))", "append()로 넣고 sum()으로 더해요.", "맨 뒤에 새 원소를 넣은 뒤 목록을 확인해."],
 ["상위 두 점수", "운동회가 끝났어요. 포켓은 점수가 가장 높은 두 친구에게 점수만큼 사탕을 주려고 해요.\nscores는 작은 수부터 차례로 놓여 있어요. 마지막 두 수를 더해 출력해요.", "scores = [5, 8, 11, 17, 20]", "37", "print(sum(scores[-2:]))", "scores[-2:]로 뒤의 두 점수를 꺼내 합쳐 봐.", "맨 뒤에 큰 점수가 모여 있어."],
 ["튜플", "사탕이 든 금고에 쪽지가 붙어 있어요. “첫 번째 수에서 두 번째 수를 빼면 문이 열려!”\nposition의 첫 번째 수에서 두 번째 수를 빼고 답을 출력해요.", "position = (17, 9)", "8", "print(position[0] - position[1])", "튜플도 두 변수로 나누어 받을 수 있어요.", "첫 번째 수는 position[0], 두 번째 수는 position[1]이에요."],
 ["딕셔너리", "축제에 쓸 과일을 하나씩 샀는데 영수증이 날아갔어요. 다행히 과일 가게에 가격표가 남아 있어요.\nprices에서 가격만 꺼내요. 가격을 모두 더해 출력해요.", "prices = {\"사과\": 4, \"배\": 7, \"귤\": 3}", "14", "amounts = prices.values()\nprint(sum(amounts))", ".values()가 값만 꺼내 줘요.", "이름 대신 가격 값만 모아 봐."],
 ["집합 set", "두 반이 함께 소풍을 가요. 그런데 두 반의 명단에 모두 이름을 쓴 친구가 있어요.\ngroup_a와 group_b를 합쳐요. 같은 이름은 한 번만 세고 전체 인원수를 출력해요.", "group_a = {\"가\", \"나\", \"다\"}\ngroup_b = {\"다\", \"라\"}", "4", "students = group_a | group_b\ncount = len(students)\nprint(count)", "두 집합 사이에 세로선 연산자(|)를 넣으면 중복을 뺀 합집합이 돼요.", "이름을 한데 모으고 중복을 지워."],
 ["자료상자 결전", "뒤죽박죽이 초대장을 여러 장씩 찍었어요. “손님 한 명에 의자 하나, 제일 비싼 간식값만큼 여분도 챙겨 줘!”\nnames에서 같은 이름은 한 번만 세요. 그 수에 price에서 가장 큰 값을 더해 출력해요.", "names = [\"봄\", \"별\", \"봄\", \"달\"]\nprice = {\"빵\": 6, \"우유\": 9}", "12", "guests = set(names)\nhighest = max(price.values())\nchairs = len(guests) + highest\nprint(chairs)", "set()은 중복을 제거해요.", "같은 이름은 한 자리만 차지해."]]},
 {name:"제어문",boss:"퇴근 못 한 무한 루프",tasks:[
 ["if·elif·else", "루프가 별 배지를 나눠 주고 있어요. 73점을 받은 꼬마가 손을 번쩍 들었어요. “제 배지는 어느 거예요?”\nscore가 80 이상이면 A, 60 이상 80 미만이면 B, 60보다 작으면 C를 출력해요.", "score = 73", "B", "if score >= 80:\n    grade = \"A\"\nelif score >= 60:\n    grade = \"B\"\nelse:\n    grade = \"C\"\nprint(grade)", "elif는 앞 조건이 거짓일 때 검사해요.", "높은 등급부터 차례대로 비교해."],
 ["회전목마와 range", "회전목마에 손님이 탔어요. 1번 칸에 한 명, 2번 칸에 두 명, 이렇게 5번 칸까지 탔대요.\nrange로 1부터 5까지의 수를 만들어요. 모두 더해 출력해요.", "# 1번부터 5번까지", "15", "print(sum(range(1, 6)))", "range(1, 6)을 sum으로 더해 봐.", "마지막 번호보다 하나 큰 수에서 멈춰."],
 ["멈춘 뒤의 합계", "다리가 삐걱거려요. 루프는 짐의 무게를 더하다가 10을 넘자 얼른 멈췄어요.\n준비된 반복문(while)이 멈춘 뒤 total에 남은 값을 출력해요. 반복문은 다시 쓰지 않아도 돼요.", "total = 0\nnumber = 1\nwhile True:\n    total += number\n    if total > 10:\n        break\n    number += 1", "15", "print(total)", "break를 만났을 때 total은 그대로 남아 있어.", "다시 반복할 필요 없이 계산된 변수만 확인해."],
 ["continue", "기차가 텅 빈 역을 지나가요. “아무도 안 탔으면 바로 다음 역으로 가자!”\nvalues에서 0은 continue로 건너뛰어요. 나머지 수를 더해 출력해요.", "values = [4, 0, 7, 0, 2]", "13", "total = 0\nfor value in values:\n    if value == 0:\n        continue\n    total += value\nprint(total)", "continue는 이번 반복의 남은 코드를 건너뛰어요.", "건너뛸 값부터 검사해."],
 ["리스트 컴프리헨션", "반딧불이가 짝수 번호 승강장에만 불을 켰어요. 불이 켜진 곳의 번호를 모으면 암호가 된대요.\nnumbers에서 짝수만 골라 한 줄로 목록을 만들어요. 그 수들의 합을 출력해요.", "numbers = range(1, 9)", "20", "evens = [n for n in numbers if n % 2 == 0]\ntotal = sum(evens)\nprint(total)", "if n % 2 == 0 조건을 붙여요.", "하나씩 꺼내 짝수 조건을 붙여."],
 ["반복 결전", "막차가 같은 역을 뱅뱅 돌고 있어요. 루프가 외쳤어요. “세 칸마다 적힌 숫자의 평균이 멈춤 암호야!”\nnumbers에서 3의 배수만 모아요. 합을 개수로 나눠 평균을 출력해요.", "numbers = range(1, 13)", "7.5", "picked = []\nfor n in numbers:\n    if n % 3 == 0:\n        picked.append(n)\nprint(sum(picked) / len(picked))", "3, 6, 9, 12의 평균이에요.", "3으로 나눈 나머지가 0인 값만 골라."]]},
 {name:"함수",boss:"주문만 받는 노리턴",tasks:[
 ["def와 return", "요리사 리턴이 반죽을 구웠어요. 굽기 전보다 얼마나 가벼워졌는지 재 보려고 해요.\n앞의 수에서 뒤의 수를 빼서 돌려주는 함수를 만들어요. a와 b를 넣어 결과를 출력해요.", "a = 19\nb = 7", "12", "def difference(x, y):\n    return x - y\nprint(difference(a, b))", "return은 함수의 계산 결과를 밖으로 돌려줘요.", "두 값을 받아 차이를 돌려줘."],
 ["기본값과 키워드 인자", "오늘은 빵집 생일이라 평소보다 더 많이 깎아 준대요. “오늘만 20% 할인이야!”\n가격 price에 20% 할인을 적용해요. 준비된 final_price 함수를 사용해 할인 후 가격만 출력해요.", "price = 100\ndef final_price(amount, discount=10):\n    return amount * (100 - discount) // 100", "80", "print(final_price(price, discount=20))", "함수를 호출할 때 discount=20을 넣어 줘.", "함수는 이미 준비됐어요. 이번에 쓸 할인율만 바꿔 봐요."],
 ["내장 함수", "리턴이 장보기 놀이를 만들었어요. 가장 비싼 재료와 가장 싼 재료의 가격 차이에 재료 수만큼 점수를 더한대요.\nvalues에서 가장 큰 수와 작은 수의 차이를 구해요. 여기에 목록의 길이를 더해 출력해요.", "values = [4, 11, 16, 7]", "16", "print(max(values) - min(values) + len(values))", "max, min, len을 써요.", "양 끝값을 구해 큰 쪽에서 작은 쪽을 빼."],
 ["zip과 enumerate", "과일 이름과 가격이 서로 다른 종이에 적혀 있어요. 다행히 두 종이의 순서는 똑같아요.\nzip으로 fruits와 prices를 짝지어요. 가격이 5보다 큰 과일이 몇 개인지 출력해요.", "fruits = [\"사과\", \"배\", \"귤\"]\nprices = [4, 8, 6]", "2", "pairs = zip(fruits, prices)\nexpensive = [f for f, p in pairs if p > 5]\nprint(len(expensive))", "zip()은 같은 위치를 짝지어요.", "같은 위치끼리 묶고 번호를 붙여."],
 ["lambda·map·filter", "커다란 손님들이 와서 요리를 두 배씩 주문했어요. 열 접시가 넘는 주문은 큰 수레로 날라야 해요.\nnumbers의 수를 각각 두 배로 만들어요. 그중 10보다 큰 수만 더해 출력해요.", "numbers = [2, 5, 7, 9]", "32", "doubled = map(lambda x: x * 2, numbers)\nlarge = filter(lambda x: x > 10, doubled)\nprint(sum(large))", "map으로 변환하고 filter로 조건을 골라요.", "변환을 먼저 하고 조건을 검사해."],
 ["함수 결전", "주문기가 갑자기 멈췄어요. “짝수 개씩 주문한 접시만 세어 주면 다시 움직일 수 있어!”\n목록에서 짝수만 더한 값을 돌려주는 함수를 만들어요. numbers를 넣어 결과를 출력해요.", "numbers = [3, 4, 8, 11, 14]", "26", "def even_total(items):\n    evens = [n for n in items if n % 2 == 0]\n    return sum(evens)\nprint(even_total(numbers))", "함수 안에서 고르고 return으로 돌려줘요.", "짝수만 고른 뒤 함수 밖으로 결과를 돌려줘."]]},
 {name:"모듈과 라이브러리",boss:"대출 연체자 모듈낫파운드",tasks:[
 ["import math", "도서관에 동그란 책상이 왔어요. 사서 임포트는 딱 맞는 식탁보를 만들고 싶어요.\nmath.pi에 반지름 radius를 두 번 곱해요. 넓이를 소수 둘째 자리까지 반올림해 출력해요.", "radius = 3", "28.27", "import math\nprint(round(math.pi * radius ** 2, 2))", "원의 넓이는 pi × 반지름²이에요.", "원의 넓이는 원주율 곱하기 반지름의 제곱이야."],
 ["제곱근 도구", "도서관 바닥에 정사각형 타일을 깔아요. 타일의 넓이는 아는데 한쪽 변의 길이를 깜빡했어요.\n준비된 sqrt에 number를 넣어요. 결과를 정수로 바꿔 출력해요.", "number = 144\nfrom math import sqrt", "12", "print(int(sqrt(number)))", "sqrt(number)를 int로 감싸 봐.", "한 변을 두 번 곱하면 넓이야."],
 ["as 별칭", "책을 하루 만에 돌려주는 친구도, 한참 뒤에 돌려주는 친구도 있어요. 가운데 기록이 궁금해요.\nvalues를 작은 순서로 놓았을 때 가운데 있는 값이 중앙값이에요. st.median으로 구해 출력해요.", "values = [3, 7, 9, 15, 20]\nimport statistics as st", "9", "print(st.median(values))", "import statistics as st로 짧게 불러요.", "통계 도구의 별명을 먼저 지어."],
 ["random 시드", "추첨 번호를 적은 종이에 잉크가 쏟아졌어요. 임포트가 아까와 똑같이 두 장을 다시 뽑고 싶대요.\nrandom.Random(42)를 한 번 만들어요. 같은 도구로 1부터 10까지 수를 두 번 뽑아 더한 뒤 출력해요.", "import random", "3", "rng = random.Random(42)\nfirst = rng.randint(1, 10)\nprint(first + rng.randint(1, 10))", "같은 rng에서 두 번 뽑아야 해요.", "같은 출발값으로 추첨기를 만들어."],
 ["datetime", "모모가 1월 2일에 빌린 책을 1월 9일에 돌려줬어요. 며칠 동안 갖고 있었을까요?\ndate로 2026년의 두 날짜를 만들어요. 나중 날짜에서 처음 날짜를 빼고 지난 날 수를 출력해요.", "from datetime import date", "7", "start = date(2026, 1, 2)\nend = date(2026, 1, 9)\nprint((end - start).days)", "날짜끼리 빼고 .days를 확인해요.", "늦은 날짜에서 이른 날짜를 빼요."],
 ["모듈 결전", "연체된 책이 한꺼번에 돌아왔어요. 한 상자에는 여섯 권만 들어가요. 한 권이라도 남으면 상자가 하나 더 필요해요.\n책 수 items를 한 상자에 들어가는 수 capacity로 나눠요. math.ceil로 올림해 필요한 상자 수를 출력해요.", "items = 25\ncapacity = 6", "5", "import math\nratio = items / capacity\nboxes = math.ceil(ratio)\nprint(boxes)", "나눗셈 결과를 올림해요.", "나머지가 조금이라도 있으면 상자가 더 필요해."]]},
 {name:"파일과 예외",boss:"저장 안 한 유령",tasks:[
 ["파일 쓰기·읽기", "수리공 패치가 사라진 일기장을 찾았어요. 글씨가 잘 남는지 모모의 이름을 써 보기로 했어요.\npath 파일에 MOMO를 써요. 다시 열어 글자가 몇 개인지 출력해요.", "path = \"/tmp/note.txt\"", "4", "with open(path, \"w\") as file:\n    file.write(\"MOMO\")\nwith open(path) as file:\n    print(len(file.read()))", "with open(...)으로 파일을 닫아 줘요.", "쓰기와 읽기 모드를 나눠."],
 ["with 문", "일기장에 봄, 여름, 가을 이야기가 한 줄씩 남아 있어요. 패치가 읽은 줄을 차곡차곡 모아 뒀어요.\nlines에 담긴 줄이 모두 몇 개인지 출력해요.", "path = \"/tmp/lines.txt\"\nwith open(path, \"w\") as file:\n    file.write(\"봄\\n여름\\n가을\\n\")\nwith open(path) as file:\n    lines = file.readlines()", "3", "print(len(lines))", "lines는 줄마다 한 칸을 차지하는 리스트야.", "파일을 연 동안에 내용을 읽어."],
 ["CSV 수량 합치기", "과일 창고의 장부를 찾았어요. 사과, 배, 귤이 몇 개씩 남았는지 적혀 있어요.\nqty에 있는 세 수를 더해 과일이 모두 몇 개인지 출력해요.", "from io import StringIO\ncsv_text = \"name,qty\\n사과,3\\n배,5\\n귤,2\\n\"\nimport csv\nqty = [int(row[\"qty\"]) for row in csv.DictReader(StringIO(csv_text))]", "10", "print(sum(qty))", "숫자 목록 qty에 sum을 써 봐.", "세 품목의 수를 더해."],
 ["try·except", "장부 한 칸에 숫자 대신 ‘없음’이라고 쓰여 있어요. 그 뒤에 배달 온 물건은 7개예요.\ntry로 raw를 정수로 바꿔요. 바꿀 수 없으면 except에서 0으로 정해요. 그 값에 7을 더해 출력해요.", "raw = \"없음\"", "7", "try:\n    value = int(raw)\nexcept ValueError:\n    value = 0\nprint(value + 7)", "int(raw)가 실패하면 ValueError를 잡아요.", "숫자로 바꾸는 부분만 예외 처리해."],
 ["CSV와 파일", "유령이 매점의 영수증을 숨겼어요. 패치가 찾아낸 파일에 빵과 우유 값이 남아 있대요.\npath의 CSV 파일을 열어요. price 열의 값을 정수로 바꾼 뒤 모두 더해 출력해요.", "path = \"/tmp/prices.csv\"\nwith open(path, \"w\") as file:\n    file.write(\"item,price\\n빵,4\\n우유,6\\n\")", "10", "import csv\nwith open(path) as file:\n    rows = csv.DictReader(file)\n    prices = [int(row[\"price\"]) for row in rows]\nprint(sum(prices))", "DictReader로 행을 읽고 문자열 가격을 정수로 바꿔요.", "쓰는 작업이 끝난 뒤 다시 열어."],
 ["오류 유령 결전", "유령이 숫자 사이에 글자를 끼워 넣었어요. 패치가 부탁했어요. “읽을 수 있는 숫자만 모아 줄래?”\nraw_values를 하나씩 정수로 바꿔요. 바꿀 수 없는 값은 건너뛰고 나머지 합을 출력해요.", "raw_values = [\"8\", \"오류\", \"5\", \"12\"]", "25", "total = 0\nfor raw in raw_values:\n    try:\n        total += int(raw)\n    except ValueError:\n        continue\nprint(total)", "한 항목이 잘못돼도 반복을 계속해요.", "한 건이 실패해도 다음 건을 읽어."]]},
 {name:"객체지향 기초",boss:"나를 잊은 셀프봇",tasks:[
 ["클래스와 객체", "발명가 클래스의 작업대에 동전이 데굴데굴 굴러다녀요. 동전 수를 기억하는 상자를 만들어 봐요.\nCoinBox라는 설계도로 상자를 만들어요. 처음 동전 수 start를 담고 상자의 coins 값을 출력해요.", "start = 9", "9", "class CoinBox:\n    def __init__(self, coins):\n        self.coins = coins\nbox = CoinBox(start)\nprint(box.coins)", "__init__에서 self.coins를 저장해요.", "각 상자가 가진 값을 속성으로 보관해."],
 ["메서드 호출", "작은 로봇이 친구들을 돕느라 기운을 다 썼어요. 물약 한 병을 마시면 체력이 4만큼 올라가요.\nhero의 heal에 4를 넣어 호출해요. 그다음 hero.hp를 출력해요.", "class Hero:\n    def __init__(self):\n        self.hp = 6\n    def heal(self, points):\n        self.hp += points\nhero = Hero()", "10", "hero.heal(4)\nprint(hero.hp)", "객체.메서드(값)으로 호출해요.", "함수 안에서 자기 체력을 바꿔."],
 ["저금통에 입금하기", "로봇이 심부름으로 동전 15개를 벌었어요. 모두 저금통에 넣기로 했어요.\naccount.deposit으로 15를 넣어요. 이제 남은 돈인 account.balance를 출력해요.", "starting_balance = 20\nclass BankAccount:\n    def __init__(self, balance):\n        self.balance = balance\n    def deposit(self, amount):\n        self.balance += amount\naccount = BankAccount(starting_balance)", "35", "account.deposit(15)\nprint(account.balance)", "account.deposit(금액)을 먼저 호출해.", "저금통 하나의 잔액만 바꿔 봐."],
 ["객체 목록", "발명 대회 심사위원 세 명이 점수판을 들었어요. 클래스가 평균 점수를 기다리고 있어요.\nresults에서 각 심사위원의 score를 모아요. 합을 개수로 나눠 출력해요.", "class Result:\n    def __init__(self, score):\n        self.score = score\nresults = [Result(6), Result(9), Result(12)]", "9", "scores = [r.score for r in results]\nprint(sum(scores) / len(scores))", "각 객체의 .score를 꺼내요.", "객체에서 점수만 꺼내 봐."],
 ["데이터프레임의 메서드", "기록 로봇이 매출표를 거꾸로 읽고 있어요. “맨 위에 있는 첫날 기록만 찾아 줄래?”\ndf.head(1)로 첫 줄을 꺼내요. 그 줄의 sales 값 하나만 출력해요.", "import pandas as pd\ndf = pd.DataFrame({\"sales\": [17, 23, 29]})", "17", "first = df.head(1)\nsales = first[\"sales\"]\nprint(sales.iloc[0])", "df.head(1)은 첫 행을 반환해요.", "표 뒤에 점을 찍고 표가 가진 기능을 호출해."],
 ["객체 결전", "셀프봇이 첫 번째로 센 구슬을 자꾸 잊어요. 구슬 5개를 센 다음 8개를 더 세어야 해요.\nCounter를 하나 만들어요. 같은 계수기에 add(5)와 add(8)을 차례로 호출하고 value를 출력해요.", "class Counter:\n    def __init__(self):\n        self.value = 0\n    def add(self, amount):\n        self.value += amount", "13", "counter = Counter()\ncounter.add(5)\ncounter.add(8)\nprint(counter.value)", "객체의 상태는 메서드 호출 뒤에도 유지돼요.", "하나의 계수기에 두 번 기록해."]]},
 {name:"EDA 핵심 라이브러리",boss:"결측치 먹는 블랙홀",tasks:[
 ["NumPy 배열·브로드캐스팅", "별빛 매점의 계산기가 매번 동전 3개를 덜 셌어요. 판다가 장부를 고쳐 달래요.\nvalues에 모아 둔 수에 3씩 더해요. 고친 수의 합을 출력해요.", "import numpy as np\nvalues = np.array([2, 4, 6])", "21", "print((values + 3).sum())", "배열 + 3은 각 원소에 3을 더해요.", "모든 칸에 같은 수를 적용해."],
 ["Pandas Series·통계", "매점에 유난히 손님이 많았던 날이 있어요. 판다는 기록을 나란히 놓고 가운데 놓인 점수를 보고 싶대요.\nscores를 크기순으로 놓았을 때 가운데 값인 중앙값을 구해 출력해요.", "import pandas as pd\nscores = pd.Series([3, 8, 12, 15, 22])", "12", "print(scores.median())", "scores.median()을 실행해요.", "크기순으로 놓고 가운데를 찾아."],
 ["첫 이틀의 매출", "매점을 연 지 사흘이 지났어요. 판다가 첫 이틀 동안 하루에 얼마나 팔았는지 궁금해해요.\ndf에서 앞의 두 줄만 골라요. 그 두 줄의 sales 평균을 출력해요.", "import pandas as pd\nfrom io import StringIO\nraw = \"day,sales\\nMon,10\\nTue,20\\nWed,50\\n\"\ndf = pd.read_csv(StringIO(raw))", "15", "print(df.head(2)[\"sales\"].mean())", "head(2)에서 sales 열을 골라 mean을 붙여 봐.", "첫 두 행만 평균에 포함해."],
 ["필터링·정렬·groupby", "매점 대회에서는 한 번에 10개 이상 판 기록만 점수에 넣어요. A팀이 자기 점수를 기다리고 있어요.\nsales가 10 이상인 줄만 골라요. team별로 sales를 더하고 A팀의 합을 출력해요.", "import pandas as pd\ndf = pd.DataFrame({\"team\": [\"A\", \"B\", \"A\", \"A\"], \"sales\": [7, 11, 12, 14]})", "26", "filtered = df[df[\"sales\"] >= 10]\ntotals = filtered.groupby(\"team\")[\"sales\"].sum()\nprint(totals.loc[\"A\"])", "먼저 df[조건]으로 고른 뒤 groupby(\"team\")으로 팀별로 묶어요.", "행을 거르고 모둠별로 계산해."],
 ["결측치·병합", "두 장부가 바람에 섞였어요. 같은 번호끼리 짝을 지으면 각자 받은 돈을 찾을 수 있대요.\nsales에 bonus를 id로 연결해요. 보너스가 없으면 extra를 0으로 채워요. 모든 사람의 amount와 extra를 합쳐 출력해요.", "import pandas as pd\nsales = pd.DataFrame({\"id\": [1, 2, 3], \"amount\": [10, 20, 30]})\nbonus = pd.DataFrame({\"id\": [1, 3], \"extra\": [2, 5]})", "67", "merged = sales.merge(bonus, on=\"id\", how=\"left\")\nextra = merged[\"extra\"].fillna(0)\ntotal = merged[\"amount\"] + extra\nprint(total.sum())", "left merge 뒤 fillna(0)으로 빈 보너스를 채워요.", "공통 열을 찾고 빈칸 처리 규칙을 정해."],
 ["시각화·EDA 결전", "블랙홀이 매점 보고서를 꿀꺽 삼켰어요. 판다가 남은 표를 펼치며 말했어요. “그림으로 다시 그려 보자!”\nsales 열의 평균을 출력해요. 원한다면 day별 sales를 막대그래프로도 그려 보세요.", "import pandas as pd\nimport matplotlib.pyplot as plt\ndf = pd.DataFrame({\"day\": [\"Mon\", \"Tue\", \"Wed\"], \"sales\": [10, 20, 30]})", "20", "plt.bar(df[\"day\"], df[\"sales\"])\nplt.show()\nprint(df[\"sales\"].mean())", "그래프를 그린 뒤 마지막에 평균을 print()로 출력해요.", "같은 매출 자료로 그림과 숫자를 만들어."]]}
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
 ["관측값 세기", "온실에 새싹이 돋았어요. 칩이는 화분 하나를 살펴볼 때마다 표에 한 줄씩 적었어요.\n표 df에 줄이 몇 개 있는지 세어 화분 수를 출력해요.", "import pandas as pd\ndf = pd.DataFrame({\"키\":[3,5,7,9],\"잎\":[2,4,3,5],\"품종\":[0,0,1,1]})", "4", "print(df.shape[0])", "shape의 첫 숫자는 행 개수야.", "한 행이 한 송이야. 열과 구별해."],
 ["특성과 정답 분리", "칩이가 꽃 이름 맞히기 놀이를 준비했어요. 답이 적힌 칸은 미리 가려 두었대요.\nX에 남은 세로 칸을 열이라고 해요. 열이 몇 개인지 출력해요.", "import pandas as pd\ndf = pd.DataFrame({\"키\":[3,5,7],\"잎\":[2,4,3],\"품종\":[0,0,1]})\nX = df.drop(columns=[\"품종\"])", "2", "print(X.shape[1])", "shape에서 두 번째 값은 열 개수야.", "예측할 대상을 입력에서 빼."],
 ["사라진 키", "빗방울이 꽃 한 송이의 키를 지웠어요. 칩이가 다른 꽃들의 키를 작은 순서로 늘어놓았어요.\nh에서 비어 있는 자리를 나머지 키의 중앙값으로 채워요. 모든 키를 더해 출력해요.", "import pandas as pd\nh = pd.Series([2,None,6,10])", "24", "print(h.fillna(h.median()).sum())", "median()은 정렬했을 때 가운데 값이야.", "빈칸을 제외한 가운데 값으로 채워."],
 ["시험지 따로 두기", "꽃 카드가 스무 장 있어요. 칩이가 그중 네 장에 한 장꼴로 시험에 쓸 카드를 따로 숨기고 싶대요.\ntrain_test_split으로 X의 25%를 시험용으로 나눠요. 연습용으로 남은 카드 수를 출력해요.", "from sklearn.model_selection import train_test_split\nX = [[i] for i in range(20)]", "15", "train, test = train_test_split(X, test_size=0.25, random_state=7)\nprint(len(train))", "test_size는 시험 데이터의 비율이야. random_state로 추첨을 재현해.", "시험용을 떼어 내고 남은 수를 구해."],
 ["단위를 맞춰요", "칩이가 꽃의 키를 재는 새 자를 만들어요. 연습용 꽃들의 평균 키가 자의 가운데가 될 거예요.\nStandardScaler에 train을 넣어 기준을 정해요. 도구가 알아낸 첫 번째 열의 평균을 출력해요.", "from sklearn.preprocessing import StandardScaler\ntrain = [[2],[4],[6],[8]]", "5", "scaler = StandardScaler()\nscaler.fit(train)\nprint(scaler.mean_[0])", "fit으로 기준을 구해. mean_[0]은 첫 열의 평균이야.", "학습 자료의 한가운데가 기준이야."],
 ["시험지 유출을 막아라", "누수범이 시험용 꽃까지 슬쩍 섞으려 해요. “시험을 보기 전에 답을 엿보면 안 되잖아!”\nStandardScaler의 기준은 train으로만 정해요. 그 기준으로 test를 바꾼 뒤 첫 줄의 첫 값을 출력해요.", "from sklearn.preprocessing import StandardScaler\ntrain = [[2],[6]]\ntest = [[10]]", "3", "scaler = StandardScaler()\nscaler.fit(train)\nscaled = scaler.transform(test)\nprint(scaled[0, 0])", "시험 데이터에는 transform만 써. 학습 평균을 빼고 학습 표준편차로 나눠.", "훈련 평균과 표준편차를 시험 값에 그대로 써."]]}, {name:'KNN',boss:routes[9][6],tasks:[
 ["검사표 첫 장", "다리 공사장에 간 니어가 쇠파이프를 살펴봤어요. 기계가 파이프를 잇는 동안 잰 값이 한 줄씩 적혀 있어요.\n검사표 weld에서 head로 맨 앞 다섯 줄을 꺼내요. 꺼낸 줄 수를 출력해요.", weldSource, "5", "print(len(weld.head()))", "head()는 앞 5행을, shape[0]은 행 수를 알려 줘.", "한 행은 센서를 한 번 읽은 기록이야."],
 ["두 번 찍힌 기록", "복사기가 덜컥거렸어요. 니어가 같은 줄을 두 번 적은 건 아닌지 걱정하고 있어요.\nweld에서 앞에 나온 줄과 모든 값이 같은 줄을 세어 출력해요. 같은 줄이 세 번 나오면 두 번만 세요.", weldSource, "0", "print(weld.duplicated().sum())", "duplicated()는 중복된 행을 True로 표시해. sum()으로 세어 봐.", "같은 파이프도 측정값이 다르면 중복이 아니야."],
 ["거꾸로 켜진 경보", "검사표는 고칠 곳이 있으면 0이라고 써요. 그런데 빨간 경고등은 1일 때만 켜진대요.\nweld의 FIN_JGMT 열에서 불량인 0의 개수를 세어 숫자만 출력해요.", weldSource, "40", "print((weld[\"FIN_JGMT\"] == 0).sum())", "조건식 (weld[\"FIN_JGMT\"] == 0)은 불량 행에서 True가 돼요. .sum()으로 True의 개수를 세어 보세요.", "원래 판정이 0인 행을 True로 표시하면 돼."],
 ["세 개의 검사함", "니어가 용접 기록을 연습용, 검증용, 시험용 상자에 나누려고 해요.\n준비된 X와 y를 훈련 80%, 나머지 20%로 나눠요. random_state는 42로 설정해요. 훈련용 X의 행 수만 출력해요.", weldTarget+'\nX = weld[sensors]', "160", "X_train, X_temp, y_train, y_temp = train_test_split(X, y, test_size=0.2, random_state=42)\nprint(len(X_train))", "test_size=0.2는 전체의 20%를 따로 떼는 뜻이에요.", "train_test_split의 첫 번째 반환값이 훈련용 X예요."],
 ["전부 양품이라는 착각", "니어가 비슷한 기록 다섯 개를 보고 제품이 불량인지 맞히려 해요.\nK가 5인 KNN 모델을 만들어요. X_train과 y_train으로 학습하고 X_val, y_val로 정확도를 확인해요. 정확도에 100을 곱해 정수로 반올림한 숫자만 출력해요.", weldSplit, "80", "kn = KNeighborsClassifier(n_neighbors=5)\nkn.fit(X_train, y_train)\nprint(round(kn.score(X_val, y_val) * 100))", "fit()으로 학습하고 score(X_val, y_val)로 정확도를 구할 수 있어요.", "n_neighbors=5로 가까운 기록 다섯 개를 참고하게 해요."],
 ["이웃왕의 최종 검사", "이웃왕과 니어는 검증용 기록으로 이웃 수 15가 가장 좋다는 걸 알아냈어요. 이제 마지막 시험을 볼 차례예요.\nK가 15인 KNN을 X_train, y_train으로 학습해요. X_test, y_test로 시험 정확도를 구해요. 100을 곱하고 정수로 반올림한 숫자만 출력해요.", weldSplit, "70", "kn = KNeighborsClassifier(n_neighbors=15)\nkn.fit(X_train, y_train)\nprint(round(kn.score(X_test, y_test) * 100))", "검증에서 고른 K로 모델을 만들고 테스트에서 score()를 사용해요.", "시험용 자료로 다시 학습하지 않아요. 훈련용 자료로만 학습해요."]]});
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
 ["내일의 빵", "빵집 문에 작은 종이 울렸어요. “내일 여섯 명이 올 거예요!” 빵을 몇 개 구워 두면 좋을까요?\nm이 X와 y를 보고 규칙을 배우게 해요. 손님이 6명일 때 팔릴 빵 수를 예상해서 반올림해 출력해요.", "from sklearn.linear_model import LinearRegression\nX = [[1],[2],[3],[4]]  # 손님 수\ny = [5,8,11,14]  # 빵 판매량\nm = LinearRegression()\nA = [[0,0],[1,0],[0,1],[1,1]]  # 손님, 예약\nb = [2,5,7,10]", "20", "m.fit(X,y)\nprint(round(m.predict([[6]])[0]))", "fit으로 규칙을 익히고 predict에 [[6]]을 넣어."],
 ["한 명의 몫", "한 손님이 친구를 한 명 더 데려온대요. 빵집 주인이 반죽을 얼마나 더 꺼낼지 고민이에요.\nm이 찾은 규칙에서 손님이 한 명 늘 때 더 팔리는 빵 수를 찾아요. 첫 번째 기울기를 반올림해 출력해요.", "from sklearn.linear_model import LinearRegression\nX = [[1],[2],[3],[4]]  # 손님 수\ny = [5,8,11,14]  # 빵 판매량\nm = LinearRegression()\nA = [[0,0],[1,0],[0,1],[1,1]]  # 손님, 예약\nb = [2,5,7,10]\nm.fit(X, y)", "3", "print(round(m.coef_[0]))", "기울기는 coef_의 첫 값이야."],
 ["빈 가게의 주문", "아직 가게 문도 안 열었는데 예약 바구니에 빵이 있어요. 직접 온 손님이 없어도 팔리는 빵이 있나 봐요.\n손님이 0명일 때 m이 예상하는 값이 절편이에요. 이 값을 반올림해 출력해요.", "from sklearn.linear_model import LinearRegression\nX = [[1],[2],[3],[4]]  # 손님 수\ny = [5,8,11,14]  # 빵 판매량\nm = LinearRegression()\nA = [[0,0],[1,0],[0,1],[1,1]]  # 손님, 예약\nb = [2,5,7,10]\nm.fit(X, y)", "2", "print(round(m.intercept_))", "intercept_는 입력이 모두 0일 때의 값이야."],
 ["예약의 무게", "전화로 예약이 한 건 더 들어왔어요. 가게에 직접 오는 손님 수는 그대로래요.\nm에 A와 b를 넣어 학습해요. 예약 한 건에 늘어나는 양인 두 번째 계수를 반올림해 출력해요.", "from sklearn.linear_model import LinearRegression\nX = [[1],[2],[3],[4]]  # 손님 수\ny = [5,8,11,14]  # 빵 판매량\nm = LinearRegression()\nA = [[0,0],[1,0],[0,1],[1,1]]  # 손님, 예약\nb = [2,5,7,10]", "5", "m.fit(A, b)\nweights = m.coef_\nprint(round(weights[1]))", "두 번째 열의 인덱스는 1이야."],
 ["남는 빵", "오늘은 손님 다섯 명이 빵을 19개 사 갔어요. 어제 예상한 것보다 얼마나 더 팔렸을까요?\nX와 y로 m을 학습해요. 19에서 손님 5명일 때의 예상 판매량을 빼고 반올림해 출력해요.", "from sklearn.linear_model import LinearRegression\nX = [[1],[2],[3],[4]]  # 손님 수\ny = [5,8,11,14]  # 빵 판매량\nm = LinearRegression()\nA = [[0,0],[1,0],[0,1],[1,1]]  # 손님, 예약\nb = [2,5,7,10]", "2", "m.fit(X, y)\nprediction = m.predict([[5]])[0]\nerror = 19 - prediction\nprint(round(error))", "잔차는 실제 값에서 예측값을 뺀 값이야."],
 ["두 주문의 결전", "직선 집착광이 예약 장부를 서랍에 숨겼어요. 다행히 쪽지에 ‘손님 두 명, 예약 세 건’이라고 적혀 있어요.\nA와 b로 두 가지 단서를 함께 쓰는 선형회귀 모델을 학습해요. 손님 2명과 예약 3건을 넣고 예상 판매량을 반올림해 출력해요.", "from sklearn.linear_model import LinearRegression\nX = [[1],[2],[3],[4]]  # 손님 수\ny = [5,8,11,14]  # 빵 판매량\nm = LinearRegression()\nA = [[0,0],[1,0],[0,1],[1,1]]  # 손님, 예약\nb = [2,5,7,10]", "23", "model = LinearRegression()\nmodel.fit(A, b)\norder = [[2, 3]]\nforecast = model.predict(order)\nprint(round(forecast[0]))", "입력 순서는 손님, 예약이야. 한 행에 두 값을 넣어."]]],
[["확률의 갈림길", "확률 매표소", "경계선 나루", "신호등 거리", "문턱 계단", "확률 거래소", "확률 장사꾼", "확률 감별사"], "로지스틱 회귀", "역무원 로지", "표돌이", "통과 확률", [
 ["승차 판정", "기차가 곧 떠나요. 점수가 2인 손님이 표를 들고 기다려요. “저도 탈 수 있나요?”\nm에 점수 2를 넣어 답을 출력해요. 1은 탑승, 0은 기다리기예요.", "from sklearn.linear_model import LogisticRegression\nX = [[-3],[-2],[-1],[1],[2],[3]]\ny = [0,0,0,1,1,1]\ntest = [[-2],[2],[3]]\n# 1은 통과, 0은 대기\nm = LogisticRegression().fit(X,y)", "1", "print(m.predict([[2]])[0])", "분류 결과는 predict로 얻어."],
 ["확률표 읽기", "표 검사기가 손님마다 여러 칸에 숫자를 적었어요. 한 칸마다 일어날 수 있는 일이 하나씩 적혀 있대요.\n확률표 probs의 세로 칸이 몇 개인지 출력해요.", "from sklearn.linear_model import LogisticRegression\nX = [[-3],[-2],[-1],[1],[2],[3]]\ny = [0,0,0,1,1,1]\ntest = [[-2],[2],[3]]\n# 1은 통과, 0은 대기\nm = LogisticRegression().fit(X,y)\nprobs = m.predict_proba(test)", "2", "print(probs.shape[1])", "shape[1]은 열 수야."],
 ["갈림길 한가운데", "점수가 0인 손님이 동전을 만지작거려요. “제가 탈 가능성도 동전 앞면이 나올 가능성만큼 될까요?”\nprobs의 첫 줄에서 탑승할 확률을 찾아요. 열 번호는 1이에요. 100을 곱하고 반올림해 출력해요.", "from sklearn.linear_model import LogisticRegression\nX = [[-3],[-2],[-1],[1],[2],[3]]\ny = [0,0,0,1,1,1]\ntest = [[-2],[2],[3]]\n# 1은 통과, 0은 대기\nm = LogisticRegression().fit(X,y)\nprobs = m.predict_proba([[0]])", "50", "print(round(probs[0, 1] * 100))", "첫 행의 1번 열을 읽어."],
 ["대기 인원", "로지가 대기실 의자를 꺼내고 있어요. 이번 기차를 못 타는 손님에게 한 자리씩 필요해요.\nm으로 test의 답을 예상해요. 기다리라는 답인 0이 몇 개인지 출력해요.", "from sklearn.linear_model import LogisticRegression\nX = [[-3],[-2],[-1],[1],[2],[3]]\ny = [0,0,0,1,1,1]\ntest = [[-2],[2],[3]]\n# 1은 통과, 0은 대기\nm = LogisticRegression().fit(X,y)", "1", "prediction = m.predict(test)\nprint(sum(prediction == 0))", "0인 결과를 세어 봐."],
 ["엄격한 검표", "막차에 자리가 얼마 없어요. 탈 가능성이 절반보다 큰 손님만 먼저 부르기로 했어요.\ntest에서 탑승 확률이 0.5보다 큰 사람 수를 출력해요. 딱 0.5인 사람은 세지 않아요.", "from sklearn.linear_model import LogisticRegression\nX = [[-3],[-2],[-1],[1],[2],[3]]\ny = [0,0,0,1,1,1]\ntest = [[-2],[2],[3]]\n# 1은 통과, 0은 대기\nm = LogisticRegression().fit(X,y)", "2", "probs = m.predict_proba(test)\npassed = probs[:, 1] > 0.5\nprint(passed.sum())", "모든 행의 두 번째 열을 비교해."],
 ["장사꾼의 거짓말", "확률 장사꾼은 자기 예측이 다 맞았대요. 로지가 진짜 탑승 기록을 꺼내 왔어요.\nm이 test에 내린 답을 실제 기록 [0, 1, 0]과 차례로 비교해요. 맞힌 비율에 100을 곱하고 반올림해 출력해요.", "from sklearn.linear_model import LogisticRegression\nX = [[-3],[-2],[-1],[1],[2],[3]]\ny = [0,0,0,1,1,1]\ntest = [[-2],[2],[3]]\n# 1은 통과, 0은 대기\nm = LogisticRegression().fit(X,y)", "67", "actual = [0, 1, 0]\npredicted = m.predict(test)\ncorrect = predicted == actual\nprint(round(correct.mean() * 100))", "score는 정답을 맞힌 비율이야."]]],
[["결정의 숲", "뿌리 갈림길", "잎사귀 초소", "분기 바위", "가지치기 언덕", "나무정령의 뜰", "우유부단 나무정령", "분기의 달인"], "의사결정나무", "숲지기 트리", "가지콩", "나무의 깊이", [
 ["꽃길 표지판", "숲에 안개가 자욱해요. 3번 길의 표지판이 사라져서 트리가 길을 잃었어요.\n길을 알려 주는 나무 m에 3을 넣어요. 나무가 고른 번호를 출력해요. 1이면 꽃길이에요.", "from sklearn.tree import DecisionTreeClassifier\nX = [[1],[2],[3],[4],[5],[6]]\ny = [0,0,1,1,0,0]  # 1은 꽃길\nm = DecisionTreeClassifier(random_state=7).fit(X,y)", "1", "print(m.predict([[3]])[0])", "predict에 [[3]]을 넣어."],
 ["뿌리의 질문", "나무가 첫 갈림길에서 길손을 둘로 나눠요. 어느 숫자를 기준으로 길이 갈라지는 걸까요?\nm의 맨 첫 갈림길에 쓰인 기준값을 출력해요. 이 기준값을 threshold라고 해요.", "from sklearn.tree import DecisionTreeClassifier\nX = [[1],[2],[3],[4],[5],[6]]\ny = [0,0,1,1,0,0]  # 1은 꽃길\nm = DecisionTreeClassifier(random_state=7).fit(X,y)", "2.5", "print(m.tree_.threshold[0])", "루트 노드는 0번이야."],
 ["도착지 개수", "꽃길 끝마다 작은 오두막이 하나씩 있어요. 트리가 오두막마다 등불을 달고 싶대요.\n더 갈라지지 않는 길 끝을 나뭇잎이라고 불러요. m에 나뭇잎이 몇 개인지 출력해요.", "from sklearn.tree import DecisionTreeClassifier\nX = [[1],[2],[3],[4],[5],[6]]\ny = [0,0,1,1,0,0]  # 1은 꽃길\nm = DecisionTreeClassifier(random_state=7).fit(X,y)", "3", "print(m.get_n_leaves())", "잎은 더 나뉘지 않는 노드야."],
 ["숲의 깊이", "가장 먼 집에 사는 아기 새가 집으로 돌아가요. 몇 번이나 갈림길을 지나야 할까요?\n가장 긴 길에서 선택하는 횟수가 나무의 깊이예요. m의 깊이를 출력해요.", "from sklearn.tree import DecisionTreeClassifier\nX = [[1],[2],[3],[4],[5],[6]]\ny = [0,0,1,1,0,0]  # 1은 꽃길\nm = DecisionTreeClassifier(random_state=7).fit(X,y)", "2", "depth = m.get_depth()\nprint(depth)", "뿌리에서 가장 먼 잎까지의 분기 수야."],
 ["한 번만 선택", "비가 쏟아져서 딱 한 번만 길을 고르는 짧은 길을 만들기로 했어요.\n깊이를 1로 정한 결정나무에 X와 y를 가르쳐요. 길 끝에 생긴 나뭇잎 수를 출력해요.", "from sklearn.tree import DecisionTreeClassifier\nX = [[1],[2],[3],[4],[5],[6]]\ny = [0,0,1,1,0,0]  # 1은 꽃길\nm = DecisionTreeClassifier(random_state=7).fit(X,y)", "2", "tree = DecisionTreeClassifier(max_depth=1)\ntree.fit(X, y)\nprint(tree.get_n_leaves())", "max_depth로 제한해."],
 ["정령의 결정", "나무정령이 갈림길을 자꾸 늘려요. “길을 다 맞힐 수만 있다면 짧은 길이 더 좋겠어!”\n깊이가 1, 2, 3인 나무를 차례로 만들고 X와 y로 학습해요. 연습 문제를 모두 맞힌 첫 번째 깊이를 출력해요.", "from sklearn.tree import DecisionTreeClassifier\nX = [[1],[2],[3],[4],[5],[6]]\ny = [0,0,1,1,0,0]  # 1은 꽃길\nm = DecisionTreeClassifier(random_state=7).fit(X,y)", "2", "for depth in [1, 2, 3]:\n    tree = DecisionTreeClassifier(max_depth=depth, random_state=7)\n    tree.fit(X, y)\n    if tree.score(X, y) == 1:\n        print(depth)\n        break", "각 깊이로 훈련한 뒤 score가 1인 최소 깊이를 찾아."]]],
[["랜덤포레스트 정글", "묘목 양성장", "투표 덩굴길", "확률 폭포", "특성 전망대", "정글 의회", "다수결 독재자", "앙상블 지휘자"], "앙상블·랜덤포레스트", "정글 대장 포레", "숲방울", "나무들의 투표", [
 ["숲의 대표단", "폭포 앞에 나무들이 모였어요. 다리를 건너도 되는지 한 그루씩 물어보려고 해요.\n이미 공부를 마친 숲 m에 나무가 모두 몇 그루 있는지 출력해요.", "from sklearn.ensemble import RandomForestClassifier\nX = [[-3],[-2],[-1],[1],[2],[3]]\ny = [0,0,0,1,1,1]\ntest = [[-2],[2],[3]]\n# 1은 안전, 0은 위험\nm = RandomForestClassifier(n_estimators=5, bootstrap=False, random_state=7).fit(X,y)", "5", "print(len(m.estimators_))", "estimators_는 나무 목록이야."],
 ["묘목 늘리기", "내일은 다른 숲에서 나무들이 찾아온대요. 포레가 이름표를 미리 준비하려고 해요.\nforest를 만들 때 정해 둔 나무 수를 찾아 출력해요.", "from sklearn.ensemble import RandomForestClassifier\nX = [[-3],[-2],[-1],[1],[2],[3]]\ny = [0,0,0,1,1,1]\ntest = [[-2],[2],[3]]\n# 1은 안전, 0은 위험\nm = RandomForestClassifier(n_estimators=5, bootstrap=False, random_state=7).fit(X,y)\nforest = RandomForestClassifier(n_estimators=7)", "7", "print(forest.n_estimators)", "학습 전 설정값은 n_estimators에서 읽어."],
 ["정글의 판정", "다리 2번 앞에서 새끼 사슴이 발을 동동 굴러요. “여기로 건너도 괜찮을까요?”\n숲 m에 2를 넣고 숲이 고른 답을 출력해요. 안전하면 1, 위험하면 0이에요.", "from sklearn.ensemble import RandomForestClassifier\nX = [[-3],[-2],[-1],[1],[2],[3]]\ny = [0,0,0,1,1,1]\ntest = [[-2],[2],[3]]\n# 1은 안전, 0은 위험\nm = RandomForestClassifier(n_estimators=5, bootstrap=False, random_state=7).fit(X,y)", "1", "print(m.predict([[2]])[0])", "여러 나무가 함께 분류해."],
 ["폭포의 안전도", "사슴은 다리가 얼마나 안전할지도 알고 싶대요. 포레가 나무들의 생각을 모아 보기로 했어요.\nm에서 2번 다리가 안전할 확률을 찾아요. 100을 곱하고 반올림해 출력해요.", "from sklearn.ensemble import RandomForestClassifier\nX = [[-3],[-2],[-1],[1],[2],[3]]\ny = [0,0,0,1,1,1]\ntest = [[-2],[2],[3]]\n# 1은 안전, 0은 위험\nm = RandomForestClassifier(n_estimators=5, bootstrap=False, random_state=7).fit(X,y)", "100", "probs = m.predict_proba([[2]])\nprint(round(probs[0, 1] * 100))", "각 나무의 클래스 확률을 평균해."],
 ["길잡이의 기준", "포레가 다리를 살펴본 기록을 펼쳤어요. 나무들이 가장 눈여겨본 단서는 무엇일까요?\nm이 매긴 중요도 중 가장 큰 값의 열 번호를 출력해요. 번호는 0부터 시작해요.", "from sklearn.ensemble import RandomForestClassifier\nX = [[-3],[-2],[-1],[1],[2],[3]]\ny = [0,0,0,1,1,1]\ntest = [[-2],[2],[3]]\n# 1은 안전, 0은 위험\nm = RandomForestClassifier(n_estimators=5, bootstrap=False, random_state=7).fit(X,y)", "0", "weights = m.feature_importances_\nindex = weights.argmax()\nprint(index)", "argmax는 최댓값 위치야."],
 ["의회의 재검표", "독재자가 투표함을 감췄어요. 포레가 나무들에게 다시 물었어요. “2번 다리가 안전하다고 생각하면 손을 들어 줘!”\nm 안의 나무에 하나씩 2를 넣어요. 안전하다는 답인 1을 고른 나무 수를 출력해요.", "from sklearn.ensemble import RandomForestClassifier\nX = [[-3],[-2],[-1],[1],[2],[3]]\ny = [0,0,0,1,1,1]\ntest = [[-2],[2],[3]]\n# 1은 안전, 0은 위험\nm = RandomForestClassifier(n_estimators=5, bootstrap=False, random_state=7).fit(X,y)", "5", "votes = []\nfor tree in m.estimators_:\n    votes.append(tree.predict([[2]])[0])\nprint(sum(votes))", "나무를 하나씩 꺼내 예측한 뒤 참인 개수를 세어."]]],
[["군집의 섬", "중심점 해변", "무리 나루", "산포 동굴", "팔꿈치 절벽", "슬라임 군도", "무리짓는 슬라임", "군집 항해사"], "K-Means·엘보우", "항해사 클러", "말랑이", "군집과 거리", [
 ["섬의 무리", "폭풍이 지나간 섬에 슬라임들이 옹기종기 모였어요. 한 무리에 집 한 채씩 지어 주려고 해요.\nm이 붙인 무리 번호를 살펴봐요. 서로 다른 번호가 몇 개인지 출력해요.", "from sklearn.cluster import KMeans\nX = [[0.],[1.],[2.],[10.],[11.],[12.]]\ndef cluster(k):\n    return KMeans(n_clusters=k,n_init=3,random_state=7).fit(X)\nm = cluster(2)", "2", "print(len(set(m.labels_)))", "labels_에 각 슬라임의 군집 번호가 있어."],
 ["서쪽 등대", "배가 길을 잃지 않도록 맨 왼쪽 무리의 한가운데에 등대를 세우기로 했어요.\nm이 찾은 무리의 중심 중 가장 작은 위치 값을 반올림해 출력해요.", "from sklearn.cluster import KMeans\nX = [[0.],[1.],[2.],[10.],[11.],[12.]]\ndef cluster(k):\n    return KMeans(n_clusters=k,n_init=3,random_state=7).fit(X)\nm = cluster(2)", "1", "print(round(m.cluster_centers_.min()))", "군집 번호 순서는 위치 순서와 다를 수 있어."],
 ["같은 배", "첫 번째 슬라임과 세 번째 슬라임이 손을 꼭 잡았어요. “우리 같은 배를 타도 될까?”\nm에서 두 슬라임의 무리 번호를 비교해요. 같은 무리면 1, 다르면 0을 출력해요.", "from sklearn.cluster import KMeans\nX = [[0.],[1.],[2.],[10.],[11.],[12.]]\ndef cluster(k):\n    return KMeans(n_clusters=k,n_init=3,random_state=7).fit(X)\nm = cluster(2)", "1", "print(int(m.labels_[0]==m.labels_[2]))", "두 라벨을 비교해."],
 ["흩어진 발자국", "슬라임들이 집에서 멀리 놀러 갔어요. 클러가 모두 얼마나 흩어졌는지 알아보려고 해요.\n집까지의 거리에 같은 거리를 한 번 더 곱해요. 이 값을 모두 더한 게 관성이에요. m이 계산한 관성을 반올림해 출력해요.", "from sklearn.cluster import KMeans\nX = [[0.],[1.],[2.],[10.],[11.],[12.]]\ndef cluster(k):\n    return KMeans(n_clusters=k,n_init=3,random_state=7).fit(X)\nm = cluster(2)", "4", "distance = m.inertia_\nprint(round(distance))", "inertia_가 작으면 군집 안에서 더 가까워."],
 ["팔꿈치 찾기", "집을 한 채 더 지으면 슬라임들이 집까지 가는 길이 짧아질까요?\n집이 1채일 때의 관성에서 2채일 때의 관성을 빼요. 차이를 반올림해 출력해요.", "from sklearn.cluster import KMeans\nX = [[0.],[1.],[2.],[10.],[11.],[12.]]\ndef cluster(k):\n    return KMeans(n_clusters=k,n_init=3,random_state=7).fit(X)\nm = cluster(2)", "150", "one = cluster(1).inertia_\ntwo = cluster(2).inertia_\nprint(round(one - two))", "이전 값에서 새 값을 빼."],
 ["슬라임의 이사", "슬라임들이 이삿짐을 다 쌌어요. 클러가 부탁했어요. “가까이 살 수 있는 만큼만 집을 짓자!”\ncluster에 1, 2, 3을 차례로 넣어요. 관성이 처음으로 5보다 작아지는 집의 수를 출력해요.", "from sklearn.cluster import KMeans\nX = [[0.],[1.],[2.],[10.],[11.],[12.]]\ndef cluster(k):\n    return KMeans(n_clusters=k,n_init=3,random_state=7).fit(X)\nm = cluster(2)", "2", "for k in [1, 2, 3]:\n    model = cluster(k)\n    if model.inertia_ < 5:\n        print(k)\n        break", "감소 폭이 꺾이는 곳을 보는 것이 엘보우야. 이번엔 기준값도 주어졌어."]]],
[["모델 평가 연구소", "정밀도 현미경실", "재현율 구조대", "조화평균 다리", "혼동행렬 금고", "최종 검증실", "과적합 박사", "평가 연구원"], "모델 평가", "연구원 에프원", "체크린", "오답 진단", [
 ["정확도 검사", "구조대에 새 경보기가 왔어요. 울려야 할 때 울리고 조용해야 할 때 잘 쉬었는지 살펴봐요.\n실제 기록 y와 경보기의 답 p가 같은 비율이 정확도예요. 100을 곱하고 반올림해 출력해요.", "from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, confusion_matrix\ny = [1,1,1,1,0,0,0,0] # 1은 구조 필요\np = [1,1,0,0,1,0,0,0] # 경보기 예측\ncm = confusion_matrix(y,p)", "62", "print(round(accuracy_score(y,p)*100))", "맞힌 개수를 전체로 나눠."],
 ["헛걸음 줄이기", "경보가 울려서 출동했는데 아무도 없는 집도 있었어요. 구조대가 출동 기록을 펼쳤어요.\n경보가 울린 곳 중 정말 도움이 필요했던 곳의 비율이 정밀도예요. 100을 곱하고 반올림해 출력해요.", "from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, confusion_matrix\ny = [1,1,1,1,0,0,0,0] # 1은 구조 필요\np = [1,1,0,0,1,0,0,0] # 경보기 예측\ncm = confusion_matrix(y,p)", "67", "print(round(precision_score(y,p)*100))", "예측이 1인 경우만 분모에 넣어."],
 ["놓친 구조 신호", "도움을 청했는데 경보가 울리지 않은 집이 있대요. 에프원이 한 집씩 다시 찾아갔어요.\n도움이 필요했던 집 중 경보가 울린 집의 비율이 재현율이에요. 100을 곱하고 반올림해 출력해요.", "from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, confusion_matrix\ny = [1,1,1,1,0,0,0,0] # 1은 구조 필요\np = [1,1,0,0,1,0,0,0] # 경보기 예측\ncm = confusion_matrix(y,p)", "50", "print(round(recall_score(y,p)*100))", "실제가 1인 경우가 분모야."],
 ["두 지표의 균형", "헛걸음도 줄이고, 도움을 청한 친구도 놓치고 싶지 않아요. 두 가지를 함께 살펴봐요.\n정밀도와 재현율을 함께 보는 점수가 F1이에요. y와 p로 F1을 구하고 100을 곱해 반올림한 뒤 출력해요.", "from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, confusion_matrix\ny = [1,1,1,1,0,0,0,0] # 1은 구조 필요\np = [1,1,0,0,1,0,0,0] # 경보기 예측\ncm = confusion_matrix(y,p)", "57", "score = f1_score(y, p)\nprint(round(score * 100))", "F1은 정밀도와 재현율의 조화평균이야."],
 ["혼동행렬 열쇠", "구조대가 놓친 집을 찾아 한 번 더 출발하려고 해요. 몇 집을 찾아가야 할까요?\ny와 p로 혼동행렬이라는 표를 만들어요. 실제로는 1인데 경보기가 0이라고 한 칸의 수를 출력해요.", "from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, confusion_matrix\ny = [1,1,1,1,0,0,0,0] # 1은 구조 필요\np = [1,1,0,0,1,0,0,0] # 경보기 예측", "2", "matrix = confusion_matrix(y, p)\nmissed = matrix[1, 0]\nprint(missed)", "행은 실제 값, 열은 예측값이야."],
 ["박사의 성적표", "박사가 “연습에서는 100점이었어!”라고 말했어요. 에프원이 처음 보는 문제에서도 그랬는지 물었어요.\ny와 p로 구한 정확도에 100을 곱해요. 100점에서 그 값을 뺀 뒤 반올림해 출력해요.", "from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, confusion_matrix\ny = [1,1,1,1,0,0,0,0] # 1은 구조 필요\np = [1,1,0,0,1,0,0,0] # 경보기 예측\ncm = confusion_matrix(y,p)", "38", "train = 100\nvalidation = accuracy_score(y, p) * 100\ngap = train - validation\nprint(round(gap))", "훈련과 검증의 격차가 크면 과적합을 의심해."]]],
[["하이퍼파라미터 성채", "교차검증 다리", "후보 조합실", "격자 탐색탑", "최적 설정 금고", "최종 튜닝실", "튜닝에 미친 과학자", "모델 조율사"], "교차검증·GridSearchCV", "조율사 그리드", "다이얼", "탐색 비용", [
 ["깊이 후보", "성문에 여러 갈래의 열쇠가 걸려 있어요. 그리드가 나무의 깊이에 따라 열쇠를 나누고 있어요.\ngrid에 있는 max_depth 후보가 몇 개인지 출력해요.", "from sklearn.model_selection import GridSearchCV, ParameterGrid, cross_val_score\nfrom sklearn.tree import DecisionTreeClassifier\nX = [[i] for i in range(12)]\ny = [0]*6 + [1]*6\ntree = DecisionTreeClassifier(random_state=7)\ngrid = {\"max_depth\":[1,2,3], \"min_samples_leaf\":[1,2]}\nsearch = GridSearchCV(tree,grid,cv=3,n_jobs=1)", "3", "print(len(grid[\"max_depth\"]))", "딕셔너리 키로 목록을 읽어."],
 ["검증 다리", "세 팀이 돌아가며 다리를 건넜어요. 한 팀이 시험을 볼 때마다 점수가 하나씩 남았어요.\n이렇게 번갈아 시험을 보는 걸 교차검증이라고 해요. scores에 담긴 점수 개수를 출력해요.", "from sklearn.model_selection import GridSearchCV, ParameterGrid, cross_val_score\nfrom sklearn.tree import DecisionTreeClassifier\nX = [[i] for i in range(12)]\ny = [0]*6 + [1]*6\ntree = DecisionTreeClassifier(random_state=7)\ngrid = {\"max_depth\":[1,2,3], \"min_samples_leaf\":[1,2]}\nsearch = GridSearchCV(tree,grid,cv=3,n_jobs=1)\nscores = cross_val_score(tree, X, y, cv=3)", "3", "print(len(scores))", "점수가 담긴 배열에 len을 써 봐."],
 ["조합의 방", "성문을 열려면 두 다이얼을 맞춰야 해요. 그리드는 가능한 짝을 하나도 빠짐없이 적고 싶대요.\nParameterGrid로 grid의 설정을 하나씩 짝지어요. 만들 수 있는 조합 수를 출력해요.", "from sklearn.model_selection import GridSearchCV, ParameterGrid, cross_val_score\nfrom sklearn.tree import DecisionTreeClassifier\nX = [[i] for i in range(12)]\ny = [0]*6 + [1]*6\ntree = DecisionTreeClassifier(random_state=7)\ngrid = {\"max_depth\":[1,2,3], \"min_samples_leaf\":[1,2]}\nsearch = GridSearchCV(tree,grid,cv=3,n_jobs=1)", "6", "print(len(ParameterGrid(grid)))", "서로 다른 두 설정의 후보 수를 곱해."],
 ["탐색 비용", "전구가 한 번 시험할 때마다 반짝여요. 설정 하나를 시험하려면 세 팀이 모두 돌아가며 시험을 봐야 해요.\n조합 수에 search.cv를 곱해 훈련 횟수를 출력해요. 마지막에 한 번 더 배우는 횟수는 아직 빼 두세요.", "from sklearn.model_selection import GridSearchCV, ParameterGrid, cross_val_score\nfrom sklearn.tree import DecisionTreeClassifier\nX = [[i] for i in range(12)]\ny = [0]*6 + [1]*6\ntree = DecisionTreeClassifier(random_state=7)\ngrid = {\"max_depth\":[1,2,3], \"min_samples_leaf\":[1,2]}\nsearch = GridSearchCV(tree,grid,cv=3,n_jobs=1)", "18", "combinations = len(ParameterGrid(grid))\nprint(combinations * search.cv)", "조합 수에 분할 수를 곱해."],
 ["첫 번째 최적 설정", "드디어 가장 높은 점수를 받은 열쇠를 찾았어요. 그리드가 열쇠에 새길 숫자를 기다려요.\nsearch에 X와 y를 넣어 학습해요. 최고 점수를 받은 설정 best_params_에서 max_depth를 꺼내 출력해요.", "from sklearn.model_selection import GridSearchCV, ParameterGrid, cross_val_score\nfrom sklearn.tree import DecisionTreeClassifier\nX = [[i] for i in range(12)]\ny = [0]*6 + [1]*6\ntree = DecisionTreeClassifier(random_state=7)\ngrid = {\"max_depth\":[1,2,3], \"min_samples_leaf\":[1,2]}\nsearch = GridSearchCV(tree,grid,cv=3,n_jobs=1)", "1", "search.fit(X, y)\nparams = search.best_params_\nprint(params[\"max_depth\"])", "동점이면 먼저 검사한 조합을 선택해."],
 ["마지막 튜닝", "성문이 열리다 말고 멈췄어요. 과학자가 마지막 한 번에 쓸 전기를 깜빡했대요. “이번엔 끝까지 세어 줄래?”\nsearch를 학습해요. 시험한 설정 수에 나눈 묶음 수를 곱해요. 가장 좋은 설정으로 다시 배우는 한 번까지 더해 총횟수를 출력해요.", "from sklearn.model_selection import GridSearchCV, ParameterGrid, cross_val_score\nfrom sklearn.tree import DecisionTreeClassifier\nX = [[i] for i in range(12)]\ny = [0]*6 + [1]*6\ntree = DecisionTreeClassifier(random_state=7)\ngrid = {\"max_depth\":[1,2,3], \"min_samples_leaf\":[1,2]}\nsearch = GridSearchCV(tree,grid,cv=3,n_jobs=1)", "19", "search.fit(X, y)\ncandidates = len(search.cv_results_[\"params\"])\nfolds = search.n_splits_\ntotal = candidates * folds + 1\nprint(total)", "cv_results_의 params는 후보 목록이고 n_splits_는 분할 수야."]]]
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
curriculumChapters.push({name:'그래프 그리기',boss:'색연필 도둑 삐뚤몬',tasks:[["막대그래프", "빵집 주인 토리가 오늘 팔린 빵을 셌어요. 어떤 빵이 인기가 많은지 한눈에 보고 싶대요.\n빵 이름 breads를 가로축, 판매량 sales를 세로축으로 막대그래프를 그려 주세요.", "breads = [\"Bread\", \"Cake\", \"Cookie\"]\nsales = [8, 12, 6]", "graph:bar", "plt.bar(breads, sales)\nplt.show()", "plt.bar(가로축, 세로축)으로 막대를 그려요.", "막대그래프는 종류마다 얼마나 많은지 비교할 때 써요.", {"kind": "bar", "label": "막대그래프", "x": ["Bread", "Cake", "Cookie"], "y": [8, 12, 6]}], ["선그래프", "토리가 사흘 동안 팔린 우유를 기록했어요. 하루하루 얼마나 바뀌었는지 보고 싶대요.\n날짜 days를 가로축, 판매량 milk를 세로축으로 선그래프를 그려 주세요.", "days = [1, 2, 3, 4, 5]\nmilk = [4, 7, 5, 9, 12]", "graph:line", "plt.plot(days, milk)\nplt.show()", "plt.plot(가로축, 세로축)을 사용해요.", "시간에 따라 값이 오르거나 내리는지 살펴봐요.", {"kind": "plot", "label": "선그래프", "x": [1, 2, 3, 4, 5], "y": [4, 7, 5, 9, 12]}], ["산점도", "꽃집 토끼가 햇빛을 많이 받은 꽃일수록 키가 더 큰지 궁금해요.\nsun은 햇빛을 받은 시간, height는 꽃의 키예요. sun을 가로축, height를 세로축으로 산점도를 그려 주세요.", "sun = [1, 2, 3, 4, 5]\nheight = [3, 4, 7, 6, 10]", "graph:scatter", "plt.scatter(sun, height)\nplt.show()", "plt.scatter(x, y)를 쓰면 짝마다 점 하나가 찍혀요.", "두 숫자 사이에 어떤 관계가 있는지 점으로 살펴봐요.", {"kind": "scatter", "label": "산점도", "x": [1, 2, 3, 4, 5], "y": [3, 4, 7, 6, 10]}], ["히스토그램", "학교 선생님이 친구들의 시험 점수를 모았어요. 어느 점수대에 친구가 많이 모였는지 보고 싶대요.\nscores의 점수 분포를 히스토그램으로 그려 주세요. 구간 개수는 자유롭게 골라요.", "scores = [45, 50, 50, 60, 65, 65, 70, 75, 85, 90, 95, 100]", "graph:hist", "plt.hist(scores, bins=5)\nplt.title(\"Score distribution\")\nplt.show()", "plt.hist(숫자 목록, bins=구간 수)로 그려요.", "여러 값이 어느 구간에 얼마나 모였는지 비교하는 그림이에요.", {"kind": "hist", "label": "히스토그램", "x": [45, 50, 50, 60, 65, 65, 70, 75, 85, 90, 95, 100]}], ["상자그림", "과수원에서 사과의 무게를 쟀어요. 유난히 큰 사과가 있는지 상자로 살펴보고 싶대요.\nweights에 있는 모든 사과 무게로 상자그림을 그려 주세요.", "weights = [90, 95, 100, 102, 105, 108, 110, 160]", "graph:box", "plt.boxplot(weights)\nplt.ylabel(\"Weight (g)\")\nplt.show()", "plt.boxplot(숫자 목록)으로 그려요.", "가운데 값과 데이터가 퍼진 정도, 멀리 떨어진 값을 확인하는 그림이에요.", {"kind": "boxplot", "label": "상자그림", "x": [90, 95, 100, 102, 105, 108, 110, 160]}], ["원그래프 결전", "색연필 도둑이 축제 안내판을 지웠어요. 토리가 과일 가게에서 사과, 배, 귤의 판매 비중을 다시 그려 달라고 부탁해요.\nfruits는 과일 이름, amounts는 각각의 판매량이에요. 원그래프를 그리고 과일 이름을 labels로 붙여 주세요.", "fruits = [\"Apple\", \"Pear\", \"Orange\"]\namounts = [30, 20, 50]", "graph:pie", "plt.pie(amounts, labels=fruits, autopct=\"%1.0f%%\")\nplt.title(\"Fruit sales\")\nplt.show()", "plt.pie(수량 목록, labels=이름 목록)으로 그려요. autopct는 선택이에요.", "원을 판매 비율대로 나눠 그려요. 이름을 붙이면 어느 조각인지 알아볼 수 있어요.", {"kind": "pie", "label": "원그래프", "x": [30, 20, 50], "labels": ["Apple", "Pear", "Orange"]}]]});
routes.push(['알록달록 그래프 마을','물결 선다리','점점 꽃밭','분포의 모래언덕','상자 과수원','색연필 미술관','색연필 도둑 삐뚤몬','그래프 마법사','알록달록 축제']);
guidesByChapter.push('그림지기 토리');festivals.push({host:'팔레트',kind:'pair',title:'알록달록 축제'});festivalHosts.push('팔레트');
villageHouses.push([168,690]);stationOrder.push([2,0,1]);plazas.push([375,283,174,[950,1055,1440],[[1003,218],[1440,130]],[[1020,134],[1400,176]],[1020,1350,1440]]);
trails.push(trails[7].map((row,r)=>row.map(([x,y,...rest])=>[x+12+(r===3?0:75),y,...rest])));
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
 '최종 학습 한 번까지 전력이 딱 맞아. 성문에 불이 들어왔어!',
 '안내판에 알록달록한 그래프가 돌아왔어. 이제 그래프로 데이터를 살펴보자!'
];
// All towns share the same arcade. Keep their historic game titles and experiment routes.
festivalHosts.fill('모모 오락실');
function makeCurriculum(templates){
 const palette=templates.filter(z=>!z.boss);
 return curriculumChapters.flatMap((chapter,c)=>chapter.tasks.map(([title,story,setup,answer,solution,hint,idea,graphTask],n)=>{
  const proto=templates[Math.min(palette.length-1,(c*5+n)%palette.length)];
  const boss=n===5,climb=n===4;
  const type=['gather',...['order','hunt','hold'].map((_,j)=>['order','hunt','hold'][(j+c)%3]),'climb','strike'][n];
  const token=['햇살 씨앗','꼬마 버섯','물방울','음표','별사탕','눈꽃','붕어빵','별똥별','데이터 칩','이웃 별','밀가루 포대','승차권','나뭇잎','투표함','슬라임','구급 상자','톱니바퀴','색연필'][c];
  const item={gather:token,order:'번호 순서대로',hunt:'몬스터 처치',hold:'멈춰서 충전',climb:'정상 보물',strike:'봉인 타격'}[type];
  const mission={gather:'마을에서 '+token+' 3개를 찾아요.',order:'1번, 2번, 3번 발판을 차례로 밟아요.',hunt:'몬스터 세 마리를 물리쳐요.',hold:'발판마다 빛이 다 찰 때까지 서 있어요. 모두 세 곳이에요.',climb:'발판을 타고 꼭대기에 올라가 보물 상자를 열어요.',strike:'발판 위에 있는 봉인 세 개를 공격해서 깨요.'}[type];
  const layout=n===0?{}:fieldLayout(c,n-1);
  if(n===0){layout.chapter=c;placeRestaurant(layout,null);}
  // Reused paths sometimes originated as a monster-hunt route without target coordinates.
  // Place three distinct quest objects on actual walkable platforms, not in mid-air.
  if(['order','hold','strike'].includes(type)&&
     (layout.items.length!==3||layout.items.filter(Boolean).length!==3)){
   const ledges=[...layout.platforms].sort((a,b)=>(a[0]+a[2]/2)-(b[0]+b[2]/2));
   layout.items=[ledges[0],ledges[Math.floor((ledges.length-1)/2)],ledges.at(-1)].map(([x,y,w])=>[Math.round(x+w/2),y-25]);
  }
  return {...proto,...layout,name:routes[c][n],village:n===0,guideX:n===0?layout.guideX:195,honor:routes[c][7],eventKind:festivals[c].kind,eventHost:festivalHosts[c],eventName:routes[c][8],npc:guidesByChapter[c],
   title,story,mission,setup,code:'',answer,solution,graphTask,hints:scaffold(solution,hint,idea||modelIdeas[c-10]?.[n]||story.split(/(?<=[.!?]) /).slice(1).join(' ').replace('출력해 줘.','구하는 게 목표야.')),
   boss:boss?chapter.boss:undefined,chapter:c,questType:type,order:c%2?[1,0,2]:[0,2,1],
   desc:story.split('\n')[0],
   finish:boss?endings[c]+' 방패가 풀렸어! 보스에게 도전해 봐.':title+' 해결! 다음은 ‘'+chapter.tasks[n+1][0]+'’이야.',
   item,
   foes:boss?[[570,36],[740,52],[970,38],[1160,51],[1390,40],[1590,53]]:n===0?[]:type==='hunt'?[[454,54],[690,75],[960,52],[1230,63],[1480,47]]:proto.foes,
   span:climb?1800:Math.max(1750,proto.span)
  };
 }));
}
if(typeof module!=='undefined')module.exports={curriculumChapters,makeCurriculum,fieldLayout};
