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
function mountArt(c,x,y,a){
 c.save();c.translate(x,y);c.scale(a.face<0?-1:1,1);
 const {dot,path,eye,ink}=storyBrush(c),kind=a.equipped.mount,fox=kind==='fox',deer=kind==='deer';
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
function forestArt(c,x,y,i,t=0){
 c.save();c.translate(x,y);
 const {dot,path,eye,ink}=storyBrush(c);
 const [dark,leaf,light]=[
 ['#387767','#7ac566','#c9ef87'],['#a44945','#ef7360','#ffefc3'],
 ['#246963','#42ad81','#a7e9aa'],['#b76624','#ffbb37','#ffe474'],
 ['#804234','#c87642','#ffc76f'],['#507fab','#a4dbed','#f9ffff'],
 ['#ae5b78','#ff9cae','#ffddde'],['#494393','#8578db','#e4cbff']
 ][i%8];
 dot(0,-1,28,4,'#29553940');
 for(const s of [-1,1]){
  dot(10*s,-5,8,5,'#88503c',ink,-s*.19);
  c.save();c.scale(s,1);c.translate(15,-21);c.rotate(s===1?Math.sin(t/240)*.27:.6);
  path('M-1 4 Q13 6 15 -9 Q13 -13 10 -10 L8 -7 Q7 -14 4 -11 L4 -5 L-4 -3','#bf8050');
  path('M11 -9 Q8 -20 20 -19 Q20 -12 11 -9Z',leaf);
  c.restore();
 }
 c.translate(0,Math.sin(t/310)*1.4);
 path('M-16 -48 Q-14 -23 -20 -12 Q-24 -5 -10 -5 L-5 -8 Q0 -2 8 -7 Q21 -4 19 -12 Q13 -27 17 -48Z',i===1?'#ffeab9':'#eeb675');
 path('M-12 -17 L-14 -11 M13 -18 L14 -12 M4 -14 L4 -10',null,'#b4794b',1.3);
 c.save();c.translate(0,-42);c.rotate(.038*Math.sin(t/480));
 if(i===1){
  path('M-34 -6 C-24 -48 22 -49 34 -7 Q41 7 0 6 Q-40 7 -34 -6Z',leaf);
  dot(0,1,31,5,'#ffce95',ink);
  for(const [u,v,r] of [[-19,-13,6],[1,-24,7],[20,-12,5],[0,-9,3]])dot(u,v,r,r*.8,light);
 }else if(i===2){
  path('M0 -40 Q9 -23 19 -18 L13 -16 Q19 -7 28 -5 L21 -2 L33 6 Q22 13 11 8 Q2 16 -10 8 Q-24 13 -33 6 L-21 -2 L-28 -5 Q-16 -12 -13 -16 L-19 -18Z',leaf);
  path('M-17 -16 Q-8 -12 0 -19 Q9 -12 17 -16 M-22 -4 Q-11 1 0 -6 Q11 1 22 -4',null,dark,2);
 }else if(i===3){
  for(let j=0;j<14;j++){c.rotate(Math.PI/7);dot(0,-20,7,13,j%2?leaf:light,dark)}
  dot(0,0,17,17,'#955037',ink);dot(-4,-6,10,7,'#c67c41');
 }else if(i===4){
  path('M-1 -23 Q-1 -34 7 -37',null,ink,5);
  path('M4 -30 Q18 -42 26 -28 Q12 -21 4 -30','#8aca75');
  path('M-25 -11 Q-18 10 0 14 Q21 8 25 -11Z',leaf);
  path('M-28 -9 Q-25 -31 1 -29 Q27 -28 28 -9 Q26 0 0 -4 Q-28 0 -28 -9Z','#955234');
  for(let u=-18;u<=18;u+=9)path('M'+(u-3)+' -15 q3 5 6 0',null,light);
 }else{
  path('M-31 -14 Q-29 -28 -16 -26 C-10 -42 14 -40 18 -23 Q34 -24 33 -9 Q46 6 25 10 Q15 16 6 10 Q-4 17 -16 10 Q-33 15 -35 3 Q-42 -7 -31 -14Z',leaf);
  path('M-32 -10 Q-30 -26 -15 -23 C-7 -42 14 -36 16 -20 Q29 -21 29 -11 Q18 -15 9 -7 Q-3 -17 -13 -10 Q-20 -15 -32 -10',light,null);
  path('M-30 2 Q-18 6 -12 1 Q0 9 10 2 Q19 7 31 1 Q27 12 7 7 Q-5 14 -17 7 Q-27 11 -30 2',dark,null);
 }
 for(const [u,v] of [[-17,-6],[12,-14],[23,-3],[-3,-22]]){
  if(i===7){c.save();c.translate(u,v);path('M0 -6 L2 -1 L6 0 L2 2 L0 6 L-2 2 L-6 0 L-2 -1Z','#fff4a3',dark,1);c.restore()}
  else if(i===6||i===0){
   for(let k=0;k<5;k++)dot(u+3*Math.cos(k*1.257),v+3*Math.sin(k*1.257),2.6,2.6,i===6?'#fff0f2':'#fffbd4');
   dot(u,v,2,2,'#ffac36');
  }else if(i===5||i===2)dot(u,v,2.6,2.6,'white');
 }
 c.restore();
 for(const s of [-1,1]){eye(7*s,-25,t+i*517);dot(11*s,-21,3.5,2,'#ef8975')}
 path('M-3 -21 Q0 -16 3 -21',null);
 c.restore();
}
