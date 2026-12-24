import * as T from 'three'
import {boxUV,createRig,faces} from './rig.mjs'
import {createState,evaluate,tick} from './entity-state.mjs'

// Parents, states and defines of the vanilla entity materials that need no extra shader inputs.
const vanilla={
 entity_static:{},
 'entity:entity_static':{'+defines':['USE_OVERLAY']},
 'entity_nocull:entity':{'+states':['DisableCulling']},
 'entity_change_color:entity_nocull':{'+defines':['USE_COLOR_MASK']},
 'entity_alphatest:entity_nocull':{'+defines':['ALPHA_TEST']},
 'entity_alphatest_one_sided:entity':{'+defines':['ALPHA_TEST']},
 'entity_alphatest_change_color:entity_change_color':{'+defines':['ALPHA_TEST']},
 'entity_alphablend:entity':{'+states':['Blending']},
 'entity_emissive:entity':{'+defines':['USE_EMISSIVE']},
 'entity_emissive_alpha:entity_nocull':{'+defines':['ALPHA_TEST','USE_EMISSIVE']},
 'entity_emissive_alpha_one_sided:entity':{'+defines':['ALPHA_TEST','USE_EMISSIVE']},
 'entity_emissive_layer_alpha_blend:entity_nocull':{'+defines':['USE_COLOR_MASK','ALPHA_TEST'],'+states':['Blending'],depthFunc:'Equal'},
 'entity_emissive_layer_alpha_test:entity_nocull':{'+defines':['USE_COLOR_MASK','ALPHA_TEST'],depthFunc:'Equal'},
 'entity_dissolve_layer0:entity':{'+defines':['TINTED_ALPHA_TEST'],'+states':['DisableColorWrite']},
 'entity_dissolve_layer1:entity':{'+defines':['ALPHA_TEST'],'-defines':['USE_OVERLAY'],depthFunc:'Equal'}
}
const vanillaControllers={'controller.render.default':{geometry:'Geometry.default',materials:[{'*':'Material.default'}],textures:['Texture.default']}}
const drawn=new Set(['USE_OVERLAY','USE_COLOR_MASK','ALPHA_TEST','TINTED_ALPHA_TEST','USE_EMISSIVE'])

export function resolveMaterial(name,custom={}){
 const table=new Map()
 for(const source of [vanilla,custom])for(const [key,value] of Object.entries(source)){
  if(typeof value!=='object')continue
  const [id,parent]=key.split(':')
  table.set(id,{parent,value})
 }
 function resolve(id,trail=[]){
  const entry=table.get(id)
  if(!entry||trail.includes(id))throw Error('Unknown material '+[...trail,id].join(' < '))
  const {'+states':addStates=[],'-states':dropStates=[],'+defines':addDefines=[],'-defines':dropDefines=[],states,defines,...own}=entry.value
  const base=entry.parent?resolve(entry.parent,[...trail,id]):{states:new Set(),defines:new Set()}
  const merge=(inherited,replaced,added,dropped)=>new Set([...(replaced??inherited),...added].filter(x=>!dropped.includes(x)))
  return {...base,...own,states:merge(base.states,states,addStates,dropStates),defines:merge(base.defines,defines,addDefines,dropDefines)}
 }
 const material=resolve(name)
 const missing=[...material.defines].filter(d=>!drawn.has(d))
 if(missing.length)throw Error('Material '+name+' needs '+missing.join(', '))
 return material
}

export function bucket({states,defines}){
 if(defines.has('TINTED_ALPHA_TEST')||defines.has('ALPHA_TEST')&&!states.has('Blending'))return 'alphatest'
 return states.has('Blending')?'blend':'opaque'
}

const compare={Never:'Never',Less:'Less',LessEqual:'LessEqual',Equal:'Equal',Greater:'Greater',GreaterEqual:'GreaterEqual',NotEqual:'NotEqual',Always:'Always'}
const depth=name=>T[compare[name]+'Depth']
const stencil=name=>T[compare[name]+'StencilFunc']
const op=name=>name==='Replace'?T.ReplaceStencilOp:T.KeepStencilOp
const factors={Zero:T.ZeroFactor,One:T.OneFactor,SourceAlpha:T.SrcAlphaFactor,OneMinusSrcAlpha:T.OneMinusSrcAlphaFactor,
 DestColor:T.DstColorFactor,SourceColor:T.SrcColorFactor,OneMinusDestColor:T.OneMinusDstColorFactor,OneMinusSrcColor:T.OneMinusSrcColorFactor}
const pairs=new Set(['One/Zero','SourceAlpha/OneMinusSrcAlpha','One/OneMinusSrcAlpha','OneMinusDestColor/OneMinusSrcColor','One/One','SourceAlpha/One','DestColor/Zero','DestColor/SourceColor'])

