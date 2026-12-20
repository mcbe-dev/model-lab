export const products=[]
let p,b
const sides=[-1,1],rad=Math.PI/180
function start(id,action,story,span,center,width,height,color,yaw=.48,pitch=.26,ground=false){
 p={id,title:id.split('_').map(s=>s[0].toUpperCase()+s.slice(1)).join(' '),action,story,span,center,collision:{width,height},color,yaw,pitch,ground,mob:true,bones:[],joints:{}}
 products.push(p)
 joint('root',[0,0,0],null)
 joint('body',[0,center,0])
}
function joint(name,pivot,parent='root',wave=[0,0,0],accent=[0,0,0],phase=0,reach){
 b={name,pivot,cubes:[],...(parent?{parent}:{})}
 p.bones.push(b)
 // Reach slides a bone along its track during the signature motion.
 if(parent&&name!=='body')p.joints[name]={wave,accent,phase,...(reach?{reach}:{})}
}
function use(name){b=p.bones.find(v=>v.name===name)}
function box(paint,x,y,z,w,h,d,rz=0,rx=0,ry=0,inflate=0){
 b.cubes.push({paint,origin:[x-w/2,y-h/2,z-d/2],size:[w,h,d],...(inflate?{inflate}:{}),...(rz||rx||ry?{pivot:[x,y,z],rotation:[-rx,ry,-rz]}:{})})
}
function line(m,x,y,X,Y,z,t,d=t){
 box(m,(x+X)/2,(y+Y)/2,z,Math.round(Math.hypot(X-x,Y-y)) +1,t,d,Math.atan2(Y-y,X-x)/rad)
}
function port(x,y,z,r,eyes=false){
 const n=r*2-1
 box('dark',x,y,z,n,n,2)
 for(let i=0;i<8;i++){
  const a=i*45
  box('bronze',x+r*Math.sin(a*rad),y+r*Math.cos(a*rad),z-.6,Math.ceil(.84*r),r>5?2:1,2,-a)
 }
 if(eyes){
  for(const s of sides)box('light',x+s*r*.48,y,z-1.1,2,3,1)
 }else box('light',x,y,z-1,n-2,n-2,1)
 for(const s of (eyes?sides:[0])){
  box('dark',x,y+s*r*.38,z-1.6,n,1,1)
  box('dark',x+s*r*.2,y,z-1.85,1,n,1)
 }
}
function helmet(y,r){
 const w=2*r
 box('reef',0,y,0,w-4,w,w-3)
 box('reef',0,y,0,w,w-5,w-4)
 box('bronze',0,y,0,w-5,w-5,w)
 for(const s of sides){
  box('bronze',s*(r-2),y,0,1,w-3,w-2)
  box('bronze',s*r,y,0,2,r+1,r+1)
  box('dark',s*(r+1),y,0,1,r,r)
  box('light',s*(r+1.4),y,0,1,r-2,r-2)
  box('dark',s*(r+1.8),y,0,1,1,r)
  box('dark',s*(r+1.85),y,0,1,r,1)
 }
 box('bronze',0,y+r,0,r+1,2,r+1)
 box('dark',0,y+r+1,0,r,1,r)
 for(const s of sides)box('light',s*1.5,y+r+1.4,0,2,1,r-2)
 box('bronze',0,y-r+.3,0,w-1,3,w-2)
 box('reef',0,y-r+.3,0,w,2,w-1)
 for(const s of [-2,-1,0,1,2])box(s%2?'gold':'bronze',s*r*.36,y-r+.3,-r,2,2,2)
 port(0,y,-r-.7,r-2,r>7)
}
start('abyssal_keymaster','unlock','Eight arms guard the floodgate. The port arm hoists an anchor while the starboard arm turns the gate key.',84,18,2.1,2.2,'#cb3253',.26,.31)
helmet(23,10)
box('rose',0,12,0,17,7,15)
for(const s of sides){
 const paths=[
 [[6,12,-2],[13,11,-2],[18,16,-2],[21,21,-2]],
 [[5,11,4],[15,6,6],[24,9,7],[30,15,6],[34,16,6],[36,12,5]],
 [[6,10,-4],[13,5,-6],[20,7,-8],[26,9,-9],[29,5,-10],[27,3,-11]],
 [[2,10,-6],[4,6,-12],[9,5,-17],[13,7,-19],[15,4,-20],[13,2,-20]]
 ]
 paths.forEach((path,i)=>{
  let parent='body'
  for(let k=1;k<path.length;k++){
   const [a,y,z]=path[k-1],[c,Y,Z]=path[k],x=s*a,X=s*c
   const name='arm_'+(s<0?'l':'r')+i+'_'+k
   joint(name,[x,y,z],parent,i===0?[2,s*2,s*1.5]:[3,s*3,s*3],i===0?[-3,s*3,k===1?8*s:-9*s]:[-6,2*s,5*s],k*.11+i*.23+s*.08)
   const t=i===0?5:Math.max(2,7-k)
   const yaw=-Math.asin((Z-z)/Math.hypot(X-x,Y-y,Z-z))/rad
   const len=Math.hypot(X-x,Y-y,Z-z),ang=Math.atan2(Y-y,X-x)/rad
   // Yaw follows the arm in plan. The socket covers each elbow.
   box('rose',(x+X)/2,(y+Y)/2,(z+Z)/2,Math.round(len)+2,t,t,ang,0,yaw)
   box('rose',X,Y,Z,t,t,t,0,0,0,.16)
   if(i!==0)box('blush',X,Y-1,Z-t/2,Math.min(3,t),Math.min(3,t),1)
   parent=name
  }
  if(i)return
  joint(s<0?'anchor':'key',[21*s,21,-4],parent,[0,0,6],[0,s*40,-s*12],.34)
  const x=s*21
  box('bronze',x,22,-5,2,14,2)
  if(s<0){
   box('bronze',x,26,-5,9,2,2)
   for(const j of sides){
    line('reef',x,15,x+5*j,16,-5,3)
    line('reef',x+5*j,16,x+7*j,19,-5,2)
   }
   for(let a=0;a<360;a+=45)box('reef',x+3*Math.sin(a*rad),32+3*Math.cos(a*rad),-5,3,2,2,-a)
  }else{
   for(let a=0;a<360;a+=90)box('gold',x+3*Math.sin(a*rad),30+3*Math.cos(a*rad),-5,7,2,2,-a)
   box('light',x,30,-5.5,2,4,2);box('light',x,30,-5.6,4,2,1)
   for(const y of [16,19])box('gold',x+2,y,-5,3,2,2)
  }
 })
}
start('lantern_maw','bite','A wreck fish lures salvagers with a hanging lamp. The lower jaw snaps shut beneath two rows of ivory teeth.',58,16,1.15,1.55,'#346d62',.94,.24)
box('reef',0,17,1,15,12,21)
box('oak',0,16,6,13,10,18)
box('reef',0,21,-10,14,5,9)
box('dark',0,15,-6,12,8,2)
for(const z of [-7,7,12])box('bronze',0,17,z,16,13,2)
for(const s of sides){
 box('dark',s*6,21,-12,4,5,6)
 box('light',s*6,21,-15,2,3,1)
 for(const z of [-4,0,4]){
  box('bronze',s*8,17,z,2,6,4)
  box('dark',s*9,17,z,1,4,3)
  box('light',s*9.5,17,z,1,2,2)
 }
 joint('fin'+(s+1),[s*6,12,2],'body',[12,0,14*s],[18,10*s,24*s],s*.18)
 box('bronze',s*10,10,3,9,2,6,-s*23,0,-s*20)
 use('body')
}
for(const x of [-5,-2,2,5])box('pearl',x,17,-15,1,4,1,x*.9)
joint('jaw',[0,12,-4],'body',[5,0,0],[24,0,0])
box('reef',0,9,-10,14,3,11)
box('bronze',0,9,-15,15,3,2)
for(const x of [-6,-3,0,3,6])box('pearl',x,12,-14,1,3,1)
joint('tail',[0,17,14],'body',[0,18,0],[0,-32,0],.15)
for(const s of sides)box('bronze',0,17+s*3,19,3,6,11,0,-s*28)
use('body')
for(let i=0;i<3;i++)box('bronze',0,24+i,2+i*3,3,4+i*2,3,0,24)
joint('rod',[0,23,-6],'body',[4,0,3],[-17,0,0],.17)
box('bronze',0,26,-8,2,2,8,0,48)
box('bronze',0,29,-14,2,2,8)
box('bronze',0,28,-19,2,2,5,0,-35)
joint('lamp',[0,27,-21],'rod',[9,0,9],[26,0,0],.36)
function lamp(x,y,z){
 box('light',x,y,z,4,5,4)
 for(const s of sides){
  box('bronze',x,y+s*2.7,z,5,1,5)
  for(const t of sides)box('dark',x+s*2,y,z+t*2,1,5,1)
 }
 box('oak',x,y+4,z,2,2,2)
}
lamp(0,23,-22)
start('rose_medusa','pulse','The rosy bell folds over a lemon lantern. Eight trailing filaments sweep inward in a delayed wave.',32,14,.85,1.4,'#ff5084',.44,.11)
box('pink',0,22,0,10,5,10)
box('pink',0,20,0,13,5,13)
// A stepped crown rounds the top of the bell.
box('pink',0,25,0,6,1,6)
box('gold',0,17,0,9,2,9)
box('light',0,15,0,7,5,7)
for(let i=0;i<8;i++){
 const a=i*45,x=Math.sin(a*rad),z=Math.cos(a*rad)
 joint('petal'+i,[6*x,21,6*z],'body',[5*z,0,-5*x],[28*z,0,-28*x],i*.125)
 box('pink',7*x,18,7*z,6,6,3,0,0,a)
 box('blush',8*x,16,8*z,5,1,2,0,0,a)
 joint('thread'+i,[4*x,15,4*z],'body',[9*z,0,-9*x],[-22*z,0,22*x],i*.17)
 box(i%2?'pink':'light',4*x,11,4*z,1,8,1)
 joint('tip'+i,[4*x,7,4*z],'thread'+i,[14*z,0,-14*x],[31*z,0,-31*x],i*.17+.2)
 // A gold knot marks the joint so each filament reads as two segments, not one long bar.
 box('gold',4*x,7,4*z,1,1,1,0,0,0,.3)
 box(i%2?'pink':'light',4*x,5-i%3*.5,4*z,1,5+i%3,1)
}

