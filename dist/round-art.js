'use strict';
// All positions still come from the quest engine. This file only paints them.
const paintedWorld=(()=>{
const palettes=[
 {sky:['#91d1e3','#edf4ce'],far:'#bbd59e',hill:'#92c199',trees:['#69a77e','#8bbd86','#b1cb84'],earth:'#b88b67',grass:'#75ad60',top:'#a5cd73',shade:'#6a8860',roof:'#e4927d',petal:'#ed969b'},
 {sky:['#9fcad7','#f2efd0'],far:'#a4cbb1',hill:'#72ae9e',trees:['#559b83','#69b297','#90be8c'],earth:'#9a8266',grass:'#6d9d69',top:'#b3cc89',shade:'#426f5b',roof:'#ce8a98',petal:'#ffe1a1'},
 {sky:['#807eaf','#c8aed5'],far:'#a29bc8',hill:'#8f80b5',trees:['#a49bdb','#c5a3d7','#9abddc'],earth:'#876b99',grass:'#9a83c2',top:'#c3abd9',shade:'#655584',roof:'#b88da9',petal:'#f3dcff'},
 {sky:['#7fc9dd','#eff6ce'],far:'#abd9bf',hill:'#8dc8b6',trees:['#76b8a4','#80c9af','#afce9d'],earth:'#aa8969',grass:'#6cae91',top:'#acdab0',shade:'#628f7d',roof:'#edb273',petal:'#f8e3aa'},
 {sky:['#ecc3aa','#fff1cc'],far:'#ead09c',hill:'#bace8a',trees:['#98ac62','#b8c67d','#dab47b'],earth:'#b6876a',grass:'#91aa61',top:'#c8d991',shade:'#8c8c56',roof:'#ed9a74',petal:'#ec9d99'},
 {sky:['#a7d9d6','#fff0c9'],far:'#c5ddae',hill:'#94c5ad',trees:['#77b69a','#9acb9b','#c5d798'],earth:'#a8876c',grass:'#7ebc78',top:'#b9dc95',shade:'#638d72',roof:'#d59caa',petal:'#f8c4b1'}
];
const tau=2*Math.PI, ink='#655746';
function ellipse(c,x,y,rx,ry,fill,stroke,lw=1.9,tilt=0){
 c.beginPath();c.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),tilt,0,tau);
 if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke();}
}
function rounded(c,x,y,w,h,r,fill,stroke,lw=1.8){
 c.beginPath();c.roundRect(x,y,w,h,r);
 if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke();}
}
function line(c,color,width,draw){
 c.beginPath();draw(c);c.lineWidth=width;c.strokeStyle=color;c.lineCap='round';c.lineJoin='round';c.stroke();
}
function shape(c,fill,stroke,draw,lw=1.9){
 c.beginPath();draw(c);c.closePath();c.fillStyle=fill;c.fill();
 if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.lineJoin='round';c.stroke();}
}
function sparkle(c,x,y,s,color){
 shape(c,color,null,b=>{b.moveTo(x,y-s);b.quadraticCurveTo(x+s*.18,y-s*.15,x+s,y);b.quadraticCurveTo(x+s*.17,y+s*.15,x,y+s);b.quadraticCurveTo(x-s*.15,y+s*.15,x-s,y);b.quadraticCurveTo(x-s*.15,y-s*.15,x,y-s);});
}
function cloud(c,x,y,s){
 c.save();c.translate(x,y);c.scale(s,s);
 ellipse(c,0,9,56,18,'#fffdf2cd');ellipse(c,-25,0,23,17,'#fffdf2');ellipse(c,-4,-11,29,25,'#fffdf2');ellipse(c,26,1,22,16,'#fffdf2');ellipse(c,0,10,52,14,'#fffdf2');c.restore();
}
function hill(c,x,crown,w,base,fill){
 shape(c,fill,null,b=>{b.moveTo(x-w,base);b.bezierCurveTo(x-w*.57,crown+16,x-w*.3,crown,x,crown);b.bezierCurveTo(x+w*.43,crown,x+w*.74,crown+22,x+w,base);b.lineTo(x+w,460);b.lineTo(x-w,460);});
}
function tree(c,x,y,s,colors,seed){
 c.save();c.translate(x,y);c.scale(s,s);
 rounded(c,-10,-65,20,68,8,'#8c775d');
 line(c,'#a99271',2,b=>{b.moveTo(1,-8);b.quadraticCurveTo(-2,-27,2,-43);});
 ellipse(c,-25,-63,31,25,colors[0]);ellipse(c,22,-70,29,29,colors[0]);ellipse(c,-2,-96,41,36,colors[0]);
 ellipse(c,-19,-88,30,27,colors[1]);ellipse(c,14,-99,30,29,colors[1]);ellipse(c,-4,-110,27,20,colors[2]);ellipse(c,-15,-116,12,5,'#fff5d54d');
 if(seed%3===1){for(const [a,b] of [[-21,-68],[17,-89],[27,-66]])ellipse(c,a,b,4,4,'#fac496');}
 c.restore();
}
function crystal(c,x,y,h,fill){
 shape(c,fill,'#675a8266',b=>{b.moveTo(x-h*.24,y);b.lineTo(x-h*.31,y-h*.58);b.lineTo(x-h*.04,y-h);b.lineTo(x+h*.25,y-h*.62);b.lineTo(x+h*.2,y);},1.45);
 shape(c,'#fff8f23f',null,b=>{b.moveTo(x-h*.04,y-h);b.lineTo(x+h*.09,y-h*.56);b.lineTo(x+h*.04,y);b.lineTo(x-h*.12,y-h*.25);});sparkle(c,x-h*.11,y-h*.62,2.7,'#fff4fece');
}
function mushroom(c,x,y,s,tint){
 c.save();c.translate(x,y);c.scale(s,s);rounded(c,-9,-29,18,29,7,'#fff1d0','#bc9478');
 shape(c,tint,'#ae786c',b=>{b.moveTo(-30,-28);b.bezierCurveTo(-30,-44,-18,-61,0,-61);b.bezierCurveTo(18,-61,30,-42,30,-28);b.quadraticCurveTo(20,-23,0,-25);b.quadraticCurveTo(-20,-23,-30,-28);});
 ellipse(c,-11,-46,5,3,'#fff5dd');ellipse(c,12,-38,6,4,'#fff5dd');ellipse(c,4,-51,3,2.4,'#fff5dd');c.restore();
}
function flower(c,x,y,s,petal){
 c.save();c.translate(x,y);c.scale(s,s);
 line(c,'#688e61',2,b=>{b.moveTo(0,0);b.quadraticCurveTo(3,-7,0,-13);});
 ellipse(c,4,-4,4,1.8,'#7fa66c',null,1,-.45);ellipse(c,-4,-6,4,2,'#8eb475',null,1,.55);
 for(let j=0;j<5;j++){const a=j*tau/5;ellipse(c,Math.cos(a)*4,-13+Math.sin(a)*4,3,3,petal);}
 ellipse(c,0,-13,2.3,2.3,'#ffdf83');c.restore();
}
function cottage(c,x,y,p,shop){
 c.save();c.translate(x,y);ellipse(c,0,2,79,11,'#56786028');
 rounded(c,-62,-105,124,105,14,'#f8dfb9','#a48667',2.4);
 shape(c,p.roof,'#a16f60',b=>{b.moveTo(-79,-92);b.quadraticCurveTo(-54,-133,-9,-155);b.quadraticCurveTo(0,-160,10,-154);b.quadraticCurveTo(62,-128,79,-93);b.quadraticCurveTo(45,-89,0,-91);b.quadraticCurveTo(-48,-86,-79,-92);},2.4);
 line(c,'#ffdbc49c',2,b=>{b.moveTo(-53,-111);b.quadraticCurveTo(-20,-135,9,-143);});
 rounded(c,-13,-65,30,65,[13,13,5,5],'#a78066','#806957');
 ellipse(c,11,-28,2,2,'#f5d785');rounded(c,-46,-70,25,28,6,'#a8d6da','#9d7e61',2.5);
 rounded(c,29,-70,25,28,6,'#a8d6da','#9d7e61',2.5);
 for(const dx of [-46,29])line(c,'#fff3db',1.9,b=>{b.moveTo(dx+12,-69);b.lineTo(dx+12,-44);b.moveTo(dx+1,-56);b.lineTo(dx+24,-56);});
 if(shop){for(let i=0;i<7;i++)rounded(c,-54+i*15,-82,16,15,[2,2,7,7],i%2?'#fff2d5':'#eea8a1');}
 ellipse(c,-55,4,21,8,'#9dbb7a');ellipse(c,52,3,22,8,'#a8c783');flower(c,54,0,.9,'#efb0b3');
 c.restore();
}
function sail(c,x,y,s,shade){
 c.save();c.translate(x,y);c.scale(s,s);
 shape(c,'#b47e62','#956b58',b=>{b.moveTo(-35,3);b.lineTo(38,3);b.quadraticCurveTo(28,23,0,23);b.quadraticCurveTo(-26,23,-35,3);});
 line(c,'#856d54',3,b=>{b.moveTo(0,2);b.lineTo(0,-59);});
 shape(c,shade,null,b=>{b.moveTo(4,-58);b.quadraticCurveTo(32,-33,39,-5);b.lineTo(4,-5);});shape(c,'#fff1d0',null,b=>{b.moveTo(-4,-49);b.lineTo(-4,-6);b.lineTo(-27,-6);});c.restore();
}
function ears(c,bend,coat){
 for(let j=0;j<2;j++){const x=j?11:-11;c.save();c.translate(x,-48);c.rotate((j?0.17:-0.18)+bend*(j?1:.68));ellipse(c,0,-9,7.3,16,coat,ink,2.3);ellipse(c,0,-11,3.2,10,'#eba7a2');c.restore();}
}
// Original café props. Shop swatches and the in-world renderer share these paths.
const cafeCharms=new Set(['jasmine-pearl-tea','flower-milk-tea','strawberry-snow-cone','mala-tang']);
const cafeWeapons=new Set(['choco-baguette','star-sugar-churro']);
function cafeCharm(c,id,t=0){
 if(id==='mala-tang'){
  const edge='#814e43';
  for(let n=0;n<3;n++){
   const f=t?(t/1050+n/3)%1:.2+n*.2;
   const x=-15+n*15+Math.sin(f*6+n)*3,y=-14-f*24;
   c.save();c.globalAlpha*=.84-f*.46;
   line(c,'#fff6e5',3,b=>{b.moveTo(x,y+5);b.bezierCurveTo(x-5,y+1,x+5,y-3,x,y-8);});c.restore();
  }
  ellipse(c,0,24,24,5,'#9d5d4b70');
  shape(c,'#cb6b56',edge,b=>{b.moveTo(-34,1);b.quadraticCurveTo(-28,29,0,29);b.quadraticCurveTo(28,29,34,1);},2.5);
  ellipse(c,0,0,34,13,'#fff1d6',edge,2.3);ellipse(c,0,0,29,9,'#d66b48');
  line(c,'#f4c376',2.5,b=>{b.moveTo(-13,2);b.bezierCurveTo(-7,-8,0,7,8,-3);b.quadraticCurveTo(11,-7,16,-1);});
  for(const [x,y] of [[-19,1],[7,5],[16,-3]])ellipse(c,x,y,4,1.8,'#84b16a',null,0,.34);
  for(const [x,y] of [[-17,-3],[0,2],[19,2]])rounded(c,x-3,y-2,6,4,1,'#fff1bf','#d4a86e',.6);
  line(c,'#a44f42',1.5,b=>{b.moveTo(-18,16);b.quadraticCurveTo(0,21,19,16);});
  ellipse(c,0,15,3.5,2.2,'#ffddaf');
 }else if(id==='jasmine-pearl-tea'){
  const edge='#647a5b';
  shape(c,'#e8ddaa',edge,b=>{b.moveTo(-23,-17);b.quadraticCurveTo(0,-25,23,-17);b.lineTo(18,22);b.quadraticCurveTo(0,32,-18,22);},2.2);
  shape(c,'#baca86',null,b=>{b.moveTo(-20,-3);b.quadraticCurveTo(2,-10,20,-4);b.lineTo(16,20);b.quadraticCurveTo(0,27,-16,20);});
  for(let n=0;n<7;n++){const x=(n%4)*8-12,y=13+Math.floor(n/4)*7-Math.abs(Math.sin(t/180+n))*3;ellipse(c,x,y,3,3,'#766352');ellipse(c,x-.8,y-.9,.9,.9,'#e4cc97');}
  line(c,'#948160',5.5,b=>{b.moveTo(8,-20);b.lineTo(14,-40);b.lineTo(22,-42);});
  rounded(c,-25,-22,50,8,4,'#f6e9bb',edge,2);ellipse(c,0,-3,8,6,'#fcf2ce');
  shape(c,'#79a566',null,b=>{b.moveTo(-5,-2);b.quadraticCurveTo(0,-11,7,-6);b.quadraticCurveTo(4,0,-5,-2);});
  if(t)for(let n=0;n<3;n++){const k=t/800+n*2,x=Math.cos(k)*32,y=-16+Math.sin(k)*17;ellipse(c,x,y,3,5,'#b3d590',null,0,k);}
 }else if(id==='flower-milk-tea'){
  const edge='#84708f';
  ellipse(c,0,24,29,6,'#c9badf',edge,2);
  ellipse(c,20,-4,12,11,'#d2bce8',edge,2);ellipse(c,21,-5,6,5,'#fff0dc',edge,1.5);
  shape(c,'#c4a9de',edge,b=>{b.moveTo(-23,-14);b.lineTo(22,-14);b.quadraticCurveTo(21,15,9,19);b.quadraticCurveTo(-1,24,-12,19);b.quadraticCurveTo(-24,12,-23,-14);},2.3);
  ellipse(c,-1,-13,23,7,'#f3dcbb',edge,2);
  line(c,'#f3dcfb',2.6,b=>{b.moveTo(-15,-4);b.quadraticCurveTo(-14,4,-9,9);});
  for(let n=0;n<5;n++){const a=n*tau/5;ellipse(c,-3+Math.cos(a)*5,6+Math.sin(a)*5,3.7,3,'#f8d8ee');}
  ellipse(c,-3,6,2.3,2.3,'#e7b866');
  if(t)for(let n=0;n<4;n++){const k=t/700+n*tau/4;ellipse(c,Math.cos(k)*30,-17+Math.sin(k)*14,5,2.5,n%2?'#f3b1d4':'#fcddf0',null,0,k);}
  else sparkle(c,-3,-32,5,'#f2bedb');
 }else{
  const edge='#995e63';
  shape(c,'#e4ac6e','#9c7249',b=>{b.moveTo(-18,4);b.lineTo(17,4);b.lineTo(3,35);b.quadraticCurveTo(0,40,-4,35);},2.2);
  for(const [x,y] of [[-14,10],[-9,18],[-5,25]])line(c,'#f9d5a1',1.8,b=>{b.moveTo(x,y);b.lineTo(-x-2,y+5);});
  shape(c,'#f69cb8',edge,b=>{b.moveTo(-21,5);b.quadraticCurveTo(-32,-4,-24,-13);b.quadraticCurveTo(-27,-29,-12,-32);b.quadraticCurveTo(-8,-44,4,-35);b.quadraticCurveTo(19,-37,22,-24);b.quadraticCurveTo(35,-15,24,-7);b.quadraticCurveTo(31,7,18,11);b.quadraticCurveTo(8,16,1,9);b.quadraticCurveTo(-12,16,-21,5);},2.3);
  line(c,'#ffcddd',3,b=>{b.moveTo(-17,-14);b.quadraticCurveTo(-11,-24,-4,-23);});
  shape(c,'#d9657b',edge,b=>{b.moveTo(4,-31);b.quadraticCurveTo(0,-43,13,-42);b.quadraticCurveTo(25,-42,18,-31);b.quadraticCurveTo(11,-22,4,-31);},1.2);
  ellipse(c,12,-42,5,2.5,'#79a970');ellipse(c,9,-35,1.2,1.5,'#ffdcaf');ellipse(c,15,-33,1.2,1.5,'#ffdcaf');
  if(t)for(let n=0;n<4;n++){const f=(t/620+n*.31)%1;const x=(n%2?1:-1)*(27+Math.sin(f*Math.PI)*5);sparkle(c,x,f*47-28,5*(1-f),'#fff8ee');}
 }
}
function chocolateChip(c,x,y,r,angle){
 c.save();c.translate(x,y);c.rotate(angle);c.scale(r,r);
 shape(c,'#50252a','#351921',b=>{b.moveTo(-1,.48);b.lineTo(-.8,-.86);b.lineTo(.54,-1);b.lineTo(1,-.3);b.lineTo(.8,.77);b.lineTo(-.47,.94);},.28);
 line(c,'#bc7760',.32,b=>{b.moveTo(-.55,-.19);b.lineTo(-.48,-.54);b.lineTo(.34,-.62);});
 c.restore();
}
function cocoaLoaf(c){
 // Tapered ends, a toasted crust and five staggered openings in the dough.
 shape(c,'#874237','#49212a',b=>{
  b.moveTo(3,-56);b.bezierCurveTo(14,-55,13,-35,13,-21);
  b.bezierCurveTo(14,-6,12,30,9,43);b.bezierCurveTo(6,60,-6,61,-10,43);
  b.bezierCurveTo(-15,22,-14,-23,-10,-42);b.quadraticCurveTo(-7,-56,3,-56);
 },2.7);
 shape(c,'#b46141',null,b=>{
  b.moveTo(-9,-39);b.quadraticCurveTo(-4,-58,4,-52);
  b.bezierCurveTo(11,-40,6,-25,8,-12);b.quadraticCurveTo(8,27,-2,51);
  b.bezierCurveTo(-12,46,-14,-12,-9,-39);
 });
 for(const [j,y] of [-37,-19,-1,17,35].entries()){
  c.save();c.translate(j===0?1:-1,y);c.rotate(-.76+.055*(j%3));
  if(j===0||j===4)c.scale(.84,.91);
  shape(c,'#ffce88','#75332a',b=>{b.moveTo(-13,0);b.quadraticCurveTo(-2,-10,13,-1);b.quadraticCurveTo(0,9,-13,0);},1.2);
  shape(c,'#823528',null,b=>{b.moveTo(-10,1);b.quadraticCurveTo(-3,-4,10,-1);b.quadraticCurveTo(1,4,-10,1);});
  line(c,'#fff0c3',1.6,b=>{b.moveTo(-10,-2);b.quadraticCurveTo(-4,-6,5,-4);});
  c.restore();
 }
 for(const [x,y,r] of [[-3,-46,2.7],[8,-34,3.2],[-7,-22,2.8],[6,-13,3.6],[-8,-6,2.5],[8,5,3],[-7,12,3],[5,24,3.3],[-7,30,2.3],[2,42,2.8]])chocolateChip(c,x,y,r,y*.41);
 for(const [x,y] of [[2,-50],[-6,-39],[3,-28],[-3,-26],[-10,-13],[9,-5],[2,7],[-9,21],[7,17],[-3,27],[-3,43],[3,48]]){
  ellipse(c,x,y,1,1.3,'#ffe2af');ellipse(c,x+1.8,y-2,.6,.7,'#ffe2af');
 }
}
function cafeWeapon(c,id){
 if(id==='choco-baguette')return cocoaLoaf(c);
 const trim='#80563e';
 {
  rounded(c,-12,-43,24,84,8,'#da9a58',trim,2.5);
  rounded(c,-9,-40,18,79,6,'#e8a96a');
  for(const x of [-7,-1.6,4.4])line(c,x===-1.6?'#fff0bf':'#bd784e',1.5,b=>{b.moveTo(x,-37);b.lineTo(x,35);});
  shape(c,'#724539',null,b=>{b.moveTo(-10,-35);b.quadraticCurveTo(-10,-42,-4,-42);b.lineTo(4,-42);b.quadraticCurveTo(10,-42,10,-35);b.lineTo(10,-20);b.quadraticCurveTo(6,-17,2,-22);b.quadraticCurveTo(-2,-25,-4,-20);b.quadraticCurveTo(-7,-17,-10,-22);});
  for(const [x,y] of [[-5,-33],[3,-30],[6,-37],[-6,-14],[4,-9],[-3,2],[5,12],[-5,21],[2,31]])ellipse(c,x,y,1.5,1.4,'#fff2d3');
 }
}
function cafeSwing(c,id,reach,p){
 if(id==='choco-baguette'){
  for(const side of [-1,1]){
   c.save();c.scale(side,1);
   const arc=Math.max(0,Math.sin(p*Math.PI));
   if(reach>26){
    c.save();c.globalAlpha*=arc;
    shape(c,'#743239','#49212a',b=>{
     b.moveTo(21,-12);b.quadraticCurveTo(reach*.62,-109,reach,-16);
     b.quadraticCurveTo(reach*.64,-82,21,-12);
    },1.6);
    line(c,'#ffc97f',2.6,b=>{b.moveTo(reach*.4,-49);b.quadraticCurveTo(reach*.66,-73,reach*.92,-29);});
    c.restore();
   }
   for(let j=0;j<10;j++){
    const u=Math.min(1,Math.max(0,(p-.032*(j%5))*1.18));
    if(!u||u===1)continue;
    const x=25+Math.max(0,reach-25)*(.19+.09*j),y=-10-(42+(j*37)%64)*4*u*(1-u)+17*u;
    const r=Math.sin(Math.PI*u)**.6;
    if(j%2)chocolateChip(c,x,y,6*r,u*8+j);
    else starlet(c,x,y,9*r);
    sparkle(c,x+7,y+10,3.5*r,'#fff4b9');
   }
   c.restore();
  }
  return;
 }
 for(const side of [-1,1])for(let n=0;n<6;n++){
  const phase=n*tau/6,r=Math.max(4,reach*.30),x=side*reach*.64+Math.cos(phase)*r,y=-22+Math.sin(phase)*r*.7;
  sparkle(c,x,y,7*(1-p)+1,'#fff5d3');
 }
 ellipse(c,0,-22,Math.max(3,reach*.88),Math.max(3,reach*.25),null,'#f8c286',2.4);
}

