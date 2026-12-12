const assert=require('node:assert/strict');
const {DatabaseSync}=require('node:sqlite');
const {readFileSync}=require('node:fs');
const db=new DatabaseSync(':memory:');
db.exec(readFileSync('drizzle/0000_classroom.sql','utf8'));
db.exec(readFileSync('drizzle/0001_chatgpt_identity.sql','utf8'));
db.exec(readFileSync('drizzle/0002_friend_messages.sql','utf8'));
db.exec(readFileSync('drizzle/0003_adventure.sql','utf8'));
db.exec(readFileSync('drizzle/0004_chat_expiry.sql','utf8').replaceAll('--> statement-breakpoint',''));
db.exec(readFileSync('drizzle/0005_ground.sql','utf8'));
db.exec(readFileSync('drizzle/0006_town.sql','utf8'));
db.exec(readFileSync('drizzle/0007_hotpot.sql','utf8'));
const d1={async batch(items){const out=[];for(const q of items)out.push(await q.run());return out;},prepare(sql){let args=[];return {bind(...values){args=values;return this;},async first(){return db.prepare(sql).get(...args)||null;},async all(){return {results:db.prepare(sql).all(...args)};},async run(){const result=db.prepare(sql).run(...args);return {meta:{changes:Number(result.changes)}};}};}};
const origin='http://localhost:4173';
async function run(){
 const worker=(await import('../dist/server/index.js')).default;
 async function call(path,method='GET',body,account=''){
  const request=new Request(origin+path,{method,headers:{...(account?{'oai-authenticated-user-id':account}:{}),...(body?{'content-type':'application/json',origin}:{} )},...(body?{body:JSON.stringify(body)}:{})});
  const response=await worker.fetch(request,{DB:d1});
  return {status:response.status,headers:response.headers,data:response.headers.get('content-type')?.includes('json')?await response.json():await response.text()};
 }
 const progress={zone:0,qs:[2,0,0,0,0,0],bags:[7,0,0,0,0,0],animal:'tiger',coins:0,owned:[],equipped:{outfit:null,head:null,accessory:null},rewardClaims:[]};
 assert.equal((await call('/api/me')).status,401);
 assert.equal((await call('/api/me','GET',null,'chatgpt-1')).status,404);
 const first=await call('/api/profile','POST',{nickname:'탐험가1',progress},'chatgpt-1');assert.equal(first.status,200);const owner='chatgpt-1';
 const legacy={...progress,owned:['bone-hat'],equipped:{...progress.equipped,head:'bone-hat'}};
 db.prepare('UPDATE players SET state_json=? WHERE auth_user_id=?').run(JSON.stringify(legacy),owner);
 const cleaned=await call('/api/me','GET',null,owner);
 assert.equal(cleaned.data.progress.equipped.head,null,'removed headwear is unequipped');
 assert.ok(!cleaned.data.progress.owned.includes('bone-hat'),'removed headwear is absent from inventory');
 assert.equal((await call('/api/profile','POST',{nickname:'탐험가1'},'chatgpt-2')).status,409);
 const reward=await call('/api/reward','POST',{zone:0,progress},owner);assert.equal(reward.data.claimed,true);assert.equal(reward.data.progress.coins,20);
 const again=await call('/api/reward','POST',{zone:0,progress},owner);assert.equal(again.data.claimed,false);assert.equal(again.data.progress.coins,20);
 const stale=await call('/api/progress','PUT',{progress},owner);assert.equal(stale.data.progress.qs[0],3);assert.equal(stale.data.progress.coins,20);
 const another=await call('/api/profile','POST',{nickname:'탐험가2'},'chatgpt-2');assert.equal(another.status,200);
 const friend=await call('/api/friends','POST',{nickname:'탐험가2'},owner);assert.equal(friend.status,200);
 const incoming=await call('/api/friends','GET',null,'chatgpt-2');assert.equal(incoming.data.incoming.length,1);
 const accepted=await call('/api/friends/accept','POST',{from_id:incoming.data.incoming[0].from_id},'chatgpt-2');assert.equal(accepted.status,200);
 const advanced=require('../dist/advanced.js');
 const q=advanced.quest('a0-0-0');
 const rewardRequest={id:q.id,output:String(q.answer)};
 assert.equal((await call('/api/advanced/reward','POST',rewardRequest,owner)).status,403);
 assert.equal((await call('/api/presence','POST',{zone:48,x:150},owner)).status,403);
 const before=(await call('/api/me','GET',null,owner)).data.progress;
 assert.equal((await call('/api/progress','PUT',{progress:{...before,bossWins:[5],advancedClaims:['a0-0-0']}},owner)).status,200);
 assert.equal((await call('/api/presence','POST',{zone:48,x:150},owner)).status,200);
 assert.equal((await call('/api/advanced/reward','POST',{id:q.id,output:'bad'},owner)).status,400);
 const concurrent=await Promise.all([call('/api/advanced/reward','POST',rewardRequest,owner),call('/api/advanced/reward','POST',rewardRequest,owner)]);
 assert.deepEqual(concurrent.map(x=>x.data.claimed).sort(),[false,true]);
 const after=(await call('/api/me','GET',null,owner)).data.progress;
 assert.equal(after.coins,before.coins+30);
 assert.deepEqual(after.advancedClaims,[q.id]);
 assert.equal(advanced.next(after,0).id,'a0-0-1');
 assert.deepEqual((await call('/api/me','GET',null,'chatgpt-2')).data.progress.advancedClaims,[]);
 assert.equal((await call('/api/progress','PUT',{progress:before},owner)).status,200);
 assert.deepEqual((await call('/api/me','GET',null,owner)).data.progress.advancedClaims,[q.id]);
 assert.equal((await call('/api/reward','POST',{zone:48,progress:after},owner)).status,400);
 const connections=await call('/api/friends','GET',null,owner),friendId=connections.data.friends[0].id;
 assert.equal((await call('/api/chat','POST',{zone:0,body:'준비됐어?'},owner)).status,403,'room chat needs same-map presence');
 await call('/api/presence','POST',{zone:0,x:100},owner);
 await call('/api/presence','POST',{zone:0,x:130},'chatgpt-2');
 const chat=await call('/api/chat','POST',{zone:0,body:'같이 풀어볼래?'},owner);assert.equal(chat.status,200);
 const room=await call('/api/room?zone=0','GET',null,'chatgpt-2');assert.equal(room.data.messages[0].body,'같이 풀어볼래?');
 assert.equal((await call('/api/room?zone=0&after='+room.data.messages[0].id,'GET',null,owner)).data.messages.length,0,'incremental room response does not replay history');
 assert.equal((await call('/api/room?zone=1','GET',null,owner)).status,403);
 const privateMessage=await call('/api/friend-chat','POST',{friend_id:friendId,body:'우리 둘만 이야기하자.'},owner);assert.equal(privateMessage.status,200);
 const privateRoom=await call('/api/friend-chat?friend_id='+incoming.data.incoming[0].from_id,'GET',null,'chatgpt-2');assert.equal(privateRoom.data.messages[0].body,'우리 둘만 이야기하자.');
 assert.equal(privateRoom.data.messages[0].own,false);
 assert.equal((await call('/api/room?zone=0','GET',null,owner)).data.messages.length,1,'friend text stays out of map room');
 db.prepare('UPDATE messages SET created_at=?').run(Date.now()-600001);
 db.prepare('UPDATE friend_messages SET created_at=?').run(Date.now()-600001);
 assert.equal((await call('/api/room?zone=0','GET',null,owner)).data.messages.length,0,'map chat expires after ten minutes');
 assert.equal(db.prepare('SELECT COUNT(*) AS total FROM messages').get().total,0,'expired map chat is removed from storage');
 assert.equal((await call('/api/friend-chat?friend_id='+friendId,'GET',null,owner)).data.messages.length,0,'friend chat expires after ten minutes');
 assert.equal(db.prepare('SELECT COUNT(*) AS total FROM friend_messages').get().total,0,'expired private chat is removed from storage');
 await call('/api/profile','POST',{nickname:'탐험가3'},'chatgpt-3');
 assert.equal((await call('/api/friend-chat?friend_id='+friendId,'GET',null,'chatgpt-3')).status,403);
 const ranking=await call('/api/ranking','GET',null,owner);assert.equal(ranking.status,200);assert.equal(ranking.data.players[0].nickname,'탐험가1');
 await call('/api/profile','POST',{nickname:'먼저가입',progress},'chatgpt-4');
 await call('/api/profile','POST',{nickname:'나중가입',progress},'chatgpt-5');
 await call('/api/reward','POST',{zone:0,progress},'chatgpt-5');
 await call('/api/reward','POST',{zone:0,progress},'chatgpt-4');
 const ties=(await call('/api/ranking','GET',null,owner)).data.players.map(p=>p.nickname);
 assert.ok(ties.indexOf('나중가입')<ties.indexOf('먼저가입'),'equal-level rank follows reward completion order, not account age');
 const waiting=await call('/api/omok','POST',{action:'create'},owner);assert.equal(waiting.status,200);const gameId=waiting.data.game.id;
 const joined=await call('/api/omok','POST',{action:'join',id:gameId},'chatgpt-2');assert.equal(joined.status,200);
 assert.equal((await call('/api/omok','POST',{action:'move',id:gameId,at:0},'chatgpt-2')).status,409,'cannot move out of turn');
 for(let n=0;n<5;n++){
  assert.equal((await call('/api/omok','POST',{action:'move',id:gameId,at:n},owner)).status,200);
  if(n<4)assert.equal((await call('/api/omok','POST',{action:'move',id:gameId,at:15+n},'chatgpt-2')).status,200);
 }
 const finished=await call('/api/omok','GET',null,owner);assert.equal(finished.data.game.winner,finished.data.me);
 assert.equal((await call('/api/omok','POST',{action:'move',id:gameId,at:30},'chatgpt-2')).status,409);
 await call('/api/presence','POST',{zone:1,x:100},owner);
 let dropIndex=-1;for(let n=0;n<10;n++){const hash=new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('탐험가1:1:'+n)));if(hash[0]%10<3){dropIndex=n;break;}}
 assert.ok(dropIndex>=0);const dropped=await call('/api/drop','POST',{zone:1,foe:dropIndex},owner);assert.equal(dropped.status,200);assert.equal(dropped.data.dropped,true);assert.ok(dropped.data.progress.owned.includes(dropped.data.item));assert.notEqual(dropped.data.item,'godiva-crepe');
 assert.equal((await call('/api/drop','POST',{zone:1,foe:dropIndex},owner)).data.dropped,false,'same monster cannot grant a second item');
 const post=await call('/api/help','POST',{zone:0,body:'평균에서 막혔어요.'},owner);assert.equal(post.status,200);
 const listing=await call('/api/help','GET',null,'chatgpt-2');assert.equal(listing.data.posts.length,1);
 const reply=await call('/api/help/replies','POST',{post:listing.data.posts[0].id,body:'sum과 len을 써 봐요.'},'chatgpt-2');assert.equal(reply.status,200);
 const relist=await call('/api/help/replies?post='+listing.data.posts[0].id,'GET',null,owner);assert.equal(relist.data.replies.length,1);
 const resume=await call('/api/me','GET',null,owner);assert.equal(resume.data.progress.qs[0],3);
 // inventory tests
 const special={...resume.data.progress,owned:['dujjonku','godiva-crepe'],equipped:{...resume.data.progress.equipped,charm:'dujjonku'},coins:0};
 assert.equal((await call('/api/progress','PUT',{progress:special},owner)).status,409);
 assert.equal((await call('/api/auth','POST',{nickname:'탐험가1',pin:'1234'})).status,401);
 const game=await call('/');assert.equal(game.status,200);assert.match(game.data,/모모의 원정대/);
 const guest='chatgpt-2',gear=(account,op,item,id,version=0)=>call('/api/gear','POST',{op,item,id,version},account);
 const globalChat=await call('/api/chat','POST',{zone:1,global:true,body:'별빛 우편'},owner);
 assert.equal(globalChat.status,200);
 const all=(await call('/api/room?zone=0&global=1','GET',null,guest)).data;
 assert.ok(all.total>=2);assert.equal(all.messages.at(-1).body,'별빛 우편');
 await call('/api/presence','POST',{zone:1,x:104},guest);
 const view=async who=>(await call('/api/room?zone=1','GET',null,who)).data;
 const item=dropped.data.item;
 assert.deepEqual((await view(guest)).loot,[],'monster loot is private');
 assert.equal((await gear(guest,'pickup',item,'1:'+dropIndex)).status,409);
 assert.equal((await gear(owner,'discard',item)).status,200);
 assert.deepEqual((await view(owner)).loot,[]);
 const floor=(await view(guest)).loot[0];assert.equal(floor.item,item);
 assert.equal((await gear(owner,'pickup',item,floor.id,1)).status,409);
 const get=await gear(guest,'pickup',item,floor.id);assert.equal(get.status,200);
 assert.ok(get.data.progress.owned.includes(item));
 assert.equal((await gear(guest,'pickup',item,floor.id,1)).status,409);
 const sold=await gear(guest,'sell',item,null,1);
 assert.equal(sold.status,200);assert.ok(sold.data.progress.coins>get.data.progress.coins);
 assert.equal((await gear(guest,'sell',item,null,1)).status,409);
 console.log('Private monster loot, cross-map chat, manual discard, single pickup and sale verified.');
 const {zones,shopItems}=require('../dist/world');
 const guest2='chatgpt-2';
 const home=(who,body)=>call('/api/estate',body?'POST':'GET',body,who);
 const champion='story-player';
 const current=(await call('/api/profile','POST',{nickname:'도전왕',progress},champion)).data.progress;
 const allBoss=[5,11,17,23,29,35,41,47];
 const finish={...current,qs:Array(56).fill(3),bossWins:allBoss};
 await call('/api/progress','PUT',{progress:finish},guest2);
 assert.equal((await home(guest2)).data.winner,null);
 for(let z=0;z<48;z++){
  current.qs[z]=2;
  assert.equal((await call('/api/progress','PUT',{progress:current},champion)).status,200);
  const won=await call('/api/reward','POST',{progress:current,zone:z,answer:zones[z].answer},champion);
  assert.equal(won.status,200);Object.assign(current,won.data.progress);
  if(z%6===5&&z<47)current.bossWins.push(z);
 }
 await call('/api/progress','PUT',{progress:current},champion);
 assert.equal((await home(champion)).data.mine,false);
 current.bossWins.push(47);
 assert.equal((await call('/api/progress','PUT',{progress:current},champion)).status,200);
 assert.equal((await home(champion)).data.mine,true);
 const rival=db.prepare('SELECT id FROM players WHERE auth_user_id=?').get(guest2);
 db.prepare('INSERT OR IGNORE INTO story_proofs SELECT ?,zone FROM story_proofs').run(rival.id);
 const otherState=(await call('/api/me','GET',null,guest2)).data.progress;
 await call('/api/progress','PUT',{progress:{...otherState,qs:finish.qs,bossWins:allBoss}},guest2);
 assert.equal((await home(guest2)).data.mine,false);
 const design={zone:6,x:1080,style:4,material:1,floors:12,color:'#ffc982'},pin='local-only',build={op:'build',design,pin};
 assert.equal((await home(champion,build)).status,400);
 design.x=1450;
 assert.equal((await home(guest2,build)).status,403);
 const savedHome=await home(champion,build);assert.equal(savedHome.status,200);assert.ok(!JSON.stringify(savedHome.data).includes(pin));
 for(const who of [champion,guest2])await call('/api/presence','POST',{zone:6,x:1450},who);
 assert.equal((await call('/api/omok','GET',null,champion)).status,200);
 assert.equal((await home(guest2,{op:'enter',pin:'invalid'})).status,403);
 const visit=await home(guest2,{op:'enter',pin});assert.equal(visit.status,200);assert.ok(!visit.data.gift);
 const unlock=await home(champion,{op:'enter',pin});assert.equal(unlock.status,200);
 assert.deepEqual(unlock.data.gift.sort(),shopItems.map(x=>x.id).sort());
 assert.ok(!(await home(champion,{op:'enter',pin})).data.gift);
 // Simulate an existing first-finisher who already collected the older set and bought one café piece.
 const cafe=shopItems.filter(x=>x.special).map(x=>x.id);
 assert.equal(cafe.length,6);
 const winnerId=db.prepare('SELECT player FROM founder WHERE id=1').get().player;
 db.prepare('UPDATE founder SET gifted=1 WHERE id=1').run();
 const giftState=(await call('/api/me','GET',null,champion)).data.progress;
 giftState.owned=[...giftState.owned.filter(id=>!cafe.includes(id)),cafe[0]];
 db.prepare('UPDATE players SET state_json=? WHERE id=?').run(JSON.stringify(giftState),winnerId);
 const added=await home(champion,{op:'enter',pin});assert.equal(added.status,200);assert.equal(added.data.added,5);
 assert.deepEqual(added.data.gift.filter(id=>!cafe.includes(id)),giftState.owned.filter(id=>!cafe.includes(id)));
 assert.deepEqual(added.data.gift.filter(id=>cafe.includes(id)).sort(),cafe.slice().sort());
 assert.equal(db.prepare('SELECT player,gifted FROM founder WHERE id=1').get().player,winnerId);
 assert.equal(db.prepare('SELECT gifted FROM founder WHERE id=1').get().gifted,3);
 assert.ok(!(await home(champion,{op:'enter',pin})).data.gift);
 assert.ok(!(await home(guest2,{op:'enter',pin})).data.gift);
 // A v2 recipient keeps all previous gifts and receives only the new soup.
 db.prepare('UPDATE founder SET gifted=2 WHERE id=1').run();
 const v2=(await call('/api/me','GET',null,champion)).data.progress;
 v2.owned=v2.owned.filter(id=>id!=='mala-tang');
 db.prepare('UPDATE players SET state_json=? WHERE id=?').run(JSON.stringify(v2),winnerId);
 const soup=await home(champion,{op:'enter',pin});assert.equal(soup.status,200);assert.equal(soup.data.added,1);
 assert.deepEqual(soup.data.gift,[...v2.owned,'mala-tang']);
 assert.ok(!(await home(champion,{op:'enter',pin})).data.gift);

 // Purchase each café piece and re-read like a reload, using a player who is not the founder.
 const buyerId=db.prepare('SELECT id FROM players WHERE auth_user_id=?').get(guest2).id;
 let buyer=(await call('/api/me','GET',null,guest2)).data.progress;
 buyer.coins=500;db.prepare('UPDATE players SET state_json=? WHERE id=?').run(JSON.stringify(buyer),buyerId);
 for(const item of shopItems.filter(x=>cafe.includes(x.id))){
  buyer.owned.push(item.id);buyer.coins-=item.price;buyer.equipped[item.slot]=item.id;
  assert.equal((await call('/api/progress','PUT',{progress:buyer},guest2)).status,200);
  buyer=(await call('/api/me','GET',null,guest2)).data.progress;
  assert.ok(buyer.owned.includes(item.id));assert.equal(buyer.equipped[item.slot],item.id);
 }
 assert.equal(buyer.coins,500-shopItems.filter(x=>cafe.includes(x.id)).reduce((n,x)=>n+x.price,0));
 console.log('Café catalogue prices, purchase/reload/mount, and legacy founder top-up verified.');
 for(let game=0;game<8;game++){
  const token=(await call('/api/event','POST',{op:'start',game},champion)).data.token;
  db.prepare('UPDATE event_runs SET started=started-?').run(game===7?16000:8000);
  const attempt={game,token,op:'finish',score:game===2?0:game===5?245:game===7?3:8000};
  assert.equal((await call('/api/event','POST',attempt,champion)).data.rank,1);
  assert.equal((await call('/api/event','POST',attempt,champion)).status,409);
  assert.equal((await call('/api/scores?game='+game,'GET',null,guest2)).data.rows[0].nickname,'도전왕');
 }
 console.log('First clear, duplicate suppression, placement, password, owner-only catalogue gifts, 8 leaderboards verified.');
 const art=await call('/round-art.js');assert.equal(art.status,200);const credits=await call('/credits.html');assert.match(credits.data,/chelsea.xixi/);const license=await call('/licenses/pyodide.txt');assert.match(license.data,/Mozilla Public License/);
 for(const url of ['/','/notebook.html']){
  const page=await call(url);
  assert.match(page.data,/© 2026 chelsea\.xixi/);
  assert.match(page.data,/href="\.\/credits\.html"/);
 }
 assert.match(credits.data,/Momo_python_adventure\/blob\/main\/LICENSE/);
 const notices=new Set([...credits.data.matchAll(/href="\.\/(licenses\/[^"]+\.txt)"/g)].map(m=>m[1]));
 assert.ok(notices.size>=10);
 for(const path of notices){
  const notice=await call('/'+path);
  assert.equal(notice.status,200,path);
  assert.match(notice.data,/license|copyright/i,path);
 }
 const diners=['guest-a','guest-b','guest-c','guest-d','guest-e'];
 const dine=(n,op,more={})=>call('/api/hotpot','POST',{op,id:1,...more},diners[n]);
 for(const [i,who] of diners.entries()){
  assert.equal((await call('/api/profile','POST',{nickname:'식객'+i,progress:{...progress,coins:0}},who)).status,200);
  db.prepare("UPDATE players SET state_json=json_set(state_json,'$.coins',?) WHERE auth_user_id=?").run(i===3?0:20,who);
 }
 assert.equal((await dine(0,'list')).data.tables.length,6);
 const joins=await Promise.all(diners.map((_,i)=>dine(i,'join')));
 assert.equal(joins.filter(x=>x.status===200).length,1);
 for(let i=1;i<4;i++)assert.equal((await dine(i,'join')).status,200);
 assert.equal((await dine(4,'join')).status,409);
 assert.equal((await dine(3,'tea')).data.coins,0);
 assert.equal((await dine(2,'join',{id:2})).status,409);
 assert.equal((await dine(1,'pot',{soups:[0],version:0})).status,409);
 assert.equal((await dine(0,'pot',{soups:[0,1,2],version:0})).status,400);
 assert.equal((await dine(0,'pot',{soups:[0,1,2,3],version:0})).data.coins,16);
 assert.equal((await dine(3,'add',{part:0,dish:2,version:0})).status,409);
 assert.equal((await dine(1,'add',{part:4,dish:3,version:0})).status,400);
 const pair=await Promise.all([1,2].map(()=>dine(1,'add',{part:2,dish:0,version:0})));
 assert.equal(pair.filter(v=>v.status===200).length,1);
 const order=(await dine(1,'poll')).data;
 assert.equal(order.coins,17);assert.equal(order.tables[0].food.length,1);
 assert.equal(order.tables[0].seats.length,4);
 assert.equal(order.tables[0].seats[1].me,true);
 assert.equal(order.tables[0].seats[0].uid,undefined);
 assert.equal((await dine(1,'add',{part:2,dish:0,version:0})).status,409);
 const bite={key:order.tables[0].food[0].key};
 assert.equal((await dine(2,'eat',bite)).status,409);
 db.exec("UPDATE hotpot_tables SET meal=json_set(meal,'$.food[0].ready',0) WHERE id=1");
 for(let i=0;i<4;i++)assert.equal((await dine(i,'eat',bite)).status,200);
 assert.equal((await dine(1,'eat',bite)).status,409);
 assert.equal((await dine(2,'poll')).data.coins,20);
 for(let i=0;i<4;i++)await dine(i,'leave');
 assert.deepEqual((await dine(4,'join')).data.tables[0].soups,[]);
 for(const [version,soups] of [[0,[0]],[1,[1,2]]]){
  assert.equal((await dine(4,'pot',{version,soups})).status,200);
  await dine(4,'leave');await dine(4,'join');
 }
 db.exec("UPDATE hotpot_tables SET meal=json_set(meal,'$.seats[0].until',0) WHERE id=1");
 assert.equal((await dine(4,'list')).data.tables[0].seats.length,0);
 console.log('Hotpot seating, concurrent orders, broth partitions, debit, cooking and shared portions passed.');
 console.log('Identity, one-time rewards, map and friend chat, ranking, Omok and deterministic equipment drops verified.');
}
run().catch(error=>{console.error(error);process.exitCode=1;});
