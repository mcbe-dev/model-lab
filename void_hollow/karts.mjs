import {karts,name,sides} from './karts/kit.mjs'
import './karts/rift_racer.mjs'
import './karts/geode_buggy.mjs'
import './karts/halo_roadster.mjs'
import './karts/shard_cycle.mjs'
import {frame,ease} from './karts/motion.mjs'
import {follow,compress} from './karts/follow.mjs'
// Racing karts for the Void Hollow track. They are machines in the Ember Rotor mold:
// a basalt frame, one violet eye behind a basalt bezel as the headlight, dusty violet
// enamel, basalt blades with ivory tips and an engine fan that keeps turning. Every kart
// keeps an open seat for the rider. Nothing on them moves like an animal: the body only
// rolls, squats and dips on its suspension, and the nose never rears up.
// karts/<id>.mjs holds the geometry and the own motion of each kart. karts/motion.mjs holds
// the clips they share and karts/follow.mjs moves springs and loose parts after the frame.
export {karts}

// Clips --------------------------------------------------------------------
// Base loops carry the wheel and fan turns. Layers and actions add to them.
export const clips={
 idle:{length:2,loop:true,base:'idle'},
 drive:{length:.9,loop:true,base:'drive'},
 reverse:{length:1.8,loop:true,base:'reverse'},
 steer:{length:1.8,layer:'time',over:'drive',time:'0.9 + 0.9 * v.front_steer'},
 pitch:{length:1.8,layer:'time',over:'drive',time:'0.9 + 0.9 * v.accel'},
 drift:{length:.9,layer:'time',over:'drive',time:'0.45 + 0.45 * v.drift_signed'},
 drift_fx:{length:2.7,loop:true,layer:'effect',over:'drive'},
 start:{length:2.4,over:'idle',rotor:1500},
 boost:{length:1.8,over:'drive',rotor:2400},
 nitro:{length:2.7,over:'drive',rotor:2400},
 spin:{length:1.8,over:'drive'},
 hit:{length:1.8,over:'drive'},
 slip:{length:1.8,over:'drive'},
 bump:{length:.9,over:'drive'},
 ramp_jump:{length:1.8,over:'drive'},
 respawn:{length:2,over:'idle'},
 showoff:{length:2.7,over:'idle',rotor:2000},
 finish:{length:2.7,over:'drive'},
 item:{length:1.8,over:'drive'}
}
// Rear wheel turns per second for each base, chosen so every loop ends on whole turns
// of both axles. The fan runs on its own engine speed.
const roll={idle:0,drive:800,reverse:-400}
const fanRate={idle:360,drive:1200,reverse:400}
export const actions=Object.keys(clips).filter(c=>!clips[c].base&&!clips[c].layer)
export function spinning(k){
 const out={rotor:{axis:k.rotorAxis??1,rate:base=>fanRate[base]}}
 const [,,,fr]=k.wheels.front,[,,,rr]=k.wheels.rear
 if(k.bike)return {...out,wheel_f:{axis:0,radius:fr,rate:base=>roll[base]*rr/fr},wheel_r:{axis:0,radius:rr,rate:base=>roll[base]}}
 for(const s of sides){
  out['wheel_f'+name(s)]={axis:0,radius:fr,rate:base=>roll[base]*rr/fr}
  out['wheel_r'+name(s)]={axis:0,radius:rr,rate:base=>roll[base]}
 }
 return out
}
// Turn rate of each spinning part during a clip, for the editor and the previews.
export function rate(k,part,clip){
 const c=clips[clip],base=c.base??c.over,spin=spinning(k)[part]
 if(part==='rotor'&&c.rotor)return c.rotor
 return spin.rate(base)
}

// Poses --------------------------------------------------------------------
export function compose(...poses){
 const out={}
 for(const pose of poses)for(const [bone,p] of Object.entries(pose)){
  const o=out[bone]??={position:[0,0,0],rotation:[0,0,0],scale:[1,1,1]}
  for(let i=0;i<3;i++){
   o.position[i]+=p.position?.[i]??0
   o.rotation[i]+=p.rotation?.[i]??0
   o.scale[i]*=p.scale?.[i]??1
  }
 }
 return out
}
// Each clip pose at time t, without the base loop underneath. The frame moves first, then
// the loose parts swing after it and the springs follow the height of the frame.
export function clipPose(k,clip,t){
 const {length,base,layer}=clips[clip]
 // Base loops turn only the wheels and fan; the frame does not buzz at constant speed.
 if(base)return {}
 // A layer reads its input from its time: -1 at the start, 0 in the middle and 1 at the end.
 const input=layer==='time'?2*t/length-1:0
 const P=frame(k,clip,t,length,input)
 if(layer!=='effect')follow(k,clip,t,length,input,P)
 compress(k,P)
 return P
}
// The loop under an action or a layer, at the same time.
const basePose=(k,clip,t)=>{
 const c=clips[clip],base=c.base??c.over
 return clipPose(k,base,t%clips[base].length)
}
// Preview inputs for the layers: the steering sweeps right, left and back to center.
export const sweep=t=>Math.sin(2*Math.PI*t/1.8)
// Blend toward counter-steering, rather than adding a second wheel/helm transform.
export const driftSteer=(steer,direction)=>steer*(1-Math.abs(direction))-.8*direction
// Everything the GIF of a clip shows at time t, with baked turns of the wheels and fan.
export function previewPose(k,clip,t,{turns=true}={}){
 const c=clips[clip],parts=[basePose(k,clip,t)]
 if(clip==='steer')parts.push(clipPose(k,'steer',.9+.9*sweep(t)))
 else if(clip==='pitch')parts.push(clipPose(k,'pitch',.9+.9*sweep(t)))
 else if(clip==='drift'||clip==='drift_fx'){
  // Drifts hold their angle for a moment on each side instead of swinging through it.
  const d=ease.plateau(sweep(1.8*t/c.length))
  parts.push(clipPose(k,'steer',.9+.9*driftSteer(.55*d,d)),clipPose(k,'drift',.45+.45*d))
 }
 else if(!c.base)parts.push(clipPose(k,clip,t))
 const pose=compose(...parts)
 if(turns)for(const [part,{axis}] of Object.entries(spinning(k))){
  const b=pose[part]??={position:[0,0,0],rotation:[0,0,0],scale:[1,1,1]}
  b.rotation[axis]+=rate(k,part,clip)*t
 }
 return pose
}
