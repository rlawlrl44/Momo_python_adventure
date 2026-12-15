const release=__RELEASE__;
const dayMs=86400000;
const pseudonym=id=>digest('momo:usage:v1:'+id);
async function isCreator(request,env){
 const value=request.headers.get('oai-authenticated-user-email')?.trim().toLowerCase();
 return !!(value&&env.REPORT_OWNER_HASH&&request.headers.get('oai-authenticated-user-id')&&await digest(value)===env.REPORT_OWNER_HASH);
}
// Only allow explicitly selected scalar fields into the event log.
function eventRows(db,user,rows,condition='changes()=1'){
 const values=rows.map(r=>[r.actor||user.actor,r.kind,r.zone??user.map,r.subject??null,r.detail??null,r.qty??1,r.delta??0,r.balance??null,r.ms??null,r.score??null,r.key??null]);
 return db.prepare(`INSERT INTO momo_events(actor,ts,version,kind,zone,subject,detail,quantity,delta,balance,duration_ms,score,dedup)
 SELECT value->>0,?,?,value->>1,value->>2,value->>3,value->>4,value->>5,value->>6,value->>7,value->>8,value->>9,value->>10
 FROM json_each(?) WHERE ${condition} ON CONFLICT(actor,dedup) DO NOTHING`).bind(now(),release,JSON.stringify(values));
}
async function logged(db,user,write,rows){
 if(!rows.length)return write.run();
 return (await db.batch([write,eventRows(db,user,rows)]))[0];
}
function progressEvents(old,next){
 const rows=[],zone=next.zone;
 let balance=old.coins;
 for(const id of next.owned.filter(id=>!old.owned.includes(id))){
  const shop=Object.hasOwn(cafePrices,id)?'카페':normalShopIds.has(id)?'일반 상점':'스페셜 상점';
  balance-=prices[id];
  rows.push({kind:'구매',subject:id,detail:shop,delta:-prices[id],balance,zone});
 }
 for(const slot of ['head','outfit','accessory','glasses','bag','feet','weapon','charm','keyring','mount']){
  const before=old.equipped?.[slot],after=next.equipped?.[slot];
  if(before===after)continue;
  for(const [id,kind] of [[before,'해제'],[after,'착용']]){
   if(id&&(Object.hasOwn(prices,id)||ringRules.ids.includes(id)||['horse','fox','deer','dragon'].includes(id)))rows.push({kind,subject:id,detail:slot,zone});
  }
 }
 if(next.coins!==balance)rows.push({kind:'잔액 변동',detail:'진행 저장',delta:next.coins-balance,balance:next.coins,zone});
 return rows;
}
async function visit(db,user,zone,time){
 const cutoff=time-90*dayMs;
 const prev=await db.prepare("SELECT id,zone,ts,duration_ms,version FROM momo_events WHERE actor=? AND kind='맵 방문' AND ts>=? ORDER BY ts DESC,id DESC LIMIT 1").bind(user.actor,cutoff).first();
 const gap=prev?time-prev.ts-prev.duration_ms:Infinity;
 if(gap<0)return;
 const writes=[];
 if(prev&&gap<=60000)writes.push(db.prepare('UPDATE momo_events SET duration_ms=? WHERE id=? AND duration_ms<?').bind(time-prev.ts,prev.id,time-prev.ts));
 if(!prev||gap>60000||prev.zone!==zone||prev.version!==release){
  const rows=[{kind:'맵 방문',zone,ms:0}];
  if(!prev||gap>60000||prev.version!==release)rows.push({kind:'접속',zone,detail:prev?'재방문':'기간 내 첫 접속'});
  const last=prev?.id||'initial';
  writes.push(db.prepare('DELETE FROM momo_events WHERE ts<?').bind(cutoff));
  writes.push(eventRows(db,user,rows.map(r=>({...r,key:r.kind+':'+last})), '1'));
 }
 if(writes.length)await db.batch(writes);
}
async function report(request,env,url){
 if(!await isCreator(request,env))return bad('제작자 전용입니다.',403);
 const date=k=>Date.parse(url.searchParams.get(k)+'T00:00:00+09:00');
 const start=Math.max(now()-90*dayMs,date('from')),end=date('to')+dayMs;
 if(!(end>start))return bad('최근 90일 이내의 기간을 선택하세요.');
 const cursor=Number(url.searchParams.get('after')||0);
 if(!Number.isSafeInteger(cursor)||cursor<0)return bad('조회 위치 오류');
 const result=await env.DB.prepare(`SELECT id,actor,ts,version,kind,zone,subject,detail,quantity,delta,balance,duration_ms,score
 FROM momo_events WHERE ts>=? AND ts<? AND id>? ORDER BY id LIMIT 1000`).bind(start,end,cursor).all();
 return json({rows:result.results});
}
const gameNames=['새싹 징검다리 점프','쌍둥이 버섯의 그림 짝 맞추기','7.00초를 맞춰라!','메아리 따라 연주하기','별책 암산 스프린트','첫눈 반응 챌린지','붕어빵 주문대로 굽기','별똥별 피하기'];
async function attemptRows(list,old,next){
 const rows=[];
 if(!Array.isArray(list))return rows;
 for(const item of list.slice(0,32)){
  if(!item||!/^[-a-f0-9]{36}$/.test(item.uid)||!Number.isSafeInteger(item.ms)||item.ms<0||item.ms>86400000)continue;
  const {id,value}=item;
  const q=typeof id==='string'&&/^a\d{1,2}-\d+-\d+$/.test(id)?advanced.quest(id):null;
  const zone=q?advanced.baseCount+q.stage:id;
  if(q?advanced.next(old,q.stage)?.id!==id||!advanced.unlocked(old,q.stage):!Number.isInteger(id)||id<0||id>=advanced.baseCount||!next.qs[id])continue;
  if(zone!==old.zone&&zone!==next.zone)continue;
  const expected=q?q.answer:storyAnswers[id];
  const correct=typeof value==='number'?Math.abs(value-Number(expected))<1e-8:value===await digest(String(expected).trim());
  rows.push({kind:'퀘스트 시도',subject:String(id),zone,detail:item.error===true?'실행 오류':correct?'정답':'오답',ms:item.ms,key:'try:'+await digest(item.uid)});
 }
 return rows;
}
// Accept predefined map rewards only. A retry cannot credit the same pickup twice.
async function mapPayouts(db,user,old,next,pickups,opening){
 const rows=[];
 let balance=opening;
 const zone=next.zone;
 const boss=zone<advanced.baseCount&&zone%6===5&&next.bossWins.includes(zone)&&!old.bossWins.includes(zone)&&old.qs[zone]===3;
 if(!boss&&!pickups?.length)return rows;
 const spot=await db.prepare(`SELECT p.zone,e.id FROM presence p JOIN momo_events e ON e.zone=p.zone
  WHERE p.player_id=? AND p.seen_at>? AND e.actor=? AND e.kind='맵 방문' ORDER BY e.ts DESC LIMIT 1`).bind(user.id,now()-60000,user.actor).first();
 if(!spot)return rows;
 function credit(kind,subject,amount,z,key){
  const delta=Math.min(100000-balance,amount);
  balance+=delta;
  rows.push({kind,subject,delta,balance,zone:z,key});
 }
 if(boss&&spot.zone===zone)credit('보스 보상',String(zone),20+zone*2,zone,'boss:'+zone);
 if(!Array.isArray(pickups))return rows;
 const ids=new Set();
 for(const {uid,foe,zone:z} of pickups.slice(0,20)){
  if(!Number.isInteger(foe)||foe<0||foe>=foeCounts[z]||z!==spot.zone||!/^[-a-f0-9]{36}$/.test(uid)||ids.has(uid))continue;
  ids.add(uid);
  const key='coin:'+spot.id+':'+foe;
  if(rows.some(row=>row.key===key))continue;
  if(await db.prepare('SELECT 1 FROM momo_events WHERE actor=? AND dedup=?').bind(user.actor,key).first())continue;
  const level=advanced.isDungeon(z)?advanced.bossFor(advanced.stageOf(z)):z;
  credit('몬스터 코인',String(foe),2+Math.floor(level/3)+advanced.bonusCoin(z,foe),z,key);
 }
 return rows;
}

async function soloEvents(games,zone){
 const rows=[];
 if(!Array.isArray(games)||!villageZone(zone))return rows;
 for(const game of games.slice(0,3)){
  if(!game||!/^[-a-f0-9]{36}$/.test(game.uid)||!Array.isArray(game.moves)||!game.moves.length||game.moves.length>113)continue;
  let board=omokRules.empty(),result='';
  for(const at of game.moves){
   if(result||!omokRules.valid(board,at)){result='invalid';break;}
   const play=omokRules.move(board,at);
   board=play.board;result=play.result;
  }
  if(result==='invalid')continue;
  const match=(await digest(game.uid)).slice(0,20);
  rows.push({kind:'게임 시작',zone,subject:'1인 오목',detail:match,key:'solo:'+match});
  if(result)rows.push({kind:'게임 종료',zone,subject:'1인 오목',detail:match+' '+({win:'승',loss:'패',draw:'무승부'})[result],key:'end:'+match});
 }
 return rows;
}
