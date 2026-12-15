const assert=require('node:assert/strict');
const {spawnSync}=require('node:child_process');
const a=require('../dist/advanced'), w=require('../dist/world');
const tasks=[];
for(let stage=0;stage<17;stage++){
 const s=w.fresh(), zone=a.baseCount+stage;
 assert.equal(w.canTravel(s,zone),false);assert.equal(a.next(s,stage),null);
 s.bossWins.push(a.bossFor(stage));assert.equal(w.canTravel(s,zone),true);
 const firstTen=[];
 for(let n=0;n<a.maxRounds*a.perRound;n++){
  const q=a.next(s,stage);assert.ok(q);assert.ok(!s.advancedClaims.includes(q.id));if(n<10)firstTen.push(q.title);
  if(n===10)assert.notEqual(q.story,a.quest('a'+stage+'-0-0').story);
  tasks.push(q);s.advancedClaims.push(q.id);
 }
 assert.equal(new Set(firstTen).size,10);assert.equal(a.next(s,stage),null);
 s.zone=zone;const restored=w.restoreProgress(s);assert.equal(restored.zone,zone);assert.deepEqual(restored.advancedClaims,s.advancedClaims);
}
assert.equal(a.bonusCoin(102,0),1);assert.equal(a.bonusCoin(102,1),2);assert.equal(a.bonusCoin(47,0),0);
const script=`
import contextlib, io, json, sys, os, tempfile, warnings
os.environ["MPLBACKEND"]="Agg"
import numpy as np,pandas as pd,matplotlib.pyplot as plt
warnings.filterwarnings("ignore")
cases=json.load(sys.stdin)
with tempfile.TemporaryDirectory() as folder:
    os.chdir(folder)
    for q in cases:
        ns={"np":np,"pd":pd,"plt":plt}
        stream=io.StringIO()
        try:
            with contextlib.redirect_stdout(stream):
                exec(q["setup"]+"\\n"+q["solution"],ns)
            text=stream.getvalue().strip()
            answer=float(text.splitlines()[-1])
            assert abs(answer-q["answer"])<1e-8,(text,q["answer"])
        except Exception as exc:
            raise RuntimeError(q["id"]+" "+str(exc)) from exc
        finally:
            plt.close('all')
`;
const r=spawnSync('python',['-c',script],{input:JSON.stringify(tasks),encoding:'utf8',timeout:240000});
assert.equal(r.status,0,r.stderr||r.error?.message);
console.log(tasks.length+' dungeon solutions, retry progression and saved completion verified.');
