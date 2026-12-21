// Creature silhouettes for the Gilded Pyramid. Model space is in pixels with +y up and the face toward -z.
// Boxes are given by center and size. Rotations are in degrees: rz rolls toward +y from +x, rx tips the
// top toward +z and ry turns the front toward -x.
export const products=[]
let p,b
const sides=[-1,1],rad=Math.PI/180
const side=s=>s<0?'l':'r'
function start(id,o){
 p={id,title:id.split('_').map(s=>s[0].toUpperCase()+s.slice(1)).join(' '),yaw:.5,pitch:.24,ground:true,mob:true,bones:[],joints:{},...o,collision:{width:o.width,height:o.height}}
 products.push(p)
 joint('root',[0,0,0],null)
 joint('body',[0,o.hip,0],'root')
}
// wave sets the idle sway, or the stride for gait joints. Gait joints hold still at rest. flex bends a
// lower limb only while its leg swings forward, so the foot clears the floor.
function joint(name,pivot,parent='body',{wave=[0,0,0],phase=0,gait=false,flex}={}){
 b={name,pivot,cubes:[],...(parent?{parent}:{})}
 p.bones.push(b)
 if(parent&&name!=='body')p.joints[name]={wave,phase,gait,...flex?{flex}:{}}
}
function use(name){b=p.bones.find(v=>v.name===name)}
function box(paint,x,y,z,w,h,d,rz=0,rx=0,ry=0,inflate=0){
 b.cubes.push({paint,origin:[x-w/2,y-h/2,z-d/2],size:[w,h,d],...(inflate?{inflate}:{}),...(rz||rx||ry?{pivot:[x,y,z],rotation:[-rx,ry,-rz]}:{})})
}
// A bar from (x,y) to (X,Y) in the plane z.
function line(m,x,y,X,Y,z,t,d=t){
 box(m,(x+X)/2,(y+Y)/2,z,Math.round(Math.hypot(X-x,Y-y))+1,t,d,Math.atan2(Y-y,X-x)/rad)
}
// A bar that climbs from a to c in the y-z plane.
function seg(m,[x,y,z],[X,Y,Z],w,d){
 box(m,(x+X)/2,(y+Y)/2,(z+Z)/2,w,Math.round(Math.hypot(Y-y,Z-z))+1,d,0,Math.atan2(Z-z,Y-y)/rad)
}
// A bar that runs flat from a to c in plan.
function flat(m,[x,y,z],[X,,Z],w,h){
 box(m,(x+X)/2,y,(z+Z)/2,w,h,Math.round(Math.hypot(X-x,Z-z))+1,0,0,Math.atan2(X-x,Z-z)/rad)
}
// A ring of n bars in the plane z.
function ring(m,x,y,z,r,n,t=2,d=2){
 for(let i=0;i<n;i++){
  const a=i*360/n
  box(m,x+r*Math.sin(a*rad),y+r*Math.cos(a*rad),z,Math.max(2,Math.ceil(2*Math.PI*r/n)+1),t,d,-a)
 }
}
// Eye of a cursed statue: a glowing almond with a kohl brow and tail.
function eye(x,y,z,s,glow='light'){
 box(glow,x,y,z,3,2,1)
 box('dark',x,y+1.5,z-.3,4,1,1)
 box('dark',x+s*2.5,y-.5,z-.3,2,1,1)
}

// ── Pharaoh Colossus ─────────────────────────────────────────────────────────────────────────────
start('pharaoh_colossus',{hip:26,span:104,center:34,width:2.4,height:4.4,color:'#c4925a',yaw:.48,pitch:.2,boss:true,stride:30,
 action:'attack',story:'A sandstone guardian raised to keep the pyramid of a forgotten king. A cursed sun burns in its chest, and when the tomb is opened it calls the old gods of chaos to its side.'})
