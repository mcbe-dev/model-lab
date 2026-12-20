import {radians} from '../_build/sides.mjs'
import {hover} from './motion.mjs'
import {deaths as keeperDeaths} from './keepers.mjs'
import {deaths as machineDeaths} from './machines.mjs'
import {deaths as kartDeaths} from './karts.mjs'
const deaths={...keeperDeaths,...machineDeaths,...kartDeaths}

// Each custodian runs down once and keeps its final pose until the entity is removed.
const {sin,cos,PI,max,min,abs,exp}=Math
const clamp=t=>max(0,min(1,t))
const smooth=t=>{const v=clamp(t);return v*v*(3-2*v)}
const drop=t=>clamp(t)**2
const hold=(u,rise,peak,fall,end)=>smooth((u-rise)/(peak-rise))*(1-smooth((u-fall)/(end-fall)))
const bounce=(u,at,width)=>max(0,1-abs(u-at)/width)**2
// A damped shake that starts at full strength and dies away by the given time.
const shudder=(u,until,cycles,phase=0)=>sin(2*PI*cycles*u+phase)*(1-smooth(u/until))
const sides=[-1,1]

export const lengths={zenith_keeper:2.4,solstice_hart:2.2,escapement_crab:2,equinox_ray:2.4,vellum_hare:2,
 vigil_cantor:2.4,vesper_arbiter:2.4,aeon_spindle:2.4,brass_carillon:2.2,seraph_lens:2.2,archive_scribe:2.2,
 orrery_hound:2.2,sundial_tortoise:2.2,inkwell_owl:2.2,comet_moth:2.4,metronome_fox:2.2,lantern_jelly:2.4,
 gnomon_beetle:2,chart_ferret:2.2,brass_ibis:2.4,cog_hedgehog:2,
 ...Object.fromEntries(Object.entries(deaths).map(([id,[length]])=>[id,length]))}

// The collection README lists these beside each clip length.
export const summaries={
 zenith_keeper:'The halo winds down and the astrolabe loses its lift and clatters to the floor. The keeper sinks to the ground and bows.',
 solstice_hart:'The stag rears, its forelegs buckle and it rolls onto its flank.',
 escapement_crab:'The spring lets go with a shudder. The gear winds down, the legs splay flat and the pincers sag open.',
 equinox_ray:'The ray stalls, flutters down and drapes its fins on the floor.',
 vellum_hare:'The courier startles, drops the almanac and topples onto its side with its ears flopped.',
 vigil_cantor:'The censers swing loose and the three flames go out one by one. The crown winds down as the cantor sinks and slumps forward.',
 vesper_arbiter:'The beam tips, then crashes to one side as the pans swing free. The arbiter sinks and bows.',
 aeon_spindle:'The gimbal winds down like a spinning top. The spindle wobbles wider, sinks and falls onto its side.',
 brass_carillon:'The pipes slip in their sockets, the knees give way and the carillon falls on its face.',
 seraph_lens:'The pupil spins, the six shutters close over the lens and the reticle winds down as it drops onto its side.',
 archive_scribe:'The quill falls, the codex snaps shut and the scribe sinks and slumps over the closed book.',
 orrery_hound:'The hound yelps, its forelegs fold and it rolls onto its flank. The tail planet swings once and comes to rest.',
 sundial_tortoise:'The head and legs pull into the shell, the shell drops onto the floor and the gnomon tips over.',
 inkwell_owl:'The owl ruffles, its head droops and it topples sideways with one wing spread.',
 comet_moth:'The moth stalls, spirals down with failing wingbeats and lands flat with its wings spread.',
 metronome_fox:'The tail stops mid-beat and falls flat. The fox lies down on its side with its head on the floor.',
 lantern_jelly:'The bell shudders and sinks. The tendrils spread across the floor as the lantern settles onto them.',
 gnomon_beetle:'The beetle flips onto its back, kicks twice and curls its legs.',
 chart_ferret:'The ferret startles, drops onto its side and lets the tail fall. The rolled chart stays strapped to its back.',
 brass_ibis:'The brass legs fold beneath the ibis. It sits down and lays its neck along the floor.',
 cog_hedgehog:'The hedgehog curls into its cog shell and tips onto its side.',
 ...Object.fromEntries(Object.entries(deaths).map(([id,[,summary]])=>[id,summary]))
}

