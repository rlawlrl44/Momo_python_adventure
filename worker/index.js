// The build script embeds the existing game assets in this Worker.
const ASSETS = __ASSETS__;
const encoder = new TextEncoder();
const SESSION_MS = 30 * 24 * 60 * 60 * 1000;
const zoneCount = 6;
const prices = {'blue-coat':20,'pink-coat':25,'red-bow':15,'yellow-hat':25,'star-glasses':20,'green-bag':15,'mint-coat':25,'purple-cape':30,'sunny-vest':25,'blue-cap':20,'flower-pin':15,'moon-crown':30,'heart-necklace':15,'cloud-bag':25,'star-wand':30,'leaf-sword':18,'rainbow-staff':38,'moon-hammer':32,'coral-coat':28,'sky-overalls':27,'straw-hat':22,'star-clip':18,'pearl-necklace':22,'orange-satchel':20};
const json = (value, status = 200, headers = {}) => new Response(JSON.stringify(value), {
  status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...headers }
});
const bad = (message, status = 400) => json({ error: message }, status);
const now = () => Date.now();
const bytes = n => crypto.getRandomValues(new Uint8Array(n));
const hex = arr => [...new Uint8Array(arr)].map(x => x.toString(16).padStart(2, '0')).join('');
const digest = async str => hex(await crypto.subtle.digest('SHA-256', encoder.encode(str)));
async function hashPin(pin, salt) {
  const material = await crypto.subtle.importKey('raw', encoder.encode(pin), 'PBKDF2', false, ['deriveBits']);
  return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: encoder.encode(salt), iterations: 120000, hash: 'SHA-256' }, material, 256));
}
function safeState(input) {
  if (!input || typeof input !== 'object') return null;
  const state = structuredClone(input);
  if (!Array.isArray(state.qs) || !Array.isArray(state.bags) || state.qs.length < 3 || state.bags.length < 3) return null;
  state.zone = Number.isInteger(state.zone) && state.zone >= 0 && state.zone < zoneCount ? state.zone : 0;
  state.qs = Array.from({length:zoneCount},(_,i)=>[0,1,2,3].includes(state.qs[i])?state.qs[i]:0);
  state.bags = Array.from({length:zoneCount},(_,i)=>Number.isInteger(state.bags[i])?state.bags[i]&7:0);
  state.rewardClaims = Array.isArray(state.rewardClaims) ? [...new Set(state.rewardClaims.filter(i => Number.isInteger(i) && i >= 0 && i < zoneCount))] : [];
  state.coins = Number.isSafeInteger(state.coins) && state.coins >= 0 ? Math.min(state.coins, 100000) : 0;
  state.position = state.position && Number.isInteger(state.position.x) ? { x: Math.max(20, Math.min(1900, state.position.x)) } : { x: 103 };
  return state;
}
const blank = () => ({ zone: 0, qs: [0,0,0,0,0,0], bags: [0,0,0,0,0,0], crown: false, finale: false, bossDefeated: false, animal: null, coins: 0, owned: [], equipped: { outfit: null, head: null, accessory: null, weapon: null }, rewardClaims: [], position: { x: 103 } });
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
  const token = cookie(request);
  if (!token) return null;
  const hashed = await digest(token);
  return db.prepare('SELECT p.id, p.nickname, p.state_json FROM sessions s JOIN players p ON p.id=s.player_id WHERE s.token_hash=? AND s.expires_at>?').bind(hashed, now()).first();
}
const stateOf = row => safeState(JSON.parse(row.state_json)) || blank();
async function auth(request, db) {
  const input = await bodyJSON(request);
  const nickname = String(input.nickname || '').trim();
  const pin = String(input.pin || '');
  if (!/^[가-힣a-zA-Z0-9_]{2,12}$/.test(nickname) || !/^\d{4}$/.test(pin)) return bad('닉네임은 2~12자, 비밀번호는 숫자 4자리로 입력해 주세요.');
  const ip = request.headers.get('cf-connecting-ip') || 'unknown';
  const attemptKey = await digest(ip + ':' + nickname.toLowerCase());
  const attempts = await db.prepare('SELECT failures, blocked_until FROM auth_attempts WHERE key=?').bind(attemptKey).first();
  if (attempts?.blocked_until > now()) return bad('로그인 시도 횟수를 초과했어요. 15분 뒤 다시 시도해 주세요.', 429);
  let row = await db.prepare('SELECT id, nickname, salt, pin_hash, state_json FROM players WHERE nickname=? COLLATE NOCASE').bind(nickname).first();
  if (!row) {
    const id = hex(bytes(16)), salt = hex(bytes(16)), hashed = await hashPin(pin, salt);
    const state = safeState(input.progress) || blank();
    try {
      await db.prepare('INSERT INTO players(id,nickname,salt,pin_hash,state_json,created_at) VALUES(?,?,?,?,?,?)').bind(id,nickname,salt,hashed,JSON.stringify(state),now()).run();
      for (const i of state.rewardClaims) await db.prepare('INSERT OR IGNORE INTO quest_rewards(player_id,zone) VALUES(?,?)').bind(id,i).run();
      row = { id, nickname, state_json: JSON.stringify(state) };
    } catch { return bad('이미 사용 중인 닉네임이에요. 기존 비밀번호로 다시 시도해 주세요.', 409); }
  } else {
    const hashed = await hashPin(pin, row.salt);
    if (hashed !== row.pin_hash) {
      const failures = (attempts?.failures || 0) + 1;
      await db.prepare('INSERT INTO auth_attempts(key,failures,blocked_until) VALUES(?,?,?) ON CONFLICT(key) DO UPDATE SET failures=excluded.failures,blocked_until=excluded.blocked_until').bind(attemptKey,failures,failures>=5?now()+900000:0).run();
      return bad('닉네임 또는 비밀번호를 확인해 주세요.', 401);
    }
  }
  await db.prepare('DELETE FROM auth_attempts WHERE key=?').bind(attemptKey).run();
  const token = hex(bytes(32));
  await db.prepare('INSERT INTO sessions(token_hash,player_id,expires_at) VALUES(?,?,?)').bind(await digest(token),row.id,now()+SESSION_MS).run();
  const secure = new URL(request.url).protocol === 'https:' ? '; Secure' : '';
  return json({ nickname: row.nickname, progress: stateOf(row) },200, { 'set-cookie': `momo_session=${token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${SESSION_MS/1000}${secure}` });
}
async function room(db, zone) {
  const messages = await db.prepare('SELECT m.id,m.body,m.created_at,p.nickname FROM messages m JOIN players p ON p.id=m.player_id WHERE m.zone=? ORDER BY m.id DESC LIMIT 40').bind(zone).all();
  const players = await db.prepare('SELECT p.nickname,p.state_json,pr.x FROM presence pr JOIN players p ON p.id=pr.player_id WHERE pr.zone=? AND pr.seen_at>? ORDER BY p.nickname LIMIT 100').bind(zone,now()-30000).all();
  return { messages: (messages.results||[]).reverse(), players:(players.results||[]).map(row=>({nickname:row.nickname,x:row.x,animal:stateOf(row).animal})) };
}
async function api(request, env, url) {
  const db = env.DB;
  if (!db) return bad('서버 저장소에 연결하지 못했어요.', 503);
  if (request.method !== 'GET' && !originOK(request)) return bad('요청을 확인할 수 없어요.', 403);
  if (url.pathname === '/api/auth' && request.method === 'POST') return auth(request,db);
  const user = await identity(request,db);
  if (!user) return bad('로그인이 필요해요.',401);
  if(url.pathname === '/api/me' && request.method === 'GET') return json({ nickname:user.nickname,progress:stateOf(user) });
  if(url.pathname === '/api/logout' && request.method === 'POST'){
    await db.prepare('DELETE FROM sessions WHERE token_hash=?').bind(await digest(cookie(request))).run();
    return json({ ok:true },200,{'set-cookie':'momo_session=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0'});
  }
  if(url.pathname === '/api/progress' && request.method === 'PUT'){
    const incoming=safeState((await bodyJSON(request)).progress);
    if(!incoming)return bad('저장할 진행 기록을 확인해 주세요.');
    const old=stateOf(user);
    const claims=await db.prepare('SELECT zone FROM quest_rewards WHERE player_id=?').bind(user.id).all();
    for(const {zone} of claims.results||[]){incoming.qs[zone]=3;if(!incoming.rewardClaims.includes(zone))incoming.rewardClaims.push(zone);}
    for(let i=0;i<zoneCount;i++)incoming.qs[i]=Math.max(old.qs[i],incoming.qs[i]);
    incoming.bags=incoming.bags.map((b,i)=>b|old.bags[i]);
    const owned=Array.isArray(incoming.owned)?[...new Set(incoming.owned.filter(id=>Object.hasOwn(prices,id)))]:[];
    const previous=Array.isArray(old.owned)?old.owned:[];
    const cost=owned.filter(id=>!previous.includes(id)).reduce((sum,id)=>sum+prices[id],0);
    if(cost>old.coins)return bad('코인이 부족해 구매 기록을 저장할 수 없어요.',409);
    incoming.owned=[...new Set([...previous,...owned])];
    incoming.equipped ||= {};
    for(const slot of ['outfit','head','accessory','weapon'])if(!incoming.owned.includes(incoming.equipped?.[slot]))incoming.equipped[slot]=null;
    const earned=Math.max(0,incoming.coins-(old.coins-cost));
    incoming.coins=Math.min(100000,old.coins-cost+Math.min(30,earned));
    await db.prepare('UPDATE players SET state_json=? WHERE id=?').bind(JSON.stringify(incoming),user.id).run();
    return json({ok:true,progress:incoming});
  }
  if(url.pathname === '/api/reward' && request.method === 'POST'){
    const input=await bodyJSON(request),zone=Number(input.zone);
    if(!Number.isInteger(zone)||zone<0||zone>=zoneCount)return bad('퀘스트를 확인해 주세요.');
    const current=stateOf(user),provided=safeState(input.progress);
    if(current.qs[zone]<2 && provided?.qs[zone]!==2)return bad('문제를 완료한 뒤 보상을 받을 수 있어요.');
    const inserted=await db.prepare('INSERT OR IGNORE INTO quest_rewards(player_id,zone) VALUES(?,?)').bind(user.id,zone).run();
    const fresh=inserted.meta?.changes===1;
    const updated=fresh?(provided||current):current;
    updated.qs[zone]=3;if(!updated.rewardClaims.includes(zone))updated.rewardClaims.push(zone);
    updated.coins=fresh?Math.max(current.coins,updated.coins)+20:current.coins;
    await db.prepare('UPDATE players SET state_json=? WHERE id=?').bind(JSON.stringify(updated),user.id).run();
    return json({claimed:fresh,progress:updated});
  }
  if(url.pathname === '/api/presence' && request.method === 'POST'){
    const input=await bodyJSON(request),zone=Number(input.zone),x=Number(input.x);
    if(!Number.isInteger(zone)||zone<0||zone>=zoneCount||!Number.isFinite(x))return bad('위치를 확인해 주세요.');
    const existing=await db.prepare('SELECT player_id FROM presence WHERE player_id=? AND seen_at>?').bind(user.id,now()-30000).first();
    if(!existing){const count=await db.prepare('SELECT COUNT(*) AS total FROM presence WHERE seen_at>?').bind(now()-30000).first();if(count.total>=100)return bad('현재 100명이 접속 중이에요. 잠시 후 다시 들어와 주세요.',503);}
    await db.prepare('INSERT INTO presence(player_id,zone,x,seen_at) VALUES(?,?,?,?) ON CONFLICT(player_id) DO UPDATE SET zone=excluded.zone,x=excluded.x,seen_at=excluded.seen_at').bind(user.id,zone,Math.max(20,Math.min(1900,Math.round(x))),now()).run();
    return json({ok:true});
  }
  if(url.pathname === '/api/room' && request.method === 'GET'){
    const zone=Number(url.searchParams.get('zone'));if(!Number.isInteger(zone)||zone<0||zone>=zoneCount)return bad('맵을 확인해 주세요.');
    return json(await room(db,zone));
  }
  if(url.pathname === '/api/chat' && request.method === 'POST'){
    const input=await bodyJSON(request),zone=Number(input.zone),body=String(input.body||'').trim();
    if(!Number.isInteger(zone)||zone<0||zone>=zoneCount||!body||body.length>140)return bad('메시지는 1~140자로 입력해 주세요.');
    const last=await db.prepare('SELECT created_at FROM messages WHERE player_id=? ORDER BY id DESC LIMIT 1').bind(user.id).first();
    if(last && now()-last.created_at<2500)return bad('잠시 후 다시 보내 주세요.',429);
    await db.prepare('INSERT INTO messages(player_id,zone,body,created_at) VALUES(?,?,?,?)').bind(user.id,zone,body,now()).run();
    return json({ok:true});
  }
  if(url.pathname === '/api/friends' && request.method === 'GET'){
    const incoming=await db.prepare("SELECT f.from_id,p.nickname FROM friends f JOIN players p ON p.id=f.from_id WHERE f.to_id=? AND f.status='pending' ORDER BY f.created_at DESC LIMIT 30").bind(user.id).all();
    const friends=await db.prepare("SELECT p.nickname,pr.zone,pr.seen_at FROM friends f JOIN players p ON p.id=f.to_id LEFT JOIN presence pr ON pr.player_id=p.id WHERE f.from_id=? AND f.status='accepted' ORDER BY p.nickname LIMIT 100").bind(user.id).all();
    const outgoing=await db.prepare("SELECT p.nickname FROM friends f JOIN players p ON p.id=f.to_id WHERE f.from_id=? AND f.status='pending' ORDER BY p.nickname LIMIT 30").bind(user.id).all();
    return json({incoming:incoming.results||[],outgoing:outgoing.results||[],friends:(friends.results||[]).map(x=>({nickname:x.nickname,online:x.seen_at>now()-30000,zone:x.zone}))});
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
const types={html:'text/html; charset=utf-8',css:'text/css; charset=utf-8',js:'text/javascript; charset=utf-8',svg:'image/svg+xml',png:'image/png'};
export default {
 async fetch(request,env){
  const url=new URL(request.url);
  if(url.pathname.startsWith('/api/')){
   try{return await api(request,env,url);}catch(error){return bad(error instanceof SyntaxError?'요청 형식을 확인해 주세요.':'잠시 후 다시 시도해 주세요.',error instanceof SyntaxError?400:500);}
  }
  const path=url.pathname==='/'?'index.html':decodeURIComponent(url.pathname.slice(1));
  const asset=ASSETS[path];if(!asset)return new Response('Not found',{status:404});
  const binary=Uint8Array.from(atob(asset),c=>c.charCodeAt(0));
  return new Response(binary,{headers:{'content-type':types[path.split('.').at(-1)]||'application/octet-stream','cache-control':'public, max-age=300'}});
 }
};
