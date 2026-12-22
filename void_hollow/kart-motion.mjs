// Motion review for the racing karts. Every clip is sampled at 20 Hz together with the
// loop under it and with the layers a driver can add: steering, throttle or brakes, and a
// drift. It rejects parts that cut into each other, parts below the floor, deployable
// parts that show at rest or cut through a panel on their way out, and actions that do not
// blend back into the drive loop.
// KART=id,id node kart-motion.mjs
import {karts,clips,previewPose,clipPose,compose,spinning,rate,actions,driftSteer} from './karts.mjs'
import {boxes,depth,inside,mix,label} from './overlap.mjs'
// Parts that leave a housing during their own clip, and effects that only show in motion.
const deploy=/^(booster|flame_|nitro_|hatch|orb|flag|cloth)/
const effect=/^flame_/
// Axles and springs sit in cutouts under the frame, so they may sink into it for a moment.
const under=/^(axle_|shock_)/
export function review(k,{limit=.25,growth=1.4}={}){
 const problems=[],cuts=new Map()
 const rest=boxes(k.bones,previewPose(k,'idle',0,{turns:false}))
 const chain=name=>{const parent=k.bones.find(b=>b.name===name)?.parent;return parent?[parent,...chain(parent)]:[]}
 const family=new Map(k.bones.map(b=>[b.name,new Set(chain(b.name))]))
 const hidden=new Set(['booster','flame_b','nitro_l','nitro_r','nitro_tip_l','nitro_tip_r','nitro_rod_l','nitro_rod_r','flame_l','flame_r','orb','flag','flag_pole','cloth','cloth_tip'])
 // Pairs that already overlap at rest are part of the build, such as a spring in its seat.
 // They may not sink much deeper.
 const baseline=new Map()
 for(let i=0;i<rest.length;i++)for(let j=i+1;j<rest.length;j++){
  const a=rest[i],b=rest[j]
  if(a.bone===b.bone)continue
  const d=depth(a,b)
  if(d>limit)baseline.set(i+','+j,d)
 }
 // Every deployable part hides inside a housing at rest.
 for(const [i,a] of rest.entries()){
  if(!hidden.has(a.bone))continue
  const shell=rest.some((b,j)=>j!==i&&!deploy.test(b.bone)&&k.housing.has(b.cube)&&inside(a,b))
  if(!shell)problems.push(k.id+' '+label(a)+' shows at rest')
 }
 // A deployable part passes through its own housing and through its neighbors in the same
 // housing. Everything else has to be out of its way.
 const passes=(a,b)=>{
  for(const [x,y] of [[a,b],[b,a]]){
   if(!deploy.test(x.bone))continue
   if(k.housing.has(y.cube)||deploy.test(y.bone))return true
  }
  return false
 }
 const cut=(key,d,where)=>{
  const c=cuts.get(key)??{d:0,clips:new Set()}
  if(d>c.d)Object.assign(c,{d,worst:where})
  c.clips.add(where.split(' ')[0])
  cuts.set(key,c)
 }
 function check(pose,where,stacked=false){
  const list=boxes(k.bones,pose)
  for(let i=0;i<list.length;i++)for(let j=i+1;j<list.length;j++){
   const a=list[i],b=list[j]
   if(a.bone===b.bone||a.tiny||b.tiny)continue
   if([0,1,2].some(n=>a.hi[n]<=b.lo[n]+limit||b.hi[n]<=a.lo[n]+limit)||passes(a,b))continue
   const before=baseline.get(i+','+j),d=depth(a,b)
   if(d<=limit||before!==undefined&&d<=before+growth)continue
   if([[a,b],[b,a]].some(([x,y])=>under.test(x.bone)&&(deploy.test(y.bone)||y.bone==='body'&&d<2.6)))continue
   if(before===undefined&&(inside(a,b)||inside(b,a)))continue
   cut(label(a)+' cuts into '+label(b),d,where)
  }
  // A frame may bottom out for a moment when several loads add up. Wheels may not.
  for(const b of list)if(!effect.test(b.bone)&&!b.tiny&&b.lo[1]<(stacked&&!/^(wheel|axle|hub|steer)/.test(b.bone)?-1.1:-.6))cut(label(b)+' sinks below the floor',-b.lo[1],where)
 }
 const layer=(clip,v)=>clipPose(k,clip,clips[clip].length*(1+v)/2)
 // What the client stacks for a driver input: steering, throttle and an optional drift.
 const driver=(steer,pitch,drift=0)=>[layer('steer',driftSteer(steer,drift)),layer('pitch',pitch),layer('drift',drift)]
 for(const steer of [-1,0,1])for(const pitch of [-1,0,1])for(const drift of [-1,0,1])
  check(compose(previewPose(k,'drive',.1),...driver(steer,pitch,drift)),'layers steer '+steer+' pitch '+pitch+' drift '+drift,true)
 for(const clip of Object.keys(clips)){
  const ticks=Math.round(clips[clip].length*20),single=clips[clip].layer||clips[clip].base
  for(let f=0;f<=ticks;f++){
   const t=f/20,pose=previewPose(k,clip,t),at=clip+' at '+t.toFixed(2)+'s'
   check(pose,at)
   if(single)continue
   for(const steer of [-1,1])check(compose(pose,...driver(steer,f%2?1:-1)),at+' steer '+steer+' pitch '+(f%2?1:-1),true)
   // An action that gives way to another state fades out from where it is.
   if(f%2===0)check(mix(pose,previewPose(k,'drive',t),.5),at+' half way back to drive')
  }
 }
 for(const [key,{d,worst,clips:where}] of [...cuts].sort((a,b)=>b[1].d-a[1].d))
  problems.push(k.id+' '+key+' by '+d.toFixed(2)+', worst in '+worst+' ('+[...where].join(', ')+')')
 // Actions start and end in the rest pose so they blend in and out of any loop.
 for(const clip of actions){
  const L=clips[clip].length
  let last
  for(let f=0;f<=Math.round(L*20);f++){
   const pose=clipPose(k,clip,f/20)
   if(f===0&&clip!=='respawn'||f===Math.round(L*20))for(const [bone,p] of Object.entries(pose)){
    const off=[...p.position,...p.rotation.map(v=>((v%360)+540)%360-180),...p.scale.map(v=>v-1)].some(v=>Math.abs(v)>1e-3)
    if(off)problems.push(k.id+' '+clip+' leaves '+bone+' off rest at '+(f/20)+'s')
   }
   // Two ticks 0.05 s apart may not be far apart either.
   for(const [bone,p] of Object.entries(pose)){
    const q=last?.[bone]??{position:[0,0,0],rotation:[0,0,0]}
    const moved=last&&p.scale[0]>.01?Math.hypot(...p.position.map((v,i)=>v-q.position[i])):0,turned=last?Math.max(...p.rotation.map((v,i)=>Math.abs(v-q.rotation[i]))):0
    if((moved>8||turned>75)&&!(bone==='orb'&&clip==='item'))problems.push(k.id+' '+clip+' jumps on '+bone+' by '+moved.toFixed(1)+' units and '+turned.toFixed(0)+' degrees at '+(f/20)+'s')
   }
   last=pose
  }
 }
 // Turning parts end every clip on whole turns, so nothing winds back between clips.
 for(const [part] of Object.entries(spinning(k)))for(const clip of Object.keys(clips)){
  const turns=rate(k,part,clip)*clips[clip].length/360
  if(Math.abs(turns-Math.round(turns))>1e-6)problems.push(k.id+' '+part+' ends '+clip+' on '+turns.toFixed(3)+' turns')
 }
 return problems
}
if(process.argv[1]===import.meta.filename){
 const only=(process.env.KART??process.argv[2])?.split(',')
 let total=0
 for(const k of karts){
  if(only&&!only.includes(k.id))continue
  const problems=review(k)
  total+=problems.length
  for(const p of problems)console.log(p)
  console.log(k.id,problems.length?problems.length+' problems':'clean')
 }
 if(total)process.exitCode=1
}
