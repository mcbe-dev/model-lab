import {corners} from '../../_build/depth.mjs'
import {mul,wave,ramp,fade,bump,clamp,spring} from './curves.mjs'

// Height of the hull's middle, and the way each plunger points: three on the flange and eight on the corners.
const C=29,sides=[-1,1],rad=Math.PI/180,q=Math.sqrt(1/3)
const horns=[[1,0,0],[-1,0,0],[0,0,1],...[-1,1].flatMap(y=>[-1,1].flatMap(z=>[-1,1].map(x=>[x*q,y*q,z*q])))]
// The mooring chain: where it hangs, its bones from top to bottom and the length of each.
const anchor=[0,C-9.8,0],chain=['shackle','link0','link1','link2','link3'],lengths=[1.8,3,3,3,4.5]

// Painted surfaces. Only the two square ends of a hull plate show, so they carry the panel: a dark seam, a rivet in
// each corner, then rust and verdigris.
const panel=(lo,mark)=>({x,y,W,H,wave,side})=>{
 if(W!==H)return ['reef',lo-1]
 const edge=x===0||y===0||x===W-1||y===H-1
 if((x===1||x===W-2)&&(y===1||y===H-2))return ['bronze',4,true]
 if((x===1||x===W-2)&&(y===2||y===H-1))return ['reef',Math.max(0,lo-2),true]
 const m=mark?.({x:x-1,y:y-1,side})
 if(m)return m
 if(!edge&&wave<-1.3)return ['bronze',1]
 return ['reef',lo+(wave>1.1?1:wave<-.98?-1:0)]
}
// A skull reduced to six by six texels. It leaves the four corners to the rivets.
const skull=['.####.','######','#o##o#','##oo##','.####.','.#oo#.'],ink={'#':['pearl',3,true],o:['dark',1,true]}
const stencil=end=>({x,y,side})=>side===end&&ink[skull[y]?.[x]]
export const finishes={
 side:panel(2),crown:panel(3),rise:panel(2,stencil('x+')),fall:panel(2,stencil('x-')),back:panel(2),prow:panel(2),stern:panel(1),
 cap:({wave})=>['reef',3+(wave>.9?1:wave<-1?-1:0)],
 iron:({x,y,W,H,wave})=>['dark',2+(wave>.9?1:0)+(!y&&W>2?1:0)],
 flange:({x,y,W,H,side,wave})=>side==='top'||side==='bottom'?['bronze',2+(wave<-1?-1:0)]:x%4===2?['gold',y?2:4,true]:['bronze',y?1:3],
 // Slanted ivory stripes run round the warning band.
 band:({x,y})=>(x+y)%8<4?['pearl',4-y,true]:['rose',3-y,true],
 copper:({x,y,W,H,wave})=>['bronze',2+(wave>.8?1:wave<-1?-1:0)],
 // The corners stay dark because the wheel's rim is eight-sided.
 lens:({x,y,side,wave})=>{const r=Math.hypot(x-4,y-4);return side!=='front'?['dark',1+(wave>.8)]:r>4.9?['dark',1,true]:['light',r<2.2?5:r<3.4?3:2,true]},
 iris:({x,y})=>x%3&&y%3?['dark',0,true]:['rose',2,true],
 lid:({x,y,W,H,side,wave})=>side==='front'&&y===H-1?['reef',1,true]:['reef',3+(wave>1?1:0)],
 hood:({x,y,W,H,side,wave})=>side==='front'?['rose',y?1:3]:(x===1||x===W-2)&&(y===1||y===H-2)?['gold',3,true]:['rose',2+(wave>.9?1:wave<-1?-1:0)],
 rod:({y})=>['foam',y%2?1:4],
 pennant:({x,y,W,H})=>y===H-1&&x%2?['rose',1]:['rose',3-(x%3===2?1:0)],
 rust:({x,y,wave})=>wave>.2?['bronze',1]:['foam',0],
 chain:({x,y,wave})=>['foam',1+(wave>.6?1:0)-(wave<-1.2?1:0)]
}

