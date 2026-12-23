// A flying starlight lantern that hangs from a four-blade rotor. The mast carries the lift, the case
// swings below it on a ball joint, and a bud of four petals keeps the lamp until a beacon is due.
import {TAU,smooth,hold,hump,drop,bounce,recoil,sides} from '../kit.mjs'
import {bob} from './parts.mjs'
const {sin,cos,min,max,PI}=Math

// A wave that starts at zero whatever its phase, so every clip leaves from the rest pose.
const wave=(u,phase=0,cycles=1)=>bob(u,phase,cycles)-bob(0,phase,cycles)
// Four arms around the mast: [x,z] of the outward direction.
const arms=[[-1,0],[0,1],[1,0],[0,-1]]
// Tilt a part that points along an arm: a positive angle lifts its outer end.
const raise=(q,bone,[x,z],a)=>q.turn(bone,-z*a,0,x*a)

// Each mote leaves the bud and winds outward on its own radius, speed and phase.
// The bind pose sits at the phase it has in the first frame, where `at` spreads the five around the bud.
const motes=[
 {t:.34,at:245,turn:210,radius:8,fall:2.5,size:2},
 {t:.52,at:318,turn:-160,radius:10,fall:-.6,size:1},
 {t:.68,at:35,turn:250,radius:7,fall:2.6,size:1},
 {t:.4,at:108,turn:-230,radius:11,fall:.6,size:1},
 {t:.6,at:180,turn:180,radius:9,fall:3,size:1}
]
// A turn that gathers speed, runs evenly and slows down again.
const sweep=t=>{t=max(0,min(1,t));return t<.2?t*t/.32:t>.8?1-(1-t)**2/.32:(t-.1)/.8}
// Beams of the beacon by arm: two long ones face to face and two short ones between them. They wait inside
// the solid case at their own heights and only reach the lamp while they have no size.
const beams=[{y:16.5,long:1},{y:22.5,long:0},{y:19.8,long:1},{y:24.7,long:0}]
const glow=t=>smooth(t/.2)*(1-smooth((t-.6)/.4))
function path({t:start,at,turn,radius,fall},t,wide=1){
 const a=(at+turn*(t-start))*PI/180,r=2+radius*wide*t**.8
 return [r*cos(a),4.3-fall*t,r*sin(a)]
}
function shed(q,u,cycles,{wide=1,trail=0,up=0}={}){
 motes.forEach((m,i)=>{
  const t=(m.t+u*cycles[i])%1,at=path(m,t,wide),rest=path(m,m.t),k=glow(t)/glow(m.t)
  q.move('mote'+i,at[0]-rest[0],at[1]-rest[1]+up,at[2]-rest[2]+trail*t)
  q.size('mote'+i,k,k,k)
 })
}