const corners=[-1,1].flatMap(x=>[-1,1].flatMap(y=>[-1,1].map(z=>[x,y,z])))
function turner(rotation){
 const [a,b,c]=radians(rotation)
 return ([x,y,z])=>{
  ;[y,z]=[cos(a)*y-sin(a)*z,sin(a)*y+cos(a)*z]
  ;[x,z]=[cos(b)*x+sin(b)*z,-sin(b)*x+cos(b)*z]
  return [x*cos(c)-y*sin(c),x*sin(c)+y*cos(c),z]
 }
}
// The same transform order as the offline renderer.
function lowest(bones,pose,include){
 const space={}
 let low=Infinity
 for(const b of bones){
  const {rotation=[0,0,0],position=[0,0,0]}=pose[b.name]??{}
  const turn=turner(rotation)
  space[b.name]=v=>{
   const w=turn(v.map((n,i)=>n-b.pivot[i])).map((n,i)=>n+b.pivot[i]+position[i])
   return b.parent?space[b.parent](w):w
  }
  if(!include(b.name))continue
  for(const cube of b.cubes){
   for(const corner of corners){
    const v=corner.map((k,i)=>k*(cube.size[i]/2+(cube.inflate??0)))
    const local=(cube.rotation?orientCube(cube.rotation,v):v).map((n,i)=>n+cube.origin[i]+cube.size[i]/2)
    low=min(low,space[b.name](local)[1])
   }
  }
 }
 return low
}
// Cube rotations follow the geometry file, so only the Y sign matches the animation file.
function orientCube(rotation,v){
 const [a,b,c]=rotation.map((n,i)=>n*(i===1?1:-1)*PI/180)
 let [x,y,z]=v
 ;[y,z]=[cos(a)*y-sin(a)*z,sin(a)*y+cos(a)*z]
 ;[x,z]=[cos(b)*x+sin(b)*z,-sin(b)*x+cos(b)*z]
 return [x*cos(c)-y*sin(c),x*sin(c)+y*cos(c),z]
}

function poser(p,base){
 const pose={}
 for(const [name,channels] of Object.entries(base))pose[name]={rotation:[...channels.rotation??[0,0,0]],position:[...channels.position??[0,0,0]]}
 const channel=(name,key)=>(pose[name]??={rotation:[0,0,0],position:[0,0,0]})[key]
 return {
  pose,
  // Pitch raises the front, yaw turns to the left of the geometry and roll raises the +X side.
  turn(name,pitch=0,yaw=0,roll=0){[-pitch,yaw,-roll].forEach((v,i)=>{channel(name,'rotation')[i]+=v})},
  move(name,x=0,y=0,z=0){[x,y,z].forEach((v,i)=>{channel(name,'position')[i]+=v})},
  // Lower a root so its lowest corner reaches the floor by the given weight.
  land(weight=1,root='heart'){
   const low=lowest(p.bones,pose,name=>name!=='staff'===(root==='heart'))
   channel(root,'position')[1]-=low*weight
  }
 }
}