export const ticks={idle:72,walk:48,action:46,hit:10}
// One ratchet click: a fast turn that runs a little past its tooth and drops back. It is exactly 0 before and 1 after.
const click=(t,a,w=.04)=>ramp(t,a,a+w)+.22*bump(t,a+w*.7,a+w*3)
const push=(k,i,f)=>k('horn'+i,t=>mul(horns[i],f(t)),'position')
// The shutter: 0 is the usual grumpy squint, 1 is shut and below 0 it opens wide.
const shutter=(k,f)=>{for(let i=0;i<4;i++)k('lid'+i,t=>[0,f(t)>0?-2*i*f(t):-1.3*f(t),0],'position')}
// The chain follows a swing of its top end, each link later and wider than the one above it.
const trail=(k,f,lag=.07,grow=.25)=>chain.forEach((name,i)=>k(name,t=>mul(f(t-lag*i),1+grow*i)))

export const idle=k=>{
 const look=t=>ramp(t,.3,.38)-2*ramp(t,.52,.62)+ramp(t,.8,.9),squint=t=>.75*(ramp(t,.27,.33)-ramp(t,.48,.56))-.8*bump(t,.56,.84)
 k('body',t=>[1.2*wave(t-.3),0,2.2*wave(t-.15)])
 k('body',t=>[0,1.1*wave(t),0],'position')
 k('hull',t=>[0,-7*(ramp(t,.33,.45)-2*ramp(t,.55,.68)+ramp(t,.83,.96)),0])
 k('pupil',t=>[-1.7*look(t),-.4*(squint(t)>0?squint(t):0),0],'position')
 k('brow',t=>[-5*Math.max(0,squint(t))-7*Math.min(0,squint(t)),0,0])
 shutter(k,squint)
 k('wheel',t=>[0,0,-9*(click(t,.08)+click(t,.2)+click(t,.66)+click(t,.78)-4*ramp(t,.9,.97))])
 trail(k,t=>[1.5*wave(t-.35),0,-2.4*wave(t-.25)])
 k('eyelet',t=>[0,0,-3*wave(t-.3)])
 k('flag0',t=>[0,10*wave(t-.1),4*wave(t-.2)])
 k('flag1',t=>[0,22*wave(2*t-.2),6*wave(t-.35)])
 horns.forEach((h,i)=>push(k,i,()=>0))
}
export const walk=k=>{
 k('body',t=>[-9+3.5*wave(t),2*wave(t-.3),6*wave(t-.2)])
 k('body',t=>[0,1.8*wave(t-.1),-1.2*wave(t-.3)],'position')
 k('hull',t=>[0,0,0])
 k('wheel',t=>[0,0,-360*t-10*wave(2*t)])
 k('pupil',t=>[.7*wave(t-.1),-.6,0],'position')
 k('brow',t=>[-3+2*wave(t-.3),0,0])
 shutter(k,t=>.12+.2*wave(t-.4))
 trail(k,t=>[-5+2.6*wave(t-.2),0,-3*wave(t-.35)],.08,.2)
 k('eyelet',t=>[0,0,-5*wave(t-.35)])
 k('flag0',t=>[0,-32+8*wave(2*t),4*wave(t-.3)])
 k('flag1',t=>[0,-14+22*wave(2*t-.2),0])
 horns.forEach((h,i)=>push(k,i,()=>0))
}
// The ratchet: when each step falls and which plungers it fires.
const steps=[[10,4],[7],[1,2],[6,9],[0],[3,8,5]],at=j=>.12+.075*j
export const ritual=k=>{
 const wide=t=>-ramp(t,.02,.07)+ramp(t,.8,.95),hold=t=>ramp(t,.56,.6)*fade(t,.7,.74)
 const kick=t=>steps.reduce((s,_,j)=>s+(j%2?-1:1)*bump(t,at(j),at(j)+.07),0)
 k('body',t=>[0,0,0])
 k('body',t=>[0,-1.6*ramp(t,.02,.1)+2.6*ramp(t,.12,.56)-3.4*ramp(t,.73,.8)+2.4*ramp(t,.82,.97),0],'position')
 k('hull',t=>[2*kick(t)+1.2*hold(t)*wave(15*t),3*hold(t)*wave(11*t),4*kick(t)+1.6*hold(t)*wave(12*t)-6*bump(t,.72,.84)+3*bump(t,.82,.97)])
 k('wheel',t=>[0,0,-60*(steps.reduce((s,_,j)=>s+click(t,at(j),.03),0)-6*ramp(t,.72,.88))-6*bump(t,.88,.97)])
 k('pupil',t=>[0,.5*(ramp(t,.02,.07)-ramp(t,.8,.95)),0],'position')
 k('brow',t=>[13*(ramp(t,.02,.08)-ramp(t,.8,.95))+2*kick(t),0,0])
 shutter(k,wide)
 steps.forEach((group,j)=>group.forEach((i,n)=>{
  const a=at(j)+.015+.012*n,b=.735+.018*(5-j)+.008*n
  push(k,i,t=>4.6*(ramp(t,a,a+.03)+.16*bump(t,a+.02,a+.08)-ramp(t,b,b+.05)-.12*bump(t,b+.04,b+.1)))
 }))
 trail(k,t=>[1.5*kick(t)+4*bump(t,.74,.97),0,-3*kick(t)+5*bump(t,.72,.9)-4*bump(t,.82,.98)],.02,.15)
 k('eyelet',t=>[0,0,-6*kick(t)])
 k('flag0',t=>[0,14*kick(t-.02)+10*bump(t,.72,.95),0])
 k('flag1',t=>[0,20*kick(t-.05)+20*bump(t,.75,.98),0])
}
export const hit=k=>{
 const rattle=t=>wave(2.5*t)*(1-t)**1.6,blink=t=>ramp(t,0,.15)*fade(t,.45,.8)
 k('body',t=>[10*bump(t,0,.6)*(1-t),0,0])
 k('body',t=>[0,0,2.4*bump(t,0,.7)],'position')
 k('hull',t=>[5*rattle(t+.0)*ramp(t,0,.1),0,13*rattle(t)])
 k('wheel',t=>[0,0,-24*rattle(t)])
 k('pupil',t=>[0,0,0],'position')
 k('brow',t=>[-6*blink(t),0,0])
 shutter(k,blink)
 trail(k,t=>[-12*bump(t,0,.7)*(1-t),0,-9*rattle(clamp(t))],.03,.2)
 k('eyelet',t=>[0,0,-14*rattle(t)])
 k('flag0',t=>[0,24*rattle(t),0])
 k('flag1',t=>[0,30*rattle(t),0])
 horns.forEach((h,i)=>push(k,i,t=>-.6*Math.abs(rattle(t))*(i%2)))
}