start('wreck_lamplighter','signal','A brass-helmeted diver lifts a caged lamp to signal the crew. A diagonal rope and torn red sash mark the old salvage guild.',48,18,1,2.2,'#795038',.49,.19,true)
box('cloth',0,16,0,12,12,8)
box('reef',0,18,0,13,8,9)
box('oak',0,13,0,14,3,10)
box('gold',0,13,-5,4,4,2)
box('dark',0,13,-6,2,2,1)
box('bronze',0,18,6,10,12,4)
for(let i=-5;i<=5;i++)box('pearl',i,18+i*.54,-5,2,2,2,27,0,0,i%2*.07)
joint('visor',[0,22,0],'body',[2,6,0],[5,28,0],.25)
helmet(29,7)
joint('sash',[-4,12,-4],'body',[6,0,5],[-16,0,-9])
box('rose',-5,9,-5,5,7,1,-16)
box('rose',-7,6,-5,2,4,1,-16)
for(const s of sides){
 joint('boot'+(s+1),[s*3.4,11,0],'body',[s*7,0,0],[s*6,0,0])
 box('cloth',s*3.4,7,0,5,9,6)
 box('bronze',s*3.4,5,0,6,2,7)
 box('oak',s*3.4,2, -.8,6,4,8)
 joint('sleeve'+(s+1),[s*7,21,0],'body',[-s*5,0,2*s],s<0?[44,0,-17]:[-20,0,25],.15)
 box('cloth',s*9,18,0,5,9,6,s*24)
 box('bronze',s*8,21,0,6,3,7,s*24)
 box('bronze',s*10,15,0,5,2,6,s*24)
 box('dark',s*11,13,s<0?-3:0,5,5,s<0?10:5)
}
joint('lantern',[-11,12,-7],'sleeve0',[6,0,6],[-41,0,18],.31)
lamp(-11,7,-7)
start('coffer_crab','reveal','A six-legged crab carries a lockbox on its back. The lid swings open to reveal a fixed bed of coins and a coral ruby inside.',51,15,1.35,1.4,'#de513c',.52,.34,true)
box('rose',0,7,0,17,6,13)
box('oak',0,13,0,19,7,14)
box('reef',0,16,0,20,2,15)
box('bronze',0,14,-8,5,5,2)
box('dark',0,14,-9,2,2,1)
box('dark',0,13,-9.1,1,2,1)
// Hollow lid clears the fixed cargo throughout the hinge arc.
joint('lid',[0,17,7],'body',[0,0,0],[72,0,0])
box('reef',0,21.55,0,19,1,14)
for(const s of sides){
 box('reef',0,19,s*6.5,19,4,1)
 box('reef',s*9,19,0,1,4,12)
}
box('reef',0,23,0,19,2,10)
for(const s of sides){
 for(const t of sides)box('bronze',s*6,19.5,t*7,2,5,1)
 box('bronze',s*6,21.65,0,2,1,15)
 box('bronze',s*6,23,0,2,3,11)
 use('body')
 box('bronze',s*6,13,0,2,7,15)
 box('dark',s*4,9,-7,4,5,3)
 box('light',s*4,9,-8.5,2,3,1)
 for(let i=0;i<3;i++){
  joint('leg'+(s+1)+'_'+i,[s*7,7,i*5-3],'body',[0,7*s,6*s],[-6,0,9*s],i*.5+s*.25)
  line('rose',7*s,7,12*s,9,i*5-3,3)
  line('bronze',12*s,9,15*s,5,i*5-3,3)
  line('rose',15*s,5,16*s,1,i*5-3,2)
 }
 joint('claw'+(s+1),[8*s,7,-5],'body',[6,s*5,0],[16,14*s,s*8],s*.14)
 box('rose',s*11,7,-10,6,6,10,0,0,-s*15)
 box('bronze',s*12,8,-15,6,4,5,0,16)
 box('blush',s*12,7,-18,3,3,2)
 joint('thumb'+(s+1),[s*12,6,-13],'claw'+(s+1),[7,0,0],[-23,0,0],s*.14)
 box('rose',s*12,4,-15,4,2,6)
 box('blush',s*12,4,-18,2,2,2)
 use('lid')
}
use('body')
for(let i=-2;i<=2;i++){
 const h=i===-1?3:i%2?2:1
 box('gold',3*i,16.96+h/2,-3,3,h,3,i*3)
}
box('gold',-4,18.35,1,4,3,3,-5)
box('gold',0,17.9,1,3,2,3)
box('pink',4,18.65,.5,3,3,3,45)
start('penny_squid','jet','The smallest courier wears a patinated thimble for a helmet. Its striped arms fan out and tuck under the visor for a jet hop.',30,11,.66,1.1,'#65bc99')
box('reef',0,13,0,12,11,10)
box('bronze',0,16,0,13,2,11)
box('reef',0,19,0,9,3,8)
box('gold',0,20,0,6,2,6)
box('dark',0,12,-5,10,6,2)
for(const s of sides){
 box('light',s*2.6,12,-6,2,3,1)
 box('bronze',s*6,14,0,2,4,5)
}
for(let i=0;i<8;i++){
 const a=i*45+22.5,x=Math.sin(a*rad),z=Math.cos(a*rad)
 joint('foot'+i,[4*x,8,4*z],'body',[10*z,0,-10*x],[36*z,0,-36*x],i*.125)
 box('reef',x*5,6,z*5,3,5,3,0,0,a)
 box('bronze',x*6,4,z*6,3,2,3,0,0,a)
 box('blush',x*7,3.4,z*7,3,3,3,0,0,a)
}
start('tide_mine','arm','A drifting mine watches the channel through a barred lens. Eight copper plungers extend as the central wheel winds up.',39,16,1,1.55,'#287977')
box('reef',0,16,0,17,12,13)
box('reef',0,16,0,12,17,12)
box('reef',0,16,0,13,13,17)
for(const s of sides)for(const t of sides)box('bronze',s*5,16+t*5,-8.5,2,2,2)
joint('wheel',[0,16,-9],'body',[0,0,8],[0,0,90])
port(0,16,-9,5)
for(let i=0;i<8;i++){
 const a=i*45,x=Math.sin(a*rad),y=Math.cos(a*rad)
 joint('pin'+i,[x*8,16+y*8,0],'body',[0,0,4],[0,0,0],i*.125)
 box('dark',x*10,16+y*10,0,3,6,3,-a)
 box('bronze',x*12,16+y*12,0,4,3,4,-a)
 box('gold',x*13.5,16+y*13.5,0,3,1,3,-a)
}
start('bellwing_ray','toll','A manta ray glides over the wreck with a ship bell hanging from its tail. Its brass-edged wings beat down in one deep stroke and the bell tolls the hour.',64,16,1.6,.8,'#2f6f73',.5,.3)
box('reef',0,16,0,12,4,17)
box('reef',0,18,1,8,2,12)
box('pearl',0,13.5,1,10,1,14)
box('bronze',0,16,-4,13,5,2)
for(const s of sides){
 box('reef',s*4,15,-11,2,3,6,0,0,-s*10)
 box('dark',s*6.2,16.5,-8,1,2,3)
 box('light',s*6.8,16.5,-8.5,1,1,2)
 joint('wing'+(s<0?'l':'r'),[s*6,16,0],'body',[0,0,s*12],[0,0,-s*34],0)
 box('reef',s*11,16,1,11,2,14)
 box('bronze',s*11,16.5,-6,11,2,2)
 for(const z of [-1,4])box('gold',s*10,17.3,z,2,1,2)
 joint('tip'+(s<0?'l':'r'),[s*16,16,1],'wing'+(s<0?'l':'r'),[0,0,s*16],[0,0,-s*30],.14)
 box('reef',s*20,16,2,9,2,9)
 box('bronze',s*20,16.5,-2.5,9,2,2)
 box('reef',s*25.5,16,4,3,2,4)
 use('body')
}
joint('tail',[0,16,8],'body',[4,12,0],[18,0,0],.2)
box('dark',0,16,14,2,2,12)
box('bronze',0,17.2,10,1,1,3)
joint('bell',[0,16,20],'tail',[10,0,8],[-36,0,0],.4)
box('bronze',0,13.5,20,1,5,1)
box('bronze',0,11,20,3,1,3)
box('gold',0,8.5,20,5,4,5)
box('gold',0,6,20,7,2,7)
box('dark',0,4,20,2,2,2)
start('keel_turtle','tuck','An old sea turtle wears an overturned dinghy as its shell. A brass keel runs down the spine and lamplit portholes glow on both flanks. When startled it tucks its head and flippers beneath the planks.',46,9,1.4,1.1,'#7c4a33',.62,.3,true)
box('blush',0,5,0,14,3,18)
box('bronze',0,7.5,0,20,2,24)
box('oak',0,11,0,18,5,22)
box('oak',0,14.5,0,14,3,18)
box('bronze',0,16.5,0,2,2,24)
box('bronze',0,13,-12,6,3,2)
for(const s of sides){
 for(const z of [-5,4]){
  box('bronze',s*9.5,11,z,2,4,4)
  box('light',s*10.4,11,z,1,2,2)
 }
 box('pearl',s*5,16.4,s*5,2,1,2)
 box('pearl',s*7,14,-s*8,2,2,2)
 joint('flipper'+(s<0?'l':'r')+'0',[s*8,6,-7],'body',[0,s*10,s*12],[0,-s*40,s*8],s*.25)
 box('reef',s*13,5,-9,10,2,5,0,0,-s*20)
 box('blush',s*17,5,-11,2,2,2,0,0,-s*20)
 joint('flipper'+(s<0?'l':'r')+'1',[s*7,6,8],'body',[0,-s*10,s*8],[0,s*40,s*6],.5+s*.25)
 box('reef',s*10,5,10,6,2,4,0,0,s*25)
 use('body')
}
box('reef',0,6,13,3,2,4)
joint('head',[0,8,-11],'body',[4,10,0],[-8,0,0],.1,[0,-1,5])
box('reef',0,8,-12,4,4,4)
box('reef',0,9,-16,6,5,7)
box('bronze',0,7.5,-19.5,4,2,1)
for(const s of sides){
 box('dark',s*3,10,-17,1,2,2)
 box('light',s*3.4,10.5,-17.5,1,1,1)
 box('blush',s*2,11.8,-15,2,1,2)
}
start('cannon_eel','lunge','A moray has made its den in a sunken bronze cannon. Its banded head sways from the muzzle, then lunges out with the jaw wide before slipping back inside.',54,10,.9,1.1,'#a8622f',.7,.24,true)
box('oak',0,4,2,12,3,18)
for(const s of sides)box('oak',s*5,8,3,2,6,15)
box('bronze',0,11,0,8,8,20)
box('bronze',0,11,0,10,6,20)
box('bronze',0,11,0,6,10,20)
box('bronze',0,11,-10.5,12,8,2)
box('bronze',0,11,-10.5,8,12,2)
box('bronze',0,11,4,12,8,2)
box('bronze',0,11,4,8,12,2)
box('bronze',0,11,11,6,6,2)
box('gold',0,11,12.5,3,3,2)
box('reef',2,16.2,-3,4,1,7)
box('reef',-2,16.2,7,3,1,4)
box('dark',0,11,-12,6,6,1)
joint('neck',[0,11,-10],'body',[3,10,0],[-6,0,0],0,[0,0,-6])
box('reef',0,11,-12,4,4,14)
box('gold',0,11,-15,5,5,1)
box('rose',0,13.6,-15,1,2,6)
joint('head',[0,11,-19],'neck',[4,8,3],[12,0,0],.15)
box('reef',0,12,-22,5,3,6)
box('gold',0,12,-20,6,4,1)
box('reef',0,13.6,-22,3,1,4)
for(const s of sides)box('light',s*2.8,12.5,-23,1,1,1)
for(const x of [-1.5,1.5])box('pearl',x,10,-24.4,1,1,1)
joint('jaw',[0,10.5,-19],'head',[4,0,0],[-34,0,0],.2)
box('reef',0,9.5,-22,4,2,6)
for(const x of [-1.5,1.5])box('pearl',x,11,-24,1,1,1)
// Each wheel turns on its own axle so the carriage can roll. The rim rests on the seabed.
for(const s of sides)for(const [i,z] of [-5,8].entries()){
 const y=3.5
 joint('wheel_'+(s<0?'l':'r')+i,[s*7,y,z],'body')
 // Three stacked rims keep the corners within a third of a pixel of the radius, so the rolling wheel never bobs.
 box('dark',s*7,y,z,2,7,3)
 box('dark',s*7,y,z,2,3,7)
 box('dark',s*7,y,z,2,5,5)
 box('oak',s*7.6,y,z,1,5,1)
 box('oak',s*7.6,y,z,1,1,5)
 box('bronze',s*8.2,y,z,1,2,2)
}
p.wheel=3.5
// The second crew follows the root style guide: one exaggerated feature, a calm body, small wide-set
// eyes with one catchlight texel and a blink bone, and stride legs that swing only while walking.
function eyes(x,y,z,parent,side=false){
 for(const s of sides){
  joint('blink_'+(s<0?'l':'r'),[s*x,y,z],parent)
  box('dark',s*x,y,z,1,1,1)
  if(side)box('shine',s*x,y,z+1,1,1,1)
  else box('shine',s*(x+1),y,z,1,1,1)
 }
 use(parent)
}
const tag=s=>s<0?'l':'r'
start('salt_terrier','shake','A scruffy harbor terrier keeps watch in a yellow sou\'wester and a life-ring collar. After a dive it shakes the sea out of its coat from ears to tail.',40,12,.8,1.2,'#e3b26a',.55,.24,true)
box('pearl',0,8,0,8,6,12)
box('fur',0,10.5,1,8,2,8,0,0,0,.25)
box('rose',0,10,-5,9,4,3,0,0,0,.2)
for(const s of sides)box('pearl',s*3,10,-5,2,4,3,0,0,0,.45)
joint('tail',[0,10,5.5],'body',[0,16,0],[0,28,0],.12)
box('pearl',0,12,7.5,2,2,4,0,-45)
box('fur',0,14,9.2,2,2,2,0,-45)
for(const [x,z,phase] of [[-2.5,-4,0],[2.5,-4,.5],[-2.5,4,.5],[2.5,4,0]]){
 joint('stride_'+(z<0?'f':'b')+tag(x),[x,6,z],'body',[6,0,0],[0,0,0],phase)
 box('pearl',x,3,z,3,6,3)
 box('fur',x,.5,z-.5,3,1,4)
}
joint('head',[0,12,-5],'body',[3,8,0],[6,0,0],.1)
box('pearl',0,15,-8,9,8,8)
box('pearl',0,13,-13.5,5,4,3)
box('dark',0,14.5,-15.3,2,1,1)
box('fur',0,10.5,-13,5,2,3)
for(const s of sides)box('fur',s*2.5,17.2,-12.3,3,1,1)
eyes(2.5,15.5,-12.4,'head')
for(const s of sides){
 joint('ear_'+tag(s),[s*4.5,18,-8],'head',[0,0,-5*s],[0,0,-35*s],.2)
 box('fur',s*5.2,16,-8,2,5,3)
 use('head')
}
joint('hat',[0,19,-8],'head',[2,0,2],[-12,0,6],.3)
box('gold',0,19.5,-6,12,1,13)
box('gold',0,21.5,-8,8,3,8)
box('bronze',0,20.5,-8,9,1,9)
box('gold',0,18.4,2,10,1,4,0,30)
start('bosun_gull','call','A herring gull serves as the crew\'s bosun in a navy cap. It struts the deck with a bobbing head and throws its beak open to call the watch.',36,11,.6,1.1,'#dfe9ea',.7,.2,true)
box('foam',0,9,1,7,6,11)
joint('tail',[0,10,6],'body',[4,0,0],[-10,0,0],.15)
box('foam',0,10,8.5,5,1,5,0,-10)
box('dark',0,10.5,11.4,5,1,1,0,-10)
for(const s of sides){
 joint('wing_'+tag(s),[s*3.5,11,-2],'body',[0,0,2*s],[0,0,70*s],.05)
 box('foam',s*4,9.5,2,1,5,10)
 box('dark',s*4,9.5,8.5,1,3,3)
 joint('stride_'+tag(s),[s*1.5,7,1],'body',[6,0,0],[0,0,0],s<0?0:.5)
 box('blush',s*1.5,4,1,1,6,1)
 box('blush',s*1.5,.5,.2,3,1,3)
 use('body')
}
joint('neck',[0,11,-3],'body',[4,0,0],[24,0,0],.1)
p.joints.neck.gait={position:[0,0,-1.2],rate:2}
box('foam',0,13,-3.5,4,4,4)
box('foam',0,15.5,-4.5,5,5,5)
box('cloth',0,18.5,-4.5,6,2,6,5)
box('cloth',0,17.8,-8,4,1,2)
box('gold',0,18.6,-7.8,2,1,1)
box('gold',0,15,-8.5,2,2,4)
eyes(2.8,16,-5.5,'neck',true)
joint('jaw',[0,14,-7],'neck',[0,0,0],[-28,0,0],.1)
box('gold',0,13.5,-8.5,2,1,3)
box('rose',0,13.5,-10.5,2,1,1)
start('keg_hermit','hide','A hermit crab has moved into a salvaged rum keg. It drags the keg along on stubby legs, lifts one oversized claw and ducks inside when startled.',40,6,.9,.8,'#b3593c',.6,.26,true)
box('oak',0,5.5,3,10,8,14)
box('oak',0,5.5,3,8,10,14)
for(const z of [-4,2,8]){
 box('bronze',0,5.5,z,11,9,z<0?1:2)
 box('bronze',0,5.5,z,9,11,z<0?1:2)
}
box('dark',0,5.5,-4.8,7,7,1)
box('gold',0,11,3,2,1,2)
joint('crab',[0,5,-4],'body',[2,0,0],[0,0,0],.1,[0,0,4])
box('rose',0,5,-6,6,4,4)
for(const s of sides){
 joint('stalk_'+tag(s),[s*1.5,7,-7],'crab',[4,0,3*s],[30,0,-12*s],.2+s*.05)
 box('rose',s*1.5,8.5,-7,1,3,1)
 joint('blink_'+tag(s),[s*1.5,10.5,-7],'stalk_'+tag(s))
 box('dark',s*1.5,10.5,-7,1,1,1)
 box('shine',s*1.5,11.5,-7,1,1,1)
 for(const i of [0,1]){
  const z=-5-i*2
  joint('stride_'+tag(s)+i,[s*3,4,z],'crab',[6,0,0],[0,0,0],i*.5+(s>0?.25:0))
  line('rose',s*3,4,s*6,3,z,2)
  line('blush',s*6,3,s*7,.5,z,1)
 }
 use('crab')
}
joint('claw_r',[2.5,5,-7],'crab',[3,4,0],[35,0,0],.15)
box('rose',3,5,-9,3,3,4)
box('rose',3,5.5,-12,5,5,4)
box('blush',3,4,-14.5,3,2,1)
joint('claw_l',[-2.5,5,-7],'crab',[3,-4,0],[20,0,0],.25)
box('rose',-3,4.5,-9.5,2,2,3)
box('blush',-3,4.5,-11.5,2,2,1)
start('anchor_seahorse','swing','A brass-ridged seahorse drifts upright with its tail wrapped around a small ship anchor. It curls the tail tight and swings the anchor like a pendulum.',46,20,.6,2.2,'#e9ad25',.55,.2)
box('gold',0,25,0,6,7,5)
box('pearl',0,25,-3,4,6,2)
for(const y of [23,25,27])box('bronze',0,y,0,7,1,6)
box('gold',0,20,.5,5,4,4)
joint('head',[0,28,0],'body',[3,6,0],[10,0,0],.12)
box('gold',0,31,-.5,5,5,6)
box('gold',0,30.5,-5.5,2,2,5)
box('bronze',0,30.5,-8.5,3,3,1)
box('bronze',0,34.5,.5,2,3,2,10)
box('bronze',0,32,3,1,4,2)
eyes(2.8,31.5,-1.5,'head',true)
for(const s of sides){
 joint('fin_'+tag(s),[s*2.5,29,1],'head',[0,30*s,0],[0,45*s,0],.1)
 box('blush',s*3,29,1.5,1,2,2)
 use('head')
}
joint('fin',[0,24,2.5],'body',[0,30,0],[0,40,0],.05)
box('blush',0,24.5,3.5,1,5,3)
joint('tail0',[0,18.5,1],'body',[3,0,0],[10,0,0],.1)
box('gold',0,16.5,1.5,3,4,3)
box('bronze',0,16.5,1.5,4,1,4)
joint('tail1',[0,14.5,2],'tail0',[4,0,0],[14,0,0],.2)
box('gold',0,12.5,2,2,4,2)
joint('tail2',[0,10.5,2],'tail1',[5,0,0],[20,0,0],.3)
box('gold',0,9.5,1,2,2,3)
box('gold',0,8.5,-1,2,2,2)
joint('anchor',[0,8.5,-1.5],'tail2',[6,0,4],[-26,0,-14],.4)
box('bronze',0,8,-1.5,3,3,1)
box('bronze',0,4.5,-1.5,1,5,1)
box('bronze',0,6.5,-1.5,5,1,1)
for(const s of sides){
 line('bronze',0,2.5,s*2.5,4,-1.5,1)
 box('gold',s*2.8,4.6,-1.5,2,2,1)
}
start('compass_starfish','point','A five-armed starfish carries a brass compass on its back. It creeps along on curling arm tips, and at rest the needle swings a full circle before it settles north.',36,3,.9,.4,'#d83356',.6,.5,true)
box('rose',0,2,0,8,4,8)
box('rose',0,2,0,8,4,8,0,0,45)
box('pearl',0,4.5,1,5,1,5)
for(const s of sides){
 box('bronze',s*3,5,1,1,2,7)
 box('bronze',0,5,1+s*3,5,2,1)
 box('dark',s*1.6,4.8,1,1,1,1)
}
box('rose',0,4.8,-.6,1,1,1)
box('dark',0,4.8,2.6,1,1,1)
joint('needle',[0,5.5,1],'body',[0,4,0],[0,360,0])
box('rose',0,5.6,0,1,1,2)
box('foam',0,5.6,2,1,1,2)
eyes(1.5,4.3,-3.2,'body')
for(let i=0;i<5;i++){
 const a=i*72+36,x=Math.sin(a*rad),z=Math.cos(a*rad)
 joint('stride'+i,[3.5*x,2,3.5*z],'body',[-z*4,0,x*4],[-z*14,0,x*14],i*.2)
 box('rose',6.5*x,1.5,6.5*z,4,3,6,0,0,a)
 box('rose',10.5*x,1,10.5*z,3,2,3,0,0,a)
 box('blush',12.5*x,.5,12.5*z,2,1,2,0,0,a)
 box('pearl',6*x,3.1,6*z,1,1,1,0,0,a)
 box('pearl',9.6*x,2.1,9.6*z,1,1,1,0,0,a)
}
start('porthole_puffer','puff','A round pufferfish peers through a brass porthole ring worn like a monocle. When alarmed it swells up and pushes out a crown of spines.',40,16,.8,.8,'#ffdb37',.45,.18)
box('gold',0,16,0,10,8,10)
box('gold',0,16,0,8,10,10)
box('gold',0,16,0,10,10,8)
box('pearl',0,12.5,-1,7,2,9)
for(const [x,z] of [[-2,1],[2,-1],[0,3]])box('bronze',x,21.2,z,2,1,2)
for(const s of sides){
 joint('blink_'+tag(s),[s*2.5,17.5,-5.3],'body')
 box('dark',s*2.5,17.5,-5.3,2,2,1)
 box('shine',s*3,18,-5.9,1,1,1)
 use('body')
}
box('bronze',-2.5,20,-5.6,4,1,1)
box('bronze',-2.5,15,-5.6,4,1,1)
box('bronze',-5,17.5,-5.6,1,4,1)
box('bronze',0,17.5,-5.6,1,4,1)
box('gold',-5.5,14,-5.4,1,1,1)
box('gold',-5.8,12.8,-5,1,1,1)
box('blush',0,13.8,-5.8,2,1,1)
for(let i=0;i<8;i++){
 const a=i*45,x=Math.sin(a*rad),y=Math.cos(a*rad)
 joint('pin'+i,[x*4.5,16+y*4.5,0],'body',[0,0,4],[0,0,0],i*.125)
 box('pearl',x*7,16+y*7,0,1,4,1,-a)
 box('bronze',x*9.4,16+y*9.4,0,1,1,1,-a)
}
joint('tail',[0,16,4.5],'body',[0,18,0],[0,30,0],.15)
box('gold',0,16,6,2,3,3)
box('blush',0,16,9,1,6,4)
for(const s of sides){
 joint('fin_'+tag(s),[s*5,15,0],'body',[0,24*s,0],[0,40*s,0],.1+s*.05)
 box('blush',s*6,15,.5,2,3,1)
 use('body')
}
start('sextant_otter','sight','A sea otter navigates for the salvage crew. It stands up on its hind legs in a teal neckerchief and raises a brass sextant to one eye to take a sighting.',40,10,.7,1.3,'#8e5a3b',.5,.22,true)
box('fur',0,9.5,0,6,10,5)
box('pearl',0,9.5,-2.8,4,8,1)
box('fur',0,5.5,.5,7,4,6)
box('reef',0,13.5,0,7,2,6,0,0,0,.2)
box('reef',0,12,-3.3,3,2,1)
joint('head',[0,14,0],'body',[3,8,2],[-6,12,0],.12)
box('fur',0,16.5,-.5,8,5,6)
box('pearl',0,15.5,-3.7,6,3,1)
box('pearl',0,15,-4.5,4,2,2)
box('dark',0,16.3,-5.6,2,1,1)
for(const s of sides){
 box('fur',s*4.2,18,.5,1,1,2)
 box('pearl',s*3,15,-4.8,2,1,1)
}
eyes(2,17.5,-3.8,'head')
joint('tail',[0,4.5,3],'body',[0,10,0],[0,-14,0],.2)
box('fur',0,2,7,4,2,8,0,12)
box('oak',0,1.2,11,3,1,2,0,12)
for(const s of sides){
 joint('stride_'+tag(s),[s*2,5,0],'body',[6,0,0],[0,0,0],s<0?0:.5)
 box('fur',s*2,2.5,0,3,5,3)
 box('oak',s*2,.5,-1.2,3,1,3)
 joint('arm_'+tag(s),[s*3.5,12,-1],'body',[3,0,-2*s],s<0?[55,0,8]:[112,0,-8],.15)
 box('fur',s*3.5,10,-2,2,5,2,0,30)
 box('pearl',s*3.3,8,-3.2,2,2,2)
 use('body')
}
joint('sextant',[3,8,-3.5],'arm_r',[4,0,0],[-30,0,0],.3)
box('gold',3,7,-4.5,4,1,1)
line('gold',1,7,3,11,-4.5,1)
line('gold',5,7,3,11,-4.5,1)
box('bronze',3,10,-5.5,1,1,4)
box('shine',3,10,-7.7,1,1,1)
start('harbor_walrus','bellow','An old harbor walrus hauls out on the salvage dock. Brass caps protect its long tusks, and when it rears up its bristled muzzle bellows across the port.',64,10,1.4,1.1,'#8e5a3b',.6,.22,true)
box('fur',0,7,1,16,12,18)
box('fur',0,6,0,18,8,14)
box('fur',0,13.5,1,12,2,14)
box('fur',0,15,2,8,1,10)
box('fur',0,5.5,12,12,9,8)
box('fur',0,10.5,12,8,1,6)
// A heavy neck fold sits between the shoulders and the head.
box('fur',0,9.5,-7.5,14,9,2,0,0,0,.3)
joint('head',[0,11,-6],'body',[3,6,2],[24,0,0],.12)
box('fur',0,12,-11.5,13,10,9)
box('blush',0,9.5,-17.5,12,6,3)
for(const s of sides){
 box('blush',s*3,9.5,-19.3,5,5,1)
 for(const y of [8.5,10.5])box('pearl',s*3,y,-19.9,3,1,1)
 box('dark',s*1.8,12.8,-18,1,1,1)
 box('pearl',s*3,4.5,-18.5,2,7,2)
 box('bronze',s*3,2,-18.5,3,2,3)
}
eyes(4.5,14.5,-16.3,'head')
joint('jaw',[0,8,-15],'head',[0,0,0],[-22,0,0],.15)
box('blush',0,6,-16.5,7,2,3)
for(const s of sides){
 joint('stride_'+tag(s),[s*7,5,-4],'body',[5,0,0],[0,0,0],s<0?0:.5)
 box('fur',s*8.5,3.5,-5,3,5,4)
 box('oak',s*10.5,1,-6.5,6,2,9,0,0,-s*20)
 use('body')
}
joint('tail',[0,4,15],'body',[0,10,0],[8,0,0],.25)
for(const s of sides)box('oak',s*3,1,19,4,2,7,0,0,s*25)
start('pearl_clam','reveal','A giant clam hops along the seabed on its hinge. Two shy eyes peek through the gap in the shell, and when the lid lifts a lustrous pearl rests on the pink mantle.',40,5,1.1,.7,'#509b7d',.5,.38,true)
box('reef',0,.5,0,18,1,14)
for(const s of sides){
 box('reef',0,3,s*6.5,18,4,1)
 box('reef',s*8.5,3,0,1,4,12)
}
for(const x of [-6,-2,2,6])box('reef',x,2.5,-7.3,3,3,1)
box('pink',0,2.5,0,16,3,12)
eyes(3,5.5,-6.9,'body')
joint('pearl',[0,6,-1],'body',[0,0,0],[0,0,0],0,[0,1.5,0])
box('pearl',0,6,-1,4,4,4)
box('shine',1,7.5,-3.2,1,1,1)
joint('lid',[0,5,7],'body',[0,0,0],[68,0,0])
box('reef',0,9.5,0,18,1,14)
for(const s of sides){
 box('reef',0,7.5,s*6.5,18,3,1)
 box('reef',s*8.5,7.5,0,1,3,12)
}
box('reef',0,10.5,0,14,1,10)
for(const x of [-6,-2,2,6]){
 box('reef',x,10.3,0,2,2,15)
 box('reef',x,7.5,-7.3,3,3,1)
}
start('bilge_rat','sniff','A bilge rat hauls a corked message bottle strapped to its back. Its round pink ears swivel while it lifts its nose to sniff the salty air.',38,6,.6,.7,'#514756',.55,.28,true)
box('cloth',0,5,1,7,6,10)
box('oak',0,6.5,1,8,5,2)
for(const [x,z,phase] of [[-2.5,-2.5,0],[2.5,-2.5,.5],[-2.5,4,.5],[2.5,4,0]]){
 joint('stride_'+(z<0?'f':'b')+tag(x),[x,3,z],'body',[7,0,0],[0,0,0],phase)
 box('cloth',x,1.5,z,2,3,2)
 box('pink',x,.5,z-.6,2,1,2)
}
joint('bottle',[0,8,1],'body',[2,0,3],[-8,0,0],.25)
box('reef',0,10,1.5,4,4,7)
box('pearl',0,10,1.5,4,4,3,0,0,0,.2)
box('reef',0,10,6,2,2,2)
box('oak',0,10,7.5,2,2,1)
joint('head',[0,6,-4],'body',[3,6,0],[18,14,0],.1)
box('cloth',0,7,-6,6,5,5)
box('cloth',0,6,-9.5,3,3,3)
box('pink',0,6.8,-11.3,1,1,1)
box('pearl',0,4.6,-10.6,1,1,1)
for(const s of sides)box('pearl',s*2,6,-10.2,2,1,1)
eyes(1.8,8,-8.8,'head')
for(const s of sides){
 joint('ear_'+tag(s),[s*2.5,9,-5],'head',[0,8*s,0],[0,-30*s,0],.2)
 box('cloth',s*3.5,10.5,-5,4,4,1)
 box('pink',s*3.5,10.3,-5.6,2,2,1)
 use('head')
}
joint('tail0',[0,4,6],'body',[0,16,0],[0,-20,0],.15)
box('pink',0,3.5,9,1,1,6,0,10)
joint('tail1',[0,3,12],'tail0',[0,22,0],[0,-25,0],.3)
box('pink',0,2.5,14.5,1,1,6,0,0,-20)
// The third crew works the quay itself: three dogs, a sea lion, a ship's cat and the small folk of the
// tide pools. Each keeps one exaggerated feature and the calm body, catchlight eyes and stride legs above.
start('tow_retriever','tug','A chocolate retriever in an orange life vest brings the tow line ashore. It holds the rope in its jaws with a fender swinging from the end and shakes its head to haul it in.',44,10,.8,1.2,'#6b402f',.55,.24,true)
box('fur',0,9,0,8,7,14)
box('rose',0,10,-1.5,8,5,8,0,0,0,.3)
for(const z of [-4,1])box('gold',0,10,z,8,5,1,0,0,0,.55)
box('gold',0,12.8,-1.5,2,1,4)
for(const [x,z,phase] of [[-2.5,-5,0],[2.5,-5,.5],[-2.5,5,.5],[2.5,5,0]]){
 joint('stride_'+(z<0?'f':'b')+tag(x),[x,7,z],'body',[6,0,0],[0,0,0],phase)
 box('fur',x,3.5,z,3,7,3)
 box('oak',x,.5,z-.5,3,1,4)
}
joint('tail',[0,11,6.5],'body',[0,18,0],[4,24,0],.15)
box('fur',0,11.5,9.5,2,2,6,0,-20)
box('oak',0,12.6,12.6,2,2,2,0,-20)
joint('head',[0,12,-6],'body',[3,8,0],[0,0,0],.1)
box('fur',0,15,-9,8,7,7)
box('fur',0,13,-14,5,4,4)
box('oak',0,11.2,-13.5,4,1,3)
box('dark',0,14.5,-16.3,2,1,1)
for(const s of sides)box('oak',s*2.5,16.3,-12.3,3,1,1)
eyes(2.5,15,-12.8,'head')
for(const s of sides){
 joint('ear_'+tag(s),[s*4,18,-9],'head',[0,0,-4*s],[0,0,-20*s],.25)
 box('oak',s*4.6,15.5,-9,1,5,4)
 use('head')
}
joint('rope',[0,12.5,-15],'head',[4,0,0],[0,0,0],.3)
box('pearl',0,12.5,-15,9,1,1)
line('pearl',4,12.5,6,6,-15,1)
box('rose',6,4,-15,3,4,3)
box('pearl',6,4,-15,3,1,3,0,0,0,.3)
box('bronze',6,6.5,-15,1,1,1)
start('lifebuoy_corgi','wiggle','A short-legged corgi patrols the pier with a red and white life ring around its middle. When a gull lands nearby it wiggles its rump and wags its stubby tail.',40,7,.8,.9,'#be7342',.55,.24,true)
box('bronze',0,6.5,0,8,6,14)
box('pearl',0,4.5,-1,7,2,11,0,0,0,.2)
box('pearl',0,7,-6.5,6,5,1,0,0,0,.2)
for(const s of sides){
 box('rose',s*5.1,6.5,-1,2,4,3)
 for(const y of [2.4,10.6])box('pearl',s*4.1,y,-1,2,2,3)
}
for(const y of [2.4,10.6])box('rose',0,y,-1,6,2,3)
for(const [x,z,phase] of [[-2.5,-4.5,0],[2.5,-4.5,.5],[-2.5,4.5,.5],[2.5,4.5,0]]){
 joint('stride_'+(z<0?'f':'b')+tag(x),[x,4,z],'body',[7,0,0],[0,0,0],phase)
 box('bronze',x,2,z,3,4,3)
 box('pearl',x,.5,z-.5,3,1,4)
}
joint('tail',[0,8,7],'body',[0,14,0],[0,40,0],.1)
box('bronze',0,8.5,8,3,3,2)
box('pearl',0,9,9.4,2,2,1)
joint('head',[0,9,-7],'body',[3,8,0],[-6,0,8],.1)
box('bronze',0,11.5,-9,9,7,7)
box('pearl',0,10,-12.6,5,4,1)
box('pearl',0,9.5,-14,4,3,3)
box('dark',0,10.5,-15.6,2,1,1)
box('pearl',0,13.8,-12.6,1,2,1)
eyes(2.5,12.5,-12.9,'head')
for(const s of sides){
 joint('ear_'+tag(s),[s*3,14.5,-9],'head',[0,0,-4*s],[-10,0,-12*s],.2)
 box('bronze',s*3.4,16.5,-9,3,3,2,-s*10)
 box('bronze',s*3.7,18.5,-9,2,2,2,-s*10)
 box('pink',s*3.4,16.8,-10.2,1,2,1,-s*10)
 use('head')
}
start('captain_bulldog','salute','A stout old bulldog skippers the harbor tug. It wears a captain\'s cap and keeps a corncob pipe in the corner of its jowls, and it lifts one paw to the brim to salute passing ships.',44,8,.9,1.1,'#d7a871',.55,.24,true)
box('pearl',0,7.5,.5,10,7,11)
box('pearl',0,7,-5,11,6,3)
box('fur',3,9.5,2,4,4,6,0,0,0,.2)
box('reef',0,10.5,-4.5,11,2,4,0,0,0,.2)
box('gold',0,9,-6.9,2,2,1)
for(const [x,z,phase] of [[-3.5,-4,0],[3.5,-4,.5],[-3,4,.5],[3,4,0]]){
 joint('stride_'+(z<0?'f':'b')+tag(x),[x,5,z],'body',[6,0,0],[0,0,0],phase)
 box('pearl',x,2.5,z,3,5,3)
 box('fur',x,.5,z-.5,3,1,4)
}
joint('tail',[0,9,6],'body',[0,18,0],[0,24,0],.15)
box('pearl',0,9.5,6.5,2,2,2)
joint('head',[0,10,-5],'body',[2,6,0],[-4,0,0],.1)
box('pearl',0,12.5,-8.5,11,8,7)
box('blush',0,10,-12.5,9,4,2)
box('pearl',0,8.5,-11.5,7,2,4)
for(const s of sides)box('shine',s*2,9.9,-13.6,1,1,1)
box('dark',0,12,-13.2,3,2,1)
box('blush',0,13.8,-12.4,5,1,1)
eyes(3,14.5,-12.4,'head')
for(const s of sides)box('fur',s*5.5,16,-8,2,2,3,s*20)
box('oak',-3.5,10,-14,1,1,3)
box('oak',-3.5,11,-15.5,2,3,2)
box('dark',-3.5,12.6,-15.5,1,1,1)
joint('hat',[0,16,-8],'head',[2,0,1],[-6,0,0],.3)
box('cloth',0,17.5,-8,10,3,8)
box('foam',0,19.3,-8,11,1,9)
box('dark',0,16,-13,8,1,3)
box('gold',0,17.5,-12.3,2,2,1)
start('buoy_sea_lion','balance','A harbor sea lion performs for the dock crew. It props itself up on its front flippers and balances a striped marker buoy on its nose, spinning it without ever letting it fall.',44,9,.8,1.4,'#7f6a5c',.55,.22,true)
box('seal',0,6,3,9,7,10)
box('seal',0,10.5,-2,8,8,6)
box('pearl',0,10,-5.2,5,6,1)
for(const s of sides){
 joint('stride_'+tag(s),[s*4,9,-2.5],'body',[6,0,0],[0,0,0],s<0?0:.5)
 box('seal',s*5,5,-3.5,2,8,3,s*12)
 box('seal',s*5.8,.5,-4.5,3,1,5)
 use('body')
}
joint('tail',[0,4,8],'body',[0,12,0],[6,0,0],.2)
for(const s of sides)box('seal',s*2.5,1,11,3,2,6,0,0,s*20)
joint('head',[0,14,-2],'body',[3,6,0],[-14,0,0],.1)
box('seal',0,17,-3,6,6,6)
box('seal',0,15.8,-7,4,3,2)
box('dark',0,16.9,-8.2,2,1,1)
for(const s of sides){
 box('pearl',s*1.8,15.3,-8.2,1,1,1)
 box('seal',s*3.3,18.5,-2.5,1,1,1)
}
eyes(1.8,18.3,-6.3,'head')
joint('ball',[0,20,-5],'head',[0,6,4],[0,0,0],.3)
box('rose',0,22,-5,4,4,4)
box('pearl',0,22,-5,5,1,5)
box('gold',0,24.5,-5,2,1,2)
start('rivet_lobster','snip','A lobster in riveted brass plate inspects the hull welds. It creeps along on thin legs with its long feelers swaying, then raises both claws and snips them open and shut.',40,4,.8,.6,'#d83356',.6,.3,true)
box('rose',0,4,-1,6,4,7)
box('bronze',0,6.3,-1,5,1,6)
for(const [x,z] of [[-2,-3],[2,-3],[-2,1],[2,1]])box('gold',x,6.9,z,1,1,1)
box('rose',0,4,-5.5,4,3,2)
joint('tail0',[0,4,2.5],'body',[4,0,0],[-10,0,0],.15)
box('rose',0,4,4,5,3,3)
box('bronze',0,5.6,4,4,1,2)
joint('tail1',[0,4,5.5],'tail0',[6,0,0],[-16,0,0],.25)
box('rose',0,3.7,7,4,3,3)
box('blush',0,3,9.5,6,1,3)
for(const s of sides){
 joint('stalk_'+tag(s),[s*1.2,5,-6],'body',[3,0,2*s],[12,0,-8*s],.2+s*.05)
 box('rose',s*1.2,6,-6.2,1,2,1)
 joint('blink_'+tag(s),[s*1.2,7.5,-6.2],'stalk_'+tag(s))
 box('dark',s*1.2,7.5,-6.2,1,1,1)
 box('shine',s*1.2,8.5,-6.2,1,1,1)
 joint('feeler_'+tag(s),[s*.8,4.5,-6.5],'body',[4,8*s,0],[-10,12*s,0],.3+s*.1)
 box('blush',s*2.2,6.5,-11,1,1,9,0,24,-s*15)
 for(const i of [0,1,2]){
  const z=-2.5+i*2.5
  joint('stride_'+tag(s)+i,[s*2.5,3,z],'body',[6,0,0],[0,0,0],i*.33+(s>0?.17:0))
  line('rose',s*2.5,3,s*5,2,z,1)
  line('blush',s*5,2,s*6,.5,z,1)
 }
 joint('claw_'+tag(s),[s*2.5,4,-5],'body',[3,4*s,0],[28,-14*s,0],.15)
 box('rose',s*3.5,4,-7,2,2,4,0,0,-s*18)
 box('rose',s*4.5,4.5,-10.5,4,3,4)
 box('bronze',s*4.5,6.1,-10.5,3,1,3)
 joint('nipper_'+tag(s),[s*4.5,5.5,-12],'claw_'+tag(s),[0,0,0],[30,0,0],.1)
 box('blush',s*4.5,5.5,-13.5,3,1,3)
 use('body')
}
start('deckhand_puffin','flap','A puffin deckhand in a red knit cap runs errands along the rail. It waddles on orange feet with three silver sprats in its striped beak and beats its stubby wings to show off.',36,9,.6,1.1,'#ff5d8e',.7,.2,true)
box('dark',0,8,1,7,8,8)
box('foam',0,7.5,-3.1,5,6,1)
box('foam',0,5,-1,5,2,5,0,0,0,.2)
joint('tail',[0,6,5],'body',[4,0,0],[-12,0,0],.15)
box('dark',0,6,6.5,5,1,3,0,-20)
for(const s of sides){
 joint('wing_'+tag(s),[s*3.5,11,-1],'body',[0,0,2*s],[0,0,75*s],.05)
 box('dark',s*4,8.5,1,1,6,7)
 joint('stride_'+tag(s),[s*1.5,4.5,1],'body',[6,0,0],[0,0,0],s<0?0:.5)
 box('bronze',s*1.5,2.5,1,1,4,1)
 box('bronze',s*1.5,.5,.2,3,1,3)
 use('body')
}
joint('neck',[0,12,-1],'body',[4,0,0],[16,0,0],.1)
p.joints.neck.gait={position:[0,0,-1],rate:2}
box('dark',0,14.5,-1,6,5,6)
for(const s of sides)box('foam',s*3.05,14.3,-1.5,1,3,4)
box('foam',0,14,-4.1,4,3,1)
box('bronze',0,13.5,-5.5,3,3,2)
box('gold',0,13.5,-7,2,2,1)
box('rose',0,13.3,-7.9,1,1,1)
box('foam',0,12.3,-6,6,1,1)
for(const s of sides)box('foam',s*1.5,11.6,-6,1,1,1)
eyes(2.2,15,-4.7,'neck')
joint('cap',[0,17,-1],'neck',[0,0,3],[-8,0,6],.3)
box('rose',0,17.5,-1,6,2,6,0,0,0,.2)
box('pearl',0,16.6,-1,7,1,7)
box('pearl',0,19.2,-1,2,2,2)
start('galley_cat','stretch','A grey tabby keeps the galley free of mice in a sailor collar and a red neckerchief. When it wakes from a nap it stretches its front paws far forward with the tail held high.',38,7,.6,.9,'#9fb2bf',.55,.24,true)
box('foam',0,7,0,6,5,12)
for(const z of [-2,1.5,4.5])box('cloth',0,7.5,z,7,4,1)
for(const [x,z,phase] of [[-2,-4,0],[2,-4,.5],[-2,4,.5],[2,4,0]]){
 joint('stride_'+(z<0?'f':'b')+tag(x),[x,5,z],'body',[6,0,0],[0,0,0],phase)
 box('foam',x,2.5,z,2,5,2)
 box('pearl',x,.5,z-.3,2,1,3)
}
joint('tail0',[0,8.5,5.5],'body',[4,12,0],[-20,0,0],.15)
box('foam',0,11,6.5,2,6,2,0,15)
joint('tail1',[0,13.5,7.5],'tail0',[6,16,0],[-16,0,0],.25)
box('cloth',0,15.5,7,2,5,2,0,-15)
use('body')
box('cloth',0,9.9,-4.5,7,1,3,0,0,0,.2)
box('rose',0,8.5,-6.6,3,2,1)
box('rose',0,6.8,-6.6,1,2,1)
joint('head',[0,10,-6],'body',[3,8,0],[10,0,0],.1)
box('foam',0,12,-8.5,7,6,6)
box('cloth',0,14.8,-8.5,3,1,6,0,0,0,.2)
box('pearl',0,10.8,-11.8,3,2,1)
box('pink',0,11.6,-12.4,1,1,1)
eyes(2,12.8,-11.8,'head')
for(const s of sides){
 joint('ear_'+tag(s),[s*2.5,15,-8.5],'head',[0,0,-3*s],[0,0,-14*s],.2)
 box('foam',s*2.5,15.5,-8.5,3,2,2)
 box('foam',s*2.5,17,-8.5,1,1,2)
 box('pink',s*2.5,15.5,-9.6,1,1,1)
 use('head')
}
start('periscope_mudskipper','hop','A mudskipper peers over the tide pool through bronze-rimmed eyes like twin periscopes. It crawls on its stout fins and springs into a little hop with its tail.',34,3,.5,.5,'#509b7d',.55,.3,true)
box('reef',0,3,0,5,4,9)
box('pearl',0,1.4,-.5,4,1,8,0,0,0,.2)
box('reef',0,3.5,-5.5,5,4,3)
box('dark',0,2.4,-7.1,3,1,1)
for(const [x,z] of [[-2,-2],[1.5,0],[-1,2.5],[2,3]])box('gold',x,5.1,z,1,1,1)
for(const s of sides){
 box('bronze',s*1.5,6,-5,2,2,2)
 joint('blink_'+tag(s),[s*1.5,7.4,-5.4],'body')
 box('dark',s*1.5,7.4,-5.4,1,1,1)
 box('shine',s*1.5,7.4,-6.2,1,1,1)
 use('body')
}
joint('fin',[0,5,-1],'body',[0,0,4],[-24,0,0],.15)
box('blush',0,6.5,1,1,3,6)
for(const s of sides){
 joint('stride_'+tag(s),[s*2.5,2.5,-3],'body',[18,0,0],[0,0,0],s<0?0:.5)
 box('reef',s*3.5,1.2,-3.5,2,2,3)
 box('blush',s*4.5,.5,-3.5,1,1,3)
 use('body')
}
joint('tail',[0,3,4.5],'body',[0,20,0],[24,0,0],.2)
box('reef',0,3,6.5,3,3,4)
box('blush',0,3,9.5,1,4,3)
start('coral_nudibranch','ripple','A sea slug as bright as a reef flag glides over the hull. Rows of soft gold and coral tufts cover its back and ripple in a wave from head to tail.',34,2,.5,.4,'#f95266',.55,.34,true)
box('blush',0,1.5,0,5,3,8)
box('pearl',0,.5,0,6,1,9,0,0,0,.1)
eyes(1.5,2.5,-4.6,'body')
for(const s of sides){
 joint('horn_'+tag(s),[s*1.2,3,-3],'body',[4,0,3*s],[-14,0,8*s],.1+s*.05)
 box('gold',s*1.2,4.5,-3.2,1,3,1,-s*10)
 box('rose',s*1.4,6.2,-3.2,1,1,1,-s*10)
 use('body')
}
const cerata=(z)=>{
 for(const [x,m] of [[-1.5,'rose'],[0,'gold'],[1.5,'rose']])box(m,x,3.7,z,1,2,1,-x*8)
}
joint('seg0',[0,2,-2],'body',[0,4,0],[14,0,0],.1)
cerata(-1.5)
joint('seg1',[0,2,1],'body',[0,6,0],[16,0,0],.25)
cerata(1.5)
joint('tail',[0,1.5,4],'body',[0,16,0],[18,0,0],.4)
box('blush',0,1.5,5.5,4,2,4)
box('pearl',0,.5,5.5,5,1,4,0,0,0,.1)
box('gold',0,3,5.5,1,1,1)
box('blush',0,1,8.5,2,1,2)
start('bell_snail','hide','A sea snail carries a tiny verdigris diving bell for a shell, with a glowing porthole above its head. When startled it pulls its head and eyestalks under the bell.',36,5,.6,.7,'#31746b',.55,.3,true)
box('pearl',0,1.5,0,6,3,14)
box('blush',0,.5,0,7,1,15,0,0,0,.1)
box('reef',0,7,2.5,9,6,9)
box('reef',0,11,2.5,7,2,7)
box('bronze',0,4.5,2.5,10,1,10)
box('bronze',0,12.5,2.5,3,1,3)
box('dark',0,13.5,2.5,1,1,1)
for(const s of sides)box('bronze',s*4.6,7,2.5,1,1,6)
port(0,7.5,-2.4,3)
joint('head',[0,3,-6],'body',[3,6,0],[-10,0,0],.15,[0,-.5,4])
box('pearl',0,3.5,-8.5,4,3,4)
box('blush',0,2.4,-10.6,2,1,1)
for(const s of sides){
 joint('stalk_'+tag(s),[s*1.2,5,-9],'head',[6,0,3*s],[60,0,-10*s],.2+s*.05)
 box('pearl',s*1.2,6.5,-9,1,3,1,-s*8)
 joint('blink_'+tag(s),[s*1.4,8.5,-9],'stalk_'+tag(s))
 box('dark',s*1.4,8.5,-9,1,1,1)
 box('shine',s*1.4,9.5,-9,1,1,1)
 use('head')
}
joint('tail',[0,1.5,6],'body',[0,8,0],[0,0,0],.3)
box('pearl',0,1.5,8.5,4,2,4)
// The fourth crew is machinery in the mold of Cinder Foundry's Ember Rotor: a harbor appliance that runs
// itself, one lit porthole for a face, verdigris plate with bronze trim and rose enamel, ivory blades with
// dark bands and one part that spins. Spinning bones start with wheel_ so their loops may close whole
// turns away. Bubble and smoke cubes ride their own bones and fade in and out by scale.
function rotor(name,x,y,z,reach){
 joint(name,[x,y,z],'body')
 box('dark',x,y,z,5,2,5)
 box('rose',x,y+1.5,z,3,1,3)
 for(const s of sides){
  box('rose',x+s*5,y,z,5,1,3)
  box('blade',x+s*(7.5+reach/2),y,z,reach,1,3)
  box('rose',x,y,z+s*5,3,1,5)
  box('blade',x,y,z+s*(7.5+reach/2),3,1,reach)
 }
}
function plume(prefix,x,y,z,paint,sizes=[3,2,1]){
 sizes.forEach((n,i)=>{
  joint(prefix+i,[x,y,z],'body')
  box(paint,x,y,z,n,n,n)
 })
}
function rivets(y,z,dx,dy){
 for(const s of sides)for(const t of sides)box('gold',s*dx,y+t*dy,z,1,1,1)
}
function wheels(r,x,zs,paint,rim){
 for(const s of sides)for(const [i,z] of zs.entries()){
  joint('wheel_'+tag(s)+(zs.length>1?i:''),[s*x,r,z],'body')
  rim(s*x,r,z,s)
 }
 use('body')
}
start('bilge_rotor','pump','A bilge pump that grew a rotor and climbed out of the hold. It hovers along the quay, peers through its one porthole and works its side handle to pump the puddles dry.',46,20,1,1.7,'#31746b',.62,.26)
box('reef',0,20,0,12,12,12)
box('rose',0,24.5,0,13,3,13)
box('bronze',0,15,0,13,2,13)
box('dark',0,13,0,8,2,8)
box('bronze',0,27,0,6,2,6)
box('dark',0,29,0,3,2,3)
port(0,19.5,-6.7,4)
rivets(19.5,-6.4,5,4)
box('rose',0,20,7,8,7,2)
for(const y of [18,20,22])box('dark',0,y,8.2,6,1,1)
box('bronze',8.5,19,1,4,9,4)
box('reef',8.5,24.5,1,5,2,5)
box('bronze',-7.5,17,-1,3,2,2)
box('bronze',-9.5,15.5,-1,2,5,2)
box('reef',-9.5,13.5,-1,3,1,3)
joint('handle',[8.5,25,1],'body')
box('dark',8.5,27.5,1,1,5,1)
box('pearl',8.5,30.5,-1.5,1,1,6)
rotor('wheel_rotor',0,31,0,10)
plume('drip_',-9.25,11.75,-.75,'foam',[2,2,1])
p.note='The rotor turns three times per idle loop and twice per one-second travel loop.'