box('wrap',0,27,0,18,8,12)
box('gold',0,31.5,0,19,3,13)
box('gold',0,25.5,-6.5,6,9,1)
for(const x of [-2,0,2])box('lapis',x,25,-7.2,1,7,1)
box('sand',0,35,0,14,6,12)
box('sand',0,44.5,0,24,13,16)
for(const s of sides){
 box('sand',s*5.5,45,-8.4,9,6,1)
}
box('gold',0,51.5,0,24,2,17)
box('collar',0,48.5,-8.6,20,4,2)
box('collar',0,49.5,8.6,16,3,2)
// The carved panel on the back.
box('lapis',0,42,8.4,10,8,1)
for(const [x,y] of [[-3,44],[0,40],[3,43],[-2,40],[2,46]])box('gold',x,y,8.9,2,2,1)
joint('sun',[0,40,-9],'body',{wave:[0,0,6]})
box('blaze',0,40,-9.2,5,5,1)
ring('gold',0,40,-9,3.8,8)
for(let i=0;i<4;i++){
 const a=i*90+45
 box('gold',6.2*Math.sin(a*rad),40+6.2*Math.cos(a*rad),-9,2,3,1,-a)
}
joint('halo',[0,58,10],'body',{wave:[3,0,0],phase:.2})
box('blaze',0,62,11.5,9,9,1)
ring('gold',0,62,11.5,6,10,3,2)
for(const s of sides){
 for(let j=0;j<5;j++){
  const x=s*(10+4*j),y=58+j*1.5
  box('gold',x,y+2,11.5,4,2,2,s*10)
  box('lapis',x,y-2.5,11.5,4,7-j,1,s*10)
  box('turq',x,y-6.5+j*.5,11.5,3,2,1,s*10)
 }
}
joint('head',[0,51,0],'body',{wave:[3,6,0],phase:.1})
box('sand',0,52.5,0,8,3,8)
box('sand',0,59.5,-1,11,11,10)
box('nemes',0,65.5,0,15,4,13)
box('nemes',0,57,5.5,12,10,3)
for(const s of sides){
 box('nemes',s*7,61,-.5,3,8,11)
 box('nemes',s*8,51,-4.5,4,12,3)
 eye(s*2.5,60.5,-6.3,s)
}
box('gold',0,64,-6.3,12,2,1)
box('sand',0,58,-6.5,2,3,2)
box('dark',0,56,-6.2,4,1,1)
box('nemes',0,51,-5,3,6,2)
box('gold',0,65.5,-6.8,2,4,2)
box('turq',0,67,-7.6,4,3,1)
box('blaze',0,67,-8.2,2,1,1)
for(const s of sides){
 const shoulder=[s*15,48,0]
 joint('arm_'+side(s),shoulder,'body',{wave:[20,0,0],phase:s<0?0:.5,gait:true})
 box('sand',s*16.5,47,0,9,9,11)
 box('nemes',s*16.5,52,0,10,2,12)
 box('sand',s*17,38,0,8,10,9)
 joint('forearm_'+side(s),[s*17,33,0],'arm_'+side(s),{wave:[-12,0,0],phase:s<0?.1:.6,gait:true})
 box('sand',s*17,28,0,8,10,9)
 box('gold',s*17,27,0,9,5,10)
 box('lapis',s*17,27,0,10,1,11)
 box('sand',s*17,19,-.5,10,8,10)
 // One carved block fist; the impact trail is a timed vanilla dust burst.
 b.locators={['fist_dust_'+side(s)]:[s*17,14.5,-.5]}
 joint('leg_'+side(s),[s*7,26,0],'body',{wave:[26,0,0],phase:s<0?.5:0,gait:true})
 box('sand',s*7,20.5,0,9,11,10)
 box('gold',s*7,15.5,0,9,2,10)
 box('sand',s*7,9.5,0,9,10,10)
 box('gold',s*7,5,0,11,2,11)
 box('sand',s*7,2,-1.5,10,4,13)
 box('sand',s*7,.5,-1.5,13,1,15)
}

// ── Apep Serpent ─────────────────────────────────────────────────────────────────────────────────
// The serpent of chaos rears from a long trailing body. Gold bands mark the segments.
start('apep_serpent',{hip:3,span:78,center:14,width:1.6,height:2,color:'#211a27',yaw:.9,pitch:.3,
 action:'attack',story:'Apep, the serpent of chaos who swallows the sun each night, sends a long-tailed shade of itself to the tomb. It rears and strikes with a mouth that glows like a dying ember.'})
