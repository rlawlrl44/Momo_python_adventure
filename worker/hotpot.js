// One revision per table. A D1 batch commits the shared pot and payment together.
async function hotpotApi(db,user,input,retries=4){
 let eatenPart;
 const {op,id}=input, t=now(), s=stateOf(user);
 if(!villageZone(s.zone)&&op!=='leave')return bad('마을에서 입장해 주세요.',403);
 const {results}=await db.prepare('SELECT * FROM hotpot_tables ORDER BY id').all();
 const reset=()=>({seats:[],soups:[],food:[],orders:[],event:null,note:''});
 const stale=[];
 const tables=results.map(row=>{
  let m=JSON.parse(row.meal);
  const occupied=m.seats.length;
  m.seats=m.seats.filter(a=>a.until>t);
  for(const seat of m.seats)if(seat.speech?.until<=t)delete seat.speech;
  if(!m.seats.length){
   if(occupied||m.food?.length||m.soups?.length||m.orders?.length||m.event||m.note)stale.push(row);
   m=reset();
  }
  return {...row,m};
 });
 const mine=tables.find(r=>r.m.seats.some(a=>a.uid===user.id));
 function reply(){
  return json({time:t,coins:s.coins,version:s.inventoryVersion||0,tables:tables.map(r=>{
   const seated=r.m.seats.some(a=>a.uid===user.id);
   return {id:r.id,seats:r.m.seats.map(({uid,name,animal,equipped,speech})=>({name,animal,me:uid===user.id,equipped,...(seated&&speech?{speech}:{})})),soups:r.m.soups,...(seated?{food:r.m.food,note:r.m.note,event:r.m.event,orders:r.m.orders||[]}: {})};
  })});
 }
 if(op==='list'||(!mine&&op==='leave')){
  if(stale.length)await db.batch(stale.map(r=>db.prepare('UPDATE hotpot_tables SET meal=?,revision=? WHERE id=? AND revision=?').bind(JSON.stringify(reset()),crypto.randomUUID(),r.id,r.revision)));
  return reply();
 }
 const row=tables.find(r=>r.id===id);
 if(!row)return bad('테이블을 골라 주세요.');
 const m=row.m;
 let cost=0;
 if(op==='join'){
  if(mine)return mine===row?reply():bad('먼저 원래 자리에서 일어나 주세요.',409);
  if(m.seats.length>=4)return bad('네 자리가 모두 찼어요.',409);
  m.seats.push({uid:user.id,name:user.nickname,animal:s.animal,equipped:s.equipped,until:t+120000});
  m.note=user.nickname+'님이 앉았어요.';
 }else{
  if(mine!==row)return bad('테이블에서 자리를 다시 골라 주세요.',409);
  const seat=m.seats.find(a=>a.uid===user.id);
  if(op==='poll'&&seat.until>t+80000)return reply();
  seat.until=t+120000;
  const idx=(n,list)=>Number.isInteger(n)&&n>=0&&n<list.length;
  if(op==='leave'){
   const occupied=m.seats.length;
  m.seats=m.seats.filter(a=>a.uid!==user.id);
   if(!m.seats.length)Object.assign(m,reset());
   else m.note=user.nickname+'님이 일어났어요.';
  }else if(op==='say'){
   const text=typeof input.text==='string'?input.text.trim():'';
   if(!text||text.length>20||/[\x00-\x1f\x7f]/.test(text))return bad('한 줄로 1~20자까지 입력해 주세요.');
   if(seat.speech&&seat.speech.until>t+4000)return bad('잠시 후 다시 보내 주세요.',429);
   seat.speech={text,until:t+7000};
  }else if(op==='pot'){
   const soups=input.soups;
   if(m.soups.length||m.seats[0]!==seat)return bad('첫 손님이 냄비를 주문할 수 있어요.',409);
   if(!Array.isArray(soups)||![1,2,4].includes(soups.length)||!soups.every(i=>idx(i,hotMenu.soups)))return bad('모든 칸의 육수를 골라 주세요.');
   m.soups=soups;cost=soups.length;m.note=user.nickname+'님이 '+soups.length+'구 냄비에 '+soups.map(i=>hotMenu.soups[i][0]).join(' · ')+' 주문함';
  }else if(op==='add'){
   const {dish,part}=input;
   if(!idx(dish,hotMenu.dishes)||!idx(part,m.soups))return bad('재료와 넣을 칸을 확인해 주세요.');
   if(m.food.filter(f=>f.part===part).length>=4)return bad('이 칸은 가득 찼어요. 먼저 한 접시를 비워 주세요.');
   const [name,price]=hotMenu.dishes[dish];cost=price;
   m.food.push({key:crypto.randomUUID(),dish,part,ready:t+4000,left:4});
   m.note=user.nickname+'님이 '+name+' 한 접시 주문함 · '+(part+1)+'번 칸 '+hotMenu.soups[m.soups[part]][0];
  }else if(op==='eat'){
   const f=m.food.find(f=>f.key===input.key);
   if(!f||t<f.ready)return bad('아직 익지 않았거나 다 먹은 재료예요.',409);
   eatenPart=f.part;
   if(--f.left===0)m.food=m.food.filter(a=>a!==f);
   m.note=user.nickname+'님이 '+hotMenu.dishes[f.dish][0]+' 한입!';m.event={name:user.nickname,at:t,dish:f.dish};
  }else if(op==='tea'){
   m.note=user.nickname+'님이 따뜻한 차 주문함 · 무료';m.event={name:user.nickname,at:t,dish:-1};
  }else if(op!=='poll')return bad('메뉴를 확인해 주세요.');
 }
 if(cost||op==='tea'){
  m.orders=[{at:t,label:m.note,cost},...(m.orders||[])].slice(0,20);
 }
 if(cost){
  if(input.version!==(s.inventoryVersion||0))return bad('잔액이 바뀌었어요. 다시 확인해 주세요.',409);
  if(s.coins<cost)return bad('코인이 부족해요.',409);
  s.coins-=cost;s.inventoryVersion=input.version+1;
 }
 const stamp=crypto.randomUUID();
 let sql='UPDATE hotpot_tables SET meal=?,revision=? WHERE id=? AND revision=?';
 const args=[JSON.stringify(m),stamp,id,row.revision];
 if(op==='join'){
  sql+=" AND NOT EXISTS(SELECT 1 FROM hotpot_tables h,json_each(h.meal,'$.seats') a WHERE json_extract(a.value,'$.uid')=? AND json_extract(a.value,'$.until')>?)";
  args.push(user.id,t);
 }
 if(cost){sql+=' AND EXISTS(SELECT 1 FROM players WHERE id=? AND state_json=?)';args.push(user.id,user.state_json);}

 const events=[];
 if(cost||op==='eat'||op==='tea')user.actor=await pseudonym(user.id);
 if(op==='pot')m.soups.forEach((i,n)=>events.push({kind:'육수 주문',subject:hotMenu.soups[i][0],detail:String(n+1),delta:-1,balance:s.coins+cost-n-1}));
 if(op==='add')events.push({kind:'재료 주문',subject:hotMenu.dishes[input.dish][0],detail:hotMenu.soups[m.soups[input.part]][0],delta:-cost,balance:s.coins});
 if(op==='eat')events.push({kind:'섭취',subject:hotMenu.dishes[m.event.dish][0],detail:hotMenu.soups[m.soups[eatenPart]][0]});
 if(op==='tea')events.push({kind:'차 주문',subject:'따뜻한 차'});
 if(['eat','tea'].includes(op)&&typeof input.actionId==='string'){
  const key='meal:'+await digest(input.actionId);
  events[0].key=key;
  sql+=' AND NOT EXISTS(SELECT 1 FROM momo_events WHERE actor=? AND dedup=?)';
  args.push(user.actor,key);
 }
 const write=db.prepare(sql).bind(...args);
 const saved=cost?await db.batch([write,db.prepare('UPDATE players SET state_json=? WHERE id=? AND EXISTS(SELECT 1 FROM hotpot_tables WHERE id=? AND revision=?)').bind(JSON.stringify(s),user.id,id,stamp),eventRows(db,user,events)]):[await logged(db,user,write,events)];
 if((op==='leave'||op==='say')&&saved[0].meta.changes===0&&retries>0)return hotpotApi(db,user,input,retries-1);
 if(saved.slice(0,2).some(q=>q.meta.changes!==1))return bad('테이블이 바뀌었어요. 확인 후 다시 눌러 주세요.',409);
 return reply();
}