start('screw_sub','dive','A one-seat salvage submarine that learned to steer itself. It cruises a hand above the seabed with its screw turning and noses into a dive whenever the periscope spots something shiny.',44,16,1,1.3,'#509b7d',.78,.24)
box('reef',0,16,0,10,10,18)
box('reef',0,16,0,8,12,16)
box('reef',0,16,0,12,8,16)
box('reef',0,16,-10,8,8,2)
box('rose',0,22.5,-1,4,1,12)
for(const z of [-5,5]){
 box('bronze',0,16,z,11,11,2)
 box('bronze',0,16,z,13,9,2)
 box('bronze',0,16,z,9,13,2)
}
port(0,16,-11.7,4)
box('reef',0,24.5,1,6,5,7)
box('bronze',0,27.5,1,7,1,8)
box('reef',0,16,10,8,8,2)
box('reef',0,16,12,6,6,2)
box('dark',0,16,14,2,2,2)
box('rose',0,16,10.5,15,1,3)
box('rose',0,16,10.5,1,13,3)
for(const s of sides)box('gold',s*6.5,16,-8,1,2,2)
joint('periscope',[0,27,2],'body')
box('bronze',0,30,2,2,6,2)
box('bronze',0,33,1,2,2,4)
box('light',0,33,-1.5,1,1,1)
joint('wheel_screw',[0,16,15.5],'body')
box('bronze',0,16,15.5,3,3,1)
for(const s of sides){
 box('blade',0,16+s*4,15.5,2,5,1)
 box('blade',s*4,16,15.5,5,2,1)
}
plume('bubble_',.25,16.25,17.25,'foam')
p.note='The screw turns three times per idle loop and four times per one-second travel loop.'