// Each pivot starts where the preceding segment ends. +Z trails behind the head.
let parent='body'
const trail=[[0,1],[.5,5],[1.4,9.3],[1.3,13.5],[.3,17.7],[-1.1,21.9],[-1.2,25.9],[-.4,29.7],[.2,33]]
for(let i=0;i<8;i++){
 const [x,z]=trail[i],[X,Z]=trail[i+1],w=Math.max(2,7-Math.floor(i*.72)),h=Math.max(2,6-Math.floor(i*.7))
 joint('tail'+i,[x,h/2,z],parent)
 flat('dark',[x,h/2,z],[X,h/2,Z],w,h)
 flat('red',[x,.5,z],[X,.5,Z],Math.max(1,w-2),1)
 if(i%2===0)box('gold',x,h/2+.35,z,w+1,h+1,2,0,0,Math.atan2(X-x,Z-z)/rad)
 parent='tail'+i
}
// The fixed neck base and its red face belong to the body, not the last tail joint.
use('body')
box('dark',0,3,-2,8,6,8)
box('red',0,3,-6.2,6,4,1)
const neck=[[3,-2],[8,-4],[13,-4],[18,-2],[22,-3]]
parent='body'
for(let i=0;i<4;i++){
 const [y,z]=neck[i],[Y,Z]=neck[i+1]
 joint('neck'+i,[0,y,z],parent,{wave:[4,7,3],phase:.1+i*.08})
 seg('dark',[0,y,z],[0,Y,Z],7-i*.5|0,6)
 seg('red',[0,y,z-3.2+i*.15],[0,Y,Z-3.2+i*.15],5-i*.5|0,1)
 if(i%2===0)box('gold',0,Y,Z,8-i,2,7,0,Math.atan2(Z-z,Y-y)/rad)
 parent='neck'+i
}
joint('hood',[0,21,-2],'neck3',{wave:[0,0,3],phase:.3})
box('dark',0,21,-.5,13,11,1)
box('red',0,21,-1.2,9,8,1)
for(const s of sides){
 box('gold',s*6.5,21,-.4,1,10,2)
 box('blaze',s*3,23,-1.8,1,1,1)
}
joint('head',[0,22,-3],'neck3',{wave:[5,9,0],phase:.35})
box('dark',0,24,-6,6,4,7)
box('dark',0,23.5,-10.5,5,3,4)
for(const s of sides){
 box('blaze',s*2.5,25,-8.5,1,1,2)
 box('dark',s*2.5,26.3,-8,2,1,4)
}
box('gold',0,26.3,-5,2,1,5)
joint('jaw',[0,22,-4],'head',{wave:[3,0,0],phase:.4})
box('dark',0,21.5,-8.5,5,2,8)
box('blaze',0,22.7,-9,3,1,5)
for(const s of sides)box('linen',s*1.8,21.5,-12.3,1,3,1)

// ── Sha Stalker ──────────────────────────────────────────────────────────────────────────────────
// The Set animal: a deep-chested red hound with a curved snout, square-tipped ears and a stiff forked tail.
start('sha_stalker',{hip:14,span:62,center:14,width:1.1,height:1.6,color:'#75171f',yaw:.7,pitch:.24,
 action:'attack',story:'The beast of Set, god of storms and the red desert. Nobody knows what animal it is. It runs ahead of the sandstorm and howls the colossus awake.'})
