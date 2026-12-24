import {createFloor,fitFloor} from './floor.mjs'
import assert from 'node:assert/strict'
import * as T from 'three'
import {actorYaw,fieldCamera,frameView} from './camera.mjs'
import {createActor} from './renderdragon.mjs'
import {createRig} from './rig.mjs'
import fs from 'node:fs'
import {tracked} from '../_build/files.mjs'
import {playlist,sampleReel} from '../_motion/playlist.mjs'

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

// Explicit hit keys take precedence and a transient zero is not a hidden effect.
for(const [idle,hit,expected] of [
 [[0,0,0],{},.00001],
 [[0,0,0],{scale:[2,2,2]},2],
 [{'0':[0,0,0],'1':[1,1,1]}, {},1]
]){
 const r=createRig({...model,animations:[{name:'idle'},{name:'hit'}]},[],{
  idle:{bones:{wheel:{scale:idle}}},hit:{bones:{wheel:hit}}
 })
 r.pose('hit',.25)
 near(r.parts.get('a').group.scale.x,expected)
}

// The RP drives both rotors with client variables. Scrubbing must restore the same angles.
{
 const read=file=>JSON.parse(fs.readFileSync('void_hollow/lens_copter/'+file))
 const source=read('lens_copter.bbmodel')
 const clips=read('RP/animations/lens_copter.animation.json').animations
 const description=read('RP/entity/lens_copter.entity.json')['minecraft:client_entity'].description
 const actor=createActor(source,{
  description,controllers:read('RP/render_controllers/lens_copter.json').render_controllers,
  animationControllers:read('RP/animation_controllers/lens_copter.json').animation_controllers,
  materials:read('RP/materials/entity.material').materials,
  geometries:read('RP/models/entity/lens_copter.geo.json')['minecraft:geometry']
 },{},{tracks:clips,clips})
 const driver=createRig(source,[],clips)
 for(const action of ['idle','fly','attack','ranged']){
  const name=description.animations[action]
  const sample=time=>{
   actor.pose(name,time,{},null,driver)
   return [driver,...actor.rigs].flatMap(rig=>{
    const bone=id=>[...rig.parts.values()].find(p=>p.group.name===id).group
    return [bone('rotor').rotation.y,bone('stern').rotation.x]
   })
  }
  const start=sample(.1),later=sample(.2)
  for(const [i,angle] of later.entries()){
   assert(Math.abs(angle-start[i])>.01,action+' stationary '+(i%2?'stern':'rotor'))
   near(angle,later[i%2])
  }
  assert.deepEqual(sample(.1),start)
 }
 actor.dispose()
 console.log('PASS Lens Copter client-driven rotors and seeking')
}

// A hit is an overlay in Bedrock. Test both track sources and seek into it
// from a visible portal so stale state cannot mask a missing channel.
let portals=0
for(const file of tracked('*.bbmodel').filter(f=>f.startsWith('void_hollow/'))){
 const m=JSON.parse(fs.readFileSync(file))
 const hit=m.animations?.find(c=>c.name.endsWith('.hit'))?.name
 if(!hit)continue
 const prefix=hit.slice(0,-3)
 const folder=file.slice(0,file.lastIndexOf('/'))+'/RP/animations/'
 const pack=Object.assign({},...fs.readdirSync(folder).filter(f=>f.endsWith('.json')).map(f=>JSON.parse(fs.readFileSync(folder+f)).animations))
 for(const source of [pack,null]){
  const rig=createRig(m,[],source)
  const bones=[...rig.parts.values()].map(p=>p.group)
  const portal=bones.find(g=>g.name==='portal')
  if(!portal)continue
  portals++
  const effects=bones.filter(g=>/^(portal$|bolt_|fx_)/.test(g.name))
  rig.pose(prefix+'summon',.5)
  assert(portal.scale.x>.001,file+' summon')
  for(let tick=0;tick<=Math.round(pack[hit].animation_length*20);tick++){
   rig.pose(hit,tick/20)
   for(const g of effects)assert(g.scale.length()<.001,file+' '+g.name+' hit tick '+tick)
  }
  rig.pose(prefix+'death',pack[prefix+'death'].animation_length*.6)
  assert(portal.scale.x>.001,file+' death')
  if(file.endsWith('/eclipse_engine.bbmodel')){
   const clips=Object.fromEntries(Object.entries(pack).map(([n,v])=>[n.split('.').pop(),v]))
   const frame=sampleReel(playlist(clips),356)
   assert.equal(frame.entry.key,'hit')
   rig.pose(prefix+frame.entry.key,frame.time)
   assert(portal.scale.length()<.001,'ALL at 17.80s')
  }
 }
}
assert(portals>0)
console.log('PASS hit overlay visibility for',portals,'portal rigs across both track sources')
