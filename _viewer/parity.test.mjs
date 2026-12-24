import {createFloor,fitFloor} from './floor.mjs'
import assert from 'node:assert/strict'
import * as T from 'three'
import {actorYaw,fieldCamera,frameView} from './camera.mjs'
import {createRig} from './rig.mjs'

const near=(actual,expected)=>assert(Math.abs(actual-expected)<1e-6,actual+' vs '+expected)
near(T.MathUtils.radToDeg(actorYaw(36)),35.15625)
const board=createFloor()
for(const span of [4,32,53.5,128,521]){
 fitFloor(board,span)
 const map=board.material.map
 for(const axis of ['x','y']){
  near(board.scale[axis]/map.repeat[axis]/map.image.width,16)
  const tileAt=position=>Math.floor((position/board.scale[axis]+.5)*map.repeat[axis]*2)
  assert.equal(tileAt(0)%2,0)
  assert.equal(tileAt(-7.99),tileAt(7.99))
  assert.equal(tileAt(-8.01),tileAt(0)-1)
  assert.equal(tileAt(8.01),tileAt(0)+1)
  assert(board.scale[axis]>=span*1.2)
 }
}
const field={eye:[0,0,10],target:[0,0,0],origin:[0,0,0],yaw:180,scale:16,
 width:1920,height:1057,fx:917.25,fy:915.58,cx:960,cy:527.75,crop:[710,279,500,500]}
const cam=fieldCamera(field)
cam.updateMatrixWorld()
const v=new T.Vector3(1,1,0).project(cam)
near((v.x+1)*250,250+field.fx/10)
near((1-v.y)*250,field.cy-279-field.fy/10)
for(const view of [new T.OrthographicCamera(),new T.PerspectiveCamera()]){
 view.position.z=20
 view.updateMatrixWorld()
 const point=new T.Vector3(1,1,0)
 const a=point.clone().project(frameView(view,400,600,24))
 const b=point.clone().project(frameView(view,400,400,24))
 near(a.x,b.x)
 near(a.y*600,b.y*400)
}

const model={resolution:{width:16,height:16},elements:[],
 outliner:[{uuid:'a',name:'wheel',origin:[0,0,0],children:[]}],
 animations:[{name:'idle',animators:{a:{type:'bone',keyframes:[
  {channel:'rotation',time:0,data_points:[{x:90,y:0,z:0}]}
 ]}}}]}
function angle(pack){
 const r=createRig(model,[],pack)
 r.pose('idle',.5)
 return r.parts.get('a').group.rotation.x
}
near(angle(),-Math.PI/2)
near(angle({idle:{}}),0)
near(angle({idle:{bones:{wheel:{rotation:{'0.00':[0,0,0],'1.00':[60,0,0]}}}}}),-Math.PI/6)
assert.throws(()=>createRig(model,[],{idle:{bones:{bad:{}}}}),/Missing pack bone/)
const face={texture:0}
const plane={type:'cube',uuid:'sheet',from:[0,0,0],to:[2,0,4],box_uv:true,uv_offset:[1,2],
 faces:{up:face,down:face}}
const sheet=createRig({...model,elements:[plane],outliner:['sheet'],animations:[]},[new T.MeshBasicMaterial()])
const uv=sheet.root.children[0].geometry.attributes.uv
near(uv.getY(8),1-6/16)
near(uv.getY(12),1-2/16)
near(uv.getY(14),1-6/16)
console.log('PASS camera projection, captured yaw, source selection and isolated clips')