start('paddle_tug','toot','A harbor tug that came ashore on its own paddle wheels. It rolls along the quay at a steady clip and gives a cheerful toot from its funnel whenever it passes another boat.',57,9,1.2,1.5,'#d83356',.7,.24,true)
box('rose',0,8,0,10,5,20)
box('rose',0,4.5,0,8,2,18)
box('rose',0,8.5,-11.5,6,4,3)
box('bronze',0,11,0,11,1,21)
box('dark',0,6.5,-10.5,11,1,1)
box('reef',0,15.5,-3,8,8,7)
box('rose',0,20.5,-3,10,2,9)
port(0,15.5,-7.2,3)
box('bronze',0,15,6,4,7,4)
box('rose',0,16,6,5,2,5)
box('dark',0,19.5,6,3,2,3)
for(const s of sides){
 box('reef',s*7.5,14.5,0,3,2,12)
 box('reef',s*7.5,16.5,0,3,2,7)
 box('gold',s*9.25,14.5,0,1,1,1)
}
wheels(6.5,7.5,[0],'rose',(x,y,z,s)=>{
 box('rose',x,y,z,2,13,5)
 box('rose',x,y,z,2,5,13)
 box('rose',x,y,z,2,9,9,0,45)
 box('blade',x+s*1.25,y,z,1,11,2)
 box('blade',x+s*1.25,y,z,1,2,11)
 box('bronze',x+s*2,y,z,1,3,3)
})
plume('smoke_',.25,21.75,6.25,'foam')
p.wheel=6.5
p.note='The carriage rolls level on two paddle wheels. Each wheel makes one full turn per one-second travel loop, about 2.6 blocks of rolling.'

