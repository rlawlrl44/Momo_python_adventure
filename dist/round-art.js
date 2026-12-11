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
// A single garment painting is shared by the shop card and the worn avatar.
// Keep the simple canvas fallback for browsers that have not loaded an asset yet.
const outfitIds=['blue-coat','pink-coat','mint-coat','coral-coat','purple-cape','sunny-vest','sky-overalls','penguin-pajamas','leopard-dress','trench-coat','dino-suit','cloud-hoodie'];
const outfitImages={};
const bossImages={};
if(typeof Image!=='undefined')for(const id of ['grammar','structure','clock','function','module','fileghost','robot','eda']){
 const art=new Image();bossImages[id]=art;
 art.onload=()=>window.dispatchEvent(new Event('momo-outfit-art-ready'));
 art.src='./bosses/'+id+'.webp';
}
if(typeof Image!=='undefined')for(const id of outfitIds){
 const art=new Image();outfitImages[id]=art;
 art.onload=()=>window.dispatchEvent(new Event('momo-outfit-art-ready'));
 art.src='./outfits/'+id+'.webp';
}
function readyOutfit(id){const art=outfitImages[id];return art?.complete&&art.naturalWidth?art:null;}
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
function specialMotif(c,id,t=0){
 if(id==='dujjonku'){
  ellipse(c,-4,1,29,27,'#75503e','#52372e',2.5);ellipse(c,3,1,22,21,'#a37857','#593e33',1.5);
  ellipse(c,8,1,17,17,'#73a45a','#4d6f42',1.6);
  for(let j=0;j<12;j++){const a=j*tau/12;line(c,j%3?'#d5b36a':'#a9c574',1.6,b=>{b.moveTo(8+Math.cos(a)*4,1+Math.sin(a)*4);b.lineTo(8+Math.cos(a)*14,1+Math.sin(a)*14);});}
  ellipse(c,-20,-12,8,4,'#b78b6c88');
 }else if(id==='wax-ball'){
  ellipse(c,0,0,28,28,'#b6cce5','#738eac',2.5);
  shape(c,'#f0b6cf',null,b=>{b.moveTo(-27,-4);b.quadraticCurveTo(-25,-27,0,-28);b.quadraticCurveTo(24,-26,28,-4);b.quadraticCurveTo(4,7,-27,-4);});
  shape(c,'#fff5ee',null,b=>{b.moveTo(-8,-10);b.quadraticCurveTo(-14,-17,-19,-10);b.quadraticCurveTo(-22,-3,-8,6);b.quadraticCurveTo(6,-3,3,-10);b.quadraticCurveTo(-2,-17,-8,-10);});
  line(c,'#77849c',2,b=>{b.moveTo(11,7);b.lineTo(4,14);b.lineTo(10,19);b.moveTo(-17,14);b.lineTo(-11,21);});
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
function momo(c,x,y,a){
 const gait=a.walk&&a.grounded?Math.sin(a.time/66):0;
 const attacking=a.attackPhase>0;
 const bob=a.grounded?(a.walk?Math.abs(gait)*-2.6:Math.sin(a.time/310)*.85):0;
 const earBend=a.grounded?(a.walk?gait*.1:Math.sin(a.time/410)*.035):Math.min(.32,Math.max(-.27,a.vy*.024))+.07;
 ellipse(c,x,a.grounded?y-1:y+4,19,4,'#385e4d38');
 c.save();c.translate(x,y+bob-(a.pose==='jump'?14:0)+(a.pose==='sit'?5:0));if(a.face<0)c.scale(-1,1);
 if(a.hurt&&a.hurt%12>7)c.globalAlpha=.53;
 const animal=a.animal||'rabbit';
 const fur={rabbit:'#fff2d9',tiger:'#efb36c',lion:'#eac188',fox:'#e8a37c',bear:'#bfa38b',cat:'#d5c6dc'}[animal];
 const coat={outfit:{'blue-coat':'#80b9dd','pink-coat':'#edaab9','mint-coat':'#9fd8b4','purple-cape':'#b8a0d8','sunny-vest':'#f1cb77','coral-coat':'#ef9984','sky-overalls':'#87bfe2','penguin-pajamas':'#344f60','leopard-dress':'#dcae58','trench-coat':'#c5a47e','dino-suit':'#7fba91','cloud-hoodie':'#b9d9e8'}}.outfit[a.equipped?.outfit]||'#91bf86';
 if(animal==='rabbit')ears(c,earBend,fur);
 else if(animal==='lion')ellipse(c,1,-35,30,27,'#b58157',ink,2);
 else for(const dx of [-16,16]){
  if(animal==='fox'||animal==='cat'||animal==='tiger')shape(c,fur,ink,b=>{b.moveTo(dx-9,-43);b.lineTo(dx,-62);b.lineTo(dx+9,-43);});
  else ellipse(c,dx,-49,9,9,fur,ink);
 }
 ellipse(c,-18,-17,9,8,fur,ink,1.9);
 ellipse(c,-9+gait*5,-3-(a.pose==='sit'?0:a.grounded?Math.max(-gait,0)*4:3),8,5,fur,ink,2);
 ellipse(c,10-gait*5,-3-(a.pose==='sit'?0:a.grounded?Math.max(gait,0)*4:4),8,5,fur,ink,2);
 if(a.equipped?.outfit==='purple-cape')shape(c,'#a791d0','#71628e',b=>{b.moveTo(-12,-27);b.lineTo(17,-27);b.lineTo(25,-2);b.quadraticCurveTo(3,5,-22,-2);},1.6);
 ellipse(c,1,-15,19,15,coat,ink,2.1);
 const outfit=a.equipped?.outfit;
 const garment=readyOutfit(outfit);
 if(garment){
  // Keep the animal's body and feet unchanged. The same garment art is clipped
  // to its existing silhouette, without stretching its original proportions.
  c.save();c.beginPath();c.moveTo(-18,-29);c.lineTo(-30,-20);c.lineTo(-28,-9);
  c.lineTo(-21,-8);c.lineTo(-23,6);c.quadraticCurveTo(0,14,23,6);
  c.lineTo(21,-8);c.lineTo(28,-9);c.lineTo(30,-20);c.lineTo(18,-29);c.closePath();c.clip();
  const width=56,height=width*garment.naturalHeight/garment.naturalWidth;
  c.drawImage(garment,-width/2,-38,width,height);c.restore();
 }else if(outfit==='leopard-dress'){
  shape(c,'#e9bb61','#694a37',b=>{b.moveTo(-17,-19);b.lineTo(17,-19);b.lineTo(24,3);b.quadraticCurveTo(0,12,-24,3);},2);
  c.save();c.beginPath();c.moveTo(-17,-19);c.lineTo(17,-19);c.lineTo(24,3);c.quadraticCurveTo(0,12,-24,3);c.closePath();c.clip();
  for(const [xx,yy,rr] of [[-15,-12,3.5],[-5,-14,3.8],[6,-13,3.3],[16,-10,3.7],[-18,-3,3.3],[-8,-4,3.9],[3,-4,3.6],[14,-2,3.7],[-13,5,3.3],[-1,5,3.8],[11,5,3.6]])leopardSpot(c,xx,yy,rr);
  c.restore();
  for(const dx of [-18,18]){ellipse(c,dx,-17,6.5,7,'#e9bb61','#694a37',1.2);leopardSpot(c,dx,-17,3.2);}
  line(c,'#f7d889',3,b=>{b.moveTo(-12,-24);b.lineTo(10,-6);});
  line(c,'#9d6d40',1.7,b=>{b.moveTo(-20,5);b.quadraticCurveTo(0,10,20,5);});
 }else if(outfit==='trench-coat'){
  shape(c,'#d5b18b','#795f4c',b=>{b.moveTo(-17,-19);b.lineTo(17,-19);b.lineTo(22,5);b.quadraticCurveTo(0,8,-22,5);},1.6);
  for(const dx of [-9,9])shape(c,'#f1d3a6','#977354',b=>{b.moveTo(dx,-23);b.lineTo(0,-12);b.lineTo(dx,-10);},1);
  rounded(c,-17,-9,34,4,2,'#8d6b53');rounded(c,7,-11,6,7,2,'#efdbb4','#806953',1);
  for(const [dx,dy] of [[-5,-17],[5,-17],[-5,-4],[5,-4]])ellipse(c,dx,dy,1.6,1.6,'#695747');
  for(const dx of [-15,15])line(c,'#907158',1.5,b=>{b.moveTo(dx,-2);b.lineTo(dx+3,2);});
 }else if(outfit==='penguin-pajamas'){ellipse(c,1,-14,12,12,'#fff8ea');ellipse(c,0,-23,4,2,'#efb85c');for(const dx of [-15,15])ellipse(c,dx,-16,5,10,'#344f60');
 }else if(outfit==='dino-suit'){for(const dx of [-14,-3,8,18])shape(c,'#d8e8a5','#608866',b=>{b.moveTo(dx-4,-26);b.lineTo(dx,-35);b.lineTo(dx+4,-26);},1);shape(c,'#80b98a',null,b=>{b.moveTo(16,-11);b.quadraticCurveTo(32,-4,29,1);b.lineTo(15,-4);});ellipse(c,0,-14,7,5,'#bfe1a6');
 }else if(outfit==='cloud-hoodie'){for(const dx of [-12,-4,5,13])ellipse(c,dx,-23,6,5,'#f4faf3');line(c,'#eef9f4',1.8,b=>{b.moveTo(-7,-20);b.lineTo(-8,-11);b.moveTo(7,-20);b.lineTo(8,-11);});
 }else if(['blue-coat','pink-coat','mint-coat','coral-coat'].includes(outfit)){shape(c,'#fff9e8',null,b=>{b.moveTo(-9,-26);b.lineTo(0,-16);b.lineTo(9,-26);b.lineTo(5,-18);b.lineTo(0,-14);b.lineTo(-5,-18);});for(const yy of [-13,-6])ellipse(c,2,yy,1.6,1.6,'#fff1d9');if(outfit==='pink-coat')for(const dx of [-11,11])ellipse(c,dx,-5,4,2,'#fbd7dc');if(outfit==='coral-coat')for(const dx of [-12,0,12])ellipse(c,dx,-2,5,2,'#f6cbb5');
 }else if(outfit==='sky-overalls'){for(const dx of [-9,9])rounded(c,dx-3,-27,6,16,2,'#5a9cc3');rounded(c,-10,-17,20,12,3,'#7dc3e4','#4f89ac',1);ellipse(c,0,-12,3,2,'#ffe39b');
 }else if(outfit==='sunny-vest'){ellipse(c,0,-14,6,6,'#ffec9c');for(let j=0;j<7;j++){const a=j*tau/7;line(c,'#ffeb99',1.2,b=>{b.moveTo(Math.cos(a)*7,-14+Math.sin(a)*7);b.lineTo(Math.cos(a)*10,-14+Math.sin(a)*10);});}
 }else if(outfit==='purple-cape'){sparkle(c,3,-15,5,'#f9e6ac');}
 if(a.equipped?.accessory==='ugly-boots')for(const dx of [-10,10])rounded(c,dx-9,-7,18,11,5,'#b99075','#806752',1);
 if(a.equipped?.outfit==='sunny-vest')for(const dx of [-4,5])ellipse(c,dx,-16,1.5,1.5,'#ffecaa');
 shape(c,'#dca36e','#996f53',b=>{b.moveTo(-15,-23);b.quadraticCurveTo(-2,-14,3,-12);b.lineTo(2,-8);b.quadraticCurveTo(-8,-12,-18,-18);},1.3);
 rounded(c,-18,-19,12,12,4,'#dfa974','#996f53',1.5);
 ellipse(c,18,-18,5.7,7,fur,ink,1.7,.42);
 ellipse(c,1,-34,25,19,fur,ink,2.25);ellipse(c,-8,-44,11,3,'#fffaf0aa');
 if(animal==='tiger')for(const dx of [-14,0,14])line(c,'#9a654b',2.5,b=>{b.moveTo(dx,-52);b.lineTo(dx+2,-46);});
 if(animal==='fox')ellipse(c,2,-25,15,7,'#fff3df');
 if(animal==='cat')for(const side of [-1,1])line(c,'#776477',1.3,b=>{b.moveTo(side*10,-30);b.lineTo(side*23,-33);});
 ellipse(c,-12,-31,5,3,'#efb1a1');ellipse(c,16,-31,5,3,'#efb1a1');
 const blink=a.time%4400>4250;
 for(const dx of [-7,10]){
  if(attacking)line(c,'#554739',2.2,b=>{b.moveTo(dx-4,-39);b.lineTo(dx+2,-35);});
  else if(a.expression==='wink'&&dx===10)line(c,'#554739',2,b=>{b.moveTo(dx-3,-36);b.quadraticCurveTo(dx,-33,dx+4,-36);});
  else if(a.expression==='sleepy')line(c,'#554739',2,b=>{b.moveTo(dx-3,-36);b.quadraticCurveTo(dx,-34,dx+4,-36);});
  else if(blink)line(c,'#554739',1.8,b=>{b.moveTo(dx-2,-36);b.lineTo(dx+2,-36);});
  else ellipse(c,dx,-36.5,1.7,2.7,'#554739');
 }
 if(attacking){
  ellipse(c,2,-27,7,7,'#784d4b','#704b42',1.4);
  shape(c,'#fff5dd',null,b=>{b.moveTo(-3,-32);b.lineTo(0,-28);b.lineTo(3,-32);});
  ellipse(c,2,-24,3,1.5,'#e2969b');
 }else if(a.expression==='surprise')ellipse(c,2,-30,3.5,4,'#80564e');
 else if(a.expression==='grin'){ellipse(c,2,-31,7,3.8,'#9b5d5c');line(c,'#fff9e8',2,b=>{b.moveTo(-3,-33);b.lineTo(7,-33);});}
 else line(c,'#725a49',1.55,b=>{b.moveTo(0,-32);b.quadraticCurveTo(2,-29,5,-32);});
 if(!attacking&&(a.pose==='wave'||a.pose==='peace')){
  line(c,fur,8,b=>{b.moveTo(17,-19);b.lineTo(22,-44);});
  ellipse(c,22,-45,5,5,fur,ink,1.5);
  if(a.pose==='peace')for(const dx of [-3,3])line(c,ink,1.6,b=>{b.moveTo(22+dx,-48);b.lineTo(22+dx*1.5,-57);});
 }
 if(['green-bag','cloud-bag','orange-satchel'].includes(a.equipped?.accessory)){
  const cloud=a.equipped.accessory==='cloud-bag';rounded(c,-23,-23,13,16,cloud?7:4,cloud?'#d6e5f4':'#85b990',cloud?'#8fa7bc':'#53735c');
 }
 if(a.equipped?.accessory==='heart-necklace'){
  ellipse(c,-3,-18,4,4,'#ea8494');ellipse(c,3,-18,4,4,'#ea8494');
  shape(c,'#ea8494',null,b=>{b.moveTo(-7,-17);b.lineTo(0,-8);b.lineTo(7,-17);});
 }
 if(a.equipped?.accessory==='pearl-necklace')ellipse(c,0,-10,4,4,'#fff9df','#baaa8c',1);
 if(a.equipped?.accessory==='star-glasses'){
  for(const dx of [-7,10])ellipse(c,dx,-36,7,6,'#fff7c066','#ba9560',1.6);
  line(c,'#ba9560',1.5,b=>{b.moveTo(-1,-37);b.lineTo(4,-37);});
 }
 if(['narrow-shades','heart-shades'].includes(a.equipped?.accessory)){for(const dx of [-7,10])ellipse(c,dx,-36,7,3.6,a.equipped.accessory==='heart-shades'?'#df7793':'#34414b','#6d5261',1.5);line(c,'#6d5261',1.5,b=>{b.moveTo(0,-36);b.lineTo(3,-36);});}
 if(a.equipped?.accessory==='photo-mustache')for(const dx of [-4,4])ellipse(c,dx,-29,4,2,'#55473e');
 if(a.equipped?.accessory==='scarf-charm')rounded(c,-10,-23,20,5,3,'#ec9ca7');
 if(a.equipped?.head==='red-bow'){
  ellipse(c,-11,-53,7,4,'#e78991','#a35f68');ellipse(c,1,-53,7,4,'#e78991','#a35f68');ellipse(c,-5,-53,3,3,'#eebda4');
 }
 if(a.equipped?.head==='yellow-hat'){
  ellipse(c,0,-52,28,5,'#e8c582','#ac8552');rounded(c,-18,-66,36,14,7,'#f2d68f','#ac8552');
 }
 if(a.equipped?.head==='blue-cap'){
  ellipse(c,0,-52,28,5,'#8db9d7','#597f9a');rounded(c,-18,-66,36,14,7,'#a9cee5','#597f9a');
 }
 if(a.equipped?.head==='flower-pin'){
  for(let j=0;j<5;j++){const angle=j*tau/5;ellipse(c,-15+Math.cos(angle)*5,-52+Math.sin(angle)*5,4,4,'#f1a4b1');}ellipse(c,-15,-52,3,3,'#f8d982');
 }
 if(a.equipped?.head==='moon-crown'){
  shape(c,'#e8d49a','#a88758',b=>{b.moveTo(-21,-51);b.lineTo(-18,-67);b.lineTo(-8,-57);b.lineTo(0,-70);b.lineTo(9,-57);b.lineTo(18,-67);b.lineTo(21,-51);},1.8);
  ellipse(c,0,-59,4,4,'#c5bbef');
 }
 if(a.equipped?.head==='straw-hat'){ellipse(c,0,-52,30,5,'#d5ae72','#926f4a');rounded(c,-18,-67,36,16,8,'#eed296','#926f4a');}
 if(a.equipped?.head==='star-clip')sparkle(c,-15,-53,5,'#ffe58e');
 if(a.equipped?.head==='dino-hood'){rounded(c,-24,-62,48,15,8,'#7ab78a','#4e8262',1.5);for(const dx of [-12,0,12])shape(c,'#d4e29b',null,b=>{b.moveTo(dx-5,-62);b.lineTo(dx,-72);b.lineTo(dx+5,-62);});}
 if(['butterfly-headband','photo-bunny'].includes(a.equipped?.head)){for(const dx of [-12,12])ellipse(c,dx,-62,a.equipped.head==='photo-bunny'?6:10,10,a.equipped.head==='photo-bunny'?'#f5d5d7':'#e5a6d8');}
 const weapon=a.equipped?.weapon||a.equipped?.accessory==='star-wand'&&'star-wand';
 if(weapon&&!attacking){
  line(c,'#ad846c',2.7,b=>{b.moveTo(18,-17);b.lineTo(22,-38);});
  if(weapon==='wax-ball'){c.save();c.translate(22,-44);c.scale(.16,.16);specialMotif(c,'wax-ball');c.restore();}
  else sparkle(c,22,-42,7,'#f4d88e');
 }
 if(attacking){
  const swing=-1.2+Math.sin((1-a.attackPhase)*Math.PI)*2.35;
  c.save();c.translate(17,-19);c.rotate(swing);
  ellipse(c,0,-4,7,9,fur,ink,1.7,.4);
  if(a.equipped?.accessory==='green-bag'||a.equipped?.accessory==='cloud-bag'){
   const cloud=a.equipped.accessory==='cloud-bag';rounded(c,-10,-35,20,20,cloud?9:6,cloud?'#d6e5f4':'#84b995',cloud?'#8fa7bc':'#597866',1.8);
   line(c,cloud?'#8fa7bc':'#597866',2,b=>{b.arc(0,-35,6,Math.PI,0);});
  }else{
   rounded(c,-2.5,-36,5,34,2,'#b78159','#845f49',1.5);
   if(weapon==='wax-ball'){line(c,'#b18b68',2,b=>{b.moveTo(0,-38);b.lineTo(0,-48);});c.save();c.translate(0,-54);c.scale(.4,.4);specialMotif(c,'wax-ball');c.restore();}
   else if(weapon==='star-wand')sparkle(c,0,-39,10,'#ffe39b');
   else if(weapon==='rainbow-staff')sparkle(c,0,-39,12,'#f4a8d5');
   else if(weapon==='moon-hammer')rounded(c,-9,-46,18,13,5,'#c8bde8','#7f7798',1.5);
   else ellipse(c,0,-37,8,6,'#9bce91','#618260',1.3,-.35);
   sparkle(c,5,-42,4,'#fff0a6');
  }
  c.restore();
 }
 if(a.equipped?.charm){c.save();const shark=a.equipped.charm==='bukangi';c.translate((shark?Math.sin(a.time/480)*22:0),-85+Math.sin(a.time/(shark?190:320))*4);if(shark)c.rotate(Math.sin(a.time/430)*.16);c.scale(shark&&Math.sin(a.time/550)<0?-.43:.43,.43);specialMotif(c,a.equipped.charm,a.time);c.restore();if(a.equipped.charm==='godiva-crepe')for(const dx of [-15,15])sparkle(c,dx,-106+Math.sin(a.time/280+dx)*5,3,'#f1a4a2');}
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
 const p=npcLooks[i%npcLooks.length];c.save();c.translate(x,y);ellipse(c,0,0,24,5,'#385e4d35');c.translate(0,Math.sin(t/550)*1.1);
 ellipse(c,-11,-45,9,10,p.fur,ink);ellipse(c,11,-45,9,10,p.fur,ink);
 ellipse(c,-9,-2,7,5,p.fur,ink);ellipse(c,10,-2,7,5,p.fur,ink);ellipse(c,0,-13,18,14,p.vest,ink);
 ellipse(c,0,-34,22,17,p.fur,ink,2.1);
 if(i===1){
  shape(c,p.cap,ink,b=>{b.moveTo(-30,-45);b.quadraticCurveTo(-29,-66,0,-67);b.quadraticCurveTo(25,-66,30,-45);b.quadraticCurveTo(0,-40,-30,-45);});ellipse(c,-11,-55,5,3,'#ffefcf');ellipse(c,12,-53,6,2.8,'#ffefcf');
 }else if(i===2){
  shape(c,p.cap,ink,b=>{b.moveTo(-23,-44);b.quadraticCurveTo(-9,-53,2,-66);b.quadraticCurveTo(16,-61,24,-46);});sparkle(c,6,-56,4,'#fff2bc');
 }else{
  ellipse(c,1,-48,25,5,p.cap,ink);rounded(c,-15,-58,30,11,6,p.cap,ink);if(i===0)rounded(c,-5,-56,10,6,2,'#ffe2a2');if(i===3)line(c,'#f4faf0',2,b=>{b.moveTo(-10,-53);b.lineTo(11,-53);});
 }
 for(const xx of [-7,7])ellipse(c,xx,-35,1.8,2.2,p.eye);
 ellipse(c,-13,-29,3.7,2,'#e9978b');ellipse(c,13,-29,3.7,2,'#e9978b');
 line(c,p.eye,1.5,b=>{b.moveTo(-3,-30);b.quadraticCurveTo(0,-27,3,-30);});
 c.restore();
}
function slime(c,x,y,i,t){
 const bob=Math.sin(t/145+x*.015)*2.5, palette=['#9fdca6','#a2dcb8','#d3b2eb','#94d4cf','#efaa9a'];
 ellipse(c,x,y+1,22,5,'#405c4e30');
 c.save();c.translate(x,y);
 shape(c,palette[i],'#5b7d69',b=>{b.moveTo(-22,-3);b.bezierCurveTo(-25,-14,-13,-28-bob,0,-29-bob);b.bezierCurveTo(13,-29-bob,22,-17,23,-5);b.quadraticCurveTo(17,2,0,1);b.quadraticCurveTo(-17,2,-22,-3);},2);
 ellipse(c,-8,-22-bob,6,2.6,'#ffffedb0');ellipse(c,-7,-13,2,2.7,'#47594e');ellipse(c,7,-13,2,2.7,'#47594e');
 ellipse(c,-12,-8,3.6,1.9,'#f3ac9f');ellipse(c,12,-8,3.6,1.9,'#f3ac9f');line(c,'#47594e',1.5,b=>{b.moveTo(-2,-10);b.quadraticCurveTo(0,-7,2,-10);});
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
  rounded(c,-30,-81,60,74,12,'#f2e7c7','#a58b6b',2);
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
 c.save();c.translate(x,y);ellipse(c,0,4,66,12,'#34554a55');
 const art=bossImages[['grammar','structure','clock','function','module','fileghost','robot','eda'][kind]];
 const painted=art?.complete&&art.naturalWidth;
 if(painted){const h=154,w=h*art.naturalWidth/art.naturalHeight;c.drawImage(art,-w/2,-h+5,w,h);}
 else{
 const wobble=Math.sin(t/220)*3;
 const bossColors=['#9777bc','#b68b62','#7799b7','#bd829d','#7c9d8e','#c6b9d7','#7d91a6','#79ab99'];
 shape(c,bossColors[kind]||bossColors[0],'#65527d',b=>{b.moveTo(-56,-5);b.bezierCurveTo(-68,-72,-37,-112+wobble,0,-119+wobble);b.bezierCurveTo(39,-114+wobble,68,-72,56,-5);b.quadraticCurveTo(0,14,-56,-5);},3);
 if(kind===0){for(const [x,y,glyph] of [[-38,-98,'?'],[30,-110,';'],[0,-113,':']]){c.fillStyle='#ffebaf';c.font='bold 19px monospace';c.fillText(glyph,x,y);}}
 if(kind===1){for(let j=0;j<3;j++)rounded(c,-38+j*25,-112,22,24,4,'#e9d5aa','#795c4b');for(const dx of [-28,0,25])ellipse(c,dx,-101,3,3,'#ac8654');}
 if(kind===2){ellipse(c,0,-88,31,29,'#fff5dc','#75839d',3);for(let j=0;j<12;j++){const a=j*tau/12;ellipse(c,Math.cos(a)*24,-88+Math.sin(a)*22,1.3,1.3,'#705c73');}line(c,'#75516f',3,b=>{b.moveTo(0,-88);b.lineTo(0,-108);b.moveTo(0,-88);b.lineTo(14,-81);});}
 if(kind===3){rounded(c,-38,-113,76,31,9,'#f9e4dd','#9c6b85');c.fillStyle='#965a7a';c.font='bold 23px monospace';c.textAlign='center';c.fillText('f(x)',0,-90);}
 if(kind===4){for(let n=0;n<3;n++)rounded(c,-37+n*8,-111+n*8,74-n*16,65-n*16,7,null,'#f1e4ae',2);sparkle(c,0,-84,6,'#fff3bb');}
 if(kind===5){rounded(c,-27,-111,54,57,6,'#faf7f2','#8996b8');c.fillStyle='#b9919f';c.font='bold 19px monospace';c.textAlign='center';c.fillText('404',0,-76);}
 if(kind===6){rounded(c,-42,-117,84,78,13,'#c3d0dc','#58677d',3);for(const dx of [-29,29])ellipse(c,dx,-102,4,4,'#e0af6f');line(c,'#e8bc80',3,b=>{b.moveTo(0,-117);b.lineTo(0,-128);});sparkle(c,0,-131,5,'#fff5bd');}
 if(kind===7){shape(c,'#f4d37e','#a57860',b=>{b.moveTo(-39,-113);b.lineTo(-29,-136);b.lineTo(-14,-117);b.lineTo(0,-143);b.lineTo(16,-117);b.lineTo(30,-136);b.lineTo(39,-113);},2);rounded(c,-35,-113,70,13,4,'#e6bf69','#a57860');for(const [dx,h] of [[-20,12],[-5,21],[10,16],[25,29]])rounded(c,dx-5,-48-h,9,h,2,'#e3e1aa');}
 ellipse(c,-21,-62+wobble,7,10,'#fff9e5');ellipse(c,21,-62+wobble,7,10,'#fff9e5');ellipse(c,-20,-60+wobble,3,6,'#4b3d61');ellipse(c,20,-60+wobble,3,6,'#4b3d61');
 ellipse(c,0,-34+wobble,15,10,'#63496c');sparkle(c,-49,-104,7,'#f7d98f');sparkle(c,52,-99,6,'#e7c4f1');
 }
 const barY=painted?-159:-132;
 rounded(c,-43,barY,86,11,5,'#fff9e5','#725b83');rounded(c,-40,barY+3,80*Math.max(0,Math.min(1,hp/max)),5,2,'#e99fbb');c.restore();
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
function platform(c,p,x,y,w,i){
 if(i===1){
  rounded(c,x+12,y+5,w-24,17,10,'#c39584','#996e61');
  shape(c,'#e49891','#a76f68',b=>{b.moveTo(x,y+7);b.quadraticCurveTo(x+3,y-3,x+22,y-3);b.lineTo(x+w-22,y-3);b.quadraticCurveTo(x+w-3,y-3,x+w,y+7);b.quadraticCurveTo(x+w/2,y+13,x,y+7);});
  for(let j=20;j<w-12;j+=33)ellipse(c,x+j,y+1,4,1.5,'#fff0cf');
 }else{
  rounded(c,x,y,w,24,11,p.earth,'#7369588c');rounded(c,x,y,w,8,4,p.top);
  for(let j=11;j<w-9;j+=31)line(c,i===3?'#d7b58f':p.grass,1.7,b=>{b.moveTo(x+j,y+11);b.lineTo(x+j+6,y+11);});
 }
}
function draw(c,o){
 const {w,camera,z,i,p:hero,t,npcX,gateX,q,s,enemyX}=o;const base=palettes[i%palettes.length];const P=i<6?base:{...base,sky:z.sky,far:z.far,hill:z.back,trees:[z.back,z.far,z.grass],earth:z.soil,grass:z.grass,top:z.grass,shade:z.back};const cave=i===2||i>=12;
 const sky=c.createLinearGradient(0,0,0,410);sky.addColorStop(0,P.sky[0]);sky.addColorStop(1,P.sky[1]);c.fillStyle=sky;c.fillRect(0,0,w,460);
 if(cave){
  for(let j=0;j<31;j++){const x=(j*127+4000-camera*.11)%(w+85)-20,y=44+(j*31)%195;const glow=.62+Math.sin(t/480+j)*.18;c.save();c.globalAlpha=glow;sparkle(c,x,y,j%3+1.7,'#fff2df');c.restore();}
  for(let j=0;j<11;j++){const x=j*125-camera*.21;shape(c,'#655d9280',null,b=>{b.moveTo(x-71,0);b.lineTo(x+66,0);b.quadraticCurveTo(x+36,31,x+2,68+(j%4)*12);b.quadraticCurveTo(x-36,57,x-71,0);});}
 }else{
  ellipse(c,w*.77-camera*.056,i===4?128:99,i===4?43:36,i===4?43:36,'#fff2b9ae');ellipse(c,w*.77-camera*.056,i===4?128:99,i===4?34:28,i===4?34:28,'#fff1b6');
  for(let j=0;j<8;j++)cloud(c,(((j*251+4200-camera*.13-t*.008)%(w+285))+(w+285))%(w+285)-119,65+(j*29)%120,.48+(j%4)*.16);
 }
 for(let j=0;j<13;j++)hill(c,j*209-camera*.22-112,207+(j*47)%90,185,391,P.far);
 for(let j=0;j<15;j++)hill(c,j*164-camera*.36-100,266+(j*33)%57,155,406,P.hill);
 if(i===3){
  shape(c,'#89cfd7',null,b=>{b.moveTo(0,325);b.quadraticCurveTo(w*.45,289,w,322);b.lineTo(w,399);b.lineTo(0,399);});
  for(let j=0;j<17;j++){const x=(j*93+1000-camera*.49)%(w+180)-30,y=333+(j*13)%46;line(c,'#e2faf0a0',2,b=>{b.moveTo(x,y);b.quadraticCurveTo(x+12,y-2,x+29,y);});}
  sail(c,475-camera*.6,357,.91,'#f3c781');sail(c,988-camera*.6,337,.65,'#efae9b');
 }else if(cave){
  for(let j=0;j<22;j++){const x=j*105-camera*.45-85;if(x<-100||x>w+100)continue;crystal(c,x,390,35+(j*19)%116,P.trees[j%3]);}
 }else{
  for(let j=0;j<26;j++){const x=j*101-camera*.52-80;if(x<-100||x>w+104)continue;
   if(i===1&&j%3===2)mushroom(c,x,386,.75+(j%4)*.12,j%2?'#d88e93':'#dfaa89');
   else tree(c,x,385,.63+(j%5)*.19,P.trees,j);
  }
 }
 c.save();c.translate(-camera,0);
 if(i===0||i===4||i===5){cottage(c,195,389,P,i>=4);cottage(c,670,389,P,i===0||i>=4);if(i!==0)cottage(c,1105,389,P,i>=4);}
 if(i===0){tag(c,'2026 스페셜 상점',670,215);c.save();c.translate(670,277);c.scale(.28,.28);specialMotif(c,'dujjonku',t);c.restore();}
 if(i===1){for(let j=0;j<12;j++){const x=130+j*143;if(x>camera-95&&x<camera+w+95)mushroom(c,x,388,.33+(j%4)*.1,P.roof);}}
 if(i===3){for(let j=0;j<13;j++){const x=92+j*133;if(x<camera-40||x>camera+w+45)continue;rounded(c,x,354,8,37,4,'#a28268');rounded(c,x-18,359,47,7,3,'#ba9b7a');}}
 if(cave){for(let j=0;j<15;j++){const x=100+j*131;if(x>camera-75&&x<camera+w+75){crystal(c,x,390,21+j%4*8,P.trees[(j+1)%3]);sparkle(c,x+15,368-j%5*8,3,'#ffeecfc0');}}}
 rounded(c,-8,389,z.span+16,80,[12,12,0,0],P.earth);
 rounded(c,-8,389,z.span+16,10,5,P.top);
 for(let j=Math.max(0,Math.floor((camera-45)/37));j<(camera+w+45)/37;j++){
  const x=j*37,dy=(j*13)%29;
  ellipse(c,x+5,415+dy,5+j%5,2.6,'#fff1d03b');
  if(j%3!==1)ellipse(c,x+1,394,15+j%8,7,P.grass);
  if(!cave&&j%4===0){flower(c,x,389,.82+(j%3)*.21,P.petal);flower(c,x+12,392,.55,'#fdf0af');}
 }
 z.platforms.forEach(([x,y,w])=>platform(c,P,x,y,w,i));
 if(i===0){for(const [x,kind,label] of [[925,'omok','오목'],[1080,'ranking','랭킹'],[1250,'photo','사진관']]){townStation(c,x,389,kind,t);tag(c,label,x,kind==='photo'?266:282);}}
 z.items.forEach(([x,y],n)=>{if(q!==0&&!(s.bags[i]&(1<<n)))trinket(c,x,y,i,t);});
 z.foes.forEach((e,n)=>{if(!o.defeated?.has(n)){const fx=enemyX(e,t);slime(c,fx,389,i,t);const hp=o.foeHP?.[n]??1,max=Math.max(1,Math.ceil(1+i/3));rounded(c,fx-18,348,36,5,3,'#fff5dd','#536e5a');rounded(c,fx-16,349,32*Math.max(0,hp/max),3,2,'#e88894');}});
 for(const drop of o.drops||[]){
  const y=360+Math.sin(t/230+drop.x)*4;
  ellipse(c,drop.x,y,11,11,'#f8d569','#b98b43',2);ellipse(c,drop.x,y,6,7,'#fff3b6');
  sparkle(c,drop.x+13,y-12,4,'#fff4bd');
 }
 if(o.burst&&t-o.burst.started<370){
  const b=o.burst,progress=Math.max(0,(t-b.started)/370),radius=13+b.range*progress;
  c.save();c.globalAlpha=(1-progress)*.85;
  if(['breeze','storm'].includes(b.id))for(let j=0;j<3;j++)ellipse(c,b.x,b.y,(radius*.4+j*17),radius*.19+j*8,null,b.color,3);
  else if(['star','meteor'].includes(b.id))for(let j=0;j<6;j++)sparkle(c,b.x+Math.cos(j*tau/6)*radius*.55,b.y+Math.sin(j*tau/6)*radius*.35,7+j%3*3,b.color);
  else ellipse(c,b.x,b.y,radius,radius*.43,null,b.color,b.id==='rainbow'?10:6);
  const colors=b.id==='rainbow'?['#ff8cad','#ffd983','#9fe5b4','#a4c9ee','#d5b3ed']:[b.color,'#fff5d0'];
  for(let j=0;j<(b.id==='tap'?6:Math.min(28,10+(b.damage||1)*3));j++){
   const a=j*Math.PI*2/(b.id==='tap'?6:Math.min(28,10+(b.damage||1)*3))+progress*1.5;
   sparkle(c,b.x+Math.cos(a)*radius,b.y+Math.sin(a)*radius*.43,3+(1-progress)*6,colors[j%colors.length]);
  }
  c.restore();
 }
 if(i>0)portal(c,48,389,true,t);
 const isBoss=bossZones.includes(i),won=s.bossWins?.includes(i),reward=isBoss&&won?'flag':'';
 if(isBoss&&!won){boss(c,gateX,389,s.bossHPs?.[i]||bossMax(i),t,bossMax(i),Math.floor(i/6));tag(c,z.boss,gateX,190);}
 else portal(c,gateX,389,q===3,t,reward);
 const ready=q===3;
 const gateLabel=isBoss?(won?'완료 깃발':q===3?'보스 공격':'보스 방패'):ready?'열린 포털':'잠긴 포털';
 if(!(gateLabel==='열린 포털'&&o.hideOpenPortalLabel?.has(i)))tag(c,gateLabel,gateX,290);
 resident(c,npcX,389,i,t);
 tag(c,q===0?'! '+z.npc:q===2?'★ '+z.npc:z.npc,npcX,302,q===0||q===2);
 const attackPhase=Math.max(0,(hero.attackUntil-t)/380);
 momo(c,hero.x,hero.y,{time:t,face:hero.face,vy:hero.vy,hurt:hero.hurt,walk:o.walk,grounded:hero.on,animal:s.animal,equipped:s.equipped,attackPhase});
 if(s.bossWins?.length)tag(c,'제'+(Math.floor(Math.max(...s.bossWins)/6)+1)+'단계 보스 돌파자',hero.x,hero.y-120);
 namePlate(c,o.nickname,hero.x,hero.y+22);
 if(o.bubbles?.[o.nickname])speechBubble(c,o.bubbles[o.nickname],hero.x,hero.y-(s.bossWins?.length?150:s.equipped?.charm?115:80),camera,camera+w);
 for(const peer of (o.peers||[]).filter(p=>p.x>camera-30&&p.x<camera+w+30).slice(0,12)){
  momo(c,peer.x,389,{time:t,face:1,vy:0,hurt:0,walk:false,grounded:true,animal:peer.animal,equipped:peer.equipped||{}});
  if(peer.title)tag(c,peer.title,peer.x,289);namePlate(c,peer.nickname,peer.x,411);
  if(o.bubbles?.[peer.nickname])speechBubble(c,o.bubbles[peer.nickname],peer.x,peer.equipped?.charm?274:309,camera,camera+w);
 }
 c.restore();
}
function previewAvatar(canvas,animal,equipped,options={}){
 const c=canvas.getContext('2d');if(!c)return;
 const w=canvas.width,h=canvas.height,scale=equipped?.charm?Math.min(w/110,h/135):Math.min(w/100,h/94);
 c.clearRect(0,0,w,h);
 const sky=c.createLinearGradient(0,0,w,h);sky.addColorStop(0,'#d9f0e3');sky.addColorStop(1,'#fff0d7');
 rounded(c,2,2,w-4,h-4,18,sky,'#c0d3b0',2);
 ellipse(c,w/2,h*.84,w*.27,h*.055,'#80ac8a65');
 c.save();c.translate(w/2,equipped?.charm?h*.87:h*.82);c.scale(scale,scale);
 momo(c,0,0,{time:0,face:1,vy:0,hurt:0,walk:false,grounded:true,animal,equipped,expression:options.expression,pose:options.pose});
 c.restore();
}
function itemIcon(canvas,id){
 const c=canvas.getContext('2d');if(!c)return;
 const w=canvas.width,h=canvas.height;c.clearRect(0,0,w,h);
 const garment=readyOutfit(id);
 if(garment){
  const size=Math.min(w,h)*.98;
  c.drawImage(garment,(w-size)/2,(h-size)/2,size,size);
  return;
 }
 c.save();c.translate(w/2,h/2);c.scale(Math.min(w/100,h/100),Math.min(w/100,h/100));
 const coats={'blue-coat':'#80b9dd','pink-coat':'#edaab9','mint-coat':'#9fd8b4','purple-cape':'#b8a0d8','sunny-vest':'#f1cb77','coral-coat':'#ef9984','sky-overalls':'#87bfe2','penguin-pajamas':'#344f60','leopard-dress':'#d7aa72','trench-coat':'#c5a47e','dino-suit':'#7fba91','cloud-hoodie':'#b9d9e8'};
 if(coats[id]){
  const outline=b=>{b.moveTo(-18,-32);b.lineTo(-34,-21);b.lineTo(-43,10);b.lineTo(-27,15);b.lineTo(-21,3);b.lineTo(-22,35);b.lineTo(22,35);b.lineTo(21,3);b.lineTo(27,15);b.lineTo(43,10);b.lineTo(34,-21);b.lineTo(18,-32);b.quadraticCurveTo(0,-19,-18,-32);};
  shape(c,coats[id],'#786f76',outline,2.6);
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
   ellipse(c,0,2,15,15,'#ffe8a4');for(let j=0;j<9;j++){const a=j*tau/9;line(c,'#fff4ba',2,b=>{b.moveTo(Math.cos(a)*18,2+Math.sin(a)*18);b.lineTo(Math.cos(a)*22,2+Math.sin(a)*22);});}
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
 }else if(id==='star-clip'){sparkle(c,0,0,30,'#f8d780');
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
  line(c,'#95765a',5,b=>{b.moveTo(-24,-15);b.quadraticCurveTo(0,-52,24,-15);});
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
  line(c,'#a27386',5,b=>{b.arc(0,18,35,Math.PI*1.05,Math.PI*1.95);});
  for(const side of [-1,1]){c.save();c.scale(side,1);ellipse(c,16,-12,18,22,'#e8a5d4','#a76eaa',2);ellipse(c,28,8,13,15,'#c5b3e7','#a76eaa',2);ellipse(c,18,-14,5,7,'#fff0d6');c.restore();}
  rounded(c,-4,-27,8,40,4,'#eecc89','#a67583');for(const x of [-4,4])line(c,'#947391',1.3,b=>{b.moveTo(x,-26);b.lineTo(x*2,-38);});
 }else if(id==='photo-bunny'){
  line(c,'#ad8299',5,b=>{b.arc(0,15,36,Math.PI*1.04,Math.PI*1.96);});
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
 else if(['dujjonku','wax-ball','spring-bibimbap','bukangi','fruit-mochi','pizza-sulgi','meringue-roll','godiva-crepe'].includes(id)){specialMotif(c,id);
 }else if(['star-wand','leaf-sword','rainbow-staff','moon-hammer'].includes(id)){
  c.save();c.rotate(.55);rounded(c,-4,-12,8,54,4,'#bd8e6a','#84634b',2);
  if(id==='moon-hammer')rounded(c,-20,-35,40,18,7,'#c8bce4','#887da7',3);
  else if(id==='leaf-sword')shape(c,'#a6d89b','#618965',b=>{b.moveTo(0,-45);b.quadraticCurveTo(24,-31,0,-13);b.quadraticCurveTo(-16,-31,0,-45);},2);
  else sparkle(c,0,-25,23,id==='rainbow-staff'?'#ed9dc8':'#f7d78b');c.restore();
 }
 c.restore();
}
return {draw,previewAvatar,itemIcon};
})();
