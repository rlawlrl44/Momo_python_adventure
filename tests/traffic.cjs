// Local only. No network, credentials or production data.
const assert=require('node:assert/strict');
const {DatabaseSync}=require('node:sqlite');
const fs=require('node:fs');
async function exercise(worker,n,dressed=false){
 const db=new DatabaseSync(':memory:');
 for(const f of fs.readdirSync('drizzle').filter(x=>x.endsWith('.sql')).sort())
  db.exec(fs.readFileSync('drizzle/'+f,'utf8').replaceAll('--> statement-breakpoint',''));
 let queries=0,bytes=0,count=0;
 const d1={async batch(items){return Promise.all(items.map(q=>q.run()))},prepare(sql){
  let args=[];
  const exec=op=>{queries++;return db.prepare(sql)[op](...args)};
  return {bind(...v){args=v;return this},async first(){return exec('get')||null},async all(){return {results:exec('all')}},async run(){return {meta:{changes:exec('run').changes}}}};
 }};
 const users=Array.from({length:n},(_,i)=>i);
 async function call(i,path,data,status=200){
  const origin='https://local.invalid';
  const req=new Request(origin+'/api/'+path,{method:data?'POST':'GET',headers:{origin,'content-type':'application/json','oai-authenticated-user-id':'bot'+i},body:JSON.stringify(data)});
  const res=await worker.fetch(req,{DB:d1}),raw=await res.text();
  assert.equal(res.status,status,path+' '+raw.slice(0,60));count++;bytes+=Buffer.byteLength(raw);
  return JSON.parse(raw);
 }
 const equipped={feet:'mint-clogs',head:'moon-crown',bag:'green-bag',glasses:'star-glasses',outfit:'blue-coat',accessory:'heart-necklace',weapon:'star-wand',charm:'enter-key',mount:'fox'};
 const progress=dressed?{equipped,owned:Object.values(equipped),qs:Array(48).fill(3),bags:Array(48).fill(7),animal:'rabbit',bossWins:[5,11,17,23,29,35,41,47],rides:true}:undefined;
 await Promise.all([...users,n].map(i=>call(i,'profile',{nickname:'bot'+i,progress})));
 queries=bytes=count=0;
 const start=performance.now();
 for(let k=0;k<6;k++){
  await Promise.all(users.map(i=>call(i,'presence',{zone:0,x:100+i+k*30,floor:k%3+1})));
  await Promise.all(users.slice(k*5,k*5+5).map(i=>call(i,'chat',{zone:0,body:'test'})));
  await Promise.all(users.map(async i=>{
   const r=await call(i,'room?zone=0&after='+k*5+'&compact=1');
   assert.equal(r.total,n);assert.equal(r.players.length,n);assert.equal(r.messages.length,5);
   if(dressed)for(const p of r.players){
    const [name,x,floor,tier,animal,gear]=Array.isArray(p)?p:[p.nickname,p.x,p.floor,p.rankTier,p.animal,p.equipped];
    assert.equal(x,100+Number(name.slice(3))+k*30);assert.equal(floor,k%3+1);
    assert.equal(tier,8);assert.equal(animal,'rabbit');assert.deepEqual(Array.isArray(gear)?Object.fromEntries(gear.map(j=>r.gearTable[j])):gear,equipped);
   }
   assert.ok(!JSON.stringify(r).includes('state_json'));
  }));
 }
 console.log({n,dressed,count,queries,bytes,ms:Math.round(performance.now()-start)});
 if(n===100){
  await call(n,'presence',{zone:0,x:50},503);
  if(dressed&&process.env.BASELINE!=='1'){
   db.exec('DELETE FROM presence');
   const attempts=await Promise.allSettled([...users,n].map(i=>call(i,'presence',{zone:0,x:100})));
   assert.equal(attempts.filter(a=>a.status==='fulfilled').length,100);
   assert.equal(db.prepare('SELECT COUNT(*) AS total FROM presence').get().total,100);
  }
 }
 db.close();
}
import('../dist/server/index.js').then(async({default:worker})=>{for(const n of [50,100])await exercise(worker,n);await exercise(worker,100,true)});
