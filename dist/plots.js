const villageZone=z=>Number.isInteger(z)&&z>=0&&z<=102&&z%6===0;
const villageWidths=[1750,1870,1760,1750,1870,1760,1750,1870,1760,1750,1870,1760,1750,1870,1760,1750,1870];
function plotAllowed(zone,x){
 const end=villageWidths[zone/6]-107;
 return villageZone(zone)&&Number.isInteger(x)&&x>100&&x<end-116&&[48,195,350,670,925,1080,1250].every(pos=>Math.abs(x-pos)>=115);
}
