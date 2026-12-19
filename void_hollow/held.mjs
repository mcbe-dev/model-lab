// Hand-held models for the five Hollow items. Each prop hangs from a single
// grip_root bone that the attachable binds to the item slot. Cubes use the
// collection's paint styles, so the props share the basalt, crystal and ivory
// ramps of the blocks and creatures. Coordinates are exported Bedrock units.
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
 const bones=[
  {name:'grip_root',pivot:grip,binding:'q.item_slot_to_bone_name(c.item_slot)'},
  {name:'body',parent:'grip_root',pivot:grip,cubes}
 ]
 return {box,spire,bones}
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
  // A flat basalt-grey flight feather with an ivory rachis and violet tip.
  const {box,bones}=kit([0,1.5,0])
  box(0,0,0,1,3,1,'bone')
  box(0,3,0,1,12,2,'ivory')
  // The trailing vane is wider, as on a real flight feather.
  // The vane swells, narrows to a point and carries one split notch on the trailing side.
  for(const [y,h,left,right,paint] of [[3,1,1,1,'wing'],[4,2,2,2,'wing'],[6,2,2,3,'wing'],[8,1,3,2,'wing'],[9,2,3,4,'wing'],[11,2,2,3,'amethyst'],[13,1,1,2,'pink'],[14,1,1,1,'pink']]){
   box(-0.5-left/2,y,0,left,h,1,paint)
   box(0.5+right/2,y,0,right,h,1,paint)
  }
  box(0.5,15,0,2,1,1,'spark')
  return {bones,hold:tool,span:20,center:7,grip:'bare quill'}
 },
 duskcap_skewer(){
  // Three roasted Duskcap slices threaded on an ivory pick with a basalt grip.
  const {box,bones}=kit([0,1.5,0])
  box(0,0,0,1,16,1,'stem')
  box(0,0,0,2,3,2,'ashlar')
  box(0,3,0,3,1,3,'ledge')
  // Slices shrink towards the tip and leave a little of the pick showing between them.
  for(const [y,turn,size] of [[4,15,5],[8,-20,5],[12,30,4]]){
   box(0,y,0,3,1,3,'amethyst',[0,turn,0])
   box(0,y+1,0,size,2,size,'cap',[0,turn,0])
  }
  box(0,16,0,1,1,1,'ivory')
  return {bones,hold:tool,span:20,center:7.5,grip:'basalt grip below the first slice'}
 },
 gloom_nectar(){
  // A basalt cage around a glass vial of glowing nectar, stoppered in ivory.
  const {box,bones}=kit([0,4,0])
  box(0,0,0,7,1,7,'ledge')
  box(0,1,0,6,4,6,'ember')
  box(0,5,0,6,2,6,'amethyst')
  for(const x of [-3,3])for(const z of [-3,3])box(x,1,z,1,6,1,'ashlar')
  box(0,7,0,7,1,7,'ledge')
  // A stepped shoulder narrows the cage into the neck.
  box(0,8,0,5,1,5,'ashlar')
  box(0,9,0,3,2,3,'ashlar')
  box(0,11,0,5,1,5,'ivory')
  box(0,12,0,2,2,2,'bone')
  return {bones,hold:upright,span:18,center:6.5,grip:'middle of the caged vial'}
 },
 crystal_tuning_fork(){
  // An ivory fork on a basalt grip with a star crystal set into the grip.
  const {box,bones}=kit([0,3.5,0])
  box(0,0,0,3,1,3,'ledge')
  box(0,1,0,2,6,2,'ashlar')
  box(0,3,0,3,2,3,'crystal',[0,45,0])
  box(0,7,0,4,1,3,'ashlar')
  box(0,8,0,6,2,2,'ivory')
  // The tines thin towards their tips.
  for(const x of [-2.5,2.5]){
   box(x,10,0,1,4,2,'bone')
   box(x,14,0,1,2,1,'ivory')
  }
  return {bones,hold:tool,span:20,center:7.5,grip:'crystal on the basalt grip'}
 }
}
