'use strict';
const omokRules=(()=>{
 const side=15,size=225,lines=[[0,1],[1,0],[1,1],[1,-1]],empty=()=>'.'.repeat(size);
 const valid=(board,at)=>Number.isInteger(at)&&at>=0&&at<size&&board[at]==='.';
 const put=(board,at,stone)=>board.slice(0,at)+stone+board.slice(at+1);
 function read(board,row,col){return row>=0&&row<side&&col>=0&&col<side?board[row*side+col]:'#';}
 function look(board,at,stone,dr,dc){
  const r=Math.floor(at/side),c=at%side;let total=1,ends=0;
  for(const sign of [-1,1]){let n=1;while(read(board,r+n*dr*sign,c+n*dc*sign)===stone){total++;n++;}if(read(board,r+n*dr*sign,c+n*dc*sign)==='.')ends++;}
  return [total,ends];
 }
 const five=(board,at,stone)=>board[at]===stone&&lines.some(([dr,dc])=>look(board,at,stone,dr,dc)[0]>=5);
 function potential(board,at,stone){
  return lines.reduce((sum,[dr,dc])=>{
   const [n,ends]=look(board,at,stone,dr,dc);
   return sum+(n>=5?1e6:ends?[0,2,18,125,900][n]*(ends===2?2.8:1):0);
  },0);
 }
 function choose(board){
  const free=[];
  for(let p=0;p<size;p++){if(valid(board,p))free.push(p);}
  if(!free.length)return -1;
  for(const stone of ['2','1']){
   const must=free.find(p=>lines.some(([dr,dc])=>look(board,p,stone,dr,dc)[0]>=5));
   if(must!==undefined)return must;
  }
  let best=-1,high=-Infinity;
  for(const p of free){
   const row=Math.floor(p/15),col=p%15;
   let score=potential(board,p,'2')+potential(board,p,'1')*.96-(Math.abs(row-7)+Math.abs(col-7))*.08;
   if(score>high){best=p;high=score;}
  }
  return best;
 }
 function move(board,at){
  if(!valid(board,at))return null;
  board=put(board,at,'1');
  if(five(board,at,'1'))return {board,result:'win',at,bot:-1};
  const bot=choose(board);
  if(bot<0)return {board,result:'draw',at,bot};
  board=put(board,bot,'2');
  return {board,result:five(board,bot,'2')?'loss':board.includes('.')?'':'draw',at,bot};
 }
 return {empty,valid,put,five,choose,move};
})();
if(typeof module!=='undefined')module.exports=omokRules;