start('winch_crawler','haul','A salvage winch on four wheels with a crane arm bolted to the cab. It trundles along the wreck line, lowers its hook over the side and reels up whatever it catches.',46,8,1.1,1.8,'#b85a30',.68,.24,true)
box('rose',0,6,0,12,4,18)
box('bronze',0,8.5,0,13,1,19)
box('dark',0,3.5,0,10,1,14)
box('reef',0,13.5,-4,10,9,8)
box('bronze',0,18.5,-4,11,1,9)
port(0,13.5,-8.7,3)
for(const s of sides)box('bronze',s*5.5,12,5,1,6,6)
box('dark',0,9.5,5,8,1,4)
joint('wheel_drum',[0,12.5,5],'body')
box('rose',0,12.5,5,9,5,5)
box('blade',0,12.5,5,10,1,6)
box('blade',0,12.5,5,10,6,1)
joint('boom',[0,19,-2],'body')
box('bronze',0,23,-2,2,8,2)
box('bronze',0,27.5,-8,2,2,14)
box('reef',0,27.5,-15,3,3,3)
box('rose',0,25,-4,1,3,5,0,40)
joint('cable',[0,26,-15],'boom')
box('dark',0,23,-15,1,6,1)
joint('hook',[0,20,-15],'boom')
box('reef',0,19.5,-15,3,2,3)
box('bronze',0,17,-15,1,3,1)
box('bronze',.5,15.5,-15,2,1,1)
box('bronze',1,16.5,-15,1,1,1)
wheels(3.5,7,[-5,6],'dark',(x,y,z,s)=>{
 box('dark',x,y,z,2,7,3)
 box('dark',x,y,z,2,3,7)
 box('dark',x,y,z,2,5,5)
 box('blade',x+s*.6,y,z,1,5,1)
 box('blade',x+s*.6,y,z,1,1,5)
 box('bronze',x+s*1.2,y,z,1,2,2)
})
p.wheel=3.5
p.note='The carriage rolls level on four separate wheels. Each wheel makes two full turns per one-second travel loop while the winch drum stays still.'

