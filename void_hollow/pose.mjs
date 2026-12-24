// Authored motion for a member with its own `pose(action,t,length)`.
// The function returns {bone:{position,rotation}} for a time in seconds. Every value is
// relative to the parent bone and bones that are left out rest. Return nothing for a clip to
// leave its rig still. `lengths` replaces the duration of idle, walk, run, jump, fly or hit.
// The engine samples the pose at 20 Hz, closes loops on their first frame and carries the
// whole rig through the rift in summon and death. Bolts, portal, lids and glow stay shared.
import {boneMatrices,apply} from './rig.mjs'
const zero=[0,0,0]
const at=t=>t.toFixed(2)
const fixed=v=>v.map(n=>+n.toFixed(3)||0)
const smooth=x=>x<=0?0:x>=1?1:x*x*(3-2*x)
// Share of the way below the floor. A death folds first and sinks while the rift is open.
// The rift of a longer clip opens and closes in proportion.
export const sunk={
 death:(t,length=2.4)=>smooth((t*2.4/length-1.15)/.85),
 summon:(t,length=1.2)=>1-smooth((t*1.2/length-.25)/.65)
}
function resize(clip,length){
 const old=at(clip.animation_length)
 clip.animation_length=length
 for(const tracks of Object.values(clip.bones))for(const [channel,track] of Object.entries(tracks)){
  tracks[channel]=Object.fromEntries(Object.entries(track).map(([t,v])=>[t===old?at(length):t,v]))
 }
}
// The highest corner of the solid rig in one pose.
function top(rig,pose){
 const mats=boneMatrices(rig,pose)
 return Math.max(...rig.flatMap(b=>b.cubes.flatMap(c=>[0,1,2,3,4,5,6,7].map(n=>
  apply(mats[b.name],c.origin.map((v,i)=>v+(n>>i&1?c.size[i]:0)))[1]))))
}
export function poseMotion(p,clips,rig){
 const names=new Set(rig.map(b=>b.name)),key=action=>'animation.modelling.'+p.id+'.'+action
 const frames={}
 for(const [name,clip] of Object.entries(clips)){
  const action=name.split('.').at(-1),length=p.lengths?.[action]??clip.animation_length
  if(length!==clip.animation_length)resize(clip,length)
  const ticks=Math.round(length*20)
  frames[action]=Array.from({length:ticks+1},(_,i)=>p.pose(action,clip.loop===true&&i===ticks?0:i/20,length)??{})
  for(const bone of frames[action].flatMap(Object.keys))if(!names.has(bone))throw Error(p.id+' '+action+' moves a missing bone '+bone)
 }
 // A new arrival starts exactly where a death ends, with the whole body below the floor.
 const last=frames.death.at(-1)
 // The first sample inherits the death positions but keeps the arrival
 // rotations. Measure that combined pose, including extended claws.
 const arrival=Object.fromEntries(rig.map(({name})=>[name,{
  position:last[name]?.position??zero,rotation:frames.summon[0][name]?.rotation??zero
 }]))
 const depth=2+Math.max(top(rig,last),top(rig,frames.summon[0]),top(rig,arrival))
 for(const [action,poses] of Object.entries(frames)){
  const clip=clips[key(action)],travel=sunk[action],end=poses.length-1
  for(const {name,parent} of rig){
   const tracks={}
   for(const channel of ['position','rotation']){
    const move=channel==='position'
    const values=poses.map((pose,i)=>{
     const [x,y,z]=pose[name]?.[channel]??zero
     return fixed([x,travel&&move&&!parent?y-depth*travel(i/20,end/20):y,z])
    })
    if(travel&&move&&action==='summon'){
     const [x,y,z]=last[name]?.position??zero
     values[0]=fixed([x,parent?y:y-depth,z])
    }
    // Loops and attacks close on their first frame. A summon ends in the rest pose.
    if(action!=='death'&&action!=='jump'){
     const goal=action==='summon'?zero:values[0]
     const gap=Math.max(...goal.map((v,i)=>Math.abs(v-values[end][i])))
     if(gap>.02)throw Error([p.id,action,name,channel,'ends',gap.toFixed(2),'away'].join(' '))
     values[end]=goal
    }
    if(travel&&move||values.some(v=>v.some(n=>n)))tracks[channel]=Object.fromEntries(values.map((v,i)=>[at(i/20),v]))
   }
   if(Object.keys(tracks).length)clip.bones[name]=tracks
   else delete clip.bones[name]
  }
 }
}
