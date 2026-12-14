'use strict';
function storyBrush(c){
 c.lineJoin=c.lineCap='round';
 const ink='#553e3e';
 function paint(p,f,s,w){
  if(f){c.fillStyle=f;c.fill(p)}
  if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke(p)}
 }
 function path(d,f,s=ink,w=1.7){paint(new Path2D(d),f,s,w)}
 function dot(x,y,a,b,f,s=null,r=0,w=1.6){
  const p=new Path2D();p.ellipse(x,y,a,b,r,0,Math.PI*2);paint(p,f,s,w);
 }
 function eye(x,y,t,k=1){
  if(t%3800<135){path('M'+(x-2)+' '+y+'q2 2 4 0',null);return}
  dot(x,y,2.3*k,3.3*k,ink);dot(x-.6*k,y-1.35*k,.85*k,.85*k,'white');
 }
 return {dot,path,eye,ink};
}
function cloudDragon(c,a){
 const {dot,path,eye,ink}=storyBrush(c),t=a.time||0,air=!a.grounded;
 const jade='#65d6bc',deep='#299989',cream='#fff1bc',gold='#ffbf53';
 const stride=air?0:a.walk?Math.sin(t/76):0,lift=air?1.4*Math.sin(t/116):Math.abs(stride)*1.6;
 if(!air)dot(0,0,34,4,'#334c4933');
 c.translate(0,-lift);
 c.save();c.translate(-17,-16);c.rotate(.11*Math.sin(t/194));
 path('M2 -8 Q-19 2 -27 -9 Q-25 11 3 9Z',jade);
 path('M-25 -6 Q-36 -9 -29 -17 L-27 -14 L-22 -21 Q-15 -10 -25 -6Z',gold);
 c.restore();
 for(const side of [-1,1]){
  c.save();c.translate(16*side,-12);c.rotate(air?.94:stride*side*.55);
  dot(0,5,5.6,7,deep,ink);dot(2,9,4,2.1,cream);c.restore();
 }
 path('M-23 -14 Q-24 -31 -4 -30 Q22 -25 24 -40 L36 -25 Q26 1 -7 -5 Q-20 -5 -23 -14Z',jade);
 path('M-13 -8 Q20 -6 27 -26 L33 -23 Q22 1 -13 -8',cream,null);
 path('M-13 -29 Q0 -34 14 -29 L11 -18 Q0 -11 -11 -18Z','#86517c');
 path('M-10 -20 Q0 -14 11 -20',null,gold,2);
 // The wing folds into the flank when the feet touch down.
 c.save();c.translate(-11,-21);c.rotate(air?.49*Math.sin(t/92):-.43+.06*Math.sin(t/280));
 path('M1 2 Q-1 -21 -16 -26 L-15 -21 Q-26 -23 -33 -15 Q-25 -14 -26 -6 Q-17 -9 -15 -1 Q-5 -5 1 2Z','#96efe1');
 path('M-2 -2 Q-12 -17 -26 -16 Q-14 -12 -6 -3 Q-15 -8 -22 -8 Q-15 -10 -14 -4Z',deep,null);
 dot(-15,-21,2,2,gold,ink);c.restore();
 c.translate(33,-32+Math.sin(t/265));
 path('M-10 -7 Q-17 -13 -15 -22 Q-8 -14 -3 -14 L4 -13 Q10 -16 10 -21 Q14 -13 9 -7Z',gold);
 path('M-8 -8 Q-18 -14 -20 -7 L-15 -5 L-20 0 Q-15 4 -10 3',deep);
 path('M-13 1 Q-16 -13 -2 -14 Q11 -15 13 -3 C25 1 19 15 4 14 Q-11 14 -13 1Z',jade);
 path('M-7 8 Q-1 9 5 4 Q11 -1 18 2 Q21 11 8 13 Q-1 14 -7 8',cream,null);
 eye(3,-2,t+500,1.1);dot(-4,3,3.7,2,'#ff988d');dot(14,3,1.3,1.1,ink);
 path('M6 7 Q9 11 13 7',null,ink,1.3);
 path('M-4 -12 L-2 -9 L1 -8 L-2 -7 L-4 -4 L-5 -7 L-8 -8 L-5 -9Z',cream,null);
 return 27+lift;
}
function mountArt(c,x,y,a){
 c.save();c.translate(x,y);c.scale(a.face<0?-1:1,1);
 const {dot,path,eye,ink}=storyBrush(c),kind=a.equipped.mount,fox=kind==='fox',deer=kind==='deer';
 if(kind==='dragon'){const height=cloudDragon(c,a);c.restore();return height;}
 const [fur,shade,mane]=fox?['#fa934b','#c15437','#fff0cd']:deer?['#d9a36b','#966141','#ffebc9']:['#cb875d','#97503a','#734438'];
 const t=a.time||0,step=a.grounded?(a.walk?Math.sin(t/66):0):.55;
 dot(0,0,37,4,'#334c4933');
 c.translate(0,-Math.abs(step)*2);
 // Far legs cross the near pair as the mount trots.
 for(const back of [true,false]){
  for(const side of [-1,1]){
   c.save();c.translate(side*16+(back?4:-2),-12);c.rotate(step*side*(back?-.56:.56));
   path('M-5 -2 Q-5 5 -3 11 Q2 13 6 10 Q6 7 3 6 L4 -3',back?shade:fur);
   path('M-3 7 Q0 8 4 6 Q8 8 6 11 Q2 13 -3 11Z',fox?'#533f45':ink,null);
   c.restore();
  }
  if(back){
   c.save();c.translate(-21,-21);c.rotate(.12*Math.sin(t/180)+step*.21);
   if(fox){
    path('M0 3 C-11 13 -33 2 -31 -20 Q-25 -14 -16 -15 Q1 -15 0 3Z',fur);
    path('M-30 -18 Q-26 -14 -17 -14 L-20 -9 L-14 -8 L-19 -2 Q-29 -6 -30 -18',mane,null);
   }else if(deer)path('M1 5 Q-14 2 -12 -10 Q-3 -9 1 5Z',mane);
   else{
    path('M1 6 Q-5 3 -9 10 Q-14 17 -24 11 Q-19 10 -18 3 Q-16 -11 1 -4Z',mane);
    path('M-5 -2 Q-13 -2 -15 7',null,'#ac6b4c');
   }
   c.restore();
   path('M-24 -13 C-29 -30 -9 -30 3 -28 Q17 -27 23 -38 L30 -24 Q30 -6 9 -7 Q-17 -4 -24 -13Z',fur);
   path('M-19 -12 Q4 -7 19 -14 Q13 -3 -19 -12',fox?mane:shade,null);
   if(deer)for(const [u,v] of [[-20,-19],[-16,-22],[-14,-17]])dot(u,v,1.8,1.4,mane);
   path('M-12 -26 L14 -26 L10 -16 Q0 -10 -10 -16Z','#3a8982');
   path('M-9 -18 Q0 -13 9 -18',null,'#ffe2a1');
   dot(0,-18,2,2,'#ffce63',ink);
  }
 }
 c.translate(31,-32+Math.sin(t/315));
 if(deer){
  const branches='M-4 -8 Q-10 -16 -8 -25 M-9 -18 L-14 -21 M4 -9 Q8 -16 8 -24 M8 -17 L14 -21';
  path(branches,null,ink,4.5);path(branches,null,'#ffc785',2);
 }
 if(!deer&&!fox)path('M-5 -12 Q-16 -16 -17 -4 L-20 6 L-15 4 L-17 11 Q-3 9 -5 -12Z',mane);
 path(fox?'M-12 -1 Q-17 -14 -12 -21 L-1 -12 L10 -20 L12 -2Z':deer?'M-8 -4 Q-19 -5 -18 -14 Q-9 -14 -5 -9 L4 -10 Q9 -16 16 -14 Q15 -6 9 -5Z':'M-9 -6 Q-14 -13 -9 -19 Q-3 -16 -3 -10 L5 -10 Q6 -16 10 -17 L10 -4Z',fur);
 dot(-9,-11,2,4,'#ffb095',null,-.5);
 path('M-12 0 Q-12 -13 0 -12 Q10 -12 12 -4 Q21 5 13 10 Q5 15 -6 9 Q-12 7 -12 0Z',fur);
 if(fox)path('M-11 0 Q-5 0 1 6 Q8 0 14 2 Q21 9 9 11 Q-6 12 -11 0','#ffefcf',null);
 else dot(9,6,8,5.5,'#ffdfb6');
 if(!deer&&!fox)path('M-10 -8 Q-7 -17 3 -13 Q10 -13 11 -7 Q6 -6 2 -9 Q0 -5 -6 -5 L-4 -9Z',mane);
 eye(2,-1,t+700,.85);dot(-3,4,3,1.7,'#f28876');dot(14,4,2,1.6,ink);
 path('M8 8 Q11 10 13 7',null,ink,1.2);
 c.restore();
 return 27+Math.abs(step)*2;
}
// Coordinates are anchored at the feet, below the village name plate.
function festivalArt(c,x,y,kind,t=0){
 c.save();c.translate(x,y);
 const {dot,path,eye,ink}=storyBrush(c), cream='#fff6d9', gold='#ffce57';
 const beat=Math.sin(t/290), sky='#77dbee';
 function pair(draw){for(const d of [-1,1]){c.save();c.scale(d,1);draw();c.restore()}}
 function face(u,v,k=1){
  c.save();c.translate(u,v);c.scale(k,k);
  for(const d of [-1,1]){eye(d*8,0,t+600);dot(d*13,4,3.6,2.2,'#ff928c')}
  path('M-3 3 Q0 8 3 3',null,ink,1.8);c.restore();
 }
 function glint(u,v){
  c.save();c.translate(u,v);path('M0 -6 Q1 -1 5 0 Q1 1 0 6 Q-1 1 -5 0 Q-1 -1 0 -6',cream,'#be763d',1);c.restore();
 }
 dot(0,-1,26,4,'#36473535');
 c.translate(0,-1.5+beat*1.5);
 if(kind!=='note'&&kind!=='comet'&&kind!=='snow')pair(()=>dot(11,-5,8,5,'#ffad65',ink,-.18));
 switch(kind){
 case 'sprout':
  c.translate(0,-Math.max(0,beat)*6);
  path('M0 -42 Q-3 -66 -26 -63 Q-26 -45 0 -46 Q5 -70 24 -68 Q24 -48 0 -46','#80d578');
  path('M-20 -58 L0 -46 L17 -62',null,'#368453');
  path('M0 -48 C-30 -58 -39 -11 -9 -6 Q0 -4 9 -6 C39 -11 30 -58 0 -48','#c6ee84');
  pair(()=>{dot(25,-22,5,8,'#91cf58',ink,.6);path('M8 -9 l5 -5 5 5',null,'#518940',2)});
  face(0,-29);glint(31,-48);break;
 case 'pair':
  pair(()=>{
   c.translate(15,-27);c.rotate(.14);
   path('M-11 -11 Q-19 17 -9 19 Q4 23 11 17 Q15 12 10 -11Z',cream);
   path('M-18 -7 C-15 -39 15 -39 18 -7 Q18 -1 0 -2 Q-18 -1 -18 -7Z','#f46e60');
   dot(-7,-14,4,4,cream);dot(4,-21,4,3,cream);dot(10,-10,3,3,cream);
   face(0,6,.65);
  });glint(0,-63);break;
 case 'timer':
  path('M-6 -58 V-69 H6 V-58Z',sky);
  path('M-9 -66 Q-12 -74 -6 -74 H6 Q12 -74 9 -66Z',gold);
  pair(()=>{path('M14 -55 L22 -63 L30 -56 L23 -48Z','#fa9371');dot(29,-24,5,8,sky,ink,-.36)});
  dot(0,-33,29,29,'#44b9d6',ink,0,2.5);dot(0,-33,24,24,cream,ink);
  c.save();c.translate(0,-33);
  for(let n=0;n<12;n++){path('M0 -21 V-18',null,'#396c87',n%3?1.4:2.6);c.rotate(Math.PI/6)}
  path('M0 0 L-10 -9',null,ink,3.2);
  c.save();c.rotate(t*Math.PI/3500+.72);path('M0 0 V-16',null,'#eb584c',2.8);c.restore();
  dot(0,0,3,3,gold,ink);c.restore();face(0,-24,.83);break;
 case 'note':
  path('M-6 -32 L-6 -64 Q-6 -71 0 -68 C10 -57 31 -62 25 -37 Q19 -47 4 -47 V-20 C3 -3 -28 0 -28 -15 Q-28 -30 -6 -32Z','#af8bef');
  path('M-1 -62 Q4 -56 16 -55',null,'#ffe7ff',3);
  face(-12,-19,.78);
  c.save();c.translate(20,-18+beat*3);path('M0 0 V-16 L10 -12',null,ink,3);dot(-4,0,5,4,gold,ink);c.restore();glint(-22,-49);break;
 case 'math':
  path('M-25 -51 Q-25 -62 -14 -62 H14 Q25 -62 25 -51 V-15 Q25 -5 15 -5 H-15 Q-25 -5 -25 -15Z','#8273bd');
  path('M-20 -52 Q-20 -56 -16 -56 H16 Q20 -56 20 -52 V-37 Q20 -33 16 -33 H-16 Q-20 -33 -20 -37Z','#d0f7de');
  face(0,-46,.92);
  for(let j=0;j<3;j++)dot((j-1)*15,-20,7,7,j===Math.floor(t/600)%3?gold:cream,ink);
  path('M-19 -20 H-11 M-15 -24 V-16 M-4 -20 H4 M12 -23 L18 -17 M12 -17 L18 -23',null,ink,1.8);
  glint(24,-60);break;
 case 'snow':
  c.save();c.translate(0,-37);c.rotate(.12*beat);
  for(let j=0;j<6;j++){
   path('M-4 -14 L-4 -21 L-11 -27 Q-12 -33 -7 -32 L-3 -29 V-34 Q0 -39 3 -34 V-29 L7 -32 Q12 -33 11 -27 L4 -21 V-14Z','#a4ebff','#466c9a');
   c.rotate(Math.PI/3);
  }
  dot(0,0,20,20,'#f2fdff','#466c9a');face(0,-2);
  c.restore();glint(31,-58+beat*4);break;
 case 'bake':
  path('M16 -31 Q30 -48 38 -43 Q41 -39 33 -28 Q43 -11 35 -10 Q25 -11 16 -21Z','#efa344');
  path('M19 -32 C5 -58 -38 -45 -34 -22 Q-30 0 -1 -7 Q17 -9 23 -25Z','#ffc469');
  path('M-4 -41 Q-13 -24 -4 -7 M4 -38 L19 -24 M0 -29 L14 -15 M4 -14 L18 -28 M0 -24 L10 -34',null,'#bc6a30',2);
  face(-18,-26,.83);
  path('M-23 -43 L-24 -51 C-39 -58 -23 -72 -15 -64 Q-6 -76 1 -64 Q17 -65 10 -51 L9 -43Z','#fffbee');
  path('M-23 -50 H9',null,'#d09b72',2);break;
 case 'comet':
  path('M-13 -27 Q5 -41 36 -72 Q33 -53 25 -45 L38 -48 Q28 -25 3 -20Z','#f29380');
  path('M-6 -30 L24 -54 L17 -39 L29 -42 L7 -23Z',cream,null);
  path('M-6 -56 Q-2 -62 2 -55 L10 -41 L26 -38 Q31 -36 26 -30 L14 -19 L16 -6 Q16 1 9 -2 L-4 -10 L-18 -4 Q-25 0 -23 -8 L-21 -22 L-33 -33 Q-37 -38 -30 -40 L-14 -42Z',gold);
  face(-4,-30);glint(-28,-57+3*beat);glint(32,-20);break;
 }
 c.restore();
}