function blending({states,blendSrc='SourceAlpha',blendDst='OneMinusSrcAlpha'}){
 if(!states.has('Blending'))return {}
 if(!pairs.has(blendSrc+'/'+blendDst))return {transparent:true,blending:T.NoBlending}
 return {transparent:true,blending:T.CustomBlending,blendSrc:factors[blendSrc],blendDst:factors[blendDst],
  blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor}
}

function discardRule({defines}){
 if(defines.has('TINTED_ALPHA_TEST'))return 'if(diffuseColor.a*overlay.a<0.5)discard;'
 if(!defines.has('ALPHA_TEST'))return ''
 return 'if(diffuseColor.a<'+(defines.has('USE_EMISSIVE')||defines.has('USE_COLOR_MASK')?'1e-5':'0.5')+')discard;'
}

// One material per face direction when the two directions need different stencil operations.
export function createMaterials(definition){
 const {states,defines,depthFunc='Less',stencilRef=0,stencilReadMask=255}=definition
 const has=state=>states.has(state)
 const sides=has('DisableCulling')?[T.DoubleSide]:has('InvertCulling')?[T.BackSide]:[T.FrontSide]
 const face=side=>definition[side===T.BackSide?'frontFace':'backFace']??{}
 const split=has('EnableStencilTest')&&sides[0]===T.DoubleSide&&JSON.stringify(face(T.BackSide))!==JSON.stringify(face(T.FrontSide))
 const overlay={value:new T.Vector4(0,0,0,0)}
 return (split?[T.FrontSide,T.BackSide]:sides).map(side=>{
  const {stencilFunc='Always',stencilPassOp,stencilFailOp,stencilDepthFailOp}=face(side)
  const material=new T.MeshLambertMaterial({side,forceSinglePass:true,
   colorWrite:!has('DisableColorWrite'),depthWrite:!has('DisableDepthWrite'),
   depthTest:!has('DisableDepthTest'),depthFunc:depth(depthFunc),
   stencilWrite:has('EnableStencilTest'),stencilWriteMask:255,stencilFuncMask:stencilReadMask&255,stencilRef:stencilRef&255,
   stencilFunc:stencil(stencilFunc),stencilZPass:op(stencilPassOp),stencilFail:op(stencilFailOp),stencilZFail:op(stencilDepthFailOp),
   ...blending(definition)})
  material.userData.overlay=overlay.value
  const glow=defines.has('USE_EMISSIVE')
  const alpha=discardRule(definition)+(glow?'float glow=1.0-diffuseColor.a;':'')+
   (defines.has('USE_OVERLAY')?'diffuseColor.rgb=mix(diffuseColor.rgb,overlay.rgb,min(overlay.a,1.0));':'')
  material.onBeforeCompile=shader=>{
   shader.uniforms.overlay=overlay
   // MSAA pixel centers may fall beyond a folded UV cell. Sample the covered area.
   if(defines.has('TINTED_ALPHA_TEST')){
    for(const stage of ['vertexShader','fragmentShader']){
     const chunk=stage==='vertexShader'?'uv_pars_vertex':'uv_pars_fragment'
     shader[stage]=shader[stage].replace('#include <'+chunk+'>',
      T.ShaderChunk[chunk].replace('varying vec2 vMapUv;', 'centroid varying vec2 vMapUv;'))
    }
   }
   // Equal depth needs bit-identical positions from different programs.
   shader.vertexShader='invariant gl_Position;\n'+shader.vertexShader
   shader.fragmentShader='uniform vec4 overlay;\n'+shader.fragmentShader.replace('#include <alphatest_fragment>',alpha)
   if(glow)shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>','outgoingLight=mix(outgoingLight,diffuseColor.rgb,glow);\n#include <opaque_fragment>')
  }
  material.customProgramCacheKey=()=>alpha
  return material
 })
}