box('red',0,15,1,7,6,13)
box('red',0,15.5,-4.5,10,8,8)
box('red',0,12,-4,7,3,6)
box('collar',0,17,-8.7,10,5,2,0,8)
box('red',0,15.4,6.8,8,6,5,0,-9)
box('dark',0,18.9,2.3,4,2,10,0,4)
box('gold',0,20,-3.7,5,1,3,0,-5)
for(const s of sides){
 box('red',s*3.9,17,-3.8,2,5,6,s*18,0,s*9)
 box('red',s*3.4,15.5,5.3,2,4,5,-s*14,0,-s*8)
}
for(const s of sides){
 for(const [z,k] of [[-5,'f'],[6,'h']]){
  const name='leg_'+k+side(s),y=13
  joint(name,[s*3,y,z],'body',{wave:[28,0,0],phase:(k==='f')===(s<0)?0:.5,gait:true})
  box('red',s*3.5,10,z,k==='h'?4:3,6,k==='h'?5:4,0,k==='h'?-17:5)
  box('dark',s*3.5,7.2,z+(k==='h'?.6:0),3,2,3,0,k==='h'?10:0)
  joint('shin_'+k+side(s),[s*3.5,6,z],name,{phase:(k==='f')===(s<0)?0:.5,gait:true,flex:[k==='f'?-40:-30,0,0]})
  box('red',s*3.5,3.5,z+(k==='h'?1:0),2,5,3)
  box('gold',s*3.5,5.5,z+(k==='h'?1:0),3,1,4)
  box('dark',s*3.5,.75,z-.6+(k==='h'?1:0),3,1,4)
  box('red',s*3.5,1.35,z-.9+(k==='h'?1:0),2,1,3)
 }
}
joint('tail',[0,17,9],'body',{wave:[0,0,8],phase:.3})
box('red',0,21,10,2,9,2,0,-10)
for(const s of sides)box('dark',s*1.5,26.5,11,1,3,2,-s*25)
joint('head',[0,19,-8],'body',{wave:[5,10,0],phase:.15})
box('red',0,21,-10.5,6,6,6)
box('red',0,20,-14.6,4,4,5,0,-15)
box('red',0,18.8,-17.2,3,2,3,0,-27)
box('dark',0,18.4,-18.7,3,1,2,0,-24)
box('dark',0,22,-13.8,4,2,2,0,-12)
for(const s of sides){
 box('red',s*2.8,20.8,-11.2,2,3,4,s*15,0,s*14)
 box('dark',s*2,22.65,-13.3,2,1,2,s*12)
 box('blaze',s*2.4,22,-13.8,1,1,1)
 box('red',s*2.2,25.6,-9.7,2,5,2,-s*11,9)
 box('dark',s*2.8,28.4,-9.2,3,2,2,-s*11,9)
}
joint('jaw',[0,18.5,-12],'head',{wave:[2,0,0]})
box('red',0,17.5,-15,3,1,6,0,-8)

// ── Ammit Devourer ───────────────────────────────────────────────────────────────────────────────
// Crocodile head, lion mane and forelegs, hippopotamus hindquarters.
start('ammit_devourer',{hip:13,span:72,center:14,width:1.4,height:1.5,color:'#3f6d33',yaw:.72,pitch:.24,
 action:'attack',story:'Ammit waits beside the scales of judgement. Hearts heavier than the feather are hers to eat. The colossus lets her loose on thieves who come for the gold.'})
box('hippo',0,13,6,13,11,12)
box('hippo',0,11,11.5,11,8,3)
box('hide',0,14.5,-3,12,11,9)
box('gold',0,13,1.5,13,3,3)
for(const [x,y] of [[-3,17],[2,16],[0,11]])box('hippo',x,y,12.6,2,1,1)
joint('tail',[0,13,13],'body',{wave:[0,0,10],phase:.4})
box('hippo',0,11,14.5,2,4,2,0,25)
for(const s of sides){
 for(const [z,k,m] of [[-3,'f','hide'],[7,'h','hippo']]){
  const name='leg_'+k+side(s)
  joint(name,[s*4.5,11,z],'body',{wave:[24,0,0],phase:(k==='f')===(s<0)?0:.5,gait:true})
  box(m,s*4.5,7,z,k==='f'?4:6,8,k==='f'?4:6)
  box(m,s*4.5,2,z-.5,k==='f'?4:6,4,k==='f'?5:7)
  if(k==='f')for(const x of [-1,1])box('linen',s*4.5+x*1.2,.5,z-3.4,1,1,1)
 }
}
joint('mane',[0,16,-6],'body',{wave:[3,0,3],phase:.2})
box('hide',0,17,-7,16,14,4)
box('gold',0,17,-9.3,10,10,1)
for(const s of sides)for(const y of [11,15,19,23])box('hide',s*8,y,-7,3,4,4,s*20)
box('hide',0,24.5,-6,10,3,4)
joint('head',[0,17,-9],'body',{wave:[4,6,0],phase:.1})
box('croc',0,18.5,-12,8,6,6)
box('croc',0,18,-18,6,3,8)
for(const s of sides){
 box('croc',s*2.6,22,-13,3,2,3)
 box('blaze',s*2.6,22,-14.7,2,1,1)
 for(const z of [-21,-18,-15])box('linen',s*2.6,16,z,1,1,1)
}
box('croc',0,20,-12,6,1,4)
joint('jaw',[0,16.5,-11],'head',{wave:[3,0,0],phase:.3})
// Taper the lower jaw into the upper snout, with the shadow tucked beneath.
box('croc',0,15.9,-15.1,5,1,7,0,-2)
box('croc',0,15.98,-19.25,4,1,2,0,4)
box('dark',0,15.76,-17,3,1,6)
for(const s of sides)box('linen',s*1.65,16.55,-18.5,1,1,1)

