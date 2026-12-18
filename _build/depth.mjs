// Bedrock 1.26.71.1 mixes parallel faces 0.04 model units apart from 32 blocks and
// 0.16 apart from 48 blocks at entity scale 1.
export const clearance=.24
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
export function corners(cube){
 const b=box(cube)
 return [...Array(8).keys()].map(n=>b.center.map((v,i)=>v+axes.reduce((sum,k)=>sum+b.axis[k][i]*half(b,k)*(n>>k&1?1:-1),0)))
}
const reach=b=>Math.hypot(...axes.map(k=>half(b,k)))
function exposed(a,b,gap,boxes){
 for(const k of axes)for(const side of [-1,1]){
  const normal=a.axis[k].map(v=>v*side)
  const m=axes.find(i=>Math.abs(dot(normal,b.axis[i]))>.9999)
  if(m===undefined)continue
  const level=dot(a.center,normal)+half(a,k),other=dot(b.center,normal)+half(b,m)
  if(Math.abs(level-other)>=gap)continue
  const order=level-other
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
   if(!cover)return {order}
  }
 }
 return undefined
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
export function separateFaces(id,bones,{step=clearance,block=false}={}){
 const gap=step-.01,cubes=bones.flatMap(b=>b.cubes),boxes=cubes.map(b=>({...box(b),base:b.inflate??0}))
 const key=b=>[Math.abs(b.center[0]),...b.center.slice(1),...b.cube.size,...(b.cube.rotation??[]).map(Math.abs)].map(v=>v.toFixed(2)).join()
 const groups=Object.values(Object.groupBy(boxes,key)).flatMap(g=>g.length===2&&!exposed(...g,gap,boxes)?[g]:g.map(b=>[b]))
 const steps=[0,1,-1,2,-2,3,-3,4,-4,5,6].map(n=>+(n*step).toFixed(2))
 const ends=k=>[Math.min(k===1?0:-8,...cubes.map(c=>c.origin[k])),Math.max(k===1?16:8,...cubes.map(c=>c.origin[k]+c.size[k]))]
 const cell=axes.map(ends)
 const fits=(b,n)=>Math.min(...b.cube.size)/2+b.base+n>.25&&(!block||n<=0||b.cube.origin.every((v,k)=>v-n>=cell[k][0]&&v+b.cube.size[k]+n<=cell[k][1]))
 const clashes=b=>{
  const around=boxes.filter(c=>c!==b&&near(b,c,4*step))
  return around.filter(c=>exposed(b,c,gap,around)).length
 }
 const set=(group,n)=>{for(const {cube,base} of group){
  const inflate=+(base+n).toFixed(4)
  if(inflate)cube.inflate=inflate;else delete cube.inflate
 }}
 const rank=new Map(boxes.map((b,i)=>[b,i]))
 const over=(group,around)=>group.reduce((sum,b)=>around.filter(c=>c!==b&&near(b,c,gap)).reduce((n,c)=>{
  const hit=exposed(b,c,gap,boxes.filter(d=>near(b,d,gap)))
  return n+(hit?Math.sign(Math.abs(hit.order)>1e-4?hit.order:rank.get(b)-rank.get(c)):0)
 },sum),0)
 const raised=groups.filter(group=>over(group,boxes)>0)
 for(let pass=0;pass<12;pass++){
  let moved=false
  for(const group of pass?groups:raised){
   const total=()=>group.reduce((n,b)=>n+clashes(b),0)
   const before=(group[0].cube.inflate??0)-group[0].base,start=total()
   if(!start)continue
   moved=true
   let best=[start,before]
   for(const n of (pass?steps:steps.slice(0,4).filter(n=>n>=0)).filter(n=>group.every(b=>fits(b,n)))){
    set(group,n)
    const count=total()
    if(count<best[0])best=[count,n]
    if(!count)break
   }
   set(group,best[1])
  }
  if(pass&&!moved)return
 }
 throw Error('Overlapping faces in '+id+': '+conflicts(cubes,gap).map(pair=>pair.map(c=>c.paint+'@'+c.origin).join(' ~ ')).join('; '))
}
