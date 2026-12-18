// Rotate the silhouette as a rigid unit, correcting each local pivot.
export function fall(bones,seconds){
 const corners=bones.flatMap(b=>b.cubes.flatMap(({origin:[x,y],size:[w,h],inflate:r=0})=>
  [x-r,x+w+r].flatMap(a=>[y-r,y+h+r].map(b=>[a,b]))))
 const mid=Math.max(...corners.map(v=>v[1]))*.38
 const result={}
 for(const {name,pivot:[x,y]} of bones){
  result[name]=[[0,0],[.1,-5],[.2,2],[.3,16],[.4,39],[.5,68],[.6,90],[.7,85],[.8,90],[seconds,90]].map(([t,angle])=>{
   const a=angle*Math.PI/180,s=Math.sin(a),c=Math.cos(a)
   const base=Math.min(...corners.map(([u,v])=>u*s+v*c))
   return [t,x*c-(y-mid)*s-x,x*s+y*c-base-y,0,0,0,angle].map(n=>+n.toFixed(4))
  })
 }
 return result
}