start('beacon_buoy','flash','A channel buoy that slipped its mooring and took up hopping on a spring. It bounces along the harbor mouth, and its beacon spins up to flash a warning at anything that comes too close.',46,13,.8,1.8,'#f95266',.6,.24,true)
box('reef',0,7.5,0,12,1,12)
box('rose',0,10,0,10,4,10)
box('rose',0,10,0,12,2,8)
box('pearl',0,13.5,0,11,3,11)
box('rose',0,17,0,10,4,10)
box('rose',0,17,0,8,2,12)
box('bronze',0,20,0,8,2,8)
port(0,13.5,-6.4,3)
for(const s of sides)for(const t of sides)box('bronze',s*3.5,24,t*3.5,1,6,1)
box('reef',0,27.5,0,9,1,9)
box('gold',0,29,0,2,2,2)
box('light',0,23.5,0,3,4,3)
joint('wheel_lamp',[0,23.5,0],'body')
for(const s of sides)box('bronze',s*2.5,23.5,0,1,5,4)
joint('foot',[0,6,0],'body')
box('dark',0,7,0,2,7,2)
box('bronze',0,6,0,5,1,5)
box('dark',0,4.5,0,3,2,3)
box('bronze',0,3,0,5,1,5)
box('reef',0,1,0,8,2,8)
p.note='The beacon shutter turns twice per idle loop. Each travel loop is one hop on the spring foot.'