// ── Sekhmet Lioness ──────────────────────────────────────────────────────────────────────────────
// A lion-headed warrior with a sun disk and a bronze khopesh.
start('sekhmet_lioness',{hip:19,span:76,center:21,width:.9,height:2.6,color:'#c98839',yaw:.45,pitch:.2,
 action:'attack',story:'Sekhmet, the lioness whose breath is the desert wind. Ra once sent her to punish the world and she would not stop. The tomb keeps one of her shadows on a short leash.'})
box('red',0,20,0,10,5,7)
box('gold',0,23,0,11,2,8)
box('red',0,27.5,0,12,9,8)
box('hide',0,30,1,12,5,8)
box('collar',0,31,-4.2,13,3,1)
box('collar',0,31.5,0,15,2,9)
box('red',0,17.5,-2,8,6,3,0,-8)
joint('head',[0,33,0],'body',{wave:[4,8,0],phase:.15})
box('hide',0,37,-.5,7,7,7)
box('hide',0,37,2,10,10,5)
for(const s of sides){
 box('hide',s*4.5,36,-1,2,8,5)
 box('hide',s*3,41,0,2,2,2)
 box('blaze',s*1.6,38,-4.1,1,1,1)
}
box('hide',0,35,-5,4,3,3)
box('dark',0,36,-6.4,2,1,1)
box('hide',0,41.5,1,8,1,6)
joint('disk',[0,42,1],'head',{wave:[0,0,0]})
box('gold',0,47,1.5,9,5,2)
box('gold',0,47,1.5,5,9,2)
box('gold',0,47,1.5,7,7,2)
box('blaze',0,47,.2,5,5,1)
box('turq',0,42.5,-3.5,2,2,2)
box('turq',0,44.5,-3.5,2,2,1)
for(const s of sides){
 joint('arm_'+side(s),[s*6.5,30,0],'body',{wave:[18,0,0],phase:s<0?0:.5,gait:true})
 box('hide',s*7,28.5,0,5,6,5)
 box('gold',s*7,26,0,5,2,5)
 joint('fore_'+side(s),[s*7,24,0],'arm_'+side(s),{wave:[-10,0,0],phase:s<0?.1:.6,gait:true})
 box('hide',s*7,21,0,4,6,4)
 box('hide',s*7,17,-.5,4,3,5)
 joint('leg_'+side(s),[s*2.6,18,0],'body',{wave:[24,0,0],phase:s<0?.5:0,gait:true})
 box('red',s*2.6,15,0,4,6,5)
 box('hide',s*2.6,8,0,4,8,4)
 box('gold',s*2.6,4.5,0,5,1,5)
 box('hide',s*2.6,1.5,-1,4,3,6)
}
joint('khopesh',[7,17,-1],'fore_r',{wave:[0,0,0]})
box('dark',7,17,-1,2,5,2)
box('gold',7,17,-2.5,2,2,2)
// The sickle blade runs forward from the grip and hooks down.
for(const [a,c] of [[[7,17.5,-3],[7,18,-9]],[[7,18,-9],[7,16.5,-13]],[[7,16.5,-13],[7,13,-14.5]],[[7,13,-14.5],[7,10.5,-13]]])seg('gold',a,c,1,2)

// ── Serket Scorpion ──────────────────────────────────────────────────────────────────────────────
start('serket_scorpion',{hip:6,span:72,center:10,width:1.4,height:1.2,color:'#2f2535',yaw:.78,pitch:.36,
 action:'attack',story:'An obsidian scorpion sworn to Serket. The gold on its plates is the gold it guards, and the green glow in its sting is the venom of the old embalmers.'})
