// A box occludes an interior face only if every exit ray hits a solid texel.
// Restrict the test to static box UVs sharing one rigid bone and texture.
const cache=new WeakMap()
const axes=[[0,-1,5],[0,1,7],[1,-1,4],[1,1,1],[2,-1,6],[2,1,8]]
function opaque(c,{data,width,height}){
 const [w,h,d]=c.size,[u,v]=c.uv
 if(![w,h,d,u,v].every(Number.isInteger)||u<0||v<0||u+2*(w+d)>width||v+h+d>height)return false
 for(let j=0;j<h+d;j++)for(let i=0;i<2*(w+d);i++){
  if(j<d&&(i<d||i>=d+2*w))continue
  if(data[4*((j+v)*width+i+u)+3]!==255)return false
 }
 return true
}
export function hiddenFaces(bones,texture){
 if(!cache.has(bones))cache.set(bones,new WeakMap())
 const maps=cache.get(bones)
 if(maps.has(texture))return maps.get(texture)
 const result=new Map()
 maps.set(texture,result)
 for(const {cubes} of bones){
  const boxes=cubes.filter(c=>!c.rotation&&Array.isArray(c.uv)&&!c.mirror&&c.size.every(x=>x>0))
  if(boxes.length<2)continue
  const solid=boxes.filter(c=>opaque(c,texture))
  for(const cube of boxes)for(const [axis,end,key] of axes){
   const inside=solid.some(other=>other!==cube&&cube.origin.every((x,k)=>{
    const margin=(other.inflate??0)-.01
    const min=x-(cube.inflate??0),max=x+cube.size[k]+(cube.inflate??0)
    return (k===axis&&end>0?max:min)>other.origin[k]-margin&&
     (k===axis&&end<0?min:max)<other.origin[k]+other.size[k]+margin
   }))
   if(!inside)continue
   if(!result.has(cube))result.set(cube,new Set())
   result.get(cube).add(key)
  }
 }
 return result
}
