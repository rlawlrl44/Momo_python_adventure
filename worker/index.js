// The build script embeds the existing game assets in this Worker.
const ASSETS = __ASSETS__;
const encoder = new TextEncoder();
const zoneCount=advanced.baseCount+advanced.stageCount;
const cafePrices={'jasmine-pearl-tea':33,'flower-milk-tea':36,'choco-baguette':38,'strawberry-snow-cone':35,'star-sugar-churro':37};
const specialsV3={'mala-tang':36};
function separateGear(gear){
 const old=gear.accessory;
 const slot=['green-bag','cloud-bag','orange-satchel'].includes(old)?'bag':['star-glasses','narrow-shades','heart-shades'].includes(old)?'glasses':old==='ugly-boots'?'feet':null;
 if(slot){gear[slot] ||= old;gear.accessory=null;}
}
const footwearV4={'mint-clogs':20,'berry-runners':24,'blue-high':26,'honey-rain':25,'rose-flat':22};
const gearV5={'cowboy-boots':28,'penguin-feet':24,'dino-feet':24,'cowboy-scarf':22};
const gearV6=__GEAR_V6__;
const gearV7=__GEAR_V7__;
const prices = {...gearV7,...gearV6,...gearV5,...footwearV4,...cafePrices,...specialsV3,'penguin-hat':28,'enter-key':30,'cowboy-hat':28,'cowboy-vest':32,'blue-coat':20,'pink-coat':25,'red-bow':15,'yellow-hat':25,'star-glasses':20,'green-bag':15,'mint-coat':25,'purple-cape':30,'sunny-vest':25,'blue-cap':20,'flower-pin':15,'moon-crown':30,'heart-necklace':15,'cloud-bag':25,'star-wand':30,'leaf-sword':18,'rainbow-staff':38,'moon-hammer':32,'coral-coat':28,'sky-overalls':27,'straw-hat':22,'star-clip':18,'pearl-necklace':22,'orange-satchel':20,'dujjonku':25,'wax-ball':35,'spring-bibimbap':28,'bukangi':40,'fruit-mochi':38,'pizza-sulgi':32,'meringue-roll':30,'godiva-crepe':45,'penguin-pajamas':35,'leopard-dress':38,'trench-coat':34,'dino-suit':42,'cloud-hoodie':30,'dino-hood':28,'butterfly-headband':22,'ugly-boots':28,'narrow-shades':24,'heart-shades':25,'photo-bunny':22,'photo-mustache':18,'scarf-charm':20};
const normalShopIds=new Set(__NORMAL_IDS__);
const dropItems=['penguin-hat','blue-coat','pink-coat','red-bow','yellow-hat','star-glasses','green-bag','mint-coat','purple-cape','sunny-vest','blue-cap','flower-pin','moon-crown','heart-necklace','cloud-bag','star-wand','leaf-sword','rainbow-staff','moon-hammer','coral-coat','sky-overalls','straw-hat','star-clip','pearl-necklace','orange-satchel','penguin-pajamas','leopard-dress','trench-coat','dino-suit','cloud-hoodie','dino-hood','butterfly-headband','ugly-boots','narrow-shades','heart-shades','photo-bunny','photo-mustache','scarf-charm'].filter(id=>normalShopIds.has(id));
const foeCounts=__FOE_COUNTS__;
const json = (value, status = 200, headers = {}) => new Response(JSON.stringify(value), {
  status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...headers }
});
const bad = (message, status = 400) => json({ error: message }, status);
const now = () => Date.now();
const chatLifetime = 10 * 60 * 1000;
const bytes = n => crypto.getRandomValues(new Uint8Array(n));
const hex = arr => [...new Uint8Array(arr)].map(x => x.toString(16).padStart(2, '0')).join('');
const digest = async str => hex(await crypto.subtle.digest('SHA-256', encoder.encode(str)));
function safeState(input) {
  if (!input || typeof input !== 'object') return null;
  const state = structuredClone(input);
  if (!Array.isArray(state.qs) || !Array.isArray(state.bags) || state.qs.length < 3 || state.bags.length < 3) return null;
  advanced.migrate(state);
  state.zone = Number.isInteger(state.zone) && state.zone >= 0 && state.zone < zoneCount ? state.zone : 0;
  state.qs = Array.from({length:zoneCount},(_,i)=>[0,1,2,3].includes(state.qs[i])?state.qs[i]:0);
  state.bags = Array.from({length:zoneCount},(_,i)=>Number.isInteger(state.bags[i])?state.bags[i]&7:0);
  state.rewardClaims = Array.isArray(state.rewardClaims) ? [...new Set(state.rewardClaims.filter(i => Number.isInteger(i) && i >= 0 && i < advanced.baseCount))] : [];
  if(Array.isArray(state.legacyReview))state.legacyReview=state.legacyReview.filter(x=>x&&Number.isInteger(x.i)&&x.i>=0&&x.i<18).slice(0,18).map(x=>({i:x.i,title:String(x.title||'').slice(0,120),story:String(x.story||'').slice(0,600),answer:x.answer}));
  state.bossWins=Array.isArray(state.bossWins)?[...new Set(state.bossWins.filter(i=>i>=0&&i%6===5&&i<advanced.baseCount))]:[];
  state.advancedClaims=advanced.cleanClaims(state.advancedClaims);
  state.bossHPs=state.bossHPs&&typeof state.bossHPs==='object'?state.bossHPs:{};
  state.monsterDrops=Array.isArray(state.monsterDrops)?[...new Set(state.monsterDrops.filter(x=>typeof x==='string'&&/^\d{1,3}:\d{1,2}$/.test(x)))]:[];
  state.coins = Number.isSafeInteger(state.coins) && state.coins >= 0 ? Math.min(state.coins, 100000) : 0;
  state.position = state.position && Number.isInteger(state.position.x) ? { x: Math.max(20, Math.min(1950, state.position.x)) } : { x: 103 };
  state.owned=Array.isArray(state.owned)?state.owned.filter(id=>Object.hasOwn(prices,id)):[];
  state.equipped=state.equipped&&typeof state.equipped==='object'?state.equipped:{};
  separateGear(state.equipped);
  for(const slot of ['outfit','head','accessory','bag','glasses','feet','weapon','charm'])if(!state.owned.includes(state.equipped[slot]))state.equipped[slot]=null;
  const level=1+state.qs.slice(0,advanced.baseCount).filter(q=>q===3).length;
  state.rides=level>=10;
  const need={horse:10,deer:20,fox:30,dragon:40};
  if(!state.rides||!Object.hasOwn(need,state.equipped.mount)||level<need[state.equipped.mount])delete state.equipped.mount;
  protectRings(state,state);
  return state;
}
const blank = () => ({ curriculumVersion:2,zone: 0, qs: Array(zoneCount).fill(0), bags: Array(zoneCount).fill(0), crown: false, finale: false, bossDefeated: false, bossWins:[],bossHPs:{},monsterDrops:[], animal: null, coins: 0, owned: [], equipped: { outfit: null, head: null, accessory: null, weapon: null, charm: null }, rewardClaims: [], position: { x: 103 } });
function originOK(request) {
  const origin = request.headers.get('origin');
  return !origin || origin === new URL(request.url).origin;
}
async function bodyJSON(request) {
  if (Number(request.headers.get('content-length') || 0) > 20000) throw new Error('요청이 너무 커요.');
  const text = await request.text();
  if (text.length > 20000) throw new Error('요청이 너무 커요.');
  return JSON.parse(text);
}
function cookie(request) {
  const value = request.headers.get('cookie') || '';
  return value.match(/(?:^|;\s*)momo_session=([a-f0-9]{64})(?:;|$)/)?.[1] || '';
}
async function identity(request, db) {
  const accountId = request.headers.get('oai-authenticated-user-id');
  if (!accountId) return null;
  return db.prepare('SELECT id,nickname,state_json FROM players WHERE auth_user_id=?').bind(accountId).first();
}
const stateOf = row => safeState(JSON.parse(row.state_json)) || blank();
// Only public avatar fields go into the map snapshot.
function appearance(state){
 const equipped={};
 for(const key of ['outfit','head','accessory','bag','glasses','feet','weapon','charm','mount','keyring']){
  const id=state.equipped[key];if(typeof id==='string'&&id)equipped[key]=id;
 }
 const rankTier=state.bossWins.length?1+Math.floor(Math.max(...state.bossWins)/6):0;
 return {rankTier,animal:typeof state.animal==='string'?state.animal.slice(0,24):null,equipped};
}
async function room(db, zone, after=0, global=false, uid='',compact=false,silent=false) {
  const cutoff=now()-chatLifetime;
  const channel=global?-1:zone;
  const {total}=await db.prepare('SELECT COUNT(*) AS total FROM presence WHERE seen_at>?').bind(now()-60000).first();
  const loot=await db.prepare('SELECT id,item,x,expires FROM ground_items WHERE zone=? AND expires>? AND owner<>? ORDER BY expires DESC LIMIT 100').bind(zone,now(),uid).all();
  const messages = silent?{results:[]}:after?await db.prepare('SELECT m.id,m.body,m.created_at,p.nickname FROM messages m JOIN players p ON p.id=m.player_id WHERE m.zone=? AND m.id>? AND m.created_at>? ORDER BY m.id LIMIT 40').bind(channel,after,cutoff).all():await db.prepare('SELECT m.id,m.body,m.created_at,p.nickname FROM messages m JOIN players p ON p.id=m.player_id WHERE m.zone=? AND m.created_at>? ORDER BY m.id DESC LIMIT 40').bind(channel,cutoff).all();
  const players = await db.prepare('SELECT p.nickname,pr.appearance,CASE WHEN pr.appearance IS NULL THEN p.state_json END AS legacy,pr.x,pr.floor FROM presence pr JOIN players p ON p.id=pr.player_id WHERE pr.zone=? AND pr.seen_at>? ORDER BY p.nickname LIMIT 100').bind(zone,now()-60000).all();
  const gearIndex=new Map(),gearTable=[];
  function packGear(equipped){
   return Object.entries(equipped).map(([slot,id])=>{
    const key=slot+':'+id;
    if(!gearIndex.has(key)){gearIndex.set(key,gearTable.length);gearTable.push([slot,id]);}
    return gearIndex.get(key);
   });
  }
  return {gearTable:compact?gearTable:undefined,total,loot:loot.results||[], messages: after?(messages.results||[]):(messages.results||[]).reverse(), players:(players.results||[]).map(row=>{const {nickname,x,floor}=row;
    const {rankTier,animal,equipped}=row.appearance?JSON.parse(row.appearance):appearance(stateOf({state_json:row.legacy}));
    if(compact)return [nickname,x,floor,rankTier,animal,packGear(equipped)];
    return {nickname,x,floor,rankTier,animal,equipped,title:['','문장의 달인','수납의 달인','루프 탈출자','함수 요리사','패키지 사서','파일 구조대','객체 설계자','데이터 탐정','데이터 수호자','이웃 판별사',"회귀 제빵사","확률 감별사","분기의 달인","앙상블 지휘자","군집 항해사","평가 연구원","모델 조율사"][rankTier]};
  }) };
}
async function purgeExpiredChats(db){
 const cutoff=now()-chatLifetime;
 const old=await db.prepare('SELECT EXISTS(SELECT 1 FROM messages WHERE created_at<=?) AS room, EXISTS(SELECT 1 FROM friend_messages WHERE created_at<=?) AS direct').bind(cutoff,cutoff).first();
 if(old.room)await db.prepare('DELETE FROM messages WHERE created_at<=?').bind(cutoff).run();
 if(old.direct)await db.prepare('DELETE FROM friend_messages WHERE created_at<=?').bind(cutoff).run();
}
async function api(request, env, url) {
  const db = env.DB;
  if (!db) return bad('서버 저장소에 연결하지 못했어요.', 503);
  if (request.method !== 'GET' && !originOK(request)) return bad('요청을 확인할 수 없어요.', 403);
  if(url.pathname==='/api/report')return report(request,env,url);
  if (url.pathname === '/api/profile' && request.method === 'POST') {
    const accountId = request.headers.get('oai-authenticated-user-id');
    if (!accountId) return bad('ChatGPT 로그인이 필요해요.',401);
    const input = await bodyJSON(request), nickname = String(input.nickname || '').trim();
    if (!/^[가-힣a-zA-Z0-9_]{2,12}$/.test(nickname)) return bad('닉네임은 한글·영문·숫자 2~12자로 입력해 주세요.');
    const existing = await identity(request,db);
    if(existing)return json({creator:await isCreator(request,env),nickname:existing.nickname,progress:stateOf(existing)});
    const oldToken = cookie(request);
    let linked = null;
    if(oldToken){
      linked = await db.prepare('SELECT p.id,p.nickname,p.state_json FROM sessions s JOIN players p ON p.id=s.player_id WHERE s.token_hash=? AND s.expires_at>? AND p.auth_user_id IS NULL').bind(await digest(oldToken),now()).first();
    }
    if(linked && linked.nickname.toLowerCase()===nickname.toLowerCase()){
      await db.prepare('UPDATE players SET auth_user_id=? WHERE id=? AND auth_user_id IS NULL').bind(accountId,linked.id).run();
      return json({creator:await isCreator(request,env),nickname:linked.nickname,progress:stateOf(linked)});
    }
    const state=safeState(input.progress)||blank(),id=hex(bytes(16));
    protectRings(state);
    try{
      await db.prepare('INSERT INTO players(id,nickname,salt,pin_hash,state_json,created_at,auth_user_id) VALUES(?,?,?,?,?,?,?)').bind(id,nickname,'chatgpt','disabled:'+hex(bytes(16)),JSON.stringify(state),now(),accountId).run();
      for(const i of state.rewardClaims)await db.prepare('INSERT OR IGNORE INTO quest_rewards(player_id,zone) VALUES(?,?)').bind(id,i).run();
      return json({creator:await isCreator(request,env),nickname,progress:state});
    }catch{return bad('이미 사용 중인 닉네임이에요. 다른 닉네임을 골라 주세요.',409);}
  }
  const account=request.headers.get('oai-authenticated-user-id');
  const user = account&&url.pathname==='/api/room'
   ?await db.prepare('SELECT p.id,pr.zone FROM players p LEFT JOIN presence pr ON p.id=pr.player_id AND pr.seen_at>? WHERE p.auth_user_id=?').bind(now()-60000,account).first()
   :await identity(request,db);
  if (!user) return bad(request.headers.get('oai-authenticated-user-id')?'닉네임을 먼저 정해 주세요.':'ChatGPT 로그인이 필요해요.',request.headers.get('oai-authenticated-user-id')?404:401);
  if(user.state_json&&request.method!=='GET'){
   if(url.pathname!=='/api/hotpot')user.actor=await pseudonym(user.id);
   user.map=stateOf(user).zone;
  }
  if(url.pathname==='/api/arcade'&&request.method==='POST')return arcadeApi(db,user,await bodyJSON(request));
  if(url.pathname==='/api/hotpot'&&request.method==='POST')return hotpotApi(db,user,await bodyJSON(request));
  if(url.pathname==='/api/estate')return request.method==='GET'?json(await townInfo(db,user)):homeApi(db,user,await bodyJSON(request));
  if(url.pathname==='/api/event'&&request.method==='POST')return eventApi(db,user,await bodyJSON(request));
  if(url.pathname==='/api/scores'){
   const game=Number(url.searchParams.get('game'));
   if(!Number.isInteger(game)||game<0||game>7)return bad('게임을 선택하세요.');
   const rows=await db.prepare('SELECT p.nickname,e.score,rank() OVER(ORDER BY e.score) AS place FROM event_scores e JOIN players p ON p.id=e.player WHERE e.game=? ORDER BY e.score,e.achieved LIMIT 100').bind(game).all();
   return json({rows:rows.results});
  }
  if(url.pathname === '/api/me' && request.method === 'GET') return json({creator:await isCreator(request,env), nickname:user.nickname,progress:stateOf(user) });
  if(url.pathname==='/api/gear'&&request.method==='POST'){
    const {op,item,id,version}=await bodyJSON(request),s=stateOf(user);
    if(!['sell','discard','pickup'].includes(op)||typeof item!=='string'||!Object.hasOwn(prices,item))return bad('장비를 확인해 주세요.');
    if((s.inventoryVersion||0)!==version)return bad('장비가 변경됐어요. 새로고침해 주세요.',409);
    const spot=await db.prepare('SELECT zone,x FROM presence WHERE player_id=? AND seen_at>?').bind(user.id,now()-60000).first();
    if(!spot)return bad('현재 위치를 확인해 주세요.',409);
    const stamp=crypto.randomUUID(),time=now();
    s.inventoryVersion=version+1;s.tradeStamp=stamp;
    let guard='',params=[],second;
    if(op==='pickup'){
      guard=' AND EXISTS (SELECT 1 FROM ground_items WHERE id=? AND item=? AND zone=? AND abs(x-?)<45 AND expires>? AND owner<>?)';
      params=[id,item,spot.zone,spot.x,time,user.id];
      s.owned.push(item);
      second=db.prepare("DELETE FROM ground_items WHERE id=? AND EXISTS (SELECT 1 FROM players WHERE id=? AND json_extract(state_json,'$.tradeStamp')=?)").bind(id,user.id,stamp);
    }else{
      const idx=s.owned.indexOf(item);if(idx<0)return bad('보유한 장비가 없어요.',409);
      if(s.owned.filter(id=>id===item).length===1&&await db.prepare('SELECT 1 FROM founder WHERE player=? AND gifted>0').bind(user.id).first())return bad('드레스룸 선물 한 벌은 영구 보관돼요.');
      s.owned.splice(idx,1);
      if(!s.owned.includes(item))for(const slot of Object.keys(s.equipped))if(s.equipped[slot]===item)s.equipped[slot]=null;
      if(op==='sell')s.coins+=Math.floor(prices[item]/2);
      else second=db.prepare("INSERT INTO ground_items SELECT ?,?,?,?,?,? WHERE EXISTS (SELECT 1 FROM players WHERE id=? AND json_extract(state_json,'$.tradeStamp')=?)").bind(stamp,user.id,spot.zone,spot.x,item,time+600000,user.id,stamp);
    }
    const update=db.prepare('UPDATE players SET state_json=? WHERE id=? AND state_json=?'+guard).bind(JSON.stringify(s),user.id,user.state_json,...params);
    const [saved]=await db.batch([update,eventRows(db,user,[
      {kind:({sell:'판매',discard:'버리기',pickup:'줍기'})[op],subject:item,zone:spot.zone,delta:s.coins-stateOf(user).coins,balance:s.coins},
      ...progressEvents(stateOf(user),s).filter(r=>r.kind==='해제')
    ]),...(second?[second]:[]),db.prepare("UPDATE presence SET appearance=NULL WHERE player_id=?").bind(user.id),db.prepare('DELETE FROM ground_items WHERE expires<=?').bind(time)]);
    if(saved.meta.changes!==1)return bad('이미 주웠거나 위치가 달라졌어요.',409);
    return json({progress:s});
  }
  if(url.pathname === '/api/progress' && request.method === 'PUT'){
    const payload=await bodyJSON(request);
    const incoming=safeState(payload.progress);
    if(!incoming)return bad('저장할 진행 기록을 확인해 주세요.');
    const old=stateOf(user);
    if((incoming.inventoryVersion||0)!==(old.inventoryVersion||0))return bad('장비가 변경됐어요. 새로고침해 주세요.',409);
    protectRings(incoming,old);
    incoming.advancedClaims=old.advancedClaims||[];
    if(advanced.isDungeon(incoming.zone)&&!advanced.unlocked(old,advanced.stageOf(incoming.zone)))incoming.zone=old.zone;
    incoming.rewardClaims=[...old.rewardClaims];
    for(let i=0;i<advanced.baseCount;i++)if(incoming.qs[i]===3&&old.qs[i]!==3)incoming.qs[i]=2;
    const claims=await db.prepare('SELECT zone FROM quest_rewards WHERE player_id=?').bind(user.id).all();
    for(const {zone} of claims.results||[]){incoming.qs[zone]=3;if(!incoming.rewardClaims.includes(zone))incoming.rewardClaims.push(zone);}
    for(let i=0;i<zoneCount;i++)incoming.qs[i]=Math.max(old.qs[i],incoming.qs[i]);
    incoming.bags=incoming.bags.map((b,i)=>b|old.bags[i]);
    incoming.bossWins=[...new Set([...(old.bossWins||[]),...(incoming.bossWins||[])])];
    incoming.monsterDrops=old.monsterDrops||[];
    const owned=Array.isArray(incoming.owned)?[...new Set(incoming.owned.filter(id=>Object.hasOwn(prices,id)))]:[];
    const previous=Array.isArray(old.owned)?old.owned:[];
    const cost=owned.filter(id=>!previous.includes(id)).reduce((sum,id)=>sum+prices[id],0);
    if(cost>old.coins)return bad('코인이 부족해 구매 기록을 저장할 수 없어요.',409);
    incoming.owned=[...previous,...owned.filter(id=>!previous.includes(id))];
    incoming.inventoryVersion=old.inventoryVersion||0;
    incoming.equipped ||= {};separateGear(incoming.equipped);
    for(const slot of ['outfit','head','accessory','bag','glasses','feet','weapon','charm'])if(!incoming.owned.includes(incoming.equipped?.[slot]))incoming.equipped[slot]=null;
    const payouts=await mapPayouts(db,user,old,incoming,payload.pickups,old.coins-cost);
    incoming.coins=payouts.at(-1)?.balance??old.coins-cost;
    const update=db.prepare('UPDATE players SET state_json=? WHERE id=? AND state_json=?').bind(JSON.stringify(incoming),user.id,user.state_json);
    const entries=[...progressEvents(old,{...incoming,coins:old.coins-cost}),...payouts];
    entries.push(...await soloEvents(payload.solo,old.zone));
    entries.push(...await attemptRows(payload.attempts,old,incoming));
    const finished=incoming.qs.slice(0,48).every(q=>q===3)&&[5,11,17,23,29,35,41,47].every(i=>incoming.bossWins.includes(i));
    const writes=[update],look=JSON.stringify(appearance(incoming));
    if(entries.length)writes.push(eventRows(db,user,entries));
    if(look!==JSON.stringify(appearance(old)))writes.push(db.prepare('UPDATE presence SET appearance=? WHERE player_id=? AND EXISTS(SELECT 1 FROM players WHERE id=? AND state_json=?)').bind(look,user.id,user.id,JSON.stringify(incoming)));
    if(finished)writes.push(db.prepare("INSERT OR IGNORE INTO founder(id,player,won) SELECT 1,?,? WHERE (SELECT COUNT(*) FROM story_proofs WHERE player=? AND zone<48)=48 AND EXISTS(SELECT 1 FROM players WHERE id=? AND state_json=?)").bind(user.id,now(),user.id,user.id,JSON.stringify(incoming)));
    const saved=writes.length>1?(await db.batch(writes))[0]:await update.run();
    if(saved.meta?.changes!==1)return bad('진행을 동시에 저장 중이에요. 잠시 후 다시 시도해 주세요.',409);
    return json({ok:true,progress:incoming});
  }
  if(url.pathname === '/api/advanced/reward' && request.method === 'POST'){
    const {id,output}=await bodyJSON(request),q=advanced.quest(id);
    if(!q)return bad('심화 문제를 확인해 주세요.');
    let row=user;
    for(let attempt=0;attempt<4;attempt++){
      const progress=stateOf(row);
      if(!advanced.unlocked(progress,q.stage))return bad('먼저 이곳의 보스를 클리어해 주세요.',403);
      progress.advancedClaims=advanced.cleanClaims(progress.advancedClaims);
      if(progress.advancedClaims.includes(id))return json({claimed:false,progress});
      if(advanced.next(progress,q.stage)?.id!==id)return bad('아직 진행 중인 문제를 먼저 풀어 주세요.',409);
      if(!advanced.validAnswer(output,q.answer))return bad('결과가 문제의 답과 일치하지 않아요.');
      const prior=progress.coins;
      progress.advancedClaims.push(id);
      progress.coins=Math.min(100000,progress.coins+30);
      const saved=await logged(db,user,db.prepare('UPDATE players SET state_json=? WHERE id=? AND state_json=?').bind(JSON.stringify(progress),row.id,row.state_json),
       [{kind:'심화 보상',subject:id,delta:progress.coins-prior,balance:progress.coins}]);
      if(saved.meta?.changes===1)return json({claimed:true,progress});
      row=await db.prepare('SELECT * FROM players WHERE id=?').bind(row.id).first();
      if(!row)break;
    }
    return bad('동시에 저장 중이에요. 잠시 후 보상을 다시 눌러 주세요.',409);
  }
  if(url.pathname === '/api/reward'  && request.method === 'POST'){
    const input=await bodyJSON(request),zone=Number(input.zone);
    if(!Number.isInteger(zone)||zone<0||zone>=advanced.baseCount)return bad('퀘스트를 확인해 주세요.');
    const current=stateOf(user),provided=safeState(input.progress);
    if(current.qs[zone]<2 && provided?.qs[zone]!==2)return bad('문제를 완료한 뒤 보상을 받을 수 있어요.');
    const proof=proofMatches(zone,input.answer)||input.answer===undefined&&current.qs[zone]===2;

    const valid=proof&&(current.qs[zone]>=2||provided?.qs[zone]===2);
    if(!valid&&current.qs[zone]!==3)return bad('이번 퀘스트 실행 결과를 저장한 뒤 다시 눌러 주세요.',409);
    const updated=structuredClone(current);
    if(provided)updated.bags[zone]|=provided.bags[zone];
    protectRings(updated,current);
    updated.owned=current.owned;updated.equipped=current.equipped;updated.inventoryVersion=current.inventoryVersion||0;updated.advancedClaims=current.advancedClaims||[];
    updated.qs[zone]=3;if(!updated.rewardClaims.includes(zone))updated.rewardClaims.push(zone);
    updated.coins=Math.min(100000,current.coins+20);

    const writes=[db.prepare('UPDATE players SET state_json=? WHERE id=? AND state_json=? AND NOT EXISTS(SELECT 1 FROM quest_rewards WHERE player_id=? AND zone=?)').bind(JSON.stringify(updated),user.id,user.state_json,user.id,zone),
     eventRows(db,user,[{kind:'퀘스트 보상',zone,subject:String(zone),delta:updated.coins-current.coins,balance:updated.coins}]),db.prepare('INSERT OR IGNORE INTO quest_rewards SELECT ?,? WHERE EXISTS(SELECT 1 FROM players WHERE id=? AND state_json=?)').bind(user.id,zone,user.id,JSON.stringify(updated))];
    if(valid)writes.push(db.prepare('INSERT OR IGNORE INTO story_proofs SELECT ?,? WHERE EXISTS(SELECT 1 FROM quest_rewards WHERE player_id=? AND zone=?)').bind(user.id,zone,user.id,zone));
    const fresh=(await db.batch(writes))[0].meta.changes===1;
    if(!fresh){
      const latest=stateOf(await identity(request,db));
      if(!latest.rewardClaims.includes(zone))return bad('다시 보상을 받아 주세요.',409);
      return json({claimed:false,progress:latest});
    }
    return json({claimed:fresh,progress:updated});
  }
  if(url.pathname === '/api/drop' && request.method === 'POST'){
    const input=await bodyJSON(request),zone=Number(input.zone),foe=Number(input.foe);
    if(!Number.isInteger(zone)||zone<1||zone>=zoneCount||!Number.isInteger(foe)||foe<0||foe>=foeCounts[zone])return bad('몬스터를 확인해 주세요.');
    const current=await db.prepare('SELECT zone FROM presence WHERE player_id=? AND seen_at>?').bind(user.id,now()-45000).first();
    if(current?.zone!==zone)return bad('현재 맵에서만 아이템을 얻을 수 있어요.',403);
    const hash=new Uint8Array(await crypto.subtle.digest('SHA-256',encoder.encode(user.nickname+':'+zone+':'+foe)));
    if(advanced.isDungeon(zone)?(crypto.getRandomValues(new Uint16Array(1))[0]>=26522):hash[0]%10>=3)return json({dropped:false});
    const progress=stateOf(user),item=Array.from({length:dropItems.length},(_,n)=>dropItems[(hash[1]+n)%dropItems.length]).find(id=>!progress.owned.includes(id));
    if(!item)return json({dropped:false});
    // Keep pre-6.3 dungeon keys 48–55 stable for previously awarded drops.
    const legacyZone=zone>=108&&zone<125?zone-6:zone;
    const dropKey=(zone>=102&&zone<108)||zone===125?1000+zone:legacyZone>=102?(legacyZone<110?legacyZone-54:legacyZone-42):legacyZone>=60?legacyZone+17:legacyZone>=48?legacyZone+8:legacyZone;
    const grant=db.prepare('INSERT OR IGNORE INTO monster_drops(player_id,zone,foe,item_id) VALUES(?,?,?,?)').bind(user.id,dropKey,foe,item);
    const [inserted]=await db.batch([grant,db.prepare(`UPDATE players SET state_json=json_set(state_json,
      '$.monsterDrops',json_insert(COALESCE(json_extract(state_json,'$.monsterDrops'),'[]'),'$[#]',?),
      '$.owned',CASE WHEN EXISTS (SELECT 1 FROM json_each(state_json,'$.owned') WHERE value=?) THEN json_extract(state_json,'$.owned')
                    ELSE json_insert(COALESCE(json_extract(state_json,'$.owned'),'[]'),'$[#]',?) END)
      WHERE id=? AND changes()=1`).bind(zone+':'+foe,item,item,user.id),
      eventRows(db,user,[{kind:'몬스터 드롭',subject:item,zone,detail:String(foe)}])]);
    if(inserted.meta.changes!==1)return json({dropped:false});
    return json({dropped:true,item,progress:stateOf(await db.prepare('SELECT state_json FROM players WHERE id=?').bind(user.id).first())});
  }
  if(url.pathname==='/api/ranking' && request.method==='GET'){
    const rows=await db.prepare("SELECT p.nickname,p.state_json,(SELECT COUNT(*) FROM json_each(p.state_json,'$.qs') WHERE value=3) AS cleared FROM players p ORDER BY cleared DESC,COALESCE((SELECT MAX(rowid) FROM quest_rewards WHERE player_id=p.id),9223372036854775807) ASC,p.nickname COLLATE NOCASE ASC LIMIT 20").all();
    return json({players:(rows.results||[]).map((row,index)=>{const s=stateOf(row);return {rank:index+1,nickname:row.nickname,level:1+row.cleared,animal:s.animal,equipped:s.equipped,title:index===0?'PYTHON 마스터 !!':s.bossWins.length?['문장의 달인','수납의 달인','루프 탈출자','함수 요리사','패키지 사서','파일 구조대','객체 설계자','데이터 탐정','데이터 수호자','이웃 판별사',"회귀 제빵사","확률 감별사","분기의 달인","앙상블 지휘자","군집 항해사","평가 연구원","모델 조율사"][Math.floor(Math.max(...s.bossWins)/6)]:''};})});
  }
  if(url.pathname==='/api/omok' && (request.method==='GET'||request.method==='POST')){
    const presence=await db.prepare('SELECT zone FROM presence WHERE player_id=? AND seen_at>?').bind(user.id,now()-60000).first();
    if(!villageZone(presence?.zone))return bad('오목은 마을에서만 할 수 있어요.',403);
    const input=request.method==='POST'?await bodyJSON(request):{};
    const action=String(input.action||'');
    if(action==='create'){
      const existing=await db.prepare("SELECT id FROM omok_games WHERE (p1=? OR p2=?) AND winner IS NULL AND updated_at>? ORDER BY id DESC LIMIT 1").bind(user.id,user.id,now()-1800000).first();
      if(existing)return bad('진행 중인 대국이 있어요.',409);
      await db.prepare('INSERT INTO omok_games(p1,board,turn,updated_at) VALUES(?,?,?,?)').bind(user.id,'.'.repeat(225),user.id,now()).run();
    }else if(action==='join'){
      const id=Number(input.id);if(!Number.isInteger(id)||id<1)return bad('대국을 확인해 주세요.');
      const existing=await db.prepare("SELECT id FROM omok_games WHERE (p1=? OR p2=?) AND winner IS NULL AND updated_at>? ORDER BY id DESC LIMIT 1").bind(user.id,user.id,now()-1800000).first();
      if(existing)return bad('진행 중인 대국이 있어요.',409);
      const result=await logged(db,user,db.prepare('UPDATE omok_games SET p2=?,updated_at=? WHERE id=? AND p2 IS NULL AND p1<>? AND updated_at>?').bind(user.id,now(),id,user.id,now()-600000),
        [{kind:'게임 시작',subject:'오목',detail:String(id)},{kind:'게임 시작',subject:'오목',detail:String(id),actor:await pseudonym((await db.prepare('SELECT p1 FROM omok_games WHERE id=?').bind(id).first())?.p1)}]);
      if(result.meta?.changes!==1)return bad('이미 시작했거나 오래된 대국이에요.',409);
    }else if(action==='move'){
      const id=Number(input.id),at=Number(input.at);
      if(!Number.isInteger(id)||id<1||!Number.isInteger(at)||at<0||at>=225)return bad('놓을 자리를 확인해 주세요.');
      const game=await db.prepare('SELECT * FROM omok_games WHERE id=?').bind(id).first();
      if(!game||!game.p2||game.winner||game.turn!==user.id||!([game.p1,game.p2].includes(user.id))||game.board[at]!=='.')return bad('지금은 그 자리에 둘 수 없어요.',409);
      const stone=user.id===game.p1?'1':'2',board=game.board.slice(0,at)+stone+game.board.slice(at+1);
      const row=Math.floor(at/15),col=at%15;
      const won=[[1,0],[0,1],[1,1],[1,-1]].some(([dr,dc])=>{let count=1;for(const sign of [-1,1]){for(let step=1;step<=5;step++){const r=row+dr*step*sign,c=col+dc*step*sign;if(r<0||r>14||c<0||c>14||board[r*15+c]!==stone)break;count++;}}return count>=5;});
      const winner=won?user.id:board.includes('.')?null:'draw';
      const result=await logged(db,user,db.prepare('UPDATE omok_games SET board=?,turn=?,winner=?,updated_at=? WHERE id=? AND board=? AND turn=? AND winner IS NULL').bind(board,user.id===game.p1?game.p2:game.p1,winner,now(),id,game.board,user.id),
       [{kind:'오목 착수',subject:'오목',score:at,detail:String(id)},...winner?await Promise.all([game.p1,game.p2].map(async player=>({kind:'게임 종료',subject:'오목',actor:await pseudonym(player),detail:id+' '+(winner==='draw'?'무승부':winner===player?'승':'패')}))):[]]);
      if(result.meta?.changes!==1)return bad('상대의 수를 다시 확인해 주세요.',409);
    }else if(request.method==='POST')return bad('오목 동작을 확인해 주세요.');
    const own=await db.prepare('SELECT * FROM omok_games WHERE (p1=? OR p2=?) AND updated_at>? ORDER BY id DESC LIMIT 1').bind(user.id,user.id,now()-1800000).first();
    const open=await db.prepare('SELECT g.id,p.nickname FROM omok_games g JOIN players p ON p.id=g.p1 WHERE g.p2 IS NULL AND g.p1<>? AND g.updated_at>? ORDER BY g.id DESC LIMIT 12').bind(user.id,now()-600000).all();
    if(!own)return json({game:null,open:open.results||[]});
    const players=await db.prepare('SELECT id,nickname,state_json FROM players WHERE id=? OR id=?').bind(own.p1,own.p2||own.p1).all();
    return json({game:{id:own.id,board:own.board,turn:own.turn,winner:own.winner,p1:own.p1,p2:own.p2,players:(players.results||[]).map(row=>{const s=stateOf(row);return {id:row.id,nickname:row.nickname,animal:s.animal,equipped:s.equipped};})},open:open.results||[],me:user.id});
  }
  if(url.pathname === '/api/presence' && request.method === 'POST'){
    const input=await bodyJSON(request),zone=Number(input.zone),x=Number(input.x);
    if(!Number.isInteger(zone)||zone<0||zone>=zoneCount||!Number.isFinite(x))return bad('위치를 확인해 주세요.');
    if(advanced.isDungeon(zone)&&!advanced.unlocked(stateOf(user),advanced.stageOf(zone)))return bad('먼저 이곳의 보스를 클리어해 주세요.',403);
    const floor=villageZone(zone)&&[2,3].includes(input.floor)?input.floor:1;
    const time=now();
    // Capacity check and admission are one SQLite statement, even for simultaneous joins.
    const saved=await db.prepare(`INSERT INTO presence(player_id,zone,x,seen_at,floor,appearance)
      SELECT ?,?,?,?,?,CASE WHEN (SELECT state_json FROM players WHERE id=?)=? THEN ? END WHERE EXISTS(SELECT 1 FROM presence WHERE player_id=? AND seen_at>?)
      OR (SELECT COUNT(*) FROM presence WHERE seen_at>?)<100
      ON CONFLICT(player_id) DO UPDATE SET zone=excluded.zone,x=excluded.x,seen_at=excluded.seen_at,floor=excluded.floor,appearance=excluded.appearance`)
      .bind(user.id,zone,Math.max(20,Math.min(1900,Math.round(x))),time,floor,user.id,user.state_json,JSON.stringify(appearance(stateOf(user))),user.id,time-60000,time-60000).run();
    if(!saved.meta.changes)return bad('현재 100명이 접속 중이에요. 잠시 후 다시 들어와 주세요.',503);
    await visit(db,user,zone,time);
    return json({ok:true});
  }
  if(url.pathname === '/api/room' && request.method === 'GET'){
    const zone=Number(url.searchParams.get('zone')),after=Number(url.searchParams.get('after')||0);if(!Number.isInteger(zone)||zone<0||zone>=zoneCount||!Number.isSafeInteger(after)||after<0)return bad('맵을 확인해 주세요.');
    if(user.zone!==zone)return bad('현재 있는 맵의 대화만 볼 수 있어요.',403);
    await purgeExpiredChats(db);
    return json(await room(db,zone,after,url.searchParams.get('global')==='1',user.id,url.searchParams.get('compact')==='1',url.searchParams.get('silent')==='1'));
  }
  if(url.pathname === '/api/chat' && request.method === 'POST'){
    const input=await bodyJSON(request),zone=Number(input.zone),body=String(input.body||'').trim();
    if(!Number.isInteger(zone)||zone<0||zone>=zoneCount||!body||body.length>140)return bad('메시지는 1~140자로 입력해 주세요.');
    const current=await db.prepare('SELECT zone FROM presence WHERE player_id=? AND seen_at>?').bind(user.id,now()-60000).first();
    if(!current||current.zone!==zone)return bad('현재 있는 맵에서만 대화할 수 있어요.',403);
    const last=await db.prepare('SELECT created_at FROM messages WHERE player_id=? ORDER BY id DESC LIMIT 1').bind(user.id).first();
    if(last && now()-last.created_at<2500)return bad('잠시 후 다시 보내 주세요.',429);
    await db.prepare('INSERT INTO messages(player_id,zone,body,created_at) VALUES(?,?,?,?)').bind(user.id,input.global===true?-1:zone,body,now()).run();
    return json({ok:true});
  }
  if(url.pathname === '/api/friend-chat' && (request.method === 'GET'||request.method === 'POST')){
    const input=request.method==='POST'?await bodyJSON(request):null;
    const friendId=String(input?.friend_id||url.searchParams.get('friend_id')||'');
    if(!/^[a-f0-9]{32}$/.test(friendId))return bad('친구를 선택해 주세요.');
    const friendship=await db.prepare("SELECT 1 AS allowed FROM friends WHERE from_id=? AND to_id=? AND status='accepted'").bind(user.id,friendId).first();
    if(!friendship)return bad('친구가 된 뒤 대화할 수 있어요.',403);
    await purgeExpiredChats(db);
    if(request.method==='POST'){
      const body=String(input.body||'').trim();
      if(!body||body.length>140)return bad('메시지는 1~140자로 입력해 주세요.');
      const last=await db.prepare('SELECT created_at FROM friend_messages WHERE sender_id=? ORDER BY id DESC LIMIT 1').bind(user.id).first();
      if(last&&now()-last.created_at<1500)return bad('잠시 후 다시 보내 주세요.',429);
      await db.prepare('INSERT INTO friend_messages(sender_id,recipient_id,body,created_at) VALUES(?,?,?,?)').bind(user.id,friendId,body,now()).run();
      return json({ok:true});
    }
    const after=Number(url.searchParams.get('after')||0);
    if(!Number.isSafeInteger(after)||after<0)return bad('메시지 번호를 확인해 주세요.');
    const messages=await db.prepare('SELECT id,sender_id,body,created_at FROM friend_messages WHERE ((sender_id=? AND recipient_id=?) OR (sender_id=? AND recipient_id=?)) AND created_at>? AND id>? ORDER BY id DESC LIMIT 40').bind(user.id,friendId,friendId,user.id,now()-chatLifetime,after).all();
    return json({messages:(messages.results||[]).reverse().map(message=>({id:message.id,own:message.sender_id===user.id,body:message.body,created_at:message.created_at}))});
  }
  if(url.pathname === '/api/friends' && request.method === 'GET'){
    const incoming=await db.prepare("SELECT f.from_id,p.nickname FROM friends f JOIN players p ON p.id=f.from_id WHERE f.to_id=? AND f.status='pending' ORDER BY f.created_at DESC LIMIT 30").bind(user.id).all();
    const friends=await db.prepare("SELECT p.id,p.nickname,pr.zone,pr.seen_at FROM friends f JOIN players p ON p.id=f.to_id LEFT JOIN presence pr ON pr.player_id=p.id WHERE f.from_id=? AND f.status='accepted' ORDER BY p.nickname LIMIT 100").bind(user.id).all();
    const outgoing=await db.prepare("SELECT p.nickname FROM friends f JOIN players p ON p.id=f.to_id WHERE f.from_id=? AND f.status='pending' ORDER BY p.nickname LIMIT 30").bind(user.id).all();
    return json({incoming:incoming.results||[],outgoing:outgoing.results||[],friends:(friends.results||[]).map(x=>({id:x.id,nickname:x.nickname,online:x.seen_at>now()-60000,zone:x.zone}))});
  }
  if(url.pathname === '/api/friends' && request.method === 'POST'){
    const input=await bodyJSON(request),name=String(input.nickname||'').trim();
    if(!/^[가-힣a-zA-Z0-9_]{2,12}$/.test(name))return bad('친구 닉네임을 확인해 주세요.');
    const target=await db.prepare('SELECT id FROM players WHERE nickname=? COLLATE NOCASE').bind(name).first();
    if(!target||target.id===user.id)return bad('해당 닉네임을 찾을 수 없어요.');
    const reverse=await db.prepare('SELECT status FROM friends WHERE from_id=? AND to_id=?').bind(target.id,user.id).first();
    if(reverse?.status==='pending'){
      await db.prepare("UPDATE friends SET status='accepted' WHERE from_id=? AND to_id=?").bind(target.id,user.id).run();
      await db.prepare("INSERT OR IGNORE INTO friends(from_id,to_id,status,created_at) VALUES(?,?,'accepted',?)").bind(user.id,target.id,now()).run();
      return json({ok:true,accepted:true});
    }
    await db.prepare("INSERT OR IGNORE INTO friends(from_id,to_id,status,created_at) VALUES(?,?,'pending',?)").bind(user.id,target.id,now()).run();
    return json({ok:true});
  }
  if(url.pathname === '/api/friends/accept' && request.method === 'POST'){
    const input=await bodyJSON(request),from=String(input.from_id||'');
    const change=await db.prepare("UPDATE friends SET status='accepted' WHERE from_id=? AND to_id=? AND status='pending'").bind(from,user.id).run();
    if(change.meta?.changes!==1)return bad('친구 요청을 찾을 수 없어요.',404);
    await db.prepare("INSERT OR IGNORE INTO friends(from_id,to_id,status,created_at) VALUES(?,?,'accepted',?)").bind(user.id,from,now()).run();
    return json({ok:true});
  }
  if(url.pathname === '/api/help' && request.method === 'GET'){
    const posts=await db.prepare('SELECT h.id,h.zone,h.body,h.created_at,p.nickname FROM help_posts h JOIN players p ON p.id=h.player_id ORDER BY h.id DESC LIMIT 30').all();
    return json({posts:posts.results||[]});
  }
  if(url.pathname === '/api/help' && request.method === 'POST'){
    const input=await bodyJSON(request),body=String(input.body||'').trim(),zone=Number(input.zone);
    if(!Number.isInteger(zone)||zone<0||zone>=zoneCount||body.length<2||body.length>300)return bad('질문은 2~300자로 입력해 주세요.');
    const recent=await db.prepare('SELECT created_at FROM help_posts WHERE player_id=? ORDER BY id DESC LIMIT 1').bind(user.id).first();
    if(recent&&now()-recent.created_at<30000)return bad('게시글은 30초 간격으로 올릴 수 있어요.',429);
    await db.prepare('INSERT INTO help_posts(player_id,zone,body,created_at) VALUES(?,?,?,?)').bind(user.id,zone,body,now()).run();return json({ok:true});
  }
  if(url.pathname === '/api/help/replies' && request.method === 'GET'){
    const post=Number(url.searchParams.get('post'));if(!Number.isInteger(post)||post<1)return bad('글을 확인해 주세요.');
    const replies=await db.prepare('SELECT r.body,r.created_at,p.nickname FROM help_replies r JOIN players p ON p.id=r.player_id WHERE r.post_id=? ORDER BY r.id LIMIT 50').bind(post).all();
    return json({replies:replies.results||[]});
  }
  if(url.pathname === '/api/help/replies' && request.method === 'POST'){
    const input=await bodyJSON(request),post=Number(input.post),body=String(input.body||'').trim();
    if(!Number.isInteger(post)||post<1||body.length<2||body.length>300)return bad('답글을 확인해 주세요.');
    const exists=await db.prepare('SELECT id FROM help_posts WHERE id=?').bind(post).first();if(!exists)return bad('글을 찾을 수 없어요.',404);
    await db.prepare('INSERT INTO help_replies(post_id,player_id,body,created_at) VALUES(?,?,?,?)').bind(post,user.id,body,now()).run();
    return json({ok:true});
  }
  return bad('요청한 기능을 찾지 못했어요.',404);
}
const types={html:'text/html; charset=utf-8',css:'text/css; charset=utf-8',js:'text/javascript; charset=utf-8',svg:'image/svg+xml',png:'image/png',webp:'image/webp',otf:'font/otf',txt:'text/plain; charset=utf-8'};
export default {
 async fetch(request,env){
  const url=new URL(request.url);
  if(url.pathname.startsWith('/api/')){
   try{return await api(request,env,url);}catch(error){return bad(error instanceof SyntaxError?'요청 형식을 확인해 주세요.':'잠시 후 다시 시도해 주세요.',error instanceof SyntaxError?400:500);}
  }
  const path=url.pathname==='/'?'index.html':decodeURIComponent(url.pathname.slice(1));
  const asset=ASSETS[path];if(!asset)return new Response('Not found',{status:404});
  const binary=Uint8Array.from(atob(asset),c=>c.charCodeAt(0));
  return new Response(binary,{headers:{'content-type':types[path.split('.').at(-1)]||'application/octet-stream','cache-control':/\.(html|js|css)$/.test(path)?'no-cache':'public, max-age=300'}});
 }
};
