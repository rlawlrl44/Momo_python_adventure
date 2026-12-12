// Ephemeral local playtest. No connection to live accounts or data.
import {createServer} from 'node:http';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync,readdirSync} from 'node:fs';
import worker from '../dist/server/index.js';
const db=new DatabaseSync(':memory:');
for(const file of readdirSync('drizzle').filter(f=>f.endsWith('.sql')).sort())db.exec(readFileSync('drizzle/'+file,'utf8'));
const DB={prepare(sql){let args=[];return {bind(...v){args=v;return this},first(){return db.prepare(sql).get(...args)},all(){return {results:db.prepare(sql).all(...args)}},run(){return {meta:db.prepare(sql).run(...args)}}}},batch(queries){db.exec('BEGIN');try{const r=queries.map(q=>q.run());db.exec('COMMIT');return r}catch(e){db.exec('ROLLBACK');throw e}}};
const port=Number(process.env.PORT||process.argv[process.argv.indexOf('--port')+1])||5173;
createServer(async(req,res)=>{
 const data=[];for await(const chunk of req)data.push(chunk);
 const url='http://localhost:'+port+req.url;
 const response=await worker.fetch(new Request(url,{method:req.method,body:data.length?Buffer.concat(data):undefined,headers:{'oai-authenticated-user-id':'local-test'}}),{DB});
 res.writeHead(response.status,Object.fromEntries(response.headers));res.end(Buffer.from(await response.arrayBuffer()));
}).listen(port,'0.0.0.0');
