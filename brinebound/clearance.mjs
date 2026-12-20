// Kart clearance check. Samples every base clip alone and under every layer at full weight, and fails when
// two parts that are apart at rest cut into each other, or when anything enters the rider's space.
// Parts that overlap at rest (a parked booster inside its deck, trim on a panel) are left alone, as are parked
// parts passing through the portal cube they are meant to come out of. Smoke, sparks and flames are skipped.
import {products} from './models.mjs'
import {kartClips} from './karts.mjs'
const {sin,cos,PI,min,max,abs}=Math
const tolerance=+(process.env.CLEARANCE??.35)
const verbose=process.argv.includes('--verbose')
const only=process.argv.slice(2).filter(a=>!a.startsWith('--'))
const fx=/^(puff|smoke|spark|flame)_/
const bases=['idle','start','drive','reverse','boost','nitro','spin','slip','bump','airborne','land','respawn','item','show','finish','hit','death']
const layers=[[],['steer_left'],['steer_right'],['drift_left','drift_sparks'],['drift_right','drift_sparks'],['accel'],['brake'],['steer_left','accel'],['drift_right','brake']]
function sample(track,t){
 if(!track)return null
 const seq=Object.entries(track).map(([a,v])=>[+a,v]).sort((a,b)=>a[0]-b[0])
 if(t<=seq[0][0])return seq[0][1]
 for(let i=1;i<seq.length;i++)if(seq[i][0]>=t){
  const [a,x]=seq[i-1],[b,y]=seq[i]
  return x.map((v,j)=>v+(y[j]-v)*(t-a)/(b-a))
 }
 return seq.at(-1)[1]
}
const turn=([x,y,z],[a,b,c])=>{
 ;[y,z]=[cos(a)*y-sin(a)*z,sin(a)*y+cos(a)*z]
 ;[x,z]=[cos(b)*x+sin(b)*z,-sin(b)*x+cos(b)*z]
 return [x*cos(c)-y*sin(c),x*sin(c)+y*cos(c),z]
}
const sub=(a,b)=>a.map((v,i)=>v-b[i]),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
// World corners of every cube for one composed pose.
function place(p,poses){
 const tf={},out=[]
 for(const bone of p.bones){
  const {name,pivot,parent}=bone,q=poses[name]??{}
  const r=(q.rotation??[0,0,0]).map((v,i)=>v*(i===1?1:-1)*PI/180),pos=q.position??[0,0,0],sc=q.scale??[1,1,1]
  tf[name]=v=>{const w=turn(sub(v,pivot).map((n,i)=>n*sc[i]),r).map((n,i)=>n+pivot[i]+pos[i]);return parent?tf[parent](w):w}
  for(const cube of bone.cubes){
   const local=cube.rotation?.map((v,i)=>v*(i===1?1:-1)*PI/180)
   const corners=[]
   for(const a of [-1,1])for(const b of [-1,1])for(const c of [-1,1]){
    let v=[a,b,c].map((k,i)=>k*cube.size[i]/2)
    if(local)v=turn(v,local)
    corners.push(tf[name](v.map((n,i)=>n+cube.origin[i]+cube.size[i]/2)))
   }
   out.push({bone:name,cube,corners})
  }
 }
 return out
}
// Separating-axis depth of two boxes given by their eight corners (corner order from place).
function depth(A,B){
 const axes=c=>[sub(c[4],c[0]),sub(c[2],c[0]),sub(c[1],c[0])]
 const a=axes(A),b=axes(B),list=[...a,...b]
 for(const u of a)for(const v of b)list.push(cross(u,v))
 let best=Infinity
 for(const L of list){
  const n=Math.hypot(...L)
  if(n<1e-6)continue
  const d=L.map(v=>v/n),pa=A.map(c=>dot(c,d)),pb=B.map(c=>dot(c,d))
  const o=min(max(...pa),max(...pb))-max(min(...pa),min(...pb))
  if(o<=0)return 0
  best=min(best,o)
 }
 return best
}
const bbox=c=>[0,1,2].map(i=>[min(...c.map(v=>v[i])),max(...c.map(v=>v[i]))])
const near=(a,b)=>a.every(([lo,hi],i)=>lo<b[i][1]&&b[i][0]<hi)
let failures=0
for(const p of products.filter(p=>p.kart&&(!only.length||only.includes(p.id)))){
 const k=p.kart,clips=Object.fromEntries(Object.entries(kartClips(p)).map(([n,c])=>[n.split('.').pop(),c]))
 // The rider sits on the cushion with the legs forward. Boxes stand in for the torso, head and legs.
 const {z,y}=k.seat,bike=!!k.bike,rider=bike?[[0,y+10,z,9,20,5],[0,y+2,z-4,10,4,8]]:[[0,y+10,z,8,20,5],[0,y+2,z-4,8,4,8]]
 const riderBone={name:'rider',pivot:[0,0,0],parent:'chassis',cubes:rider.map(([x,yy,zz,w,h,d])=>({origin:[x-w/2,yy-h/2,zz-d/2],size:[w,h,d],rider:true}))}
 p.bones.push(riderBone)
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
 const rest=place(p,{})
 const skip=i=>fx.test(rest[i].bone)
 const parked=new Set(k.parked),allowed=new Set()
 // A parked part may pass through the parked housing it lives in, such as the nitro tube through the booster.
 const parentOf=n=>p.bones.find(bb=>bb.name===n)?.parent
 const family=(a,b)=>a===b||parentOf(a)===b&&parked.has(b)||parentOf(b)===a&&parked.has(a)
 for(let i=0;i<rest.length;i++)for(let j=i+1;j<rest.length;j++){
  if(skip(i)||skip(j)||family(rest[i].bone,rest[j].bone))continue
  const d=depth(rest[i].corners,rest[j].corners)
  if(d>.05){
   if(rest[i].cube.rider||rest[j].cube.rider){
    const o=rest[i].cube.rider?rest[j]:rest[i]
    if(d>tolerance){console.log('FAIL',p.id,'rest pose puts',o.bone,o.cube.paint??'',o.cube.origin,o.cube.size,'in the rider space',d.toFixed(2));failures++}
   }
   allowed.add(i+','+j)
  }
 }
 const portalHit=(i,j)=>{
  const [a,b]=[rest[i],rest[j]]
  const inside=x=>parked.has(x.bone)||p.bones.some(bb=>bb.name===x.bone&&parked.has(bb.parent))
  return inside(a)&&k.portals.has(b.cube)||inside(b)&&k.portals.has(a.cube)
 }
 const found=new Map()
 for(const base of bases)for(const extra of layers){
  const names=[base,...extra,'roll'],len=clips[base].animation_length
  for(let f=0;f<=Math.round(len*20);f++){
   const t=f/20,poses=compose(names,t)
   // Wheel spin never matters for clearance. Freeze it so tire boxes stay comparable.
   for(const w of k.wheels)if(poses[w.name])poses[w.name].rotation=[0,0,0]
   const now=place(p,poses),boxes=now.map(c=>bbox(c.corners))
   for(let i=0;i<now.length;i++)for(let j=i+1;j<now.length;j++){
    if(skip(i)||skip(j)||family(now[i].bone,now[j].bone)||allowed.has(i+','+j)||portalHit(i,j))continue
    if(!near(boxes[i],boxes[j]))continue
    const d=depth(now[i].corners,now[j].corners)
    if(d>tolerance){
     const tagOf=c=>c.bone+(c.cube.rider?'':'('+c.cube.paint+' '+c.cube.origin.map(v=>+v.toFixed(1))+')')
     const who=[tagOf(now[i]),tagOf(now[j])].join(' x ')
     const key=who,prev=found.get(key)
     if(!prev||d>prev.d)found.set(key,{d,where:[base,...extra].join('+')+' @'+t.toFixed(2)+'s',count:(prev?.count??0)+1})
     else prev.count++
    }
   }
  }
 }
 p.bones.pop()
 for(const [who,{d,where,count}] of [...found].sort((a,b)=>b[1].d-a[1].d)){
  console.log('FAIL',p.id,who,'depth',d.toFixed(2),'worst at',where,'('+count+' frames)')
  failures++
 }
 console.log(found.size?'':'PASS',p.id,'clearance across',bases.length*layers.length,'clip and layer combinations')
}
if(failures)process.exitCode=1
