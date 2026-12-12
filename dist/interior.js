// The rooms share a continuous oak floor. Time is in milliseconds.
function drawInterior(c,t,h){
 const ink='#784938',honey='#daa05f',oak='#ac6845',paper='#fff5d8',gold='#ffca61',cream='#fffaf1',pink='#f49089',green='#549580',blue='#75afca',accent=h?.color||'#82c8b3';
 const tau=Math.PI*2,sway=Math.sin(t/1300);
 c.save();c.lineJoin=c.lineCap='round';
 function finish(f,s,w){if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}}
 function box(x,y,w,h,f,r=0,s=null,l=2){c.beginPath();c.roundRect(x,y,w,h,r);finish(f,s,l)}
 function oval(x,y,w,h,f,s=null,l=2,a=0){c.beginPath();c.ellipse(x,y,w,h,a,0,tau);finish(f,s,l)}
 function p(d,f=null,s=ink,w=2){const k=new Path2D(d);if(f){c.fillStyle=f;c.fill(k)}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke(k)}}
 function at(x,y,fn,k=1,a=0){c.save();c.translate(x,y);c.scale(k,k);c.rotate(a);fn();c.restore()}
 function pair(x,fn){for(const s of [1,-1]){c.save();c.translate(x,0);c.scale(s,1);fn();c.restore()}}
 function glint(x,y,k=1,f=cream){at(x,y,()=>p('M0 -10 Q1 -1 7 0 Q1 1 0 10 Q-1 1 -7 0 Q-1 -1 0 -10Z',f,null),k)}
 function bloom(x,y,k=1,f=cream){at(x,y,()=>{for(let i=0;i<5;i++)oval(5*Math.cos(i*tau/5),5*Math.sin(i*tau/5),3.8,3.8,f);oval(0,0,3.5,3.5,gold)},k)}
 function shade(x,y,w){oval(x,y,w,8,'#91433330')}
 function plant(x,y,k=1){
  at(x,y,()=>{
   for(let i=-2;i<=2;i++)at(0,-20,()=>{
    const g=i%2?'#457d69':'#67a979';
    p('M0 0 Q-1 -30 5 -60',null,'#486849',2);
    p('M2 -24 C-22 -38 -13 -63 6 -71 Q25 -52 2 -24Z',g,'#456d4e',1.6);
    p('M2 -24 L5 -58 M4 -45 L12 -52 M3 -40 L-4 -49',null,'#bcd68b',1.6)
   },i%2?.8:1,i*.51+sway*.035);
   p('M-20 -28 L-15 -4 Q0 3 15 -4 L20 -28Z','#ed9477');
   box(-22,-32,44,9,paper,4,ink);bloom(0,-14,.8)
  },k)
 }
 function books(x,y,n,k=1){
  at(x,y,()=>{for(let i=0;i<n;i++){
   const h=32+(i*17%14),f=[green,pink,gold,blue,'#ab7891'][i%5];
   at(12*i,0,()=>{box(0,-h,11,h,f,2,ink,1.5);box(2,-h+5,7,2,paper);box(2,-7,7,2,paper);if(i%2)glint(5,-16,.43)},1,i===n-1?.19:0)
  }},k)
 }
 // Petal wallpaper, wainscot and plank seams.
 box(0,0,900,290,'#ffe9ce');
 for(let x=0;x<900;x+=30){
  box(x,0,11,211,'#ffdcbd');
  for(let y=25+(x%60?0:20);y<203;y+=40){glint(x+6,y,.53,'#e9aa88');oval(x+6,y+9,1.3,1.3,'#dca689')}
 }
 box(0,201,900,85,'#db9b71');
 for(let x=0;x<900;x+=50){box(x+4,205,42,68,'#f4bf8a',5,oak,1.4);box(x+9,210,32,57,null,3,'#ffdaa1')}
 box(0,196,900,9,'#f7c28b',3,ink);box(0,274,900,14,oak,2,ink);
 for(let i=0;i<5;i++){
  let y=288+i*29;box(0,y,900,29,i%2?'#edaf76':'#f6bd82');box(0,y,900,2,'#ce895f');box(0,y+2,900,2,'#ffda98');
  for(let x=(i*83)%175-175;x<900;x+=175){box(x,y,2,29,'#d69163');box(x+16,y+10,85,2,'#dc955b80',1);oval(x+121,y+17,11,2,null,'#dc955b88',1.4)}
 }
 for(const [x,f] of [[150,accent],[450,'#cf8072'],[750,'#b397c4']]){
  oval(x,347,145,47,'#9b513d33');oval(x,343,143,46,paper,oak);
  oval(x,343,137,42,f);oval(x,343,127,37,null,paper,2);
  for(let i=0;i<32;i++){const a=i*tau/32;oval(x+117*Math.cos(a),343+32*Math.sin(a),3.3,1.8,paper)}
  for(const dx of [-80,0,80])at(x+dx,343,()=>p('M-25 0 L0 -14 L25 0 L0 14Z M-14 0 L0 -7 L14 0 L0 7Z',null,'#ffffff83',1.6));
 }
 box(0,0,900,17,oak,1,ink);box(0,12,900,9,'#f5bf84',2,ink);
 for(const x of [0,300,600,900]){
  box(x-11,0,22,288,honey,3,ink);box(x-6,0,5,274,'#f7bf80');box(x-14,265,28,24,oak,3,ink);box(x-16,258,32,9,honey,3,ink);
  box(x-18,17,36,12,honey,3,ink);box(x-14,29,28,9,oak,3,ink);bloom(x,51,.84)
 }
 // Arched garden window and gathered drapes.
 const arch='M64 188 V115 C64 12 236 12 236 115 V188Z';
 p(arch,cream,oak,12);c.save();c.clip(new Path2D(arch));
 box(61,30,180,160,'#a4e0f2');oval(186,87,20,20,'#ffeb98');
 for(let i=0;i<3;i++)at(53+i*68+sway*10,78+i*16,()=>{oval(0,0,28,8,cream);oval(-5,-6,14,11,cream)});
 p('M56 141 Q122 78 179 144 Q206 103 252 119 V193 H56Z','#8cc2a2',null);
 p('M52 146 Q137 118 246 160 V190 H52Z','#bcd980',null);
 for(let i=0;i<10;i++){oval(60+i*22,175-i%3*5,18,19,green);bloom(65+i*21,168-i%3*6,.6,i%2?pink:cream)}
 box(146,28,8,163,paper);box(60,111,180,8,paper);c.restore();
 pair(150,()=>{
  p('M0 38 Q20 79 66 113 Q53 130 48 182 Q75 194 105 181 L90 114 Q116 72 99 38Z',accent,ink);
  p('M29 43 Q44 75 76 107 M63 46 Q72 85 81 100 M79 120 Q68 156 69 179 M91 122 L96 176',null,'#65333345',4);
  p('M4 41 Q18 67 69 106 M65 118 Q55 145 53 176',null,paper,4);
  box(63,108,31,12,gold,4,ink);bloom(68,114)
 });
 box(32,31,236,8,oak,4,ink);for(const x of [31,150,269])oval(x,35,8,8,gold,ink);
 box(45,183,210,12,paper,4,ink);
 // Deep buttoned sofa with a sleeping cat.
 shade(148,301,113);pair(148,()=>box(74,274,13,28,oak,4,ink));
 box(51,185,194,98,accent,28,ink,3);box(58,192,180,75,null,22,'#fffadaaa',3);
 for(let i=0;i<5;i++){let x=82+i*33;oval(x,212,5,5,'#69393c40');oval(x-1,211,3,3,paper)}
 box(49,251,198,39,accent,13,ink);box(58,272,180,12,'#80352a33',5);
 pair(148,()=>{
  box(0,238,89,29,'#fff1c6',12,ink);box(4,256,80,6,'#efbf91',3);
  box(75,224,34,63,accent,15,ink,2.5);oval(92,240,13,12,null,paper);bloom(92,240,.67)
 });
 at(99,226,()=>{box(-24,-21,48,42,pink,10,ink);box(-20,-17,40,34,null,8,paper);bloom(0,0,1.4)},1,-.21);
 at(172,239,()=>{
  oval(7,-6,33,15+sway,'#ffce85',ink);
  p('M28 -13 Q50 8 11 6',null,ink,11);p('M28 -13 Q50 8 11 6',null,'#e99d58',7);
  p('M-33 -10 L-32 -28 L-21 -20 L-12 -21 L-3 -29 L-1 -10 Q0 6 -18 5 Q-36 5 -33 -10Z','#ffe2a5');
  p('M-28 -9 q3 5 7 0 M-14 -9 q3 5 7 0',null,ink,1.8);oval(-17,-4,2,1.5,ink)
 });
 plant(37,308,.86);
 // Reading nook. Brass lamp and framed botanical print.
 at(450,21,()=>{
  box(-2,0,4,40,ink);oval(0,49,53,40,'#ffed9d66');oval(0,53,13,14,'#fffaca',ink);
  p('M-38 50 Q-32 25 -8 25 L-7 19 H7 V25 Q32 25 38 50Z',green);
  box(-41,48,82,7,gold,3,ink);glint(-18,38,.75)
 });
 box(325,44,77,94,oak,8,ink);box(331,50,65,82,gold,3);box(334,53,59,76,paper);box(340,59,47,64,'#ffdbc6');
 p('M364 108 Q362 92 352 78 M364 108 L375 72 M365 108 L366 84',null,green,2);
 bloom(351,77,1.1,pink);bloom(376,70,.85);bloom(366,83,1.1,'#fdaf37');
 p('M354 97 H373 Q382 117 364 119 Q347 117 354 97Z',blue);
 box(495,48,77,222,oak,5,ink);box(502,55,63,196,'#844636',3);
 for(const y of [98,155,213]){books(504,y,5,.92);box(495,y,77,8,honey,2,ink)}
 box(489,43,89,10,honey,3,ink);plant(541,43,.43);
 // Upright piano.
 shade(449,297,116);
 pair(450,()=>box(78,238,15,59,oak,4,ink));
 box(357,163,186,119,'#894c42',7,ink,3);box(366,172,168,52,oak,5,honey);
 box(349,156,202,12,'#be7958',4,ink);box(354,160,192,3,'#edb678');
 box(348,220,204,28,ink,4,ink);
 for(let i=0;i<24;i++){box(354+i*8,222,7.4,20,paper,1);if(![2,6].includes(i%7)&&i<23)box(359+i*8,222,5,12,'#3d3243',1)}
 box(346,243,208,8,honey,3,ink);box(385,254,130,21,null,4,honey);
 pair(450,()=>{
  p('M0 215 V176 Q19 168 37 174 L41 212 Q19 208 0 215Z',paper);
  for(const y of [183,192,201])p('M6 '+y+'q12 -4 25 -2',null,oak,1.3);
  oval(13,195,3,2,ink);box(15,186,1.8,9,ink)
 });
 books(371,156,4,.75);plant(466,156,.63);
 for(let i=0;i<3;i++){const u=(t/3400+i/3)%1;c.save();c.globalAlpha=Math.sin(u*Math.PI);at(420+13*Math.sin(u*tau),155-u*64,()=>{oval(0,0,5,3.6,ink);p('M4 0 V-14 L11 -11',null,ink,2.6)},.9,.1+sway*.15);c.restore()}
 at(339,301,()=>{shade(0,0,24);box(-4,-58,8,57,oak,3,ink);box(-22,-65,44,10,honey,4,ink);box(-20,-7,40,7,oak,4,ink);plant(0,-65,.58)});
 // Brass rolling rail, velvet hangers, party outfits and sun hat.
 shade(688,294,74);box(623,275,132,14,honey,4,ink);
 for(const x of [632,746]){box(x-3,81,6,199,gold,2,ink);oval(x,79,7,7,gold,ink);oval(x,293,6,6,ink)}
 box(619,84,140,8,gold,3,ink);
 for(let i=0;i<3;i++)at(653+i*36,91,()=>{
  const f=[green,pink,accent][i];
  p('M-5 1 C-9 -11 11 -11 5 1 L0 7 V14 L-23 28 H23 L0 14',null,ink,2.8);
  p('M-9 20 L-24 28 Q-31 33 -26 51 L-15 48 L-12 64 L-27 112 Q0 127 27 112 L12 64 L15 48 L26 51 Q31 33 24 28 L9 20 Q0 35 -9 20Z',f);
  p('M-11 21 Q-15 40 0 33 Q15 40 11 21 Q0 32 -11 21Z',paper);
  p('M-23 106 Q0 118 23 106 M-11 66 H11',null,paper,4);bloom(0,64,.85);for(let j=0;j<3;j++)oval(0,41+j*7,2,2,paper)
 },1+i*.069,sway*.022+(i-1)*.055);
 box(642,244,58,30,'#dc8571',6,ink);box(638,239,66,9,paper,3,ink);box(664,252,16,10,gold,3,ink);
 at(720,270,()=>{oval(0,0,29,5,oak,ink);box(-19,-20,38,20,honey,8,ink);box(-20,-10,40,8,pink,4,ink);bloom(-11,-8,.7)});
 // Full length oval mirror.
 shade(820,300,53);
 pair(820,()=>{box(40,153,9,143,oak,4,ink);box(30,287,29,12,honey,5,ink)});
 oval(820,171,48,107,honey,ink,3);oval(820,171,42,100,gold,ink);oval(820,171,38,95,'#b4dcea',ink);
 c.save();c.clip();p('M770 154 L871 59 V102 L770 197Z M770 212 L871 117 V126 L770 221Z M770 253 L871 158 V188 L770 283Z','#ffffff75',null);c.restore();
 bloom(820,69,1.35);glint(804,130,1+sway*.35);glint(832,213,.8-sway*.3);
 pair(820,()=>oval(47,168,7,7,gold,ink));
 // Suspended string of keepsakes.
 p('M610 25 Q685 85 768 25 Q819 62 888 25',null,oak,2);
 for(const [x,y] of [[637,42],[668,53],[700,54],[730,46],[788,36],[854,40]]){
  at(x,y,()=>{box(-9,0,18,24,cream,1,oak,1.5);box(-7,3,14,15,x%4?pink:green);bloom(0,10,.57);box(-2,-4,4,8,honey,1,ink,1)},1,.16*Math.sin(x+t/1700))
 }
 c.restore()
}
