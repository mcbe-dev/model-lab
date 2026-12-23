// Hand-held models for the five Hollow items. Each prop hangs from a single
// grip_root bone that the attachable binds to the item slot. Cubes use the
// collection's paint styles, so the props share the basalt, crystal and ivory
// ramps of the blocks and creatures. Coordinates are exported Bedrock units.
import {rotation,linear} from './rig.mjs'
const {sin,cos,PI}=Math
const round=v=>+v.toFixed(3)

function kit(grip){
 const cubes=[]
 // Horizontal center, bottom and depth center, as in the block and creature kits.
 const box=(x,y,z,w,h,d,paint='rock',rotation)=>{
  const cube={origin:[x-w/2,y,z-d/2].map(round),size:[w,h,d],paint}
  if(rotation){
   cube.rotation=rotation
   cube.pivot=cube.origin.map((v,i)=>round(v+cube.size[i]/2))
  }
  cubes.push(cube)
 }
 // A spire leans by `lean` degrees about Z (positive leans toward +X) and
 // turns by `turn` degrees about Y. Its base sits at (x,y,z).
 const spire=(x,y,z,parts,lean=0,turn=0)=>{
  const a=lean*PI/180
  let along=0
  for(const [w,h,paint] of parts){
   const mid=along+h/2,cx=x+sin(a)*mid,cy=y+cos(a)*mid
   box(cx,cy-h/2,z,w,h,w,paint,lean||turn?[0,turn,lean]:undefined)
   along+=h
  }
 }
 // Boxes that turn together about (x,y,z). A part is [x,y,z,w,h,d,paint] seen from that point.
 const turned=(x,y,z,angles,parts)=>{
  const m=rotation(angles)
  for(const [a,b,c,w,h,d,paint] of parts){
   const [cx,cy,cz]=linear(m,[a,b+h/2,c])
   box(x+cx,y+cy-h/2,z+cz,w,h,d,paint,angles)
  }
 }
 const bones=[
  {name:'grip_root',pivot:grip,binding:'q.item_slot_to_bone_name(c.item_slot)'},
  {name:'body',parent:'grip_root',pivot:grip,cubes}
 ]
 return {box,spire,turned,bones}
}

// Hold poses: [position, rotation] per camera. Positive X rotation tips the
// top of the prop forward, away from the player.
const upright={first:[[-5.5,-2,-3],[38,-120,-63]],third:[[0.5,-1.5,1],[0,0,0]]}
const tool={first:[[-4.5,-1,-2],[60,-110,-40]],third:[[0,-1,-1],[52,0,0]]}

