import {kart,name,sides,turn,finish,wheels,shock,effects} from './kit.mjs'
import {steel,plum,coat,stone,light,horn,patch} from '../finish.mjs'
const {sin,cos,abs,min,PI}=Math

// Halo Roadster: a long grand tourer with sweeping fenders, side pipes and a boat tail. The
// halo is a heavy ring on a hinge behind the seat, so it nods a little later than the frame.
const k=kart('halo_roadster','A long basalt grand tourer with the engine fan turning on its hood. Steel pipes run along the flanks between sweeping fenders, and a banded halo with ivory studs stands behind the open seat.',
 'Roadsters copy the halo beacons that float over the shrine paths. Drivers say the ring slows the wind at their backs on the long straight.',
 {center:13,span:66,collision:{width:1.6,height:1},seat:[0,.4,-.25],wheels:{front:[11.5,5.5,-15,5.5,3],rear:[11.5,5.5,13.5,5.5,3]}})
const {bone}=k
const round=v=>+v.toFixed(3)
const skin=(part,paint)=>finish('halo_roadster_'+part,paint)

// Paint ----------------------------------------------------------------------
// Fender sheet: a rolled lip along the outer edges and worn patches between them.
skin('fender',(side,x,y,w,h)=>{
 if(side===5)return plum[x===0||x===w-1?1:0]
 if(side<4)return coat[y===0?3:0]
 if(x===0||x===w-1)return coat[3]
 return coat[patch(x,y,side,2,3)<.3||x===1&&y%4===2?1:2]
})
// Door skin: a belt line under the coaming, two shut lines and a steel handle.
skin('door',(side,x,y,w,h)=>{
 if(side>3)return coat[1]
 if(y===0)return coat[3]
 if(y===h-1)return stone[1]
 if(side%2)return coat[1]
 if(x===2||x===w-3)return coat[0]
 if(y===2&&abs(x+.5-w/2)<1.5)return steel[x<w/2?5:4]
 return y===h-2?coat[0]:coat[patch(x,y,side)<.25?1:2]
})
// Louvered hood side: three short rows of slots pressed into the enamel.
skin('louver',(side,x,y,w,h)=>{
 if(side%2||side>3)return coat[side===4?3:1]
 if(x===0||x===w-1||y===0)return coat[y===0?3:2]
 return y%2?stone[0]:coat[3]
})
// Bonnet sheet in basalt with a violet pinstripe one texel inside the rim.
skin('deck',(side,x,y,w,h)=>{
 if(side<4)return stone[y===0?6:y===h-1?2:4]
 const e=min(x,y,w-1-x,h-1-y),n=patch(x,y,side,2,3)
 return e===0?stone[x+y<(w+h)/2?6:3]:e===1&&w>4?coat[1]:stone[n<.25?3:n>.85?5:4]
})
// Radiator core: dark slats with the engine glowing low between them.
skin('grille',(side,x,y,w,h)=>{
 if(side!==1)return steel[1]
 if(x%2)return steel[y===0?4:y>h-3?1:3]
 return y>h-3?light[2]:stone[y<2?0:1]
})
// Headlight lens: a glowing ring around a square pupil, like the eyes of the shrine.
skin('lens',(side,x,y,w,h)=>{
 if(side!==1)return steel[side===4?5:2]
 if(min(x,y,w-1-x,h-1-y))return x+y===2?light[7]:'080411'
 return light[y===0?6:y===h-1?3:x?4:5]
})
// Diamond quilting with steel buttons in the crossings.
skin('quilt',(side,x,y,w,h)=>{
 if(min(x,y,w-1-x,h-1-y)===0)return plum[side<4&&y===0||x===0?3:0]
 const a=(x+y)%4,b=(x-y+64)%4
 if(a===1&&b===1)return steel[4]
 return a===1||b===1?plum[0]:plum[a===2?3:2]
})
// Instrument panel: three round gauges in a steel fascia. Only the driver sees it.
skin('dash',(side,x,y,w,h)=>{
 if(side!==3)return stone[y===0?6:3]
 if(min(x,y,w-1-x,h-1-y)===0)return steel[y===0?4:2]
 const u=x%4,v=y-1
 return v<2&&u!==0?u===2&&v===0?light[6]:u===2?light[3]:stone[0]:steel[1]
})
// A low pane with a steel frame and two slanted reflections.
skin('glass',(side,x,y,w,h)=>{
 if(side!==1&&side!==3||min(x,y,w-1-x,h-1-y)===0)return steel[y===0?4:3]
 const n=(x+y)%6
 return n===1?coat[3]:n===2?coat[1]:plum[0]
})
// Running board: ribbed rubber with a steel edge.
skin('board',(side,x,y,w,h)=>{
 if(side<4)return steel[y===0?4:2]
 return x===0||x===w-1?steel[4]:y%2?stone[1]:stone[4]
})
// Engine bay behind the louvers: a row of hot cylinders between dark ribs.
skin('bay',(side,x,y,w,h)=>y===0||y===h-1?stone[1]:x%3===0?steel[y===1?2:0]:light[y===1?7:y===h-2?2:6-y])
// Hood strap with a steel buckle on the flank.
skin('strap',(side,x,y,w,h)=>side!==4&&side!==1&&side!==3&&(y===1||y===2)?steel[y===1?5:3]:plum[(x+y)%3===0?1:2])
// Halo: basalt bands that glow on the inside of the ring, held by bolted violet clasps.
skin('band',(side,x,y,w,h)=>side===5||y&&side!==4?light[side===5?5:3]:stone[side===4&&y?4:6])
skin('clasp',(side,x,y,w,h)=>{
 if(side%2&&x===1&&y===1)return steel[5]
 return coat[y===0?3:y===h-1?0:side%2&&x!==1?2:1]
})