function specialMotif(c,id,t=0){
 if(id==='dujjonku'){
  ellipse(c,-4,1,29,27,'#75503e','#52372e',2.5);ellipse(c,3,1,22,21,'#a37857','#593e33',1.5);
  ellipse(c,8,1,17,17,'#73a45a','#4d6f42',1.6);
  for(let j=0;j<12;j++){const a=j*tau/12;line(c,j%3?'#d5b36a':'#a9c574',1.6,b=>{b.moveTo(8+Math.cos(a)*4,1+Math.sin(a)*4);b.lineTo(8+Math.cos(a)*14,1+Math.sin(a)*14);});}
  ellipse(c,-20,-12,8,4,'#b78b6c88');
 }else if(id==='spring-bibimbap'){
  shape(c,'#c5835e','#765a47',b=>{b.moveTo(-31,4);b.quadraticCurveTo(-29,28,0,28);b.quadraticCurveTo(29,28,31,4);},2);
  ellipse(c,0,3,31,13,'#fff8e5','#795f4b',2);
  for(const [x,y,a] of [[-19,1,-.4],[-11,-5,.5],[1,-6,-.4],[14,-4,.55],[22,3,-.3]]){
   c.save();c.translate(x,y);c.rotate(a);ellipse(c,0,0,10,5,'#79ad55','#4f7c44',1);line(c,'#c2d881',1,b=>{b.moveTo(-7,0);b.lineTo(6,0);});c.restore();
  }
  ellipse(c,3,4,9,8,'#fff4df');ellipse(c,3,4,5,5,'#f0bd4f');ellipse(c,-18,10,4,2,'#bf5c49');
 }else if(id==='bukangi'){
  shape(c,'#8da4ac','#566f78',b=>{b.moveTo(-37,-1);b.quadraticCurveTo(-14,-17,12,-14);b.lineTo(29,-6);b.lineTo(39,-22);b.lineTo(39,14);b.lineTo(27,6);b.quadraticCurveTo(-4,21,-37,-1);},2);
  shape(c,'#6d8791','#566f78',b=>{b.moveTo(-9,-12);b.lineTo(0,-31);b.lineTo(10,-13);});
  shape(c,'#eef1e9',null,b=>{b.moveTo(-30,5);b.quadraticCurveTo(0,22,26,5);b.quadraticCurveTo(0,14,-30,5);});
  ellipse(c,-23,-4,2.3,2.3,'#2f4651');for(let j=0;j<3;j++)line(c,'#536d76',1.2,b=>{b.moveTo(3+j*4,0);b.lineTo(0+j*4,5);});
 }else if(id==='fruit-mochi'){
  ellipse(c,-12,5,19,20,'#f5f0e8','#c0b3aa',2);ellipse(c,13,2,21,22,'#f7f0e8','#c0b3aa',2);
  ellipse(c,14,2,15,16,'#65443a');ellipse(c,15,0,11,13,'#df5961');
  for(const [x,y] of [[10,-8],[18,-6],[12,1],[19,5]])ellipse(c,x,y,1.1,1.4,'#ffe5b7');
  ellipse(c,-18,-5,6,3,'#fffaf0aa');
 }else if(id==='pizza-sulgi'){
  rounded(c,-30,-22,60,43,8,'#fff3dc','#b79679',2.3);
  rounded(c,-27,-21,54,31,6,'#d46d54');
  shape(c,'#f8e6a2',null,b=>{b.moveTo(-25,-16);b.quadraticCurveTo(-4,-24,27,-15);b.lineTo(26,6);b.quadraticCurveTo(3,12,-25,5);});
  for(const [x,y] of [[-13,-10],[12,-7],[1,2]])ellipse(c,x,y,6,5,'#bf654c','#a14e40',1);
  for(const [x,y] of [[-21,0],[21,2],[-3,-15]])ellipse(c,x,y,4,2.5,'#78a46c');
  line(c,'#f8e7a9',3,b=>{b.moveTo(8,11);b.quadraticCurveTo(13,23,9,28);b.moveTo(17,10);b.lineTo(21,24);});
 }else if(id==='meringue-roll'){
  rounded(c,-30,-18,57,37,16,'#f5e2c3','#b69f87',2);
  for(const x of [-20,-9,2])line(c,'#fffaf0',2,b=>{b.moveTo(x,-15);b.quadraticCurveTo(x+4,-3,x,15);});
  ellipse(c,25,0,14,18,'#fff7e9','#b69f87',2);
  ellipse(c,25,0,8,10,'#e8a5ae');ellipse(c,25,1,4,5,'#fff9ef');
  for(const x of [-17,-5,8])ellipse(c,x,-19,3,2,'#caa985');
 }else if(id==='godiva-crepe'){
  shape(c,'#7a4d3f','#53382f',b=>{b.moveTo(-30,-23);b.quadraticCurveTo(0,-38,30,-23);b.lineTo(12,27);b.quadraticCurveTo(0,34,-12,27);b.lineTo(-30,-23);},2);
  ellipse(c,0,-20,25,10,'#fff2df','#8e6752',2);
  for(const x of [-16,0,16]){ellipse(c,x,-25,7,9,'#d85b65','#a4424e',1);ellipse(c,x,-31,3,2,'#79aa68');}
  line(c,'#5a342c',3,b=>{b.moveTo(-21,-17);b.quadraticCurveTo(0,-9,20,-18);});
 }
 if(id!=='wax-ball'&&t)for(const [x,y] of [[-39,-23],[39,18]])sparkle(c,x,y,3+Math.sin(t/280+x)*1.2,'#fff4ba');
}
function leopardSpot(c,x,y,r){
 ellipse(c,x,y,r,r*.83,'#4b392c');
 ellipse(c,x+.35,y-.2,r*.57,r*.49,'#b88b51');
 ellipse(c,x-r*.32,y-r*.28,r*.22,r*.15,'#e8c884');
}
const bagTrim={'green-bag':'#315e52','cloud-bag':'#456991','orange-satchel':'#923e35','astral-bag':'#553c84'};
function wornBag(c,id){
 // Anchor the crossbody strap to the torso. The collar, chin and hands go on top.
 c.save();
 c.beginPath();c.ellipse(1,-15,18,14,0,0,tau);c.clip();
 const strap=b=>{b.moveTo(15,-22);b.quadraticCurveTo(9,-12,-10,-10)};
 line(c,bagTrim[id],2.8,strap);line(c,'#ffda98',1.15,strap);
 c.restore();
 c.save();c.translate(-12.7,-10.3);c.rotate(-.075);
 const scale=id==='astral-bag'?.169:.181;
 c.scale(scale,scale);itemArt(c,id,true);c.restore();
}
function momo(c,x,y,a){
 const riding=typeof mountArt==='function'&&!!a.equipped?.mount;
 if(riding){
  y-=mountArt(c,x,y,a);
  a={...a,walk:false,grounded:true,pose:undefined};
 }
 const gait=a.walk&&a.grounded?Math.sin(a.time/66):0;
 const attacking=a.attackPhase>0,blossom=a.pose==='blossom'&&!attacking;
 const bob=riding?0:a.grounded?(a.walk?Math.abs(gait)*-2.6:Math.sin(a.time/310)*.85):0;
 const earBend=a.grounded?(a.walk?gait*.1:Math.sin(a.time/410)*.035):Math.min(.32,Math.max(-.27,a.vy*.024))+.07;
 if(!a.equipped?.mount)ellipse(c,x,a.grounded?y-1:y+4,19,4,'#385e4d38');
 c.save();c.translate(x,y+bob-(a.pose==='jump'?14:0)+(a.pose==='sit'?5:0));if(a.face<0)c.scale(-1,1);
 if(a.hurt&&a.hurt%12>7)c.globalAlpha=.53;
 const animal=a.animal||'rabbit';
 const fur={rabbit:'#fff2d9',tiger:'#efb36c',lion:'#eac188',fox:'#e8a37c',bear:'#bfa38b',cat:'#d5c6dc'}[animal];
 const coat={outfit:{'panda-suit':'#353649',tux:'#363853','astral-cloak':'#553c84','jungle-tunic':fur,'cowboy-vest':'#bd7148','blue-coat':'#80b9dd','pink-coat':'#edaab9','mint-coat':'#9fd8b4','purple-cape':'#b8a0d8','sunny-vest':'#f1cb77','coral-coat':'#ef9984','sky-overalls':'#87bfe2','penguin-pajamas':'#344f60','leopard-dress':'#dcae58','trench-coat':'#c5a47e','dino-suit':'#7fba91','cloud-hoodie':'#b9d9e8'}}.outfit[a.equipped?.outfit]||'#91bf86';
 const hooded=['panda-hat','bowler','astral-hat','cowboy-hat','yellow-hat','blue-cap','straw-hat','penguin-hat','dino-hood','photo-bunny'].includes(a.equipped?.head);
 const crowned=a.equipped?.head==='moon-crown';
 if(crowned){c.save();c.scale(.73,1);}
 if(hooded&&animal!=='lion'){}else if(animal==='rabbit')ears(c,earBend,fur);
 else if(animal==='lion')ellipse(c,1,hooded?-32:-35,30,hooded?23:27,'#b58157',ink,2);
 else for(const dx of [-16,16]){
  if(animal==='fox'||animal==='cat'||animal==='tiger')shape(c,fur,ink,b=>{b.moveTo(dx-9,-43);b.lineTo(dx,-62);b.lineTo(dx+9,-43);});
  else ellipse(c,dx,-49,9,9,fur,ink);
 }
 if(crowned)c.restore();
 const pandaSuit=a.equipped?.outfit==='panda-suit';
 const arm=pandaSuit?'#403e4c':fur;
 if(!blossom&&!pandaSuit)ellipse(c,-18,-17,9,8,fur,ink,1.9);
 const feet=a.equipped?.feet||(a.equipped?.accessory==='ugly-boots'?'ugly-boots':null);
 if(!feet&&!riding){
 ellipse(c,-9+gait*5,-3-(a.pose==='sit'?0:a.grounded?Math.max(-gait,0)*4:3),8,5,fur,ink,2);
 ellipse(c,10-gait*5,-3-(a.pose==='sit'?0:a.grounded?Math.max(gait,0)*4:4),8,5,fur,ink,2);
 }
 if(a.equipped?.outfit==='purple-cape')shape(c,'#a791d0','#71628e',b=>{b.moveTo(-12,-28);b.lineTo(16,-28);b.quadraticCurveTo(25,-17,23,-3);b.quadraticCurveTo(3,1,-22,-3);},1.6);
 ellipse(c,1,-15,19,15,coat,ink,2.1);
 const outfit=a.equipped?.outfit;
 if(outfit){
  c.save();c.beginPath();c.ellipse(1,-15,18,14,0,0,tau);c.clip();
  c.translate(1,-16);c.scale(.47,.38);typeof couture==='function'?couture(c,outfit,true):itemArt(c,outfit);c.restore();
  if(typeof couture!=='function'&&outfit==='sunny-vest'){
    line(c,'#aa7a4a',1.1,b=>{b.moveTo(1,-25);b.lineTo(1,-3);b.moveTo(-14,-17);b.quadraticCurveTo(-17,-10,-13,-5);b.moveTo(15,-17);b.quadraticCurveTo(17,-10,14,-5);});
    for(const yy of [-17,-12,-7])ellipse(c,2.6,yy,1.15,1.15,'#fff4c7','#ab844f',.65);
  }
 }
 if(riding){
  ellipse(c,-4,-1,7,8,coat,ink,1.6,-.4);
  if(feet)shoe(c,feet,-1,6,1);
  else ellipse(c,-1,6,8,5,fur,ink,1.7,.08);
  line(c,'#936344',2,b=>{b.moveTo(-10,1);b.quadraticCurveTo(-7,19,8,8);});
 }else if(feet){
  for(const [side,dx] of [[-1,-9],[1,10]]){
   const lift=a.pose==='sit'?0:a.grounded?Math.max(side*gait,0)*4:4;
   shoe(c,feet,dx-side*gait*5,-3-lift,side);
  }
 }
 const bag=a.equipped?.bag||(Object.hasOwn(bagTrim,a.equipped?.accessory)?a.equipped.accessory:null);
 if(bag&&Object.hasOwn(bagTrim,bag))wornBag(c,bag);
 else if(!outfit&&!a.equipped?.accessory){
  line(c,'#996f53',2.6,b=>{b.moveTo(-15,-23);b.quadraticCurveTo(-3,-13,4,-10);});
  rounded(c,-18,-17,12,11,4,'#dfa974','#996f53',1.4);
 }
 if(a.equipped?.keyring&&typeof toyArt!=='undefined')toyArt.wear(c,a,gait);
 // Let the chin and paws occlude the ends of the collar.
 const neck=a.equipped?.accessory;
 if(['heart-necklace','pearl-necklace','scarf-charm','cowboy-scarf'].includes(neck)){
  c.save();c.translate(1,-15);
  c.beginPath();c.ellipse(0,0,19,15,0,0,tau);c.clip();
  neckwear(c,neck);c.restore();
 }
 if(!blossom&&pandaSuit){
  for(const side of [-1,1]){
   c.save();c.translate(1,0);c.scale(side,1);
   ellipse(c,16,-14,6.7,9.2,arm,'#383343',1.5,.36);
   ellipse(c,17,-10,2.8,1.7,'#696473',null,0,-.5);
   c.restore();
  }
 }else if(!blossom)ellipse(c,18,-18,5.7,7,fur,ink,1.7,.42);
 ellipse(c,1,-34,25,19,fur,ink,2.25);ellipse(c,-8,-44,11,3,'#fffaf0aa');
 if(animal==='tiger')for(const dx of [-14,0,14])line(c,'#9a654b',2.5,b=>{b.moveTo(dx,-52);b.lineTo(dx+2,-46);});
 if(animal==='fox')ellipse(c,2,-25,15,7,'#fff3df');
 if(animal==='cat')for(const side of [-1,1])line(c,'#776477',1.3,b=>{b.moveTo(side*10,-30);b.lineTo(side*23,-33);});
 ellipse(c,-12,-31,5,3,'#efb1a1');ellipse(c,16,-31,5,3,'#efb1a1');
 const blink=a.time%4400>4250;
 for(const dx of [-7,10]){
  if(attacking){
   const focus=Math.sin(Math.PI*a.attackPhase);
   ellipse(c,dx+1.2,-36.5,2.15,2.95-focus*.4,'#503f39');
   ellipse(c,dx+1.8,-37.5,.78,.83,'#fffbea');
   line(c,'#866653',1.25,b=>{b.moveTo(dx-2,-41.5);b.quadraticCurveTo(dx,-43,dx+2,-41.5+(dx<0?.7:-.7)*focus);});
  }
  else if(a.expression==='wink'&&dx===10)line(c,'#554739',2,b=>{b.moveTo(dx-3,-36);b.quadraticCurveTo(dx,-33,dx+4,-36);});
  else if(['munch','puff','yummy'].includes(a.expression))line(c,'#554739',2,b=>{b.moveTo(dx-3,-35);b.quadraticCurveTo(dx,-40,dx+3,-35);});
  else if(a.expression==='sleepy')line(c,'#554739',2,b=>{b.moveTo(dx-3,-36);b.quadraticCurveTo(dx,-34,dx+4,-36);});
  else if(blink)line(c,'#554739',1.8,b=>{b.moveTo(dx-2,-36);b.lineTo(dx+2,-36);});
  else ellipse(c,dx,-36.5,1.7,2.7,'#554739');
 }
 if(attacking){
  shape(c,'#915250','#704b42',b=>{b.moveTo(-1,-32);b.quadraticCurveTo(3,-31,7,-32);b.bezierCurveTo(6,-25,0,-25,-1,-32);},1.25);
  ellipse(c,3,-28.5,1.8,.85,'#f8a398');
 }else if(a.expression==='bite'||a.expression==='taste'){
  const open=a.expression==='bite';
  ellipse(c,2,-30,open?5:3,open?4.8:2.6,'#843e40','#674438',1.1);
  ellipse(c,2,open?-27.8:-29,open?3.3:1.8,open?1.7:1,'#ff9993');
 }else if(a.expression==='puff'||a.expression==='munch'){
  const puff=a.expression==='puff';
  for(const x of [-12,16])ellipse(c,x,-30,puff?6:5,puff?4:3,'#fa9e93');
  if(puff)line(c,'#714336',1.8,b=>{b.moveTo(-2,-31);b.quadraticCurveTo(0,-28,2,-31);b.quadraticCurveTo(4,-28,6,-31);});
  else ellipse(c,2,-30,2.3,1.8,'#894742');
 }else if(a.expression==='yummy'){
  shape(c,'#8c4040','#674438',b=>{b.moveTo(-4,-32);b.quadraticCurveTo(2,-31,8,-32);b.bezierCurveTo(7,-23,-3,-23,-4,-32);},1.2);
  ellipse(c,2,-27.6,3,1.3,'#ff9993');
 }else if(a.expression==='surprise')ellipse(c,2,-30,3.5,4,'#80564e');
 else if(a.expression==='grin'){ellipse(c,2,-31,7,3.8,'#9b5d5c');line(c,'#fff9e8',2,b=>{b.moveTo(-3,-33);b.lineTo(7,-33);});}
 else line(c,'#725a49',1.55,b=>{b.moveTo(0,-32);b.quadraticCurveTo(2,-29,5,-32);});
 if(!attacking&&a.pose==='wave'){
  line(c,arm,8,b=>{b.moveTo(17,-19);b.lineTo(22,-44);});
  ellipse(c,22,-45,5,5,arm,ink,1.5);
 }
 for(const accessory of [a.equipped?.accessory,a.equipped?.glasses]){
  const fits={
   'round-specs':[2,-36,.41],'astral-specs':[2,-36,.41],
   'star-glasses':[1.5,-36,.39],'narrow-shades':[1.5,-36,.39],'heart-shades':[1.5,-36,.39],'photo-mustache':[2,-31,.19],
  };
  if(fits[accessory]){
   const [x,y,scale]=fits[accessory];
   c.save();c.translate(x,y);c.scale(scale,scale);itemArt(c,accessory);c.restore();
  }
 }
 if(neck==='bow-tie'||neck==='astral-pin'){
  c.save();c.translate(1,-13);c.scale(neck==='bow-tie'?.2:.16,.17);itemArt(c,neck);c.restore();
 }
 const head=a.equipped?.head;
 if(head){
  const fits={'panda-hat':[1,-52,.595,.46],bowler:[1,-53,.61,.48],'astral-hat':[1,-53,.6,.47],'cowboy-hat':[1,-54,0.61,0.42],'red-bow':[-13,-49,.28],'star-clip':[-15,-48,.21],'flower-pin':[-14,-48,.22],'yellow-hat':[1,-54,0.6,0.42],'blue-cap':[1,-53,0.63,0.45],'straw-hat':[1,-54,0.62,0.42],'moon-crown':[0,-54,.55,.36],'dino-hood':[1,-54,0.59,0.43],'penguin-hat':[1,-54,0.59,0.47],'butterfly-headband':[1,-52,.56],'photo-bunny':[1,-52,.56]};
  if(fits[head]){
   const [x,y,k,h=k]=fits[head];c.save();c.translate(x,y);c.scale(k,h);
   if(typeof couture!=='function'||!couture(c,head,true))itemArt(c,head,true);
   c.restore();
  }
 }
 if(blossom){
  for(const side of [-1,1]){
   c.save();c.translate(1,0);c.scale(side,1);
   shape(c,arm,ink,b=>{
    b.moveTo(13,-11);b.bezierCurveTo(23,-7,25,-17,20,-24);
    b.bezierCurveTo(17,-32,5,-28,8,-22);
    b.quadraticCurveTo(9,-18,13,-11);
   },1.6);
   ellipse(c,14,-22,3.3,2.1,'#efafa4',null,0,-.3);
   shape(c,'#ff96a7','#be627b',b=>{
    b.moveTo(32,-34);b.bezierCurveTo(19,-40,28,-48,31,-42);
    b.bezierCurveTo(35,-49,42,-42,32,-34);
   },1.1);
   c.restore();
  }
 }
 const weapon=a.equipped?.weapon;
 if(weapon||attacking){
  const swing=attacking?Math.sin(Math.PI*a.attackPhase):0;
  c.save();
  // Mounts face toward the local positive x side. Put an equipped weapon in the rear hand;
  // the rider's face transform mirrors this naturally in both travel directions.
  if(riding&&weapon)c.scale(-1,1);
  c.translate(blossom?32:23+swing*4,blossom?-6:-17-swing*3);c.rotate(blossom?.58:.55+swing*(riding&&weapon ? .55 : .96));
  if(weapon){c.save();const loaf=weapon==='choco-baguette';c.scale(loaf?.49:.43,loaf?.49:.43);c.translate(0,loaf?-35:-27);weaponArt(c,weapon);c.restore();}
  else sparkle(c,7,-19,8,'#ffe39b');
  if(!blossom)ellipse(c,0,0,5,5,arm,ink,1.35);c.restore();
 }
 if(a.equipped?.charm){
  const shark=a.equipped.charm==='bukangi';c.save();c.translate(shark?Math.sin(a.time/480)*22:0,-105+Math.sin(a.time/320)*2);
  c.scale(shark&&Math.sin(a.time/550)<0?-.43:.43,.43);if(a.equipped.charm==='enter-key')keycap(c,a.time);else if(cafeCharms.has(a.equipped.charm))cafeCharm(c,a.equipped.charm,a.time);else itemArt(c,a.equipped.charm);c.restore();
 }
 c.restore();
}
const npcLooks=[
 {fur:'#f1bb8e',vest:'#70a793',cap:'#719a80',eye:'#5d4638'},
 {fur:'#f9ddba',vest:'#a794c7',cap:'#e38c81',eye:'#5d4638'},
 {fur:'#dcc6ea',vest:'#a098d5',cap:'#a098d5',eye:'#55476b'},
 {fur:'#fff2d2',vest:'#79aeb1',cap:'#8fc6cf',eye:'#564a3c'},
 {fur:'#f0cfa4',vest:'#d9a46d',cap:'#e9c488',eye:'#5d4638'},
 {fur:'#d7e8cc',vest:'#84b9a4',cap:'#8dc2ad',eye:'#4d6558'}
];
function resident(c,x,y,i,t){
 const style=['#427c89','#bc7146','#408474','#bb5567','#674c85','#507fb0','#c8783c','#38756f','#397493','#995739','#a3643f','#9a4061','#55824e','#207970','#3f7599','#55458d','#8a4281','#a477ae'][i];
 const p={...npcLooks[i%npcLooks.length],cap:style,vest:style};c.save();c.translate(x,y);ellipse(c,0,0,24,5,'#385e4d35');c.translate(0,Math.sin(t/550)*1.1);
 ellipse(c,-11,-45,9,10,p.fur,ink);ellipse(c,11,-45,9,10,p.fur,ink);
 ellipse(c,-9,-2,7,5,p.fur,ink);ellipse(c,10,-2,7,5,p.fur,ink);ellipse(c,0,-13,18,14,p.vest,ink);
 ellipse(c,0,-34,22,17,p.fur,ink,2.1);rounded(c,-10,-20,20,4,2,'#fff3cf99');ellipse(c,0,-11,3,3,'#f3d293',ink,.9);
 if(i===0){
  rounded(c,-24,-62,48,17,8,style,ink);ellipse(c,0,-46,24,4,style,ink);
  rounded(c,-9,-60,18,11,2,'#fff4cf',ink,1);
  line(c,style,1.3,b=>{b.moveTo(-8,-59);b.lineTo(0,-53);b.lineTo(8,-59)});
 }else if(i===1){
  shape(c,p.cap,ink,b=>{b.moveTo(-30,-45);b.quadraticCurveTo(-29,-66,0,-67);b.quadraticCurveTo(25,-66,30,-45);b.quadraticCurveTo(0,-40,-30,-45);});ellipse(c,-11,-55,5,3,'#ffefcf');ellipse(c,12,-53,6,2.8,'#ffefcf');
 }else if(i===2){
  shape(c,p.cap,ink,b=>{b.moveTo(-23,-44);b.quadraticCurveTo(-9,-53,2,-66);b.quadraticCurveTo(16,-61,24,-46);});sparkle(c,6,-56,4,'#fff2bc');
 }else{
  ellipse(c,1,-48,25,5,p.cap,ink);rounded(c,-15,-58,30,11,6,p.cap,ink);if(i===0)rounded(c,-5,-56,10,6,2,'#ffe2a2');if(i===3)line(c,'#f4faf0',2,b=>{b.moveTo(-10,-53);b.lineTo(11,-53);});
 }
 if(i===1){
  rounded(c,-12,-19,24,15,5,'#ebba76',ink,1.4);rounded(c,-9,-16,18,5,2,style);
  for(let j=0;j<3;j++)rounded(c,12+j*2,-13-j*6,16,6,2,['#87b9d8','#eb9968','#ffdc7a'][j],ink,1);
 }
 if(i===2){
  rounded(c,17,-41,14,36,6,'#354351',ink,1.5);
  ['#ff7268','#ffe682','#7ce4a9'].forEach((col,j)=>ellipse(c,24,-34+j*11,4,4,col));
 }
 if(i===3){
  for(let j=-1;j<2;j++)ellipse(c,j*12,-57-Math.cos(j)*5,10,8,'#fff9eb',ink,1.4);
  rounded(c,-19,-56,38,11,4,'#fff8e5',ink,1.5);
  ellipse(c,24,-22,5,8,'#ddaa63',ink,1.5);rounded(c,22,-17,4,14,2,'#ddaa63',ink,1);
 }
 if(i===4||i===7||i===8){
  for(const d of [-1,1])ellipse(c,9*d,-35,8,7,i===7?'#423844':null,ink,1.8);
  if(i===7)for(const d of [-1,1])ellipse(c,9*d,-37,2,2,'white');
  if(i===4)for(const d of [-1,1])rounded(c,d*9-9,-18,18,13,3,'#ffdf9e',ink,1.4);
  if(i===7)for(let n=0;n<3;n++)rounded(c,11+n*6,-11-5*n,5,8+5*n,1,['#f99584','#89bbee','#ffdf77'][n],ink,1);
  if(i===8){rounded(c,-17,-19,34,16,5,'#f2fff7',ink,1);rounded(c,-4,-18,8,14,2,style);ellipse(c,0,-64,4,4,'#95fcdc',ink,1)}
 }
 if(i===5){
  ellipse(c,0,-51,23,13,'#f6b941',ink);rounded(c,-26,-47,52,5,2,'#ffdf7e',ink);
  line(c,'#57637b',5,b=>{b.moveTo(17,-6);b.lineTo(26,-24)});ellipse(c,27,-24,6,6,'#b7cdd5',ink);
 }
 if(i===6){
  for(const d of [-1,1])ellipse(c,d*11,-50,8,7,'#7dd3d8',ink);
  for(let j=0;j<6;j++){c.save();c.translate(18,-14);c.rotate(j*Math.PI/3);rounded(c,-3,-12,6,10,1,'#eeb966',ink,1);c.restore()}
  ellipse(c,18,-14,7,7,'#ffe58d',ink);ellipse(c,18,-14,3,3,style);
 }
 if(i===9){
  ellipse(c,0,-52,20,10,'#d29765',ink);ellipse(c,7,-46,20,4,'#edb177',ink);
  line(c,ink,5,b=>{b.moveTo(17,-21);b.lineTo(25,-9)});ellipse(c,13,-28,10,10,'#ceffff85',ink,2.4);ellipse(c,16,-32,2,2,'white');
 }
 if(i===17){ellipse(c,0,-54,23,10,style,ink,1.6);ellipse(c,8,-58,3,3,'#ffd577');for(let n=0;n<3;n++)rounded(c,-13+n*9,-8-(n+1)*4,7,(n+1)*4,1,['#e991a1','#76baad','#eab762'][n],ink,1);}
 if(i>=10&&i<17){
  const j=i-10;
  for(const d of [-1,1])ellipse(c,d*12,-56,10,7,['#fff6d8','#faba89','#97cc76','#75c899','#99dcfa','#fff','#f1bde6'][j],ink,1.4,d*.4);
  rounded(c,-18,-19,36,16,5,'#fff5d3',ink,1.4);c.fillStyle=style;c.font='bold 12px monospace';c.textAlign='center';c.fillText(['빵','%','if','RF','K','F1','CV'][j],0,-7);
  if(j>=5)for(const d of [-1,1])ellipse(c,8*d,-35,7,6,null,ink,1.5);
 }
 for(const xx of [-7,7])ellipse(c,xx,-35,1.8,2.2,p.eye);
 ellipse(c,-13,-29,3.7,2,'#e9978b');ellipse(c,13,-29,3.7,2,'#e9978b');
 line(c,p.eye,1.5,b=>{b.moveTo(-3,-30);b.quadraticCurveTo(0,-27,3,-30);});
 c.restore();
}
function slime(c,x,y,i,t,n){
 const bob=Math.sin(t/145+x*.015)*2.5, palette=['#9fdca6','#ffd89c','#7ad9ee','#ffa5d9','#caa4ff','#effaff','#ffb45f','#a7a6ff','#79d3c6','#f9ad8e','#fac685','#f59bae','#a4df72','#80d8ce','#82caff','#c8aafa','#f4a2d2'];
 ellipse(c,x,y+1,22,5,'#405c4e30');
 c.save();c.translate(x,y);
 c.scale(1-.05*(n%3),.9+.05*(n%3));
 const edge='#574769',bobY=-26-bob;
 if(i===0){blade(c,-5,bobY,13);blade(c,6,bobY-2,9);}
 if(i===2||i===6)for(const d of [-1,1])ellipse(c,21*d,-10,9,5,palette[i],edge,1.6,d*.55);
 if(i===3||i===4)for(const d of [-1,1])ellipse(c,15*d,-23,6,11,palette[i],edge,1.5,d*.5);
 shape(c,palette[i],'#5b7d69',b=>{b.moveTo(-22,-3);b.bezierCurveTo(-25,-14,-13,-28-bob,0,-29-bob);b.bezierCurveTo(13,-29-bob,22,-17,23,-5);b.quadraticCurveTo(17,2,0,1);b.quadraticCurveTo(-17,2,-22,-3);},2);
 ellipse(c,-8,-22-bob,6,2.6,'#ffffedb0');ellipse(c,-7,-13,2,2.7,'#47594e');ellipse(c,7,-13,2,2.7,'#47594e');
 ellipse(c,-12,-8,3.6,1.9,'#f3ac9f');ellipse(c,12,-8,3.6,1.9,'#f3ac9f');line(c,'#47594e',1.5,b=>{b.moveTo(-2,-10);b.quadraticCurveTo(0,-7,2,-10);});
 if(i===1){ellipse(c,0,bobY,22,9,'#ec7661',edge,2);for(const dx of [-12,0,12])ellipse(c,dx,bobY-2,3,2,'#fff5dd');}
 if(i===3){ellipse(c,3,bobY+4,4,3,edge);rounded(c,5,bobY-5,2,9,1,edge);}
 if(i===4)sparkle(c,0,-22,6,'#ffffaf');
 if(i===5){rounded(c,-13,bobY-5,26,9,4,'#ec8192',edge);ellipse(c,0,bobY-7,4,4,'white',edge);}
 if(i===6)ellipse(c,0,-9,3,2,'#f78753',edge);
 if(i===7)ellipse(c,0,-22,27,5,null,'#ffdb86',2.6,-.18);
 c.restore();
}
function trinket(c,x,y,i,t){
 const f=y+Math.sin(t/210+x*.05)*4;
 ellipse(c,x,f,18,18,'#fff6bb45');
 c.save();c.translate(x,f);c.rotate(Math.sin(t/560+x)*.11);
 switch(i){
 case 0:rounded(c,-12,-8,24,16,4,'#fff2cd','#ad8a62');line(c,'#c78e75',1.7,b=>{b.moveTo(-9,-5);b.lineTo(0,1);b.lineTo(9,-5);});ellipse(c,0,1,2.2,2.2,'#e78b82');break;
 case 1:case 3:shape(c,i===1?'#ffd6bc':'#b9e3d4','#778d72',b=>{b.moveTo(-12,-9);b.lineTo(4,-9);b.lineTo(12,-2);b.lineTo(10,9);b.lineTo(-11,9);});ellipse(c,6,-1,2,2,'#fff7d8');line(c,'#a68568',1.25,b=>{b.moveTo(-7,0);b.lineTo(1,0);b.moveTo(-7,4);b.lineTo(2,4);});break;
 case 2:crystal(c,0,11,24,'#dbc2ef');break;
 default:rounded(c,-9,-11,18,22,3,'#fff1c7','#b69465');line(c,'#be8666',1.3,b=>{b.moveTo(-4,-5);b.lineTo(4,-5);b.moveTo(-4,0);b.lineTo(4,0);b.moveTo(-4,5);b.lineTo(2,5);});
 }
 c.restore();sparkle(c,x+13,f-12,3.7,'#fffbe6');
}
function portal(c,x,y,on,t,bonus=""){
 ellipse(c,x,y+1,39,8,'#4e6b5531');
 if(bonus==='crown'){
  rounded(c,x-20,y-32,40,33,[9,9,5,5],'#b7a3ce','#74678d');
  rounded(c,x-26,y-37,52,11,5,'#dac5e5','#8b769f');
  const bob=on?Math.sin(t/220)*2:0;
  c.save();c.translate(x,y-54+bob);
  shape(c,on?'#ffda78':'#e0c596','#aa8153',b=>{b.moveTo(-17,-11);b.lineTo(-9,-6);b.lineTo(0,-16);b.lineTo(9,-6);b.lineTo(17,-11);b.lineTo(13,8);b.quadraticCurveTo(0,12,-13,8);});
  ellipse(c,0,3,3.8,3.8,'#e196a9');if(on)sparkle(c,21,-14,4.2,'#fff4be');c.restore();return;
 }
 if(bonus==='flag'){
  rounded(c,x-9,y-81,5,80,2.5,'#9d8066','#755e48');
  shape(c,'#e9ac8c','#ad7963',b=>{b.moveTo(x-4,y-80);b.quadraticCurveTo(x+11,y-89,x+30,y-76);b.lineTo(x+22,y-55);b.quadraticCurveTo(x+8,y-63,x-4,y-55);});sparkle(c,x+12,y-71,7,'#fff3be');
  return;
 }
 const light=on?'#c5f3c2':'#bbbbb0';
 const g=c.createLinearGradient(x-26,y-80,x+23,y-3);g.addColorStop(0,on?'#ffe9aa':'#d8d8c8');g.addColorStop(1,on?'#a5d9c9':'#8d9a91');
 rounded(c,x-32,y-88,64,89,[33,33,12,12],'#9eae8b','#617961',2.4);
 rounded(c,x-24,y-79,48,78,[25,25,9,9],g,'#74836b',1.6);
 if(on){for(let s=0;s<5;s++){const dy=(t*.026+s*14)%62;sparkle(c,x-15+(s*9)%31,y-9-dy,3.6,light);}line(c,'#fff8c9cc',2,b=>{b.moveTo(x-17,y-49);b.quadraticCurveTo(x,y-64,x+14,y-54);});}
 else {rounded(c,x-6,y-39,12,10,3,'#a58663','#796753');line(c,'#796753',1.8,b=>{b.arc(x,y-38,4,Math.PI,0);});}
}
function computerBoard(c,x,y,t){
 c.save();c.translate(x,y);rounded(c,-33,-75,66,58,9,'#eddfb9','#8a7862',2);
 rounded(c,-26,-68,52,39,5,'#8cc7c8','#628b88',2);
 rounded(c,-15,-56,30,12,4,'#fff2d5');ellipse(c,-6,-50,2,2,'#4a6860');ellipse(c,7,-50,2,2,'#4a6860');
 line(c,'#4a6860',1.5,b=>{b.moveTo(-3,-45);b.quadraticCurveTo(1,-42,5,-45);});
 rounded(c,-6,-17,12,14,3,'#b9a084');rounded(c,-25,-5,50,8,4,'#c6aa8b');
 sparkle(c,31,-76+Math.sin(t/280)*2,5,'#ffebac');c.restore();
}
function townStation(c,x,y,kind,t){
 c.save();c.translate(x,y);
 if(kind==='omok'){
  rounded(c,-35,-82,70,70,12,'#e4d3a3','#8e775b',2);
  rounded(c,-29,-76,58,55,7,'#f7ead0','#9d8263',1.5);
  for(const d of [-14,0,14])line(c,'#bda57d',1.4,b=>{b.moveTo(d,-72);b.lineTo(d,-26);b.moveTo(-25,-49+d);b.lineTo(25,-49+d);});
  for(const [dx,dy,col] of [[-14,-63,'#3f4f55'],[0,-49,'#fff9e8'],[14,-35,'#3f4f55']])ellipse(c,dx,dy,6,6,col,'#816d58',1.5);
  rounded(c,-6,-12,12,13,3,'#9e8363');rounded(c,-25,-4,50,7,3,'#c9aa7e');
 }else if(kind==='ranking'){
  c.translate(0,15+Math.sin(t/400)*2);
  shape(c,'#f4d379','#a37a46',b=>{b.moveTo(-19,-68);b.lineTo(19,-68);b.lineTo(14,-46);b.quadraticCurveTo(0,-31,-14,-46);});
  for(const dx of [-22,22])line(c,'#bd9253',4,b=>{b.arc(dx,-61,9,dx<0?Math.PI*.5:-Math.PI*.5,dx<0?Math.PI*1.6:Math.PI*.5);});
  rounded(c,-4,-39,8,12,3,'#c9a366');rounded(c,-15,-27,30,6,2,'#c9a366');
  c.font='bold 17px system-ui';c.textAlign='center';c.fillStyle='#8b6143';c.fillText('1',0,-49);
  sparkle(c,30,-79+Math.sin(t/300)*3,5,'#ffe69c');
 }else{
  rounded(c,-41,-104,82,99,13,'#f6d2dc','#9b7690',2.5);
  rounded(c,-34,-95,68,48,5,'#fff9e9','#bc9ca6',2);
  for(const dx of [-19,19])for(const dy of [-83,-61])rounded(c,dx-15,dy-8,30,18,3,dy===-83?'#e4f0d8':'#f5e7d9');
  for(const dx of [-19,19])for(const dy of [-83,-61])ellipse(c,dx,dy-2,4,4,'#f0ab9b');
  rounded(c,-24,-40,48,20,5,'#fdf8e7','#b2909d');
  c.font='bold 10px system-ui';c.textAlign='center';c.fillStyle='#8a6178';c.fillText('PHOTO',0,-27);
  rounded(c,-5,-18,10,8,3,'#9d8491');ellipse(c,0,-14,2,2,'#f5e9cc');
 }
 c.restore();
}
function boss(c,x,y,hp,t,max=12,kind=0){
 const colors=[
  ['#b795d7','#885bad','#ecd1f6'],['#d7a773','#966c54','#f7d6a0'],
  ['#9fb9d9','#557b9c','#e5f2ef'],['#d892b4','#a45f86','#f6c4d4'],
  ['#87b9a8','#548b7c','#cae8d0'],['#c6b5dc','#8978a4','#f5e9fc'],
  ['#8fadbf','#587c8a','#cbebed'],['#99c9a1','#598a65','#e2f0b5']
 ];
 colors.push(['#55baaf','#346774','#d0fff2'],['#a892df','#65518e','#fff2cd']);
 if(kind>=10)colors[kind]=[landscapes[kind][2],landscapes[kind][4],landscapes[kind][5]];
 const [body,edge,light]=colors[kind]||colors[0],bob=Math.sin(t/360)*2;
 c.save();c.translate(x,y);ellipse(c,0,3,64,10,'#34554a42');c.save();c.translate(0,bob);
 for(const dx of [-33,33])ellipse(c,dx,-5,17,10,body,edge,2.6);
 for(const dx of [-51,51])ellipse(c,dx,-42,14,13,body,edge,2.4);
 if(kind===1||kind===3||kind===4||kind===6)rounded(c,-49,-127,98,117,24,body,edge,3.2);
 else if(kind===2)ellipse(c,0,-73,54,60,body,edge,3.2);
 else shape(c,body,edge,b=>{b.moveTo(-46,-8);b.bezierCurveTo(-66,-46,-52,-88,-35,-108);b.bezierCurveTo(-20,-139,24,-137,41,-103);b.bezierCurveTo(65,-77,62,-29,49,-12);b.quadraticCurveTo(29,1,17,-11);b.quadraticCurveTo(2,0,-14,-10);b.quadraticCurveTo(-29,1,-46,-8);},3.2);
 rounded(c,-35,-91,70,50,21,light,edge,1.75);
 const star='#f4ce83',paper='#fff1cd';
 if(kind===0){rounded(c,-30,-125,60,31,12,light,edge,2);c.fillStyle=edge;c.font='700 22px monospace';c.textAlign='center';c.fillText('; ;',0,-101);for(const x of [-39,39])sparkle(c,x,-133,7,star);}
 if(kind===1){for(const dx of [-24,24])rounded(c,dx-12,-132,24,26,7,star,edge,2);rounded(c,-43,-110,86,12,5,light,edge,2);rounded(c,-9,-112,18,16,4,paper,edge,2);}
 if(kind===2){for(let j=0;j<12;j++){const a=j*tau/12;ellipse(c,Math.cos(a)*47,-73+Math.sin(a)*53,2,2,edge);}line(c,edge,2.2,b=>{b.moveTo(0,-112);b.lineTo(0,-122);b.moveTo(0,-112);b.lineTo(12,-106);});}
 if(kind===3){rounded(c,-36,-123,72,28,10,paper,edge,2);c.font='700 18px monospace';c.textAlign='center';c.fillStyle=edge;c.fillText('None',0,-103);}
 if(kind===4){for(let n=0;n<3;n++)rounded(c,-24+n*14,-127-n*5,23,25,4,[star,light,'#b9dfdc'][n],edge,1.8);}
 if(kind===5){shape(c,'#fff8ed',edge,b=>{b.moveTo(-26,-130);b.lineTo(13,-135);b.lineTo(29,-121);b.lineTo(30,-101);b.lineTo(-28,-102);},2);line(c,edge,1.6,b=>{b.moveTo(13,-135);b.lineTo(13,-121);b.lineTo(29,-121);});c.fillStyle=edge;c.font='700 15px monospace';c.textAlign='center';c.fillText('I/O',0,-111);}
 if(kind===6){line(c,edge,3,b=>{b.moveTo(0,-126);b.lineTo(0,-140);});ellipse(c,0,-141,7,7,star,edge,2);for(const x of [-36,36])rounded(c,x-5,-109,10,9,3,star,edge,1.3);}
 if(kind===8){
  rounded(c,-38,-123,76,27,9,edge,edge);
  for(let j=-2;j<3;j++)rounded(c,j*12-4,-118,8,16,3,j===1?'#ffab80':light);
  for(let j=0;j<3;j++)ellipse(c,46+j*7,-97+(j*17+t/32)%55,4,7,'#90ecff',edge,1.6);
  rounded(c,-23,-34,46,19,6,paper,edge);c.fillStyle=edge;c.textAlign='center';c.font='bold 14px monospace';c.fillText('TEST',0,-20);
 }
 if(kind===9){
  for(let j=-1;j<=1;j++){
   const x=j*34,y=-127+Math.abs(j)*13;ellipse(c,x,y,16,15,j?star:light,edge,2);
   for(const d of [-1,1])ellipse(c,x+d*5,y-1,2,3,edge);
   ellipse(c,x,y+5,3,2,'#ef907d');
  }
  for(const d of [-1,1])ellipse(c,d*50,-68,13,22,light,edge,2);
 }
 if(kind===17){
  for(let n=0;n<5;n++){c.save();c.translate(-37+n*18,-112);c.rotate((n-2)*.18);rounded(c,-7,-31,14,37,4,['#ed8d9d','#f5c66a','#85c9a5','#82bce5','#af9add'][n],edge,1.7);shape(c,'#fff0ca',edge,b=>{b.moveTo(-7,-31);b.lineTo(0,-44);b.lineTo(7,-31);},1.4);c.restore();}
  rounded(c,-25,-35,50,21,7,paper,edge,1.5);for(let n=0;n<3;n++)rounded(c,-16+n*11,-20-(n+1)*4,7,(n+1)*4,2,['#e991a1','#76baad','#eab762'][n],null);
 }
 if(kind>=10&&kind<17){
  const j=kind-10;
  c.save();c.fillStyle=edge;c.font='bold 14px monospace';c.textAlign='center';
  rounded(c,-25,-35,50,20,8,paper,edge,1.5);c.fillText(['y=ax+b','0 | 1','if','vote','K','F1','CV'][j],0,-20);
  if(j===0){
   line(c,edge,6,b=>{b.moveTo(-44,-99);b.lineTo(43,-136)});
   for(const a of [-32,0,32])ellipse(c,a,-118-a*.42,6,6,star,edge,2);
  }else if(j===1){
   for(const d of [-1,1]){ellipse(c,25*d,-115,18,18,star,edge,2);c.fillStyle=edge;c.fillText(d<0?'0':'1',25*d,-110)}
   ellipse(c,0,-87,43,8,edge);
  }else if(j<4){
   for(let n=-1;n<=1;n++){const x=n*28,y=-115+Math.abs(n)*10;
    rounded(c,x-4,y,8,15,3,'#915d48',edge,1.5);
    if(j===2)ellipse(c,x,y-5,21,18,n?'#80bd73':'#add675',edge,2);
    else shape(c,n?'#419a77':'#85c784',edge,b=>{b.moveTo(x,y-28);b.lineTo(x-19,y+5);b.lineTo(x+19,y+5)},2);
   }
  }else if(j===4){
   for(let n=0;n<5;n++){const x=21*(n-2),y=-113+Math.abs(n-2)*10+4*Math.sin(n+t/300);
    ellipse(c,x,y,14,13,n<2?'#ffa69d':'#8ae0d6',edge,2);
    for(const dx of [-4,4])ellipse(c,x+dx,y,2,3,edge)}
  }else if(j===5){
   rounded(c,-28,-129,56,23,5,edge);rounded(c,-48,-135,96,9,4,edge);
   line(c,star,3,b=>{b.moveTo(40,-133);b.lineTo(40,-110)});
   for(const d of [-1,1])ellipse(c,d*15,-69,14,13,null,edge,2);
  }else{
   for(let n=-2;n<=2;n++){const y=-128+5*Math.abs(n);rounded(c,n*16-6,y,12,30,6,light,edge,2);ellipse(c,n*16,y+8+5*Math.sin(t/330+n),7,7,star,edge,2)}
  }
  c.restore();
 }
 if(kind<8){
  const label=[';','[ ]','∞','f(x)','import','except','self','NaN'][kind];
  rounded(c,-24,-36,48,21,7,light,edge,1.5);c.fillStyle=edge;c.font='bold 12px monospace';c.textAlign='center';c.fillText(label,0,-21);
 }
 if(kind===7){shape(c,star,edge,b=>{b.moveTo(-29,-112);b.lineTo(-33,-135);b.lineTo(-12,-124);b.lineTo(0,-146);b.lineTo(13,-124);b.lineTo(33,-135);b.lineTo(29,-112);},2.4);ellipse(c,0,-113,18,10,edge);ellipse(c,0,-113,23,5,null,paper,2,-.3);}
 for(const dx of [-14,14]){ellipse(c,dx,-69,4,5,edge);ellipse(c,dx-1,-71,1.3,1.3,'#fffdf6');ellipse(c,dx*1.6,-60,5,2.3,'#e9a7aa');}
 line(c,edge,2.2,b=>{b.moveTo(-5,-59);b.quadraticCurveTo(0,-52,5,-59);});
 c.restore();rounded(c,-43,-159,86,11,5,'#fff9e5','#725b83');const fill=80*Math.max(0,Math.min(1,hp/max));if(fill>0)rounded(c,-40,-156,fill,5,2,'#e99fbb');c.restore();
}
function tag(c,txt,x,y,emphasis=false){
 c.font='750 14px system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';const w=c.measureText(txt).width+22;
 rounded(c,x-w/2,y-11,w,23,11,'#39493bea','#fcf3d19c',1);c.fillStyle=emphasis?'#ffe8a1':'#f9f5e7';c.fillText(txt,x,y+1);
}
function namePlate(c,txt,x,y){
 if(!txt)return;
 const name=Array.from(txt).slice(0,12).join('');
 c.font='700 12px system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';
 const width=c.measureText(name).width+14;
 rounded(c,x-width/2,y-9,width,19,8,'#fff9e7e8','#739782',1);
 c.fillStyle='#285240';c.fillText(name,x,y+1);
}
function speechBubble(c,txt,x,y,left,right){
 if(!txt)return;
 const letters=Array.from(txt).slice(0,32),first=letters.slice(0,16).join(''),second=letters.slice(16).join('')+(Array.from(txt).length>32?'…':'');
 c.font='700 13px system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';
 const width=Math.min(240,Math.max(78,c.measureText(first).width+22,c.measureText(second).width+22)),height=second?45:28;
 const center=Math.max(left+width/2+5,Math.min(x,right-width/2-5));
 rounded(c,center-width/2,y-height,width,height,12,'#fffdf0','#729683',2);
 shape(c,'#fffdf0',null,b=>{b.moveTo(x-7,y-2);b.lineTo(x+7,y-2);b.lineTo(x,y+7);});
 c.fillStyle='#2d5140';c.fillText(first,center,y-height+(second?15:14));if(second)c.fillText(second,center,y-12);
}
function platform(c,p,x,y,w,i,compact=false){
 const [,,,leaf,roof,light]=landscapes[i],depth=compact?11:19;
 const base=(a,b)=>{rounded(c,x,y,w,depth,6,a,'#574459',1.5);rounded(c,x+1,y,w-2,5,3,b)};
 if(i===0){
  base('#af7950','#b2e671');
  for(let u=x+10;u<x+w-6;u+=19)ellipse(c,u,y+5,6,3,leaf,null,0,-.4);
 }else if(i===1){
  rounded(c,x+9,y+3,w-18,depth,7,'#ffdf98','#955e4f');
  shape(c,'#ef8272','#a34c4a',b=>{b.moveTo(x,y+7);b.quadraticCurveTo(x+3,y-1,x+15,y);b.lineTo(x+w-15,y);b.quadraticCurveTo(x+w-3,y-1,x+w,y+7);b.quadraticCurveTo(x+w/2,y+12,x,y+7)},1.6);
  for(let j=15;j<w-9;j+=27)ellipse(c,x+j,y+4,4,1.8,'#fff0cf');
 }else if(i===2){
  base('#b77749','#ffce85');
  for(let j=12;j<w-6;j+=24)line(c,'#794537',1.4,b=>{b.moveTo(x+j,y+1);b.lineTo(x+j+2,y+depth-1)});
  for(const u of [x+6,x+w-6])ellipse(c,u,y+5,3,3,'#fcde8b','#805435',1);
 }else if(i===3){
  base('#fff4d7','#734973');
  for(let j=12;j<w-9;j+=13){
   rounded(c,x+j,y+2,1,depth-2,0,'#b38a94');
   if(![2,6].includes(Math.floor(j/13)%7))rounded(c,x+j-3,y+1,6,depth*.57,1,'#583855');
  }
 }else if(i===4){
  base(roof,light);
  rounded(c,x+10,y+4,w-14,depth-7,2,'#ffe9c9');
  shape(c,'#eb6b73','#904052',b=>{b.moveTo(x+18,y+2);b.lineTo(x+28,y+2);b.lineTo(x+28,y+depth+5);b.lineTo(x+23,y+depth);b.lineTo(x+18,y+depth+5)},1);
 }else if(i===5){
  base('#89cde6','#fff');
  for(let j=10;j<w-9;j+=23){
   ellipse(c,x+j,y+3,9,4,'#fffcf9');
   if(!compact)shape(c,'#c6fbff','#658fb7',b=>{b.moveTo(x+j-4,y+depth);b.lineTo(x+j,y+depth+6+j%8);b.lineTo(x+j+6,y+depth)},1);
  }
 }else if(i===6){
  base('#b74932','#ffcf69');
  for(let j=14;j<w-6;j+=19)line(c,'#ffbd63',1.5,b=>{b.moveTo(x+j-5,y+5);b.lineTo(x+j,y+depth-2);b.lineTo(x+j+5,y+5)});
 }else{
  base('#675797','#e8c7ff');
  for(let j=12;j<w-8;j+=21)sparkle(c,x+j,y+depth*.57,j%2?4:2.4,j%2?'#ffec93':'#dfd9ff');
 }
}
const landscapes=[
 ['#85dcd3','#fff6bf','#93cd93','#62ad79','#d77857','#fff1bf'],
 ['#efab95','#ffedb2','#d59378','#926456','#c53f43','#ffe0a2'],
 ['#80cafa','#e8ffff','#81cacc','#438ea5','#377699','#fff0ce'],
 ['#da9cd9','#ffdaaf','#c082ac','#875685','#824975','#ffe4ae'],
 ['#48548e','#ecbaca','#7776ab','#514775','#397d7c','#efc28c'],
 ['#a0c2e5','#fffaff','#d1e6f1','#98bbd7','#52789e','#e8f8ff'],
 ['#eb835e','#ffda91','#d38250','#ae5542','#9c4035','#ffca73'],
 ['#272658','#816cc3','#63509e','#403a77','#4264b0','#c4c6f9']
];
landscapes.push(['#88dbdb','#ffefbe','#91cfc2','#538e93','#397986','#fff3ba'],['#c2bdfc','#ffe1c3','#d6a6ca','#987eb2','#645b9d','#ffefcf']);
landscapes.push(
 ['#f9b78d','#fff3c2','#dfac76','#ae764e','#b75435','#ffebb5'],
 ['#ffc1ce','#fff1ca','#e3a3ad','#af6b91','#ae4371','#fff1dc'],
 ['#c1e899','#fff3c9','#91bc66','#538158','#466b48','#ffe5a4'],
 ['#7dccc5','#ffefab','#66b0a0','#24786f','#355f58','#fff3be'],
 ['#80d8f1','#ffe8bb','#70bccf','#467ea6','#336498','#fff4cd'],
 ['#9cb5ef','#fff7dc','#92a2ce','#645e9c','#6856a5','#fff3df'],
 ['#544287','#ffc4de','#a66da5','#714982','#563973','#ffdf9c']);
