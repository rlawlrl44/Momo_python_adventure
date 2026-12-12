'use strict';
// Local coordinates are measured from the center of the foundation.
function drawLandmark(c,x,y,h){
 const mats=[
  ['#b3e8ec','#6ca9c4','#edfeff','#427691'],
  ['#f69c79','#cc6d58','#ffdbb0','#964b42'],
  ['#efbf81','#bd8058','#ffe6b8','#906044'],
  ['#fff1e0','#ceb9ac','#fffefa','#94837f'],
  ['#ffda70','#e29b35','#fff4bd','#b57831']
 ];
 const [fill,shade,shine,edge]=mats[h.material]||mats[0],accent=h.color||'#ef7779';
 const ink='#4b4350',pane='#42738a',cream='#fff4cc';
 const n=Math.max(1,Math.min(163,h.floors||1)),growth=Math.sqrt(n/163);
 c.save();c.translate(x,y);c.lineJoin=c.lineCap='round';
 function finish(f,s,w){
  if(f){c.fillStyle=f;c.fill()}
  if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}
 }
 function rect(a,b,w,l,f,s=null,k=1.5){
  c.fillStyle=f;c.fillRect(a,b,w,l);
  if(s){c.strokeStyle=s;c.lineWidth=k;c.strokeRect(a,b,w,l)}
 }
 function oval(a,b,w,l,f,s=null,k=1.5){
  c.beginPath();c.ellipse(a,b,w,l,0,0,Math.PI*2);finish(f,s,k);
 }
 function poly(points,f,s=ink,k=1.7){
  c.beginPath();c.moveTo(points[0],points[1]);
  for(let j=2;j<points.length;j+=2)c.lineTo(points[j],points[j+1]);
  if(f)c.closePath();finish(f,s,k);
 }
 const line=(p,s=ink,w=1.5)=>poly(p,null,s,w);
 function arch(a,b,w,l,f,s=ink){
  c.beginPath();c.moveTo(a-w/2,b);c.lineTo(a-w/2,b-l+w/2);
  c.arc(a,b-l+w/2,w/2,Math.PI,Math.PI*2);
  c.lineTo(a+w/2,b);c.closePath();finish(f,s,1.4);
 }
 function flag(a,b){
  line([a,b,a,b-19],ink,2);
  poly([a,b-18,a+14,b-16,a+10,b-12,a+14,b-9,a,b-10],accent,ink,1.2);
  oval(a,b-20,2,2,'#ffcf51',ink,1);
 }
 function windowAt(a,b,w=6,l=8){
  rect(a,b,w,l,pane,edge,1);
  rect(a+1,b+1,w-2,l*.36,(a+b)%3?'#98dce5':cream);
  rect(a-1,b+l,w+2,1.5,shine);
 }
 function shaft(a,b,w,l,rows){
  rect(a,b,w,l,fill,ink,2);
  rect(a+w*.65,b+1,w*.35-1,l-2,shade);
  rect(a+1,b+1,2,l-2,shine);
  for(let j=1;j<=rows;j++){
   const v=b+j*l/(rows+1);
   rect(a+4,v,w-6,1.5,j%6===0?accent:edge);
  }
  rect(a-1,b,w+2,3,shine,ink,1);
 }
 oval(0,-3,71,3,'rgba(65,77,78,.19)');
 c.translate(0,-5);
 c.save();c.scale(1,.71+.29*growth);
 switch(+h.style){
 case 0:{
  // Slender spire with spiralling setbacks.
  line([0,-153,0,-230],ink,3.2);
  line([0,-154,0,-224],shine,1.2);
  oval(0,-230,2.4,2.4,accent,ink,1);
  for(const [a,b,w] of [[-5,-197,9],[-9,-172,15],[-14,-154,24],[-22,-129,35],[-26,-107,47],[-32,-85,55],[-38,-60,72],[-45,-34,88]]){
   shaft(a,b,w,-b,Math.min(2+Math.floor(n/2),Math.floor(-b/5)));
  }
  for(const [a,b,w] of [[-7,-183,12],[-18,-109,11],[7,-80,13],[-32,-49,12],[21,-36,11]]){
   shaft(a,b,w,-b,Math.min(3+n,Math.floor(-b/6)));
  }
  break;
 }
 case 1:{
  // Twin, gently bowed edges and a split crown.
  function width(d){return 36-22*Math.pow(d/209,1.85)}
  const border=[];
  for(let d=0;d<=209;d+=11)border.push(-width(d),-d);
  border.push(-3,-215,0,-182,4,-218);
  for(let d=209;d>=0;d-=11)border.push(width(d),-d);
  poly(border,fill,ink,2.3);
  const side=[4,-214];
  for(let d=209;d>=0;d-=11)side.push(width(d)-1,-d);
  side.push(9,0);poly(side,shade,null);
  const rows=Math.min(37,6+n);
  for(let j=1;j<=rows;j++){
   const d=j*184/rows,w=width(d)-2;
   line([-w,-d,0,-d+2,w,-d],j%7===0?accent:edge,j%7===0?2.5:1.1);
  }
  for(const factor of [-.86,-.6,-.25,.25,.58,.87]){
   const p=[];for(let d=0;d<=203;d+=7)p.push(width(d)*factor,-d);
   line(p,shine,factor<0?1.9:1.1);
  }
  line([-3,-211,0,-182,4,-216],accent,2.1);
  rect(-39,-17,78,17,shade,ink);rect(-41,-20,82,5,shine,ink);
  for(let j=-34;j<=30;j+=11)windowAt(j,-13);
  break;
 }
 case 2:{
  line([0,-165,0,-224],ink,4);line([0,-168,0,-224],cream,1.8);
  for(let j=0;j<5;j++)rect(-2,-221+j*9,4,5,accent);
  oval(0,-225,3,3,accent,ink);
  for(let j=0;j<3;j++)rect(-7-j*2,-192+j*8,14+j*4,4,fill,ink);
  poly([-20,0,-8,-121,8,-121,20,0],fill);
  poly([3,-120,7,-120,18,-1,9,-1],shade,null);
  line([-5,-106,-12,-8],shine,3);
  const rings=2+Math.floor(growth*5);
  for(let j=1;j<=rings;j++)rect(-10-j,-111+j*76/rings,20+j*2,3,shade,edge,1);
  poly([-12,-112,-30,-128,30,-128,12,-112],shade);
  shaft(-27,-160,54,32,3);
  for(let a=-24;a<25;a+=8)windowAt(a,-151,6,13);
  for(const v of [-166,-158,-135,-129])rect(-32,v,64,5,v===-135?accent:shine,ink);
  rect(-18,-172,36,6,fill,ink);
  rect(-31,-21,62,21,fill,ink);rect(-34,-24,68,5,accent,ink);
  break;
 }
 case 3:{
  // Open iron lattice on either side of the central arch.
  line([0,-172,0,-221],ink,3);oval(0,-221,2.5,2.5,accent,ink);
  for(const s of [-1,1]){
   c.save();c.scale(s,1);
   const levels=[[0,39,64],[-52,21,37],[-94,9,22],[-174,0,7]];
   for(let k=1;k<levels.length;k++){
    const [b,u,v]=levels[k-1],[d,p,q]=levels[k];
    poly([u,b,p,d,q,d,v,b],fill);
    const count=k===3?5+Math.floor(growth*4):2+Math.floor(growth*2);
    for(let j=0;j<count;j++){
     const t=j/count,r=(j+1)/count;
     const left=z=>u+(p-u)*z,right=z=>v+(q-v)*z,at=z=>b+(d-b)*z;
     line([left(t),at(t),right(r),at(r),left(r),at(r),right(t),at(t)],edge,1.3);
    }
    line([v-3,b,q-1,d],shine,1.6);
   }
   rect(36,-6,31,6,shade,ink);c.restore();
  }
  c.beginPath();c.moveTo(-45,-8);c.quadraticCurveTo(0,-73,45,-8);c.lineTo(32,-49);c.lineTo(-32,-49);c.closePath();finish(fill,ink,2);
  for(const [b,w] of [[-54,86],[-98,54],[-179,26]]){
   rect(-w/2,b,w,7,shade,ink);rect(-w/2-2,b-3,w+4,4,accent,ink);
   for(let a=-w/2+2;a<w/2-3;a+=6)rect(a,b+2,3,3,cream);
  }
  rect(-9,-192,18,10,fill,ink);rect(-12,-195,24,4,shine,ink);
  break;
 }
 case 4:{
  const rows=5+Math.floor(growth*15);
  for(const a of [-44,0,44]){
   poly([a-20,0,a-10,-114,a+12,-114,a+18,0],shade);
   shaft(a-13,-113,26,113,rows);
   line([a-10,-2,a-7,-111],shine,2.5);
  }
  poly([-71,-129,-53,-126,54,-126,71,-134,64,-118,52,-111,-52,-111,-64,-116],fill,ink,2);
  line([-67,-123,-52,-119,55,-119,66,-125],accent,3);
  for(let j=-54;j<57;j+=9){
   rect(j,-133,2,7,edge);oval(j,-134,5,5,j%2?'#6db98a':'#93cf82',ink,1);
  }
  rect(-23,-143,46,13,shade,ink);rect(-27,-146,54,4,shine,ink);
  for(let j=-19;j<20;j+=9)windowAt(j,-140,5,6);
  flag(-5,-146);
  break;
 }
 case 5:{
  const rows=2+Math.floor(growth*3),roof=-20-rows*14;
  poly([-68,roof,-58,roof-15,58,roof-15,68,roof],edge);
  rect(-67,roof,134,-roof,fill,ink,2);
  for(const a of [-64,43]){
   rect(a,roof-8,21,8-roof,shade,ink);
   rect(a-2,roof-11,25,5,shine,ink);
   for(let j=0;j<4;j++)rect(a+j*6,roof-16,4,5,fill,ink,1);
  }
  for(let j=0;j<rows;j++){
   for(const a of [-61,-52,-39,-29,23,33,46,55])windowAt(a,roof+4+j*14,6,8);
  }
  rect(-68,-21,136,4,shine,ink);
  for(const a of [-54,-36,36,54])arch(a,0,11,15,pane);
  rect(-23,roof-3,46,3-roof,shade,ink);
  flag(0,roof-22);
  poly([-28,roof-2,0,roof-23,28,roof-2],fill);
  oval(0,roof-10,5,5,accent,ink);
  for(let j=0;j<rows;j++)for(const a of [-14,-3,8])windowAt(a,roof+4+j*14);
  for(const a of [-22,-11,11,22]){
   rect(a-2,roof,4,-roof,shine,edge,1);
   rect(a-3,-6,6,6,fill,edge);
  }
  rect(-27,roof-4,54,5,shine,ink);
  break;
 }
 case 6:{
  for(let j=0;j<16;j++)for(let k=0;k<12;k++){
   const id=+(h.grid?.[j]?.[k]||0),m=mats[id-1];if(!m)continue;
   const a=(k-6)*12,b=(j-16)*14;
   rect(a,b,12,14,m[0],m[3],1);
   rect(a+1,b+1,10,2,m[2]);rect(a+1,b+11,10,2,m[1]);
   if(id===1)line([a+2,b+9,a+8,b+3],m[2],2);
   if(id===2)line([a,b+7,a+12,b+7,a+6,b+7,a+6,b+12],m[1],1);
   if(id===3)line([a+1,b+5,a+6,b+6,a+10,b+5],m[1],1);
   if(id===5)poly([a+6,b+3,a+9,b+7,a+6,b+11,a+3,b+7],m[2],m[1],1);
  }
  break;
 }
 }
 c.restore();
 if(+h.style!==3&&+h.style!==6){
  arch(0,0,15,18,accent);
  line([0,-17,0,-1],ink,1);
  oval(3,-7,1.4,1.4,cream);
 }
 rect(-72,0,144,4,shade,ink,1.5);
 rect(-71,0,142,1.4,shine);
 c.restore();
}
