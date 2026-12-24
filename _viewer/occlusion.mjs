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
 return mask
}

export function setPortalMask(mask,enabled,clip,width,height){
 mask.visible=enabled&&['summon','death'].includes(clip?.split('.').pop())
 if(mask.visible)mask.scale.set(width,height,width)
}
