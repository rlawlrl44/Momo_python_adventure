'use strict';
const GROUND=389;
const zones=[
 {name:'달콩 마을',npc:'단풍 우체국장',title:'하루에 몇 통쯤 배달했을까?',item:'쪽지',span:1500, sky:['#7ab9df','#d4edc6'],grass:'#78ab69',soil:'#98765d',back:'#7cbba4',far:'#a7d6c6',
 desc:'바람 때문에 배달 쪽지 세 장을 놓쳤어. 길을 따라 전부 주워 와 줄래?',finish:'덕분에 우체국 표지판을 고쳤어! 이제 오른쪽 문을 지나 버섯숲으로 가 봐.',
 story:'사흘 동안 배달한 편지 수를 쪽지에 적어 뒀어. 하루에 평균 몇 통을 배달했는지 알아봐 줄래? 사흘 치를 다 더해서 3으로 나누고, 나온 숫자만 출력해 줘.',code:'records = [12, 15, 18]\n\n# 평균을 계산하고 print()로 출력하세요.\n',hints:['예를 들어 이틀에 4통, 8통을 배달했다면 하루 평균은 (4 + 8) ÷ 2야.','sum(records)는 전체 편지 수, len(records)는 기록한 날의 수야. 파이썬에서 나눗셈 기호는 /야.'],answer:15,
 platforms:[[438,314,132],[795,287,150],[1100,321,132]],items:[[498,287],[852,260],[1164,294]],foes:[]},
 {name:'몽글 버섯숲',npc:'버섯 지킴이 루루',title:'가장 싼 것과 비싼 것, 얼마 차이야?',item:'가격표',span:1730,sky:['#557ab3','#b8d6af'],grass:'#64a878',soil:'#555150',back:'#42897c',far:'#7db19c',
 desc:'숲 장터의 가격표가 흩어졌어. 버섯 발판을 밟고 세 장을 찾아 줘. 슬라임은 점프로 피할 수 있어.',finish:'숲 장터가 다시 열렸어. 오른쪽 관문 너머 수정 동굴을 찾아가 봐!',
 story:'오늘 장터에 물건이 세 개 있어. 제일 비싼 것보다 제일 싼 게 몇 원이나 저렴한지 알고 싶어. 가장 비싼 가격에서 가장 싼 가격을 빼고, 차이만 숫자로 출력해 줘.',code:'prices = [1100, 1450, 900]\n\n# 가격 범위를 계산하고 print()로 출력하세요.\n',hints:['500원, 600원, 800원이라면 800원과 500원만 비교하면 돼.','max(prices)와 min(prices)로 두 가격을 찾을 수 있어. 큰 숫자에서 작은 숫자를 빼 봐.'],answer:550,
 platforms:[[455,310,148],[848,302,156],[1238,286,163]],items:[[524,283],[914,276],[1309,259]],foes:[[680,45],[1100,60]]},
 {name:'별빛 수정 동굴',npc:'빛지기 코코',title:'별빛 조각을 작은 순서로 놓아 줘',item:'별빛 조각',span:1900,sky:['#29274d','#5c537d'],grass:'#9981b7',soil:'#4d3a65',back:'#534771',far:'#74618d',
 desc:'별빛 조각을 크기순으로 놓아야 동굴 끝 문을 열 수 있어. 우선 발판에 흩어진 세 조각부터 찾아 줄래?',finish:'문이 열렸어! 오른쪽 끝에서 별빛 왕관을 받으면 강 건너 마을로 갈 수 있어.',
 story:'조각마다 숫자가 적혀 있어. 숫자 다섯 개를 작은 것부터 늘어놓았을 때, 딱 가운데인 세 번째 숫자가 뭐야? 그 숫자만 출력해 줘.',code:'crystals = [42, 22, 18, 33, 25]\n\n# 크기순으로 정렬한 뒤 가운데 값을 print()로 출력하세요.\n',hints:['[8, 2, 5]를 작은 순서로 놓으면 [2, 5, 8]이야. 가운데는 5지.','sorted(crystals)로 순서를 바꾸고, 그 결과에서 세 번째를 꺼내 봐. 파이썬은 첫 번째 자리를 0으로 세니까 세 번째는 [2]야.'],answer:25,
 platforms:[[435,310,125],[897,284,160],[1370,310,140]],items:[[502,283],[970,257],[1436,283]],foes:[[730,58],[1204,64],[1612,57]]},
 {name:'바람개울 선착장',npc:'뱃사공 두리',title:'무거운 상자가 몇 개야?',item:'화물 딱지',span:1780,sky:['#558cba','#b6edda'],grass:'#599e98',soil:'#556670',back:'#548f9b',far:'#83c4c2',
 desc:'상자 무게를 확인할 화물 딱지 세 장이 날아갔어. 물가 발판 근처에서 찾아와 줘.',
 finish:'덕분에 배에 실을 무거운 짐을 찾았어. 포털을 지나면 햇살 언덕이야.',
 story:'상자 다섯 개 중 10kg 이상인 상자가 몇 개인지 세어 줘. 10kg짜리도 포함이야. 아래 코드에는 상자를 하나씩 보는 부분이 이미 있어. 조건에 맞을 때 개수가 늘어나도록 숫자 0을 바꿔봐.',
 code:'weights = [8, 10, 13, 7, 12]\ncount = 0\n\nfor weight in weights:\n    if weight >= 10:\n        count += 0  # 조건에 맞는 상자를 발견했을 때 몇 개를 더할까?\n\nprint(count)\n',
 hints:['가벼운 상자는 건너뛰고, 10kg 이상인 상자를 만날 때마다 개수를 늘려.','>=는 ‘같거나 더 크다’는 뜻이야. count += 숫자는 지금 개수에 그 숫자를 더해.'],answer:3,
 platforms:[[409,314,144],[823,289,150],[1260,315,137]],items:[[481,287],[896,262],[1327,288]],foes:[[687,45],[1100,53]]},
 {name:'햇살 언덕 장터',npc:'가게 주인 토리',title:'예산 안에 드는 물건의 평균 가격',item:'장바구니 쪽지',span:1870,sky:['#e39b84','#f4e4b1'],grass:'#c0a766',soil:'#865f54',back:'#b88b6d',far:'#e0b181',
 desc:'손님이 가진 돈으로 살 수 있는 물건을 찾아주려 해. 날아간 장바구니 쪽지 세 장을 모아 줘.',
 finish:'손님한테 알맞은 물건을 알려줄 수 있겠다! 오른쪽 포털을 지나면 원정대 광장이야.',
 story:'손님에겐 1,200원이 있어. 1,200원 이하인 물건만 골라서 평균 가격을 구해 줘. 고르는 부분은 이미 만들어 뒀어. 골라낸 가격이 든 picked를 써서, 첫 퀘스트에서 했던 것처럼 평균을 내 봐.',
 code:'prices = [900, 1700, 1100, 1400, 1000]\npicked = []\n\nfor price in prices:\n    if price <= 1200:\n        picked.append(price)\n\n# picked에 들어 있는 가격의 평균을 구하고, 숫자만 출력해 봐.\n',
 hints:['picked에는 예산에 맞는 가격만 들어 있어. print(picked)로 먼저 확인해도 좋아.','처음 우체국 퀘스트와 같아. picked의 가격을 모두 더한 다음, picked에 들어 있는 가격의 개수로 나눠 봐.'],answer:1000,
 platforms:[[438,313,146],[895,287,159],[1347,303,160]],items:[[510,286],[972,260],[1426,276]],foes:[[690,56],[1180,61],[1640,60]]},
 {name:'EDA 던전 · 분포의 방',boss:'분포를 뒤집는 이상치',npc:'도우미 누리',title:'EDA 보스 방패를 푸는 숫자 암호',item:'암호 조각',span:1870,sky:['#82b7cd','#f0dfb0'],grass:'#9cbc82',soil:'#89755d',back:'#86b7aa',far:'#b2d8b6',
 desc:'광장 끝 보스의 방패를 풀려면 암호 조각 세 개와 파이썬 계산이 필요해. 옆의 컴퓨터 게시판에서는 친구들과 풀이 힌트를 나눌 수 있어.',
 finish:'방패가 풀렸어! 이제 보스에게 가까이 가서 공격을 세 번 맞혀 줘.',
 story:'보스 방패에는 숫자 여섯 개가 적혀 있어. 15 이상이면서 짝수인 숫자만 고른 다음 그 숫자들의 평균을 출력해 줘. 고른 숫자를 담을 selected는 이미 준비했어. for문 안의 조건과 마지막 평균 계산을 완성해 봐.',
 code:'scores = [8, 12, 17, 22, 25, 30]\nselected = []\n\nfor score in scores:\n    # 15 이상이고 짝수인 점수만 selected에 넣어 봐.\n    pass\n\n# selected의 평균을 print()로 출력해 봐.\n',
 hints:['15 이상인 숫자 중 2로 나눠 나머지가 0인 것만 골라. 짝수 검사는 score % 2 == 0이야.','if score >= 15 and score % 2 == 0: 아래에 selected.append(score)를 적어. 그다음 sum(selected) / len(selected)를 출력해.'],answer:26,
 platforms:[[470,314,146],[907,292,152],[1320,315,148]],items:[[535,286],[970,264],[1382,286]],foes:[[570,36],[720,53],[960,36],[1140,56],[1380,42],[1580,50]]},
 {name:'EDA 던전 · 결측의 숲',npc:'데이터 탐정 수리',title:'빠진 값은 몇 개일까?',item:'빈칸 기록',span:1760,sky:['#99c5bf','#dcecc5'],grass:'#72aa91',soil:'#657d73',back:'#84b6ae',far:'#b7d1ae',
 desc:'빈칸 기록 세 장을 찾고 빠진 데이터의 개수를 세어 봐.',finish:'빠진 값의 수를 찾았어. 다음 방에서도 관찰을 이어 가자.',story:'하루 관측값 중 None은 기록이 빠졌다는 뜻이야. 빠진 값이 몇 개인지 출력해 줘.',code:'values = [12, None, 15, None, 18, 20]\n\n# None의 개수를 출력하세요.\n',hints:['None은 값이 없다는 뜻이야.','values.count(None)을 사용해 봐.'],answer:2,platforms:[[440,310,140],[800,285,140],[1240,300,150]],items:[[500,283],[860,258],[1300,273]],foes:[[600,40],[760,46],[1000,42],[1180,48],[1450,45],[1570,40]]},
 {name:'EDA 던전 · 중앙값 계단',npc:'계단지기 리리',title:'가운데 값은 무엇일까?',item:'중앙값 보물',questType:'climb',span:1800,sky:['#9fb9da','#ebdbf3'],grass:'#8c9ac2',soil:'#685e84',back:'#8fa8cc',far:'#b7afd6',
 desc:'계단을 끝까지 올라 보물 상자를 열어 줘. 내려갈 때는 Alt+↓를 눌러 발판 아래로 통과할 수 있어.',finish:'높은 곳에 숨겨진 중앙값 보물을 찾았어!',story:'숫자 7개를 오름차순으로 놓으면 가운데는 네 번째야. 그 값을 출력해 줘.',code:'numbers = [9, 2, 11, 5, 7, 3, 15]\n\n# 정렬한 뒤 중앙값을 출력하세요.\n',hints:['sorted()로 정렬해 봐.','7개 중 네 번째는 인덱스 3이야.'],answer:7,platforms:[[400,330,120],[600,288,120],[810,247,120],[1020,207,120],[1240,168,120],[1460,130,180]],items:[[1535,103]],foes:[[650,32],[930,38],[1180,40],[1390,38],[1650,42]]},
 {name:'EDA 던전 · 묶음 비교',npc:'비교요정 보리',title:'두 모둠의 평균 차이',item:'비교 카드',span:1780,sky:['#8cb7bd','#dce4ca'],grass:'#83ad83',soil:'#697b68',back:'#77a6a8',far:'#b1cbb0',
 desc:'비교 카드를 모아 두 모둠의 평균 차이를 살펴보자.',finish:'두 모둠의 차이를 잘 설명했어!',story:'A 모둠과 B 모둠의 평균을 각각 구하고, A 평균에서 B 평균을 뺀 숫자를 출력해 줘.',code:'group_a = [8, 10, 12]\ngroup_b = [4, 6, 8]\n\n# 두 평균의 차이를 출력하세요.\n',hints:['각 리스트의 합계를 개수로 나눠.','sum(group_a)/len(group_a) - sum(group_b)/len(group_b)'],answer:4,platforms:[[450,310,145],[820,288,150],[1260,300,155]],items:[[510,283],[880,261],[1320,273]],foes:[[600,45],[800,44],[1020,40],[1210,45],[1440,45],[1590,42]]},
 {name:'시계열 던전 · 추세 관측소',npc:'관측가 모아',title:'처음보다 마지막이 얼마나 올랐을까?',item:'날짜 기록',span:1840,sky:['#6c98c2','#dce4ea'],grass:'#91a8b9',soil:'#697688',back:'#688fb1',far:'#a4c2d3',
 desc:'날짜 기록을 모아 시간에 따른 변화량을 찾아 줘.',finish:'첫날과 마지막 날을 잘 비교했어!',story:'월요일부터 금요일까지의 환율이야. 금요일 값에서 월요일 값을 뺀 변화량만 출력해 줘.',code:'rates = [1390, 1393, 1391, 1398, 1400]\n\n# 마지막 값 - 첫 값\n',hints:['리스트의 첫 번째와 마지막 값을 사용해.','rates[-1] - rates[0]'],answer:10,platforms:[[450,310,145],[850,288,150],[1280,296,155]],items:[[510,283],[910,261],[1340,269]],foes:[[600,48],[790,46],[1040,40],[1200,52],[1470,45],[1660,45]]},
 {name:'시계열 던전 · 계절의 탑',npc:'계절지기 솔',title:'이동 평균을 구해 볼까?',item:'계절 보물',questType:'climb',span:1860,sky:['#697eb1','#dbcbe1'],grass:'#9a98bd',soil:'#655b85',back:'#777caf',far:'#b0a7d1',
 desc:'높은 탑의 계단을 올라 보물을 찾고 최근 3일 평균을 구해 줘.',finish:'계절의 탑 보물을 찾아냈어!',story:'최근 3일의 값만 골라 평균을 출력해 줘. 이전 날의 값은 제외해.',code:'visitors = [10, 12, 14, 18, 22]\n\n# 마지막 3개 값의 평균을 출력하세요.\n',hints:['visitors[-3:]은 마지막 세 개야.','sum(visitors[-3:]) / len(visitors[-3:])'],answer:18,platforms:[[430,330,125],[650,290,120],[870,250,120],[1090,210,120],[1320,168,120],[1550,130,190]],items:[[1640,103]],foes:[[720,45],[960,45],[1190,42],[1430,45],[1760,45]]},
 {name:'시계열 던전 · 예측의 방',boss:'내일도 똑같겠지? 봇',npc:'시간지기 미루',title:'시계열 보스의 다음 값 예측',item:'예측 단서',span:1950,sky:['#515c96','#b9b9df'],grass:'#888bb3',soil:'#514d75',back:'#5f76a1',far:'#929cc6',
 desc:'규칙을 숨긴 예측의 방이야. 단서를 모아 다음 값을 계산하면 보스의 방패가 풀려.',finish:'예측 방패가 풀렸어! 보스를 이기고 깃발을 올려 줘.',story:'방문자 수는 하루에 3명씩 늘어. 마지막 날 다음 날의 방문자 수를 출력해 줘. 마지막 두 날의 차이를 이용해 봐.',code:'visitors = [10, 13, 16, 19, 22]\n\n# 다음 날의 방문자 수를 출력하세요.\n',hints:['마지막 값에 최근 증가량을 더해.','visitors[-1] + (visitors[-1] - visitors[-2])'],answer:25,platforms:[[470,314,146],[907,292,152],[1320,315,148]],items:[[535,286],[970,264],[1382,286]],foes:[[570,40],[720,53],[960,40],[1140,56],[1380,42],[1610,52]]}
];
const animals=['rabbit','tiger','lion','fox','bear','cat'];
zones[5].name='숫자 성채 · 첫 보스';zones[5].boss='암호를 먹는 숫자 괴물';
const bridgeTasks=[
 ['자료 마을 · 리스트 창고','자료지기 두두','리스트에는 몇 개가 있을까?','상자 라벨','labels = ["A", "B", "C", "D"]\n\n# 라벨 개수를 출력해 주세요.\n',4,'len(labels)을 쓰면 리스트 안에 몇 개가 있는지 알 수 있어.'],
 ['자료 마을 · 행과 열','표지기 하니','두 번째 행의 값을 읽어 봐','표 조각','rows = [["월", 12], ["화", 15], ["수", 18]]\n\n# 화요일의 숫자만 출력해 주세요.\n',15,'두 번째 행은 rows[1], 숫자는 그 안의 [1]이야.'],
 ['자료 마을 · 빈칸 찾기','기록가 라미','기록이 빠진 날 찾기','빈칸 기록','values = [12, None, 15, None, 18]\n\n# None이 몇 개인지 출력해 주세요.\n',2,'None은 비어 있는 값이야. values.count(None)을 사용해 봐.'],
 ['자료 마을 · 순서 계단','계단지기 로로','숫자를 순서대로 정리해 봐','정렬 보물','scores = [9, 3, 7, 5, 11]\n\n# 작은 순서로 정렬하고 맨 앞 숫자를 출력해 주세요.\n',3,'sorted(scores)[0]을 사용해 봐.'],
 ['자료 마을 · 평균 다리','평균지기 무무','표에서 평균을 구해 볼까?','평균 카드','rows = [["월", 12], ["화", 15], ["수", 18]]\nvalues = [row[1] for row in rows]\n\n# values의 평균을 출력해 주세요.\n',15,'sum(values) / len(values)로 계산할 수 있어.']
];
const bridge=bridgeTasks.map(([name,npc,title,item,code,answer,hint],i)=>({name,npc,title,item,span:1760,sky:i%2?['#85b8d7','#d8e6ca']:['#8ab6ba','#e2e9c9'],grass:'#84ac88',soil:'#777960',back:'#94b9ab',far:'#b2d4bc',desc:'자료를 읽는 연습을 해 보자. 길에 흩어진 '+item+'을 찾아 줘.',finish:'좋았어! 자료를 읽는 힘이 조금 더 자랐어.',story:'표와 리스트를 한 칸씩 살펴봐. '+title+' 숫자만 출력해 줘.',code,hints:[hint,'코드를 조금씩 바꿔서 Ctrl+Enter로 확인해 봐.'],answer,platforms:i===3?[[420,330,130],[650,284,130],[890,240,130],[1130,195,130],[1380,150,150]]:[[440,312,140],[820,288,150],[1250,300,150]],items:i===3?[[1450,121]]:[[500,285],[880,261],[1310,273]],questType:i===3?'climb':undefined,foes:[[570,35],[760,40],[960,42],[1160,45],[1380,40],[1570,42]]}));
bridge.push({name:'자료 마을 · EDA 입구',boss:'빈칸 투성이 데이터 덩어리',npc:'탐정 쿠키',title:'자료 마을 보스의 빈칸 암호',item:'자료 단서',span:1900,sky:['#638cb0','#c2d4d2'],grass:'#82a4a1',soil:'#627478',back:'#6b9ba2',far:'#a4babb',desc:'자료 단서를 모으고 빈칸을 세면 EDA 입구가 열려.',finish:'이제 EDA 던전으로 가서 자료의 모양과 차이를 살펴보자.',story:'관측값에서 빠진 값(None)을 제외하고 남은 숫자의 평균을 출력해 줘.',code:'values = [10, None, 20, 30, None]\nvalid = [v for v in values if v is not None]\n\n# valid의 평균을 출력해 주세요.\n',hints:['valid에는 숫자만 남아 있어.','sum(valid) / len(valid)'],answer:20,platforms:[[460,312,140],[850,285,150],[1280,300,150]],items:[[520,285],[910,258],[1340,273]],foes:[[560,40],[760,45],[990,40],[1170,45],[1400,45],[1620,50]]});
zones.splice(6,0,...bridge);
zones[17].boss='내일도 똑같겠지? 봇';
const oldQuestList=zones.slice();
const makeNewCurriculum=typeof module!=='undefined'?require('./curriculum.js').makeCurriculum:makeCurriculum;
zones.splice(0,zones.length,...makeNewCurriculum(oldQuestList));
const dungeonLayout=typeof module!=='undefined'?require('./curriculum.js').fieldLayout:fieldLayout;
const advancedRules=typeof module!=='undefined'?require('./advanced.js'):advanced;
zones[0].name=oldQuestList[0].name;
for(let stage=0;stage<advancedRules.stageCount;stage++){
 const base=zones[advancedRules.bossFor(stage)];
 const themes=[['#7995ab','#cfdfc8','#88b997','#5c776d'],['#9483ac','#e1cbe6','#b49cca','#775b86'],['#6f9ea9','#dae8c8','#84b9a8','#557b80'],['#9d8bb5','#edcbd5','#bc9fbe','#795e7e']];
 const [dark,light,grass,soil]=themes[stage%themes.length];
 zones.push({...base,name:advancedRules.names[stage]+' 심화 던전',boss:undefined,chapter:stage,npc:'심화 안내원 '+['모모','루루','코코','두두','하니','라미','수리','미루'][stage],
   sky:[dark,light],far:light,back:dark,grass,soil,...dungeonLayout(stage,5),questType:'advanced',foes:[[410,49,1.7],[650,60,1.5],[980,55,1.9],[1270,68,1.9]],span:1530});
}
function isSpecialItem(item){return Boolean(item.special||item.slot==='charm'||item.id==='wax-ball')}
const themeGear=[
 ['bowler','런던 신사모자','head',28,'영국 신사'],
 ['tux','미드나잇 턱시도','outfit',36,'영국 신사'],
 ['bow-tie','체리 나비넥타이','accessory',18,'영국 신사'],
 ['oxford','클래식 정장 구두','feet',26,'영국 신사'],
 ['round-specs','동그란 신사 안경','glasses',22,'영국 신사'],
 ['gent-umbrella','런던 신사 우산','weapon',35,'영국 신사','우산을 휘두르면 소나기가 내리고 물보라가 튀어요.'],
 ['jungle-tunic','호피 한쪽 어깨옷','outfit',34,'정글 탐험'],
 ['stone-bone','석기시대 뼈다구','weapon',30,'정글 탐험','흙먼지 사이로 꼬마 짐승의 발자국이 쿵쿵 찍혀요.'],
 ['astral-hat','별빛 마법사 모자','head',30,'별빛 마법학교'],
 ['astral-cloak','은하수 마법사 망토','outfit',38,'별빛 마법학교'],
 ['astral-wand','초승달 마법 지팡이','weapon',38,'별빛 마법학교','초승달이 지나간 자리에 별자리가 그려져요.'],
 ['astral-pin','별빛 수정 브로치','accessory',20,'별빛 마법학교'],
 ['astral-specs','별자리 금테 안경','glasses',24,'별빛 마법학교'],
 ['astral-bag','비밀 주문서 가방','bag',25,'별빛 마법학교'],
 ['astral-boots','밤하늘 마법 부츠','feet',28,'별빛 마법학교']
].map(([id,name,slot,price,theme,description])=>({id,name,slot,price,theme,description}));
const pandaGear=[
 {id:'panda-hat',name:'팬더 모자',slot:'head',price:28},
 {id:'panda-suit',name:'팬더 몸통',slot:'outfit',price:35},
 {id:'panda-paws',name:'팬더 발',slot:'feet',price:24},
 {id:'bamboo',name:'대나무',slot:'weapon',price:32,description:'대나무를 휘두르면 양쪽으로 반짝이는 댓잎이 흩날려요.'}
];
const shopItems=[
 ...pandaGear,
 ...themeGear,
 {id:'penguin-hat',name:'눈송이 펭귄 모자',slot:'head',price:28},
 {id:'enter-key',name:'톡톡 엔터 키캡',slot:'charm',price:30,description:'머리 위에서 엔터 키가 톡 눌릴 때마다 별빛이 튀어요.'},
 {id:'cowboy-hat',name:'황야의 카우보이 모자',slot:'head',price:28},
 {id:'cowboy-vest',name:'석양의 카우보이 조끼',slot:'outfit',price:32},
 {id:'blue-coat',name:'하늘색 코트',slot:'outfit',price:20},
 {id:'pink-coat',name:'복숭아 코트',slot:'outfit',price:25},
 {id:'red-bow',name:'빨간 리본',slot:'head',price:15},
 {id:'yellow-hat',name:'노란 모자',slot:'head',price:25},
 {id:'star-glasses',name:'별빛 안경',slot:'glasses',price:20},
 {id:'green-bag',name:'초록 가방',slot:'bag',price:15},
 {id:'mint-coat',name:'민트색 코트',slot:'outfit',price:25},
 {id:'purple-cape',name:'보라 망토',slot:'outfit',price:30},
 {id:'sunny-vest',name:'햇살 조끼',slot:'outfit',price:25},
 {id:'blue-cap',name:'파란 모자',slot:'head',price:20},
 {id:'flower-pin',name:'꽃 머리핀',slot:'head',price:15},
 {id:'moon-crown',name:'달빛 왕관',slot:'head',price:30},
 {id:'heart-necklace',name:'하트 목걸이',slot:'accessory',price:15},
 {id:'cloud-bag',name:'구름 가방',slot:'bag',price:25},
 {id:'star-wand',name:'별빛 지팡이',slot:'weapon',price:30},
 {id:'leaf-sword',name:'잎사귀 검',slot:'weapon',price:18},
 {id:'rainbow-staff',name:'무지개 지팡이',slot:'weapon',price:38},
 {id:'moon-hammer',name:'달빛 망치',slot:'weapon',price:32},
 {id:'coral-coat',name:'산호색 외투',slot:'outfit',price:28},
 {id:'sky-overalls',name:'하늘 멜빵옷',slot:'outfit',price:27},
 {id:'straw-hat',name:'밀짚모자',slot:'head',price:22},
 {id:'star-clip',name:'별 머리핀',slot:'head',price:18},
 {id:'pearl-necklace',name:'진주 목걸이',slot:'accessory',price:22},
 {id:'orange-satchel',name:'오렌지 가방',slot:'bag',price:20},
 {id:'jasmine-pearl-tea',name:'달콩 자스민 펄티',slot:'charm',price:33,special:true,description:'달 모양 뚜껑 아래 펄이 통통 튀고 자스민 잎이 떠올라요.'},
 {id:'flower-milk-tea',name:'별향 꽃잎 밀크티',slot:'charm',price:36,special:true,description:'보랏빛 찻잔에서 꽃잎이 천천히 빙글 돌아요.'},
 {id:'choco-baguette',name:'초코칩 바게트',slot:'weapon',price:38,special:true,description:'칼집 사이에 초코칩이 콕콕! 휘두르면 초코 리본을 따라 별빵가루와 초코 조각이 톡톡 튀어요.'},
 {id:'strawberry-snow-cone',name:'딸기눈송이 콘',slot:'charm',price:35,special:true,description:'분홍 아이스크림 위 딸기에서 하얀 눈송이가 살랑 내려와요.'},
 {id:'mala-tang',name:'모락모락 마라탕',slot:'charm',price:36,special:true,description:'얼큰한 마라탕 한 그릇이 머리 위에 떠 있고, 하얀 김이 모락모락 올라와요.'},
 {id:'star-sugar-churro',name:'별설탕 초코 츄러스',slot:'weapon',price:37,special:true,description:'초코 츄러스를 휘두르면 고리 모양 설탕별이 팡 하고 퍼져요.'},
 {id:'dujjonku',name:'두쫀쿠',slot:'charm',price:25,description:'쫀득한 쿠키가 머리 위에서 통통 떠올라요.'},
 {id:'wax-ball',name:'왁뿌볼',slot:'weapon',price:35,description:'깨지는 공을 휘두르는 장난감 무기예요.'},
 {id:'spring-bibimbap',name:'봄동비빔밥',slot:'charm',price:28,description:'초록 밥그릇이 머리 위에서 빙글빙글 돌아요.'},
 {id:'bukangi',name:'부캉이',slot:'charm',price:40,description:'파란 아기 상어가 머리 위를 헤엄쳐요.'},
 {id:'fruit-mochi',name:'과일 품은 찹쌀떡',slot:'charm',price:38,description:'과일 찹쌀떡이 반짝이며 떠다녀요.'},
 {id:'pizza-sulgi',name:'피자설기',slot:'charm',price:32,description:'치즈가 쭉 늘어나는 설기가 따라다녀요.'},
 {id:'meringue-roll',name:'머랭롤',slot:'charm',price:30,description:'구름 같은 머랭롤이 둥실둥실 떠요.'}
 ,{id:'godiva-crepe',name:'별빛 초코 딸기 크레페',slot:'charm',price:45,description:'딸기와 초콜릿 빛이 반짝이며 떠올라요.'}
 ,{id:'penguin-pajamas',name:'펭귄 잠옷',slot:'outfit',price:35},{id:'leopard-dress',name:'호피무늬 원피스',slot:'outfit',price:38},{id:'trench-coat',name:'베이지 트렌치코트',slot:'outfit',price:34},{id:'dino-suit',name:'공룡 의상',slot:'outfit',price:42},{id:'cloud-hoodie',name:'구름 후드',slot:'outfit',price:30}
 ,{id:'dino-hood',name:'공룡 후드 모자',slot:'head',price:28},{id:'butterfly-headband',name:'나비 머리띠',slot:'head',price:22},{id:'ugly-boots',name:'폭신 털안감 부츠',slot:'feet',price:28}
 ,{id:'mint-clogs',name:'민트 구름 클로그',slot:'feet',price:20},
 {id:'berry-runners',name:'딸기우유 운동화',slot:'feet',price:24},
 {id:'blue-high',name:'별밤 하이탑',slot:'feet',price:26},
 {id:'honey-rain',name:'꿀벌 장화',slot:'feet',price:25},
 {id:'cowboy-boots',name:'카우보이 부츠',slot:'feet',price:28},
 {id:'penguin-feet',name:'펭귄 신발',slot:'feet',price:24},
 {id:'dino-feet',name:'공룡 신발',slot:'feet',price:24},
 {id:'cowboy-scarf',name:'카우보이 스카프',slot:'accessory',price:22},
 {id:'rose-flat',name:'꽃잎 리본 구두',slot:'feet',price:22},
 {id:'narrow-shades',name:'날렵한 선글라스',slot:'glasses',price:24},{id:'heart-shades',name:'하트 선글라스',slot:'glasses',price:25},{id:'photo-bunny',name:'네컷 토끼 귀 소품',slot:'head',price:22},{id:'photo-mustache',name:'네컷 콧수염 소품',slot:'accessory',price:18},{id:'scarf-charm',name:'리본 스카프',slot:'accessory',price:20}
];
const bossZones=zones.map((z,i)=>z.boss?i:null).filter(i=>i!==null),bossMax=i=>24+Math.floor(i/6)*12;
const fresh=()=>({rings:[],tickets:0,curriculumVersion:2,legacyReview:[],zone:0,qs:zones.map(()=>0),bags:zones.map(()=>0),crown:false,finale:false,bossDefeated:false,bossHP:24,bossHPs:{},bossWins:[],monsterDrops:[],animal:null,coins:0,owned:[],equipped:{outfit:null,head:null,accessory:null,weapon:null,charm:null},rewardClaims:[],advancedClaims:[],position:{x:103}});
function canTravel(s,i){
 if(advancedRules.isDungeon(i))return advancedRules.unlocked(s,advancedRules.stageOf(i));
 return Number.isInteger(i)&&i>=0&&i<advancedRules.baseCount&&s.qs.slice(0,i).every(q=>q===3)&&bossZones.every(b=>i<=b||s.bossWins?.includes(b));
}
const mountLevels={horse:10,deer:20,fox:30,dragon:40};
function restoreProgress(data){
 if(!Array.isArray(data?.qs)||!Array.isArray(data?.bags)||data.qs.length<3||data.bags.length<3)return fresh();
 const s=fresh();
 s.legacyReview=Array.isArray(data.legacyReview)?data.legacyReview.filter(x=>Number.isInteger(x.i)&&x.i>=0&&x.i<oldQuestList.length).slice(0,18):data.curriculumVersion===2?[]:oldQuestList.map((z,i)=>data.qs[i]>=2?{i,title:z.title,story:z.story,answer:z.answer}:null).filter(Boolean);
 for(let i=0;i<zones.length;i++){
  if([0,1,2,3].includes(data.qs[i]))s.qs[i]=data.qs[i];
  if(Number.isInteger(data.bags[i]))s.bags[i]=data.bags[i]&7;
 }
 s.rewardClaims=Array.isArray(data.rewardClaims)?[...new Set(data.rewardClaims.filter(i=>Number.isInteger(i)&&i>=0&&i<advancedRules.baseCount))]:[];
 for(let i=0;i<advancedRules.baseCount;i++){
  if(s.qs[i]===3&&!s.rewardClaims.includes(i))s.rewardClaims.push(i);
  if(s.qs[i]===2&&s.rewardClaims.includes(i))s.qs[i]=3;
 }
 s.advancedClaims=advancedRules.cleanClaims(data.advancedClaims);
 s.crown=data.crown===true;
 s.bossWins=Array.isArray(data.bossWins)?[...new Set(data.bossWins.filter(i=>bossZones.includes(i)))]:[];
 if(data.bossDefeated===true&&s.qs[5]===3&&!s.bossWins.includes(5))s.bossWins.push(5);
 s.bossHPs={};for(const i of bossZones){const hp=Number(data.bossHPs?.[i]);s.bossHPs[i]=s.bossWins.includes(i)?0:Number.isInteger(hp)&&hp>0&&hp<=bossMax(i)?hp:bossMax(i);}
 s.bossDefeated=s.bossWins.includes(bossZones.at(-1));s.bossHP=s.bossHPs[s.zone]??12;
 s.monsterDrops=Array.isArray(data.monsterDrops)?[...new Set(data.monsterDrops.filter(x=>typeof x==='string'&&/^\d{1,2}:\d{1,2}$/.test(x)))]:[];
 s.finale=data.finale===true&&s.bossDefeated;
 s.animal=animals.includes(data.animal)?data.animal:(data.animal===null?null:'rabbit');
 s.owned=Array.isArray(data.owned)?data.owned.filter(id=>shopItems.some(item=>item.id===id)):[];
 s.coins=Number.isSafeInteger(data.coins)&&data.coins>=0?data.coins:s.qs.filter(q=>q===3).length*20;
 for(const slot of ['outfit','head','accessory','bag','glasses','feet','weapon','charm']){
  const id=slot==='feet'&&data.equipped?.accessory==='ugly-boots'?'ugly-boots':slot==='weapon'?(data.equipped?.weapon||data.equipped?.accessory==='star-wand'&&'star-wand'):(data.equipped?.[slot]||data.equipped?.accessory);s.equipped[slot]=s.owned.includes(id)&&shopItems.some(item=>item.id===id&&item.slot===slot)?id:null;
 }
 const rules=typeof ringRules!=='undefined'?ringRules:typeof require==='function'?require('./ring-rules.js'):null;
 s.tickets=data.tickets||0;
 s.rings=rules?.clean(data.rings)||[];
 if(s.rings.includes(data.equipped?.keyring))s.equipped.keyring=data.equipped.keyring;
 s.inventoryVersion=data.inventoryVersion||0;
 const rideLevel=1+experience(s)/90;
 s.rides=rideLevel>=mountLevels.horse;
 s.records=data.records||{};
 if(Object.hasOwn(mountLevels,data.equipped?.mount)&&rideLevel>=mountLevels[data.equipped.mount])s.equipped.mount=data.equipped.mount;
 if(canTravel(s,data.zone))s.zone=data.zone;
 if(Number.isInteger(data.position?.x))s.position.x=Math.max(20,Math.min(zones[s.zone].span-28,data.position.x));
 return s;
}
function allowed(s,i){return i===0||canTravel(s,i);}
function accept(s,i){if(s.qs[i]!==0||!allowed(s,i))return false;s.qs[i]=1;return true;}
function pick(s,i,n){if(s.qs[i]!==1||s.bags[i]&(1<<n))return false;s.bags[i]|=1<<n;return true;}
function count(s,i){return zones[i]?.questType==='climb'?(s.bags[i]&1?3:0):[0,1,2].filter(n=>s.bags[i]&(1<<n)).length;}
function checkQuest(s,i,output){
 if(s.qs[i]!==1||count(s,i)!==3)return false;
 const line=String(output).trim().split(/\r?\n/).at(-1)?.trim()||'';
 const expected=String(zones[i].answer).trim();
 if(line!==expected&&!(expected!==''&&Number.isFinite(Number(expected))&&Number.isFinite(Number(line))&&Math.abs(Number(line)-Number(expected))<1e-8))return false;
 s.qs[i]=2;return true;
}
function claim(s,i){if(s.qs[i]!==2||s.rewardClaims.includes(i))return false;s.qs[i]=3;s.rewardClaims.push(i);s.coins+=20;return true;}
function chooseAnimal(s,animal){if(!animals.includes(animal))return false;s.animal=animal;return true;}
function buy(s,id){const item=shopItems.find(x=>x.id===id);if(!item||s.owned.includes(id)||s.coins<item.price)return false;s.coins-=item.price;s.owned.push(id);s.equipped[item.slot]=id;return true;}
function equip(s,id){const item=shopItems.find(x=>x.id===id);if(!item||!s.owned.includes(id))return false;s.equipped[item.slot]=s.equipped[item.slot]===id?null:id;return true;}
const experience=s=>s.qs.slice(0,advancedRules.baseCount).filter(q=>q===3).length*90;
if(typeof module!=='undefined')module.exports={zones,animals,isSpecialItem,themeGear,pandaGear,shopItems,bossZones,bossMax,fresh,restoreProgress,canTravel,accept,pick,count,checkQuest,claim,chooseAnimal,buy,equip,experience};
