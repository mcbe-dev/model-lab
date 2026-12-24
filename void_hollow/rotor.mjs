// A vane pitch is 30 degrees. The tall crests repeat every third pitch.
export const speed={idle:28.125,fly:56.25,summon:37.5,attack:45,ranged:45,death:28.125,hit:28.125}
export const ratio={rotor:-1,dial:2}
export function drive(clips,states,scripts){
 scripts.initialize.push('v.phase = 0.0;','v.rate = 37.5;')
 scripts.pre_animation.push('v.phase = math.mod(v.phase + q.delta_time * v.rate, 360.0);')
 for(const [action,state] of Object.entries(states)){
  (state.on_entry??=[]).push('v.rate = '+speed[action]+';')
 }
 // Bake angles in the editor but use a persistent clock across Bedrock state changes.
 for(const [name,clip] of Object.entries(clips)){
  if(/\.(hit|summon|death)$/.test(name))continue
  for(const [bone,r] of Object.entries(ratio))(clip.bones[bone]??={}).rotation={'0.00':[0,0,r+' * v.phase']}
 }
}
export function spin(pose,degrees){
 for(const [bone,r] of Object.entries(ratio))pose[bone].rotation=[0,0,r*degrees]
 return pose
}
// Even turning for the editor file. A hit plays over the other clips and leaves the wheel alone.
export function bakeWheel(clips){
 for(const [name,clip] of Object.entries(clips)){
  const length=clip.animation_length,rate=speed[name.split('.').at(-1)]
  if(name.endsWith('.hit'))continue
  for(const [bone,r] of Object.entries(ratio))(clip.bones[bone]??={}).rotation={'0.00':[0,0,0],[length.toFixed(2)]:[0,0,+(r*rate*length).toFixed(3)]}
 }
}