// Frame ----------------------------------------------------------------------
bone('root',null,0,0,0)
const body=bone('body','root',0,6,0)
body(0,3.5,-1,9,2,53,'plate')
body(0,3.4,-28.2,11,2,1,'steel')
for(const s of sides)body(turn(s*8.6,3.4,-27.3,7,2,1,'steel',[0,-s*20,0]))

// Radiator: two slatted panels meet in a prow under a rounded steel shell.
const nose=[body(0,4.6,-26.2,1,12,1,'steel'),body(0,16.4,-24.6,4,2,4,'steel'),body(0,18.4,-24.6,1,2,1,'crystal')]
for(const s of sides)nose.push(
 body(turn(s*2.4,5,-24.6,5,11,2,'halo_roadster_grille',[0,-s*14,0])),
 body(s*5,4.5,-24,1,11,3,'steel'),
 body(turn(s*3.7,15,-24.2,4,2,3,'steel',[0,0,s*45])))

// Hood ------------------------------------------------------------------------
// The core hides the item launcher. The sheets around it widen toward the cockpit.
const taper=7,half=z=>4.4+(z+24)*.123
const hood=body(0,5.5,-15.5,8,11,16,'plate'),sheets=[]
for(const s of sides){
 body(turn(s*round(half(-15.5)-.5),6,-15.5,1,10,16,'enamel',[0,s*taper,0]))
 sheets.push(
  body(turn(s*round(half(-12.7)-2.3),15.9,-12.7,5,1,11,'halo_roadster_deck',[0,s*taper,s*10])),
  body(turn(s*round(half(-21)-.7),15.65,-21,2,1,6,'halo_roadster_deck',[0,s*taper,s*10])))
 // Engine bay and louvered flap
 body(turn(s*round(half(-9)-.25),10,-9,1,6,7,'halo_roadster_bay',[0,s*taper,0]))
 // The flap turns on one bolt at its front corner, so it stays clear of the fender beside it.
 const plane=z=>round(half(z)+1)
 const flap=bone('flap_'+name(s),'body',s*plane(-12),15,-12)
 flap(turn(s*plane(-8.5),10,-8.5,1,6,8,'halo_roadster_louver',[0,s*taper,0]))
 flap(s*(plane(-12)+.3),14,-12,1,2,2,'steel')
 body(turn(s*round(half(-17)),11.5,-17,1,5,1,'halo_roadster_strap',[0,s*taper,0]))
}
body(0,16.9,-17,9,1,1,'halo_roadster_strap')
// The launcher shaft under the hatch
sheets.push(body(0,16,-20.5,5,1,4,'bore'))
// Fan ring
body(0,16.4,-11.5,6,1,6,'bore')
for(let i=0;i<8;i++){
 const a=i*PI/4
 body(turn(round(4.2*sin(a)),16.6,round(-11.5+4.2*cos(a)),4,2,1,'steel',[0,i*45%180,0]))
}
const fan=bone('rotor','body',0,17,-11.5)
fan(0,17,-11.5,2,2,2,'enamel')
for(const a of [45,-45])fan(turn(0,17.4,-11.5,6,1,2,'blade',[0,a,0]))
fan(0,18.6,-11.5,1,1,1,'crystal')

