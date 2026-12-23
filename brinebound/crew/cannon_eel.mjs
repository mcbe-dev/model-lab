import {ramp,fade,wave,bump,spring,shudder,clamp} from './curves.mjs'

const R=5                    // wheel radius
const Y=16,LIP=-5            // the bore axis and the plane of the muzzle
const L=7                    // from one neck joint to the next
const OUT=1.5                // how far the second joint stands out of the muzzle at rest
const TRUNNION=[0,15,4]
const BUTT=LIP+20            // where the bore ends
const AXLES=[1.5,14]
const rad=Math.PI/180

// Small rotation kit. Rows of a turn in degrees, X first, then Y, then Z, with the signs of the motion keys.
const flip=m=>[0,1,2].map(i=>m.map(r=>r[i]))
const apply=(m,v)=>m.map(r=>r[0]*v[0]+r[1]*v[1]+r[2]*v[2])
const times=(a,b)=>flip(flip(b).map(c=>apply(a,c)))
const plus=(a,b)=>a.map((v,i)=>v+b[i])
const turn=([x,y=0,z=0])=>{
 const [sa,ca,sb,cb,sc,cc]=[x,y,z].flatMap(v=>[Math.sin(v*rad),Math.cos(v*rad)])
 return [[cc*cb,cc*sb*sa-sc*ca,cc*sb*ca+sc*sa],[sc*cb,sc*sb*sa+cc*ca,sc*sb*ca-cc*sa],[-sb,cb*sa,cb*ca]]
}
const angles=m=>[Math.atan2(m[2][1],m[2][2]),Math.asin(clamp(-m[2][0],-1,1)),Math.atan2(m[1][0],m[0][0])].map(v=>v/rad)

// The resting S: heading of the three neck parts and the head as [pitch, yaw, roll]. The first part lies in the bore.
const GAPE=-19                // the jaw rests a little open, the way a moray breathes
const REST=[[0,0,0],[60,13,0],[12,-16,0],[0,0,0]]
const JOINTS=[[0,Y,LIP-OUT+L]]
for(const v of REST.slice(0,3))JOINTS.push(plus(JOINTS.at(-1),apply(turn(v),[0,0,-L])))
const HEAD=JOINTS[3]

