import {kart,sides,name,turn,finish,wheels,shock,helm,fan,port,effects} from './kit.mjs'
import {frame} from './motion.mjs'
import {boneMatrices} from '../rig.mjs'
import {steel,coat,plum,stone,light,patch} from '../finish.mjs'

// Geode Buggy: a rock crawler that carries two split geodes between its wheels. Long springs
// stand in open towers, the spare tire on the hood is the launch tube and the V-twin
// behind the seat is left uncovered.
const k=kart('geode_buggy','A tall basalt buggy on four big tread wheels. Long springs carry the open bucket seat, split geodes ride in the side racks and a fan turns on the rear deck.',
 'Buggies were built to haul geodes up from the lower terraces. Racing started when two drivers took the long way home at the same time.',
 {center:12,span:60,collision:{width:1.6,height:1.2},seat:[0,.5,-.2],wheels:{front:[13,6,-14,6,5],rear:[13,6,14,6,5]}})
const {bone}=k,part=id=>k.bones.find(b=>b.name===id).cubes

// Paints -------------------------------------------------------------------
const along=(x,y,w,h)=>w>=h?Math.min(x,w-1-x):Math.min(y,h-1-y)
// A sawn geode: rough basalt outside, agate courses on the cut that end in crystal.
finish('geode_buggy_rind',(side,x,y,w,h)=>{
 if(side===0||side===2)return [stone[5],stone[2],plum[3],light[1],light[3]][Math.min(4,along(x,y,w,h))]
 const n=patch(x,y,side,2,2)
 return stone[n<.25?2:n>.7?6:4]
})
// The heart of the geode: facets around a bright middle.
finish('geode_buggy_heart',(side,x,y,w,h)=>{
 if(side!==0&&side!==2)return light[1]
 const X=x+.5-w/2,Y=y+.5-h/2,r=Math.max(Math.abs(X),Math.abs(Y))
 if(r<1)return light[7]
 return light[(r>w/2-1?2:4)+(X+Y<0?1:0)+(X*Y>0?1:0)]
})
// A tire lying flat, so its sidewall is on top and the tread runs around the edge.
finish('geode_buggy_spare',(side,x,y,w,h)=>{
 if(side<4)return stone[y===0?5:x%2?1:4]
 return [stone[4],stone[6],stone[2],stone[0]][Math.min(3,along(x,y,w,h))]
})
// Steel cable wound on the winch.
finish('geode_buggy_cable',(side,x,y,w,h)=>x===0||x===w-1?steel[y===0?5:3]:plum[(x%2?2:0)+(y===0?1:0)])
// Cooling fins around a cylinder.
finish('geode_buggy_fins',(side,x,y,w,h)=>{
 if(side>=4)return steel[3]
 return y%2?stone[1]:steel[x===0?5:x===w-1?2:4]
})
// Rubber flap: a clamped upper edge and pressed ribs.
finish('geode_buggy_flap',(side,x,y,w,h)=>{
 if(side!==1&&side!==3)return stone[4]
 if(y===0)return steel[x%2?4:2]
 if(y===h-1)return stone[1]
 return stone[x===0||x===w-1?5:x%2?2:4]
})

