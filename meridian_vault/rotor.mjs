// The rear halo turns in the vertical plane. Both brass frames share the same spindle.
export const rotors={
 zenith_keeper:{bone:'orrery',axis:2,sign:-1},
 vigil_cantor:{bone:'crown',axis:1,sign:1},
 escapement_crab:{bone:'gear',axis:1,sign:-1}
}
export const rate=key=>key==='walk'?60:key==='idle'||key==='hit'?37.5:75
export function angle(rotor,phase){
 const v=[0,0,0]
 v[rotor.axis]=typeof phase==='number'?rotor.sign*phase:rotor.sign+' * '+phase
 return v
}

// Retain the original gait cadence while closing each editor loop at exactly 360 degrees.
export function bake(id,clips){
 const rotor=rotors[id]
 if(!rotor)return
 for(const [name,clip] of Object.entries(clips)){
  const speed=rate(name.split('.').at(-1)),period=clip.animation_length
  const count=clip.loop?Math.round(360/(period*speed)):1
  if(clip.loop&&Math.abs(period*speed*count-360)>1e-6)throw Error('Open rotation loop '+name)
  for(const channels of Object.values(clip.bones))for(const track of Object.values(channels)){
   const keys=Object.entries(track)
   for(let pass=1;pass<count;pass++)for(const [time,value] of keys)
    track[(pass*period+Number(time)).toFixed(2)]=value
  }
  clip.animation_length=+(count*period).toFixed(2)
  const rotation={}
  for(let i=0;i<=8;i++){
   const time=i*clip.animation_length/8
   rotation[time.toFixed(3)]=angle(rotor,time*speed)
  }
  clip.bones[rotor.bone]={rotation}
 }
}

// Call after the numeric editor keyframes have been copied into the project.
export function drive(id,clips,states,scripts){
 const rotor=rotors[id]
 if(!rotor)return
 scripts.initialize=['v.phase = 0.0;','v.rate = '+rate('idle')+';']
 scripts.pre_animation=['v.phase = math.mod(v.phase + q.delta_time * v.rate, 360.0);']
 for(const [state,config] of Object.entries(states))config.on_entry=['v.rate = '+rate(state)+';']
 for(const clip of Object.values(clips))
  clip.bones[rotor.bone].rotation={'0.00':angle(rotor,'v.phase')}
}