box('dark',0,6,0,10,5,13)
box('gold',0,8.5,0,8,1,11)
for(const z of [-3,1,5])box('dark',0,9.2,z,9,1,2)
box('dark',0,6,-8,8,4,4)
for(const s of sides){
 use('body')
 box('turq',s*2,7,-10.1,1,1,1)
 // Four legs per side fan from front to back, five pixels apart at the body and wider at the feet.
 for(let i=0;i<4;i++){
  const z=-5+i*4,fan=(i-1.5)*16,name='leg'+side(s)+i
  joint(name,[s*5,5,z],'body',{wave:[0,s*14,0],phase:(i%2===0)===(s<0)?0:.5,gait:true,flex:[0,0,s*16]})
  const at=d=>[s*5+s*Math.cos(fan*rad)*d,z+Math.sin(fan*rad)*d]
  box('dark',at(3.5)[0],6.5,at(3.5)[1],6,2,2,s*20,0,-s*fan)
  box('gold',at(4)[0],7.1,at(4)[1],2,1,2,s*20,0,-s*fan)
  box('dark',at(7)[0],3,at(7)[1],2,6,2,-s*12,0,-s*fan)
 }
 joint('claw_'+side(s),[s*4,6,-9],'body',{wave:[0,s*6,0],phase:s<0?.1:.4})
 box('dark',s*6,6,-12,3,3,7,0,0,-s*25)
 box('dark',s*8.5,6,-17,5,4,5)
 box('gold',s*8.5,8.2,-17,4,1,4)
 joint('pincer_'+side(s),[s*8.5,6,-19],'claw_'+side(s),{wave:[0,s*8,0],phase:.2})
 box('dark',s*7,6,-22,2,3,5,0,0,s*15)
 box('dark',s*10,6,-21.5,2,3,4,0,0,-s*15)
}
parent='body'
// The tail climbs from the rear plate and curls forward over the back.
const tail=[[7,6],[11,10],[16,12],[21,11],[24,8],[25,4]]
for(let i=0;i<5;i++){
 const [y,z]=tail[i],[Y,Z]=tail[i+1]
 joint('tail'+i,[0,y,z],parent,{wave:[5,4,0],phase:.1+i*.08})
 seg('dark',[0,y,z],[0,Y,Z],5-(i>2?1:0),5-(i>2?1:0))
 box('gold',0,Y,Z,6-(i>2?1:0),2,6-(i>2?1:0),0,Math.atan2(Z-z,Y-y)/rad)
 parent='tail'+i
}
joint('sting',[0,25,4],'tail4',{wave:[6,0,0],phase:.5})
box('turq',0,23.5,2.5,4,4,4)
box('light',0,21,1,1,3,1,0,-30)
box('light',0,19.5,-.2,1,2,1,0,-60)

// ── Babi Baboon ──────────────────────────────────────────────────────────────────────────────────
// The bull of the baboons who devours the unworthy. He walks on all fours on flat palms with the shoulders
// carried higher than the hips, a silver cape of mane and a short tail with a raised root and hanging tip.
start('babi_baboon',{hip:15,span:66,center:14,width:1.2,height:1.7,color:'#836c75',yaw:.62,pitch:.22,roll:3,
 action:'attack',story:'Babi, the bull of the baboons, guards the dark of the underworld and feeds on the unworthy. He prowls the tomb on all fours and pounds the floor when something living comes near.'})
