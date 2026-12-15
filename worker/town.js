const storyAnswers=__ANSWERS__;
function proofMatches(zone,answer){
 const val=String(answer??'').trim(),expected=String(storyAnswers[zone]).trim();
 // In-flight answers from the prior release remain valid, without changing previous claims.
 const previous={2:'안녕, 모모',4:'HELLO, MOMO!',5:'총 12개',57:'160 20 20',58:'80 3 5 75',59:'15 70 1 7'};
 return val!==''&&(val===expected||val===previous[zone]||advanced.validAnswer(val,Number(expected)));
}
async function townInfo(db,user){
 const row=await db.prepare('SELECT f.player,f.design,f.gifted,p.nickname FROM founder f JOIN players p ON p.id=f.player WHERE f.id=1').first();
 return {winner:row?.nickname||null,mine:row?.player===user.id,design:row?.design?JSON.parse(row.design):null,gifted:!!row?.gifted&&row.player===user.id};
}
async function doorHash(pin,salt){
 const secret=await crypto.subtle.importKey('raw',encoder.encode(pin),'PBKDF2',false,['deriveBits']);
 return hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:encoder.encode(salt),iterations:100000},secret,256));
}
async function homeApi(db,user,input){
 const f=await db.prepare('SELECT * FROM founder WHERE id=1').first();
 if(!f)return bad('아직 첫 완주자를 기다리고 있어요.',403);
 const owner=f.player===user.id,{op,pin,design:h}=input;
 if(typeof pin!=='string'||pin.length<6||pin.length>64||!pin.trim())return bad('집 전용 비밀번호를 6~64자로 입력하세요.');
 if(op==='build'){
  if(!owner)return bad('최초 완주자만 지을 수 있어요.',403);
  if(!h||!plotAllowed(h.zone,h.x))return bad('다른 시설과 겹치지 않는 자리를 골라 주세요.');
  if(![h.style,h.material,h.floors].every(Number.isInteger)||h.style<0||h.style>6||h.material<0||h.material>4||h.floors<1||h.floors>163||typeof h.color!=='string'||!/^#[a-f0-9]{6}$/i.test(h.color))return bad('설계를 확인해 주세요.');
  const grid=h.style===6?h.grid:null;
  if(grid&&(!Array.isArray(grid)||grid.length!==16||!grid.every(r=>typeof r==='string'&&/^[0-5]{12}$/.test(r))))return bad('도안을 확인해 주세요.');
  if(h.style===6&&(!grid||!/[1-5]/.test(grid[15])))return bad('맨 아래 줄에 기초를 놓아 주세요.');
  const design={zone:h.zone,x:h.x,style:h.style,floors:h.floors,material:h.material,color:h.color,grid};
  const salt=hex(bytes(16)),hash=await doorHash(pin,salt);
  await db.prepare('UPDATE founder SET design=?,salt=?,lock_hash=? WHERE id=1 AND player=?').bind(JSON.stringify(design),salt,hash,user.id).run();
  return json(await townInfo(db,user));
 }
 if(op!=='enter'||!f.design)return bad('지어진 집이 없어요.');
 const h0=JSON.parse(f.design);
 const pr=await db.prepare('SELECT zone,x FROM presence WHERE player_id=? AND seen_at>?').bind(user.id,now()-60000).first();
 if(pr?.zone!==h0.zone||Math.abs(pr.x-h0.x)>75)return bad('현관 앞에서 입장해 주세요.',403);
 const time=now();
 const limit=await db.prepare('INSERT INTO door_attempts VALUES(?,1,?) ON CONFLICT(player) DO UPDATE SET tries=CASE WHEN until_ms<=? THEN 1 ELSE tries+1 END,until_ms=CASE WHEN until_ms<=? THEN excluded.until_ms ELSE until_ms END RETURNING tries').bind(user.id,time+60000,time,time).first();
 if(limit.tries>5)return bad('잠시 쉬었다가 1분 후 시도하세요.',429);
 const hash=await doorHash(pin,f.salt);
 let diff=0;for(let i=0;i<64;i++)diff|=hash.charCodeAt(i)^f.lock_hash.charCodeAt(i);
 if(diff)return bad('비밀번호를 다시 확인해 주세요.',403);
 await db.prepare('DELETE FROM door_attempts WHERE player=?').bind(user.id).run();
 const result={owner};
 const giftVersion=7;
 if(owner&&f.gifted<giftVersion){
  const s=stateOf(user),oldVersion=f.gifted;
  // First visit keeps the original full catalogue grant. Earlier recipients
  // only receive missing new items, never another set of older gifts.
  const items=oldVersion===0?Object.keys(prices):Object.keys({...oldVersion===1?cafePrices:{},...oldVersion<3?specialsV3:{},...oldVersion<4?footwearV4:{},...oldVersion<5?gearV5:{},...oldVersion<6?gearV6:{},...gearV7}).filter(id=>!s.owned.includes(id));
  s.owned.push(...items);s.inventoryVersion=(s.inventoryVersion||0)+1;
  const [saved]=await db.batch([
   db.prepare('UPDATE players SET state_json=? WHERE id=? AND state_json=? AND EXISTS (SELECT 1 FROM founder WHERE player=? AND gifted=?)').bind(JSON.stringify(s),user.id,user.state_json,user.id,oldVersion),
   eventRows(db,user,items.map(subject=>({kind:'선물 수령',subject,detail:'드레스룸'}))),
   db.prepare('UPDATE founder SET gifted=? WHERE player=? AND gifted=? AND EXISTS (SELECT 1 FROM players WHERE id=? AND state_json=?)').bind(giftVersion,user.id,oldVersion,user.id,JSON.stringify(s))
  ]);
  if(!saved.meta.changes)return bad('저장 중이에요. 잠시 후 다시 입장하세요.',409);
  result.gift=s.owned;result.version=s.inventoryVersion;result.added=items.length;
 }
 return json(result);
}
async function eventApi(db,user,input){
 const {game,op,token,score}=input;
 if(!Number.isInteger(game)||game<0||game>7)return bad('이벤트를 확인하세요.');
 const time=now();
 if(op==='start'){

  const id=crypto.randomUUID();
  const key='run:'+await digest(typeof input.actionId==='string'?input.actionId:id);
  const start=db.prepare('INSERT OR REPLACE INTO event_runs SELECT ?,?,?,? WHERE NOT EXISTS(SELECT 1 FROM momo_events WHERE actor=? AND dedup=?)').bind(user.id,game,id,time,user.actor,key);
  const saved=await logged(db,user,start,[{kind:'게임 시작',subject:gameNames[game],detail:(await digest(id)).slice(0,16),key}]);
  if(!saved.meta.changes)return bad('이미 시작한 게임이에요.',409);
  return json({token:id});
 }
 if(op!=='finish'||!Number.isSafeInteger(score)||score<[2400,900,0,3500,500,80,600,0][game]||score>[3600000,3600000,700,3600000,3600000,60000,3600000,30][game])return bad('기록 범위를 확인하세요.');
 const run=await db.prepare('SELECT started FROM event_runs WHERE player=? AND token=? AND game=?').bind(user.id,token,game).first();
 if(!run)return bad('종료된 도전이에요. 다시 시작하세요.',409);
 const elapsed=time-run.started;
 if(elapsed>3600000||elapsed+200<[2400,900,7000-score*10,3500,500,2500,600,15000][game]||([0,1,3,4,6].includes(game)&&elapsed>score+15000))return bad('시간을 확인할 수 없어요. 다시 도전해 주세요.');
 const coins=Math.min(100000-stateOf(user).coins,4+game+(game===0&&input.perfect===true&&score<=elapsed+300?3:0));
 const balance=stateOf(user).coins+coins;
 const result=await db.batch([
  db.prepare("UPDATE players SET state_json=json_set(state_json,'$.coins',?) WHERE id=? AND state_json=? AND EXISTS(SELECT 1 FROM event_runs WHERE player=? AND token=? AND game=?)").bind(balance,user.id,user.state_json,user.id,token,game),
  eventRows(db,user,[{kind:'게임 종료',subject:gameNames[game],score,ms:elapsed,detail:(await digest(token)).slice(0,16),delta:coins,balance}]),
  db.prepare('DELETE FROM event_runs WHERE player=? AND token=? AND game=? AND changes()=1').bind(user.id,token,game),
  db.prepare('INSERT INTO event_scores SELECT ?,?,?,? WHERE changes()=1 ON CONFLICT(game,player) DO UPDATE SET score=excluded.score,achieved=excluded.achieved WHERE excluded.score<event_scores.score').bind(game,user.id,score,time)
 ]);
 if(!result[0].meta.changes)return bad('이미 종료되었거나 진행 정보가 바뀌었어요.',409);
 const row=await db.prepare('SELECT score FROM event_scores WHERE game=? AND player=?').bind(game,user.id).first();
 const rank=await db.prepare('SELECT COUNT(*) AS ahead FROM event_scores WHERE game=? AND score<?').bind(game,row.score).first();
 return json({coins,best:row.score,rank:rank.ahead+1});
}