export function model({start,joint,use,box}){
 start('tide_mine','arm','A grumpy old mine that snapped its mooring and still watches the channel through one barred eye. When its wheel winds up, eleven copper plungers punch out click by click.',48,24,1.2,2.5,'#287977',.5,.2)
 joint('hull',[0,C,0],'body')
 // Nine crossed plates make a ball with eight-sided sections along every axis. The core fills its corners and
 // the small negative inflation makes the edges of neighbouring plates meet.
 box('iron',0,C,0,11,11,11)
 for(const [paint,a] of [['side',0],['rise',45],['crown',90],['fall',-45]])box(paint,0,C,0,19,8,8,a,0,0,-.11)
 box('back',0,C,0,8,8,19,0,0,0,-.11)
 for(const s of sides){
  box(s>0?'prow':'stern',0,C,0,8,8,19,0,s*45,0,-.11)
  box('side',0,C,0,19,8,8,0,0,s*45,-.11)
 }
 // Bolted flange over a warning band
 for(const a of [0,45,135])box('flange',0,C,0,22,2,9,0,0,a)
 box('flange',0,C,.5,9,2,21)
 for(const a of [0,45,90,135])box('band',0,C-2.15,0,20,3,8,0,0,a,a%90?-.24:0)
 // Lid hinge, top cap and bottom boss
 box('iron',0,C+7.6,-6.6,5,3,3)
 box('cap',0,C+9.8,0,7,1,7)
 box('iron',0,C-9.8,0,5,1,5)
 // Eye socket and lens
 for(let i=0;i<4;i++)box('iron',0,C,-9.7+.25*i,13,5,2,45*i)
 box('lens',0,C,-10.45,9,9,1)
 joint('pupil',[0,C,-10.75],'hull')
 box('iris',0,C,-10.75,4,4,1)
 // Roller shutter: four leaves stacked under the brow slide down one behind the other. Each has its own height,
 // width and depth so that no two edges of the closed stack share a plane.
 ;[[4.1,11.05],[3.85,11.3],[3.35,11.79],[3.1,12.04]].forEach(([y,z],i)=>{
  joint('lid'+i,[0,C+y,-z],'hull')
  box('lid',0,C+y,-z,10+i%2,2,1,0,0,0,i>1?-.24:0)
 })
 use('hull')
 box('lid',0,C-4.25,-10.8,11,1,1)
 joint('brow',[0,C+8.4,-6.5],'hull')
 for(const s of sides)box('hood',s*3,C+9.3,-10.4,6,2,8,s*15)
 box('gold',0,C+8.7,-14.2,2,3,1)
 // Hatch wheel. Its spokes are the bars of the lens.
 joint('wheel',[0,C,-13],'hull')
 box('dark',0,C,-12.8,1,10,1)
 for(const s of sides)box('dark',s*3,C,-12.8,5,1,1)
 for(let i=0;i<8;i++)box('copper',5.8*Math.sin(i*45*rad),C+5.8*Math.cos(i*45*rad),-13.05-.25*(i%2),5,2,1,-45*i)
 box('gold',4.1,C-4.1,-13.8,3,3,1,45)
 box('rose',4.1,C-4.1,-15.2,2,2,2,45)
 // Plungers. The striped rod stays inside the hull until the horn is pushed out.
 horns.forEach(([x,y,z],i)=>{
  const r=i<3?11:10.1,at=(paint,n,w,h)=>box(paint,x*n,C+y*n,z*n,w,h,w,0,Math.acos(y)/rad,Math.atan2(x,z)/rad)
  use('hull')
  at('iron',r-.5,5,2)
  joint('horn'+i,[x*r,C+y*r,z*r],'hull')
  at('rod',r-1.6,2,5)
  at('copper',r+2,3,3)
  at('gold',r+4,2,1)
 })
 // Lifting eye and torn pennant
 joint('eyelet',[0,C+10.3,-1],'hull')
 for(const s of sides)box('iron',s*1.5,C+11.8,-1,1,3,1)
 box('iron',0,C+13.3,-1,4,1,1)
 use('hull')
 box('copper',1.5,C+12.8,2,1,6,1)
 joint('flag0',[1.5,C+14,2],'hull')
 box('pennant',4,C+14,2,4,4,1)
 joint('flag1',[6,C+14,2],'flag0')
 box('pennant',7,C+14.2,2,2,3,1)
 box('pennant',9,C+15.2,2,2,1,1)
 box('pennant',8.5,C+13.2,2,1,1,1)
 // Snapped mooring chain. Links turn a quarter from one to the next and the last one is torn open.
 let y=anchor[1]
 joint('shackle',anchor,'hull')
 for(const s of sides)box('copper',s*1.5,y-1.1,0,1,3,2)
 box('gold',0,y-2.4,0,5,1,1)
 lengths.slice(0,4).forEach((n,i)=>{
  y-=n
  joint('link'+i,[0,y,0],chain[i])
  const flat=i%2,last=i===3,paint=flat?'chain':'rust',part=(a,b,w,h)=>flat?box(paint,a,b,0,w,h,1):box(paint,0,b,a,1,h,w)
  part(0,y,1,1)
  part(1,y-2,1,5)
  part(-1,y-(last?1:2),1,last?3:5)
  if(!last)part(0,y-4,1,1)
 })
}

