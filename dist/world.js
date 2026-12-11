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
 {name:'원정대 광장',npc:'도우미 누리',title:'보스 방패를 푸는 숫자 암호',item:'암호 조각',span:1870,sky:['#82b7cd','#f0dfb0'],grass:'#9cbc82',soil:'#89755d',back:'#86b7aa',far:'#b2d8b6',
 desc:'광장 끝 보스의 방패를 풀려면 암호 조각 세 개와 파이썬 계산이 필요해. 옆의 컴퓨터 게시판에서는 친구들과 풀이 힌트를 나눌 수 있어.',
 finish:'방패가 풀렸어! 이제 보스에게 가까이 가서 공격을 세 번 맞혀 줘.',
 story:'보스 방패에는 숫자 여섯 개가 적혀 있어. 15 이상이면서 짝수인 숫자만 고른 다음 그 숫자들의 평균을 출력해 줘. 고른 숫자를 담을 selected는 이미 준비했어. for문 안의 조건과 마지막 평균 계산을 완성해 봐.',
 code:'scores = [8, 12, 17, 22, 25, 30]\nselected = []\n\nfor score in scores:\n    # 15 이상이고 짝수인 점수만 selected에 넣어 봐.\n    pass\n\n# selected의 평균을 print()로 출력해 봐.\n',
 hints:['15 이상인 숫자 중 2로 나눠 나머지가 0인 것만 골라. 짝수 검사는 score % 2 == 0이야.','if score >= 15 and score % 2 == 0: 아래에 selected.append(score)를 적어. 그다음 sum(selected) / len(selected)를 출력해.'],answer:26,
 platforms:[[470,314,146],[907,292,152],[1320,315,148]],items:[[535,286],[970,264],[1382,286]],foes:[[720,53],[1140,56]]}
];
const animals=['rabbit','tiger','lion','fox','bear','cat'];
const shopItems=[
 {id:'blue-coat',name:'하늘색 코트',slot:'outfit',price:20},
 {id:'pink-coat',name:'복숭아 코트',slot:'outfit',price:25},
 {id:'red-bow',name:'빨간 리본',slot:'head',price:15},
 {id:'yellow-hat',name:'노란 모자',slot:'head',price:25},
 {id:'star-glasses',name:'별빛 안경',slot:'accessory',price:20},
 {id:'green-bag',name:'초록 가방',slot:'accessory',price:15},
 {id:'mint-coat',name:'민트색 코트',slot:'outfit',price:25},
 {id:'purple-cape',name:'보라 망토',slot:'outfit',price:30},
 {id:'sunny-vest',name:'햇살 조끼',slot:'outfit',price:25},
 {id:'blue-cap',name:'파란 모자',slot:'head',price:20},
 {id:'flower-pin',name:'꽃 머리핀',slot:'head',price:15},
 {id:'moon-crown',name:'달빛 왕관',slot:'head',price:30},
 {id:'heart-necklace',name:'하트 목걸이',slot:'accessory',price:15},
 {id:'cloud-bag',name:'구름 가방',slot:'accessory',price:25},
 {id:'star-wand',name:'별빛 지팡이',slot:'weapon',price:30},
 {id:'leaf-sword',name:'잎사귀 검',slot:'weapon',price:18},
 {id:'rainbow-staff',name:'무지개 지팡이',slot:'weapon',price:38},
 {id:'moon-hammer',name:'달빛 망치',slot:'weapon',price:32},
 {id:'coral-coat',name:'산호색 외투',slot:'outfit',price:28},
 {id:'sky-overalls',name:'하늘 멜빵옷',slot:'outfit',price:27},
 {id:'straw-hat',name:'밀짚모자',slot:'head',price:22},
 {id:'star-clip',name:'별 머리핀',slot:'head',price:18},
 {id:'pearl-necklace',name:'진주 목걸이',slot:'accessory',price:22},
 {id:'orange-satchel',name:'오렌지 가방',slot:'accessory',price:20},
 {id:'dujjonku',name:'두쫀쿠',slot:'charm',price:25,description:'쫀득한 쿠키가 머리 위에서 통통 떠올라요.'},
 {id:'wax-ball',name:'왁뿌볼',slot:'weapon',price:35,description:'깨지는 공을 휘두르는 장난감 무기예요.'},
 {id:'spring-bibimbap',name:'봄동비빔밥',slot:'charm',price:28,description:'초록 밥그릇이 머리 위에서 빙글빙글 돌아요.'},
 {id:'bukangi',name:'부캉이',slot:'charm',price:40,description:'파란 아기 상어가 머리 위를 헤엄쳐요.'},
 {id:'fruit-mochi',name:'한정선 찹쌀떡',slot:'charm',price:38,description:'과일 찹쌀떡이 반짝이며 떠다녀요.'},
 {id:'pizza-sulgi',name:'피자설기',slot:'charm',price:32,description:'치즈가 쭉 늘어나는 설기가 따라다녀요.'},
 {id:'meringue-roll',name:'머랭롤',slot:'charm',price:30,description:'구름 같은 머랭롤이 둥실둥실 떠요.'}
];
const fresh=()=>({zone:0,qs:zones.map(()=>0),bags:zones.map(()=>0),crown:false,finale:false,bossDefeated:false,bossHP:3,animal:null,coins:0,owned:[],equipped:{outfit:null,head:null,accessory:null,weapon:null,charm:null},rewardClaims:[],position:{x:103}});
function canTravel(s,i){
 return Number.isInteger(i)&&i>=0&&i<zones.length&&(i<3||s.crown)&&s.qs.slice(0,i).every((q,n)=>q===3||(n===0&&count(s,0)===3));
}
function restoreProgress(data){
 if(!Array.isArray(data?.qs)||!Array.isArray(data?.bags)||data.qs.length<3||data.bags.length<3)return fresh();
 const s=fresh();
 for(let i=0;i<zones.length;i++){
  if([0,1,2,3].includes(data.qs[i]))s.qs[i]=data.qs[i];
  if(Number.isInteger(data.bags[i]))s.bags[i]=data.bags[i]&7;
 }
 s.rewardClaims=Array.isArray(data.rewardClaims)?[...new Set(data.rewardClaims.filter(i=>Number.isInteger(i)&&i>=0&&i<zones.length))]:[];
 for(let i=0;i<zones.length;i++){
  if(s.qs[i]===3&&!s.rewardClaims.includes(i))s.rewardClaims.push(i);
  if(s.qs[i]===2&&s.rewardClaims.includes(i))s.qs[i]=3;
 }
 s.crown=data.crown===true&&s.qs.slice(0,3).every(q=>q===3);
 s.bossDefeated=data.bossDefeated===true&&s.qs.every(q=>q===3);
 s.bossHP=s.bossDefeated?0:(Number.isInteger(data.bossHP)&&data.bossHP>=1&&data.bossHP<=3?data.bossHP:3);
 s.finale=data.finale===true&&s.bossDefeated&&s.crown;
 s.animal=animals.includes(data.animal)?data.animal:(data.animal===null?null:'rabbit');
 s.owned=Array.isArray(data.owned)?[...new Set(data.owned.filter(id=>shopItems.some(item=>item.id===id)))]:[];
 s.coins=Number.isSafeInteger(data.coins)&&data.coins>=0?data.coins:s.qs.filter(q=>q===3).length*20;
 for(const slot of ['outfit','head','accessory','weapon','charm']){
  const id=slot==='weapon'?(data.equipped?.weapon||data.equipped?.accessory==='star-wand'&&'star-wand'):data.equipped?.[slot];s.equipped[slot]=s.owned.includes(id)&&shopItems.some(item=>item.id===id&&item.slot===slot)?id:null;
 }
 if(canTravel(s,data.zone))s.zone=data.zone;
 if(Number.isInteger(data.position?.x))s.position.x=Math.max(20,Math.min(zones[s.zone].span-28,data.position.x));
 return s;
}
function allowed(s,i){return i===0||canTravel(s,i);}
function accept(s,i){if(s.qs[i]!==0||!allowed(s,i))return false;s.qs[i]=1;return true;}
function pick(s,i,n){if(s.qs[i]!==1||s.bags[i]&(1<<n))return false;s.bags[i]|=1<<n;return true;}
function count(s,i){return [0,1,2].filter(n=>s.bags[i]&(1<<n)).length;}
function checkQuest(s,i,output){
 if(s.qs[i]!==1||count(s,i)!==3)return false;
 const line=String(output).trim().split(/\r?\n/).at(-1)?.trim()||'';
 if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(line)||Number(line)!==zones[i].answer)return false;
 s.qs[i]=2;return true;
}
function claim(s,i){if(s.qs[i]!==2||s.rewardClaims.includes(i))return false;s.qs[i]=3;s.rewardClaims.push(i);s.coins+=20;return true;}
function chooseAnimal(s,animal){if(!animals.includes(animal))return false;s.animal=animal;return true;}
function buy(s,id){const item=shopItems.find(x=>x.id===id);if(!item||s.owned.includes(id)||s.coins<item.price)return false;s.coins-=item.price;s.owned.push(id);s.equipped[item.slot]=id;return true;}
function equip(s,id){const item=shopItems.find(x=>x.id===id);if(!item||!s.owned.includes(id))return false;s.equipped[item.slot]=s.equipped[item.slot]===id?null:id;return true;}
const experience=s=>s.qs.filter(q=>q===3).length*90;
if(typeof module!=='undefined')module.exports={zones,animals,shopItems,fresh,restoreProgress,canTravel,accept,pick,count,checkQuest,claim,chooseAnimal,buy,equip,experience};