// Headlights on a cross bar
body(0,11.5,-23.6,16,1,1,'pipe')
for(const s of sides){
 body(s*7.5,9,-25,4,6,3,'steel')
 body(s*7.5,10,-25,6,4,2,'steel')
 body(s*7.5,10,-26.4,4,4,1,'halo_roadster_lens')
}

// Wheels and fenders --------------------------------------------------------------
// The fenders ride on the axles, so they hug the tires while the frame works above them. Each
// sheet gives its middle, length and tilt.
const axles=wheels(k,{bar:null})
axles.f(0,4.5,-15,16,2,2,'pipe')
axles.r(0,4.5,13.5,17,2,2,'pipe')
const sheet=(add,s,y,z,length,tilt)=>add(turn(s*11.5,y-1,z,4,2,length,'halo_roadster_fender',[tilt,0,0]))
for(const s of sides){
 sheet(axles.f,s,13.2,-15.2,7,0)
 sheet(axles.f,s,11.2,-20.5,6,45)
 sheet(axles.f,s,11.75,-8.9,7,-26)
 sheet(axles.f,s,8,-3.6,7,-45)
 sheet(axles.r,s,6.3,4.8,5,72)
 sheet(axles.r,s,10.85,7.85,7,45)
 sheet(axles.r,s,13.2,13.5,7,0)
 sheet(axles.r,s,10.85,19.15,7,-45)
 for(const [add,z,x,ahead] of [[axles.f,-15,6.3,3.2],[axles.r,13.5,6.5,3.7]]){
  // One stay beside the spring carries the fender, clear of a steered wheel.
  add(s*7.7,5.5,z-ahead,1,7,1,'steel')
  add(s*8.4,11.7,z-ahead,3,1,2,'rock')
  // Spring between its perch on the axle and its seat on the frame
  add(s*(x+0),4.2,z-1.5,3,3,6,'rock')
  body(s*(x-.5),12.3,z,3,1,3,'rock')
  shock(k,(z<0?'f':'r')+name(s),s*x,5.6,z,7)
 }
 body(s*10.5,4.5,.5,6,1,9,'halo_roadster_board')
}

// Cockpit ------------------------------------------------------------------------
body(0,5.5,-6,13,11,4,'enamel')
body(0,16.3,-5.8,12,1,5,'halo_roadster_deck')
body(0,11.4,-3.7,11,5,1,'halo_roadster_dash')
body(turn(0,16.8,-5.6,11,4,1,'halo_roadster_glass',[-32,0,0]))
for(const s of sides){
 body(s*6,5.5,3,2,7,14,'halo_roadster_door')
 body(s*6,12.4,3,2,1,14,'seat')
}
body(0,5.5,4,8,2,8,'halo_roadster_quilt')
const back=body(0,7.5,9,10,11,2,'halo_roadster_quilt')
body(0,16.5,7.3,8,3,2,'seat')
for(const s of sides)body(turn(s*5,8,7.4,1,8,4,'seat',[0,-s*20,0]))
body(0,11.6,-2.6,1,1,3,'pipe')
const helm=bone('helm','body',0,12,-1.2)
for(const y of [9,14])helm(0,y,-1.2,4,1,1,'rock')
for(const s of sides)helm(s*2.5,10,-1.2,1,4,1,'rock')
helm(0,11.5,-1.2,4,1,1,'steel')
helm(0,11,-1.4,2,2,1,'crystal')

// Side pipes -----------------------------------------------------------------------
for(const s of sides){
 const pipe=bone('pipe_'+name(s),'body',s*7,8,-5)
 for(const z of [-6,-3.6])pipe(turn(s*6.6,7.8,z,4,2,2,'pipe',[0,0,s*48]))
 pipe(s*7.2,6.4,-1.5,2,2,11,'pipe')
 pipe(s*7.2,6.1,4,3,3,2,'steel')
}

// Tail ---------------------------------------------------------------------------------
const tail=body(0,5.5,17.2,10,7,15,'plate')
body(0,5.5,11.5,13,9,4,'enamel')
const mouth=body(0,6.5,24.6,6,5,1,'bore')
for(const s of sides){
 body(turn(s*6,5.5,17.5,1,7,14,'enamel',[0,-s*6,0]))
 body(s*5.5,7.5,24.4,1,3,1,'pink')
 body(s*3.5,6.5,25,1,5,2,'steel')
 for(const y of [6.3,11.7])body(turn(s*3.3,y-.5,25,2,1,2,'steel',[0,0,s*(y>9?45:-45)]))
 const lid=bone('lid_'+name(s),'body',s*5.8,13,19)
 lid(turn(s*3.3,12.8,20,5,1,9,'halo_roadster_deck',[-7,0,s*8]))
}
for(const y of [5.5,11.5])body(0,y,25,6,1,2,'steel')
body(turn(0,13.3,19.5,1,1,10,'steel',[-7,0,0]))