export function model({start,joint,box,sides}){
 const p=start('cannon_eel','lunge','A moray has made its den in a sunken bronze cannon. Its banded head sways from the muzzle, then lunges out with the jaw wide before slipping back inside.',62,14,1.5,1.7,'#a8622f',.88,.24,true)
 // Eight staves around the bore. A stave of width w meets its neighbours at 1.207 w from the axis.
 const tube=(paint,w,thick,z,d)=>{
  for(let i=0;i<8;i++){
   const a=i*45,m=1.207*w-thick/2
   box(paint,m*Math.sin(a*rad),Y+m*Math.cos(a*rad),z+d/2,w,thick,d,-a)
  }
 }
 // The ship's carriage: cheeks that step down to the rear on two axletrees, tied by transoms and a bed.
 for(const s of sides){
  box('cheek',s*8.5,10.5,2.5,2,9,7)
  box('cheek',s*8.5,8.5,9,2,5,6)
  box('cheek',s*8.5,7.5,15,2,3,6)
  box('iron',s*8.5,17.4,4,3,1,6)
  box('iron',s*8.5,11.2,9.5,3,1,3)
  box('iron',s*8.5,9.2,15.5,3,1,3)
 }
 box('plank',0,7,0,15,2,2)
 box('plank',0,7.5,17,15,3,2)
 box('plank',0,5.9,8.5,15,1,15)
 for(const z of AXLES)box('beam',0,R,z,22,3,3)
 box('plank',0,7.4,12.4,5,2,4)
 for(const s of sides)box('iron',s*5.4,7.2,-1.5,2,2,1)
 // The breeching rope hangs in a swag below the muzzle.
 joint('rope',[0,7.2,-2.4],'body')
 for(const s of sides){
  box('hemp',s*4.9,5.7,-2.4,1,4,1,-s*22)
  box('hemp',s*3.1,3.4,-2.4,3,1,1,s*36)
 }
 box('hemp',0,2.6,-2.4,5,1,1)
 for(const s of sides)for(const [i,z] of AXLES.entries()){
  const x=s*11.6
  joint('wheel_'+(s<0?'l':'r')+i,[x,R,z],'body')
  // Four crossed blocks make a true octagon, so the rim stays within .4 px of the radius.
  for(const a of [0,45,90,135])box('truck',x,R,z,3,10,4,0,a)
  box('iron',x+s*1.3,R,z,1,4,4)
  box('gold',x+s*2,R,z,1,2,2)
 }
 joint('gun',TRUNNION,'body')
 for(const s of sides)box('bronze',s*8,15,4,6,4,4)
 tube('muzzle',7,3,LIP,2)
 tube('swell',6,2,LIP+2,2)
 tube('chase',5,1,LIP+4,7)
 tube('ring',7,2,LIP+11,2)
 tube('breech',6,2,LIP+11,9)
 for(const a of [0,45,90,135])box('base',0,Y,LIP+21,17,7,2,a)
 box('base',0,Y,LIP+22.5,10,6,1)
 box('base',0,Y,LIP+22.5,6,10,1)
 box('knob',0,Y,LIP+24,3,3,2)
 box('knob',0,Y,LIP+26.5,6,4,4)
 box('knob',0,Y,LIP+26.5,4,6,4)
 box('knob',0,Y,LIP+26.5,4,4,6)
 // The vent: a dark hole that the tail has claimed, with the old fuse pushed aside.
 box('gold',0,23.4,11,5,1,5)
 box('dark',0,23.7,11,3,1,3)
 box('hemp',2.6,24,8.4,1,1,4,0,14,-35)
 for(const s of sides)box('crest',s*5.2,Y+5.2,11,4,1,5,-s*45)
 box('shell',5.6,Y-5.5,12.6,2,2,2,45)
 box('shell',6.9,Y-3.4,10.4,2,2,2,10)
 box('shell',-6.2,Y-4.9,9.6,2,2,2,-50)
 joint('tail',[0,23,11],'gun')
 box('tail',0,25.6,11.3,3,5,4,0,-8)
 box('fin',0,25.8,13.8,1,4,1,0,-8)
 joint('tail_tip',[0,27.6,11.6],'tail')
 box('tail',0,29.2,11.2,2,4,3,0,12)
 box('tail',0,31.4,10.5,1,2,2,0,26)
 box('fin',0,29.4,13.2,1,4,1,0,12)
 // The moray. Everything it pulls back has to fit the bore. The two hidden parts fold up in the breech.
 joint('eel',JOINTS[0],'gun')
 joint('coil',JOINTS[0],'eel')
 const [,,z0]=JOINTS[0]
 box('coil',0,Y,z0+6.5,5,7,13)
 box('coil',0,Y,z0+6.5,7,5,13)
 for(const [i,name] of ['neck_a','neck_b','neck_c'].entries()){
  joint(name,JOINTS[i],i?['neck_a','neck_b'][i-1]:'eel')
  if(!i)joint('sleeve',JOINTS[1],name)
  const m=turn(REST[i]),put=(paint,x,y,z,w,h,d)=>{
   const c=plus(JOINTS[i],apply(m,[x,y,z-L/2]))
   box(paint,...c,w,h,d,0,REST[i][0],REST[i][1])
  }
  put(name,0,0,0,5,7,L+2)
  put(name,0,0,0,7,5,L+2)
  if(i)put('fin',0,3.9,i>1?0:-1.5,1,2,i>1?7:4)
 }
 const at=(paint,x,y,z,...v)=>box(paint,HEAD[0]+x,HEAD[1]+y,HEAD[2]+z,...v)
 joint('head',HEAD,'neck_c')
 at('face',0,.8,-2.8,7,6,6)
 at('face',0,.2,-2.4,9,5,5)
 at('face',0,3.8,-2.6,5,2,5)
 at('face',0,.6,-8,6,4,6)
 at('face',0,2.4,-7.6,5,2,7,0,-14)
 at('face',0,.4,-11.4,5,3,1)
 at('lip',0,-.6,-12.1,3,3,1)
 at('fin',0,4.9,-2.4,1,2,6)
 at('gum',0,-1.7,-6.4,5,1,8)
 for(const s of sides){
  at('socket',s*2.9,1.8,-5.2,2,3,3)
  at('brow',s*2.9,3.6,-5.6,3,1,4,-s*16,-16)
  at('upper',s*2.4,-2.3,-8,1,2,6)
  at('needle',s*1.3,-2,-11.4,1,3,1)
  at('nostril',s*1.6,2,-11.4,1,1,2,0,30)
 }
 joint('eyes',[HEAD[0],HEAD[1]+1.7,HEAD[2]-6],'head')
 for(const s of sides)at('light',s*3.3,1.7,-6,2,2,2)
 const hinge=plus(HEAD,[0,-1.8,-1.4]),m=turn([GAPE])
 joint('jaw',hinge,'head')
 const low=(paint,x,y,z,w,h,d)=>box(paint,...plus(hinge,apply(m,[x,y,z])),w,h,d,0,GAPE)
 low('jaw',0,-1.7,-3.4,6,2,7)
 low('jaw',0,-1.6,-7.8,4,2,3)
 low('jaw',0,-2.8,-3.6,3,1,6)
 low('gum',0,-.6,-4.6,4,1,8)
 for(const s of sides){
  low('lower',s*2.2,-.2,-4.6,1,1,4)
  low('needle',s*1.4,.3,-8.6,1,2,1)
 }
 p.wheel=R
 p.note='Each truck wheel makes one full turn per 1.6-second travel loop, about two blocks of rolling, while the moray rides half drawn into the muzzle and nods a beat behind the gun.'
}

