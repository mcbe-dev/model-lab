import lens_copter from './machines/lens_copter.mjs'
import halo_beacon from './machines/halo_beacon.mjs'
import geode_auger from './machines/geode_auger.mjs'
import duskmoss_mower from './machines/duskmoss_mower.mjs'
import lamp_unicycle from './machines/lamp_unicycle.mjs'
import gyre_top from './machines/gyre_top.mjs'
import {swing} from './follow.mjs'
// Six garden machines in the Ember Rotor mold. Each one is an appliance turned
// into a vehicle: a basalt frame, one violet eye behind a basalt bezel as its
// face, dusty violet enamel, basalt blades with ivory tips and one part
// that keeps turning. Nothing on them is an animal.
// machines/<id>.mjs holds the geometry and the motion of each one.
export function addMachines(product,products){
 function create(id,description,center,span,attack,movement,width,height,extra={}){
  const bone=product(id,description,center,span,attack)
  const p=products.at(-1)
  Object.assign(p,{friend:true,airborne:false,nested:true,collision:{width,height},movement,...extra})
  return {bone,child:(name,parent,x,y,z)=>bone(name,x,y,z,parent),p}
 }
 for(const build of [lens_copter,halo_beacon,geode_auger,duskmoss_mower,lamp_unicycle,gyre_top]){
  build(create)
  trail(products.at(-1))
 }
}