export default {
 id:'lumen_rotor',action:'beacon',version:[1,1,0],
 story:'A starlight lantern that hangs from a four-blade rotor and patrols the high stacks. Where a lamp has gone out it opens its shutters and its bud and sweeps the aisle with light.',
 view:{span:52,center:20,yaw:.62,pitch:.26},size:{width:1.1,height:1.6},egg:['#2b243b','#16c7aa'],
 spins:{rotor:{axis:1,rate:{idle:540,walk:720,beacon:760}}},
 build({j,b}){
  // Mast: ball joint, swashplate and shaft.
  b('bronze',0,31.4,0,2,5,2)
  j('swash',0,31.1,0)
  b('bronze',0,31.1,0,7,1,7)
  b('gold',0,31.6,0,5,1,5)

  j('case',0,29.5,0)
  b('ink',0,20,0,12,12,12)
  b('gold',0,29.2,0,4,2,4)
  // Roof: a broad riveted eave under a stepped cap.
  b('enamel',0,26.4,0,18,2,18)
  b('bronze',0,28,0,11,2,11)
  // Base with four gold feet.
  b('bronze',0,13,0,14,2,13)
  for(const s of sides)for(const a of sides){
   b('bronze',s*7.6,19.5,a*6.4,2,13,2)
   b('gold',s*7.6,12.2,a*6.4,3,2,3)
  }
  // Front window with muntins and a star on the eave.
  b('window',0,19.7,-6.9,14,12,2)
  b('bronze',0,19.7,-8.1,1,10,1)
  b('bronze',0,20.7,-7.8,12,1,1)
  b('gold',0,26.6,-9.2,5,3,1)
  b('jade',0,26.6,-9.7,3,1,1)
  // Side windows wait behind the shutters.
  for(const s of sides){
   b('window',s*6.5,19.5,0,10,10,1,0,0,s*-90)
   b('bronze',s*7.2,19.5,0,1,8,1)
   b('bronze',s*6.9,20.5,0,1,1,8)
  }
  // Rear hatch with the starlight flask.
  b('enamel',0,20,6.4,10,10,1)
  b('jade',0,19.4,8.2,3,6,3)
  b('bronze',0,22.8,8,5,1,4)
  b('bronze',0,16,8,5,1,4)
  b('gold',0,23.7,8.2,3,1,3)
  // Collar of the bud.
  b('gold',0,11.7,0,9,1,9)

  for(const s of sides){
   j('pod'+(s+2),s*8.7,24.6,0,'case')
   b('enamel',s*10.1,19.5,0,4,8,10)
   b('bronze',s*12.3,19.5,0,1,5,7)
   b('gold',s*13.1,19.5,0,1,3,4)
   b('ivory',s*10.3,23.8,0,3,1,6)
   b('gold',s*8.7,24.4,0,1,1,8)
  }
  // Four petals close around the lamp.
  arms.forEach(([x,z],i)=>{
   j('petal'+i,x*3.7,11.2,z*3.7,'case')
   const w=n=>x?1:n,d=n=>x?n:1
   b('enamel',x*3.2,9.2,z*3.2,w(5),4,d(5),x*-14,z*14,0)
   b('gold',x*2.6,6.5,z*2.6,w(3),3,d(3),x*-24,z*24,0)
  })
  j('lamp',0,11,0,'case')
  b('bronze',0,12.1,0,1,6,1)
  b('star',0,8,0,3,4,3)
  arms.forEach(([x,z],i)=>{
   const {y,long}=beams[i],start=long?5.5:3.5
   // A beam steps down from a jade sleeve to a white point.
   const ray=(paint,from,n,t)=>{const r=from+n/2-start;b(paint,x*r,y,z*r,x?n:t,t,x?t:n)}
   j('ray'+i,-x*start,y,-z*start,'lamp')
   if(long)ray('jade',.6,5,3)
   ray(long?'star':'jade',.3,long?8:4,2)
   ray('star',0,long?11:7,1)
  })

  j('rotor',0,34,0)
  b('enamel',0,34.2,0,6,3,6)
  b('bronze',0,36,0,4,2,4)
  b('jade',0,37.2,0,2,1,2)
  // Pitch links rise from the swashplate to the blade grips.
  for(const [x,z] of arms)b('gold',x*2.9+z*1.6,32.7,z*2.9-x*1.6,1,2,1)
  arms.forEach(([x,z],i)=>{
   // Each blade is pitched along its own length and flexes at the hub.
   const w=(n,t)=>x?n:t,p=12
   const box=(paint,r,y,n,h,t)=>b(paint,x*r,y,z*r,w(n,t),h,w(t,n),z*p,x*p,0)
   j('blade'+i,x*3,34,z*3,'rotor')
   box('bronze',4,34,3,2,3)
   box('enamel',8.5,34,7,2,5)
   if(i===2)j('tip',x*12,34,z*12,'blade2')
   box('blade',16.5,34,11,1,4)
  })
  motes.forEach((m,i)=>{
   const [x,y,z]=path(m,m.t)
   j('mote'+i,x,y,z)
   b(i%2?'jade':'star',x,y,z,m.size,m.size,m.size)
  })
 },
 clips:{
  // The mast drifts, the case follows late, and once per loop the bud peeks open.
  idle:[4,(q,u)=>{
   q.move('heart',0,.9*wave(u,0,2)+.4*wave(u))
   q.turn('heart',1.6*wave(u,.1),4*wave(u),1.8*wave(u,.3))
   q.turn('case',2.2*wave(u,-.06),0,-2.4*wave(u,.14))
   q.turn('swash',-3*wave(u,.2),0,3*wave(u,.4))
   arms.forEach((arm,i)=>{
    raise(q,'petal'+i,arm,20*hold(u,.5+.012*i,.55+.012*i,.64,.7)+4*hump(u,.7,.75))
    raise(q,'blade'+i,arm,1.2*wave(u,.1,2))
   })
   q.move('lamp',0,-.7*hold(u,.53,.57,.63,.68))
   for(const s of sides)q.turn('pod'+(s+2),0,0,s*(9*hump(u,.55+.02*s,.63+.02*s)+3*hump(u,.63+.02*s,.67+.02*s)))
   shed(q,u,[2,3,2,3,2])
  }],
  // The rotor leans into the flight and drags the case behind it.
  walk:[2,(q,u)=>{
   q.move('heart',0,.6*wave(u,0,2))
   q.turn('heart',-13+1.2*bob(u,.1,2),0,3*bob(u))
   q.turn('case',7+2*bob(u,-.1,2),0,-4*bob(u,-.14))
   q.turn('swash',-6,0,3*bob(u,.12))
   arms.forEach((arm,i)=>{
    raise(q,'petal'+i,arm,5+3*bob(u,i*.23,2))
    raise(q,'blade'+i,arm,2.5)
   })
   for(const s of sides)q.turn('pod'+(s+2),0,0,s*(4+2*bob(u,.25+.1*s,2)))
   shed(q,u,[1,2,1,2,2],{trail:9})
  }],
  // The rotor loads up, the shutters and the bud open, and the lowered lamp sweeps the aisle.
  beacon:[2.4,(q,u)=>{
   const dip=hold(u,0,.11,.13,.27),lift=hold(u,.15,.34,.7,.95)
   const open=smooth((u-.2)/.12)*(1-drop((u-.75)/.1))
   const ray=hold(u,.37,.45,.7,.77)
   q.move('heart',0,-2.4*dip+4*lift)
   q.turn('heart',-3*dip+2*lift,0,2*sin(TAU*(u-.3)*1.5)*lift)
   q.turn('case',5*dip-3*hump(u,.2,.45)-2*hump(u,.84,.98),0,-2.5*sin(TAU*(u-.36)*1.5)*lift)
   q.turn('swash',-4*dip,0,0)
   for(const s of sides)
    q.turn('pod'+(s+2),0,0,s*(72*open+9*hump(u,.27,.4)-5*hump(u,.36,.46)+9*hump(u,.85,.92)+3*hump(u,.92,.97)))
   arms.forEach((arm,i)=>{
    const wide=smooth((u-.25-.015*i)/.1)*(1-smooth((u-.74-.01*i)/.1))
    raise(q,'petal'+i,arm,78*wide+7*hump(u,.32+.015*i,.44)+5*hump(u,.85,.92))
    raise(q,'blade'+i,arm,5*hold(u,.06,.16,.3,.5)+2*lift-2.5*hump(u,.72,.9))
   })
   q.move('lamp',0,-2.2*smooth((u-.3)/.1)*(1-smooth((u-.73)/.09)))
   // Half a turn sweeps both long beams around the aisle. The lamp winds back inside the closed bud.
   q.turn('lamp',0,180*sweep((u-.36)/.42)-180*smooth((u-.86)/.13))
   const swell=1+.25*ray
   q.size('lamp',swell,swell,swell)
   const parked=1-smooth((u-.2)/.06)*(1-smooth((u-.86)/.08)),out=hold(u,.28,.33,.79,.84)
   arms.forEach(([x,z],i)=>{
    const {y,long}=beams[i],start=long?5.5:3.5
    const reach=parked+(long?1.12+.06*sin(TAU*u*9):.85-.08*sin(TAU*u*9))*ray,thick=parked+.8*ray
    q.move('ray'+i,x*start*out,(8-y)*out,z*start*out)
    q.size('ray'+i,x?reach:thick,thick,x?thick:reach)
   })
   shed(q,u,[1,2,1,2,2],{wide:1+.7*lift,up:2.4*dip})
  }],
  // The case is knocked back under the mast and the shutters clap.
  hit:(q,u)=>{
   const k=recoil(u),late=recoil(max(0,u-.12)/.88)
   q.turn('heart',7*k,0,6*k)
   q.move('heart',0,-1.2*k,1.4*k)
   q.turn('case',9*late,0,-10*late)
   q.turn('swash',-3*k,0,2*k)
   for(const s of sides)q.turn('pod'+(s+2),0,0,s*(20*hump(u,.05,.5)+6*hump(u,.5,.8)))
   arms.forEach((arm,i)=>{
    raise(q,'petal'+i,arm,16*hump(u,.08+.03*i,.6+.03*i))
    raise(q,'blade'+i,arm,-4*k)
   })
   shed(q,.05*hump(u,0,1),[1,2,1,2,2],{wide:1+.25*hump(u,0,1),up:1.2*max(0,k)})
   motes.forEach((_,i)=>{const w=1-.2*hump(u,0,.8);q.size('mote'+i,w,w,w)})
  }
 },
 death:[2,'The rotor coughs and slows. The lantern drops faster and faster, tips onto a shutter, and the blade that meets the floor bends under it.',(p,u)=>{
  const cough=sin(TAU*8*u)*(1-smooth((u-.06)/.24)),fall=drop((u-.01)/.39)
  const lean=drop(u/.4),topple=drop((u-.4)/.15)
  const knock=bounce(u,.62,.07),rest=(1-smooth((u-.55)/.25))*smooth((u-.52)/.03)
  // The light is drawn back into the case before the fall.
  motes.forEach((m,i)=>{
   const [x,y,z]=path(m,m.t),v=smooth((u-.01*i)/.12)
   p.move('mote'+i,-x*smooth(v*1.6),(19-y)*v*v,-z*smooth(v*1.6))
  })
  p.turn('rotor',0,360*(1-(1-min(1,u/.43))**1.5)+5*cough)
  p.turn('heart',6*lean*(1-topple),-14*lean,-34*lean-36*topple+7*knock+4*cough)
  p.turn('case',-6*lean*(1-topple),0,12*hump(u,.1,.5)-5*sin(TAU*4*(u-.55))*rest-5*cough)
  p.turn('swash',0,0,-8*topple)
  const bent=smooth((u-.51)/.05)
  arms.forEach((arm,i)=>{
   raise(p,'blade'+i,arm,i===2?8*bent:-4*smooth((u-.3)/.3)+4*sin(TAU*5*(u-.55))*rest)
   if(i===2)raise(p,'tip',arm,11*bent)
   // The lowest petal drops open and swings, the others only go slack.
   const sag=smooth((u-.43-.02*i)/.14)
   raise(p,'petal'+i,arm,[0,14,62,18][i]*sag+(i===2?10:3)*sin(TAU*3.4*(u-.57))*rest)
  })
  p.turn('pod1',0,0,-10*hump(u,.15,.42))
  p.turn('pod3',0,0,22*hump(u,.2,.52))
  p.land(fall)
  p.move('heart',0,1.3*knock)
 }]
}