// Surfaces.
const blot=(a,b)=>Math.sin(a*.9+b*2.1)+Math.sin(a*.43-b*1.3+2)+.6*Math.sin(a*1.7+b)
const mottle=w=>w>.78?1:w< -.98?-1:0
// Cast bronze on a stave. The outer face carries engraved lines and patches of verdigris, the inner face is the bore.
const cast=(lines,tone=2,green=1.3)=>({x,y,W,H,side,wave,at:[a,h,z]})=>{
 if(side==='bottom')return ['dark',wave>.5?1:0,true]
 if(side!=='top')return ['bronze',y===H-1?1:y?tone:tone+2,true]
 const seed=h*1.9+a*.7,rust=blot(z*.8+seed,x*.6+seed*.4)
 if(lines.some(l=>Math.abs(z-l)<.5))return ['bronze',0,true]
 if(lines.some(l=>Math.abs(z-l-1)<.5))return ['bronze',4,true]
 if(rust>green)return ['reef',rust>green+.35?3:2,true]
 return ['bronze',tone+(x===0?1:0)-(x===W-1?1:0)+(y===H-1?1:0)-(y===0&&H>2?1:0)+(wave>1.2?1:0),true]
}
// Bold bands around the body: gold between two dark lines on verdigris, counted along the spine so they run on
// across the joints.
const band=s=>{const u=((s%8)+8)%8;return u<1?['dark',1]:u<3?['gold',2]:u<4?['dark',2]:['reef',2]}
// s0 is the place on the spine of the cube's middle, cz and cy are its centre.
const skin=(s0,cz,cy)=>({x,y,W,H,side,wave,at:[,h,z]})=>{
 const s=s0+cz-z,low=h-cy
 if(side==='front'||side==='back')return ['reef',2+mottle(wave)+(y<2?1:0)-(y>H-2?1:0),true]
 if(side==='bottom'||low< -1.6&&side!=='top'){
  const [m]=band(s)
  return ['pearl',m==='reef'?(wave< -.98?3:4):m==='gold'?3:2,true]
 }
 const [m,n]=band(s)
 return [m,n+(side==='top'?1:0)+(m==='reef'?mottle(wave):0)+(low>1.5&&side!=='top'?1:0),true]
}
const neck=i=>{
 const c=plus(JOINTS[i],apply(turn(REST[i]),[0,0,-L/2]))
 return skin((i+.5)*L,c[2],c[1])
}
export const finishes={
 muzzle:cast([],3,1.6),
 swell:cast([],1,1.1),
 chase:cast([LIP+7.5],2,1.2),
 ring:cast([],3,1.6),
 breech:cast([],2,1.1),
 // Rings around the axis look the same on every one of the crossed plates.
 base:({x,y,W,H,wave,side,at:[a,h]})=>{
  if(side!=='front'&&side!=='back')return ['bronze',3-(y===H-1?1:0)+mottle(wave),true]
  const r=Math.hypot(a,h-Y)
  return r>7.4?['bronze',3,true]:r>6.2?['bronze',1,true]:blot(a,h)>1.5?['reef',2,true]:['bronze',r<4?3:2,true]
 },
 knob:({wave})=>['bronze',2+mottle(wave)],
 plank:({x,y,H,side,wave,at:[a,h,z]})=>{
  const along=side==='front'||side==='back'||side==='top'||side==='bottom'?a:z
  return ['oak',(side==='top'||side==='bottom'?y%4===3:Math.floor(h)%3===0)?1:3+(Math.sin(along*1.9+Math.floor(h/3)*4)>.75?-1:0)+(wave>1.1?1:0),true]
 },
 // Cheeks: planks with a seam every third row, held by riveted iron bands.
 cheek:({x,y,W,H,side,wave,at:[a,h,z]})=>{
  if(!side.startsWith('x'))return ['oak',side==='top'?4:3+mottle(wave)-(y%3===2?1:0),true]
  if([-.5,9.5,15.5].some(b=>Math.abs(z-b)<.6))return y%3===1?['foam',2,true]:['dark',4,true]
  const row=Math.floor(h)%3
  return ['oak',row===0?1:(row===2?4:3)+(Math.sin(z*2.3+Math.floor(h/3)*4)>.6?-1:0),true]
 },
 beam:({x,W,wave})=>x<2||x>W-3?['dark',3]:['oak',2+mottle(wave)],
 iron:({wave})=>['dark',3+(wave>.5?1:0)],
 hemp:({x,y})=>(x+y)%2?['pearl',3,true]:['pearl',1,true],
 // The rim, an iron ring and eight spokes. The pattern repeats every eighth of a turn, so the crossed blocks agree.
 truck:({x,y,W,H,side,wave})=>{
  if(!side.startsWith('x'))return ['dark',side==='top'||side==='bottom'?(x===1?4:2):(x===1?3:2),true]
  const u=x-W/2+.5,v=y-H/2+.5,r=Math.hypot(u,v)
  if(r>4.1)return ['dark',y===0?5:2,true]
  if(r>3)return ['oak',v<0?4:3,true]
  return Math.abs(u)<1?['oak',4,true]:['dark',1,true]
 },
 crest:({x,y,W,H,side})=>{
  if(side!=='top')return ['gold',1]
  if(!x||!y||x===W-1||y===H-1)return ['gold',x&&y?2:4,true]
  return ['rose',(x+y)%2?3:2,true]
 },
 shell:({x,y,side})=>side==='top'||side==='bottom'?['pearl',2]:['pearl',x+y===1?4:3,true],
 coil:skin(-6.5,JOINTS[0][2]+6.5,Y),neck_a:neck(0),neck_b:neck(1),neck_c:neck(2),
 // The mask: one band behind the eyes, then plain hide with dark freckles down to a gold lip.
 face:({x,y,W,H,side,wave,at:[a,h,z]})=>{
  const d=HEAD[2]-z,low=h-HEAD[1]
  if(side==='bottom')return ['pearl',wave>.4?3:2,true]
  if(d<4.6){
   if(low< -1.4&&side!=='top')return ['pearl',4,true]
   const [m,n]=d<.6||d>4.4?['reef',2]:band(d-.6)
   return [m,n+(side==='top'?1:0)+(m==='reef'?mottle(wave):0),true]
  }
  if(side!=='top'&&low< -.6)return ['pearl',low< -1?3:4,true]
  return blot(a*2,z*1.7+h)>1.4?['reef',1,true]:['reef',(side==='top'?4:3)-(y===H-1?1:0),true]
 },
 jaw:({x,y,W,H,side,wave,at:[,h,z]})=>side==='bottom'||y===H-1?['pearl',wave>.3?3:4,true]:['reef',(y?2:3)+(wave>1?1:0),true],
 lip:({y,H})=>y?['pearl',y===H-1?3:4,true]:['reef',4,true],
 gum:({wave})=>['rose',wave>.3?3:2,true],
 socket:()=>['dark',1,true],
 brow:({side,x})=>['dark',side==='top'?3:0,true],
 nostril:({side})=>side==='front'?['dark',0,true]:['gold',4,true],
 needle:({y})=>['pearl',5-(y?0:1),true],
 upper:({x,y,side})=>side.startsWith('x')&&!(x%2||y&&x%4)?['pearl',5,true]:['rose',0,true],
 lower:({x,side})=>side.startsWith('x')&&x%2?['pearl',5,true]:['rose',1,true],
 fin:({x,y,side,at:[,h,z]})=>side==='top'?['rose',5,true]:['rose',y===0?4:Math.floor(Math.abs(z)+(side==='back'?h:0))%2?2:1,true],
 tail:({side,at:[,h]})=>{const [m,n]=band((h-23)*1.1+3);return [m,n+(m==='dark'?0:1)]}
}

