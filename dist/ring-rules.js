'use strict';
const ringRules=(()=>{
 const names=['딸기찹쌀새','라임잎냥','달빛아기별','푸딩멍','복숭아해파리','구름양','민트꼬마용','밤톨다람','라떼곰','별밤가오리','유자병아리','블루베리고래'];
 const ids=names.map((_,i)=>'mini-'+i);
 const clean=values=>ids.filter(id=>Array.isArray(values)&&values.includes(id));
 const prizes=game=>game==='capsule'?ids.slice(0,4):ids.slice(4);
 function row(rings,version){
  const order=prizes('claw');
  order.push(...order.splice(0,version%order.length));
  return order.sort((a,b)=>Number(rings.includes(a))-Number(rings.includes(b))).slice(0,4);
 }
 const rail=ms=>48+304*(1-Math.abs(ms%3600/1800-1));
 const centers=[70,158,242,330];
 const caught=ms=>centers.findIndex(x=>Math.abs(x-rail(ms))<=23);
 return {row,packs:[[1,20],[3,50],[8,100]],names,ids,clean,prizes,rail,centers,caught};
})();
if(typeof module!=='undefined')module.exports=ringRules;
