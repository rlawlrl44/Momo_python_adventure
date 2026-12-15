'use strict';
// A lost touchend must never move a character indefinitely. Every mobile
// contact has a bounded lease; only movement of that same finger renews it.
function installDirectionalControls(input,root,buttons,blocked,clock=()=>performance.now()){
 const leases=new Map(),touchSupported='ontouchstart' in root;
 const MAX_HOLD=800;
 const direction=target=>target?.closest?.('[data-hold]');
 const inside=(button,x,y)=>{
  const r=button.getBoundingClientRect();
  return x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom;
 };
 function release(id){
  input.left.delete(id);input.right.delete(id);leases.delete(id);
 }
 function clear(){
  for(const id of [...input.left,...input.right])if(typeof id==='number'||String(id).startsWith('touch:')||String(id).startsWith('pointer:'))release(id);
  leases.clear();
 }
 function move(id,button,x,y,lease){
  if(!button||blocked()||!inside(button,x,y)){release(id);return;}
  input[button.dataset.hold].add(id);
  if(lease)leases.set(id,clock()+MAX_HOLD);
 }
 function expire(now=clock()){
  for(const [id,until] of leases)if(now>=until)release(id);
 }
 for(const button of buttons){
  button.addEventListener('pointerdown',e=>{
   if(blocked()||e.button!==0||(e.pointerType==='touch'&&touchSupported))return;
   e.preventDefault();const id='pointer:'+e.pointerId;
   release(id);try{button.setPointerCapture(e.pointerId);}catch{}
   move(id,button,e.clientX,e.clientY,e.pointerType!=='mouse');
  });
  button.addEventListener('pointermove',e=>{
   const id='pointer:'+e.pointerId;
   if(!input[button.dataset.hold].has(id))return;
   if(!e.buttons||!inside(button,e.clientX,e.clientY))release(id);
   else if(e.pointerType!=='mouse')move(id,button,e.clientX,e.clientY,true);
  });
  button.addEventListener('lostpointercapture',e=>release('pointer:'+e.pointerId));
  button.addEventListener('pointerleave',e=>release('pointer:'+e.pointerId));
  button.addEventListener('contextmenu',e=>e.preventDefault());
 }
 for(const event of ['pointerup','pointercancel']){
  root.addEventListener(event,e=>{
   release('pointer:'+e.pointerId);
   if(e.pointerType==='touch'&&(event==='pointercancel'||direction(e.target)))clear();
  },true);
 }
 function syncTouches(e){
  expire();
  // Reconcile with the actual remaining fingers on every touch event.
  const live=new Set(Array.from(e.touches||[],f=>'touch:'+f.identifier));
  for(const id of leases.keys())if(id.startsWith('touch:')&&!live.has(id))release(id);
  if(blocked()||e.type==='touchcancel'){clear();return;}
  if(!['touchstart','touchmove'].includes(e.type))return;
  for(const f of Array.from(e.changedTouches||[])){
   const id='touch:'+f.identifier,button=direction(f.target);
   // An expired finger must be lifted and pressed again, not revived by another finger.
   if(e.type==='touchmove'&&!leases.has(id))continue;
   move(id,button,f.clientX,f.clientY,true);
  }
 }
 for(const event of ['touchstart','touchmove','touchend','touchcancel'])
  root.addEventListener(event,syncTouches,{capture:true,passive:true});
 root.addEventListener('blur',clear);
 root.addEventListener('pagehide',clear);
 root.addEventListener('orientationchange',clear);
 return {expire,clear,MAX_HOLD};
}
if(typeof module!=='undefined')module.exports=installDirectionalControls;
