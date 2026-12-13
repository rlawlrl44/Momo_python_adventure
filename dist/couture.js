// Original stitch-and-sugar collection. Paths in a 100-unit box around the anchor.
function couture(c,id,worn=false){
 if(typeof Path2D==='undefined')return false;
 const cream='#fff5d9',gold='#ffcc59',rose='#ed697e',mint='#74d3aa',dark='#543746';
 let ink=dark;
 const paint=(p,f,s,w)=>{if(f){c.fillStyle=f;c.fill(p)}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke(p)}};
 const path=(d,f=null,s=ink,w=2.7)=>paint(new Path2D(d),f,s,w);
 const line=(d,s=ink,w=1.8)=>path(d,null,s,w);
 const dot=(x,y,r,f=cream,s=null,h=r,w=1.7)=>{const p=new Path2D();p.ellipse(x,y,r,h,0,0,2*Math.PI);paint(p,f,s,w)};
 function at(x,y,k,fn,a=0){c.save();c.translate(x,y);c.scale(k,k);c.rotate(a);fn();c.restore()}
 function pair(fn){for(const m of [1,-1]){c.save();c.scale(m,1);fn();c.restore()}}
 const shine=(x,y,k=1,f='#fff')=>at(x,y,k,()=>path('M0 -9 Q1 -1 7 0 Q1 1 0 9 Q-1 1 -7 0 Q-1 -1 0 -9Z',f,null));
 const star='M0 -20 Q2 -21 6 -9 L18 -8 Q23 -7 13 2 L10 5 L13 16 Q14 22 0 13 Q-16 23 -13 15 L-10 5 L-19 -4 Q-22 -8 -15 -8 L-6 -9 Q-2 -20 0 -20Z';
 const heart='M0 18 C-40 -7 -12 -24 0 -12 C12 -24 40 -7 0 18Z';
 function brooch(x,y,k=1){at(x,y,k,()=>{path(star,gold,'#925029',2.4);line('M-13 -5 L-4 -6 L0 -14',cream,3);dot(4,5,2,'#e38431')})}
 function daisy(x,y,k){at(x,y,k,()=>{path('M-6 -6 C-11 -24 11 -24 6 -6 C25 -12 22 8 9 5 C20 19 0 23 0 10 C-5 24 -21 17 -10 4 C-25 9 -20 -14 -6 -6Z',cream,ink,2);dot(0,0,6,gold,ink)})}
 function ribbon(x,y,k,f=rose,s='#9a3555'){at(x,y,k,()=>{
  pair(()=>{path('M0 2 Q14 5 26 24 L14 22 L9 31 Q0 18 0 2Z',f,s);path('M2 -7 C14 -14 38 -35 39 -12 Q47 29 22 17 L2 7Z',f,s,3);line('M10 -4 Q21 -10 27 -7 M9 3 L21 7',s,2.2);line('M21 -14 Q32 -22 34 -14','#ffffffaa',3)});
  dot(0,0,9,'#ffb2a4',s,10,2.6);shine(-2,-3,.45)
 })}
 function cloud(x,y,k){at(x,y,k,()=>{path('M-18 10 C-32 9 -30 -8 -17 -7 C-13 -24 8 -21 11 -10 Q21 -13 22 -4 C34 -2 31 13 17 11 Q-2 15 -18 10Z','#fffdf1','#6792b7',2);line('M-19 6 Q-7 10 4 7','#cce8f9',3)})}
 function berry(x,y,k){at(x,y,k,()=>{path('M-13 -2 C-16 -19 16 -18 13 -1 C12 5 5 17 0 17 C-6 17 -12 5 -13 -2Z',rose,'#ac3654',2);path('M-10 -14 L-3 -13 L1 -20 L4 -14 L12 -14 L6 -8 L0 -11 L-6 -7Z',mint,'#46725e',1.5);for(const [x,y] of [[-7,-2],[1,-4],[6,1],[-2,5]])dot(x,y,1.4,cream,null,2)})}
 function face(y){pair(()=>{dot(10,y,2.7,dark,null,3.4);dot(9,y-1,1);dot(16,y+4,3,'#ffa3a0',null,1.8)});line('M-3 '+(y+2)+'q3 5 6 0',dark,2)}
 function dino(){
  path('M-33 -10 Q-44 -25 -25 -24 Q-32 -43 -12 -34 Q-6 -52 5 -34 Q24 -42 22 -22Z',gold,'#96623c');
  path('M-41 31 C-43 -12 -30 -32 -6 -29 Q17 -32 26 -13 C46 -13 46 3 40 15 C28 28 6 13 -14 20 Q-24 22 -27 34 Q-34 44 -41 31Z','#72ce93','#346555',3);
  path('M-38 29 Q-35 -3 -26 -8 Q-29 21 -14 15 Q22 9 40 10 Q37 23 -2 19 Q-25 18 -27 34 Q-35 40 -38 29','#4ead84',null);
  for(const x of [-18,-2,14,28])at(x,18,.9,()=>path('M-6 0 Q0 21 6 -1Z',cream,'#346555',2));
  line('M-12 -22 Q-3 -27 4 -23','#dfffc4',3);dot(-4,-7,5,dark,null,6);dot(-5,-9,2);dot(-12,0,6,'#ffb4a4',null,3);
  dot(22,-4,2.4,'#326951');dot(33,-5,2.2,'#326951');line('M8 4 Q21 13 37 6','#346555',2);
  for(const [x,y] of [[-29,-5],[-22,-12],[-25,2]])dot(x,y,3,'#389674')
 }
 const coats={
  'blue-coat':['#75bcf0','#365782','#4e89ce'],'pink-coat':['#ffacc0','#984567','#ec7195'],
  'mint-coat':['#9be2cb','#346c6d','#50b9a3'],'coral-coat':['#ff9176','#983f45','#dc5d58'],
  'trench-coat':['#e5bd85','#76503c','#b78051'],'penguin-pajamas':['#3e617e','#273956','#243e5d'],
  'dino-suit':['#77d399','#346555','#48ad85'],'purple-cape':['#a284d7','#593975','#7951ab'],
  'sunny-vest':['#ffce55','#915832','#f6a444'],'sky-overalls':['#7db7ed','#37577d','#447ac0'],
  'cloud-hoodie':['#aadff9','#516e99','#77aedf'],'cowboy-vest':['#c57b4c','#693a30','#945135'],
  'leopard-dress':['#f4bf77','#643a38','#d28046']
 };
 c.save();c.lineJoin=c.lineCap='round';
 const navy='#363853',plum='#553c84',violet='#9772cd',bronze='#9c5931';
 function crescent(x,y,k){at(x,y,k,()=>path('M7 -18 C-18 -22 -23 14 -1 18 Q14 21 20 6 C-1 14 -7 -8 7 -18Z',gold,bronze,2))}
 function sprig(x,y,k){
  at(x,y,k,()=>{
   path('M0 0 Q4 -18 22 -18 Q19 -4 0 0Z','#85c858','#335e48',2);
   path('M0 0 Q14 -5 25 8 Q7 12 0 0Z','#bedf65','#335e48',2);
   line('M0 0 L13 -11 M0 0 L15 4','#477748',1.4)
  })
 }
 if(id==='panda-hat'){
  ink='#433745';
  const plush='#403e4c';
  pair(()=>{dot(29,-20,13,plush,ink,13,2.7);dot(29,-19,7,'#876b74');dot(29,-18,5,'#ffc3bc')});
  path('M-42 21 C-43 -8 -31 -31 0 -31 C31 -31 43 -8 42 21 Q41 32 32 26 Q0 15 -32 26 Q-41 32 -42 21Z','#fffdf5',ink,3);
  pair(()=>{
   at(17,-4,1,()=>{
    dot(0,0,9.3,plush,null,11.5);
    dot(-1,-.5,5,'#231f2b',null,5.8);
    dot(-2.5,-3,2.2,'#fff');dot(1,1.5,1,'#ffe3c7')
   },-.42);
   dot(28,6,5.6,'#ffb6b0',null,3.3);
   line('M26 5 l-1 2 M30 5 l-1 2','#ed8587',1.2)
  });
  dot(0,3,9,'#fff1df',null,6.8);
  path('M-3.5 0 C-4 -3 4 -3 3.5 0 Q0 6 -3.5 0Z',ink,null);
  line('M-5 4 Q-3 8 0 4 Q3 8 5 4 M0 2 V4',ink,1.65);
  path('M-41 18 Q0 8 41 18 Q46 32 35 27 Q0 17 -35 27 Q-46 32 -41 18Z','#f4e9d9',ink,2.4);
  line('M-34 20 Q0 13 34 20','#fffdf6',3);
  sprig(17,-19,.73)
 }else if(id==='panda-suit'){
  ink='#383343';
  if(worn){
   // Only the lower half of the torso is visible under the chin.
   path('M-34 8 Q-19 -6 -9 1 Q0 6 9 1 Q19 -6 34 8 C41 30 24 41 0 41 C-24 41 -41 30 -34 8Z','#fffdf4',null);
   path('M-31 22 Q0 42 31 22 Q23 41 0 41 Q-23 41 -31 22Z','#e8ded3',null);
   dot(-9,12,5,'white',null,3)
  }else{
   pair(()=>dot(17,27,12,'#403e4c',ink,12,2.6));
   path('M-14 -35 Q0 -28 14 -35 C32 -33 38 -9 33 13 Q30 36 0 36 Q-30 36 -33 13 C-38 -9 -32 -33 -14 -35Z','#fffdf4',ink,3);
   path('M-30 15 Q-7 39 30 15 Q23 35 0 35 Q-24 35 -30 15Z','#e8ded3',null);
   path('M-13 -35 Q0 -26 13 -35 Q29 -32 33 -10 Q21 -17 12 -10 Q0 -4 -12 -10 Q-21 -17 -33 -10 Q-29 -32 -13 -35Z','#403e4c',ink,2);
   pair(()=>{
    path('M26 -28 C40 -26 47 0 38 12 C31 22 18 15 20 4 Q25 -6 21 -14','#403e4c',ink,2.7);
    line('M30 -19 Q37 -11 36 -4','#686374',3);
    dot(29,7,4.8,'#edada8',null,3.8);
    for(const x of [25,30,35])dot(x,x===30?0:1,1.65,'#ffc4ba')
   });
   path('M-16 -34 Q0 -26 16 -34 Q14 -20 0 -20 Q-14 -20 -16 -34Z','#efe3d6',ink,2);
   dot(-9,6,5,'white',null,3)
  }
 }else if(id==='bamboo'){
  ink='#305841';
  path('M-6 -39 Q0 -44 7 -39 L6 40 Q0 46 -6 40Z','#80be53',ink,3);
  line('M-2 -37 L-2 38','#cfec82',3);
  dot(0,-39,6.6,'#eaf1a7',ink,3,2);
  for(const y of [-20,1,23])at(0,y,1,()=>path('M-8 -3 Q0 0 8 -3 L8 2 Q0 5 -8 2Z','#d7ed86',ink,2));
  sprig(5,-21,1.04);at(-5,0,.84,()=>{c.scale(-1,1);sprig(0,0,1)},.37);
  line('M-6 13 L6 10 M-6 18 L6 15','#904936',4);
  dot(-9,16,5,gold,bronze);shine(-10,15,.36)
 }else if(id==='bowler'){
  path('M-34 9 Q-37 -33 0 -33 Q37 -33 34 9Z',navy);
  line('M-22 -16 Q-17 -23 -6 -24','#737899',4);
  path('M-34 -2 Q0 6 34 -2 L35 10 Q0 19 -35 10Z','#b74554');
  path('M-45 3 Q0 17 45 3 C49 23 32 19 0 19 C-32 19 -49 23 -45 3Z',navy);
  brooch(22,5,.37)
 }else if(id==='astral-hat'){
  path('M-34 9 Q-23 -8 -20 -22 Q-18 -43 3 -41 Q26 -40 32 -24 L15 -26 Q17 -13 34 8Z',plum);
  path('M-31 -3 Q2 3 26 -9 L35 8 L-35 13Z',violet);
  path('M-45 10 Q-15 0 37 3 Q54 5 44 14 Q33 20 -41 20 Q-55 18 -45 10Z',plum);
  line('M-41 14 Q-15 8 41 9',gold,2);crescent(-4,-13,.57);shine(12,-4,.64);shine(-14,-25,.52);brooch(32,-22,.38)
 }else if(id==='round-specs'||id==='astral-specs'){
  const magic=id==='astral-specs',rim=magic?bronze:navy;
  line('M-44 -6 L-39 -4 M-5 -1 Q0 -7 5 -1 M39 -4 L44 -6',rim,4);
  pair(()=>{dot(22,0,17,magic?'#b597ff33':'#b0e7ff30',rim,17,4);
   line('M11 -6 Q13 -11 19 -12','#fff',3);
   if(magic)line('M10 7 Q19 22 34 9',gold,2)});
  if(magic)brooch(38,9,.44)
 }else if(id==='tux'||id==='astral-cloak'){
  const magic=id==='astral-cloak';
  path('M-17 -34 Q-38 -30 -44 -5 L-35 0 L-40 31 Q0 44 40 31 L35 0 L44 -5 Q38 -30 17 -34 Q0 -23 -17 -34Z',magic?plum:navy);
  path('M-18 -31 Q0 -25 18 -31 L0 24Z',magic?'#302f62':cream);
  pair(()=>{
   path('M19 -33 L31 -18 L21 -13 L29 -8 L0 25Z',magic?violet:'#60648a');
   line('M19 -30 L0 25',magic?gold:'#b1bad7',2);
   if(magic){shine(24,12,.7,gold);shine(32,21,.44);shine(15,26,.5)}
   else line('M18 17 L31 14','#929aba',3)
  });
  if(magic){crescent(0,-8,.46);line('M-34 29 Q0 37 34 29',gold,2)}
  else {for(const y of [-10,0,10])dot(0,y,2,navy);dot(0,28,3,gold);path('M20 10 L24 3 L27 7 L32 4 L32 9Z',rose,null)}
 }else if(id==='jungle-tunic'){
  const d='M-33 -29 L-16 -37 Q-5 -14 37 -7 L42 26 L30 21 L22 36 L7 27 L-4 38 L-15 26 L-31 34 L-29 21 L-42 26 L-32 -7Z';
  path(d,'#f4b451','#79432d');
  c.save();c.clip(new Path2D(d));
  for(let j=0;j<5;j++)for(let i=0;i<5;i++)at(-35+17*i+7*(j%2),-27+14*j,.86,()=>{
   path('M5 1 C5 9 -8 7 -7 0 Q-7 -8 3 -5 L0 -1 Q-4 -2 -2 2Z','#784036',null);dot(5,-3,2,'#a55934')
  },i+j);
  c.restore();line('M-35 -2 Q0 19 37 5','#864931',7);brooch(14,9,.46);
  at(-21,-21,.7,()=>{path('M-8 -4 C-19 -16 -23 -3 -18 0 C-23 7 -15 13 -8 4 L8 4 C15 13 23 7 18 0 C23 -5 19 -15 8 -4Z',cream)})
 }else if(id==='bow-tie'){
  pair(()=>{path('M2 -8 Q35 -34 38 -14 Q43 0 37 16 Q32 32 2 8Z','#cf4259','#762d44',3);
   line('M10 -2 L25 -8 M10 3 L22 7','#913449',3);line('M23 -13 Q33 -21 33 -10','#ff9b9e',3)});
  dot(0,0,10,'#fc7878','#762d44',11,3);shine(-2,-3,.5)
 }else if(id==='astral-pin'){
  pair(()=>path('M0 0 Q21 0 40 -19 Q42 -6 31 -3 L36 0 Q24 15 3 12Z',gold,bronze));
  path('M0 -28 L23 -4 L0 30 L-23 -4Z',gold,bronze);
  path('M0 -20 L15 -4 L0 19 L-15 -4Z','#8cddec',plum);
  path('M0 19 L0 -4 L15 -4Z',violet,null);shine(-5,-6,.86)
 }else if(id==='astral-bag'){
  if(!worn)line('M-20 -19 Q-19 -43 0 -42 Q19 -43 20 -19',bronze,6);
  path('M-39 -24 L38 -24 L38 30 Q38 36 29 36 L-31 36 Q-39 36 -39 25Z',plum);
  path('M-40 -28 L40 -28 L40 -4 Q0 25 -40 -4Z',violet);
  line('M-34 -8 Q0 14 34 -8',gold,3);brooch(0,5,.8);shine(-24,-17,.7);
  line('M-31 23 L-19 23',cream,3)
 }else if(id==='gent-umbrella'){
  line('M0 -44 L0 32 C0 48 21 45 18 30',ink,8);
  line('M0 24 L0 32 C0 48 21 45 18 30','#d7994d',5);
  path('M0 -39 L19 21 Q12 16 7 23 Q0 18 -7 23 Q-12 16 -19 21Z',navy);
  line('M0 -33 L-7 19 M0 -33 L7 19','#828aad',2);
  path('M-10 -7 L10 -7 L12 1 L-12 1Z','#bd4354');dot(4,-3,2,gold)
 }else if(id==='stone-bone'){
  path('M-9 -17 C-38 -21 -19 -53 0 -38 C19 -53 38 -21 9 -17 Q6 5 9 21 C28 23 19 49 0 39 C-19 49 -28 23 -9 21Z',cream,'#834c39',3);
  line('M-14 -28 Q-14 -36 -7 -34','white',4);
  line('M14 -24 L5 -21 L4 -12 M5 24 L11 29','#ebc298',4);
  for(let j=0;j<3;j++)path('M-10 '+(j*7+1)+' l20 -5 v8 l-20 5Z',j===1?'#e49646':'#b65a36',bronze,1.6);
  brooch(7,5,.42)
 }else if(id==='astral-wand'){
  path('M-6 -21 L6 -21 L3 40 Q0 47 -3 40Z',plum);
  line('M-4 1 L4 5 M-4 10 L4 14 M-4 19 L4 23',gold,3);
  crescent(-2,-23,1.15);brooch(9,-28,.53);dot(0,-5,6,'#82f4eb',plum);shine(-21,-7,.7,gold);shine(19,-10,.55)
 }else if(coats[id]){

  const [f,s,b]=coats[id];ink=s;
  const peng=id==='penguin-pajamas',dragon=id==='dino-suit',vest=id.endsWith('vest'),hood=id==='cloud-hoodie',dress=id==='leopard-dress',cape=id==='purple-cape',denim=id==='sky-overalls';
  if(worn){c.scale(1.48,1.1);c.translate(0,-2)}
  if(!worn&&dragon){
   path('M18 1 Q32 -9 32 8 Q44 4 40 17 L21 31Z',gold);
   path('M13 16 Q33 23 42 8 Q48 43 10 34Z',b);
  }
  if(!vest&&!cape)pair(()=>{
   path(peng?'M13 -22 Q36 -16 42 12 Q44 23 32 18 Q20 13 14 1Z':'M14 -26 Q35 -26 44 5 Q48 15 30 19 L15 4Z',denim?cream:f);
   if(!peng)path('M26 11 Q33 11 43 3 L46 12 Q39 20 31 19Z',denim?rose:b,s,2);
   line('M26 -19 Q33 -14 35 -9','#ffffff80',3)
  });
  const body=cape?'M-18 -26 Q-26 -2 -44 24 Q-34 35 -21 31 Q-4 43 9 33 Q22 40 43 26 Q24 -4 19 -26Z':dress?'M-19 -28 L-17 0 Q-30 12 -37 30 Q-26 40 -17 35 Q-7 43 2 37 Q19 43 25 35 Q33 37 37 30 L18 0 L20 -28Z':vest?'M-16 -34 L-30 -26 Q-18 -11 -28 -1 L-28 29 L-8 36 L0 28 L9 36 L28 29 L28 -1 Q18 -11 30 -26 L16 -34 Q0 -23 -16 -34Z':'M-18 -26 Q-28 -12 -27 6 L-30 28 C-27 41 27 41 30 28 L27 5 Q28 -14 18 -26Z';
  path(body,denim?cream:f);
  c.save();c.clip(new Path2D(body));
  path('M-41 -5 Q-25 36 30 23 L43 45 L-45 45Z',b,null);
  if(peng||dragon){
   path('M-18 34 C-23 4 -13 -14 0 -14 C15 -12 23 12 17 35 Q2 41 -18 34Z',peng?'#fffbeb':'#ebf5ad',s,1.8);
   if(dragon){for(const y of [6,16,26])line('M-15 '+y+'q15 6 30 0','#b3cc7c');pair(()=>{dot(23,11,3,b);dot(22,19,2,b)})}
   else{for(const y of [10,20,29])dot(0,y,2.2,gold,s);pair(()=>line('M19 24 Q24 19 22 11','#93bed5'))}
  }else if(cape){
   pair(()=>{path('M0 -10 Q13 25 30 38 L4 42Z',b,null);line('M4 -6 Q13 23 38 28',gold,3);shine(22,13,.65);dot(29,22,2,gold)});
   brooch(0,7,.5);shine(-4,24,.6)
  }else if(dress){
   for(let y=-22;y<=36;y+=12)for(let x=-35;x<=35;x+=14)at(x+4*Math.sin(y),y,.78,()=>{path('M-6 1 Q-8 -7 1 -5 Q7 -6 4 2 Q1 7 -6 1',b,s,2.9);dot(7,5,1.8,s)},x*y);
   path('M-23 -4 Q0 2 23 -4 L23 6 Q0 12 -23 6Z',dark);pair(()=>line('M12 13 L18 33',s,2.6));ribbon(0,2,.48)
  }else if(denim){
   pair(()=>{for(const y of [-20,-10])line('M0 '+y+'h26',rose,4);path('M10 -28 L20 -28 L17 0 L6 0Z',b)});
   path('M-19 -7 L18 -7 Q18 10 31 9 L33 40 H-33 L-31 9 Q-19 8 -19 -7Z',f);
   pair(()=>dot(12,-2,3,gold,s));path('M-12 6 H12 L11 19 Q0 28 -11 19Z',b,s,2);daisy(0,14,.39);line('M0 29 V40',s,3);
  }else if(hood){
   path('M-21 26 Q-14 14 -13 8 H13 Q14 14 21 26 Q0 34 -21 26Z',b,s,2);cloud(0,17,.56)
  }else if(id==='cowboy-vest'){
   path('M-13 -33 L0 -6 L13 -33Z',cream);pair(()=>{path('M3 2 Q12 9 31 -1 L32 -13 L10 -18Z','#ffc776');for(let x=9;x<29;x+=5)line('M'+x+' 5v7',s,2.4);line('M7 17 L22 14',cream,2.5)});
   line('M0 -7 V32',s,3);brooch(-13,8,.46);
  }else if(id==='trench-coat'){
   pair(()=>{path('M17 -31 L27 -20 L17 -16 L23 -11 L0 9 L0 -9Z','#ffe1ac',s,2);for(const y of [1,20])dot(8,y,2.7,s);line('M16 23 L24 16',s,2.5)});
   path('M-31 5 Q0 9 31 5 V13 Q0 17 -31 13Z',b,s,2);path('M-6 5H6V16H-6Z',gold,s,2);line('M-2 10H5',s,2)
  }else{
   pair(()=>{path('M8 9 L25 5 L24 20 Q13 27 9 20Z',b,s,1.7);line('M11 12 L22 9',cream,2)});
   line('M0 -15 V35',s,2);for(const y of [-3,9,21])dot(0,y,3,cream,s);
   if(id==='mint-coat')daisy(-16,15,.43);
   if(id==='sunny-vest')brooch(15,-4,.4);
   if(id==='pink-coat')at(15,16,.33,()=>path(heart,cream));
   if(id==='blue-coat')line('M-29 28 Q0 39 29 28',cream,3);
   if(id==='coral-coat')for(let x=-26;x<=26;x+=10)dot(x,35-Math.abs(x)/6,6,cream)
  }
  c.restore();
  if(dragon||peng||hood){
   if(!worn){
    if(dragon||peng){
     path('M-21 -24 Q-17 -40 0 -37 Q17 -40 21 -24 Q13 -11 0 -12 Q-13 -11 -21 -24Z',b,s);
     path('M-20 -25 Q0 -12 20 -25 Q12 -7 0 -8 Q-12 -7 -20 -25Z',peng?cream:'#e8f29d',s,2);
     if(dragon)for(const x of [-11,0,11])at(x,-28,.58,()=>path('M-9 0 Q0 -26 9 0Z',gold,s,2));
    }
    if(hood){cloud(0,-23,1.12);path('M-18 -19 Q0 -34 18 -19 Q0 -2 -18 -19Z',b,s,2)}
   }
   if(hood)pair(()=>{line('M9 -15 Q5 -3 11 3',cream,3);dot(11,3,2,gold,s)});
   if(peng)ribbon(0,worn?6:-4,.36)
  }else if(cape){
   path('M-22 -22 C-21 -46 22 -46 22 -22 Q35 -11 22 0 Q0 -5 -22 0 Q-35 -10 -22 -22Z','#cab5ef');
   path('M-15 -25 Q0 -40 15 -25 Q0 1 -15 -25Z',b);brooch(0,-6,.54)
  }else if(!denim){
   pair(()=>path('M0 -20 Q10 -24 14 -34 Q26 -32 27 -23 Q21 -11 10 -9 Q2 -8 0 -20Z',id==='cowboy-vest'?rose:cream,s,2));
   if(id==='cowboy-vest')path('M-12 -21 L0 -4 L13 -21 Q0 -15 -12 -21Z',rose);
   if(!vest&&!dress&&id!=='trench-coat')ribbon(0,-13,.31,b,s)
  }
 }else if(id==='penguin-hat'){
  ink='#293e58';
  path('M-42 23 Q-46 -32 -3 -34 Q42 -37 42 23 Q38 33 29 27 Q0 14 -29 27 Q-38 33 -42 23Z','#416684');
  path('M-33 13 C-35 -10 -20 -32 0 -16 C20 -32 35 -10 33 13 Q0 7 -33 13Z',cream,null);
  pair(()=>{dot(15,-5,3.4,ink,null,4.7);dot(14,-7,1.2);dot(24,3,5,'#f9a1a1',null,2.7)});
  path('M-9 1 Q0 -7 9 1 Q0 14 -9 1Z',gold,'#ae5931',1.9);
  path('M-40 12 Q0 4 40 12 Q46 20 39 24 Q0 17 -39 24 Q-46 20 -40 12Z','#93dbe6');
  for(let x=-33;x<=33;x+=6)line('M'+x+' '+(12+x*x/320)+' l-1 5','#538699',1.5);
  shine(27,-22,.88)
 }else if(id==='dino-hood')dino();
 else if(id==='cowboy-hat'){
  ink='#693830';
  path('M-36 10 C-30 -5 -33 -42 -14 -32 Q0 -24 14 -32 C33 -42 29 -4 35 10Z','#d48b50');
  line('M-23 -20 Q0 -6 22 -20','#ac5e39',4);
  path('M-32 -2 Q0 10 32 -2 L35 12 Q0 25 -35 12Z','#874433');
  path('M-46 -1 Q0 26 46 -1 Q45 31 0 27 Q-45 31 -46 -1Z','#eba560');
  line('M-38 11 Q0 31 38 11','#ffe5ab',3);brooch(0,8,.67)
 }else if(['yellow-hat','straw-hat','blue-cap'].includes(id)){
  const blue=id==='blue-cap',straw=id==='straw-hat',f=blue?'#77bdf4':straw?'#ffdc95':gold,b=blue?'#417fc9':straw?rose:'#e0963d';ink=blue?'#374979':'#874e35';
  path('M-34 11 C-36 -44 32 -45 34 11Z',f);
  if(blue){line('M-16 9 Q-17 -20 0 -29 Q16 -23 17 10',ink,2);dot(0,-29,5,b,ink,3);brooch(0,-7,.53)}
  if(straw)for(let y=-14;y<=0;y+=7)line('M-24 '+y+'q24 8 48 0','#ce9551',2.2);
  path('M-34 0 Q0 8 34 0 L35 14 Q0 22 -35 14Z',b);
  path(blue?'M-34 10 Q10 1 42 11 Q53 24 17 24 Q0 15 -34 17Z':'M-35 9 Q-59 25 -34 27 Q-17 29 0 25 Q17 29 34 27 Q59 25 35 9 Q0 18 -35 9Z',f);
  line('M-24 -13 Q-19 -22 -9 -23',cream,3);if(!blue)daisy(-20,6,.65)
 }else if(id==='moon-crown'){
  ink='#955225';
  path('M-42 -20 Q-16 4 0 -28 Q16 4 42 -20 L32 24 Q0 18 -32 24Z',gold);
  path('M-33 10 Q0 4 33 10 L32 24 Q0 18 -32 24Z','#ffdf82');
  pair(()=>{dot(40,-21,5,cream,ink);dot(22,15,4,mint,ink);shine(25,-7,.75)});
  path('M5 -40 C-24 -42 -26 -5 -2 -3 Q12 0 18 -16 C1 -3 -11 -32 5 -40Z','#fff4bf');
  path('M0 1 L12 14 L0 28 L-12 14Z','#af87eb');shine(-2,10,.65)
 }else if(id==='red-bow')at(0,-3,1.03,()=>ribbon(0,0,1),-.15);
 else if(id==='star-clip'||id==='flower-pin'){
  line('M-35 22 L34 -7',ink,13);line('M-35 22 L34 -7',rose,8);
  if(id==='star-clip'){brooch(-4,-3,1.6);shine(27,-24,1.1,gold);shine(33,-15,.5,rose)}
  else{path('M0 12 Q19 -33 40 -23 Q36 3 0 12Z',mint);daisy(-9,-5,1.65);daisy(22,8,.85)}
 }else if(id==='butterfly-headband'||id==='photo-bunny'){
  ink='#733f69';if(worn){
    c.scale(.79,.79);c.translate(0,-4)
  }else {line('M-39 34 C-39 -9 39 -9 39 34',ink,10);line('M-39 34 C-39 -9 39 -9 39 34','#f4a5bf',5);}
  if(id==='photo-bunny'){pair(()=>{path('M6 1 C3 -56 41 -54 29 -17 L21 6Z','#fff9ea');path('M11 -4 Q14 -35 23 -34 Q29 -30 17 -3Z','#ffb4bc',null)});ribbon(20,7,.48)}
  else{pair(()=>{path('M2 1 C9 -31 50 -48 39 -14 Q37 -2 25 0 C48 13 19 32 2 6Z','#ce9deb');path('M8 -1 Q23 -26 33 -23 Q32 -10 8 -1Z','#ffb7cf',ink,1.4);dot(21,8,5,'#fa85ae');shine(27,-17,.8);line('M1 -7 Q3 -24 12 -27',ink,2)});dot(0,0,5,gold,ink,12)}
 }else if(id.endsWith('shades')||id==='star-glasses'){
  const starry=id==='star-glasses',pink=id==='heart-shades';ink=starry?'#b67330':pink?'#a93261':'#322c49';
  line('M-46 -6 L-38 -3 M-8 -3 Q0 -10 8 -3 M38 -3 L46 -6',ink,5);
  pair(()=>at(22,0,1,()=>{
   path(starry?star:pink?heart:'M-18 -6 L21 -11 Q17 10 1 9 Q-15 11 -18 -6Z',starry?'#b6edff77':pink?'#fa739d':'#493c66',ink,4);
   if(starry)path(star,null,gold,2);
   shine(9,-7,.65);line('M-10 -1 L-7 -5','#ffffffb0',2.8)
  }))
 }else if(id.endsWith('bag')||id==='orange-satchel'){
  const sky=id==='cloud-bag',green=id==='green-bag',f=sky?'#aeddfa':green?'#7bcc95':'#ff9855';ink=sky?'#456991':green?'#315e52':'#923e35';
  if(!worn){line('M-24 -10 C-23 -45 23 -45 24 -10',ink,11);line('M-24 -10 C-23 -45 23 -45 24 -10',cream,5);}
  path('M-33 -14 C-33 -26 33 -26 33 -14 Q44 32 26 33 Q0 40 -26 33 Q-44 32 -33 -14Z',f);
  path('M-34 -13 Q-33 -27 0 -24 Q33 -27 34 -13 Q38 8 0 10 Q-38 8 -34 -13Z',sky?cream:green?'#b1e079':'#ffc270');
  pair(()=>{line('M22 -17 V27',ink,5);line('M22 -17 V27',cream,2);dot(22,14,4,gold,ink)});
  if(sky)cloud(0,7,.74);else if(green)daisy(0,7,.77);else{dot(0,7,11,gold,ink);path('M0 0 Q1 -13 14 -10 Q10 0 0 0Z',mint);shine(-4,5,.45)}
 }else if(id.endsWith('necklace')){
  const pearl=id==='pearl-necklace';
  line('M-38 -26 Q-35 8 0 10 Q35 8 38 -26','#ac6c37',5);
  pair(()=>{for(let i=0;i<8;i++){let a=i*.21;dot(38*Math.cos(a),-26+35*Math.sin(a),pearl?5:3,pearl?cream:gold,'#ac6c37')}});
  if(pearl){dot(0,24,13,cream,'#996445');line('M-6 29 Q0 34 7 28','#e5c7e9',4);ribbon(0,10,.3)}
  else at(0,23,1,()=>path(heart,rose));shine(-7,19,.7)
 }else if(id==='ugly-boots'){
  pair(()=>at(21,0,1,()=>{
   path('M-16 -19 H12 L14 4 Q30 11 22 25 Q0 30 -16 25Z','#c77f58');
   path('M-16 19 Q2 23 23 18 L23 26 Q0 31 -16 27Z','#915338');
   path('M-17 -11 Q-23 -27 -13 -27 Q-3 -33 4 -28 Q22 -32 16 -11 Q11 -6 3 -10 Q-8 -4 -17 -11Z',cream);
   line('M-8 -3 L6 4 M6 -3 L-8 4',cream,3);dot(-9,12,3,gold,ink)
  }))
 }else if(id==='photo-mustache'){
  pair(()=>{path('M0 -9 C17 -21 23 12 42 -9 Q42 22 12 16 Q2 15 0 8Z','#634348');line('M6 -6 Q17 -11 24 3','#ad7970',3)})
 }else if(id==='scarf-charm'){
  path('M-40 -12 Q0 -2 40 -12 Q46 -3 40 10 Q0 22 -40 10 Q-46 -3 -40 -12Z','#ed7295');line('M-37 4 Q0 14 37 4',cream,3);ribbon(10,0,.83)
 }else if(id==='bukangi'){
  ink='#344b74';
  const outline=new Path2D('M-26 0 Q-34 -16 -44 -13 Q-43 -2 -38 4 Q-47 15 -43 19 Q-33 17 -25 12 Q5 38 36 18 C52 8 39 -17 14 -20 Q4 -35 -12 -32 L-8 -19 Q-16 -18 -26 0Z');
  paint(outline,'#63bbef');
  c.save();c.clip(outline);
  path('M-25 15 Q-3 1 11 8 Q23 13 48 4 L45 34 H-24Z',cream,null);
  c.restore();paint(outline,null,ink,2.7);
  dot(23,-4,4,dark);dot(24,-5,1.4);dot(18,2,5,'#ff9d9e',null,2);line('M28 4 Q32 9 38 4',ink,2);
  path('M2 8 Q-7 23 -17 17 L-10 5','#448cda');line('M9 -7 L7 -2 M4 -8 L2 -3',ink,2);shine(22,-24,.7,gold)
 }else if(id==='dujjonku'){
  path('M-37 13 C-44 -31 -5 -43 20 -29 Q44 -16 33 10 Q20 40 -37 13Z','#76412e');
  dot(3,7,35,'#ac6541',ink,27,3);dot(3,7,29,'#a6b842',ink,22);
  for(let i=0;i<38;i++)at(3+24*Math.cos(i*2.4)*Math.sqrt(i/38),7+17*Math.sin(i*2.4)*Math.sqrt(i/38),1,()=>line('M-3 -2 L3 2',i%2?'#f3d87b':'#698734',2.6),i);
  shine(-24,-19,.8,cream);shine(32,-21,.6,gold)
 }else if(id==='spring-bibimbap'){
  path('M-38 -7 Q-36 30 -12 31 H12 Q36 30 38 -7Z',mint);
  dot(0,-7,38,cream,ink,16,2.7);
  for(let j=0;j<10;j++)at(24*Math.cos(j*.628),-10+10*Math.sin(j*.628),.76,()=>path('M-9 5 Q-17 -2 -9 -9 Q-7 -19 4 -14 Q13 -17 12 -4 Q7 9 -9 5Z',['#9ed15a','#ef7747','#419952'][j%3],ink,2),j);
  dot(0,-10,17,cream,ink,11);dot(1,-12,9,gold,'#d58034',7);face(17)
 }else if(id==='fruit-mochi'){
  path('M-37 12 C-37 -44 29 -45 37 10 Q41 31 0 31 Q-40 31 -37 12Z','#ffdfdc');
  path('M-28 13 C-23 -31 19 -32 28 12 Q25 22 0 22 Q-27 22 -28 13Z',cream,'#d78880',2);
  berry(0,2,1.12);shine(-25,-13,.8);shine(31,-20,.9,gold)
 }else if(id==='pizza-sulgi'){
  path('M-37 -16 L4 -31 L38 -10 L38 16 L1 35 L-37 13Z',cream);path('M1 10 L38 -10 V16 L1 35Z','#f1c788');
  path('M-37 -14 L2 -32 L38 -12 Q36 -3 30 0 V11 Q25 21 21 4 L7 10 V32 Q1 41 -3 14 L-19 6 Q-27 22 -28 1 L-37 -5Z',gold);
  for(const [x,y] of [[-19,-14],[6,-21],[16,-8],[-4,-4]])dot(x,y,7,'#ec694e','#953735',4);
  line('M-7 -14 L-2 -18 M7 -9 L4 -11 M23 -14 L21 -17','#4d914b',4)
 }else if(id==='meringue-roll'){
  path('M-36 8 Q-38 -24 -6 -30 Q37 -35 38 -3 Q42 23 2 31Z','#e49074');
  dot(-8,5,29,'#ffda95',ink,27,3);line('M-6 7 C1 0 -12 -6 -16 3 C-23 15 -6 22 3 13 C18 -4 -3 -22 -20 -10 Q-34 2 -25 17',cream,6);
  cloud(13,-22,.71);berry(9,-30,.67);shine(30,1,.7)
 }else if(id==='godiva-crepe'){
  path('M-33 -10 L-5 40 Q0 46 5 40 L34 -10 Q0 -32 -33 -10Z','#f7be6c');
  path('M-28 -5 Q0 -17 28 -5 L0 39Z','#83422e');cloud(0,-16,1.22);
  berry(-17,-21,.87);berry(12,-26,1);path('M-28 -12 Q-8 0 28 -14 L4 40 Q0 46 -4 40Z','#ffadb5');
  line('M-19 0 L16 13 M-11 17 L9 25',cream,4);brooch(0,9,.57);shine(35,-23,.73,gold)
 }else{c.restore();return false}
 c.restore();return true
}