box('hippo',0,15.5,5,9,7,10,0,-8)
box('linen',0,18.5,-3,13,10,10,0,-6)
box('linen',0,21.5,2,10,4,7,0,-14)
box('red',0,14.5,10.3,5,4,1,0,-8)
box('gold',0,15.5,-2.5,13,2,11,0,-6)
joint('tail',[0,16.7,9],'body',{wave:[2,3,1],phase:.24})
seg('hippo',[0,16.7,9],[0,20.3,12],2,2)
joint('tail_mid',[0,20.3,12],'tail',{wave:[3,3,2],phase:.36})
seg('hippo',[0,20.3,12],[0,17.9,14.5],2,2)
joint('tail_tip',[0,17.9,14.5],'tail_mid',{wave:[4,4,2],phase:.48})
seg('hippo',[0,17.9,14.5],[0,13.3,15.7],1,2)
joint('head',[0,21,-8],'body',{wave:[4,10,0],phase:.1})
box('hippo',0,21.5,-10,7,7,5)
box('linen',0,24.5,-9,9,2,5)
box('red',0,20,-14,5,4,5)
box('red',0,19.5,-17,4,3,2)
box('dark',0,20.5,-18.1,2,1,1)
for(const s of sides){
 box('blaze',s*1.8,22.5,-12.6,2,1,1)
 box('hippo',s*1.8,23.6,-12.4,3,1,2)
 box('linen',s*4.5,21,-9,2,6,4)
}
joint('jaw',[0,18.5,-12],'head',{wave:[2,0,0],phase:.2})
box('red',0,17.5,-15,4,2,5)
for(const s of sides){
 // Diagonal pairs move together. The elbow and knee fold on the forward swing so the palm clears the floor.
 const front=s<0?0:.5,back=s<0?.5:0
 joint('arm_'+side(s),[s*6.5,20,-5],'body',{wave:[24,0,s*4],phase:front,gait:true})
 box('linen',s*7.5,17,-5,5,7,6)
 box('gold',s*7.5,12.5,-5,5,2,5)
 box('hippo',s*7.5,12,-5,4,4,4)
 joint('forearm_'+side(s),[s*7.5,10,-5],'arm_'+side(s),{phase:front,gait:true,flex:[-50,0,0]})
 box('hippo',s*7.5,6,-5,4,8,4)
 box('gold',s*7.5,3,-5,5,1,5)
 box('hippo',s*7.5,1,-6,5,2,6)
 for(const x of [-1.5,0,1.5])box('dark',s*7.5+x,.5,-9.4,1,1,1)
 joint('leg_'+side(s),[s*4,13,6],'body',{wave:[26,0,0],phase:back,gait:true})
 box('hippo',s*4.5,10.5,7,4,6,6)
 joint('shin_'+side(s),[s*4.5,7.5,7],'leg_'+side(s),{phase:back,gait:true,flex:[-40,0,0]})
 box('hippo',s*4.5,4.5,8,3,6,3)
 box('hippo',s*4.5,1,6.5,4,2,7)
}

// Combat stats. strike is the fraction of the attack clip where the hit lands.
const pool=(item,min,max,chance=1)=>({rolls:1,entries:[{type:'item',name:item,weight:1,functions:[{function:'set_count',count:{min,max}}]}],...chance<1?{conditions:[{condition:'random_chance',chance}]}:{}})
const stats={
 pharaoh_colossus:{combat:{health:320,damage:14,speed:.2,reach:2.2},strike:.5,
  summons:[['sha_stalker',3,3],['serket_scorpion',2,3],['babi_baboon',2,2],['apep_serpent',1,2],['ammit_devourer',1,2],['sekhmet_lioness',1,1]],
  loot:[pool('modelling:golden_ankh',1,1),pool('modelling:scarab_amulet',2,4),pool('minecraft:gold_ingot',4,8),pool('minecraft:lapis_lazuli',6,12)]},
 apep_serpent:{combat:{health:40,damage:6,speed:.24,reach:1.6},strike:.45,loot:[pool('modelling:scarab_amulet',1,1,.25),pool('minecraft:ender_pearl',0,1)]},
 sha_stalker:{combat:{health:22,damage:4,speed:.34,reach:1.3},strike:.42,loot:[pool('minecraft:bone',0,2),pool('modelling:scarab_amulet',1,1,.1)]},
 ammit_devourer:{combat:{health:46,damage:7,speed:.24,reach:1.5},strike:.47,loot:[pool('minecraft:leather',1,2),pool('modelling:canopic_jar',1,1,.25)]},
 sekhmet_lioness:{combat:{health:38,damage:7,speed:.3,reach:1.4},strike:.48,loot:[pool('modelling:bronze_khopesh',1,1,.08),pool('minecraft:gold_nugget',2,5)]},
 serket_scorpion:{combat:{health:28,damage:5,speed:.28,reach:1.4},strike:.47,loot:[pool('minecraft:spider_eye',0,1),pool('modelling:scarab_amulet',1,1,.1)]},
 babi_baboon:{combat:{health:34,damage:6,speed:.28,reach:1.3},strike:.47,loot:[pool('modelling:date_flatbread',1,2,.4),pool('minecraft:gold_nugget',1,3)]}
}
for(const p of products)Object.assign(p,stats[p.id])