// Turns a point the way the game turns a bone, about X, then Y, then Z, with the signs of motion keys.
const turn=([x,y,z],r)=>{
 const [a,b,c]=[-r[0]*rad,r[1]*rad,-r[2]*rad].map((v,i)=>i===1?v:-v),{sin,cos}=Math
 ;[y,z]=[cos(a)*y-sin(a)*z,sin(a)*y+cos(a)*z]
 ;[x,z]=[cos(b)*x+sin(b)*z,-sin(b)*x+cos(b)*z]
 return [x*cos(c)-y*sin(c),x*sin(c)+y*cos(c),z]
}
const add=(a,b)=>a.map((v,i)=>v+b[i])
export const death=[2.6,'The death clip lets the wheel run down and the plungers sag back, drops the mine onto the seabed with a heavy bounce, rolls it onto its side beside its piled chain and shuts the eye.',(k,p)=>{
 const mid=p.center,sunk=1.6,skip=new Set(['shackle','link0','link1','link2','link3','flag0','flag1'])
 const spin=t=>[-7*bump(t,.05,.4)+4*bump(t,.4,.62),-14*ramp(t,.3,.8),-6*bump(t,.02,.3)+62*ramp(t,.5,.76)-7*bump(t,.74,.88)+2.5*bump(t,.86,.97)]
 // The hull's own lowest point for a given tilt decides how far it can fall.
 const shell=p.bones.filter(b=>!skip.has(b.name)).flatMap(b=>{const h=b.name.startsWith('horn')?mul(horns[+b.name.slice(4)],-sunk):[0,0,0];return b.cubes.flatMap(corners).map(v=>add(v,h))})
 const floor=t=>-mid-Math.min(...shell.map(v=>turn(add(v,[0,-mid,0]),spin(t))[1]))
 const fall=t=>1.5*bump(t,0,.24)-26*clamp((t-.2)/.26)**2,bounce=t=>2.6*bump(t,.44,.58)+.8*bump(t,.58,.66)
 const height=t=>Math.max(fall(t),floor(t)+bounce(t))
 k('body',spin)
 k('body',t=>[-3*ramp(t,.5,.78),height(t),0],'position')
 k('hull',t=>[0,0,0])
 k('wheel',t=>[0,0,-250*(1-(1-clamp(t/.55))**2)+14*bump(t,.55,.7)])
 k('pupil',t=>[0,-1.2*ramp(t,.1,.4),0],'position')
 k('brow',t=>[8*bump(t,0,.2)-7*ramp(t,.55,.85),0,0])
 shutter(k,t=>-.6*bump(t,0,.2)+.5*ramp(t,.18,.4)-.4*bump(t,.42,.55)+.5*ramp(t,.72,.92))
 horns.forEach((h,i)=>push(k,i,t=>2.4*bump(t,.02,.12+.02*i)-sunk*ramp(t,.1+.026*i,.16+.026*i)))
 k('eyelet',t=>[0,0,0])
 k('flag0',t=>[0,20*bump(t,.2,.5),-50*ramp(t,.4,.8)])
 k('flag1',t=>[0,26*bump(t,.25,.55),-40*ramp(t,.45,.85)])
 // The chain hangs until it meets the floor. From there each link folds just enough to lie on it, out to one side.
 const pose=t=>{
  const tilt=spin(t),place=v=>add(turn(add(v,[0,-mid,0]),tilt),[0,mid+height(t),0])
  let from=anchor,sum=-tilt[2]
  return chain.map((name,i)=>{
   const end=z=>add(from,mul([Math.sin(z*rad),-Math.cos(z*rad),0],lengths[i]))
   let z=-tilt[2]
   while(z<150-tilt[2]&&place(end(z))[1]<(i%2?.7:1.6))z++
   const out=z-(i?sum:0)
   sum=z;from=end(z)
   return [0,0,out]
  })
 }
 chain.forEach((name,i)=>k(name,t=>pose(t)[i]))
},.5]
