import * as T from 'three'
import Molang from 'molangjs'

const parser = new Molang()
const vector = a => new T.Vector3(...a)
const radians = Math.PI / 180
const rotation = a => new T.Euler(...a.map(v=>v*radians),'ZYX')

// BoxGeometry orders faces +X, -X, +Y, -Y, +Z, -Z. Editor X is mirrored.
export function boxUV([u,v], [x,y,z]) {
 return [
  [u,v+z,u+z,v+z+y], [u+z+x,v+z,u+2*z+x,v+z+y],
  [u+z+x,v+z,u+z,v],
  // Flat wings share a plane. Its underside reads the atlas in reverse V.
  y===0?[u+z+2*x,v,u+z+x,v+z]:[u+z+2*x,v+z,u+z+x,v],
  [u+2*z+x,v+z,u+2*z+2*x,v+z+y], [u+z,v+z,u+z+x,v+z+y]
 ]
}
export const faces = ['east','west','up','down','south','north']
export function createRig(model, materials=[], animations=null) {
 const root = new T.Group(), locators = new Map(), parts = new Map(), elements = new Map(model.elements.map(e=>[e.uuid,e]))
 const {width,height}=model.resolution
 function add(parent,node,origin) {
  if (typeof node==='string') {
   const e=elements.get(node)
   if(e.type==='locator'){
    const locator=new T.Object3D()
    locator.position.copy(vector(e.position)).sub(origin)
    parent.add(locator)
    locators.set(e.name,locator)
    return
   }
   if (!materials.length || e.type!=='cube') return
   const size=vector(e.to).sub(vector(e.from))
   const geom=new T.BoxGeometry(...size.clone().addScalar(2*(e.inflate||0)).toArray())
   // three.js BoxGeometry reverses the +X, +Y and +Z normals of a box without thickness.
   size.toArray().forEach((length,axis)=>{
    if(length+2*(e.inflate||0)===0)for(let k=0;k<4;k++)geom.attributes.normal.setComponent(axis*8+k,axis,1)
   })
   const uv=geom.attributes.uv, bounds=e.box_uv?boxUV(e.uv_offset,size.toArray()):null
   const mats=faces.map((name,i)=>{
    const face=e.faces[name]
    if (!face || face.texture===null) {geom.groups[i].count=0;return materials[0]}
    const [u,v,s,t]=bounds?.[i]??face.uv
    let corners=[[u,v],[s,v],[u,t],[s,t]]
    for(let j=0;j<(face.rotation||0)/90;j++) corners=[corners[2],corners[0],corners[3],corners[1]]
    corners.forEach(([x,y],k)=>uv.setXY(i*4+k,x/width,1-y/height))
    return materials[face.texture]??materials[0]
   })
   const pivot=vector(e.origin??[0,0,0])
   geom.translate(...vector(e.from).addScaledVector(size,.5).sub(pivot).toArray())
   const mesh=new T.Mesh(geom,geom.groups.every(g=>g.count>0)&&mats.every(m=>m===mats[0])?mats[0]:mats)
   mesh.position.copy(pivot).sub(origin)
   if(e.rotation)mesh.rotation.copy(rotation(e.rotation))
   parent.add(mesh)
   return
  }
  const group=new T.Group(), pivot=vector(node.origin), base=pivot.clone().sub(origin)
  group.name=node.name
  parent.add(group)
  parts.set(node.uuid,{group,base,rest:node.rotation??[0,0,0]})
  for(const child of node.children)add(group,child,pivot)
 }
 for(const node of model.outliner)add(root,node,new T.Vector3())
 const clips=new Map()
 const named=new Map([...parts.values()].map(p=>[p.group.name,p]))
 for(const clip of model.animations??[]) {
  const tracks=[]
  // The editor can bake synthetic wheel and rotor motion. A single
  // Bedrock clip instead uses only the channels shipped in its RP.
  const source=animations?.[clip.name]
  if(animations&&!source)throw Error('Missing pack clip '+clip.name)
  if(source)for(const [name,channels] of Object.entries(source.bones??{})){
   const part=named.get(name)
   if(!part)throw Error('Missing pack bone '+name)
   for(const channel of ['position','rotation','scale']){
    const track=channels[channel]
    if(!track)continue
    if(channel==='rotation'&&channels.relative_to?.rotation==='entity'&&String(track).includes('camera_rotation')){
     tracks.push({part,channel:'billboard'})
     continue
    }
    const points=Array.isArray(track)?[[0,track]]:Object.entries(track)
    const keys=points.map(([t,[x,y,z]])=>({time:Number(t),data_points:[{x,y,z}]})).sort((a,b)=>a.time-b.time)
    tracks.push({part,channel,keys})
   }
  }
  else for(const [key,anim] of Object.entries(clip.animators)) {
   if(anim.type!=='bone')continue
   for(const channel of ['position','rotation','scale']) {
    const keys=anim.keyframes.filter(k=>k.channel===channel).sort((a,b)=>a.time-b.time)
    if(keys.length)tracks.push({part:parts.get(key),channel,keys})
   }
  }
  clips.set(clip.name,{tracks,clip})
 }
 // Standalone hit previews lack Bedrock's underlying controller layer.
 // Carry over only effects hidden for the entire idle clip, never its motion
 // or a scale the hit explicitly animates. Resolve once for playback and export.
 for(const [name,{tracks}] of clips){
  if(name.split('.').pop()!=='hit')continue
  const idle=clips.get(name.slice(0,-3)+'idle')
  const scaled=new Set(tracks.filter(t=>t.channel==='scale').map(t=>t.part))
  for(const track of idle?.tracks??[]){
   if(track.channel!=='scale'||scaled.has(track.part))continue
   if(track.keys.every(k=>['x','y','z'].every(axis=>Number(k.data_points[0][axis])===0)))tracks.push(track)
  }
 }
 function pose(name,time,queries={},camera=null,variables={}) {
  parser.variables={...variables}
  const env={'query.anim_time':time,'query.life_time':time,...queries}
  for(const {group,base,rest} of parts.values()) {
   group.position.copy(base)
   group.rotation.copy(rotation(rest))
   group.scale.setScalar(1)
  }
  const value=s=>Number.isFinite(+s)?+s:parser.parse(s.replace(/\bq\./gi,'query.').replace(/\bv\./gi,'variable.'),env)
  for(const {part:{group,rest},channel,keys} of clips.get(name)?.tracks??[]) {
   if(channel==='billboard')continue
   let i=0
   while(i<keys.length-1&&keys[i].time<time)i++
   const b=keys[i],a=keys[Math.max(0,i-1)]
   const f=a===b?0:Math.min(1,(time-a.time)/(b.time-a.time))
   const [x,y,z]=['x','y','z'].map(k=>T.MathUtils.lerp(value(a.data_points[0][k]),value(b.data_points[0][k]),f))
   if(channel==='position')group.position.add(new T.Vector3(-x,y,z))
   if(channel==='rotation')group.rotation.copy(rotation([rest[0]-x,rest[1]-y,rest[2]+z]))
   if(channel==='scale')group.scale.set(x||.00001,y||.00001,z||.00001)
  }
  if(camera)for(const {part:{group},channel} of clips.get(name)?.tracks??[]){
   if(channel!=='billboard')continue
   const parent=group.parent.getWorldQuaternion(new T.Quaternion())
   group.quaternion.copy(parent.invert().multiply(camera.quaternion))
  }
  root.updateMatrixWorld(true)
 }
 pose(null,0)
 return {root,pose,parts,clips,locators}
}
