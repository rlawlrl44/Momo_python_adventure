const assert=require('node:assert/strict');
const {spawnSync}=require('node:child_process');
const w=require('../dist/world'), a=require('../dist/advanced'), p=require('../dist/plot-runtime');
const checks=w.zones.slice(102,108).map(q=>({setup:q.setup,code:q.solution,spec:q.graphTask}));
const testScript=`
import json,sys,os
os.environ['MPLBACKEND']='Agg'
data=json.load(sys.stdin)
for q in data['checks']:
 for mode in ('correct','no_show','axes','wrong','empty'):
  env={'_momo_plot_spec':json.dumps(q['spec'])}
  exec(data['prepare'],env)
  try:
   exec(q['setup'],env)
   if mode=='correct':code=q['code']
   elif mode=='no_show':code=q['code'].replace('plt.show()','')
   elif mode=='axes':code='fig, ax = plt.subplots()\\n'+q['code'].replace('plt.'+q['spec']['kind']+'(', 'ax.'+q['spec']['kind']+'(')
   elif mode=='wrong':code='plt.'+q['spec']['kind']+'([1,2,3]'+(', [4,5,6]' if q['spec']['kind'] in ('bar','plot','scatter') else '')+')\\nplt.show()'
   else:code='print("not a chart")'
   exec(code,env)
   exec('_momo_capture()',env)
   images=env['_momo_images']
   assert bool(any(i['matched'] for i in images)) == (mode in ('correct','no_show','axes')), (q['spec'],mode)
   assert all(i['src'].startswith('iVBOR') for i in images)
  finally: exec(data['cleanup'],env)
env={'_momo_plot_spec':'null'}
exec(data['prepare'],env)
exec('plt.bar([1,2],[3,4]); plt.show(); plt.plot([2,3]); plt.show()',env)
assert len(env['_momo_images'])==2
exec(data['cleanup'],env)
`;
let r=spawnSync('python',['-c',testScript],{input:JSON.stringify({checks,prepare:p.plotPrepare,cleanup:p.plotCleanup}),encoding:'utf8',timeout:90000});
assert.equal(r.status,0,r.stderr);assert.equal(a.nextMap(41),102);assert.equal(a.nextMap(107),42);assert.equal(a.prevMap(42),107);
const state=w.restoreProgress({zone:110,qs:Array.from({length:119},(_,i)=>[41,42,101,108].includes(i)?3:0),bags:Array(119).fill(7),monsterDrops:['110:1','45:2'],rewardClaims:[41,42,101],bossWins:[41,47,53,101],coins:123});
assert.equal(state.zone,116);assert.equal(state.qs[101],3);assert.equal(state.qs[102],0);assert.equal(state.qs[114],3);assert.equal(state.coins,123);assert.deepEqual(state.rewardClaims,[41,42,101]);assert.deepEqual(state.monsterDrops,['116:1','45:2']);assert.equal(a.bestBoss([107,47]),47);
console.log('Six charts: correct, missing show, Axes API, wrong and empty runs; two images; map order and migrated saves verified.');
