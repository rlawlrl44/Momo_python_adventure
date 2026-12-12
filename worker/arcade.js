function protectRings(next,old={}){
 next.rings=ringRules.clean(old.rings);
 next.tickets=Number.isSafeInteger(old.tickets)&&old.tickets>0?old.tickets:0;
 if(!next.rings.includes(next.equipped.keyring))delete next.equipped.keyring;
}
async function arcadeApi(db,user,input){
 const s=stateOf(user),{op,zone,version}=input;
 if(!villageZone(zone)||s.zone!==zone)return bad('마을에서 이용해 주세요.',403);
 const spot=await db.prepare('SELECT zone FROM presence WHERE player_id=? AND seen_at>?').bind(user.id,now()-60000).first();
 if(spot?.zone!==zone)return bad('마을 위치를 다시 확인해 주세요.',409);
 if(version!==(s.inventoryVersion||0))return bad('잔액이 바뀌었어요. 다시 확인해 주세요.',409);
 const pool=ringRules.prizes(op),missing=pool.filter(id=>!s.rings.includes(id));
 let prize=null,cost=0;
 if(op==='grab'){
  if(!s.tickets||!Number.isSafeInteger(input.elapsed)||input.elapsed<0)return bad('이용권을 확인해 주세요.');
  const row=ringRules.row(s.rings,version);
  prize=row[ringRules.caught(input.elapsed)]||null;
  s.tickets--;
 }else if(op==='capsule'){
  if(!missing.length)return bad('캡슐 키링을 모두 모았어요.');
  cost=30;
  const limit=256-256%missing.length;
  let n;do{n=bytes(1)[0];}while(n>=limit);
  prize=missing[n%missing.length];
 }else if(op==='tickets'){
  const pack=ringRules.packs.find(([quantity])=>quantity===input.quantity);
  if(!pack||s.tickets||!missing.length)return bad('남은 횟수와 이용권을 확인해 주세요.');
  cost=pack[1];s.tickets=pack[0];
 }else return bad('게임을 확인해 주세요.');
 if(cost>s.coins)return bad('코인이 부족해요.',409);
 const duplicate=!!prize&&s.rings.includes(prize);
 if(prize&&!duplicate)s.rings.push(prize);
 s.coins-=cost;s.inventoryVersion=version+1;
 const write=await logged(db,user,db.prepare('UPDATE players SET state_json=? WHERE id=? AND state_json=?').bind(JSON.stringify(s),user.id,user.state_json),[{
  kind:op==='tickets'?'구매':'게임 완료',subject:({tickets:'뽑기 이용권',grab:'인형 뽑기',capsule:'캡슐 뽑기'})[op],
  detail:op==='tickets'?'오락실':prize?(duplicate?'중복 ':'')+prize:'실패',qty:op==='tickets'?s.tickets:1,delta:-cost,balance:s.coins
 }]);
 if(write.meta.changes!==1)return bad('저장 중이에요. 다시 시도해 주세요.',409);
 return json({rings:s.rings,prize,duplicate,tickets:s.tickets,coins:s.coins,version:s.inventoryVersion});
}