export const ticks={idle:72,walk:32,action:42,hit:10}
export const pace=+(2*Math.PI*R*20/ticks.walk).toFixed(3)

// Lays the moray through the muzzle. slide pushes it out (or pulls it in), aim gives the heading of the three neck
// parts and the head in the world, and gun is the pitch of the barrel. A part still inside the bore lies along the
// bore and gets its own heading only as its rear joint passes the lip, so no part cuts through the rim.
function snake(k,{slide=()=>0,aim,gun=()=>0,sag=()=>0}){
 const cache={}
 const solve=t=>cache[t]??=(()=>{
  const u=slide(t),g=gun(t)
  let last=turn([g])
  return aim(t).map((v,i)=>{
   const free=ramp(u+OUT-L+i*L,-3,OUT-.1),want=v.map((n,j)=>n*free+(j?0:g*(1-free)))
   const now=times(turn(want),flip(turn(REST[i]))),out=angles(times(flip(last),now))
   last=now
   return out
  })
 })()
 ;['neck_a','neck_b','neck_c','head'].forEach((name,i)=>k(name,t=>solve(t)[i]))
 k('eel',t=>[0,0,0])
 k('eel',t=>[0,sag(t),-slide(t)],'position')
 // The part of the body that never shows is folded up in the breech when the neck needs its room.
 k('coil',t=>[0,0,0])
 const fold=x=>x>.1?[1,1,Math.min(x,1)]:[.05,.05,.05]
 k('coil',t=>fold((BUTT-JOINTS[0][2]+slide(t))/13),'scale')
 k('sleeve',t=>fold((BUTT-JOINTS[1][2]+slide(t))/(L+1)),'scale')
 k('gun',t=>[gun(t),0,0])
}
// Turns all wheels and lets the axles follow the eight flats of the rims, so the wheels never leave or enter the floor.
const flat=a=>{const q=Math.abs(((a%45)+67.5)%45-22.5)*rad;return R*Math.cos(q)+2*Math.sin(q)-R}
function ride(k,z,angle){
 k('body',t=>[0,flat(angle(t)),z(t)],'position')
 for(const n of ['l0','l1','r0','r1'])k('wheel_'+n,t=>[angle(t),0,0])
}
// The carriage rolls z pixels backward on its wheels.
function roll(k,z=()=>0){
 k('body',t=>[0,0,0])
 ride(k,z,t=>z(t)/R/rad)
}
const blink=(t,at,n)=>1-.92*bump(t,at-2.2/n,at+2.2/n)
const add=(a,...b)=>a.map((v,i)=>b.reduce((s,q)=>s+q[i],v))

