// A sky crane: two rotors over guard rings on tilting pods, short splayed skids and a winch. The crate of ledgers hangs in the open below them.
import {smooth,hump,hold,clamp,drop,bounce,recoil,sides} from '../kit.mjs'
import {frame,point,matrix,angles} from '../joints.mjs'
import {bob,motes} from './parts.mjs'
const {sin,PI}=Math
const falling=['mote_right','mote_left']
// The hanging chain, so that the falling load can be placed on the real floor.
const chain={bones:[['heart',[0,23,0]],['rig',[0,25,1],'heart'],['hook',[0,20.4,1],'rig'],['crate',[0,19.4,1],'hook']].map(([name,pivot,parent])=>({name,pivot,parent}))}
chain.bones.push(...sides.map(s=>({name:s>0?'leg_left':'leg_right',pivot:[s*7.6,28,1],parent:'heart'})))
// A skid that meets the floor bends outward until it only rests on it.
function yieldLeg(p,s){
 const name=s>0?'leg_left':'leg_right',own=p.pose[name]?.rotation??[0,0,0]
 const low=bend=>{
  const f=frame(chain,{...p.pose,[name]:{...p.pose[name],rotation:[own[0],own[1],own[2]-s*bend]}},name)
  return Math.min(...sides.flatMap(a=>sides.map(b=>point(f,[s*14.6+1.5*a,16.2,1+9*b])[1])))
 }
 if(low(0)>=0)return
 let a=0,b=60
 for(let i=0;i<24;i++){const m=(a+b)/2;if(low(m)<0)a=m;else b=m}
 p.turn(name,0,0,s*b)
}
// Turn the sling against its tilted frame until it hangs plumb.
function plumb(p,yaw){
 const up=frame(chain,p.pose,'heart').m,own=matrix([0,yaw,0])
 ;(p.pose.rig??={}).rotation=angles([0,1,2].map(i=>[0,1,2].map(j=>up[0][i]*own[0][j]+up[1][i]*own[1][j]+up[2][i]*own[2][j])))
}
// The crate stands on the floor after this much cable. The drum turns by the same length.
const reach=7.1,turn=28
const pay=(q,v)=>{q.move('hook',0,-v,0);q.turn('drum',-turn*v)}
// A swing that dies away after time a.
const sway=(u,a,b,cycles)=>u<=a||u>=b?0:sin(2*PI*cycles*(u-a)/(b-a))*(1-(u-a)/(b-a))**2

// A swing that peaks late, as a hung load does, and still passes through rest at frame 0.
const late=(u,cycles=1)=>bob(u,0,cycles)-.35*bob(u,0,2*cycles)

