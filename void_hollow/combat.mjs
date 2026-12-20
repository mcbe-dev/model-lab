import {sign} from '../_build/sides.mjs'
// Effect bones live inside the rig at rest. Only the active cast exposes them.
export const spells={
 rift_skitter:['Twin fangs','split',2],
 gloom_moth:['Moth dust','fan',5],
 hollow_sentinel:['Gravestone lance','beam',1],
 duskcap_bun:['Spore bells','arc',3],
 lantern_kit:['Foxfire','helix',3],
 shardback:['Crystal volley','fan',3],
 starfin:['Tidal pulse','pulse',3],
 moon_owlet:['Moon needles','split',4],
 basalt_hound:['Howl rings','pulse',3],
 geode_corgi:['Geode spray','fan',4],
 rift_newt:['Rift spit','split',2],
 prism_beetle:['Prism lance','beam',1],
 star_jelly:['Star rain','arc',4],
 hollow_bat:['Echo darts','split',4],
 quill_hedgehog:['Quill volley','fan',5],
 gloom_toad:['Bubble hex','pulse',3],
 veil_ray:['Veil wave','helix',3],
 shard_crow:['Shard caw','fan',3],
 crater_pug:['Huff bubbles','pulse',3],
 dusk_dachshund:['Tag chime','split',2],
 crystal_snail:['Shell shards','arc',4],
 moss_ram:['Horn ring','pulse',3],
 void_mole:['Grit spray','fan',5],
 eclipse_lynx:['Dusk claws','split',4],
 basalt_crab:['Pincer sparks','fan',4],
 rift_heron:['Beak lance','beam',1],
 crystal_dragonfly:['Wing glints','helix',4],
 shard_stag:['Antler bloom','arc',4],
 lens_copter:['Lens flares','split',2],
 halo_beacon:['Halo rings','pulse',3],
 geode_auger:['Drill grit','fan',4],
 duskmoss_mower:['Clipping spray','fan',5],
 lamp_unicycle:['Lamp beam','beam',1],
 gyre_top:['Spin sparks','helix',3],
 rift_wyrm:['Meteor clutch','arc',5],
 eclipse_engine:['Satellite barrage','helix',6]
}
const zero=[0,0,0]
const uniform=v=>[v,v,v]
const frames=(duration,fn)=>Object.fromEntries(Array.from({length:Math.round(duration*20)+1},(_,i)=>[(i/20).toFixed(2),fn(i/20).map(v=>+v.toFixed(3))]))
const clamp=x=>Math.min(1,Math.max(0,x))
const smooth=x=>clamp(x)**2*(3-2*clamp(x))
const tau=2*Math.PI
export function arm(p){
 const [title,kind,count]=spells[p.family??p.id]
 const source=p.bones.flatMap(b=>b.cubes).find(c=>['eye','iris'].includes(c.paint))
 const [x,y,z]=source.origin
 p.cast={title,kind,count,y:p.muzzle?.[0]??((p.family??p.id)==='rift_wyrm'?59:y+source.size[1]/2),z:p.muzzle?.[1]??((p.family??p.id)==='rift_wyrm'?-62:z)}
 const anchor=name=>p.bones.push({name:'bolt_'+name,pivot:[0,p.center,0],cubes:[]})
 for(let i=0;i<count;i++)anchor(i)
 if((p.family??p.id)==='rift_wyrm')for(let i=0;i<12;i++)anchor('fire_'+i)
 for(let i=0;i<3;i++)p.bones.push({name:'bolt_seal_'+i,pivot:[0,p.center,0],cubes:[{origin:[-6,p.center-6,0],size:[12,12,0],paint:'seal'}]})
 if((p.family??p.id)==='eclipse_engine'||kind==='beam')anchor('ray')
}
export function cast(p,rig,primary=false){
 const {y,z,count}=p.cast,kind=primary?'beam':p.cast.kind
 const duration=p.boss?4:2.8,release=p.boss?2:1.4,span=p.span
 const unit=span/45,beam=kind==='beam',dragon=(p.family??p.id)==='rift_wyrm'
 const bones={},track=fn=>frames(duration,fn)
 const at=(x,dy,d)=>[x,y-p.center+dy,z-d]
 const charge=t=>smooth(t/release)*(1-smooth((t-release)/(duration-release)))
 const kick=t=>Math.sin(Math.PI*clamp((t-release)/.55))
 for(const {name} of rig){
  const [part,side]=name.split('_'),s=sign(side)||1
  const fixed=['foot','leg'].includes(part)
  const b=bones[name]={position:track(t=>fixed?zero:[0,unit*charge(t),unit*(charge(t)+2*kick(t))])}
  if(part==='dial'||part==='rotor')b.rotation=track(t=>[0,0,(part==='dial'?2:-1)*45*t])
  if(part==='gear'){
   const angle=+side*Math.PI/6
   b.position=track(t=>{
    if(p.adult)return [10*charge(t)*Math.sin(angle),10*charge(t)*Math.cos(angle),-12*charge(t)]
    const a=angle+tau*smooth(t/duration)*(primary?1:-1),r=47+10*charge(t)
    return [r*Math.sin(a)-47*Math.sin(angle),r*Math.cos(a)-47*Math.cos(angle),-12*charge(t)]
   })
  }
  if(part==='wing'||part==='hand'||part==='ear'||part==='jaw'){
   b.rotation=track(t=>part==='jaw'?(dragon?[-28*charge(t),0,0]:[0,-s*26*charge(t),0]):[0,0,s*(part==='hand'?58:22)*charge(t)])
  }
 }
 // A growing dark nucleus surrounded by counter-rotating outlines.
 const radius=unit*(p.boss?1.14:1.0)
 for(let i=0;i<(dragon&&primary?1:3);i++){
  const start=.2+i*.18
  bones['bolt_seal_'+i]={
   position:track(t=>at(0,0,unit*(4+i*1.8)+(beam&&t<duration?i*span*.24*smooth((t-release)/.25):0))),
   rotation:track(t=>[0,0,(i%2?1:-1)*180*Math.min(t,duration-t)]),
   scale:track(t=>uniform(radius*(1-i*.17)*smooth((t-start)/.8)*(1-smooth((t-release-(beam?duration-release-.7:0))/.38))))
  }
 }
 if(beam&&!dragon){
  bones.bolt_ray={
   position:track(()=>at(0,0,0)),
   scale:track(t=>uniform(span*.86/32*smooth((t-release)/.22)*(1-smooth((t-duration+.72)/.4))))
  }
 }
 if(beam&&dragon){
  // Stagger the flame front. Each segment widens, drifts and cools in turn.
  for(let i=0;i<12;i++){
   const q=i/11
   bones['bolt_fire_'+i]={
    position:track(t=>t===0||t===duration?zero:at(Math.sin(12*t-i)*q*9,Math.cos(14*t-i)*q*11,7+q*span*.78)),
    rotation:track(t=>t===0||t===duration?zero:[0,0,45*Math.sin(9*t-i)]),
    scale:track(t=>uniform((3.6+6*q)*(1+.16*Math.sin(17*t-i))*smooth((t-release-.36*q)/.16)*(1-smooth((t-3.05-.45*q)/.32))))
   }
  }
 }
 for(let i=0;i<(beam?1:count);i++){
  const lane=i-(count-1)/2,angle=i*tau/count
  const delay=kind==='fan'||kind==='split'?0:i*(p.boss?.15:.19)
  const flight=t=>clamp((t-release-delay)/(p.boss?1:.8))
  bones['bolt_'+i]={
   rotation:track(t=>[0,0,45+180*Math.min(t,duration-t)]),
   scale:track(t=>uniform(radius*(beam?1.28:kind==='pulse'?1.1:kind==='fan'?.62:.78)*smooth((t-.25-delay)/1.05)*(1-(beam?smooth((t-release)/.4):smooth((flight(t)-.82)/.18))))),
   position:track(t=>{
    if(t===0||t===duration)return zero
    const u=flight(t),phase=angle+t*3.6
    let dx=0,dy=0
    if(kind==='arc'){dx=lane*(.08+.065*u);dy=.08+.26*Math.sin(u*Math.PI)-.13*u}
    if(kind==='fan'){dx=lane*(.04+.105*u);dy=.025*Math.abs(lane)}
    if(kind==='split'){dx=lane*(.07+.15*Math.sin(u*Math.PI));dy=.035*Math.sin(2*Math.PI*u)}
    if(kind==='helix'){dx=.17*Math.sin(phase);dy=.17*Math.cos(phase)}
    if(kind==='pulse')dy=.09*Math.sin(u*tau)
    return at(dx*span,dy*span,5*unit+span*.78*u)
   })
  }
 }
 return {animation_length:duration,loop:'hold_on_last_frame',bones}
}
export function bossMotion(p,rig,idle,fly){
 const dragon=(p.family??p.id)==='rift_wyrm'
 for(const [action,seconds] of [[idle,3.2],[fly,1.6]]){
  const wave=fn=>frames(seconds,t=>fn(t*tau/seconds))
  for(const {name} of rig){
   const [part,index]=name.split('_'),s=sign(index)
   const b=action[name]={position:wave(a=>[0,3*Math.sin(a),0])}
   if(part==='gear'){
    const theta=s*Math.PI/6
    b.position=wave(a=>[47*(Math.sin(theta+a)-Math.sin(theta)),47*(Math.cos(theta+a)-Math.cos(theta))+3*Math.sin(a),0])
    b.rotation=wave(a=>[0,0,-24*Math.sin(a)])
   }
   if(p.adult&&part==='gear')action[name]={position:wave(()=>zero)}
   if(part==='rotor'||part==='dial')b.rotation=wave(a=>[0,0,(part==='dial'?180:-90)*a/tau])
   if(!dragon)continue
   if(part==='wing')b.rotation=wave(a=>[0,0,s*(action===idle?10:29)*Math.sin(a)])
   if(p.adult&&part==='wing'){
    const tip=name.endsWith('_tip')
    const lift=a=>action===idle?9*Math.sin(a):8*(1-Math.cos(a))+15*Math.sin(a)
    const flex=a=>(action===idle?4:11)*Math.sin(a)*(1-Math.cos(a))
    b.rotation=wave(a=>[0,0,-s*(lift(a)+(tip?flex(a):0))])
    // The bend is at the wrist, even though the editor groups share a shoulder pivot.
    if(tip)b.position=wave(a=>{
     const arc=t=>{
      const r=t*Math.PI/180
      return [s*(34*Math.cos(r)-44*Math.sin(r)),34*Math.sin(r)+44*Math.cos(r)]
     }
     const root=arc(lift(a)),end=arc(lift(a)+flex(a))
     return [root[0]-end[0],root[1]-end[1]+3*Math.sin(a),0]
    })
   }
   if(part==='head')b.rotation=wave(a=>[3*Math.sin(a),6*Math.sin(a),0])
   if(part==='spine')b.position=wave(a=>[(s+1)*2*Math.sin(a-s*.35),3*Math.sin(a)+s*Math.cos(a-s*.3),0])
   if(p.adult&&part==='spine')b.position=wave(a=>[s*.85*Math.sin(a-s*.22),3*Math.sin(a)+s*.75*Math.cos(a-s*.18),0])
   if(p.adult&&part==='jaw')b.rotation=wave(a=>[3*Math.sin(a)-2,6*Math.sin(a),0])
   if(part==='claw')b.rotation=wave(a=>[-9*Math.sin(a),0,0])
  }
 }
}