// Halo ------------------------------------------------------------------------------------
for(const s of sides)body(s*2.5,14.5,12.5,1,3,3,'steel')
const halo=bone('halo','body',0,16.5,12.5)
halo(0,16,12.5,6,1,1,'pipe')
const R=7,mid=24.4
for(let i=0;i<16;i++){
 const a=i*PI/8,at=r=>[round(r*sin(a)),round(mid+r*cos(a))],tilt=[0,0,i*22.5]
 const [x,y]=at(R),[u,v]=at(R+1.4)
 if(i%2){halo(turn(x,y-1,12.5,4,2,2,'halo_roadster_band',tilt));continue}
 halo(turn(x,y-1.5,12.5,3,3,3,'halo_roadster_clasp',tilt))
 if(i<5||i>11)halo(turn(u,v-1,12.5,1,2,1,'ivory',tilt))
}

// Hidden parts ------------------------------------------------------------------------------
effects(k,{booster:[0,9,23],nitro:[2.5,10,19],hatch:[0,16.8,-20.5,6,4],orb:[0,12,-20.5],orbSize:3,flag:[-3.5,8.5,9],mast:10,puff:[-8,6.3,5],rear:[11.5,5.5,13.5],
 rod:true,nitroRise:7.5,nitroReach:7,hatchSwing:-98})
for(const c of [hood,tail,mouth,back,...nose,...sheets])k.mark(c)
k.feel={roll:.7,dive:.9,squat:1.1,hop:.8,lock:14,rate:3.4,freq:1.5}
k.loose={halo:{arm:[0,8,0],stiff:1.4,damp:.3,limit:9,gain:.7}}