// Frame --------------------------------------------------------------------
bone('root',null,0,0,0)
const body=bone('body','root',0,7,0)
body(0,4,0,10,3,16,'plate')
body(0,3.5,0,8,1,14,'steel')
body(0,4,-8.5,10,8,2,'plate')
body(0,4,9,10,6,3,'plate')
// Seat with bolsters. The flag folds into its back and leaves through the cap.
body(0,7,4,8,2,6,'seat')
const back=body(0,9,8,9,9,2,'seat'),cap=body(0,18,8,7,1,2,'trim')
for(const s of sides)body(s*4.5,8,6.5,1,7,5,'enamel')
// Nose with the headlight eye, and a narrow hood that leaves the springs in the open.
body(0,8,-18.5,10,5,3,'enamel')
body(0,9,-12.5,8,4,9,'enamel')
body(0,9,-20.5,8,4,1,'lamp')
body(0,13,-20.5,10,1,3,'steel')
body(0,8,-20.5,10,1,2,'steel')
for(const s of sides)body(s*4.5,9,-20.5,1,4,2,'steel')
// Dashboard and steering column.
body(0,11,-7.5,10,3,3,'plate')
body(0,12.5,-5.5,1,1,2,'steel')
helm(k,13,-4.5)
// The spare tire on the hood hides the launch tube.
const well=body(0,10.5,-14,4,5,4,'bore'),spare=[
 body(0,13,-14,9,3,5,'geode_buggy_spare'),body(0,12.5,-14,5,3,9,'geode_buggy_spare'),
 body(turn(0,13,-14,9,2,5,'geode_buggy_spare',[0,45,0])),body(turn(0,13,-14,5,2,9,'geode_buggy_spare',[0,45,0]))
]
// Bull bar on the front of the frame, with the winch in its gap and a skid plate below.
body(0,6,-19.5,8,2,5,'rock')
body(turn(0,4.5,-18.5,9,1,5,'steel',[-25,0,0]))
for(const s of sides){
 body(s*5.5,5,-22.5,1,8,1,'rock')
 body(s*6,5,-22,3,2,3,'plate')
}
body(0,13,-22.5,12,1,1,'rock')
body(0,5,-22,8,3,3,'geode_buggy_cable')
// The cable leaves through a fairlead, far enough ahead for the hook to swing.
body(0,6.5,-24.5,3,2,2,'steel')
const hook=bone('hook','body',0,7,-25.5)
hook(0,4.5,-25.5,1,3,1,'pipe')
hook(0,3.5,-25.5,2,1,1,'steel')
hook(.5,4.5,-25.75,1,1,1,'steel')

// Side racks ---------------------------------------------------------------
const lockers=[]
for(const s of sides){
 body(s*8.5,5,0,7,1,8,'rock')
 // The lid is hinged along the geode, so a canister can rise past it.
 const lid=bone('lid_'+name(s),'body',s*10,13,0)
 lockers.push(body(s*8,6,0,4,6,9,'plate'),lid(s*8,12,0,4,1,9,'enamel'))
 // A split geode with its cut face outward.
 const x=s*11.5,y=8.5
 body(x,y-4.5,0,3,9,4,'geode_buggy_rind')
 body(x,y-2,0,3,4,9,'geode_buggy_rind')
 body(turn(x,y-4.5,0,2,9,4,'geode_buggy_rind',[45,0,0]))
 body(turn(x,y-2,0,2,4,9,'geode_buggy_rind',[45,0,0]))
 body(x+s*1.5,y-2.5,0,1,5,5,'geode_buggy_heart')
 body(turn(x+s*2,y-.5,-1,2,3,2,'crystal',[0,0,-s*30]))
 body(turn(x+s*2,y-2,1,3,2,1,'pink',[0,-s*20,0]))
}

// Engine -------------------------------------------------------------------
const block=body(0,9,15,8,5,10,'steel')
port(body,0,11.5,20,6,5)
const bore=part('body').findLast(c=>c.paint==='bore')
const motor=bone('motor','body',0,9,10.75)
for(const s of sides){
 motor(turn(s*3.1,11.95,10.75,4,4,3,'geode_buggy_fins',[0,0,s*25]))
 motor(turn(s*4.45,15.85,10.75,4,2,3,'enamel',[0,0,s*25]))
}
fan(bone('rotor','body',0,14.5,16),0,14,16,7)
for(const s of sides){
 body(s*4.5,8,17,1,9,4,'plate')
 body(s*5.5,16,18,3,1,5,'steel')
 body(s*5,13,19.5,2,2,1,'pink')
}
const exhaust=bone('exhaust','body',0,9,19)
for(const s of sides)exhaust(s*2,5.5,20,3,3,5,'pipe')
// The whip stands on a coil and bends once more at a collar.
const whip=bone('whip','body',5.5,16.5,19.5)
whip(5.5,16.5,19.5,2,2,2,'spring')
whip(5.5,18,19.5,1,4,1,'rock')
whip(5.5,22,19.5,2,1,2,'steel')
const tip=bone('whip_tip','whip',5.5,22.5,19.5)
tip(5.5,22.5,19.5,1,5,1,'steel')
tip(5.5,27.5,19.5,1,1,1,'pink')

