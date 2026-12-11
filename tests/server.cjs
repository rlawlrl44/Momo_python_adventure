const assert=require('node:assert/strict');
const {DatabaseSync}=require('node:sqlite');
const {readFileSync}=require('node:fs');
const db=new DatabaseSync(':memory:');
db.exec(readFileSync('drizzle/0000_classroom.sql','utf8'));
db.exec(readFileSync('drizzle/0001_chatgpt_identity.sql','utf8'));
db.exec(readFileSync('drizzle/0002_friend_messages.sql','utf8'));
db.exec(readFileSync('drizzle/0003_adventure.sql','utf8'));
const d1={prepare(sql){let args=[];return {bind(...values){args=values;return this;},async first(){return db.prepare(sql).get(...args)||null;},async all(){return {results:db.prepare(sql).all(...args)};},async run(){const result=db.prepare(sql).run(...args);return {meta:{changes:Number(result.changes)}};}};}};
const origin='http://localhost:4173';
async function run(){
 const worker=(await import('../dist/server/index.js')).default;
 async function call(path,method='GET',body,account=''){
  const request=new Request(origin+path,{method,headers:{...(account?{'oai-authenticated-user-id':account}:{}),...(body?{'content-type':'application/json',origin}:{} )},...(body?{body:JSON.stringify(body)}:{})});
  const response=await worker.fetch(request,{DB:d1});
  return {status:response.status,data:response.headers.get('content-type')?.includes('json')?await response.json():await response.text()};
 }
 const progress={zone:0,qs:[2,0,0,0,0,0],bags:[7,0,0,0,0,0],animal:'tiger',coins:0,owned:[],equipped:{outfit:null,head:null,accessory:null},rewardClaims:[]};
 assert.equal((await call('/api/me')).status,401);
 assert.equal((await call('/api/me','GET',null,'chatgpt-1')).status,404);
 const first=await call('/api/profile','POST',{nickname:'탐험가1',progress},'chatgpt-1');assert.equal(first.status,200);const owner='chatgpt-1';
 assert.equal((await call('/api/profile','POST',{nickname:'탐험가1'},'chatgpt-2')).status,409);
 const reward=await call('/api/reward','POST',{zone:0,progress},owner);assert.equal(reward.data.claimed,true);assert.equal(reward.data.progress.coins,20);
 const again=await call('/api/reward','POST',{zone:0,progress},owner);assert.equal(again.data.claimed,false);assert.equal(again.data.progress.coins,20);
 const stale=await call('/api/progress','PUT',{progress},owner);assert.equal(stale.data.progress.qs[0],3);assert.equal(stale.data.progress.coins,20);
 const another=await call('/api/profile','POST',{nickname:'탐험가2'},'chatgpt-2');assert.equal(another.status,200);
 const friend=await call('/api/friends','POST',{nickname:'탐험가2'},owner);assert.equal(friend.status,200);
 const incoming=await call('/api/friends','GET',null,'chatgpt-2');assert.equal(incoming.data.incoming.length,1);
 const accepted=await call('/api/friends/accept','POST',{from_id:incoming.data.incoming[0].from_id},'chatgpt-2');assert.equal(accepted.status,200);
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
 await call('/api/profile','POST',{nickname:'탐험가3'},'chatgpt-3');
 assert.equal((await call('/api/friend-chat?friend_id='+friendId,'GET',null,'chatgpt-3')).status,403);
 const ranking=await call('/api/ranking','GET',null,owner);assert.equal(ranking.status,200);assert.equal(ranking.data.players[0].nickname,'탐험가1');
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
 const special={...resume.data.progress,owned:['dujjonku'],equipped:{...resume.data.progress.equipped,charm:'dujjonku'},coins:0};
 assert.equal((await call('/api/progress','PUT',{progress:special},owner)).status,409);
 assert.equal((await call('/api/auth','POST',{nickname:'탐험가1',pin:'1234'})).status,401);
 const game=await call('/');assert.equal(game.status,200);assert.match(game.data,/모모의 원정대/);
 console.log('Identity, one-time rewards, map and friend chat, ranking, Omok and deterministic equipment drops verified.');
}
run().catch(error=>{console.error(error);process.exitCode=1;});