// Array.NAME[index] and Kind.NAME become positions in one flat list of keys.
export function reference(source,arrays={}){
 const keys=[],lists=new Map(Object.entries(arrays).map(([name,list])=>[name.toLowerCase(),list]))
 const key=name=>name.replace(/^(texture|geometry|material)\./i,'').toLowerCase()
 let rest=source,out=''
 for(let match;match=/\b(array|texture|geometry|material)\.[\w.]+/i.exec(rest);){
  out+=rest.slice(0,match.index)
  rest=rest.slice(match.index+match[0].length)
  if(match[1].toLowerCase()!=='array'){
   out+=keys.push(key(match[0]))-1
   continue
  }
  const list=lists.get(match[0].toLowerCase())
  if(!list?.length||!/^\s*\[/.test(rest))throw Error('Unknown array '+match[0])
  let end=rest.indexOf('['),level=0
  const open=end
  do{level+={'[':1,']':-1}[rest[end]]??0;end++}while(level&&end<rest.length)
  out+='('+keys.length+'+math.mod(math.max(0,math.floor('+rest.slice(open+1,end-1)+')),'+list.length+'))'
  keys.push(...list.map(key))
  rest=rest.slice(end)
 }
 const expression=out+rest
 return state=>keys[keys.length>1?evaluate(expression,state):0]
}

const glob=pattern=>RegExp('^'+pattern.replace(/[.+?^${}()|[\]\\]/g,'\\$&').replaceAll('*','.*')+'$','i')
const rules=list=>list.flatMap(Object.entries).map(([pattern,value])=>[glob(pattern),value])
const lower=entries=>new Map(Object.entries(entries).map(([key,value])=>[key.toLowerCase(),value]))

function project({description,bones},source){
 const elements=[],nodes=new Map(),outliner=[]
 const uuids=new Map()
 ;(function walk(list){for(const n of list)if(typeof n==='object'){uuids.set(n.name,n.uuid);walk(n.children)}})(source.outliner)
 const flip=([x,y,z])=>[-x,y,z],turn=([x,y,z])=>[-x,-y,z]
 for(const bone of bones){
  const node={name:bone.name,uuid:uuids.get(bone.name)??bone.name,origin:flip(bone.pivot??[0,0,0]),rotation:turn(bone.rotation??[0,0,0]),children:[]}
  nodes.set(bone.name,node)
  for(const {origin:[x,y,z],size:[w,h,d],uv,inflate=0,pivot,rotation} of bone.cubes??[]){
   const uuid=bone.name+'/'+node.children.length
   const boxes=Array.isArray(uv)?boxUV(uv,[w,h,d]):null
   elements.push({type:'cube',uuid,from:[-x-w,y,z],to:[-x,y+h,z+d],inflate,
    ...rotation&&{rotation:turn(rotation),origin:flip(pivot??[x+w/2,y+h/2,z+d/2])},
    faces:Object.fromEntries(faces.map((name,i)=>{
     if(boxes)return [name,{texture:0,uv:boxes[i]}]
     if(!uv[name])return [name,null]
     const [u,v]=uv[name].uv,[s,t]=uv[name].uv_size
     return [name,{texture:0,uv:['up','down'].includes(name)?[u+s,v+t,u,v]:[u,v,u+s,v+t]}]
    }))})
   node.children.push(uuid)
  }
 }
 for(const bone of bones)(nodes.get(bone.parent)?.children??outliner).push(nodes.get(bone.name))
 const names=new Set(nodes.keys()),ids=new Set([...nodes.values()].map(n=>n.uuid))
 return {names,model:{resolution:{width:description.texture_width,height:description.texture_height},elements,outliner,
  animations:(source.animations??[]).map(clip=>({...clip,animators:Object.fromEntries(Object.entries(clip.animators??{}).filter(([id])=>ids.has(id)))}))}}
}
const only=(animations,names)=>animations&&Object.fromEntries(Object.entries(animations).map(([key,clip])=>
 [key,{...clip,bones:Object.fromEntries(Object.entries(clip.bones??{}).filter(([bone])=>names.has(bone)))}]))

// Runs the pack's render controllers. Layers follow the opaque, alphatest and blend order of Bedrock.
export function createActor(source,pack,textures,{tracks=null,clips={},emissive=true}={}){
 const {description,controllers,materials,geometries,animationControllers}=pack
 const root=new T.Group(),placeholder=new T.MeshBasicMaterial()
 const rigs=new Map(),drawn=new Map(),used=new Map()
 for(const [key,id] of Object.entries(description.geometry)){
  const geometry=geometries.find(g=>g.description.identifier===id)
  if(!geometry)throw Error('Missing geometry '+id)
  const {names,model}=project(geometry,source)
  const rig=createRig(model,[placeholder],only(tracks,names)),meshes=[]
  rig.root.visible=false
  rig.root.traverse(o=>{if(o.isMesh)meshes.push(o)})
  rigs.set(key.toLowerCase(),{rig,meshes})
 }
 for(const [key,map] of Object.entries(textures)){
  if(!key.endsWith('_time'))continue
  map.colorSpace=T.NoColorSpace
  map.generateMipmaps=false
  map.minFilter=map.magFilter=T.NearestFilter
 }
 const state=createState(description,animationControllers,clips)
 const names=lower(description.materials),maps=lower(textures)
 const resolved=new Map([...names].map(([key,name])=>{
  const definition=resolveMaterial(name,materials)
  if(!emissive)definition.defines.delete('USE_EMISSIVE')
  return [key,definition]
 }))
 const layers=description.render_controllers.flatMap(entry=>typeof entry==='string'?[[entry,1]]:Object.entries(entry)).map(([name,condition],index)=>{
  const controller=controllers[name]??vanillaControllers[name]
  if(!controller)throw Error('Missing render controller '+name)
  const arrays=controller.arrays??{}
  return {index,condition,overlay:controller.overlay_color,
   geometry:reference(controller.geometry,arrays.geometries),
   texture:reference(controller.textures[0],arrays.textures),
   materials:rules(controller.materials).map(([test,value])=>[test,reference(value,arrays.materials)]),
   visibility:rules(controller.part_visibility??[])}
 })
 function materialsFor(layer,rule,key){
  const id=[layer.index,rule,key].join()
  if(!used.has(id)){
   const definition=resolved.get(key)
   if(!definition)throw Error('Missing material '+key)
   used.set(id,{passes:createMaterials(definition),start:{opaque:1000,alphatest:2000,blend:-1000}[bucket(definition)]})
  }
  return used.get(id)
 }
 function copies(layer,key,pass){
  const id=[layer.index,key,pass].join()
  if(!drawn.has(id))drawn.set(id,rigs.get(key).meshes.map(base=>{
   const mesh=new T.Mesh(base.geometry,Array.isArray(base.material)?[...base.material]:base.material)
   // A new batch also contains parts excluded by this layer on its first frame.
   mesh.visible=false
   mesh.matrixAutoUpdate=mesh.matrixWorldAutoUpdate=false
   mesh.matrixWorld=base.matrixWorld
   mesh.name=base.parent.name
   root.add(mesh)
   return mesh
  }))
  return drawn.get(id)
 }
 function draw(layer,at){
  const key=layer.geometry(at),map=maps.get(layer.texture(at))
  if(!rigs.has(key)||!map)throw Error('Render controller '+layer.index+' selects a missing '+(map?'geometry':'texture'))
  const shown=layer.visibility.map(([test,value])=>[test,!!evaluate(value,at)])
  const chosen=layer.materials.map(([test,pick],rule)=>[test,materialsFor(layer,rule,pick(at)),rule])
  const overlay=layer.overlay&&['r','g','b','a'].map(c=>evaluate(layer.overlay[c]??0,at))
  for(const [,{passes}] of chosen)for(const material of passes){
   if(!material.map!==!map)material.needsUpdate=true
   material.map=map
   if(overlay)material.userData.overlay.set(...overlay)
  }
  rigs.get(key).meshes.forEach(({parent:{name}},i)=>{
   if(rigs.get(key).meshes[i].parent.scale.lengthSq()<=3.1e-10)return
   if(shown.findLast(([test])=>test.test(name))?.[1]===false)return
   const match=chosen.findLast(([test])=>test.test(name))
   if(!match)return
   const [,{passes,start},rule]=match
   passes.forEach((material,pass)=>{
    const mesh=copies(layer,key,pass)[i]
    mesh.visible=true
    mesh.renderOrder=start+layer.index+rule/64+(pass+i/65536)/256
    mesh.material=Array.isArray(mesh.material)?mesh.material.fill(material):material
   })
  })
 }
 return {
  root,portal:!!description.geometry.clip_event,rigs:[...rigs.values()].map(r=>r.rig),body:rigs.get('default')?.rig??[...rigs.values()][0].rig,
  pose(name,time,queries,camera,driver){
   const at=this.clock(name,time,queries)
   const {variables}=state.at(name,time,queries)
   driver?.pose(name,at,queries,camera,variables)
   for(const rig of this.rigs)rig.pose(name,at,queries,camera,variables)
  },
  update(name,time,queries){
   for(const mesh of root.children)mesh.visible=false
   const at=state.at(name,time,queries)
   for(const layer of layers)if(evaluate(layer.condition,at))draw(layer,at)
  },
  // A clip whose clock is a script variable stops where that variable stops.
  clock(name,time,queries){
   const variable=/^\s*(?:v|variable)\.(\w+)\s*;?\s*$/i.exec(tracks?.[name]?.anim_time_update)?.[1]
   if(!variable)return time
   const value=t=>state.at(name,t,queries).variables['variable.'+variable.toLowerCase()]??0
   return value(tick)>value(0)?value(time):time
  },
  dispose(){
   root.removeFromParent()
   for(const {meshes} of rigs.values())for(const mesh of meshes)mesh.geometry.dispose()
   for(const {passes} of used.values())for(const material of passes)material.dispose()
   for(const map of maps.values())map.dispose()
   placeholder.dispose()
  }
 }
}