// Suspension ---------------------------------------------------------------
const axles=wheels(k,{bar:null}),[wx,wy,wf]=k.wheels.front
for(const [end,z,front] of [['f',wf,true],['r',-wf,false]]){
 // The front bar is shorter, so a wheel on full lock turns past its end.
 axles[end](0,5,z,front?17:19,2,2,'steel')
 axles[end](0,3,z,4,4,4,'plate')
 for(const s of sides){
  const x=s*wx,hub=bone('arch_'+end+name(s),(front?'steer_':'hub_')+name(s),x,wy,z)
  hub(s*(wx-3.5),6,z,1,8,2,'rock')
  hub(x,13,z,6,1,6,'enamel')
  // The slopes start at the edges of the top plate, 45 degrees down on both sides.
  hub(turn(x,10.88,z-4.41,6,1,4,'enamel',[45,0,0]))
  if(front)hub(turn(x,10.88,z+4.41,6,1,4,'enamel',[-45,0,0]))
  else{
   hub(turn(x,10.17,z+5.12,6,1,6,'enamel',[-45,0,0]))
   bone('flap_'+name(s),'arch_r'+name(s),x,8.5,z+8)(x,2.5,z+8,5,6,1,'geode_buggy_flap')
  }
 }
}
for(const s of sides){
 // Towers with the spring in the open. Both ends sit half a unit deep in their seats.
 body(s*5.5,9,wf+2.5,3,5,1,'plate')
 body(s*5.5,14,wf+.5,3,1,5,'steel')
 axles.f(s*5.5,6.5,wf,3,1,3,'rock')
 axles.r(s*6,7,17,3,1,4,'rock')
 shock(k,'f'+name(s),s*5.5,6.5,wf,8)
 shock(k,'r'+name(s),s*6,6.5,17,10)
}
// Trailing arms swing in brackets on the frame and carry the rear axle.
const arms=[]
for(const s of sides){
 const x=s*5.5
 bone('arm_'+name(s),'body',x,5,6)(x,4,10,1,2,9,'steel')
 arms.push({id:'arm_'+name(s),axle:'axle_r',from:[x,5,6],to:[x,5,14]})
}

effects(k,{booster:[0,11.5,19],nitro:[8,9,0],hatch:[0,16,-14,5,5],orb:[0,11.5,-14],orbSize:3,flag:[-3.5,9.5,8],puff:[-2,6.5,21.5],rear:[wx,wy,-wf],
 rod:true,nitroOut:0,nitroRise:7.5,nitroReach:2.5,hatchSwing:-105})
part('hatch')[0].paint='enamel'
part('hatch').push({origin:[-1,16.5,-15],size:[2,1,2],paint:'steel'})
// A neck keeps the nozzle on its canister when it slides back.
for(const s of sides)part('nitro_tip_'+name(s)).push({origin:[s*8-.5,8.5,-1.5],size:[1,1,4],paint:'pipe'})
for(const c of [well,...spare,block,bore,back,cap,...lockers])k.mark(c)