// Each turning part keeps its own phase. The client advances it at the state's
// rate, so changing states never winds a part backwards.
const lengths={idle:3.2,walk:.8,run:.5,jump:.5,fly:.6,attack:2.5,ranged:2.8,hit:.5,summon:1.2,death:2.4}
const loops=['idle','walk','run','fly']
// Parts listed in `loose` swing after the frame in every clip, on top of their own pose.
function trail({bones,machine}){
 const {pose,loose}=machine,runs={}
 if(!loose)return
 machine.pose=(action,u)=>{
  const length=lengths[action],loop=loops.includes(action),out={...pose(action,u)}
  const run=runs[action]??=swing({bones,loose,length,loop,settle:['jump','death'].includes(action)?0:length*.3,pose:t=>pose(action,t/length)??{}})
  for(const name of Object.keys(loose)){
   const angle=run(name,u*length),own=out[name]
   out[name]={...own,rotation:angle.map((v,i)=>v+(own?.rotation?.[i]??0))}
  }
  return out
 }
}
const smooth=x=>{const c=Math.min(1,Math.max(0,x));return c*c*(3-2*c)}
export function rates(p,name){
 const {rates}=p.machine.spin[name]
 return Object.fromEntries(Object.entries(rates).map(([action,rate])=>{
  // Loops end on whole turns so every repeat matches. Other clips end on a quarter turn.
  const length=lengths[action],step=loops.includes(action)?360:90
  return [action,+(Math.round(rate*length/step)*step/length).toFixed(6)]
 }))
}
// Turning parts have inertia. A single clip starts at the idle rate, reaches its own rate and
// comes back. A summoned part spins up from rest and a dying one runs down. The curve is
// scaled so that the clip still ends on a quarter turn.
const pace={
 attack:u=>smooth((u-.04)/.26)*(1-smooth((u-.7)/.26)),
 ranged:u=>smooth((u-.04)/.34)*(1-smooth((u-.62)/.32)),
 summon:u=>smooth(u/.9),
 death:u=>1-smooth(u/.6)
}
const steps=400
const area=Object.fromEntries(Object.entries(pace).map(([action,curve])=>{
 const sum=[0]
 for(let i=0;i<steps;i++)sum.push(sum[i]+(curve(i/steps)+curve((i+1)/steps))/2/steps)
 return [action,u=>{const x=Math.min(1,Math.max(0,u))*steps,i=Math.min(steps-1,Math.floor(x));return sum[i]+(sum[i+1]-sum[i])*(x-i)}]
}))
export function turnAt(p,name,action,t){
 const table=rates(p,name),rate=table[action]??0,length=lengths[action]
 if(!pace[action])return rate*t
 const rest=action==='attack'||action==='ranged'?table.idle:0,peak=action==='death'?table.idle:rate
 const whole=rest*length+(peak-rest)*length*area[action](1)
 const goal=Math.round(whole/90)*90,scale=whole===rest*length?0:(goal-rest*length)/(whole-rest*length)
 // An idle rate that misses the quarter turn on its own is stretched over the clip.
 if(!scale)return goal*t/length
 return rest*t+scale*(peak-rest)*length*area[action](t/length)
}
const variable=name=>'v.spin_'+name
const zero=[0,0,0]
const keys=(times,values)=>Object.fromEntries(times.map((t,i)=>[t.toFixed(2),values[i].map(v=>+v.toFixed(3)||0)]))
function at(track,t){
 if(!track)return zero
 const list=Object.entries(track)
 let [time,value]=list[0]
 for(const [k,v] of list.slice(1)){
  if(t<=+k)return v.map((x,i)=>value[i]+(x-value[i])*(t-time)/(k-time))
  time=+k;value=v
 }
 return value
}
// The pose of a machine is a function of the clip and its progress from 0 to 1. It names only
// the bones that move. Nested bones move relative to their parent.
// Summon and death add to the shared travel through the portal.
export function machineMotion(p,clips,rig){
 const {spin,pose}=p.machine,shared=['summon','death'],open=[...shared,'jump']
 for(const [name,clip] of Object.entries(clips)){
  const action=name.split('.').at(-1),length=clip.animation_length
  const times=Array.from({length:Math.round(length*20)+1},(_,i)=>i/20)
  const poses=times.map(t=>pose(action,clip.loop===true&&Math.abs(t-length)<1e-6?0:t/length)??{})
  for(const {name:bone,parent} of rig){
   const base=shared.includes(action)&&!parent?clip.bones[bone]??{}:{},tracks={}
   for(const channel of ['position','rotation']){
    if(channel==='rotation'&&spin[bone])continue
    const values=times.map((t,i)=>at(base[channel],t).map((v,k)=>v+(poses[i][bone]?.[channel]?.[k]??0)))
    // A closing clip ends exactly where it started, without a rounding step.
    if(!open.includes(action)&&values.at(-1).every((v,k)=>Math.abs(v-values[0][k])<.01))values[values.length-1]=values[0]
    // The body and the arrival keep their tracks even where nothing moves.
    if(values.some(v=>v.some(x=>Math.abs(x)>=5e-4))||bone==='body'||channel==='position'&&(!parent||shared.includes(action)))tracks[channel]=keys(times,values)
   }
   clip.bones[bone]=tracks
  }
  // Bake the angle for the editor. The resource pack replaces it with the client phase.
  if(action!=='hit')for(const [part,{axis}] of Object.entries(spin)){
   clip.bones[part].rotation=keys(times,times.map(t=>[0,1,2].map(i=>i===axis?turnAt(p,part,action,t):0)))
  }
  for(const [bone,tracks] of Object.entries(clip.bones))if(!Object.keys(tracks).length)delete clip.bones[bone]
 }
}
export function driveMachine(p,clips,states,scripts){
 for(const [part,{axis}] of Object.entries(p.machine.spin)){
  const v=variable(part),rate='v.rate_'+part,now='v.pace_'+part,table=rates(p,part)
  // The rate eases towards the state's rate, so blades gather speed and run down.
  scripts.initialize.push(v+' = 0.0;',now+' = 0.0;',rate+' = '+table.idle+';')
  scripts.pre_animation.push(now+' = '+now+' + ('+rate+' - '+now+') * math.min(1.0, q.delta_time * 5.0);',v+' = math.mod('+v+' + q.delta_time * '+now+', 360.0);')
  for(const [action,state] of Object.entries(states))(state.on_entry??=[]).push(rate+' = '+(action==='death'?0:table[action]).toFixed(1)+';')
  for(const [name,clip] of Object.entries(clips)){
   if(/\.(hit|summon|death)$/.test(name))continue
   clip.bones[part].rotation={'0.00':[0,1,2].map(i=>i===axis?v:0)}
  }
 }
}
// Preview poses replace the client phase with the clip's own angle.
export function spinPose(p,pose,clip,t){
 for(const [part,{axis}] of Object.entries(p.machine.spin)){
  const angle=typeof t==='object'?t[part]:turnAt(p,part,clip,t)
  pose[part].rotation=[0,1,2].map(i=>i===axis?angle:0)
 }
 return pose
}
