// Parts that turn without end: rotors, fans, wheels and dials. In game each one keeps a single angle, so
// a new state only changes its speed and the part never jumps or winds back. A module lists them as
//  spins:{rotor:{axis:1,rate:{idle:540,walk:720,beacon:900}},
//         wheels:{bones:['wheel11','wheel31'],axis:0,radius:3,rate:{walk:-720}}}
// Axis 0 is pitch, 1 is yaw and 2 is roll, with the signs of the clip poser. Rates are degrees per second
// and an action without its own rate keeps the idle one. A part with a radius rolls with the ground speed.
// Clips must not key these bones. The death clip is the exception: it winds them down to a fixed rest.
const flip=[-1,1,-1]
// A part closes most of the distance to a new speed within this many steps per second.
export const quick=5
const track=(axis,v)=>[0,1,2].map(i=>i===axis?v:0)
export const goal=(spin,key)=>spin.rate[key]??(spin.radius?0:spin.rate.idle??0)
// Loops hold their speed. A one-shot clip leaves from the idle speed and eases to its own.
export function angle(spin,key,t,loop){
 const end=goal(spin,key),from=loop?end:goal(spin,'idle')
 return end*t+(from-end)*(1-Math.exp(-quick*t))/quick
}
const each=(p,fn)=>{for(const [name,spin] of Object.entries(p.spins??{}))for(const bone of spin.bones??[name])fn(bone,spin,name)}

// Editor clips carry the sampled turns.
export function bakeSpins(p,clips){
 for(const [name,clip] of Object.entries(clips)){
  const key=name.split('.').at(-1),loop=clip.loop===true
  if(key==='death'||p.kart?.layers.has(key))continue
  each(p,(bone,spin)=>{
   if(clip.bones[bone]?.rotation)throw Error(p.id+' '+key+' keys the spinning bone '+bone)
   const steps=Math.round(clip.animation_length*20)
   if(loop&&Math.abs(goal(spin,key)*clip.animation_length/360%1)>1e-6)throw Error(p.id+' '+key+' leaves '+bone+' on an open turn')
   if(!goal(spin,key)&&!goal(spin,'idle'))return
   ;(clip.bones[bone]??={}).rotation=Object.fromEntries(Array.from({length:steps+1},(_,n)=>
    [(n/20).toFixed(2),track(spin.axis,+(flip[spin.axis]*angle(spin,key,n/20,loop)).toFixed(3)||0)]))
  })
 }
 return clips
}
// Game clips read the running angle. Call after the sampled keyframes have been copied into the project.
export function wireSpins(p,{client,states,clips}){
 if(!p.spins)return
 const {scripts}=client,v=kind=>name=>'v.'+kind+'_'+name,spin=v('spin'),rate=v('rate'),aim=v('goal')
 const start=scripts.initialize??=[],tick=scripts.pre_animation??=[]
 for(const [name,s] of Object.entries(p.spins)){
  start.push(spin(name)+' = 0.0;')
  if(s.radius){
   const forward=Math.sign(s.rate.walk)
   tick.push(spin(name)+' = math.mod('+spin(name)+' + q.delta_time * q.ground_speed * '+(forward*360*16/(2*Math.PI*s.radius)).toFixed(3)+', 360.0);')
   continue
  }
  start.push(rate(name)+' = '+goal(s,'idle')+';',aim(name)+' = '+goal(s,'idle')+';')
  tick.push(rate(name)+' = math.lerp('+rate(name)+', '+aim(name)+', math.min(1.0, q.delta_time * '+quick+'));',
   spin(name)+' = math.mod('+spin(name)+' + q.delta_time * '+rate(name)+', 360.0);')
  for(const [key,state] of Object.entries(states))if(key!=='death')(state.on_entry??=[]).push(aim(name)+' = '+goal(s,state.animations[0])+';')
 }
 for(const [name,clip] of Object.entries(clips)){
  if(name.endsWith('.death')||p.kart?.layers.has(name.split('.').at(-1)))continue
  each(p,(bone,s,name)=>{(clip.bones[bone]??={}).rotation={'0.00':track(s.axis,(flip[s.axis]<0?'-':'')+spin(name))}})
 }
}
// Offline renders replace the running angle with the sampled one.
export function poseSpins(p,pose,key,t,loop){
 if(key!=='death')each(p,(bone,spin)=>{pose[bone].rotation=track(spin.axis,flip[spin.axis]*angle(spin,key,t,loop))})
 return pose
}
// The full reel runs one clock per part across every clip, then lets the death clip take over.
// A loop keeps one speed from its first frame, so its repeats show the same poses.
export function reelSpins(p){
 const now={}
 let falling
 return (pose,key,loop)=>{
  if(key==='death'){
   falling??={}
   each(p,(bone,{axis},name)=>{
    const own=pose[bone].rotation[axis]
    const f=falling[bone]??={gap:((now[name].angle*flip[axis]-own)%360+540)%360-180,ticks:0}
    const left=Math.max(0,1-f.ticks++/12)
    pose[bone].rotation=pose[bone].rotation.map((v,i)=>i===axis?v+f.gap*left*left*(3-2*left):v)
   })
   return pose
  }
  for(const [name,spin] of Object.entries(p.spins)){
   const n=now[name]??={angle:0,rate:goal(spin,'idle')}
   n.rate+=(goal(spin,key)-n.rate)*(loop||spin.radius?1:quick/20)
   for(const bone of spin.bones??[name])pose[bone].rotation=track(spin.axis,flip[spin.axis]*n.angle)
   n.angle=+((n.angle+n.rate/20)%360).toFixed(3)
  }
  return pose
 }
}