export default {
 id:'ledger_lifter',action:'winch',version:[1,1,0],
 story:'A flying crane with two rotors and a crate of ledgers slung from its winch. It sets the crate down, drops the front and turns out the one volume you asked for.',
 view:{span:54,center:23,yaw:.7,pitch:.2},size:{width:1.3,height:2},egg:['#1e192e','#e2a95a'],
 spins:{
  rotor_right:{axis:1,rate:{idle:540,walk:720,winch:720,hit:360}},
  rotor_left:{axis:1,rate:{idle:-540,walk:-720,winch:-720,hit:-360}}
 },
 build({j,b}){
  // Case. Everything that flies is drawn from the height of the case floor.
  const up=(paint,x,y,...rest)=>b(paint,x,y+3,...rest)
  up('ink',0,30,1,12,10,20)
  up('window',0,30,-9.6,13,12,3)
  up('enamel',0,35.3,2,10,1,16)
  up('ink',0,36,4,6,2,9)
  up('gold',0,37.2,4,4,1,5)
  up('star',0,38.2,4,2,2,3)
  up('blade',0,24.8,-2,13,1,12)
  up('enamel',0,37.2,-10.6,15,3,5)
  up('gold',0,35.9,-13,13,1,1)
  up('enamel',0,30.5,11.3,10,7,2)
  for(const s of sides){
   up('enamel',s*6.2,30,2,1,7,14)
   up('gold',s*7,29,1,2,6,7)
   up('bronze',s*10.2,29,1,9,3,4)
   up('copper',s*3,27.5,12.2,3,3,3)
  }
  // Winch frame: guide sheave in front, drum behind it.
  up('bronze',0,24,1,3,3,3)
  up('gold',0,22.4,1,5,1,5)
  up('wax',0,23.5,4.6,1,1,5)
  for(const s of sides)up('bronze',s*4.7,22.7,7,1,5,3)
  // A shutter rests inside the hood and drops over the window.
  j('visor',0,39.9,-11.9)
  up('bronze',0,36.4,-11.9,11,4,1)
  j('rudder',0,34,12.5)
  up('bronze',0,31.5,13.2,2,8,2)
  up('enamel',0,33,16.5,1,8,6)
  up('gold',0,37.2,17,2,1,6)
  j('drum',0,24.7,7)
  up('wax',0,21.7,7,7,3,3)
  up('wax',0,21.7,7,6,3,3,0,45)
  for(const s of sides){
   up('ink',s*3.45,21.7,7,1,4,4)
   up('ink',s*3.1,21.7,7,1,4,4,0,45)
   up('gold',s*5.95,21.7,7,1,5,2)
  }
  // Skids: short and wide, so that nothing stands in front of the load.
  for(const s of sides){
   j(s>0?'leg_left':'leg_right',s*7.6,28,1)
   for(const z of [-3,7]){
    b('bronze',s*11,22.9,z,2,12,2,s*35)
    b('enamel',s*11.7,21.9,z,3,5,3,s*35)
    b('gold',s*7.9,27.9,z,3,3,4)
   }
   b('ink',s*14.6,17.2,2.4,3,2,16)
   b('gold',s*14.6,17.9,-6.6,2,2,4,0,30)
   b('gold',s*14.6,17.2,10.7,2,1,2)
  }
  // Rotor pods. The disc turns above its guard ring and clear of the hood.
  for(const s of sides){
   const side=s>0?'left':'right',x=s*17.5
   j('pod_'+side,x,32,1)
   up('ink',x,29,1,6,7,6)
   up('gold',x,27.2,1,7,2,7)
   up('bronze',x,25.2,1,4,2,4)
   up('jade',x,30.2,-2.3,3,3,1)
   up('gold',x-s*3.5,29.2,1,1,5,5)
   up('ink',x,34,1,3,4,3)
   up('ink',x,33.9,1,16,1,2)
   for(const a of sides){
    up('enamel',x+a*8.5,34.4,1,1,3,7)
    up('enamel',x,34.4,1+a*8.5,7,3,1)
    for(const c of sides)up('enamel',x+a*6,34.1,1+c*6,7,3,1,0,0,a*c*45)
   }
   j('rotor_'+side,x,40,1,'pod_'+side)
   up('gold',x,37,1,4,2,4)
   up('bronze',x,38.4,1,2,1,2)
   for(const a of sides)for(const [paint,at,long] of [['wax',4,6],['ink',7.5,1],['wax',8.5,1]]){
    up(paint,x+a*at,37,1,long,1,3,0,a*12)
    up(paint,x,37,1+a*at,3,1,long,a*12)
   }
   j('mote_'+side,x,30.5,1,'pod_'+side)
   up(s>0?'jade':'star',x,27.5,1,2,2,2)
  }
  // Cable, hook and a sling that spreads from the hook to both ends of the bar
  j('rig',0,25,1)
  j('hook',0,20.4,1,'rig')
  b('wax',0,27.5,1,1,15,1)
  b('ink',0,20.4,1,3,2,3)
  b('gold',0,20.4,1,2,1,4)
  j('crate',0,19.4,1,'hook')
  for(const s of sides)b('wax',s*4.1,18.9,1,7,1,1,-s*15)
  b('gold',0,17.8,1,15,1,2)
  b('copper',0,12,1.5,12,8,8)
  b('gold',0,7.6,.8,13,1,11)
  b('copper',0,16.4,.8,13,1,11)
  b('bronze',0,12,2,13,7,3)
  b('ivory',0,12,5.4,9,6,1)
  b('ink',0,11.9,-2.4,10,7,1)
  for(const [paint,x,h] of [['jade',-4.1,5],['wax',-3,6],['teal',3.1,6],['ivory',4.2,5]])b(paint,x,8.8+h/2,-2.8,1,h,1)
  for(const s of sides)for(const a of sides){
   b('wax',s*(a<0?7.3:7.8),13.6,1+a*2,1,9,1,0,-a*26)
   b('gold',s*7,9.6,1+a*4,3,2,2)
  }
  j('flap',0,8.3,-4,'crate')
  b('copper',0,11.6,-4,10,7,1)
  b('gold',0,11.5,-4.4,4,4,1)
  b('star',0,11.5,-4.8,2,2,1,45)
  j('latch',0,16.4,-4.9,'crate')
  b('gold',0,15.7,-5.3,2,3,1)
  j('tray',0,9.5,0,'crate')
  b('gold',0,9.5,.3,4,1,7)
  // The ledger slides out spine first and turns its cover to the reader.
  j('ledger',0,12.6,.4,'tray')
  j('book',0,12.6,.4,'ledger')
  b('teal',1,12.6,.4,6,5,1,0,0,90)
  for(const s of sides)b('gold',s*1.3,12.6,.4,1,2,2,0,45)
  b('wax',0,12.6,.6,5,4,1,0,0,90)
  b('teal',-1,12.6,.4,6,5,1,0,0,90)
  b('gold',0,12.6,-2.8,2,4,1)
 },
 clips:{
  idle:[4,(q,u)=>{
   const inch=1.3*hold(u,.5,.58,.72,.82)
   q.move('heart',0,.8*bob(u,0,2),0)
   q.turn('heart',1.2*bob(u),0,1.4*bob(u,0,2))
   // The pods correct one after the other and the load follows late.
   q.turn('pod_left',4*bob(u,-.04))
   q.turn('pod_right',-4*bob(u,.06))
   q.turn('rudder',0,9*bob(u))
   q.turn('rig',-2.2*late(u),0,-3.4*late(u,2))
   q.turn('crate',-1.2*late(u),2.5*bob(u),-1.6*late(u,2))
   q.move('visor',0,-2.6*hump(u,.3,.37),0)
   pay(q,inch)
   motes(q,u,falling,{cycles:2,fall:13})
  }],
  walk:[1,(q,u)=>{
   q.move('heart',0,.35*bob(u,0,2),0)
   q.turn('heart',-7,0,1.6*bob(u))
   q.turn('pod_left',-15+2*bob(u,.1))
   q.turn('pod_right',-15-2*bob(u,.1))
   q.turn('rudder',0,8*bob(u,-.1))
   q.turn('rig',-4+2.2*bob(u,-.15,2),0,-5*bob(u,-.12))
   q.turn('crate',-2+1.6*bob(u,-.25,2),3*bob(u,-.2),-2.8*bob(u,-.2))
   for(const n of ['leg_left','leg_right'])q.turn(n,-3+.8*bob(u,-.1,2))
   motes(q,u,falling,{cycles:1,fall:12,drift:[0,8]})
  }],
  winch:[3,(q,u)=>{
   const down=smooth((u-.05)/.19)*(1-smooth((u-.75)/.21)),ground=hold(u,.22,.27,.74,.78)
   const open=drop((u-.25)/.07)*(1-smooth((u-.69)/.07)),out=hold(u,.33,.41,.63,.7),show=hold(u,.4,.47,.58,.64)
   // Without the load the frame springs up. The cable gives the same length, so the crate stays put.
   const lift=.9*ground+.3*sway(u,.24,.45,2)-.7*hump(u,.74,.84)-.4*hump(u,0,.08)
   q.move('heart',0,lift,0)
   pay(q,Math.min(reach+lift,reach*down+(reach+lift-reach*down)*ground))
   q.turn('pod_left',5*sway(u,.22,.5,2))
   q.turn('pod_right',-5*sway(u,.22,.5,2))
   q.turn('rudder',0,10*hump(u,.05,.25)-10*hump(u,.75,.97))
   q.turn('rig',2.2*hump(u,.06,.2)*bob(u,0,8)+2.5*sway(u,.78,1,2),0,2.5*sway(u,.78,1,1.5))
   q.move('visor',0,-1.6*hold(u,.24,.3,.6,.68),0)
   q.turn('latch',0,0,90*hold(u,.19,.25,.76,.82))
   q.turn('flap',-90*open+8*bounce(u,.335,.025))
   q.move('tray',0,0,-6.4*out)
   q.turn('book',0,90*show)
   motes(q,u,falling,{cycles:3,fall:13})
  }],
  hit:(q,u)=>{
   const k=recoil(u)
   q.move('heart',0,-1.2*k,.8*k)
   q.turn('heart',7*k,0,8*k)
   q.turn('pod_left',-12*k)
   q.turn('pod_right',10*k)
   q.turn('rudder',0,-16*k)
   q.move('visor',0,-2.6*Math.max(0,k),0)
   q.turn('rig',-6*k,0,-6*k)
   q.turn('crate',-3*k,5*k,-3*k)
   q.turn('leg_left',0,0,3*k)
   q.turn('leg_right',0,0,-3*k)
   motes(q,u,falling,{cycles:1,fall:12})
  }
 },
 death:[2.4,'The left rotor stalls and the winch brake slips. The crate drops first and spills a ledger, then the frame comes down on it and leans on a bent skid.',(p,u)=>{
  const fail=smooth(u/.14),fall=drop((u-.08)/.44),tip=smooth((u-.04)/.44),knock=bounce(u,.6,.08),yaw=34*smooth((u-.05)/.5)
  const bend=smooth((u-.5)/.09),slack=drop((u-.08)/.3),stop=clamp(u/.62)
  // No mote is left hanging in the air.
  for(const n of falling)p.pose[n]={rotation:[0,0,0],position:[0,0,0]}
  p.move('heart',0,-9.9*fall+1.1*knock,0)
  p.turn('heart',-3*tip,yaw,-23.4*tip+2.5*knock)
  p.turn('pod_left',-24*fail+8*bend)
  p.turn('pod_right',10*tip-4*bend)
  p.turn('rudder',0,-20*tip)
  p.move('visor',0,-2.6*bend,0)
  p.turn('leg_left',0,0,5*bend)
  for(const s of sides)yieldLeg(p,s)
  p.turn('rotor_left',0,-180*(1-(1-clamp(u/.3))**2)-20)
  p.turn('rotor_right',0,720*(1-(1-stop)**2))
  // The load hangs plumb. It leaves the drum faster than the frame falls and then stands on the floor.
  plumb(p,yaw)
  for(const n of ['crate','hook'])if(p.pose[n])p.pose[n].rotation=p.pose[n].rotation.map(v=>v*(1-smooth(u/.3)))
  const height=point(frame(chain,p.pose,'crate'),[0,7.1,1])[1],down=height*slack-.9*bounce(u,.43,.045)
  pay(p,down)
  p.turn('latch',0,0,90*smooth((u-.33)/.07))
  p.turn('flap',-90*drop((u-.38)/.1)+9*bounce(u,.5,.03))
  const slide=smooth((u-.48)/.12),off=1-(1-clamp((u-.54)/.22))**2,tumble=smooth((u-.615)/.13),sink=drop((u-.64)/.13)
  p.move('tray',0,0,-6*slide)
  p.turn('book',0,90*smooth((u-.54)/.12))
  // It slides over the edge of the tray, tips forward and lands flat.
  p.turn('ledger',-90*tumble)
  p.move('ledger',0,-3.65*sink+.5*bounce(u,.805,.03),-8.4*off)
 }]
}
