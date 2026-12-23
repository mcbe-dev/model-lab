// Positive X and Z angles in an animation file turn against the axes of the geometry file.
// The rear halo turns in the vertical plane. Both brass frames share the same spindle.
export const rotors={
 aeon_spindle:{bone:'gimbal',axis:2,sign:1},
 seraph_lens:{bone:'reticle',axis:2,sign:-1},
 zenith_keeper:{bone:'orrery',axis:2,sign:-1},
 vigil_cantor:{bone:'crown',axis:1,sign:1},
 escapement_crab:{bone:'gear',axis:1,sign:-1}
}
export const rate=key=>key==='walk'?60:['idle','hit','death'].includes(key)?37.5:75
// A dying rotor loses its speed at a constant rate and stops after this many seconds.
export const settle=1.4
export function turned(key,t){
 if(key!=='death')return t*rate(key)
 const s=Math.min(t,settle)
 return rate(key)*(s-s*s/(2*settle))
}
export function angle(rotor,phase){
 const v=[0,0,0]
 const turn=rotor.axis===1?rotor.sign:-rotor.sign
 v[rotor.axis]=typeof phase==='number'?turn*phase:turn+' * '+phase
 return v
}

// Retain the original gait cadence while closing each editor loop at exactly 360 degrees.
export function bake(id,clips){
 const rotor=rotors[id]
 if(!rotor)return
 for(const [name,clip] of Object.entries(clips)){
  const speed=rate(name.split('.').at(-1)),period=clip.animation_length
  const count=clip.loop===true?Math.round(360/(period*speed)):1
  if(clip.loop===true&&Math.abs(period*speed*count-360)>1e-6)throw Error('Open rotation loop '+name)
  for(const channels of Object.values(clip.bones))for(const track of Object.values(channels)){
   const keys=Object.entries(track)
   for(let pass=1;pass<count;pass++)for(const [time,value] of keys)
    track[(pass*period+Number(time)).toFixed(2)]=value
  }
  clip.animation_length=+(count*period).toFixed(2)
  const rotation={}
  for(let i=0;i<=8;i++){
   const time=+(i*clip.animation_length/8).toFixed(3)
   rotation[time.toFixed(3)]=angle(rotor,turned(name.split('.').at(-1),time))
  }
  clip.bones[rotor.bone]={...clip.bones[rotor.bone],rotation}
 }
}

// Call after the numeric editor keyframes have been copied into the project.
export function drive(id,clips,states,scripts){
 const rotor=rotors[id]
 if(!rotor)return
 scripts.initialize=['v.phase = 0.0;','v.rate = '+rate('idle')+';']
 scripts.pre_animation=['v.phase = math.mod(v.phase + q.delta_time * v.rate, 360.0);']
 for(const [state,config] of Object.entries(states))config.on_entry=state==='death'?['v.rate_drop = v.rate / '+settle+';']:['v.rate = '+rate(state)+';']
 for(const clip of Object.values(clips))
  clip.bones[rotor.bone].rotation={'0.00':angle(rotor,'v.phase')}
 if(id==='aeon_spindle'){
  // Drive the half turn independently of state blending, even across a hit.
  scripts.initialize.push('v.flip_time = 1.6;','v.flip_base = -180.0;')
  states.ritual.on_entry.push('v.flip_base = math.mod(v.flip_base + 180.0, 360.0);','v.flip_time = 0.0;')
  scripts.pre_animation.push('v.flip_time = math.min(1.6, v.flip_time + q.delta_time);',
   'v.flip_angle = v.flip_base + 112.5 * v.flip_time - 28.64788976 * math.sin(225.0 * v.flip_time);')
  for(const clip of Object.values(clips))
   clip.bones.glass={rotation:{'0.00':['-v.flip_angle',0,0]}}
 }
 // Only the death state sets a nonzero drop. Earlier states keep their speed.
 scripts.pre_animation.push('v.rate = math.max(0.0, v.rate - q.delta_time * v.rate_drop);')
}