const motions={
 zenith_keeper(p,u){
  const fall=smooth((u-.22)/.4),bow=smooth((u-.35)/.4)
  p.turn('heart',-6*hold(u,0,.1,.18,.3)-16*bow+3*bounce(u,.72,.08),0,4*shudder(u,.3,3))
  p.turn('mask',14*hold(u,0,.12,.2,.4)-26*bow)
  for(const s of sides){
   const r=s
   p.turn('arm'+(s+2),20*hold(u,0,.12,.2,.38)-18*bow,0,r*(16*hold(u,0,.12,.2,.38)-8*fall))
  }
  p.land(fall)
  const tumble=drop((u-.2)/.24)
  p.turn('staff',-20*tumble,30*tumble,62*tumble-6*bounce(u,.5,.07))
  p.land(tumble,'staff')
  p.move('staff',0,2.5*bounce(u,.5,.08),0)
 },
 solstice_hart(p,u){
  const rear=hold(u,0,.14,.2,.36),kneel=smooth((u-.2)/.24),roll=smooth((u-.42)/.3)
  p.turn('heart',10*rear-12*kneel+12*roll,0,84*roll-4*bounce(u,.74,.07))
  p.turn('mask',16*rear-10*kneel-18*smooth((u-.6)/.25),0,-14*smooth((u-.6)/.25))
  p.turn('tail',-20*roll)
  for(const s of sides)for(const a of [-1,1]){
   const front=a<0
   p.turn('leg'+(s+2)+(a+2),front?-38*kneel*(1-roll)+12*roll:14*kneel*(1-roll)-8*roll,0,s*(front?6:10)*roll)
  }
  p.land()
 },
 escapement_crab(p,u){
  const twitch=shudder(u,.32,5),splay=smooth((u-.25)/.3)
  p.turn('heart',-6*splay+2*bounce(u,.6,.06),0,5*twitch+7*splay)
  for(const s of sides){
   const r=s
   for(let i=0;i<3;i++){
    const lag=smooth((u-.22-i*.05)/.3)
    p.turn('leg'+(s+2)+i,4*twitch*(i-1),0,r*(10*twitch+36*lag))
   }
   p.turn('arm'+(s+2),10*hold(u,0,.1,.16,.3)+4*splay,r*10*splay,0)
   p.turn('claw'+(s+2),0,-r*(26*hold(u,0,.1,.18,.34)+14*splay),0)
  }
  p.land()
 },
 equinox_ray(p,u){
  const stall=hold(u,0,.14,.22,.4),sink=smooth((u-.18)/.5),flat=smooth((u-.55)/.25)
  const flutter=sin(2*PI*3*u)*(1-smooth((u-.1)/.6))
  p.turn('heart',16*stall-6*sink+6*flat,0,8*flutter*sink)
  for(const s of sides)for(let i=0;i<4;i++){
   const lag=sin(2*PI*3*u-i*.7)*(1-smooth((u-.1)/.6))
   p.turn('fin'+(s+2)+'_'+i,0,0,-s*(-12*lag/(i+1)+(6+2*i)*flat))
  }
  p.turn('tail',-8*stall+4*flat,10*sin(2*PI*2*u)*(1-flat))
  p.turn('tail_mid',0,-12*sin(2*PI*2*u-.8)*(1-flat)+6*flat)
  p.turn('tail_end',0,14*flat)
  p.land(sink)
 },
 vellum_hare(p,u){
  const start=hold(u,0,.1,.16,.3),topple=smooth((u-.26)/.3),flop=smooth((u-.5)/.28)
  p.turn('heart',8*start-6*topple,0,-82*topple+4*bounce(u,.58,.07))
  p.turn('mask',12*start-14*flop)
  for(const s of sides){
   p.turn('ear'+(s+2),-10*start+30*flop,0,s*(-14*start+22*flop))
   p.turn('foot'+(s+2),28*start*(s<0?1:.6)-18*topple)
  }
  const tumble=smooth((u-.12)/.3)
  p.turn('parcel',-60*tumble)
  p.move('parcel',0,-4*tumble,-6*tumble)
  p.land()
  p.move('heart',0,3*start,0)
 },
 vigil_cantor(p,u){
  const recoil=hold(u,0,.1,.18,.32),sink=smooth((u-.25)/.45),slump=smooth((u-.4)/.4)
  p.turn('heart',10*recoil-24*slump+3*bounce(u,.78,.07))
  for(const s of sides){
   p.turn('arm'+(s+2),-14*slump,0,s*(28*recoil-6*slump))
   const swing=26*sin(2*PI*1.6*u+(s<0?0:.8))*exp(-2.6*u)
   p.turn('censer'+(s+2),swing-10*slump,0,s*12*slump)
  }
  p.land(sink)
 },
 vesper_arbiter(p,u){
  const tip=hold(u,0,.12,.18,.3),crash=smooth((u-.2)/.22),sink=smooth((u-.25)/.45),bow=smooth((u-.4)/.35)
  const beam=24*tip-34*crash+5*bounce(u,.44,.06)
  p.turn('balance',0,0,beam)
  for(const k of [1,3])p.turn('pan'+k,8*sin(2*PI*2*u+k)*exp(-2*u),0,-beam+(k-2)*18*sin(2*PI*1.5*u)*exp(-2.5*u))
  p.turn('heart',6*tip-14*bow,0,4*shudder(u,.3,3))
  p.turn('mask',10*tip-28*bow)
  p.land(sink)
 },
 aeon_spindle(p,u){
  const wobble=(4+14*smooth(u/.45))*(1-smooth((u-.42)/.2)),fall=smooth((u-.45)/.3),sink=smooth((u-.2)/.5)
  const a=2*PI*(1.2*u+.6*u*u)
  p.turn('heart',wobble*cos(a)+6*fall,0,wobble*sin(a)+80*fall-5*bounce(u,.78,.07))
  p.land(sink)
 },
 brass_carillon(p,u){
  const shake=shudder(u,.32,6),fall=drop((u-.28)/.32),settle=bounce(u,.62,.07)
  p.turn('heart',-80*fall+4*settle+2*shake,0,3*shake)
  for(const s of sides)p.turn('foot'+(s+2),-16*hold(u,.15,.3,.4,.55)+24*fall)
  for(let i=0;i<7;i++){
   const slip=smooth((u-.1-.05*i)/.2)
   p.move('pipe'+i,0,1.2*sin(2*PI*5*u+i)*(1-smooth(u/.4))-(2+i%3)*slip,0)
  }
  p.land()
 },
 seraph_lens(p,u){
  const flare=hold(u,0,.1,.16,.3),sink=smooth((u-.25)/.45),tilt=smooth((u-.45)/.3)
  p.turn('pupil',0,0,120*smooth(u/.4))
  for(let i=0;i<6;i++){
   const t=(60*i+30)*PI/180,lag=smooth((u-.15-i*.03)/.3)
   const fold=-18*flare+40*lag
   p.pose['shutter'+i].rotation[0]-=fold*cos(t)
   p.pose['shutter'+i].rotation[1]-=fold*sin(t)
  }
  p.turn('heart',6*flare+24*tilt,0,62*tilt-4*bounce(u,.76,.07))
  p.land(sink)
 },
 orrery_hound(p,u){
  const yelp=hold(u,0,.1,.16,.3),kneel=smooth((u-.16)/.24),roll=smooth((u-.36)/.32)
  p.turn('heart',6*yelp-10*kneel*(1-roll)+4*roll,0,82*roll-4*bounce(u,.7,.07))
  p.turn('head',18*yelp-14*smooth((u-.55)/.3),0,-16*smooth((u-.55)/.3))
  for(const s of sides)p.turn('ear'+(s+2),-20*yelp+10*roll,0,s*12*roll)
  for(const s of sides)for(const a of sides){
   const front=a<0
   p.turn('leg'+(s+2)+(a+2),front?-40*kneel*(1-roll)+16*roll:12*kneel*(1-roll)-10*roll,0,s*8*roll)
  }
  p.turn('tail',-24*roll,0,18*sin(2*PI*1.5*u)*(1-smooth(u/.8)))
  p.turn('orb',0,200*smooth(u/.7))
  p.land()
 },
 sundial_tortoise(p,u){
  const tuck=smooth(u/.3),drop=smooth((u-.25)/.2),tip=smooth((u-.45)/.25)
  p.move('head',0,-.5*tuck,3*tuck)
  p.turn('head',-12*tuck)
  for(const s of sides)for(const a of sides)p.move('leg'+(s+2)+(a+2),-s*1.2*tuck,2.4*tuck,-a*1*tuck)
  p.move('tail',0,.5*tuck,-2*tuck)
  p.turn('heart',3*shudder(u,.6,4)*drop,0,4*shudder(u,.7,3,1)*drop)
  p.turn('gnomon',-10*tip,0,70*tip-8*bounce(u,.72,.07))
  p.land()
 },
 inkwell_owl(p,u){
  const ruffle=hold(u,0,.1,.16,.3),droop=smooth((u-.15)/.3),topple=drop((u-.35)/.3)
  p.turn('heart',6*ruffle,0,-84*topple+5*bounce(u,.68,.07))
  p.turn('head',10*ruffle-22*droop,0,8*droop)
  for(const s of sides)p.turn('wing'+(s+2),0,0,s*(26*ruffle)+(s<0?18:-4)*topple)
  for(const s of sides)p.turn('leg'+(s+2),-20*topple)
  p.turn('tail',-10*topple)
  p.land()
 },
 comet_moth(p,u){
  const stall=hold(u,0,.12,.2,.35),fall=smooth((u-.15)/.55),flat=smooth((u-.6)/.25)
  const beat=sin(2*PI*5*u)*(1-smooth((u-.1)/.6))
  p.turn('heart',10*stall-6*fall*(1-flat),120*fall,10*beat*(1-flat))
  for(const s of sides){
   p.turn('wing'+(s+2),0,0,s*(30*beat-4*flat))
   p.turn('wingb'+(s+2),0,0,s*(22*beat-3*flat))
  }
  p.turn('feelers',-20*flat)
  p.turn('tail',-6*flat)
  p.land(fall)
 },
 metronome_fox(p,u){
  const halt=hold(u,0,.1,.16,.3),lie=smooth((u-.25)/.35),fold=smooth((u-.18)/.3)
  p.turn('tail',-80*smooth((u-.2)/.3)+6*bounce(u,.52,.06),0,26*halt)
  p.turn('heart',-6*fold*(1-lie),0,80*lie-4*bounce(u,.68,.07))
  p.turn('head',10*halt-12*smooth((u-.55)/.3),0,-18*smooth((u-.55)/.3))
  for(const s of sides)p.turn('ear'+(s+2),-18*halt+6*lie)
  for(const s of sides)for(const a of sides){
   const front=a<0
   p.turn('leg'+(s+2)+(a+2),(front?-30:22)*fold*(1-lie)+(front?18:-14)*lie,0,s*6*lie)
  }
  p.land()
 },
 lantern_jelly(p,u){
  const shiver=shudder(u,.4,5),sink=smooth((u-.15)/.6),spread=smooth((u-.25)/.45)
  p.turn('heart',6*shiver,0,4*shiver+6*sink)
  for(let i=0;i<4;i++){
   const a=i*PI/2+PI/4
   p.turn('tendril'+i,-cos(a)*78*spread,0,sin(a)*78*spread)
   p.turn('tip'+i,-cos(a)*10*spread,0,sin(a)*10*spread)
  }
  p.land(sink)
 },
 gnomon_beetle(p,u){
  const hop=hold(u,.05,.18,.22,.4),flip=smooth((u-.12)/.3),kick=sin(2*PI*4*u)*hold(u,.4,.5,.65,.8),curl=smooth((u-.7)/.2)
  p.turn('heart',0,10*flip,180*flip)
  p.move('heart',0,6*hop,0)
  for(const s of sides){
   p.turn('shell'+(s+2),0,0,s*10*hop)
   for(let i=0;i<3;i++)p.turn('leg'+(s+2)+i,0,s*14*kick*(i%2?1:-1),-s*(10*kick+40*curl))
  }
  p.turn('head',-70*flip)
  p.land(smooth((u-.2)/.2))
 },
 chart_ferret(p,u){
  const start=hold(u,0,.1,.16,.3),flop=smooth((u-.22)/.3),limp=smooth((u-.5)/.3)
  p.turn('heart',6*start,0,-84*flop+4*bounce(u,.56,.07))
  p.turn('head',12*start-10*limp,0,12*limp)
  for(const s of sides)for(const a of sides)p.turn('leg'+(s+2)+(a+2),(a<0?20:-16)*start*(1-flop)+(a<0?10:-8)*flop,0,-s*6*flop)
  p.turn('tail',8*start-6*limp,20*limp)
  p.turn('tail_tip',0,16*limp)
  p.land()
  p.move('heart',0,2*start,0)
 },
 brass_ibis(p,u){
  const startle=hold(u,0,.1,.16,.28),sit=smooth((u-.15)/.4),lay=smooth((u-.45)/.35)
  for(const s of sides)p.turn('leg'+(s+2),-80*sit)
  p.turn('heart',8*startle-6*sit+3*bounce(u,.56,.06))
  p.turn('neck',10*startle-70*lay)
  p.turn('head',-8*startle-14*lay,0,20*lay)
  for(const s of sides)p.turn('wing'+(s+2),0,0,s*(30*startle-8*sit))
  p.turn('tail',-12*sit)
  p.land()
 },
 cog_hedgehog(p,u){
  const ball=smooth(u/.25),tip=smooth((u-.3)/.3)
  p.turn('head',-46*ball)
  p.move('head',0,1*ball,2.2*ball)
  for(const s of sides)for(const a of sides)p.move('leg'+(s+2)+(a+2),-s*.8*ball,2*ball,-a*1.6*ball)
  p.turn('heart',-20*ball,0,88*tip-5*bounce(u,.62,.07))
  p.land()
 },
 archive_scribe(p,u){
  const jolt=hold(u,0,.08,.14,.26),shut=smooth((u-.14)/.18),sink=smooth((u-.25)/.45),bow=smooth((u-.4)/.35)
  p.turn('heart',6*jolt-22*bow+3*bounce(u,.78,.07))
  p.turn('mask',14*jolt-30*bow,8*jolt)
  p.turn('codex',40*bow)
  for(const k of [1,3])p.turn('page'+k,0,0,(k-2)*(62*shut-10*jolt))
  const quill=drop((u-.08)/.3)
  p.turn('quill',-30*quill,40*quill,70*quill)
  p.move('quill',2*quill,-10*quill+1.5*bounce(u,.4,.06),-2*quill)
  p.land(sink)
 }
}