// Motion ----------------------------------------------------------------------------------------
// Everything that is hinged on this car is heavy sheet metal. It is thrown open fast, falls shut
// with a bang and bounces once.
const slam=(m,from,top,to,angle)=>m.key(m.t,[[from,0],[top,angle,'out'],[to,0,'in'],[to+.1,angle*.28,'out'],[to+.2,0,'in']])
// The flaps lean out a little as they rise, along the taper of the hood.
const flap=(m,s,angle)=>m.add('flap_'+name(s),'rotation',[angle,.12*s*angle,0])
const flaps=(m,angle)=>m.lr(s=>flap(m,s,angle))
const lids=(m,angle)=>m.lr((s,n)=>m.add('lid_'+n,'rotation',[0,0,s*angle]))
const shake=(m,size)=>m.lr((s,n)=>{
 const a=m.tau*5*m.t+s
 m.add('pipe_'+n,'position',[0,.25*size*m.sin(a),.4*size])
 m.add('pipe_'+n,'rotation',[1.1*size*m.sin(a+1.3),0,0])
})
// The halo is too heavy to keep up with a push: it leans back and swings home when the push ends.
const nod=(m,keys)=>m.add('halo','rotation',[m.key(m.t,keys),0,0])
// A long car slides less far on its springs than the shared clips ask for.
const brace=(m,z,a,b,c,d)=>m.sprung({z:z*m.hold(m.t,a,b,c,d)})
const acts={
 start(m){
  // The pipes kick with each rev and the flaps lift on the pressure in the engine bay.
  const rev=[0,1,2].map(i=>(1+.4*i)*m.hold(m.t,.2+.6*i,.3+.6*i,.46+.6*i,.74+.6*i))
  shake(m,rev[0]+rev[1]+rev[2])
  flaps(m,[0,1,2].reduce((n,i)=>n+slam(m,.22+.6*i,.36+.6*i,.56+.6*i,12+8*i),0)+slam(m,2,2.1,2.2,16))
  m.sprung({roll:m.f.roll*(rev[0]+rev[1]+rev[2])})
  nod(m,[[1.95,0],[2.12,-9,'out'],[2.4,0]])
 },
 boost(m){
  const {t}=m,open=m.key(t,[[0,0],[.16,84,'out'],[.3,68],[1.3,70],[1.4,76],[1.54,0,'in'],[1.62,12,'out'],[1.72,0,'in']])
  flaps(m,open+2.5*m.sin(m.tau*5*t)*m.hold(t,.3,.4,1.2,1.3))
  shake(m,.7*m.hold(t,.2,.3,1.1,1.3))
  nod(m,[[.18,0],[.42,-15,'out'],[.62,-9],[1.14,-10],[1.42,6],[1.62,-2],[1.8,0]])
  brace(m,.4,1.18,1.38,1.42,1.76)
 },
 nitro(m){
  // The rear lids clear the way before the canisters climb. The flaps go wide with stage two.
  const {t}=m
  lids(m,m.key(t,[[.02,0],[.28,107,'out'],[.4,102],[2.36,102],[2.42,105],[2.58,0,'in'],[2.64,9,'out'],[2.7,0,'in']]))
  flaps(m,m.key(t,[[.08,0],[.22,54,'out'],[.34,40],[.8,42],[.92,98,'out'],[1.04,80],[2,82],[2.12,88],[2.28,0,'in'],[2.37,14,'out'],[2.48,0,'in']])
   +2.5*m.sin(m.tau*5*t)*m.hold(t,1,1.1,1.8,2))
  shake(m,.6*m.hold(t,.2,.3,1.8,2.1)+.5*m.hold(t,.86,.95,1.8,2))
  nod(m,[[.18,0],[.42,-13,'out'],[.6,-8],[.86,-8],[1.06,-17,'out'],[1.26,-11],[1.92,-12],[2.24,7],[2.46,-2],[2.7,0]])
  brace(m,.5,1.98,2.2,2.26,2.65)
 },
 spin(m){
  m.steer(.65*m.sin(m.PI*m.clamp(m.t/1.25)))
  flaps(m,slam(m,1.16,1.26,1.42,16))
 },
 hit(m){
  m.steer(-.3*m.sin(m.tau*1.7*m.t)*m.hold(m.t,.02,.16,.74,.86))
  flaps(m,slam(m,.08,.34,.86,38)+slam(m,1,1.08,1.2,8))
  lids(m,slam(m,.12,.4,.88,34))
 },
 slip(m){
  // Half the counter-steer is enough for a car this long.
  m.steer(.5*m.clamp(1.3*m.sin(m.tau*1.25*m.t)*m.exp(-1.5*m.t)*m.end(.4),-1,1))
 },
 bump(m){
  brace(m,1.1,0,.09,.13,.42)
  flaps(m,slam(m,.02,.13,.3,40))
  lids(m,slam(m,.04,.16,.34,18))
 },
 ramp_jump(m){
  flaps(m,slam(m,.22,.6,1.12,26))
  lids(m,slam(m,.26,.64,1.14,20))
 },
 respawn(m){
  // The wind of the fall holds every lid up until the wheels touch the ground.
  const fall=m.key(m.t,[[.46,1],[.57,0,'in']])
  flaps(m,30*fall+slam(m,.57,.68,.84,12)+slam(m,.98,1.05,1.15,6))
  lids(m,24*fall+slam(m,.59,.7,.86,9))
 },
 showoff(m){
  // One flap per side hop, then the whole car opens up for a bow.
  const {t}=m,last=m.key(t,[[2.1,0],[2.26,1.12,'out'],[2.36,1],[2.46,1],[2.62,0,'in'],[2.66,.1,'out'],[2.7,0,'in']])
  flaps(m,slam(m,.6,.72,.88,20)+72*last)
  lids(m,60*last)
  m.lr(s=>flap(m,s,m.key(t,s>0?[[.92,0],[1.1,78,'out'],[1.34,70],[1.5,0,'in'],[1.58,12,'out'],[1.66,0,'in']]:[[1.62,0],[1.8,78,'out'],[1.98,70],[2.12,0,'in']])))
 },
 finish(m){
  // The halo tips back like a hat, which also clears the air for the flag, and drops home.
  nod(m,[[0,0],[.12,4],[.36,-36,'out'],[.52,-27],[2.16,-27],[2.28,-31],[2.5,3,'in'],[2.6,-2,'out'],[2.7,0]])
  flaps(m,slam(m,1.1,1.18,1.3,10)+slam(m,1.62,1.7,1.84,14))
 },
 item(m){
  // The orb clears the radiator mascot. The shot rattles the flaps.
  if(m.t<.92)m.add('orb','position',[0,2.8*m.smooth((m.t-.18)/.24),-.7*m.hold(m.t,.42,.54,.54,.62)])
  flaps(m,slam(m,.57,.66,.82,18))
 }
}
k.motion=m=>acts[m.clip]?.(m)
