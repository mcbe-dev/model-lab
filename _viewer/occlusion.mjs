import * as T from 'three'
import Molang from 'molangjs'

const parser=new Molang()
export function threshold(alpha,wake,fade){
 const value=parser.parse(alpha.replace(/\bv\./g,'variable.'),{'variable.void_wake':wake,'variable.void_fade':fade})
 if(!(value>0))throw Error('Invalid clip threshold '+alpha)
 return .5/value
}

// Order follows BoxGeometry in mirrored model space. Top and bottom
// start at the opposite corner in a Bedrock per-face UV declaration.
const sides=['east','west','up','down','south','north']
export function maskGeometry(source,cube,{texture_width:w,texture_height:h}){
 const geom=source.clone()
 geom.clearGroups()
 const uv=geom.attributes.uv
 for(const [i,key] of sides.entries()){
  const face=cube.uv[key]
  if(!face)continue
  const {uv:[x,y],uv_size:[dx,dy]}=face
  const [a,b,c,d]=i===2||i===3?[x+dx,y+dy,x,y]:[x,y,x+dx,y+dy]
  for(const [j,[u,v]] of [[a,b],[c,b],[a,d],[c,d]].entries())uv.setXY(4*i+j,u/w,1-v/h)
  geom.addGroup(6*i,6,0)
 }
 return geom
}

export async function attachPortal(rig,body,config){
 const file=await (await fetch(config.geometry)).json()
 const {description,bones}=file['minecraft:geometry'].find(g=>g.description.identifier===config.identifier)
 const maps={}
 await Promise.all(Object.entries(config.paths).map(async ([key,url])=>{
  const map=await new T.TextureLoader().loadAsync(url)
  map.colorSpace=T.NoColorSpace
  map.minFilter=map.magFilter=T.NearestFilter
  map.generateMipmaps=false
  maps[key]=map
 }))
 // Use the same vertex pipeline and the exact same model matrices for both passes.
 const depth=new T.MeshLambertMaterial({side:T.DoubleSide,colorWrite:false,alphaTest:.5,map:maps.summon})
 // A partially covered MSAA pixel may have its center outside the face.
 // Sample inside the primitive so a neighbouring folded cell cannot leak.
 depth.onBeforeCompile=shader=>{
  for(const stage of ['vertexShader','fragmentShader']){
   const chunk=stage==='vertexShader'?'uv_pars_vertex':'uv_pars_fragment'
   shader[stage]=shader[stage].replace('#include <'+chunk+'>',
    T.ShaderChunk[chunk].replace('varying vec2 vMapUv;', 'centroid varying vec2 vMapUv;'))
  }
 }
 const fx=body.clone()
 fx.onBeforeCompile=body.onBeforeCompile
 const groups=new Map([...rig.parts.values()].map(({group})=>[group.name,group]))
 const masks=[]
 for(const [name,group] of groups){
  const meshes=group.children.filter(m=>m.isMesh)
  if(/^(fx_|portal)/.test(name)){
   for(const mesh of meshes){
    mesh.material=Array.isArray(mesh.material)?mesh.material.map(()=>fx):fx
    mesh.renderOrder=3
   }
   continue
  }
  const cubes=bones.find(b=>b.name===name)?.cubes??[]
  if(cubes.length!==meshes.length)throw Error('Mask cube mismatch '+name)
  meshes.forEach((mesh,i)=>{
   const mask=new T.Mesh(maskGeometry(mesh.geometry,cubes[i],description),[depth])
   mask.visible=false
   mask.renderOrder=1
   mesh.renderOrder=2
   mesh.add(mask)
   masks.push(mask)
  })
 }
 return {
  update(name,time){
   const key=name?.split('.').pop()
   const fade=key==='death'?time:0,wake=key==='summon'?time:config.wake
   const active=wake<config.wake||fade>0
   // The rig uses a small nonzero scale to keep matrix inversions stable.
   // Suppress degenerate effects before rasterization at clip boundaries.
   for(const group of groups.values())group.visible=group.scale.lengthSq()>3.1e-10
   for(const mask of masks)mask.visible=active
   body.depthFunc=active?T.EqualDepth:T.LessEqualDepth
   fx.map=body.map
   if(active){
    depth.map=maps[fade>0?'death':'summon']
    depth.alphaTest=threshold(config.alpha,wake,fade)
   }
  },
  dispose(){for(const map of Object.values(maps))map.dispose()}
 }
}
