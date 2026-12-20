// Motion review for the racing karts. Every clip is sampled at 20 Hz together with the
// loop under it and with full steering to both sides, then checked for parts that cut
// into each other, wheels that sink into the floor and effects that show at rest.
import {karts,clips,previewPose,clipPose,compose,spinning,rate,actions} from './karts.mjs'
import {boneMatrices,cubeMatrix} from './kart-render.mjs'
const mul=(a,b)=>{
 const o=new Array(12)
 for(let i=0;i<3;i++){
  for(let j=0;j<3;j++)o[4*i+j]=a[4*i]*b[j]+a[4*i+1]*b[4+j]+a[4*i+2]*b[8+j]
  o[4*i+3]=a[4*i]*b[3]+a[4*i+1]*b[7]+a[4*i+2]*b[11]+a[4*i+3]
 }
 return o
}
const apply=(m,[x,y,z])=>[m[0]*x+m[1]*y+m[2]*z+m[3],m[4]*x+m[5]*y+m[6]*z+m[7],m[8]*x+m[9]*y+m[10]*z+m[11]]
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
// Parts that leave a housing during their own clip, and effects that only show in motion.
const deploy=/^(booster|flame_|nitro_|hatch|orb|flag|cloth|puff|smoke_|spark_)/
const effect=/^(flame_|puff|smoke_|spark_)/
function boxes(k,pose){
 const mats=boneMatrices(k.bones,pose),out=[]
 for(const bone of k.bones)for(const cube of bone.cubes){
  const m=mul(mats[bone.name],cubeMatrix(bone,cube))
  const c=cube.origin.map((o,i)=>o+cube.size[i]/2)
  const corners=[]
  for(let n=0;n<8;n++)corners.push(apply(m,c.map((v,i)=>v+(n>>i&1?1:-1)*cube.size[i]/2)))
  const axes=[0,1,2].map(i=>{const v=[m[i],m[4+i],m[8+i]],l=Math.hypot(...v);return l>1e-6?v.map(x=>x/l):null})
  const lo=[0,1,2].map(i=>Math.min(...corners.map(p=>p[i]))),hi=[0,1,2].map(i=>Math.max(...corners.map(p=>p[i])))
  const tiny=Math.min(...[0,1,2].map(i=>Math.hypot(m[i],m[4+i],m[8+i])*cube.size[i]))<.05
  out.push({bone:bone.name,cube,corners,axes,lo,hi,tiny,center:apply(m,c)})
 }
 return out
}
// Separating axis test. Returns the smallest overlap depth, or 0 when apart.
function depth(a,b){
 if([0,1,2].some(i=>a.hi[i]<=b.lo[i]||b.hi[i]<=a.lo[i]))return 0
 const axes=[...a.axes,...b.axes].filter(Boolean)
 for(const u of a.axes)for(const v of b.axes)if(u&&v){const c=cross(u,v),l=Math.hypot(...c);if(l>1e-4)axes.push(c.map(x=>x/l))}
 let best=Infinity
 for(const ax of axes){
  const pa=a.corners.map(p=>dot(p,ax)),pb=b.corners.map(p=>dot(p,ax))
  const o=Math.min(Math.max(...pa),Math.max(...pb))-Math.max(Math.min(...pa),Math.min(...pb))
  if(o<=0)return 0
  best=Math.min(best,o)
 }
 return best
}
// True when every corner of a lies inside b.
function inside(a,b){
 return a.corners.every(p=>b.axes.every((ax,i)=>{
  if(!ax)return false
  const d=dot(p.map((v,j)=>v-b.center[j]),ax)
  const half=Math.max(...b.corners.map(q=>dot(q.map((v,j)=>v-b.center[j]),ax)))
  return Math.abs(d)<=half+1e-6
 }))
}
const ancestors=(k,name)=>{const out=[];let b=k.bones.find(x=>x.name===name);while(b?.parent){out.push(b.parent);b=k.bones.find(x=>x.name===b.parent)}return out}
export function review(k,{limit=.25}={}){
 const problems=[]
 const restBoxes=boxes(k,previewPose(k,'idle',0,{turns:false}))
 // Pairs that already overlap at rest are part of the build, as long as they stay put.
 const baseline=new Set()
 for(let i=0;i<restBoxes.length;i++)for(let j=i+1;j<restBoxes.length;j++){
  const a=restBoxes[i],b=restBoxes[j]
  if(a.bone!==b.bone&&depth(a,b)>limit)baseline.add(i+','+j)
 }
 // Every deployable part hides inside a housing at rest.
 for(const [i,a] of restBoxes.entries()){
  if(!deploy.test(a.bone)||a.bone==='hatch')continue
  const shell=restBoxes.some((b,j)=>j!==i&&!deploy.test(b.bone)&&(k.housing.has(b.cube)||/^wheel/.test(b.bone))&&inside(a,b))
  if(!shell)problems.push(k.id+' '+a.bone+' shows at rest')
 }
 const family=new Map(k.bones.map(b=>[b.name,new Set(ancestors(k,b.name))]))
 const allowed=(a,b)=>{
  if(family.get(a.bone).has(b.bone)||family.get(b.bone).has(a.bone))return deploy.test(a.bone)||deploy.test(b.bone)
  for(const [x,y] of [[a,b],[b,a]]){
   if(deploy.test(x.bone)&&k.housing.has(y.cube))return true
   if(/^(smoke_|spark_)/.test(x.bone)&&/^wheel/.test(y.bone))return true
   if(/^nitro_rod/.test(x.bone)&&/^nitro_/.test(y.bone))return true
  }
  return false
 }
 const steering=[-1,0,1]
 const seen=new Set()
 for(const clip of Object.keys(clips)){
  const ticks=Math.round(clips[clip].length*20)
  for(const s of clip==='steer'||clips[clip].base?[0]:steering)for(let f=0;f<=ticks;f++){
   const t=f/20
   let pose=previewPose(k,clip,t)
   if(s)pose=compose(pose,clipPose(k,'steer',.9+.9*s))
   const list=boxes(k,pose)
   for(let i=0;i<list.length;i++)for(let j=i+1;j<list.length;j++){
    const a=list[i],b=list[j]
    if(a.bone===b.bone||a.tiny||b.tiny||baseline.has(i+','+j)||allowed(a,b))continue
    const d=depth(a,b)
    if(d<=limit||inside(a,b)||inside(b,a))continue
    const key=clip+' '+a.bone+'/'+b.bone
    if(seen.has(key))continue
    seen.add(key)
    problems.push(k.id+' '+key+' cut '+d.toFixed(2)+' at '+t.toFixed(2)+'s steer '+s)
   }
   // Nothing solid may sink into the floor.
   const floor=Math.min(...list.filter(b=>!effect.test(b.bone)&&!b.tiny).map(b=>b.lo[1]))
   if(floor<-.6&&!seen.has(clip+' floor')){seen.add(clip+' floor');problems.push(k.id+' '+clip+' sinks '+floor.toFixed(2)+' at '+t.toFixed(2)+'s steer '+s)}
  }
 }
 // Actions start and end in the rest pose so they blend in and out of any loop.
 for(const clip of actions){
  const L=clips[clip].length
  for(const t of clip==='respawn'?[L]:[0,L]){
   const pose=clipPose(k,clip,t)
   for(const [bone,p] of Object.entries(pose)){
    const off=[...p.position,...p.rotation.map(v=>((v%360)+540)%360-180),...p.scale.map(v=>v-1)].some(v=>Math.abs(v)>1e-3)
    if(off)problems.push(k.id+' '+clip+' leaves '+bone+' off rest at '+t+'s')
   }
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
 const only=process.env.KART?.split(',')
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