start('bell_strider','vent','An old diving bell that grew two piston legs and walked out of the sea. It strides the wreck on long brass shins and vents a rush of bubbles from its crown when it stops to look around.',58,26,1,2.5,'#205052',.6,.22,true)
box('reef',0,28,0,12,10,12)
box('reef',0,34,0,10,2,10)
box('reef',0,36,0,6,2,6)
box('bronze',0,38,0,3,2,3)
box('bronze',0,22.5,0,14,2,14)
box('dark',0,21,0,12,1,12)
box('rose',0,32.5,0,13,2,13)
port(0,26.5,-6.7,4)
for(const s of sides){
 box('bronze',s*6.5,27,0,1,5,5)
 box('dark',s*7,27,0,1,3,3)
}
box('dark',0,34,7.5,2,2,5)
box('dark',0,31,10,2,6,2)
for(const s of sides){
 joint('leg_'+tag(s),[s*4,22,0],'body')
 box('bronze',s*4,18,0,4,8,4)
 box('rose',s*4,13.5,0,5,2,5)
 joint('shin_'+tag(s),[s*4,13,0],'leg_'+tag(s))
 box('foam',s*4,8,0,2,10,2)
 box('bronze',s*4,1.5,-1,5,3,7)
 box('pearl',s*4,1,-5,5,2,1)
}
plume('bubble_',.25,39.75,.25,'foam')
p.note='The legs carry the bell in a stiff two-beat stride.'

// The fifth crew races. Each kart is a machine in the same mold as the fourth crew: porthole lamps,
// verdigris plate, bronze trim, rose enamel and ivory blade spokes. The body bone carries the whole kart for
// spins, slides and drops. The sprung chassis rides on it, so suspension moves never push a wheel through the
// floor. Every hidden part (booster, nitro stage, launcher, flag mast and all smoke, spark and flame cubes)
// is parked fully inside a closed housing and only comes out when a clip moves it, so no clip has to hide it.
function kartStart(id,story,span,color,{seat,collision=[1.3,1.1],yaw=.62,pitch=.24,...rest}){
 start(id,'boost',story,span,7,collision[0],collision[1],color,yaw,pitch,true)
 // The body bone carries the whole kart from the floor. The sprung chassis rides on it.
 p.bones[1].pivot=[0,0,0]
 joint('chassis',[0,4,0],'body')
 p.joints={}
 p.kart={seat,wheels:[],rear:[],parked:[],portals:new Set(),middle:7,drop:11,sag:1,...rest}
}
// A portal is a surface cube that a parked part passes through on its way out, such as a hatch well.
const portal=()=>p.kart.portals.add(b.cubes.at(-1))
// Mark every cube of the current bone that sits above a parked part's housing inside its footprint, so the
// part may pass through it on the way out.
function portalsAbove(x,z,wx,wz,from){
 for(const c of b.cubes){
  const [cx,cz]=[c.origin[0]+c.size[0]/2,c.origin[2]+c.size[2]/2]
  if(c.origin[1]>=from-.01&&Math.abs(cx-x)<(c.size[0]+wx)/2-.01&&Math.abs(cz-z)<(c.size[2]+wz)/2-.01)p.kart.portals.add(c)
 }
}
// Parked bones start inside a housing. Clips move them by `out` to their working spot.
function parked(name,park,parent,out){
 joint(name,park,parent)
 p.kart.parked.push(name)
 if(out)p.kart.fx??={},p.kart.fx[name]=out
}
function tire(name,x,r,z,w,parent){
 joint(name,[x,r,z],parent)
 const d=2*r
 box('dark',x,r,z,w,d,d-2)
 box('dark',x,r,z,w,d-2,d)
 box('foam',x,r,z,w-1,d-1,d-1)
 // A center wheel, as on the cycle, shows its hub on both sides.
 for(const s of x?[Math.sign(x)]:sides){
  box('bronze',x+s*w/2,r,z,1,d-4,d-4)
  box('blade',x+s*(w/2+.5),r,z,1,d-3,1)
  box('blade',x+s*(w/2+.5),r,z,1,1,d-3)
  box('gold',x+s*(w/2+1),r,z,1,1,1)
 }
 p.kart.wheels.push({name,x,r,z,w})
}
// Front wheels steer on knuckles. A short bronze kingpin arm faces the body.
function axle(front,x,r,z,w){
 if(front)for(const s of sides){
  const k='knuckle_'+tag(s)
  joint(k,[s*x,r,z],'body')
  box('bronze',s*(x-w/2-.5),r,z,1,2,2)
  tire('wheel_f'+tag(s),s*x,r,z,w,k)
 }else for(const s of sides){
  tire('wheel_r'+tag(s),s*x,r,z,w,'body')
  p.kart.rear.push({x:s*x,r,z,w})
 }
 use('chassis')
}
// Empty driver seat. The space above the cushion and ahead of it stays clear for the rider.
function seat(z,y,paint='rose'){
 box(paint,0,y-1,z,8,2,6)
 box('dark',0,y-2.5,z,6,1,5)
 box(paint,0,y+4,z+3.5,8,8,2)
 box('bronze',0,y+8.5,z+3.5,6,1,2)
 for(const s of sides)box('bronze',s*4.5,y+1,z+1,1,3,5)
 box('gold',0,y+4,z+4.6,2,2,1)
}
// The steering wheel turns with the steer layer.
function helm(y,z){
 box('bronze',0,y-1,z-1.5,2,2,2)
 joint('helm',[0,y,z],'chassis')
 box('dark',0,y,z,4,1,1)
 box('dark',0,y,z,1,4,1)
 for(const s of sides){box('bronze',s*2,y,z,1,3,1);box('bronze',0,y+s*2,z,3,1,1)}
 box('gold',0,y,z-.6,1,1,1)
 use('chassis')
}
// Two hatch plates hinge at the deck edges over a dark well. Under them the booster housing sits parked.
// Stage two (nitro tube, tanks and the long flame) is parked inside the booster.
function boosterRig({x=0,y,z,top,hw,len,nozzle=[0,0,3.5],core=2.6}){
 box('dark',x,top,z,2*hw-2,1,len-2)
 portal()
 portalsAbove(x,z+1.5,6,6,y+2)
 for(const s of sides){
  joint('hatch_'+tag(s),[x+s*hw,top+1,z],'chassis')
  box('reef',x+s*hw/2,top+1,z,hw,1,len)
  box('bronze',x+s*1,top+1.5,z,1,1,len-1)
 }
 parked('booster',[x,y,z],'chassis')
 box('bronze',x,y,z,6,4,6)
 box('rose',x,y,z-.5,5,3,6)
 for(const s of sides)box('dark',x+s*1.5,y,z+3,2,2,1)
 for(const s of sides)box('blade',x+s*2.5,y+2,z,1,1,5)
 box('gold',x,y+2,z-2.5,2,1,1)
 parked('nitro',[x,y,z],'booster')
 box('rose',x,y,z,3,3,5)
 box('bronze',x,y,z+2,4,4,1)
 box('dark',x,y,z+core,2,2,1)
 for(const s of sides){
  parked('tank_'+tag(s),[x,y,z],'booster')
  box('reef',x,y,z,2,2,5)
  box('gold',x,y,z-3,1,1,1)
  box('bronze',x,y,z+1,3,3,1)
 }
 // Flame pivots sit at the front of the flame, so the flame grows backward from the nozzle.
 for(const s of sides){
  parked('flame_0'+tag(s),[x+s*1.5,y,z-3],'booster')
  box('flare',x+s*1.5,y,z-1,2,2,4)
  box('light',x+s*1.5,y,z-.5,1,1,5)
 }
 parked('flame_1',[x,y,z-3],'nitro')
 box('flare',x,y,z,4,4,5)
 box('light',x,y,z+.5,2,2,6)
 box('violet',x,y,z-.5,3,3,3)
 p.kart.booster={x,y,z,top,nozzle,core}
 use('chassis')
}
// The item launcher pops up through a lid in the nose and fires forward.
function launcherRig({y,z,top,lid=6,parent='chassis'}){
 use(parent)
 box('dark',0,top,z,3,1,lid-1)
 portal()
 portalsAbove(0,z,3,lid-1,y+1.5)
 joint('lid',[-2,top+1,z],parent)
 box('rose',0,top+1,z,4,1,lid)
 box('gold',1,top+1.5,z,1,1,1)
 parked('launcher',[0,y,z+1],parent)
 box('bronze',0,y,z+1,3,3,3)
 box('reef',0,y,z,2,2,3)
 box('dark',0,y,z-1.6,1,1,1)
 p.kart.launcher={y,z,top}
 use('chassis')
}
// A two-stage mast with a checkered pennant is parked in the deck for the finish line.
function mastRig({x,y,z,top,reach=[6,4]}){
 box('dark',x,top+.5,z,2,1,2)
 portal()
 for(const c of b.cubes)if(c.paint!=='dark'&&c.origin[1]+c.size[1]>y&&c.origin[1]<top+1&&Math.abs(c.origin[0]+c.size[0]/2-x)<c.size[0]/2&&Math.abs(c.origin[2]+c.size[2]/2-z)<c.size[2]/2&&c.origin[1]>=y+2)p.kart.portals.add(c)
 parked('mast',[x,y,z],'chassis')
 box('bronze',x,y,z,1,4,1)
 parked('mast2',[x,y,z],'mast')
 box('gold',x,y,z,1,4,1)
 parked('flag',[x,y,z],'mast2')
 box('flag',x+2,y+.5,z,3,3,1)
 p.kart.mast={x,y,z,top,reach}
 use('chassis')
}
// Exhaust puffs, drift smoke and three stages of drift sparks wait inside the deck.
function fxRig(park){
 for(let i=0;i<3;i++)parked('puff_'+i,park,'chassis'),box('foam',...park,[2,2,1][i],[2,2,1][i],[2,2,1][i])
 for(const w of p.kart.rear){
  const t=w.x<0?'l':'r'
  for(let i=0;i<2;i++)parked('smoke_'+t+i,park,'chassis'),box('foam',...park,3-i,3-i,3-i)
  for(const [k,paint] of [['a','azure'],['b','flare'],['c','violet']]){
   parked('spark_'+k+t,park,'chassis')
   box(paint,...park,1,1,2)
   box(paint,park[0],park[1]+1,park[2]+1,1,1,1)
   box(paint,park[0],park[1]-1,park[2]+1,1,1,1)
  }
 }
 p.kart.fxPark=park
 use('chassis')
}
function fan(x,y,z,reach){
 joint('wheel_fan',[x,y,z],'chassis')
 box('dark',x,y,z,2,2,1)
 for(const s of sides){box('blade',x+s*(reach/2+.5),y,z,reach,1,1);box('blade',x,y+s*(reach/2+.5),z,1,reach,1)}
 use('chassis')
}

