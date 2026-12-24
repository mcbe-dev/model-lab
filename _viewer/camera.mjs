import * as T from 'three'

// Frame the same central square on wide displays, mobile and GIF output.
export function frameView(camera,width,height,span){
 if(camera.isPerspectiveCamera){
  camera.aspect=width/height
  camera.fov=T.MathUtils.radToDeg(2*Math.atan(Math.tan(Math.PI/6)*Math.max(1,height/width)))
 }else{
  const half=span/2/Math.min(width,height)
  Object.assign(camera,{left:-width*half,right:width*half,top:height*half,bottom:-height*half})
 }
 camera.updateProjectionMatrix()
 return camera
}

// A fixed actor's network yaw is stepped in 1/256 turns. Do not quantize
// individual joints or the orbit camera.
export function actorYaw(degrees){
 return Math.trunc(degrees*256/360)*2*Math.PI/256
}

// Convert a free camera and an actor origin in blocks to editor units.
// The crop is applied to the original projection, including off-axis views.
export function fieldCamera({eye,target,origin,yaw,scale,width,height,fx,fy,cx=width/2,cy=height/2,crop=[0,0,width,height]}){
 const [left,top,w,h]=crop
 const camera=new T.PerspectiveCamera(T.MathUtils.radToDeg(2*Math.atan(height/(2*fy))),width/height,.01,10000)
 const view=new T.Vector3(...eye)
 const axis=new T.Vector3(0,1,0),turn=actorYaw(yaw)-Math.PI
 camera.position.copy(view)
 camera.lookAt(new T.Vector3(...target))
 camera.position.sub(new T.Vector3(...origin)).multiplyScalar(16/scale).applyAxisAngle(axis,turn)
 camera.quaternion.premultiply(new T.Quaternion().setFromAxisAngle(axis,turn))
 camera.setViewOffset(width,height,left+width/2-cx,top+height/2-cy,w,h)
 camera.aspect=width*fy/(height*fx)
 camera.updateProjectionMatrix()
 return camera
}
