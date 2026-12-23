import {bake} from './rotor.mjs'
import {death} from './death.mjs'
import {perform} from './menagerie.mjs'
import {bakeSpins} from './spin.mjs'
import {perform as keep} from './custodians.mjs'
export function hover(t){
 const a=t*Math.PI*2/3
 return {position:[.8*Math.sin(a),1.6*Math.sin(a+.8),1.2*Math.cos(a)],
  rotation:[-2*Math.cos(a),6*Math.sin(a),-1.5*Math.sin(a+.5)]}
}
// The astrolabe staff floats on its own clock through every clip that leaves it alone.
function float(clips){
 for(const [name,clip] of Object.entries(clips)){
  if(clip.bones.staff)continue
  const period=name.endsWith('.idle')?3.2:3
  clip.bones.staff={}
  for(const channel of ['position','rotation']){
   clip.bones.staff[channel]=Object.fromEntries(Array.from({length:Math.round(clip.animation_length*20)+1},(_,i)=>
    [(i/20).toFixed(2),hover(i/20*3/period)[channel].map(x=>+x.toFixed(4))]))
  }
 }
}
export function animate(p){
 if(p.custodian){
  const clips=keep(p,p.id==='zenith_keeper'?{staff:hover(0)}:{})
  bake(p.id,clips)
  if(p.id==='zenith_keeper')float(clips)
  return bakeSpins(p,clips)
 }
 const clips=bakeSpins(p,perform(p))
 if(clips['animation.modelling.'+p.id+'.death'])return clips
 const idle=clips['animation.modelling.'+p.id+'.idle'],fall=clips['animation.modelling.'+p.id+'.death']=death(p,idle)
 // Bones scaled at rest, such as a rolled sheet, keep that scale while the body falls.
 for(const [name,{scale}] of Object.entries(idle.bones))if(scale)(fall.bones[name]??={}).scale={'0.00':scale['0.00']}
 return clips
}
