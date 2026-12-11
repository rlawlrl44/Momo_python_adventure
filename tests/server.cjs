const assert=require('node:assert/strict');
const {DatabaseSync}=require('node:sqlite');
const {readFileSync}=require('node:fs');
const db=new DatabaseSync(':memory:');
db.exec(readFileSync('drizzle/0000_classroom.sql','utf8'));
db.exec(readFileSync('drizzle/0001_chatgpt_identity.sql','utf8'));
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
 const chat=await call('/api/chat','POST',{zone:0,body:'같이 풀어볼래?'},owner);assert.equal(chat.status,200);
 const room=await call('/api/room?zone=0','GET',null,'chatgpt-2');assert.equal(room.data.messages[0].body,'같이 풀어볼래?');
 const post=await call('/api/help','POST',{zone:0,body:'평균에서 막혔어요.'},owner);assert.equal(post.status,200);
 const listing=await call('/api/help','GET',null,'chatgpt-2');assert.equal(listing.data.posts.length,1);
 const reply=await call('/api/help/replies','POST',{post:listing.data.posts[0].id,body:'sum과 len을 써 봐요.'},'chatgpt-2');assert.equal(reply.status,200);
 const relist=await call('/api/help/replies?post='+listing.data.posts[0].id,'GET',null,owner);assert.equal(relist.data.replies.length,1);
 const resume=await call('/api/me','GET',null,owner);assert.equal(resume.data.progress.qs[0],3);
 const special={...resume.data.progress,owned:['dujjonku'],equipped:{...resume.data.progress.equipped,charm:'dujjonku'},coins:0};
 assert.equal((await call('/api/progress','PUT',{progress:special},owner)).status,409);
 assert.equal((await call('/api/auth','POST',{nickname:'탐험가1',pin:'1234'})).status,401);
 const game=await call('/');assert.equal(game.status,200);assert.match(game.data,/모모의 원정대/);
 console.log('ChatGPT identity, nickname, one-time reward, saved progress, friends, chat, board and assets verified.');
}
run().catch(error=>{console.error(error);process.exitCode=1;});