export const idle=k=>{
 roll(k)
 // The head stays level while the neck sways, looks to one side, waits, looks to the other and comes back.
 const look=t=>26*(ramp(t,.3,.38)-ramp(t,.52,.62))-18*(ramp(t,.62,.7)-ramp(t,.84,.96))
 const breath=t=>.5-.5*Math.cos(2*Math.PI*(3*t+.08*wave(3*t)))
 snake(k,{
  slide:t=>.5*wave(t-.2),
  aim:t=>[[0,0,0],add(REST[1],[4*wave(t),9*wave(t),0]),add(REST[2],[-5*wave(t-.12),-11*wave(t-.16)+.3*look(t-.02),0]),[1.5*wave(3*t-.2)-2,look(t),-.18*look(t-.04)]]
 })
 k('jaw',t=>[3-10*breath(t),0,0])
 k('eyes',t=>[1,Math.min(blink(t,.29,72),blink(t,.8,72)),1],'scale')
 const flick=t=>bump(t,.1,.15)-.6*bump(t,.15,.2)+.8*bump(t,.7,.75)-.9*bump(t,.75,.8)+.4*bump(t,.8,.86)
 k('tail',t=>[3*wave(t-.3),0,5*wave(t-.1)+14*flick(t)])
 k('tail_tip',t=>[4*wave(t-.45),0,8*wave(t-.25)+30*flick(t-.02)])
 k('rope',t=>[1.5*wave(t-.4),0,0])
}