landscapes.push(['#b7e5ef','#fff4cf','#c6dab4','#87bbc4','#b87ea7','#fff2c6']);
function skyline(c,k,w,cam,t){
 const [sky,,far,near,roof]=landscapes[k];
 const night=k===4||k===7;
 const sun=w*[.74,.26,.51,.8,.32,.65,.4,.73,.61,.25,.6,.35,.2,.77,.6,.45,.28,.56][k]-cam*.04;
 ellipse(c,sun,90+k%3*17,32,32,night?'#fff5ce':'#fff2b3');
 if(k===7)ellipse(c,sun,107,57,11,null,'#f2c5ff',4,-.34);
 if(night||k===5)for(let j=0;j<54;j++){
  const x=(j*137+3000-cam*.12)%(w+60)-20;
  if(k===5)ellipse(c,x,(j*83+t*.021)%380,2,2,'white');
  else sparkle(c,x,25+j*73%226,1+j%3,'#fff1b9');
 }
 else for(let j=0;j<8;j++)cloud(c,((j*237+5000-cam*.16-t*.006)%(w+260))-110,57+(j*43+k*30)%104,.42+j%3*.15);
 for(let j=0;j<20;j++){
  const x=j*(117+k*9)-cam*.31-80,y=166+(j*71+k*19)%103;
  if(k===3||k===5){
   shape(c,far,null,b=>{b.moveTo(x-165,390);b.lineTo(x,y);b.lineTo(x+156,390)});
   if(k===5)shape(c,'#fffaff',null,b=>{b.moveTo(x-42,y+(390-y)*.25);b.lineTo(x,y);b.lineTo(x+39,y+(390-y)*.25);b.lineTo(x+4,y+30);b.lineTo(x-12,y+41)});
  }else if(k===4||k===6){
   rounded(c,x,y,112,400-y,7,far);
   for(let n=0;n<6;n++)rounded(c,x+16+n%3*30,y+17+Math.floor(n/3)*34,13,20,6,'#ffe9aa99');
  }else hill(c,x,y,172,398,far);
 }
 if(k===2){
  c.fillStyle=near;c.fillRect(0,281,w,115);
  for(let j=0;j<35;j++)rounded(c,(j*91+2000-cam*.4)%(w+50)-25,292+j*31%90,36,3,2,'#acede5');
  for(let j=0;j<5;j++)sail(c,340+j*449-cam*.52,328,.83,'#fff3bb');
 }else for(let j=0;j<18;j++){
  const x=j*(138+k*7)-cam*.54-30;
  if(k===1)mushroom(c,x,389,1.1+j%3*.48,j%2?roof:'#ffb465');
  else if(k===7)crystal(c,x,390,55+j*59%129,j%2?near:'#a894e8');
  else if(k===0||k===5)tree(c,x,388,.74+j%4*.22,[near,far,k===5?'#fff':'#c2eb88'],j);
  else hill(c,x,297+j*47%54,133,392,near);
 }
 if(k===17)for(let j=0;j<8;j++){const x=j*245-cam*.68+25;for(let n=0;n<4;n++)rounded(c,x+n*18,389-[28,53,39,75][n],15,[28,53,39,75][n],4,['#e7a1b2','#b5c9ec','#f4d88c','#a4d3b1'][n],'#779c99',1);}
 if(k===3)for(let j=0;j<12;j++){
  const x=j*153-cam*.45,y=116+Math.sin(j+t/880)*28;
  ellipse(c,x,y,10,7,roof,null,0,-.4);rounded(c,x+6,y-30,4,30,2,roof);rounded(c,x+7,y-30,15,6,3,roof);
 }
 if(k===6)for(let j=0;j<28;j++){
  const x=j*85-cam*.65,y=106+31*Math.sin(j*.55);
  line(c,'#884733',2,b=>{b.moveTo(x,y);b.lineTo(x+85,106+31*Math.sin((j+1)*.55))});
  ellipse(c,x,y+15,11,15,'#ff5342','#8b4034');rounded(c,x-6,y+28,12,4,1,'#ffd472');
 }
}
function villageHouse(c,k,x,shop,t){
 const [,,,,roof,wall]=landscapes[k],edge='#54394a',r=shop?84:65;
 const h=[86,83,96,111,100,78,91,82,95,93,88,102,83,90,84,96,89,96][k]+(shop?0:13);
 c.save();c.translate(x,389);
 const box=(x,y,w,h,r,col)=>rounded(c,x,y,w,h,r,col,edge,2.4);
 const poly=(pts,col)=>shape(c,col,edge,b=>pts.forEach(([u,v],j)=>j?b.lineTo(u,v):b.moveTo(u,v)),2.6);
 box(-r,-h,2*r,h+4,[33,38,5,10,3,22,4,34,14,23,24,9,17,21,32,11,6,18][k],wall);
 c.save();c.translate(0,-h);
 if(k===0){
  for(const d of [-1,1])ellipse(c,d*23,-30,36,16,'#8fc767',edge,2,d*.55);
  ellipse(c,0,0,r+9,28,roof,edge,3);
  for(let j=-2;j<=2;j++)ellipse(c,j*24,4,13,9,'#ffae74');
 }else if(k===1){
  shape(c,roof,edge,b=>{b.moveTo(-r-12,8);b.bezierCurveTo(-r,-75,r,-75,r+12,8);b.quadraticCurveTo(0,34,-r-12,8)},3);
  for(const d of [-1,1])ellipse(c,38*d,-13,13,10,'#fff0cf');
  ellipse(c,0,-32,16,11,'#fff0cf');
 }else if(k===2){
  poly([[-r-8,10],[0,-49],[r+8,10]],roof);
  c.save();c.translate(0,-14);c.rotate(t/2200);
  for(let i=0;i<4;i++){c.rotate(Math.PI/2);poly([[0,0],[4,-53],[19,-49],[8,-9]],'#ffefbc')}
  ellipse(c,0,0,9,9,'#df8757',edge);c.restore();
 }else if(k===3){
  for(let j=-2;j<=2;j++)box(j*23-11,-49+Math.abs(j)*14,22,61-Math.abs(j)*14,9,'#f7b45e');
  box(-r-6,-3,2*r+12,23,10,roof);
  for(let j=-4;j<=4;j++){box(j*13-6,14,13,22,2,'#fff9db');if(j%3)rounded(c,j*13+3,14,6,13,1,edge)}
 }else if(k===4){
  for(let j=0;j<3;j++){const a=r+7-j*9;box(-a,-j*17,2*a,18,5,[roof,'#bc6170','#eda551'][j]);box(-a+12,-j*17+3,2*a-20,11,3,'#fff0c9')}
  starlet(c,0,-45,16);
 }else if(k===5){
  poly([[-r-8,19],[0,-65],[r+8,19],[r-5,28],[0,-38],[-r+5,28]],roof);
  poly([[-r-14,15],[0,-73],[r+14,15],[r+4,22],[0,-57],[-r-4,22]],'#ffffff');
  box(-20,-16,40,26,4,'#fff9eb');poly([[-19,-15],[0,1],[19,-15]],'#ffb8a9');
 }else if(k===6){
  box(-r-8,-14,2*r+16,24,6,roof);
  for(let j=-3;j<=3;j++)box(j*r/3.5-r/7,7,r/3.5,30,6,j%2?'#fff2c3':'#d95839');
  ellipse(c,0,-24,30,16,'#f5aa49',edge);poly([[-25,-24],[-43,-36],[-43,-12]],'#f5aa49');ellipse(c,15,-27,3,3,edge);
 }else if(k>=8){
  box(-r-6,-23,r*2+12,42,19,roof);
  for(let j=-2;j<=2;j++)box(j*24-8,-12,16,15,6,j%2?'#fa9d83':'#81e6cd');
  box(-28,-54,56,31,10,wall);c.fillStyle=edge;c.font='bold 16px monospace';c.textAlign='center';c.fillText(['X | y','K=3','ŷ','P(y)','TREE','RF','K','F1','CV','PLOT'][k-8],0,-34);
 }else{
  ellipse(c,0,0,r-5,58,roof,edge,3);box(-r-9,-4,2*r+18,19,9,'#92bbed');
  c.save();c.rotate(-.48);box(0,-48,84,19,5,'#ffce78');box(70,-53,17,29,3,'#a6dbef');c.restore();
  starlet(c,-24,-29,12);
 }
 c.restore();
 box(-17,-46,34,51,14,roof);ellipse(c,9,-19,3,3,'#ffe98a');
 for(const d of [-1,1]){
  const a=d*r*.64;box(a-12,-48,24,26,k%2?4:12,'#fff1ab');
  line(c,edge,2,b=>{b.moveTo(a,-47);b.lineTo(a,-22);b.moveTo(a-11,-35);b.lineTo(a+11,-35)});
 }
 c.restore();
}
/* Small original in-world props; their bases line up with the existing collision targets. */
function miniGameCabinet(c,x,y,t){
 const edge='#655057',pink='#eea3b3',cream='#fff1cf',mint='#93cdb2',dark='#486b70';
 c.save();c.translate(x,y);
 ellipse(c,0,2,35,5,'#405c4735');
 shape(c,'#73aa97',edge,b=>{b.moveTo(-28,-64);b.lineTo(-22,-79);b.lineTo(23,-79);b.lineTo(32,-64);b.lineTo(28,-39);b.lineTo(36,-28);b.lineTo(29,-3);b.lineTo(-29,-3);b.lineTo(-36,-28);b.lineTo(-29,-39);},2.3);
 rounded(c,-28,-77,56,17,7,pink,edge,1.9);
 rounded(c,-23,-73,46,8,4,cream);
 starlet(c,0,-70,7);
 for(const d of [-1,1])ellipse(c,d*16,-68,2.2,2.2,'#fff8c8');
 rounded(c,-24,-61,48,25,6,cream,edge,1.5);
 rounded(c,-20,-58,40,19,5,dark,edge,1.1);
 const bob=Math.sin(t/400)*2;
 line(c,'#b1e7d8',1.5,b=>{b.moveTo(-15,-45);b.quadraticCurveTo(-4,-54,7,-48)});
 starlet(c,8,-49+bob,6);
 sparkle(c,-10,-51,3,'#fff0af');
 shape(c,'#ffedbd',edge,b=>{b.moveTo(-26,-37);b.lineTo(26,-37);b.lineTo(34,-26);b.lineTo(-34,-26);},1.7);
 ellipse(c,-16,-29,7,3,'#c08096',edge,1.3);
 line(c,edge,2.5,b=>{b.moveTo(-16,-29);b.lineTo(-18,-40)});
 ellipse(c,-18,-41,5,5,'#ea91ac',edge,1.3);
 for(const [i,col] of ['#86cbbb','#ef9d9b','#f3cd73'].entries())ellipse(c,4+i*9,-30,3.4,2.6,col,edge,.9);
 rounded(c,-26,-25,52,21,5,mint,edge,1.7);
 rounded(c,-19,-19,38,11,4,'#d8efcd');
 starlet(c,0,-13,5);
 rounded(c,-6,-8,12,2,1,'#627f76');
 c.restore();
}
function questNumber(c,x,y,n,active,t){
 c.save();c.translate(x,y);
 ellipse(c,0,24,21,4,'#405c4633');
 // Letter-shaped waypoints with a top flap, scalloped stamp and visible number.
 const rim=active?'#b17c40':'#87948a',paper=active?'#fff0bc':'#e5ede2';
 if(active){rounded(c,-23,-19,46,39,12,'#ffe6a050');sparkle(c,25,-18,5+Math.sin(t/220),'#fff0a1');}
 rounded(c,-20,-17,40,34,7,paper,rim,2);
 shape(c,active?'#e6b06f':'#b3c9b5',rim,b=>{b.moveTo(-18,-15);b.lineTo(0,-2);b.lineTo(18,-15);},1.5);
 line(c,rim,1.3,b=>{b.moveTo(-17,13);b.lineTo(-5,3);b.moveTo(17,13);b.lineTo(5,3)});
 rounded(c,-11,-7,22,21,6,active?'#f8ca76':'#f8f4e6',rim,1.35);
 c.font='bold 17px system-ui';c.textAlign='center';c.fillStyle='#584b45';c.fillText(String(n),0,9);
 if(active){shape(c,'#fff0b4',rim,b=>{b.moveTo(-7,-24);b.lineTo(7,-24);b.lineTo(0,-17);},1.1);}
 c.restore();
}
function questCharge(c,x,y,progress,t){
 c.save();c.translate(x,y);
 const edge='#4f8076',glow=progress>0;
 ellipse(c,0,24,25,4,'#405c4833');
 rounded(c,-23,12,46,12,6,'#6d9b91',edge,1.6);
 rounded(c,-18,10,36,8,4,'#bfe3c8',edge,1.3);
 // A faceted mint energy crystal cupped by petals.
 if(glow){ellipse(c,0,-2,25,24,'#a8f7c85c');sparkle(c,24,-14,5+Math.sin(t/110)*2,'#fff1a6');}
 for(const d of [-1,1])shape(c,'#b2d7a0',edge,b=>{b.moveTo(0,12);b.quadraticCurveTo(d*25,12,d*22,-5);b.quadraticCurveTo(d*5,-4,0,12);},1.4);
 shape(c,'#a0f1d5',edge,b=>{b.moveTo(0,-27);b.lineTo(13,-13);b.lineTo(13,2);b.lineTo(0,12);b.lineTo(-13,2);b.lineTo(-13,-13);},1.65);
 shape(c,'#d4fff0',null,b=>{b.moveTo(0,-25);b.lineTo(-10,-12);b.lineTo(0,-7);b.lineTo(10,-12);});
 shape(c,'#62b8af',null,b=>{b.moveTo(0,-7);b.lineTo(11,-12);b.lineTo(11,1);b.lineTo(0,10);});
 shape(c,'#ffef9d','#ae955d',b=>{b.moveTo(2,-15);b.lineTo(-7,-2);b.lineTo(0,-2);b.lineTo(-2,8);b.lineTo(8,-5);b.lineTo(1,-5);},1);
 // Progress stays visible, even before a player steps on the platform.
 rounded(c,-22,-36,44,7,3.5,'#eef8e8',edge,1.2);
 if(progress>0)rounded(c,-20,-34,40*Math.min(1,progress),3,1.5,'#f5cb62');
 c.restore();
}
function questSeal(c,x,y,t){
 c.save();c.translate(x,y);
 ellipse(c,0,24,22,4,'#405c4833');
 rounded(c,-15,14,30,8,4,'#8f728e','#705c70',1.4);
 shape(c,'#d4b4e0','#735a80',b=>{b.moveTo(-20,-15);b.quadraticCurveTo(0,-26,20,-15);b.lineTo(18,5);b.quadraticCurveTo(11,18,0,21);b.quadraticCurveTo(-11,18,-18,5);},2);
 shape(c,'#fef0cb','#a7839d',b=>{b.moveTo(-13,-10);b.quadraticCurveTo(0,-17,13,-10);b.lineTo(11,4);b.lineTo(0,13);b.lineTo(-11,4);},1.5);
 starlet(c,0,-2,8);
 line(c,'#a26b89',1.5,b=>{b.moveTo(-7,-12);b.lineTo(-2,-5);b.lineTo(-5,2);b.lineTo(4,9)});
 sparkle(c,21,-14,3+Math.sin(t/300),'#fef2b6');
 c.restore();
}
function questChest(c,x,y){
 c.save();c.translate(x,y);
 ellipse(c,0,24,25,4,'#405c4833');
 rounded(c,-21,0,42,19,5,'#b48167','#725648',1.8);
 shape(c,'#d89f73','#725648',b=>{b.moveTo(-22,3);b.lineTo(-22,-5);b.quadraticCurveTo(-18,-17,0,-17);b.quadraticCurveTo(18,-17,22,-5);b.lineTo(22,3);},1.8);
 for(const k of [-12,12])rounded(c,k-2,-14,4,31,2,'#f4d091','#b7935f',.9);
 rounded(c,-23,-1,46,6,3,'#f6cd7c','#a58155',1.2);rounded(c,-7,-3,14,11,3,'#fff0bc','#a58155',1.2);
 ellipse(c,0,2,2,2,'#7a5c50');sparkle(c,24,-19,5,'#fff0a1');
 c.restore();
}
function draw(c,o){
 const {w,camera,z,i,p:hero,t,npcX,gateX,q,s,enemyX}=o;const base=palettes[i%palettes.length];const P=i<6?{...base}:{...base,sky:z.sky,far:z.far,hill:z.back,trees:[z.back,z.far,z.grass],earth:z.soil,grass:z.grass,top:z.grass,shade:z.back};const k=z.chapter, cave=z.questType==='advanced';
 {
  const [a,b,,green,,wall]=landscapes[k];
  Object.assign(P,{sky:[a,b],grass:green,top:wall,earth:['#ba865f','#986555','#93644d','#935879','#664b68','#96b7cd','#99513a','#433a70','#516e79','#735884'][k]||landscapes[k][4]});
 }
 const sky=c.createLinearGradient(0,0,0,410);sky.addColorStop(0,P.sky[0]);sky.addColorStop(1,P.sky[1]);c.fillStyle=sky;c.fillRect(0,0,w,460);
 skyline(c,k,w,camera+(z.village?0:125*(i%6)),t);
 if(!z.village){
  const accent=landscapes[k][5];
  if(cave){c.fillStyle='#261d5352';c.fillRect(0,0,w,389);}
  for(let j=0;j<14;j++){
   const x=j*164+40-camera*.66,y=165+43*Math.sin(t/1100+j+i);
   if(k===4){
    for(let r=0;r<3;r++){
     rounded(c,x+r*5,350-r*20,94-r*10,20,4,[P.earth,P.grass,P.top][r]);
     rounded(c,x+6+r*5,354-r*20,87-r*10,11,3,'#fff2cc');
    }
   }else if(k===2)ellipse(c,x,y,6+j%6,6+j%6,'#efffff44','#efffffaa',2);
   else if(k===0)blade(c,x,y,10);
   else if(k===6||k===7||k===3)sparkle(c,x,y,4+j%4,accent);
  }
 }
 c.save();c.translate(-camera,0);
 if(z.village){
  villageHouse(c,k,z.houses[0],false,t);
  villageHouse(c,k,z.houses[1],true,t);
 }
 if(i===0){tag(c,'스페셜 상점',670,215);c.save();c.translate(670,277);c.scale(.28,.28);specialMotif(c,'dujjonku',t);c.restore();}
 rounded(c,-8,389,z.span+16,80,[12,12,0,0],P.earth);
 rounded(c,-8,389,z.span+16,10,5,P.top);
 for(let j=Math.max(0,Math.floor((camera-45)/37));j<(camera+w+45)/37;j++){
  const x=j*37,dy=(j*13)%29;
  ellipse(c,x+5,415+dy,5+j%5,2.6,'#fff1d03b');
  if(j%3!==1)ellipse(c,x+1,394,15+j%8,7,P.grass);
  if(!cave&&j%4===0){flower(c,x,389,.82+(j%3)*.21,P.petal);flower(c,x+12,392,.55,'#fdf0af');}
 }
 if(z.village&&o.home?.zone===i){drawLandmark(c,o.home.x,389,o.home);tag(c,o.owner+'의 집',o.home.x,135);}
 z.platforms.forEach(([x,y,w])=>platform(c,P,x,y,w,k,z.village));
 if(z.village&&typeof toyArt!=='undefined'){
  for(const [type,label] of [['capsule','가챠샵'],['claw','인형뽑기']]){
   const x=z.stops[type];toyArt.cabinet(c,x,389,type==='claw',t);tag(c,label,x,402);
  }
 }
 if(z.village&&typeof hotStore==='function')hotStore(c,z.floors.restaurantX,z.floors.dining,t);
 if(z.village){for(const [x,kind,label] of [[z.stops.omok,'omok','오목'],[z.stops.ranking,'ranking','랭킹'],[z.stops.photo,'photo','사진관']]){c.save();c.translate(x,z.floors.social);if(kind==='ranking'){c.translate(0,4);c.scale(1.12,1.14);}else c.scale(.79,.76);townStation(c,0,0,kind,t);c.restore();tag(c,label,x,z.floors.social+8);}}
 z.items.forEach(([x,y],n)=>{if(q!==1||(s.bags[i]&(1<<n)))return;
 if(z.questType==='climb'){
  questChest(c,x,y);
 }else if(z.questType==='gather'){
  // Chapter collectibles keep their recognizable symbols, on a softly illustrated prize pedestal.
  c.save();c.translate(x,y+Math.sin(t/270+n)*3);ellipse(c,0,23,17,4,'#405c4730');
  rounded(c,-19,9,38,10,5,'#b6d6bd','#799685',1.3);rounded(c,-15,7,30,5,2,'#e9edc6');
  c.font='28px sans-serif';c.textAlign='center';c.fillText(['🌱','🍄','💧','🎵','⭐','❄️','🐟','🌠','💾','⭐','🥖','🎫','🍃','🌲','🫧','🧪','⚙️','🖍️'][k],0,7);
  sparkle(c,18,-13,3,'#fff2b2');c.restore();
 }else if(z.questType==='order'){
  const number=z.order.indexOf(n)+1,next=z.order.find(j=>!(s.bags[i]&(1<<j)));
  questNumber(c,x,y,number,n===next,t);
 }else if(z.questType==='hold'){
  const nearby=Math.abs(hero.x-x)<30&&Math.abs(y-(hero.y-25))<26;
  questCharge(c,x,y,nearby?(o.charge||0)/45:0,t);
 }else if(z.questType==='strike'){
  questSeal(c,x,y,t);
 }});
 z.foes.forEach((e,n)=>{if(!o.defeated?.has(n)){const fx=enemyX(e,t);slime(c,fx,389,k,t,n);const hp=o.foeHP?.[n]??1,max=o.foeMax??Math.max(1,Math.ceil(1+i/3));rounded(c,fx-18,348,36,5,3,'#fff5dd','#536e5a');rounded(c,fx-16,349,32*Math.max(0,hp/max),3,2,'#e88894');}});
 for(const drop of o.drops||[]){
  const y=360+Math.sin(t/230+drop.x)*4;
  ellipse(c,drop.x,y,11,11,'#f8d569','#b98b43',2);ellipse(c,drop.x,y,6,7,'#fff3b6');
  sparkle(c,drop.x+13,y-12,4,'#fff4bd');
 }
 if(o.burst&&t-o.burst.started<560){
  const b=o.burst,progress=Math.max(0,(t-b.started)/560);
  c.save();c.translate(b.x,b.y);c.scale(hero.face<0?-1:1,1);
  c.globalAlpha=Math.min(1,(1-progress)*3);
  skillArt(c,b.id,b.color,b.range,progress,s.equipped?.weapon);
  c.restore();
 }
 if(i>0)portal(c,48,389,true,t);
 const isDungeon=z.questType==='advanced',isBoss=bossZones.includes(i),won=s.bossWins?.includes(i);
 if(isBoss&&!won){
  const x=o.bossX??gateX-132;
  boss(c,x,389,s.bossHPs?.[i]||bossMax(i),t,bossMax(i),Math.floor(i/6));
  tag(c,z.boss,x,174);tag(c,q===3?'보스 공격':'보스 방패',x,203);
 }
 portal(c,gateX,389,true,t);
 if(isDungeon)tag(c,'던전 출구',gateX,290);

 if(z.village){miniGameCabinet(c,z.stops.forest,389,t);namePlate(c,z.eventHost,z.stops.forest,300);}
 resident(c,npcX,389,k,t);
 tag(c,z.npc,npcX,302,q===0||q===2);
 const attackPhase=Math.max(0,(hero.attackUntil-t)/380);
 momo(c,hero.x,hero.y,{time:t,face:hero.face,vy:hero.vy,hurt:hero.hurt,walk:o.walk,grounded:hero.on,animal:s.animal,equipped:s.equipped,attackPhase});
 if(s.bossWins?.length&&typeof zones!=='undefined')honor(c,zones[s.bossWins.reduce((best,id)=>(id===107?41.5:id)>(best===107?41.5:best)?id:best,-1)].honor,hero.x,hero.y-(s.equipped?.charm?151:114)-(s.equipped?.mount?23:0),1+Math.floor(s.bossWins.reduce((best,id)=>(id===107?41.5:id)>(best===107?41.5:best)?id:best,-1)/6),t,camera,w);
 namePlate(c,o.nickname,hero.x,hero.y+22);
 if(o.bubbles?.[o.nickname])speechBubble(c,o.bubbles[o.nickname],hero.x,hero.y-(s.equipped?.mount?23:0)-(s.bossWins?.length?(s.equipped?.charm?190:155):s.equipped?.charm?139:90),camera,camera+w);
 for(const peer of (o.peers||[]).filter(p=>p.x>camera-30&&p.x<camera+w+30).sort((a,b)=>Number(!!o.bubbles?.[b.nickname])-Number(!!o.bubbles?.[a.nickname])).slice(0,12)){
  const py=z.village&&peer.floor===3?z.floors.social:z.village&&peer.floor===2?z.floors.dining:389;
  momo(c,peer.x,py,{time:t,face:1,vy:0,hurt:0,walk:false,grounded:true,animal:peer.animal,equipped:peer.equipped||{}});
  if(peer.title)honor(c,peer.title,peer.x,py-(peer.equipped?.charm?151:114)-(peer.equipped?.mount?23:0),peer.rankTier||1,t,camera,w);namePlate(c,peer.nickname,peer.x,py+22);
  if(o.bubbles?.[peer.nickname])speechBubble(c,o.bubbles[peer.nickname],peer.x,py-(peer.equipped?.charm?115:80),camera,camera+w);
 }
 c.restore();
}
function previewAvatar(canvas,animal,equipped,options={}){
 const c=canvas.getContext('2d');if(!c)return;
 const w=canvas.width,h=canvas.height,scale=Math.min(w/(equipped?.weapon||equipped?.mount?146:105),h/((equipped?.charm?152:110)+(equipped?.mount?30:0)));
 c.clearRect(0,0,w,h);
 const sky=c.createLinearGradient(0,0,w,h);sky.addColorStop(0,'#d9f0e3');sky.addColorStop(1,'#fff0d7');
 rounded(c,2,2,w-4,h-4,18,sky,'#c0d3b0',2);
 ellipse(c,w/2,h*.84,w*.27,h*.055,'#80ac8a65');
 c.save();c.translate(equipped?.weapon&&!equipped?.mount?w*.43:w/2,equipped?.charm?h*.87:h*.82);c.scale(scale,scale);
 momo(c,0,0,{time:options.time||0,face:1,vy:0,hurt:0,walk:false,grounded:true,animal,equipped,expression:options.expression,pose:options.pose});
 c.restore();
}
function itemIcon(canvas,id){
 const c=canvas.getContext('2d');if(!c)return;
 const w=canvas.width,h=canvas.height;c.clearRect(0,0,w,h);
 c.save();c.translate(w/2,h/2);c.scale(Math.min(w/100,h/100),Math.min(w/100,h/100));
 ellipse(c,0,4,46,46,'#f2f4e8');
 itemArt(c,id);c.restore();
}
const prism=['#fc769c','#ffb467','#ffe98d','#80e5ad','#85c6fa','#c1a0ff'];
function starlet(c,x,y,r){
 c.save();c.translate(x,y);c.scale(r/20,r/20);
 shape(c,'#ffda70','#a66553',b=>{
  b.moveTo(-4,-15);b.quadraticCurveTo(0,-26,5,-13);b.lineTo(8,-8);b.quadraticCurveTo(31,-7,14,5);b.lineTo(12,7);b.quadraticCurveTo(17,27,2,16);b.lineTo(0,15);b.quadraticCurveTo(-18,26,-13,7);b.quadraticCurveTo(-31,-7,-9,-8);b.lineTo(-7,-8);
 },2.2);
 sparkle(c,-3,-3,9,'#fffbea');ellipse(c,6,7,2,2,'#f6a15b');c.restore();
}
function moon(c,x,y,r){
 c.save();c.translate(x,y);c.scale(r/20,r/20);
 shape(c,'#ffe5a2','#845c82',b=>{b.moveTo(7,-20);b.bezierCurveTo(-26,-26,-27,27,11,17);b.quadraticCurveTo(20,14,20,5);b.bezierCurveTo(0,18,-10,-13,7,-20);},2);
 sparkle(c,9,-6,7,'#fffef7');c.restore();
}
function blade(c,x,y,r){
 c.save();c.translate(x,y);c.scale(r/28,r/28);
 shape(c,'#81d396','#386c5a',b=>{b.moveTo(0,26);b.bezierCurveTo(-29,5,-11,-10,11,-30);b.bezierCurveTo(6,-10,30,10,0,26);},2.6);
 shape(c,'#c8ee8e',null,b=>{b.moveTo(-3,20);b.quadraticCurveTo(-20,2,8,-24);b.quadraticCurveTo(-2,-3,-3,20);});
 line(c,'#397866',1.9,b=>{b.moveTo(0,25);b.quadraticCurveTo(-2,5,6,-17);b.moveTo(0,12);b.lineTo(10,0);b.moveTo(1,3);b.lineTo(-5,-4);});c.restore();
}
function candy(c,x,y,r){
 c.save();c.translate(x,y);c.scale(r/24,r/24);
 ellipse(c,0,0,24,24,'#9ee2ed','#745e8a',2.8);
 shape(c,'#ffadc7','#97648a',b=>{b.moveTo(-24,0);b.bezierCurveTo(-23,-30,18,-33,24,-4);b.quadraticCurveTo(19,9,13,2);b.bezierCurveTo(4,-1,11,15,2,12);b.bezierCurveTo(-6,11,-2,0,-10,5);b.quadraticCurveTo(-19,11,-24,0);},2);
 line(c,'#fff4f7',3,b=>{b.moveTo(-17,-9);b.quadraticCurveTo(-14,-16,-7,-17);});
 line(c,'#725885',2,b=>{b.moveTo(13,-19);b.lineTo(6,-12);b.lineTo(12,-9);b.lineTo(7,-3);b.moveTo(-14,18);b.lineTo(-8,15);b.lineTo(-11,10);});
 sparkle(c,-6,-5,8,'#fff9bf');ellipse(c,14,11,3,2,'#fff9bf');c.restore();
}
const themedWeapons=new Set(['bamboo','gent-umbrella','stone-bone','astral-wand']);
function weaponArt(c,id){
 if(themedWeapons.has(id)&&typeof couture==='function'&&couture(c,id,true))return;
 if(cafeWeapons.has(id))return cafeWeapon(c,id);
 const leaf=id==='leaf-sword',night=id==='moon-hammer',rose=id==='wax-ball';
 const trim=leaf?'#41664a':night?'#594775':'#8b556a',grip=leaf?'#9b684c':night?'#9979cb':rose?'#eb8bac':'#e88f79';
 rounded(c,-4,-18,8,59,4,grip,trim,2.7);
 for(let i=8;i<39;i+=8)line(c,'#fff2bd',2,b=>{b.moveTo(-3,i);b.lineTo(3,i-3);});
 ellipse(c,0,40,5.5,5,'#ffd67b',trim,2);
 if(leaf){
  blade(c,0,-17,27);
  shape(c,'#efc975',trim,b=>{b.moveTo(-19,3);b.quadraticCurveTo(0,14,19,3);b.quadraticCurveTo(14,15,0,15);b.quadraticCurveTo(-15,15,-19,3);},2);
 }else if(night){
  rounded(c,-26,-34,52,29,8,'#9a86d3',trim,2.8);
  for(const x of [-27,18]){rounded(c,x,-36,9,33,4,'#fada97',trim,2);rounded(c,x+2,-33,3,17,1,'#fff7c7');}
  moon(c,-1,-20,15);sparkle(c,-13,-30,4,'#fff');sparkle(c,13,-10,4,'#ffefd3');
 }else if(rose)candy(c,0,-18,25);
 else if(id==='rainbow-staff'){
  line(c,trim,22,b=>b.arc(0,-16,18,Math.PI,tau));
  prism.forEach((col,j)=>line(c,col,3.8,b=>b.arc(0,-16,26-j*3.2,Math.PI,tau)));
  for(const x of [-18,18]){
   shape(c,'#fffdfa',trim,b=>{b.moveTo(x-10,-7);b.bezierCurveTo(x-22,-8,x-17,-20,x-9,-19);b.bezierCurveTo(x-6,-31,x+9,-28,x+9,-19);b.bezierCurveTo(x+22,-17,x+14,-4,x+6,-7);},2);
  }
  starlet(c,0,-10,9);
 }else{
  for(const side of [-1,1]){
   c.save();c.scale(side,1);
   shape(c,'#fffbec',trim,b=>{b.moveTo(0,-6);b.quadraticCurveTo(16,-4,27,-16);b.quadraticCurveTo(29,-6,19,-5);b.quadraticCurveTo(21,4,0,2);},2);c.restore();
  }
  starlet(c,0,-22,22);sparkle(c,21,-38,6,'#f3a154');
 }
 rounded(c,-7,leaf?11:0,14,6,3,'#ffe5a5',trim,1.9);
 ellipse(c,0,leaf?14:3,3.7,4.2,leaf?'#49b891':night?'#c6c3ff':'#fb87aa',trim,1.4);
}
function skillArt(c,id,color,range,p,weapon){
 const reach=range*(1-(1-p)**3);
 if(id.startsWith('nova')){
  const lv=+id.slice(4);
  for(const d of [-1,1]){
   c.save();c.scale(d,1);
   const wave=j=>-35+Math.sin(j*.85+p*7)*26;
   for(let j=0;j<12;j++){
    const x=reach*(j+1)/12,y=wave(j),v=p*6+j*2;
    if(lv===7)ellipse(c,x,-175+((p*220+j*37)%195),5,10,j%2?color:'#ffdae8',null,0,v);
    if(lv===8||lv===13)crystal(c,x,15,lv===8?35+16*Math.sin(v):58+35*Math.cos(v),color);
    if(lv===9)ellipse(c,x,y*.4,24,5+4*Math.cos(v),j%2?color:'#ffdd68',null,0,-.34);
    if(lv===10&&j%4===3)shape(c,color,null,b=>{b.moveTo(x,-99);b.quadraticCurveTo(x+60,-30,x,13);b.quadraticCurveTo(x+32,-30,x,-99)});
    if([11,12,17,18].includes(lv)){
     for(let r=0;r<(lv===18?5:2);r++)line(c,lv===18?prism[r]:r?'#fff8d9':color,lv===12?10:3,b=>{
      const h=r*(lv===11?42:7);
      b.moveTo(x-reach/12,wave(j-1)-h);b.lineTo(x,y-h);
      if(lv===11)b.lineTo(x,y+38-h);
     });
     if(lv===17)starlet(c,x,y,7);
    }
    if(lv===14)for(const side of [-1,1])ellipse(c,x+side*5,y,4+Math.sin(v)*2,9,j%2?color:'#b7a1ff',null,0,side*.66);
    if(lv===15){c.save();c.translate(x,y+Math.sin(v)*38);c.rotate(v);blade(c,0,0,13);c.restore();}
    if(lv===16)line(c,j%2?color:'#fffbc6',4,b=>{b.moveTo(0,0);b.lineTo(reach,15-j*10)});
    if(lv===19)for(let r=1;r<6;r++)sparkle(c,reach*.56+Math.cos(v+r*.3)*r*22,-40+Math.sin(v+r*.3)*r*11,5,color);
    if(lv===20){const X=reach*Math.cos(j*.13),Y=-reach*.55*Math.sin(j*.13);line(c,color,3,b=>{b.moveTo(X*.3,Y*.3);b.lineTo(X,Y)});starlet(c,X,Y,9+j%4*3);}
   }
   c.restore();
  }
 }
 function shower(count){
  for(let j=0;j<count;j++){
   const t=Math.max(0,Math.min(1,(p-j%3*.1)*1.3)),x=((j+.5)/count*2-1)*range+80*(1-t),y=-245+260*t;
   if(!t)continue;
   shape(c,'#fff4aba8',null,b=>{b.moveTo(x-9,y-2);b.lineTo(x+52,y-146);b.lineTo(x+8,y+3);});
   line(c,'#fff9e6',3,b=>{b.moveTo(x,y);b.lineTo(x+21,y-70);});
   starlet(c,x,y,j%2?10:14);sparkle(c,x-16,y-15,6,color);
  }
 }
 function rainbow(){
  prism.forEach((col,j)=>line(c,col,5,b=>{b.moveTo(-reach,14+j*4);b.quadraticCurveTo(0,-115+j*6,reach,14+j*4);}));
  for(const sign of [-1,1])starlet(c,sign*reach,14,10);
 }
 if(id==='meteor'||id==='star'||weapon==='star-wand')shower(id==='meteor'?9:5);
 if(id==='rainbow'||weapon==='rainbow-staff')rainbow();
 if(id==='breeze'||id==='storm'){
  for(let j=0;j<4;j++)line(c,j%2?'#fffdf4':color,3+j%2*2,b=>{
   const y=14-j*24,dx=reach*(.4+j*.2);
   b.moveTo(-dx,y);b.bezierCurveTo(0,y+24,dx*1.4,y-12,dx*.7,y-23);
  });
  if(id==='storm')for(const sign of [-1,1]){
   const x=reach*sign*.74;
   line(c,'#fff9ad',5,b=>{b.moveTo(x+28,-175);b.lineTo(x-8,-73);b.lineTo(x+16,-83);b.lineTo(x,14);});
  }
 }
 if(themedWeapons.has(weapon)){
  for(const side of [-1,1]){
   c.save();c.scale(side,1);
   if(weapon==='bamboo'){
    for(let j=0;j<7;j++){
     const u=(p-j*.045)/.73;
     if(u<0||u>1)continue;
     const x=27+u*reach*.85,y=6- Math.sin(u*Math.PI)*(34+17*(j%4))-j*3;
     c.save();c.translate(x,y);c.rotate(5*u+j*1.4);
     const size=Math.sin(Math.PI*u);c.scale(size,size);
     shape(c,j%2?'#79ce75':'#c3e964','#377659',b=>{b.moveTo(-13,4);b.quadraticCurveTo(-6,-9,14,-4);b.quadraticCurveTo(5,6,-13,4)},1.3);
     line(c,'#fffac6',1.5,b=>{b.moveTo(-12,4);b.lineTo(6,-2)});
     if(j%2)sparkle(c,10,9,4,'#ffed8c');
     c.restore();
    }
   }else if(weapon==='gent-umbrella'){
    for(let j=0;j<12;j++){
     const x=25+reach*(.18+.065*j),u=(p*2+j*.37)%1,y=16-132*(1-u);
     line(c,j%2?'#70cbf5':'#defaff',3,b=>{b.moveTo(x+5,y-14);b.lineTo(x,y)});
     if(u>.65)for(const d of [-1,1])ellipse(c,x+d*(u-.65)*36,16-11*Math.sin((u-.65)*9),2,4,'#83e1ff',null,0,d*.72)
    }
   }else if(weapon==='stone-bone'){
    for(let j=0;j<4;j++){
     const u=p-j*.14;if(u<0)continue;
     const x=range*(.31+j*.21),y=8-j%2*21;
     for(const d of [-1,1])ellipse(c,x+d*(9+u*23),y-17*u,9*(1-u),6*(1-u),'#ffd392bb');
     ellipse(c,x,y,9,7,'#93513b','#ffdc89',2);
     for(let i=-1;i<=1;i++)ellipse(c,x+i*8,y-13+Math.abs(i)*3,3.2,4,'#93513b','#ffdc89',1)
    }
   }else{
    const sky=j=>[reach*(.25+j*.14),-25-22*Math.sin(j*2+p*5)];
    line(c,'#c8a4ff',3,b=>{b.moveTo(...sky(0));for(let j=1;j<6;j++)b.lineTo(...sky(j))});
    for(let j=0;j<6;j++)sparkle(c,...sky(j),j%2?6:10,j%2?'#fff4a7':'#fef6ff');
    moon(c,reach,-59+30*Math.cos(p*5),17)
   }
   c.restore()
  }
 }else if(cafeWeapons.has(weapon))cafeSwing(c,weapon,reach,p);
 else if(weapon==='leaf-sword'){
  for(const sign of [-1,1]){
   shape(c,'#deffb8',null,b=>{b.moveTo(sign*23,6);b.quadraticCurveTo(sign*reach,-95,sign*reach,9);b.quadraticCurveTo(sign*reach*.82,-60,sign*23,6);});
   for(let j=0;j<4;j++){
    c.save();c.translate(sign*reach*(.4+j*.2),-19+27*Math.sin(j+p*6));c.rotate(p*6+j);blade(c,0,0,11);c.restore();
   }
  }
 }else if(weapon==='moon-hammer'){
  for(const sign of [-1,1]){
   const x=sign*reach*.8;
   shape(c,'#ddd3fc',null,b=>{b.moveTo(x-15,21);b.lineTo(x+5,-95*p);b.lineTo(x+17,21);});
   moon(c,x,-105*(1-p),25);sparkle(c,x+23,-30,10,'#fff4b8');
  }
 }else if(weapon==='wax-ball'){
  for(const sign of [-1,1]){
   const x=sign*reach*.85,y=8-53*Math.sin(Math.min(1,p*1.6)*Math.PI);
   if(p<.61)candy(c,x,y,16);
   else for(let j=0;j<9;j++){
    c.save();c.translate(x+Math.cos(j)*120*(p-.61),y-120*(p-.61)*Math.sin(j*.35));c.rotate(j+p*4);
    shape(c,j%2?'#ffc5da':'#92ddee','#815f89',b=>{b.moveTo(-6,-4);b.quadraticCurveTo(0,-9,6,-3);b.lineTo(0,7);},1);c.restore();
   }
  }
 }else if(id==='tap'&&!weapon){
  for(const sign of [-1,1])for(let j=0;j<3;j++){
   const x=sign*reach*(1-.16*j),y=-24*Math.sin(p*Math.PI+j*.9);
   line(c,'#fffada',3,b=>{b.moveTo(x-sign*20,y+5);b.lineTo(x,y);});
   sparkle(c,x,y,12-j*3,color);
  }
 }
}
function portrait(canvas,animal,equipped,expression){
 const c=canvas.getContext('2d');c.save();c.clearRect(0,0,112,112);
 c.translate(56,125);c.scale(1.45,1.45);
 momo(c,0,0,{time:0,face:1,vy:0,hurt:0,walk:false,grounded:true,expression,animal:animal||'rabbit',equipped:{head:equipped?.head,bag:equipped?.bag,glasses:equipped?.glasses,feet:equipped?.feet,accessory:equipped?.accessory,outfit:equipped?.outfit}});
 c.restore();
}
function keycap(c,t){
 const p=t%1540,press=p<400?Math.sin(p*Math.PI/400)**2:0;
 c.save();
 rounded(c,-36,-23,72,57,15,'#ab88cb','#563f66',3);
 rounded(c,-36,-33+press*10,72,55,15,'#ffe8f3','#563f66',3);
 c.translate(0,press*10);
 rounded(c,-27,-26,54,40,10,'#ffd2e8','#e9a2c7',2);
 line(c,'#664075',5,b=>{b.moveTo(13,-15);b.lineTo(13,-4);b.lineTo(-12,-4);b.moveTo(-5,-11);b.lineTo(-12,-4);b.lineTo(-5,3)});
 c.restore();
 if(p>185&&p<685){const u=(p-185)/500;for(let j=0;j<5;j++){
  const a=j*Math.PI/4; sparkle(c,Math.cos(a)*(36+u*22),-10-Math.sin(a)*(27+u*27),9*(1-u),j%2?'#ff9577':'#ffcf45');
 }}
}
function honor(c,title,x,y,tier,t,left,w){
 const [base,trim]=[['#39745e','#caf6bd'],['#266979','#b5f1ff'],['#445798','#bddaff'],['#733b83','#ffd1f9'],['#8f3958','#ffdb99'],['#684629','#ffce63'],['#4c3279','#ffe899'],['#292357','#ffdc70'],['#155463','#94ffec'],['#563371','#ffdd94']][Math.min(tier,10)-1];
 c.save();c.font='bold 14px system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';
 const r=c.measureText(title).width/2+13,pad=tier>=4?24:10;
 if(x<left-10||x>left+w+10){c.restore();return;}
 c.translate(Math.max(left+r+pad,Math.min(left+w-r-pad,x)),Math.max(28,y));
 if(tier>=4)for(const side of [-1,1]){
  c.save();c.scale(side,1);
  shape(c,base,trim,b=>{b.moveTo(r-9,-6);b.lineTo(r+18,-8);b.lineTo(r+12,2);b.lineTo(r+18,12);b.lineTo(r-8,9);},1.3);
  if(tier>=7)for(let j=0;j<3;j++)ellipse(c,r+7+j*3,1-j*4,10-j,2.8,'#fff3cd',trim,1,-.43);
  c.restore();
 }
 rounded(c,-r,-12,r*2,24,12,base,trim,tier>=5?2.3:1.4);
 if(tier>=3)rounded(c,-r+3,-9,r*2-6,18,9,null,trim+'75',1);
 c.fillStyle='#fffdf3';c.fillText(title,0,.5);
 if(tier>=6)shape(c,trim,base,b=>{b.moveTo(-8,-12);b.lineTo(-11,-21);b.lineTo(-4,-17);b.lineTo(0,-24);b.lineTo(4,-17);b.lineTo(11,-21);b.lineTo(8,-12)},1.3);
 for(let j=0;j<Math.min(tier,10)-1;j++){
  const a=t*.0013+j*2.4,side=j%2?1:-1;
  sparkle(c,side*(r-3+5*Math.sin(a)),Math.cos(a)*13,2+tier*.45+1.7*Math.sin(3*a),tier===8?['#ffc9ed','#98faff','#fff29d'][j%3]:trim);
 }
 if(tier===8)for(let j=0;j<5;j++)sparkle(c,((t*.038+j*31)%(2*r))-r,12+Math.sin(t*.003+j)*2,3,'#fff4b0');
 c.restore();
}
const soles={'panda-paws':['#38394c','#292538'],oxford:['#42384b','#30233a'],'astral-boots':['#654492','#392556'],'cowboy-boots':['#bc7547','#693a30'],'penguin-feet':['#3e617e','#273956'],'dino-feet':['#77d399','#346555'],'mint-clogs':['#83dbc1','#366f68'],'berry-runners':['#f39aaf','#924c64'],'blue-high':['#86aff2','#435983'],'honey-rain':['#ffcc53','#96612c'],'rose-flat':['#d95975','#803950'],'ugly-boots':['#c39672','#80594b']};
function neckwear(c,id){
 if(id.endsWith('necklace')){
  const pearl=id==='pearl-necklace',edge=pearl?'#795b70':'#995d29';
  line(c,edge,1.9,b=>{b.moveTo(-16,-6);b.quadraticCurveTo(0,16,16,-6)});
  line(c,'#ffda78',.9,b=>{b.moveTo(-16,-6);b.quadraticCurveTo(0,16,16,-6)});
  if(pearl){
   for(let j=-5;j<=5;j++){
    const x=j*2.6,y=5-11*(x/16)**2;
    ellipse(c,x,y,1.53,1.53,'#fff2dd',edge,.55);
    ellipse(c,x-.4,y-.5,.6,.5,'white');
   }
   ellipse(c,0,8.4,2.65,2.8,'#e9d9ff',edge,.85);ellipse(c,-.7,7.6,1,.8,'white');
  }else{
   ellipse(c,0,5,1.25,1.5,'#ffdc8c',edge,.7);
   shape(c,'#ff6887','#9e4351',b=>{b.moveTo(0,11.5);b.bezierCurveTo(-8,6,-2,3,0,6.5);b.bezierCurveTo(2,3,8,6,0,11.5)},.9);
   ellipse(c,-1.7,6.8,.85,.65,'#fff3cb');
  }
  return;
 }
 const western=id==='cowboy-scarf',edge=western?'#8a392b':'#9b405b',base=western?'#da4837':'#f57e9d';
 shape(c,base,edge,b=>{
  b.moveTo(-17,-7);b.quadraticCurveTo(0,-1,17,-7);b.lineTo(16,0);
  if(western){b.quadraticCurveTo(6,5,1,12);b.quadraticCurveTo(-6,6,-16,0)}
  else b.quadraticCurveTo(0,9,-16,0);
 },1.1);
 line(c,'#ffe1b2',.95,b=>{b.moveTo(-14,-1);if(western){b.lineTo(1,9);b.lineTo(14,-1)}else b.quadraticCurveTo(0,6,14,-1)});
 if(western){sparkle(c,1,4,2.5,'#fff0be');return;}
 c.save();c.translate(6,3);c.rotate(-.19);
 for(const d of [-1,1]){
  c.save();c.scale(d,1);
  shape(c,'#ed587e',edge,b=>{b.moveTo(0,0);b.bezierCurveTo(6,-6,7,-2,5,3);b.quadraticCurveTo(4,4,0,0)},.9);
  c.restore();
 }
 ellipse(c,0,0,1.7,1.8,'#ffde81',edge,.8);c.restore();
}
function shoe(c,id,x,y,side){
 if(!Object.hasOwn(soles,id))return;
 const [fill,edge]=soles[id],milk='#fff5e1',tall=['astral-boots','blue-high','honey-rain','ugly-boots'].includes(id);
 c.save();c.translate(x,y);c.scale(side,1);
 if(id==='cowboy-boots'){
  shape(c,fill,edge,b=>{
   b.moveTo(-7,-9);b.quadraticCurveTo(-3,-5,2,-9);b.lineTo(2,-3);
   b.quadraticCurveTo(5,-1,9,-2);b.quadraticCurveTo(10,3,2,3);
   b.lineTo(-7,3);
  },1.2);
  rounded(c,-7,2,5,2.7,.6,edge);
  line(c,edge,1.4,b=>{b.moveTo(-6,2);b.quadraticCurveTo(7,5,9,0)});
  line(c,'#ffdc95',1,b=>{b.moveTo(-6,-6);b.lineTo(-2.5,-4);b.lineTo(1,-6)});
  sparkle(c,-2.5,-1,2.6,'#ffde71');
  c.restore();return;
 }
 if(id==='panda-paws'){
  ellipse(c,0,-2,7,5,milk,edge,1.15);
  ellipse(c,1,0,8,5,fill,edge,1.25,-.1);
  ellipse(c,2,1,3,1.9,'#f2a7a4');
  for(const i of [-1,0,1])ellipse(c,2+i*3,-2+Math.abs(i)*.5,1,1,'#ffd2bf');
  c.restore();return;
 }
 if(id==='penguin-feet'||id==='dino-feet'){
  const penguin=id==='penguin-feet';
  ellipse(c,-1,-1.3,7,5.5,fill,edge,1.2);
  if(penguin){
   ellipse(c,0,-1,4.6,3.8,milk);
   shape(c,'#ffb43f','#96522d',b=>{
    b.moveTo(-5,1);b.quadraticCurveTo(1,-3,7,0);
    b.quadraticCurveTo(11,3,7,4);b.quadraticCurveTo(4,3,3,5);
    b.quadraticCurveTo(1,3,-2,4);b.quadraticCurveTo(-5,4,-5,1);
   },1);
  }else{
   for(const [dx,dy] of [[-6,-4],[-3,-5]])ellipse(c,dx,dy,1.55,2.6,'#a9ef77',edge,.9,-.5);
   ellipse(c,2,.2,6.3,4.1,fill,edge,1);
   for(const dx of [0,3.2,6.4])ellipse(c,dx,2.7,1.4,2,milk,edge,.75,-.45);
   ellipse(c,2,-2.3,1.1,.8,edge);
  }
  c.restore();return;
 }
 shape(c,fill,edge,b=>{
  b.moveTo(-7,2);b.quadraticCurveTo(-8,0,-6,tall?-7:-4);
  b.quadraticCurveTo(-2,tall?-5:-1,2,tall?-7:-4);
  b.lineTo(3,-3);b.bezierCurveTo(10,-3,11,4,5,4);b.quadraticCurveTo(-7,5,-7,2);
 },1.3);
 if(id!=='rose-flat')rounded(c,-7,1,15,3,1.5,id==='oxford'?'#ae704e':id==='astral-boots'?'#ffc864':id==='honey-rain'?'#da8240':milk,edge,.9);
 if(tall)rounded(c,-7,-8,10,3,1.4,id==='honey-rain'?'#ed9240':milk,edge,.9);
 if(id==='oxford'){
  line(c,'#eac993',.82,b=>{b.moveTo(-2,-2);b.lineTo(1,0);b.moveTo(1,-2);b.lineTo(-2,0)});
  ellipse(c,5,-1,1.8,.65,'#f2e3dd');
 }else if(id==='astral-boots'){
  sparkle(c,-3,-4,3.2,'#ffda6a');ellipse(c,5,-1,1.4,.7,'#c4b5ff');
 }else if(id==='mint-clogs'){
  line(c,edge,1,b=>{b.moveTo(-7,-3);b.quadraticCurveTo(-4,1,-1,-2)});
  ellipse(c,-2,-2,1.4,1.4,'#ffdb66');
  for(const dx of [1,3.3,5.6])ellipse(c,dx,-1,.65,.65,edge);
 }else if(id==='berry-runners'||id==='blue-high'){
  ellipse(c,6,0,2,1.1,milk);
  for(const dx of [0,2])line(c,milk,1.2,b=>{b.moveTo(dx,-2.7);b.lineTo(dx+1,-.6)});
  if(tall)sparkle(c,-4,-2,2.2,'#ffde73');
 }else if(id==='rose-flat'){
  for(const d of [-1,1])ellipse(c,2+d*2,-3,2.1,1.6,'#ffbdca',edge,.8,d*-.36);
  ellipse(c,2,-3,1.2,1.2,'#ffdf71');
 }else ellipse(c,5,-1,1.6,.7,milk);
 c.restore();
}
function itemArt(c,id,worn=false){
 if(id==='cowboy-scarf'){
  c.save();c.translate(0,-6);c.scale(2.25,2.25);neckwear(c,id);c.restore();return;
 }
 if(Object.hasOwn(soles,id)){
  c.save();c.scale(2.45,2.45);
  shoe(c,id,-8,-4,-1);shoe(c,id,8,6,1);c.restore();return;
 }

 if(id==='enter-key')return keycap(c,0);
 if(cafeCharms.has(id))return cafeCharm(c,id);
 if(id==='choco-baguette'){
  sparkle(c,-31,-11,6,'#ffb649');sparkle(c,29,12,5,'#f7a142');
  chocolateChip(c,17,28,4,.3);chocolateChip(c,-16,-31,3,-.4);
  c.save();c.rotate(.72);cocoaLoaf(c);c.restore();return;
 }
 if(cafeWeapons.has(id)){c.save();c.rotate(.47);cafeWeapon(c,id);c.restore();return;}
 if(themedWeapons.has(id)){c.save();c.rotate(.53);weaponArt(c,id);c.restore();return}
 if(typeof couture==='function'&&couture(c,id,worn))return;
 if(['star-wand','leaf-sword','rainbow-staff','moon-hammer','wax-ball'].includes(id)){
  c.save();c.rotate(.49);weaponArt(c,id);c.restore();return;
 }
 c.save();
 const coats={'blue-coat':'#80b9dd','pink-coat':'#edaab9','mint-coat':'#9fd8b4','purple-cape':'#b8a0d8','sunny-vest':'#f1cb77','coral-coat':'#ef9984','sky-overalls':'#87bfe2','penguin-pajamas':'#344f60','leopard-dress':'#d7aa72','trench-coat':'#c5a47e','dino-suit':'#7fba91','cloud-hoodie':'#b9d9e8'};
 if(coats[id]){
  const sleeveless=id==='sunny-vest',outline=b=>{if(sleeveless){b.moveTo(-18,-33);b.lineTo(-28,-20);b.quadraticCurveTo(-18,-15,-21,-2);b.lineTo(-24,34);b.quadraticCurveTo(0,39,24,34);b.lineTo(21,-2);b.quadraticCurveTo(18,-15,28,-20);b.lineTo(18,-33);b.quadraticCurveTo(0,-15,-18,-33);return;}b.moveTo(-18,-32);b.lineTo(-34,-21);b.lineTo(-43,10);b.lineTo(-27,15);b.lineTo(-21,3);b.lineTo(-22,35);b.lineTo(22,35);b.lineTo(21,3);b.lineTo(27,15);b.lineTo(43,10);b.lineTo(34,-21);b.lineTo(18,-32);b.quadraticCurveTo(0,-19,-18,-32);};
  shape(c,coats[id],'#786f76',outline,2.6);
  line(c,'#fff8dfad',1.75,b=>{b.moveTo(-17,31);b.quadraticCurveTo(0,35,17,31);});
  if(id==='leopard-dress'){
   c.save();c.beginPath();outline(c);c.closePath();c.clip();
   for(const yy of [-29,-19,-9,1,11,21,31])for(const xx of [-36,-24,-12,0,12,24,36])leopardSpot(c,xx+((yy+29)%20?4:0),yy,3.8);
   c.restore();shape(c,'#f5d36c','#876b40',b=>{b.moveTo(-20,-30);b.lineTo(-7,-32);b.lineTo(20,32);b.lineTo(11,34);},1.4);
   for(const yy of [17,24,31])line(c,'#a47143',1.4,b=>{b.moveTo(-20,yy);b.lineTo(21,yy+2);});
  }else if(id==='trench-coat'){
   shape(c,'#f0d4ad','#80634e',b=>{b.moveTo(-19,-31);b.lineTo(-1,-10);b.lineTo(-17,2);b.lineTo(-26,-20);b.moveTo(19,-31);b.lineTo(1,-10);b.lineTo(17,2);b.lineTo(26,-20);},1.8);
   rounded(c,-24,6,48,8,3,'#906f53','#725a48',1.4);rounded(c,12,4,10,12,3,'#f7e4bd','#80634e',1.5);
   for(const [x,y] of [[-6,-2],[8,-2],[-6,17],[8,17]])ellipse(c,x,y,2.5,2.5,'#6c5848');
   for(const x of [-30,30])rounded(c,x-8,3,16,7,3,'#e6c59e','#80634e',1.3);
   for(const x of [-15,15])line(c,'#97795d',1.5,b=>{b.moveTo(x,25);b.lineTo(x,34);});
  }else if(id==='penguin-pajamas'){
   ellipse(c,0,2,20,29,'#fff9ed','#d4d3c4',1.2);ellipse(c,-3,-11,3,3,'#e7a766');ellipse(c,3,-11,3,3,'#e7a766');shape(c,'#efbc5b',null,b=>{b.moveTo(-6,-5);b.lineTo(6,-5);b.lineTo(0,1);});for(const dx of [-28,28])ellipse(c,dx,-3,8,16,'#405d6b');
  }else if(id==='dino-suit'){
   for(const yy of [-23,-9,5,19,32])shape(c,'#e5e5a6','#658b67',b=>{b.moveTo(20,yy-5);b.lineTo(33,yy);b.lineTo(20,yy+5);},1);
   shape(c,'#6eab83','#527b66',b=>{b.moveTo(18,16);b.quadraticCurveTo(45,20,43,40);b.lineTo(18,29);},1);ellipse(c,0,1,13,18,'#bad9aa');
  }else if(id==='cloud-hoodie'){
   for(const dx of [-16,-7,3,13])ellipse(c,dx,-22,10,7,'#f4faf3');for(const [dx,dy] of [[-8,8],[0,4],[8,8]])ellipse(c,dx,dy,10,7,'#f7faf7');line(c,'#fff9ea',2,b=>{b.moveTo(-9,-21);b.lineTo(-11,-3);b.moveTo(9,-21);b.lineTo(11,-3);});
  }else if(id==='sky-overalls'){
   for(const dx of [-15,15])rounded(c,dx-5,-30,10,46,3,'#5d9fca','#457da8',1);rounded(c,-18,-6,36,27,5,'#9cd3eb','#508eb5',1.8);rounded(c,-9,4,18,12,3,'#e5f0d9');ellipse(c,0,10,3,3,'#e4b86a');
  }else if(id==='purple-cape'){
   shape(c,'#8c78b8',null,b=>{b.moveTo(-18,-28);b.lineTo(-30,38);b.quadraticCurveTo(0,46,30,38);b.lineTo(18,-28);});sparkle(c,0,-4,12,'#ffe9ad');
  }else if(id==='sunny-vest'){
   line(c,'#a8774a',2.4,b=>{b.moveTo(0,-13);b.lineTo(0,34);});for(const x of [-13,13])rounded(c,x-6,9,12,10,2,'#ffe5a3','#b68656',1.3);ellipse(c,-12,-3,4,4,'#fff2bd','#bd8944',1.1);
  }else{
   shape(c,'#fff8e8',null,b=>{b.moveTo(-16,-31);b.lineTo(0,-10);b.lineTo(16,-31);b.lineTo(8,-22);b.lineTo(0,-15);b.lineTo(-8,-22);});
   for(const yy of [-4,10,24])ellipse(c,2,yy,2.2,2.2,'#fff4d8');
   if(id==='pink-coat')for(const xx of [-14,14])ellipse(c,xx,29,9,4,'#f9d1da');
   if(id==='coral-coat')for(const xx of [-16,-5,6,17])ellipse(c,xx,33,6,3,'#ffe1c8');
   if(id==='mint-coat')for(const xx of [-18,18])ellipse(c,xx,8,6,5,'#e8f5df');
   if(id==='blue-coat')for(const xx of [-15,15])rounded(c,xx-6,10,12,8,2,'#a7d9ee','#5d9abf',1);
  }
 }else if(id==='red-bow'){
  ellipse(c,-20,0,23,16,'#e995a0','#955c66',2.8);ellipse(c,20,0,23,16,'#e995a0','#955c66',2.8);ellipse(c,0,0,9,9,'#f7c3ac','#955c66',2);
 }else if(id==='star-clip'){rounded(c,-34,12,65,9,4,'#e8aa85','#9e6e61',2);sparkle(c,1,-4,31,'#d9a95e');sparkle(c,1,-4,27,'#f9d583');sparkle(c,-5,-8,7,'#fff4bc');
 }else if(id==='flower-pin'){
  for(let j=0;j<7;j++){const a=j*tau/7;ellipse(c,Math.cos(a)*18,Math.sin(a)*18,13,13,'#f0aab3','#bd7b8d',1.5);}ellipse(c,0,0,12,12,'#f9d47f','#ae8b55',2);
 }else if(['yellow-hat','blue-cap','straw-hat'].includes(id)){
  const blue=id==='blue-cap',straw=id==='straw-hat';
  ellipse(c,0,25,43,8,straw?'#dcba7b':blue?'#79a8cb':'#e2bb70','#9a7659',2.4);
  rounded(c,-30,-27,60,49,straw?14:blue?17:11,straw?'#f0d497':blue?'#a0cee8':'#f4d78a','#8f755e',2.6);
  rounded(c,-30,7,60,10,3,straw?'#e4a4a5':blue?'#6e9dc4':'#b78867');
  if(straw){for(let y=-21;y<5;y+=8)for(let x=-22;x<22;x+=12)line(c,'#d4b37c',1,b=>{b.moveTo(x,y);b.lineTo(x+6,y+3);});ellipse(c,18,8,5,4,'#f6eee2');}
  if(blue){line(c,'#eaf7f9',2,b=>{b.moveTo(0,-26);b.lineTo(0,7);});ellipse(c,0,-10,6,6,'#fff4d3');ellipse(c,0,-10,2,2,'#6b97b3');}
  if(!blue&&!straw){for(const x of [-18,0,18])ellipse(c,x,-16,2,2,'#fff2cf');shape(c,'#f9eee1',null,b=>{b.moveTo(-9,-4);b.lineTo(0,2);b.lineTo(9,-4);});}
 }else if(id==='moon-crown'){
  shape(c,'#e8d49a','#a88758',b=>{b.moveTo(-38,-12);b.lineTo(-31,-32);b.lineTo(-15,-12);b.lineTo(0,-38);b.lineTo(15,-12);b.lineTo(31,-32);b.lineTo(38,-12);b.lineTo(30,20);b.lineTo(-30,20);},2.5);ellipse(c,0,0,7,7,'#c5bbef');
 }else if(id==='star-glasses'){
  for(const xx of [-22,22]){c.save();c.translate(xx,0);sparkle(c,0,0,23,'#f4ca6c');ellipse(c,0,0,10,10,'#b8dae0','#8b735b',1.5);line(c,'#fff8e6',2,b=>{b.moveTo(-7,-7);b.lineTo(-2,-9);});c.restore();}
  line(c,'#9e795a',3,b=>{b.moveTo(-5,-3);b.quadraticCurveTo(0,-8,5,-3);b.moveTo(-43,-3);b.lineTo(-48,-6);b.moveTo(43,-3);b.lineTo(48,-6);});
 }else if(['green-bag','cloud-bag','orange-satchel'].includes(id)){
  const cloud=id==='cloud-bag',orange=id==='orange-satchel',base=cloud?'#dcecf5':orange?'#e8a36e':'#8dc19b';
  if(!worn)line(c,'#95765a',5,b=>{b.moveTo(-24,-15);b.quadraticCurveTo(0,-52,24,-15);});
  rounded(c,-29,-20,58,52,cloud?18:10,base,cloud?'#829fb3':orange?'#a97054':'#597f67',2.5);
  if(cloud){for(const [x,y] of [[-17,-5],[-5,-13],[9,-12],[20,-4]])ellipse(c,x,y,12,10,'#f6faf7','#b7d0dc',1);ellipse(c,0,14,10,5,'#fff');}
  else if(orange){rounded(c,-26,-14,52,14,7,'#f5c28f','#b67d5c',1);ellipse(c,0,3,8,7,'#ffd098','#ae795c',1.4);ellipse(c,0,3,2,2,'#805940');}
  else {rounded(c,-22,-9,44,29,7,'#aed9ad','#709b75',1);ellipse(c,0,1,5,5,'#f8e4ae');for(const x of [-19,19])ellipse(c,x,22,2,2,'#f4edd3');}
 }else if(id==='pearl-necklace'){line(c,'#aa8d67',3,b=>{b.arc(0,-14,29,0,Math.PI);});ellipse(c,0,25,12,12,'#fff8e3','#baaa8c',2);
 }else if(id==='heart-necklace'){
  line(c,'#aa8d67',3,b=>{b.arc(0,-14,29,0,Math.PI);});ellipse(c,-10,11,15,15,'#e894a2');ellipse(c,10,11,15,15,'#e894a2');shape(c,'#e894a2',null,b=>{b.moveTo(-25,14);b.lineTo(0,38);b.lineTo(25,14);});
 }else if(id==='dino-hood'){
  shape(c,'#85ba91','#557f63',b=>{b.moveTo(-32,12);b.quadraticCurveTo(-33,-26,0,-30);b.quadraticCurveTo(32,-26,32,12);b.quadraticCurveTo(0,33,-32,12);},2.5);
  for(const x of [-23,-8,8,23])shape(c,'#d7e8a6','#678c63',b=>{b.moveTo(x-7,-21);b.lineTo(x,-39);b.lineTo(x+7,-20);},1.5);
  ellipse(c,-10,-5,3,4,'#426c53');ellipse(c,11,-5,3,4,'#426c53');ellipse(c,20,8,4,3,'#a0d4a2');
  for(const x of [-17,-5,7,19])shape(c,'#fff8e5',null,b=>{b.moveTo(x-5,17);b.lineTo(x,25);b.lineTo(x+5,17);});
 }else if(id==='butterfly-headband'){
  if(!worn)line(c,'#a27386',5,b=>{b.arc(0,18,35,Math.PI*1.05,Math.PI*1.95);});
  for(const side of [-1,1]){c.save();c.scale(side,1);ellipse(c,16,-12,18,22,'#e8a5d4','#a76eaa',2);ellipse(c,28,8,13,15,'#c5b3e7','#a76eaa',2);ellipse(c,18,-14,5,7,'#fff0d6');c.restore();}
  rounded(c,-4,-27,8,40,4,'#eecc89','#a67583');for(const x of [-4,4])line(c,'#947391',1.3,b=>{b.moveTo(x,-26);b.lineTo(x*2,-38);});
 }else if(id==='photo-bunny'){
  if(!worn)line(c,'#ad8299',5,b=>{b.arc(0,15,36,Math.PI*1.04,Math.PI*1.96);});
  for(const x of [-19,19]){c.save();c.translate(x,-10);c.rotate(x<0?-.13:.13);ellipse(c,0,-8,10,32,'#f5dce5','#a58298',2.5);ellipse(c,0,-10,4.5,23,'#edaabf');c.restore();}
  ellipse(c,0,21,7,4,'#eeb3c5');sparkle(c,0,21,3,'#fff9ec');
 }else if(id==='ugly-boots'){
  for(const x of [-22,22]){rounded(c,x-16,-28,32,46,9,'#ae8067','#755948',2.5);rounded(c,x-17,-30,34,14,7,'#f6e8cf','#ac957f',2);rounded(c,x-20,12,42,14,7,'#c49374','#80604f',2);line(c,'#f6e7d1',2,b=>{b.moveTo(x-9,-11);b.lineTo(x+9,-11);});for(const y of [-7,3])ellipse(c,x+10,y,2,2,'#e9d1af');}
 }else if(id==='narrow-shades'){
  for(const x of [-23,23]){shape(c,'#354653','#74655d',b=>{b.moveTo(x-20,-9);b.lineTo(x+19,-9);b.lineTo(x+13,7);b.quadraticCurveTo(x,13,x-15,6);},2.2);line(c,'#a0c2c6',2,b=>{b.moveTo(x-13,-5);b.lineTo(x-5,-6);});}
  line(c,'#73615d',3,b=>{b.moveTo(-4,-6);b.quadraticCurveTo(0,-10,4,-6);b.moveTo(-44,-6);b.lineTo(-49,-8);b.moveTo(44,-6);b.lineTo(49,-8);});
 }else if(id==='heart-shades'){
  for(const x of [-22,22]){shape(c,'#dc809e','#a4647b',b=>{b.moveTo(x,-9);b.bezierCurveTo(x-22,-28,x-31,0,x,21);b.bezierCurveTo(x+31,0,x+22,-28,x,-9);},2.5);ellipse(c,x-8,-5,5,2,'#fff4f4a0');}
  line(c,'#ac7184',3,b=>{b.moveTo(-3,-7);b.lineTo(3,-7);});
 }else if(id==='photo-mustache'){
  rounded(c,-2,-33,4,64,2,'#b48a72','#846954',1.5);
  shape(c,'#58473e','#493932',b=>{b.moveTo(0,9);b.bezierCurveTo(-18,-2,-22,17,-40,8);b.quadraticCurveTo(-35,28,-14,23);b.quadraticCurveTo(-5,24,0,16);b.quadraticCurveTo(5,24,14,23);b.quadraticCurveTo(35,28,40,8);b.bezierCurveTo(22,17,18,-2,0,9);},2);
  for(const x of [-24,24])line(c,'#806b5d',1,b=>{b.moveTo(x-5,13);b.lineTo(x+5,14);});
 }else if(id==='scarf-charm'){
  rounded(c,-33,-13,66,23,10,'#ec9da7','#a9687a',2.5);
  shape(c,'#e4889b','#a9687a',b=>{b.moveTo(-8,4);b.lineTo(0,9);b.lineTo(9,4);b.lineTo(22,36);b.lineTo(2,28);b.lineTo(-18,35);},2);
  for(const x of [-18,16])ellipse(c,x,-2,10,6,'#f6b5bb');ellipse(c,0,0,5,5,'#fff1d8');
  for(const x of [-11,3,14])line(c,'#fce2d4',1.4,b=>{b.moveTo(x,12);b.lineTo(x+4,27);});
 }
 else if(['dujjonku','spring-bibimbap','bukangi','fruit-mochi','pizza-sulgi','meringue-roll','godiva-crepe'].includes(id)){specialMotif(c,id);
 }
 c.restore();
}
function trailHero(c,x,y,s,t){momo(c,x,y,{time:t,face:1,vy:0,hurt:0,walk:false,grounded:true,animal:s.animal,equipped:{...s.equipped,mount:null,weapon:null}})}return {draw,previewAvatar,itemIcon,trailHero,portrait,miniGameCabinet};
})();
