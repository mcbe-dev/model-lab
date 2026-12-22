// Clearance check for the karts and the harbor machines. For karts it samples every base clip alone and under
// every layer at full weight, and fails when two parts that are apart at rest cut into each other, or when
// anything enters the rider's space. Parts that overlap at rest (a parked booster inside its deck, trim on a
// panel) are left alone, as are parked parts passing through the portal cube they are meant to come out of.
// Smoke, sparks and flames are skipped. The machine rules stand above their loop.
import {products} from './models.mjs'
import {kartClips} from './karts.mjs'
import {animate} from './motion.mjs'
import {machines} from './fleet/index.mjs'
const {sin,cos,PI,min,max,abs,hypot,round}=Math
const tolerance=+(process.env.CLEARANCE??.35)
const only=process.argv.slice(2).filter(a=>!a.startsWith('--'))
const fx=/^(puff|smoke|spark|flame)_/
const bases=['idle','start','drive','reverse','boost','nitro','spin','slip','bump','airborne','land','respawn','item','show','finish','hit','death']
const layers=[[],['steer_left'],['steer_right'],['drift_left','drift_sparks'],['drift_right','drift_sparks'],['accel'],['brake'],['steer_left','accel'],['drift_right','brake']]
const seqs=new WeakMap()
function sample(track,t){
 if(!seqs.has(track))seqs.set(track,Object.entries(track).map(([a,v])=>[+a,v]).sort((a,b)=>a[0]-b[0]))
 const seq=seqs.get(track)
 if(t<=seq[0][0])return seq[0][1]
 for(let i=1;i<seq.length;i++)if(seq[i][0]>=t){
  const [a,x]=seq[i-1],[b,y]=seq[i]
  return x.map((v,j)=>v+(y[j]-v)*(t-a)/(b-a))
 }
 return seq.at(-1)[1]
}
// Rows of the matrix that turns X, then Y, then Z. Exported X and Z turn against the axes.
function turning(rotation){
 const [a,b,c]=rotation.map((v,i)=>v*(i===1?1:-1)*PI/180),[sa,ca,sb,cb,sc,cc]=[sin(a),cos(a),sin(b),cos(b),sin(c),cos(c)]
 return [cb*cc,sa*sb*cc-ca*sc,ca*sb*cc+sa*sc,cb*sc,sa*sb*sc+ca*cc,ca*sb*sc-sa*cc,-sb,sa*cb,ca*cb]
}
const apply=(m,x,y,z)=>[m[0]*x+m[1]*y+m[2]*z,m[3]*x+m[4]*y+m[5]*z,m[6]*x+m[7]*y+m[8]*z]
// Every cube as a center and three half axes, first in its bone, then in the world for one composed pose.
function rig(p){
 const index=new Map(p.bones.map((b,i)=>[b.name,i]))
 const cubes=p.bones.flatMap((bone,b)=>bone.cubes.map(cube=>{
  const m=turning(cube.rotation??[0,0,0]),h=cube.size.map(v=>v/2)
  return {bone:bone.name,b,cube,center:cube.origin.map((v,i)=>v+h[i]),axes:[apply(m,h[0],0,0),apply(m,0,h[1],0),apply(m,0,0,h[2])]}
 }))
 return {cubes,bones:p.bones.map(({name,pivot,parent})=>({name,pivot,parent:parent===undefined?-1:index.get(parent)}))}
}
function place({cubes,bones},poses){
 const world=[]
 for(const {name,pivot,parent} of bones){
  const q=poses[name]??{},m=turning(q.rotation??[0,0,0]),s=q.scale??[1,1,1],t=q.position??[0,0,0]
  const l=m.map((v,i)=>v*s[i%3]),o=apply(l,...pivot).map((v,i)=>pivot[i]+t[i]-v)
  if(parent<0){world.push([l,o]);continue}
  const [M,O]=world[parent],r=[]
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)r.push(M[3*i]*l[j]+M[3*i+1]*l[j+3]+M[3*i+2]*l[j+6])
  world.push([r,apply(M,...o).map((v,i)=>v+O[i])])
 }
 return cubes.map(({b,center,axes})=>{
  const [M,O]=world[b],[x,y,z]=apply(M,...center),A=axes.map(a=>apply(M,...a))
  const reach=[0,1,2].map(i=>abs(A[0][i])+abs(A[1][i])+abs(A[2][i])),c=[x+O[0],y+O[1],z+O[2]]
  return {c,A,lo:c.map((v,i)=>v-reach[i]),hi:c.map((v,i)=>v+reach[i])}
 })
}
const near=(a,b)=>a.lo[0]<b.hi[0]&&b.lo[0]<a.hi[0]&&a.lo[1]<b.hi[1]&&b.lo[1]<a.hi[1]&&a.lo[2]<b.hi[2]&&b.lo[2]<a.hi[2]
// Separating-axis depth of two boxes.
function depth(a,b){
 const dx=b.c[0]-a.c[0],dy=b.c[1]-a.c[1],dz=b.c[2]-a.c[2],[A,B]=[a.A,b.A]
 let best=Infinity
 const test=(x,y,z)=>{
  const n=hypot(x,y,z)
  if(n<1e-6)return true
  let r=0,s=0
  for(let i=0;i<3;i++){r+=abs(A[i][0]*x+A[i][1]*y+A[i][2]*z);s+=abs(B[i][0]*x+B[i][1]*y+B[i][2]*z)}
  const o=min(r+s-abs(dx*x+dy*y+dz*z),2*r,2*s)/n
  if(o<=0)return false
  best=min(best,o)
  return true
 }
 for(const v of A)if(!test(...v))return 0
 for(const v of B)if(!test(...v))return 0
 for(const [p,q,r] of A)for(const [x,y,z] of B)if(!test(q*z-r*y,r*x-p*z,p*y-q*x))return 0
 return best
}
const tagOf=c=>c.bone+(c.cube.rider?'':'('+c.cube.paint+' '+c.cube.origin.map(v=>+v.toFixed(1))+')')
let failures=0
function finish(id,found,pass){
 for(const [who,{d,where,count}] of [...found].sort((a,b)=>b[1].d-a[1].d)){
  console.log('FAIL',id,who,'depth',d.toFixed(2),'worst at',where,'('+count+' samples)')
  failures++
 }
 if(!found.size)console.log('PASS',id,pass)
}
const note=(found,key,d,where)=>{
 const prev=found.get(key)
 if(!prev||d>prev.d)found.set(key,{d,where,count:(prev?.count??0)+1})
 else prev.count++
}
for(const p of products.filter(p=>p.kart&&(!only.length||only.includes(p.id)))){
 const k=p.kart,clips=Object.fromEntries(Object.entries(kartClips(p)).map(([n,c])=>[n.split('.').pop(),c]))
 // The rider sits on the cushion with the legs forward. Boxes stand in for the torso, head and legs.
 const {z,y}=k.seat,bike=!!k.bike,rider=bike?[[0,y+10,z,9,20,5],[0,y+2,z-4,10,4,8]]:[[0,y+10,z,8,20,5],[0,y+2,z-4,8,4,8]]
 const riderBone={name:'rider',pivot:[0,0,0],parent:'chassis',cubes:rider.map(([x,yy,zz,w,h,d])=>({origin:[x-w/2,yy-h/2,zz-d/2],size:[w,h,d],rider:true}))}
 const body=rig({bones:[...p.bones,riderBone]}),{cubes}=body
 const compose=(names,t)=>{
  const poses={}
  for(const n of names){
   const c=clips[n],len=c.animation_length,time=c.loop===true?t%len:min(t,len)
   for(const [bone,tracks] of Object.entries(c.bones)){
    const q=poses[bone]??={rotation:[0,0,0],position:[0,0,0],scale:[1,1,1]}
    for(const [ch,track] of Object.entries(tracks)){
     const v=sample(track,time)
     q[ch]=ch==='scale'?q[ch].map((a,i)=>a*v[i]):q[ch].map((a,i)=>a+v[i])
    }
   }
  }
  return poses
 }
 const rest=place(body,{}),parked=new Set(k.parked),found=new Map(),pairs=[]
 // A parked part may pass through the parked housing it lives in, such as the nitro tube through the booster.
 const parentOf=n=>p.bones.find(bb=>bb.name===n)?.parent
 const family=(a,b)=>a===b||parentOf(a)===b&&parked.has(b)||parentOf(b)===a&&parked.has(a)
 const inside=x=>parked.has(x.bone)||parked.has(parentOf(x.bone))
 for(let i=0;i<cubes.length;i++)for(let j=i+1;j<cubes.length;j++){
  const [a,b]=[cubes[i],cubes[j]]
  if(fx.test(a.bone)||fx.test(b.bone)||family(a.bone,b.bone))continue
  const d=depth(rest[i],rest[j])
  if(d>.05){
   const other=a.cube.rider?b:b.cube.rider?a:null
   if(other&&d>tolerance)note(found,'rest pose puts '+tagOf(other)+' in the rider space',d,'rest')
   continue
  }
  if(inside(a)&&k.portals.has(b.cube)||inside(b)&&k.portals.has(a.cube))continue
  pairs.push([i,j])
 }
 const spin=new Set(k.wheels.map(w=>w.name))
 for(const base of bases)for(const extra of layers){
  const names=[base,...extra,'roll'],len=clips[base].animation_length
  for(let f=0;f<=round(len*20);f++){
   const t=f/20,poses=compose(names,t)
   // Wheel spin never matters for clearance. Freeze it so tire boxes stay comparable.
   for(const w of spin)if(poses[w])poses[w].rotation=[0,0,0]
   const now=place(body,poses)
   for(const [i,j] of pairs){
    if(!near(now[i],now[j]))continue
    const d=depth(now[i],now[j])
    if(d>tolerance)note(found,tagOf(cubes[i])+' x '+tagOf(cubes[j]),d,[base,...extra].join('+')+' @'+t.toFixed(2)+'s')
   }
  }
 }
 finish(p.id,found,'clearance across '+bases.length*layers.length+' clip and layer combinations')
}
// The harbor machines play one clip at a time, so each clip is checked alone, spinning parts included, at three
// samples per key. Bones that are apart at rest stay apart, and parts that touch at rest do not sink deeper,
// except the pairs in p.travel, where one part is built to slide inside the other. Nothing goes through the
// floor, a machine that stands on the floor keeps standing on it, and a wreck lies on it.
for(const p of products.filter(p=>machines[p.id]&&(!only.length||only.includes(p.id)))){
 const body=rig(p),{cubes}=body,rest=place(body,{}),free=new Set((p.travel??[]).flatMap(([a,b])=>[a+' '+b,b+' '+a])),found=new Map(),pairs=[]
 for(let i=0;i<cubes.length;i++)for(let j=i+1;j<cubes.length;j++){
  const [a,b]=[cubes[i].bone,cubes[j].bone]
  if(a!==b&&!free.has(a+' '+b)){const d=depth(rest[i],rest[j]);pairs.push([i,j,d>.05?d+1.5:tolerance])}
 }
 for(const [full,clip] of Object.entries(animate(p))){
  const name=full.split('.').pop(),n=round(clip.animation_length*60)
  for(let f=0;f<=n;f++){
   const t=f/60,where=name+' @'+t.toFixed(2)+'s'
   const poses=Object.fromEntries(Object.entries(clip.bones).map(([bone,tracks])=>[bone,Object.fromEntries(Object.entries(tracks).map(([ch,track])=>[ch,sample(track,t)]))]))
   const now=place(body,poses),shown=now.map(({A})=>A.every(a=>hypot(...a)>.03))
   const low=min(...now.filter((_,i)=>shown[i]).map(v=>v.lo[1]))
   if(low<-.6)note(found,'floor',-low,where)
   if(p.ground&&!p.hops&&name!=='death'&&low>.6)note(found,'lifts off the floor',low,where)
   if(name==='death'&&f===n&&abs(low)>.3)note(found,'wreck off the floor',abs(low),where)
   for(const [i,j,limit] of pairs){
    if(!shown[i]||!shown[j]||!near(now[i],now[j]))continue
    const d=depth(now[i],now[j])
    if(d>limit)note(found,tagOf(cubes[i])+' x '+tagOf(cubes[j]),d,where)
   }
  }
 }
 finish(p.id,found,'clearance in every clip')
}
if(failures)process.exitCode=1