for(const [id,[,,motion]] of Object.entries(deaths))motions[id]=motion

// Start from the first idle frame so the blend into the collapse stays short.
export function death(p,idle){
 const length=lengths[p.id],steps=Math.round(length*20),base={}
 for(const [name,channels] of Object.entries(idle.bones)){
  for(const key of ['rotation','position']){
   const first=channels[key]?.['0.00']
   if(Array.isArray(first))(base[name]??={})[key]=first
  }
 }
 if(p.id==='zenith_keeper'){
  const h=hover(0)
  base.staff={rotation:h.rotation,position:h.position}
 }
 const bones={},frames=[]
 for(let n=0;n<=steps;n++){
  const q=poser(p,base)
  motions[p.id](q,n/steps)
  frames.push(q.pose)
 }
 for(const name of new Set(frames.flatMap(Object.keys))){
  for(const key of ['rotation','position']){
   const values=frames.map(f=>(f[name]?.[key]??[0,0,0]).map(v=>+v.toFixed(3)||0))
   if(values.every(v=>v.every(x=>x===0))&&!base[name]?.[key])continue
   ;(bones[name]??={})[key]=Object.fromEntries(values.map((v,n)=>[(n*length/steps).toFixed(2),v]))
  }
 }
 return {animation_length:length,loop:'hold_on_last_frame',bones}
}