export const models={
 star_shard(){
  // A splinter still fused to a basalt chip, held upright like a gem.
  const {box,spire,bones}=kit([0,2,0])
  box(0,0,0,6,2,5,'ashlar')
  box(-0.5,2,0.5,4,1,3,'ledge')
  spire(0,3,0,[[3,7,'crystal'],[2,2,'pink'],[1,1,'spark']],-6,0)
  spire(1.8,2.5,-0.6,[[2,4,'crystal'],[1,1,'spark']],28,20)
  spire(-1.9,2.5,1,[[2,3,'amethyst'],[1,1,'pink']],-34,-15)
  return {bones,hold:upright,span:20,center:6.5,grip:'basalt chip under the crystal'}
 },
 owlet_feather(){
  const {turned,bones}=kit([0,1.5,0])
  // The quill bows to one side. `at` finds a point on it and the lean there.
  const quill=[[4,-14,1,'calamus'],[4,-7,2,'shaft'],[4,1,2,'shaft'],[2,9,2,'shaft']]
  const at=t=>{
   let p=[1.6,0,0]
   for(const [i,[h,lean]] of quill.entries()){
    const l=i===quill.length-1?t:Math.min(t,h),v=linear(rotation([0,0,lean]),[0,l,0])
    p=p.map((c,k)=>c+v[k]);t-=l
    if(t<=0)return {p,lean}
   }
  }
  let t=0
  for(const [h,lean,d,paint] of quill){
   turned(...at(t).p,[0,0,lean],[[0,0,0,1,h,d,paint]])
   t+=h
  }
  // Plates of barbs: [distance up the quill, width, length, angle to the quill, paint]. Each fans
  // out over the foot of the next one, so the edge is notched and the blade stays closed.
  const vane={
   '-1':[[3.3,1,3,19,'barb'],[4.7,2,3,15,'barb'],[6.7,2,4,13,'barb'],[8.9,2,4,8,'band'],[11.2,1,3,4,'band']],
   1:[[3,1,3,23,'barb'],[4.4,2,3,20,'barb'],[6.2,2,4,22,'barb'],[8.6,3,4,10,'band'],[11.3,2,3,1,'band']]
  }
  for(const s of [-1,1])for(const [i,[t,w,h,angle,paint]] of vane[s].entries()){
   const {p:[x,y],lean}=at(t)
   turned(x,y,[.25,-.25,0][i%3],[0,0,lean+s*angle],[[s*w/2,0,0,w,h,1,paint+(s<0?'_left':'_right')]])
  }
  const {p:[x,y],lean}=at(13.2)
  turned(x,y,0,[0,0,lean+4],[[.2,0,0,2,2,1,'tip']])
  return {bones,hold:tool,span:20,center:7.8,grip:'bare quill'}
 },
 duskcap_skewer(){
  // Three roasted Duskcaps of different sizes, each a little askew on a thin pick.
  const {box,turned,bones}=kit([0,1.5,0])
  box(0,0,0,1,17,1,'pick')
  box(0,.8,0,2,3,2,'wrap')
  turned(0,4.2,0,[3,14,-5],[[0,0,0,4,1,4,'gills'],[0,1,0,6,2,6,'roast'],[0,3,0,4,1,4,'crown']])
  turned(.2,9.2,0,[-5,-24,7],[[0,0,0,3,1,3,'gills'],[0,1,0,5,1,5,'roast'],[0,2,0,3,1,3,'crown']])
  turned(-.1,13.1,0,[5,38,-7],[[0,0,0,2,1,2,'gills'],[0,1,0,4,1,4,'roast'],[0,2,0,2,1,2,'crown']])
  return {bones,hold:tool,span:20,center:8,grip:'wrapped pick below the first cap'}
 },
 gloom_nectar(){
  // A round flask of glowing nectar in a basalt cage. The ribs bend in over the shoulders.
  const {box,turned,bones}=kit([0,4,0])
  box(0,0,0,5,1,5,'ledge')
  box(0,1,0,7,5,5,'flask')
  box(0,1,0,5,5,7,'flask')
  box(0,6,0,5,1,5,'glass')
  box(0,7,0,3,2,3,'glass')
  for(const x of [-2.75,2.75])for(const z of [-2.75,2.75]){
   box(x,.6,z,1,5,1,'rib')
   turned(x,5.4,z,[z<0?-42:42,x*z>0?45:-45,0],[[0,0,0,1,3,1,'rib']])
  }
  box(0,9,0,4,1,4,'collar')
  box(0,10,0,2,2,2,'cork')
  turned(0,10.4,0,[0,45,0],[[0,0,0,3,1,3,'wrap']])
  return {bones,hold:upright,span:18,center:6,grip:'middle of the caged flask'}
 },
 crystal_tuning_fork(){
  // A violet metal fork on a basalt grip with a star crystal set into the grip.
  const {box,turned,bones}=kit([0,3.5,0])
  box(0,0,0,3,1,3,'ledge')
  box(0,1,0,2,5,2,'ashlar')
  turned(0,2.4,0,[0,45,0],[[0,0,0,3,2,3,'crystal']])
  box(0,5.4,0,3,1,3,'collar')
  box(0,6.4,0,2,2,2,'metal')
  // The yoke opens like a U and the tines thin towards their tips.
  for(const s of [-1,1]){
   turned(s*.2,7.5,s*.12,[0,0,s*56],[[0,0,0,2,3,3,'metal']])
   turned(s*2.55,8.7,0,[0,0,-s*1.5],[[0,0,0,2,4,2,'metal'],[0,4,0,1,2,1,'metal'],[0,6,0,1,1,1,'ivorytip']])
  }
  return {bones,hold:tool,span:20,center:8,grip:'crystal on the basalt grip'}
 }
}
