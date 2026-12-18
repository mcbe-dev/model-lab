// Bedrock 1.26.71.1 mixes parallel faces 0.04 model units apart from 32 blocks and
// 0.16 apart from 48 blocks at entity scale 1. Juveniles render at one third scale.
const young=['rift_wyrmling','eclipse_seed'],adult=['rift_wyrm','eclipse_engine']
export const clearance=id=>young.includes(id) ? .72 : .24
export const lift=id=>adult.includes(id) ? .48 : clearance(id)
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
const axes=[0,1,2]
function basis(rotation=[0,0,0]){
 const [a,b,c]=rotation.map((v,i)=>v*(i===1?1:-1)*Math.PI/180)
 return axes.map(k=>{
  let [x,y,z]=axes.map(i=>+(i===k))
  ;[y,z]=[Math.cos(a)*y-Math.sin(a)*z,Math.sin(a)*y+Math.cos(a)*z]
  ;[x,z]=[Math.cos(b)*x+Math.sin(b)*z,-Math.sin(b)*x+Math.cos(b)*z]
  return [x*Math.cos(c)-y*Math.sin(c),x*Math.sin(c)+y*Math.cos(c),z]
 })
}
function box(cube){
 const center=cube.origin.map((v,i)=>v+cube.size[i]/2)
 return {cube,center,axis:basis(cube.rotation)}
}
const half=({cube},k,inflate=cube.inflate??0)=>cube.size[k]/2+inflate
function inside(b,[x,y,z]){
 const [X,Y,Z]=b.center
 for(const k of axes){
  const [p,q,r]=b.axis[k]
  if(Math.abs((x-X)*p+(y-Y)*q+(z-Z)*r)>=half(b,k))return false
 }
 return true
}
const reach=b=>Math.hypot(...axes.map(k=>half(b,k)))
function exposed(a,b,gap,boxes){
 for(const k of axes)for(const side of [-1,1]){
  const normal=a.axis[k].map(v=>v*side)
  const m=axes.find(i=>Math.abs(dot(normal,b.axis[i]))>.9999)
  if(m===undefined)continue
  const level=dot(a.center,normal)+half(a,k),other=dot(b.center,normal)+half(b,m)
  if(Math.abs(level-other)>=gap)continue
  const [i,j]=axes.filter(n=>n!==k),offset=b.center.map((v,n)=>v-a.center[n])
  const span=n=>{
   const q=axes.find(q=>Math.abs(dot(a.axis[n],b.axis[q]))>.9999),c=dot(offset,a.axis[n])
   const r=q===undefined?Infinity:half(b,q)
   return [Math.max(-half(a,n),c-r),Math.min(half(a,n),c+r)]
  }
  const [U,V]=[span(i),span(j)],[w,h]=[U[1]-U[0],V[1]-V[0]]
  if(w<.02||h<.02)continue
  let cover
  const nu=Math.ceil(4*w),nv=Math.ceil(4*h)
  for(let u=0;u<nu;u++)for(let v=0;v<nv;v++){
   const x=U[0]+(u+.5)/nu*w,y=V[0]+(v+.5)/nv*h
   const at=d=>axes.map(n=>a.center[n]+a.axis[i][n]*x+a.axis[j][n]*y+normal[n]*(half(a,k)+d))
   const below=at(other-level)
   if(axes.some(n=>n!==m&&Math.abs(dot(below.map((c,q)=>c-b.center[q]),b.axis[n]))>=half(b,n)))continue
   const above=at(Math.max(0,other-level)+.02)
   if(cover&&inside(cover,above))continue
   cover=boxes.find(c=>c!==a&&c!==b&&inside(c,above))
   if(!cover)return true
  }
 }
 return false
}
const near=(a,b,gap)=>Math.hypot(...a.center.map((v,i)=>v-b.center[i]))<reach(a)+reach(b)+2*gap
export function conflicts(cubes,gap){
 const boxes=cubes.map(box),found=[]
 for(const [i,a] of boxes.entries()){
  const around=boxes.filter(b=>b!==a&&near(a,b,gap))
  for(const b of around)if(boxes.indexOf(b)>i&&exposed(a,b,gap,around))found.push([a.cube,b.cube])
 }
 return found
}
export function separateFaces(p){
 const step=clearance(p.id),gap=step-.01,cubes=p.bones.flatMap(b=>b.cubes),boxes=cubes.map(box)
 const key=b=>[Math.abs(b.center[0]),...b.center.slice(1),...b.cube.size,...(b.cube.rotation??[]).map(Math.abs)].map(v=>v.toFixed(2)).join()
 const groups=Object.values(Object.groupBy(boxes,key)).flatMap(g=>g.length===2&&!exposed(...g,gap,boxes)?[g]:g.map(b=>[b]))
 const steps=[0,1,-1,2,-2,3,-3,4,-4,5,6].map(n=>+(n*step).toFixed(2))
 const fits=(b,n)=>Math.min(...b.cube.size)/2+n>.25&&(p.mob||b.cube.origin.every((v,k)=>v-n>=(k===1?0:-8)&&v+b.cube.size[k]+n<=(k===1?16:8)))
 const clashes=b=>{
  const around=boxes.filter(c=>c!==b&&near(b,c,4*step))
  return around.filter(c=>exposed(b,c,gap,around)).length
 }
 const set=(group,n)=>{for(const {cube} of group)if(n)cube.inflate=n;else delete cube.inflate}
 for(let pass=0;pass<12;pass++){
  let open=0
  for(const group of groups){
   const total=()=>group.reduce((n,b)=>n+clashes(b),0)
   const before=group[0].cube.inflate??0,start=total()
   if(!start)continue
   let best=[start,before]
   for(const n of steps.filter(n=>group.every(b=>fits(b,n)))){
    set(group,n)
    const count=total()
    if(count<best[0])best=[count,n]
    if(!count)break
   }
   set(group,best[1]);open+=best[0]
  }
  if(!open)return
 }
 throw Error('Overlapping faces in '+p.id+': '+conflicts(cubes,gap).map(pair=>pair.map(c=>c.paint+'@'+c.origin).join(' ~ ')).join('; '))
}