export const walk=k=>{
 roll(k)
 ride(k,()=>0,t=>-360*t)
 snake(k,{
  slide:t=>-5.6+.5*wave(t-.3),
  gun:t=>.5*wave(2*t),
  aim:t=>[[0,0,0],[0,0,0],[9+3.5*wave(t-.15),5*wave(t-.1),0],[-3+3.5*wave(t-.35),5*wave(t-.3),2*wave(t-.4)]]
 })
 k('jaw',t=>[5-4*wave(t-.45),0,0])
 k('eyes',t=>[1,1,1],'scale')
 k('tail',t=>[-10+3*wave(2*t-.15),0,6*wave(t-.2)])
 k('tail_tip',t=>[-14+6*wave(2*t-.35),0,11*wave(t-.38)])
 k('rope',t=>[-8+7*wave(2*t-.2),0,2*wave(t)])
}

export const ritual=k=>{
 // Sink back, wait, burst out, bite, wobble and slip back.
 const slide=t=>-15.4*(ramp(t,.02,.24)-ramp(t,.36,.44))+9.6*(ramp(t,.37,.46)-ramp(t,.68,.94))+.5*bump(t,.27,.35)
 const out=t=>ramp(t,.36,.46)-ramp(t,.68,.92),still=t=>1-ramp(t,0,.2)+ramp(t,.7,.96)
 const recoil=t=>6.5*(ramp(t,.41,.52)-ramp(t,.62,.93))
 const wob=t=>shudder(clamp((t-.5)/.36),1,2.5)
 const mix=(a,b,w)=>a.map((v,i)=>v+(b[i]-v)*w)
 roll(k,recoil)
 snake(k,{
  slide,
  gun:t=>2.2*bump(t,.4,.5)-1.2*bump(t,.5,.6),
  aim:t=>{
   const w=1-clamp(still(t))
   return [
    [3*out(t),0,0],
    mix(REST[1],[14+5*wob(t),6*wob(t),0],w),
    mix(REST[2],[-2-6*wob(t-.04),-9*wob(t-.05),0],w),
    [14*ramp(t,.38,.44)*fade(t,.5,.57)-5*bump(t,.52,.64),5*wob(t-.08),0]
   ]
  }
 })
 k('jaw',t=>[6*ramp(t,.05,.2)*fade(t,.36,.4)-48*ramp(t,.37,.43)*fade(t,.51,.56)+9*bump(t,.52,.66),0,0])
 k('eyes',t=>[1,1-.5*ramp(t,.18,.26)*fade(t,.34,.38),1],'scale')
 k('tail',t=>[-16*ramp(t,.05,.24)*fade(t,.36,.42)+20*(spring(t,.38,5,9)-ramp(t,.4,.7)),0,8*shudder(clamp((t-.38)/.5),1,3)])
 k('tail_tip',t=>[-24*ramp(t,.08,.26)*fade(t,.37,.43)+26*bump(t,.4,.52),0,16*shudder(clamp((t-.42)/.5),1,3)])
 k('rope',t=>[-22*bump(t,.42,.56)+12*bump(t,.56,.7)-7*bump(t,.7,.84),0,0])
}