// Motion -------------------------------------------------------------------
k.feel={roll:1,dive:1.1,squat:1.2,hop:1.2,lock:13,rate:3.6,freq:1.7}
k.loose={
 whip:{arm:[0,8,0],stiff:2.2,damp:.12,limit:20},
 whip_tip:{arm:[0,4,0],stiff:3.4,damp:.12,limit:22},
 hook:{arm:[0,-3,0],stiff:2,damp:.12,limit:14,gain:.6},
 ...Object.fromEntries(sides.map(s=>['flap_'+name(s),{arm:[0,-4,0],stiff:2.7,damp:.2,limit:8}]))
}
// The lids swing up along the geodes. A jolt makes them jump and fall shut with one small rebound.
const lids=(m,open)=>m.lr((s,n)=>m.add('lid_'+n,'rotation',[0,0,s*open]))
const jolt=({t,arc},at,open)=>open*(arc(t,at,.24)+.3*arc(t,at+.24,.16))
// The wind behind the kart lifts the mud flaps, which flutter in it.
const wind=(m,force)=>m.lr((s,n)=>m.add('flap_'+n,'rotation',[(24+4*m.sin(m.tau*4*m.t+s))*force,0,0]))
const own={
 start(m){
  // The V-twin shakes against its own torque and the pipes kick with every rev.
  const {t,hold,sin,tau}=m,revs=[0,1,2].map(i=>(1+.4*i)*hold(t,.2+.6*i,.3+.6*i,.46+.6*i,.74+.6*i))
  const rev=revs[0]+revs[1]+revs[2],launch=hold(t,1.95,2.06,2.14,2.4)
  m.sprung({roll:1.7*rev,y:-.5*launch,z:.6*launch})
  m.add('motor','rotation',[0,0,(2.5*sin(tau*5*t)-3)*rev])
  m.add('exhaust','position',[0,0,.9*rev+1.4*launch])
  lids(m,jolt(m,.26,10)+jolt(m,.86,17)+jolt(m,1.46,24)+jolt(m,1.98,34))
  wind(m,.7*launch)
 },
 boost(m){
  // The kick bottoms the rear out once before the frame rides on the thrust.
  const {t,hold}=m,kick=hold(t,.2,.3,.32,.56),push=hold(t,.22,.4,1.12,1.4)
  m.sprung({y:-.8*kick,z:.8*kick})
  m.add('exhaust','position',[0,0,1.4*push])
  lids(m,jolt(m,.26,30)+jolt(m,1.36,18))
  wind(m,push)
 },
 nitro(m){
  // The racks open before the canisters climb out and slam once they are back.
  const {t,hold}=m
  lids(m,m.key(t,[[.06,0],[.32,110],[.44,102],[2.3,102],[2.46,0,'in']])+11*m.arc(t,2.46,.2))
  wind(m,hold(t,.22,.4,.8,.9)*.8+1.15*hold(t,.84,1,1.9,2.2))
  m.add('exhaust','position',[0,0,1.4*hold(t,.22,.4,1.9,2.2)])
 },
 spin(m){
  // The turn throws the lids outward and lets them drop when the grip is back.
  lids(m,46*m.hold(m.t,.1,.34,.7,1.12)+jolt(m,1.2,14))
 },
 hit(m){
  const {t,hold}=m
  m.hang(1.1*hold(t,.12,.34,.7,.84))
  lids(m,96*hold(t,.14,.4,.62,.86)+jolt(m,.88,36))
 },
 slip(m){
  lids(m,jolt(m,.12,16)+jolt(m,.55,12)+jolt(m,.95,7))
 },
 bump(m){
  lids(m,jolt(m,.06,40))
 },
 ramp_jump(m){
  // Long travel: the wheels hang far below the frame and give all of it back on landing. The
  // splay presses a tire corner into the road, so the axles ride up a little.
  const {t,hold}=m
  m.hang(1.6*hold(t,.2,.42,.92,1.08)-.2*hold(t,1.08,1.14,1.2,1.4))
  lids(m,24*hold(t,.6,.8,.95,1.08)+jolt(m,1.12,40))
 },
 respawn(m){
  m.hang(1.4*(1-m.smooth((m.t-.44)/.11)))
  lids(m,jolt(m,.56,44)+jolt(m,1,20))
 },
 showoff(m){
  lids(m,jolt(m,.74,26)+jolt(m,1.44,34)+jolt(m,2.14,34))
 },
 finish(m){
  // The lids clap: up with each hop, shut when the wheels take the load.
  const {t,hold}=m
  lids(m,92*(hold(t,.7,.88,.98,1.13)+hold(t,1.22,1.4,1.5,1.65)))
 },
 item(m){
  // The frame leans on its front springs to aim, then the shot throws it back.
  const {t,hold}=m
  m.sprung({dip:2.6*hold(t,.2,.46,.54,.62),z:.9*hold(t,.56,.63,.67,.95),y:-.6*hold(t,.58,.68,.72,1.05)})
  lids(m,jolt(m,.6,24))
 }
}
const act=m=>own[m.clip]?.(m)
k.motion=m=>{
 act(m)
 // Every arm reaches for its axle from the bracket on the moving frame.
 const P=frame({...k,motion:act},m.clip,m.t,m.L,m.input),{position=[0,0,0],rotation=[0,0,0]}=P.body??{}
 const M=boneMatrices([{name:'body',pivot:[0,7,0]}],{body:{position,rotation,scale:[1,1,1]}}).body
 for(const {id,axle,from,to} of arms){
  const p=to.map((v,i)=>v+(P[axle]?.position[i]??0)-M[4*i+3]),q=[0,1,2].map(i=>M[i]*p[0]+M[4+i]*p[1]+M[8+i]*p[2])
  const [dy,dz]=[q[1]-from[1],q[2]-from[2]]
  m.set(id,'rotation',[Math.atan2(dy,Math.abs(dz))*180/Math.PI*Math.sign(dz),0,0])
 }
}
