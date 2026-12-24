import * as T from 'three'

// Bedrock entity + DisableColorWrite. Draw after the scenery and before
// opaque actors. A volume can hide parts above its top when viewed from below.
export function createDepthMask(){
 const box=new T.BoxGeometry(1,1,1)
 box.translate(0,-.5,0)
 const material=new T.MeshBasicMaterial({colorWrite:false,depthWrite:true,depthTest:true})
 const mask=new T.Mesh(box,material)
 mask.visible=false
 mask.renderOrder=-1

 // Bedrock's flame and heart probes stayed visible behind a depth-only
 // mask. After opaque meshes, mark pixels still owned by the box, then
 // restore just their far depth before drawing transparent sprites.
 const mark=new T.Mesh(box,new T.MeshBasicMaterial({
  colorWrite:false,depthWrite:false,depthFunc:T.EqualDepth,
  stencilWrite:true,stencilRef:1,stencilZPass:T.ReplaceStencilOp
 }))
 mark.renderOrder=1
 const restore=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
  vertexShader:'void main(){gl_Position=vec4(position.xy,1.0,1.0);}',
  fragmentShader:'void main(){gl_FragColor=vec4(0.0);}',
  colorWrite:false,depthWrite:true,depthFunc:T.AlwaysDepth,
  stencilWrite:true,stencilRef:1,stencilFunc:T.EqualStencilFunc,stencilZPass:T.ZeroStencilOp
 }))
 restore.frustumCulled=false
 restore.renderOrder=2
 mask.add(mark,restore)
 return mask
}

export function setPortalMask(mask,enabled,clip,width,height){
 mask.visible=enabled&&['summon','death'].includes(clip?.split('.').pop())
 if(mask.visible)mask.scale.set(width,height,width)
}