export const hit=k=>{
 const back=t=>ramp(t,0,.22)*fade(t,.4,.95)
 roll(k,t=>2.2*ramp(t,0,.25)*fade(t,.4,1))
 snake(k,{
  slide:t=>-8*back(t),
  gun:t=>3.5*bump(t,0,.4)-2*bump(t,.4,.75),
  aim:t=>[[0,0,0],REST[1],add(REST[2],[8*bump(t,.05,.6),0,0]),[14*bump(t,0,.5)-6*bump(t,.5,.95),12*bump(t,0,.6),0]]
 })
 k('jaw',t=>[-24*bump(t,0,.6),0,0])
 k('eyes',t=>[1,1-.9*bump(t,0,.5),1],'scale')
 k('tail',t=>[14*bump(t,0,.5)-8*bump(t,.5,1),0,0])
 k('tail_tip',t=>[-26*bump(t,.05,.55)+14*bump(t,.55,1),0,0])
 k('rope',t=>[-18*bump(t,.05,.5)+9*bump(t,.5,1),0,0])
}

export const death=[2.6,'The death clip lets the moray slide out of the muzzle limp and longer than ever. The neck droops over the rim part by part until the head lies on the seabed with the jaw slack, and the barrel tips down after it.',k=>{
 roll(k)
 const gun=t=>-9*ramp(t,.42,.6)+2.2*bump(t,.6,.72)-.8*bump(t,.72,.8)
 snake(k,{
  gun,
  slide:t=>-3*bump(t,0,.2)+10*ramp(t,.12,.56),
  sag:t=>-1.6*ramp(t,.12,.4),
  aim:t=>[
   [-40*ramp(t,.4,.62),0,0],
   add(REST[1],[-40*ramp(t,.16,.36)-18*ramp(t,.42,.66),-10*ramp(t,.2,.5),0]),
   add(REST[2],[-30*ramp(t,.2,.42)+17*ramp(t,.44,.66),12*ramp(t,.2,.5),0]),
   [8*bump(t,0,.2)-30*ramp(t,.24,.46)+30*ramp(t,.42,.6),0,0]
  ]
 })
 k('jaw',t=>[-26*bump(t,0,.24)+2*ramp(t,.3,.5),0,0])
 k('eyes',t=>[1,1-.85*ramp(t,.55,.75),1],'scale')
 k('tail',t=>[-20*ramp(t,.3,.6),0,10*shudder(t,.4,5)])
 k('tail_tip',t=>[-60*ramp(t,.4,.7),0,20*shudder(t-.03,.4,5)])
 k('rope',t=>[4*shudder(clamp((t-.55)/.4),1,2),0,0])
}]
