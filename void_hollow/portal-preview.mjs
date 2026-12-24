import fs from 'node:fs'
import {PNG} from 'pngjs'
import {threshold} from '../_viewer/occlusion.mjs'

// The offline rasterizer uses file-space axes. Its top and bottom faces
// traverse the signed UVs directly, unlike the mirrored WebGL model.
export function portalPreview(dir,id,bones){
 const read=path=>JSON.parse(fs.readFileSync(dir+'RP/'+path))
 const client=read('entity/'+id+'.entity.json')['minecraft:client_entity'].description
 const control=read('render_controllers/'+id+'.json').render_controllers[Object.keys(client.render_controllers[1])[0]]
 const mask=read('models/entity/'+id+'.geo.json')['minecraft:geometry'].find(g=>g.description.identifier===client.geometry.clip_event)
 const cells=new Map()
 for(const bone of mask.bones){
  const original=bones.find(b=>b.name===bone.name)
  bone.cubes?.forEach((cube,i)=>cells.set(original.cubes[i],cube.uv))
 }
 const maps=Object.fromEntries(['death','summon'].map(k=>[k,PNG.sync.read(fs.readFileSync(dir+'RP/'+client.textures[k+'_time']+'.png'))]))
 return (key,t)=>{
  if(!maps[key])return null
  const {data,width}=maps[key]
  const limit=threshold(control.overlay_color.a,key==='summon'?t:0,key==='death'?t:0)*255
  return (cube,n)=>{
   const faces=cells.get(cube)
   if(!faces)return null
   const face=faces[n[0]?(n[0]>0?'west':'east'):n[1]?(n[1]>0?'up':'down'):n[2]>0?'south':'north']
   if(!face)return ()=>false
   const {uv:[x,y],uv_size:[dx,dy]}=face
   return (u,v)=>data[4*(Math.floor(y+v*dy)*width+Math.floor(x+u*dx))+3]>=limit
  }
 }
}
