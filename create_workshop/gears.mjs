// Right-handed plane axes in positive world X, Y, Z order.
export const planes = {x:[1,2,0], y:[2,0,1], z:[0,1,2]}
export const profiles = {
  small: {teeth:8, root:5.25, tip:8.75, width:2, depth:4},
  large: {teeth:16, root:13.25, tip:16.75, width:2, depth:4}
}
const mod=(x,n)=>((x%n)+n)%n
export function mesh(a,b){
  const [u,v,w]=planes[a.axis]
  const A=profiles[a.size], B=profiles[b.size]
  const delta=b.at.map((x,i)=>x-a.at[i])
  const d2=delta[u]**2+delta[v]**2
  const expected=A===B ? (A===profiles.small?1:4) : 2
  if(a.axis!==b.axis || delta[w]!==0 || d2!==expected || !delta.every(Number.isInteger))
    throw Error('Unsupported gear placement')
  // Measure contact from +v, the center of tooth zero.
  const contact=Math.atan2(-delta[u],delta[v])*180/Math.PI
  const ratio=-A.teeth/B.teeth
  const pitch=360/B.teeth
  const offset=mod(contact+180-ratio*contact-pitch/2,pitch)
  return {ratio,offset,pitch}
}
export function follow(source,edge){
  return {ratio:source.ratio*edge.ratio,
          offset:mod(source.offset*edge.ratio+edge.offset,edge.pitch)}
}
export function angle(node,reference){
  return mod(node.ratio*reference+node.offset,360)
}
export function compatible(a,b,size){
  const pitch=360/profiles[size].teeth
  return a.ratio===b.ratio && Math.abs(mod(a.offset-b.offset+pitch/2,pitch)-pitch/2)<1e-7
}
// Keep an unwrapped reference so a 2:1 reduction carries over complete input turns.
export function advance({degrees,rpm,tick},now){
  return degrees+(now-tick)*rpm*6/20
}


// Evaluate every already connected neighbor before accepting a placement.
export function attach(target,neighbors){
  if(!neighbors.length)throw Error('Choose a reference for an isolated component')
  const options=neighbors.map(({gear,node})=>follow(node,mesh(gear,target)))
  if(!options.every(n=>compatible(options[0],n,target.size)))
    throw Error('Conflicting phase or drive ratio')
  return options[0]
}