// Death overrides every other state, including casts, and the event plays the whole clip before removal.
export const dying="!q.is_alive || q.property('modelling:dying')"
// Fatal damage starts the death event instead of killing the entity, so Bedrock never tips the body
// onto its side or removes it early. Health never reaches zero and a dying body ignores further damage.
export const sensor=[
 {on_damage:{filters:{all_of:[
  {test:'has_damage',value:'fatal'},
  {test:'bool_property',domain:'modelling:dying',operator:'!=',value:true}]},
  event:'modelling:death'},deals_damage:'no'},
 {on_damage:{filters:{test:'bool_property',domain:'modelling:dying',value:true}},deals_damage:'no'}
]
const living={test:'bool_property',domain:'modelling:dying',operator:'!=',value:true}
export function expire({id,files,states,clips}){
 for(const state of Object.values(states))state.transitions.unshift({death:dying})
 states.death={animations:['death'],blend_transition:.15,blend_via_shortest_path:true}
 const bp=files['BP/entities/'+id+'.json']['minecraft:entity']
 const casting=!!bp.component_groups
 const length=clips['animation.modelling.'+id+'.death'].animation_length
 const own=bp.components['minecraft:damage_sensor']?.triggers
 bp.components['minecraft:damage_sensor']={triggers:[...sensor,...own?[own].flat():[]]}
 if(!casting){
  // Wandering lives in a group so the death event can take it away.
  const roam={}
  for(const component of ['minecraft:behavior.random_stroll','minecraft:behavior.random_look_around']){
   roam[component]=bp.components[component]
   delete bp.components[component]
  }
  bp.component_groups={'modelling:roam':roam}
  bp.events={'minecraft:entity_spawned':{add:{component_groups:['modelling:roam']}}}
 }
 // A late resume or anchor from the script cannot wake a dying caster.
 for(const key of ['minecraft:entity_spawned','modelling:resume','modelling:anchor']){
  const event=bp.events[key]
  if(event)bp.events[key]={sequence:[{filters:living,...event}]}
 }
 bp.description.properties={...bp.description.properties,'modelling:dying':{type:'bool',default:false,client_sync:true}}
 bp.component_groups={...bp.component_groups,
  'modelling:fading':{'minecraft:timer':{time:length+.5,looping:false,time_down_event:{event:'modelling:remove',target:'self'}},
   'minecraft:movement':{value:0},'minecraft:pushable':{is_pushable:false,is_pushable_by_piston:false}},
  'modelling:gone':{'minecraft:instant_despawn':{}}}
 bp.events={...bp.events,
  'modelling:death':{remove:{component_groups:casting?['modelling:roam','modelling:locked']:['modelling:roam']},add:{component_groups:['modelling:fading']},
   set_property:{...casting?{'modelling:cast':0}:{},'modelling:dying':true}},
  'modelling:remove':{add:{component_groups:['modelling:gone']}}}
}