// Hull Racer: a lifeboat hull cut down into a kart.
kartStart('hull_racer','A lifeboat hull that the salvage crew cut down, bolted to four wheels and fitted with a booster from a wrecked torpedo. One porthole lamp leads the way and the deck hatches hide a nitro stage behind the seat.',46,'#31746b',
 {seat:{z:2,y:6},exhaust:[[4.5,8,16.9],[-4.5,8,16.9]],rollTurns:2,rearRadius:4.5,yaw:2.75,pitch:.42})
axle(true,9,3,-10,3)
axle(false,9,4.5,10,3)
box('reef',0,3,4,14,2,20)
box('reef',0,3,-10,10,2,12)
box('dark',0,2,0,10,1,26)
for(const s of sides){
 box('reef',s*5.5,5.5,2,3,5,14)
 box('bronze',s*5.5,8.5,2,3,1,14)
 box('rose',s*7,5.5,2,1,2,10)
 box('gold',s*7.1,5.5,-2,1,1,1);box('gold',s*7.1,5.5,4,1,1,1)
}
// A solid bow ahead of the rider's feet carries the lamp and hides the item launcher.
box('reef',0,6.5,-12,10,7,10)
box('reef',0,5.5,-12,12,5,8)
for(const s of sides){box('rose',s*4.5,10.5,-12,1,1,8);box('gold',s*6.1,5.5,-15,1,1,1);box('gold',s*5.1,8.5,-15,1,1,1)}
box('bronze',0,11,-8,4,2,2)
box('bronze',0,3.5,-17.5,14,2,1)
port(0,7,-17.6,3)
seat(2,6)
helm(12.5,-6.5)
box('reef',0,6,11,12,6,8)
for(const s of sides)box('rose',s*4.5,9.5,11,3,1,8)
box('bronze',0,3.5,15.5,14,2,1)
for(const s of sides){box('bronze',s*4.5,8,15.5,2,2,1);box('dark',s*4.5,8,16.2,1,1,1)}
box('dark',0,5.5,15.6,1,1,2)
boosterRig({y:6,z:11,top:10,hw:4,len:8})
launcherRig({y:7,z:-12.5,top:10})
mastRig({x:0,y:9,z:5.5,top:14.5})
fan(0,5.5,16.6,2)
fxRig([0,6,10])
p.note='The wheels make one turn per meter of rolling driven by the measured speed, so they never wind backwards between states.'

// Bathy Buggy: a bathysphere crew cab on four balloon tires with snorkel exhausts.
kartStart('bathy_buggy','A dune buggy built around the open crew ring of a retired bathysphere. It rides high on four balloon tires, breathes through two snorkel stacks and keeps its booster in the engine bell behind the seat.',54,'#509b7d',
 {seat:{z:1,y:9},exhaust:[[6.5,19.5,5.5],[-6.5,19.5,5.5]],puffTravel:[0,7,4],rollTurns:1,rearRadius:5,middle:9,yaw:2.75,pitch:.42})
axle(true,10,5,-10,3)
axle(false,10,5,10,3)
box('reef',0,6,1,14,2,24)
box('dark',0,4.5,1,10,1,20)
// The crew ring: two curved side walls with portholes either side of the seat.
for(const s of sides){
 box('reef',s*6,10,.5,2,6,11)
 box('reef',s*5.5,10,.5,3,4,11)
 box('bronze',s*6,13.5,.5,3,1,11)
 for(const z of [-3,3])box('gold',s*7.2,12,z,1,1,1)
 box('dark',s*7.2,9,-3.5,1,2,2)
 box('light',s*7.4,9,-3.5,1,1,1)
}
box('reef',0,8.5,-12,12,7,8)
box('reef',0,7.5,-12,12,5,6)
box('bronze',0,12.5,-12,10,1,6)
box('bronze',0,5.5,-16.5,16,2,1)
for(const s of sides)port(s*3.5,8.5,-16.7,2)
box('rose',0,11.5,-16.2,10,1,1)
box('bronze',0,13,-10,4,2,2)
seat(1,9)
helm(15,-8)
box('reef',0,9.5,11,12,7,8)
box('reef',0,9,11,10,7,9)
for(const s of sides){box('rose',s*4.5,13.5,11,3,1,8);box('bronze',s*6.5,16,5.5,2,6,2);box('dark',s*6.5,19.25,5.5,1,1,1);box('reef',s*6.5,18.5,5.5,3,1,3)}
box('bronze',0,6.5,15.5,14,2,1)
box('dark',0,9.5,15.6,1,1,2)
boosterRig({y:9.5,z:11,top:13,hw:4,len:8})
launcherRig({y:8.5,z:-13,top:13})
mastRig({x:0,y:12,z:4.5,top:17.5})
fan(0,9.5,16.6,2)
fxRig([0,9,11])
p.note='The balloon tires turn once per 1.96 meters, driven by the measured speed.'

// Anchor Dragster: a long, low rail with a ship's anchor for a rear wing.
kartStart('anchor_dragster','A long, low dragster with tiny front wheels, fat rear slicks and a ship\'s anchor bolted across its tail. The flukes curl up beside the slicks and the booster fires straight over the anchor stock.',52,'#d83356',
 {seat:{z:2,y:5},exhaust:[[4.5,6.5,15.4],[-4.5,6.5,15.4]],rollTurns:1,rearRadius:5,yaw:2.45,pitch:.42})
axle(true,6,2.5,-17,2)
axle(false,9,5,9,4)
box('rose',0,3,2,8,2,18)
box('rose',0,3,-13,6,2,12)
box('dark',0,2,-4,4,1,28)
box('rose',0,6,-13,6,4,14)
box('rose',0,5.5,-13,8,3,10)
box('bronze',0,8.5,-14,4,1,10)
box('rose',0,5,-21,4,2,2)
port(0,6,-20.6,2)
for(const s of sides){box('bronze',s*3.5,7.5,-17,1,1,4);box('gold',s*4.1,5.5,-9,1,1,1)}
// Side rails around the cockpit.
for(const s of sides){box('rose',s*4.5,6,2,1,4,10);box('bronze',s*4.5,8.5,2,1,1,10)}
box('bronze',0,9.5,-9,4,1,2)
seat(2,5,'reef')
helm(11,-7.5)
box('reef',0,7,10,10,6,8)
box('reef',0,7,10,8,8,6)
for(const s of sides){box('bronze',s*4.5,6.5,14.5,2,2,1);box('dark',s*4.5,6.5,14.6,1,1,2);box('rose',s*4,10.5,10,2,1,8)}
box('bronze',0,4,14.5,10,2,1)
box('dark',0,7,14.4,1,1,2)
// The anchor lies across the tail below the flame line: stock as a bumper bar, flukes curling up at the ends.
box('bronze',0,3.5,16,4,3,2)
box('bronze',0,4,17.5,16,1,1)
for(const s of sides){line('rose',s*3,3,s*8,6,17.5,2,2);box('rose',s*8.5,7,17.5,2,3,2);box('gold',s*8.5,9,17.5,1,1,1)}
box('rose',0,3,18.5,6,2,1)
box('gold',0,6,16.5,2,2,2)
// The core sits a little deeper so it clears the hull's back face while parked.
boosterRig({y:7,z:10.5,top:10,hw:4,len:7,core:2.4})
launcherRig({y:6,z:-13,top:9})
mastRig({x:0,y:8,z:5.5,top:13.5})
fan(0,7,15.4,2)
fxRig([0,7,10])
p.note='The rear slicks turn once per 1.96 meters and the small front wheels twice, both driven by the measured speed.'

// Torpedo Cycle: a practice torpedo with a saddle, two wheels and a lamp on the fork.
kartStart('torpedo_cycle','A practice torpedo that the crew fitted with a saddle, two wheels and a steering fork. The porthole lamp turns with the bars, and the tail fairing hides the booster that once drove the torpedo.',46,'#205052',
 {seat:{z:3,y:13},exhaust:[[3,13,16.9],[-3,13,16.9]],rollTurns:1,rearRadius:4.5,bike:true,collision:[.8,1.2],yaw:2.55,pitch:.38})
joint('fork',[0,4.5,-12],'body')
for(const s of sides){box('bronze',s*2.5,9,-12,1,9,2);box('dark',s*2.5,4.5,-12,1,2,2)}
box('reef',0,12,-13,6,5,5)
box('bronze',0,14,-9.5,2,2,3)
box('dark',0,15,-8.5,10,1,1)
for(const s of sides)box('dark',s*5.5,15,-8.5,2,2,2)
port(0,12,-15.8,2)
tire('wheel_f',0,4.5,-12,3,'fork')
use('body')
tire('wheel_r',0,4.5,12,3,'body')
p.kart.rear.push({x:0,r:4.5,z:12,w:3})
use('chassis')
box('reef',0,8,0,6,6,13)
box('reef',0,8,0,8,4,12)
box('rose',0,8,-5.5,7,5,1)
box('rose',0,8,5.5,7,5,1)
for(const s of sides){box('bronze',s*4.1,8,0,1,2,8);box('gold',s*4.2,8,-3,1,1,1);box('gold',s*4.2,8,3,1,1,1)}
box('dark',0,4.5,0,4,1,10)
box('rose',0,12,2,5,2,7)
box('dark',0,11,-4,4,2,3)
box('reef',0,15,11,8,6,9)
box('reef',0,15,11.5,6,5,10)
for(const s of sides){box('rose',s*4.1,15,11,1,2,7);box('bronze',s*3,13,16,2,2,1);box('dark',s*3,13,16.4,1,1,1)}
box('dark',0,15,16.1,1,1,2)
box('bronze',0,12,7.5,2,1,4)
boosterRig({y:15,z:11.5,top:18,hw:4,len:7})
launcherRig({y:12,z:-13,top:14.5,lid:4,parent:'fork'})
mastRig({x:0,y:15,z:7,top:18})
fan(0,15,17.1,2)
fxRig([0,14.5,11])
p.note='Both wheels turn once per 1.77 meters, driven by the measured speed. The bike leans into turns instead of turning a pair of front wheels.'
