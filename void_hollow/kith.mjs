import {side} from '../_build/sides.mjs'
// The second ten garden residents. Each sets its single eye into a basalt face
// or raises it on a stalk, and exaggerates one feature: a pushed-in face, a long
// back, a spiral shell, curled horns, digging claws, ear tufts, pincers, stilt
// legs, glass wings or branching antlers.
// Coordinates use the horizontal center and the bottom of each box.
export function addKith(product,products){
 const sides=[-1,1]
 function create(id,description,center,span,attack,movement,width,height,extra={}){
  const bone=product(id,description,center,span,attack)
  Object.assign(products.at(-1),{friend:true,airborne:false,collision:{width,height},movement,...extra})
  return bone
 }
 // A box turned around its own center or around a given joint.
 // Bedrock cubes here always turn around their own center.
 const turn=(x,y,z,w,h,d,paint,rotation)=>({origin:[x-w/2,y,z-d/2],size:[w,h,d],paint,rotation,pivot:[x,y+h/2,z]})
 function paws(bone,x,z,w,h,d,paint='rock'){
  for(const s of sides)for(const i of [0,1]){
   const a=s*x,b=i?z:-z
   bone('foot_'+side(s)+'_'+i,a,h,b)(a,0,b,w,h,d,paint)
  }
 }
 {
  const bone=create('crater_pug','A stocky pug with a pushed-in basalt face, folded ear flaps and a curled tail tipped with a crystal bead.',9,32,
   'The pug plants its front paws, huffs once and barrels forward chest first.',
   'A bouncy trot on short legs. The curled tail bobs on every step and the ear flaps lag behind.',.75,.85)
  const head=bone('head',0,9,-6)
  head(0,5,-7,11,10,8,'rock')
  head(0,7,-11.5,8,8,1,'iris')
  head(0,5,-11.25,6,2,2,'armor')
  head(0,6,-12.5,2,1,1,'bone')
  head(0,15,-7,7,1,6,'crest')
  for(const s of sides){
   const ear=bone('ear_'+side(s),s*5,14,-7)
   ear(turn(s*6,12,-7,2,3,4,'petal',[0,0,s*-28]))
  }
  const body=bone('body',0,6,1)
  body(0,3,2,10,7,12,'rock')
  body(0,3,-3.5,11,8,3,'trim')
  body(0,2,-5.25,2,2,1,'crystal')
  const tail=bone('tail',0,9,8)
  tail(0,9,8.5,3,3,3,'plume')
  tail(turn(0,11,8,2,3,2,'plume',[-35,0,0]))
  tail(0,13,7,2,2,2,'crystal')
  paws(bone,3,4,3,3,3)
 }
 {
  const bone=create('dusk_dachshund','A long dachshund with a basalt saddle, drooping ears and a slim crystal-tipped tail. It patrols the narrow terrace paths.',8,40,
   'The dachshund stretches low, then springs forward and snaps with its long muzzle.',
   'The short legs scurry under the long back. The ears swing and the tail keeps a slow beat.',.7,.75)
  const head=bone('head',0,8,-11)
  head(0,5,-12,10,10,7,'rock')
  head(0,7,-15.75,8,8,1,'iris')
  head(0,5,-18,4,3,5,'armor')
  head(0,7,-20.75,2,1,1,'bone')
  for(const s of sides){
   const ear=bone('ear_'+side(s),s*5.5,14,-12)
   ear(s*6,8,-12,2,6,4,'petal')
   ear(s*6,7,-12,2,1,3,'plume')
  }
  const body=bone('body',0,6,0)
  body(0,3,0,8,6,20,'rock')
  body(0,9,0,6,1,14,'crest')
  body(0,3,-9,9,6,3,'trim')
  const tail=bone('tail',0,8,10)
  tail(0,8,11.5,2,2,3,'rock')
  tail(0,9,14,1,2,2,'rock')
  tail(0,11,14.5,1,1,1,'crystal')
  paws(bone,3,7,3,3,3)
 }
 {
  const bone=create('crystal_snail','A slow snail with a basalt spiral shell that grows violet crystals along its whorl. Its single eye rides on a tall stalk.',8,34,
   'The snail draws its eye down, lowers its shell and shoves forward like a battering ram.',
   'The foot ripples forward in a slow glide. The eye stalk sways and the feelers trail behind.',.75,.9,{heavy:true})
  const body=bone('body',0,2,0)
  body(0,0,0,7,3,20,'scalehide')
  body(0,0,-9,6,2,4,'rock')
  const shell=bone('shell',0,6,3)
  shell(0,3,3,10,10,11,'armor')
  shell(0,13,3,8,2,9,'tile')
  for(const s of sides){
   shell(s*5.5,6,3,1,5,5,'trim')
   shell(s*6.5,7,3,1,3,3,'crystal')
  }
  shell(-1,15,1,2,3,2,'crystal')
  shell(1.5,15,4,2,2,2,'crystal')
  const head=bone('head',0,3,-9)
  head(0,2,-10,4,4,4,'rock')
  head(0,6,-10,2,4,2,'bone')
  head(0,10,-10,8,8,6,'iris')
  for(const s of sides){
   const ear=bone('ear_'+side(s),s*1.5,5,-11)
   ear(turn(s*2.5,5,-12.5,1,4,1,'petal',[-25,0,s*18]))
  }
 }
 {
  const bone=create('moss_ram','A sturdy ram with a duskmoss fleece and heavy ivory horns that curl twice beside its eye.',12,36,
   'The ram rears, tucks its chin and drives its curled horns forward in a butt.',
   'A steady walk that breaks into a bounding run. The fleece rolls and the head nods with each step.',.95,1.3)
  const head=bone('head',0,14,-7)
  head(0,11,-9,10,10,7,'rock')
  head(0,12,-12.75,8,8,1,'iris')
  head(0,10,-13.5,6,3,3,'armor')
  head(0,21,-9,8,2,5,'plume')
  for(const s of sides){
   head(s*6.5,16,-8,3,5,5,'bone')
   head(s*8,12,-7,3,5,4,'bone')
   head(s*8,10,-10,3,3,4,'ivory')
   head(s*7.5,10,-12.5,2,2,1,'ivory')
  }
  const body=bone('body',0,10,1)
  body(0,6,2,12,9,15,'rock')
  body(0,15,2,10,2,12,'plume')
  body(0,8,-6,13,6,2,'trim')
  const tail=bone('tail',0,13,9)
  tail(0,11,10,3,3,2,'plume')
  for(const s of sides)for(const i of [0,1]){
   const z=i?6:-3,foot=bone('foot_'+side(s)+'_'+i,s*3.5,7,z)
   foot(s*3.5,1,z,3,6,3,'rock')
   foot(s*3.5,0,z,3,1,3,'bone')
  }
 }
 {
  const bone=create('void_mole','A wide mole that tunnels under the planters. Its spade paws end in ivory claws and its pink snout sniffs out buried shards.',6,34,
   'The mole digs in, flings a spray of grit and lunges with both spade paws.',
   'The broad front paws paddle the ground while the round body rocks forward on each pull.',.9,.6)
  const head=bone('head',0,5,-7)
  head(0,1,-8,10,9,5,'rock')
  head(0,2,-10.75,8,8,1,'iris')
  head(0,1,-12,4,2,3,'armor')
  head(0,1.5,-13.75,2,2,1,'pink')
  const body=bone('body',0,5,2)
  body(0,1,2,12,8,12,'rock')
  body(0,9,2,10,1,10,'crest')
  body(0,1,8.5,9,6,1,'trim')
  bone('tail',0,4,9)(0,3,10,2,2,2,'pink')
  for(const s of sides){
   const front=bone('foot_'+side(s)+'_0',s*6,4,-4)
   front(s*7,0,-4,4,4,4,'rock')
   front(s*8,0,-6.5,5,2,1,'bone')
   for(const k of [-1.5,0,1.5])front(s*8+k,0,-7.5,1,1,1,'ivory')
   bone('foot_'+side(s)+'_1',s*4,3,6)(s*4,0,6,3,3,3,'rock')
  }
 }
 {
  const bone=create('eclipse_lynx','A lean lynx with tall tufted ears, a crystal-flecked ruff and a short bobbed tail. It stalks the garden walls at dusk.',12,38,
   'The lynx crouches, wiggles its haunches and pounces with both forepaws.',
   'A smooth, low prowl that turns into long bounding strides. The ear tufts flick on every landing.',.8,1.25)
  const head=bone('head',0,14,-7)
  head(0,11,-8,10,10,7,'rock')
  head(0,12,-11.75,8,8,1,'iris')
  head(0,10,-12,4,2,2,'armor')
  head(0,11,-13.25,2,1,1,'pink')
  for(const s of sides){
   head(s*5.5,10,-8,2,5,5,'plume')
   const ear=bone('ear_'+side(s),s*3.5,21,-8)
   ear(s*3.5,21,-8,3,4,2,'petal')
   ear(s*3.5,25,-8,1,3,1,'ivory')
  }
  const body=bone('body',0,10,1)
  body(0,6,2,9,7,15,'rock')
  body(0,13,2,5,1,11,'crest')
  body(0,5,-5,10,8,3,'trim')
  const tail=bone('tail',0,11,9)
  tail(0,10,10.5,3,3,3,'plume')
  tail(0,12,12.25,2,1,1,'crystal')
  for(const s of sides)for(const i of [0,1]){
   const z=i?6:-3,foot=bone('foot_'+side(s)+'_'+i,s*3,7,z)
   foot(s*3,1,z,3,6,3,'rock')
   foot(s*3,0,z-.5,3,1,4,'armor')
  }
 }
 {
  const bone=create('basalt_crab','A wide crab with a tiled basalt shell, crystal spikes and two heavy pincers. Its single eye peers out on a short stalk.',6,40,
   'The crab raises both pincers, clacks them once and snaps them shut in front.',
   'Six legs step in alternating pairs. The shell stays low and the pincers sway at each step.',1.1,.65)
  const body=bone('body',0,5,0)
  body(0,3,0,14,5,10,'armor')
  body(0,8,0,12,2,8,'tile')
  for(const [x,z] of [[-4,1],[4,1],[0,3]])body(x,10,z,2,2,2,'crystal')
  const head=bone('head',0,8,-4)
  head(0,8,-4.5,2,3,2,'bone')
  head(0,11,-4.5,8,8,6,'iris')
  for(const s of sides){
   const claw=bone('claw_'+side(s),s*6,6,-5)
   claw(turn(s*8,5,-7,3,3,4,'rock',[0,s*20,0]))
   claw(s*9,4,-11,5,5,5,'armor')
   claw(s*10,4,-15,3,2,3,'ivory')
   claw(s*8,6.5,-15,2,2,3,'ivory')
   for(let i=0;i<3;i++){
    const z=-2+3*i,foot=bone('foot_'+side(s)+'_'+i,s*7,5,z)
    foot(s*9,4,z,6,2,2,'rock')
    foot(s*12.5,0,z,1,5,1,'bone')
   }
  }
 }
 {
  const bone=create('rift_heron','A tall heron with stilt legs, a dagger beak and a crystal plume. It wades along the dark pools under the floating ledges.',20,40,
   'The heron draws its neck back into an S, then spears forward with the long beak.',
   'Slow, high steps on the stilt legs. The neck pushes forward on each step and pulls back while the foot is planted.',.7,1.9,{bird:true})
  const body=bone('body',0,16,1)
  body(0,13,1,8,7,12,'armor')
  body(0,12,-4,6,4,3,'plume')
  const head=bone('head',0,19,-4)
  head(0,18,-5,3,8,3,'plume')
  head(0,24,-6,9,10,6,'rock')
  head(0,25.5,-9.25,8,8,1,'iris')
  head(0,24,-13.75,2,1,8,'tusk')
  head(0,23,-11,2,1,4,'bone')
  head(0,34,-5,1,3,3,'crystal')
  const tail=bone('tail',0,15,7)
  tail(turn(0,13,9.5,6,2,6,'plume',[15,0,0]))
  for(const s of sides){
   const wing=bone('wing_'+side(s),s*4,18,0)
   wing(s*4.5,13,2,1,6,11,'plume')
   const foot=bone('foot_'+side(s)+'_0',s*2,13,1)
   foot(s*2,1,1,1,12,1,'bone')
   foot(s*2,0,0,3,1,4,'ivory')
  }
 }
 {
  const bone=create('crystal_dragonfly','A darting dragonfly with four glassy wings, a segmented tail and a large faceted eye.',14,40,
   'The dragonfly hovers, tilts its tail forward and stabs down in a straight dive.',
   'The four wings blur in alternating pairs. The tail tips up and down to steer.',.8,.7,{airborne:true,flutter:true})
  const head=bone('head',0,14,-5)
  head(0,10.5,-7,9,8,5,'iris')
  head(0,10,-9.5,4,2,1,'bone')
  const body=bone('body',0,13,0)
  body(0,11,-1,6,5,6,'armor')
  body(0,16,-1,4,1,4,'crest')
  for(const s of sides)body(s*2,9,-2,1,2,1,'bone')
  const tail=bone('tail',0,13,3)
  tail(0,12,5,3,3,5,'rock')
  tail(0,12.5,9.5,2,2,4,'rock')
  tail(0,12.5,13,2,2,3,'trim')
  tail(0,12.5,15.5,2,2,2,'crystal')
  for(const s of sides)for(const i of [0,1]){
   const z=i?1:-2.5,wing=bone('wing_'+side(s)+'_'+i,s*3,16,z)
   wing(s*(i?8:9),16,z,i?9:11,1,3,'wingmark')
  }
 }
 {
  const bone=create('shard_stag','A slender stag on long legs. Branching violet crystal antlers rise from its brow and an ivory blaze marks its chest.',18,40,
   'The stag lowers its antlers, paws the ground and charges in a short sweeping rake.',
   'A high-stepping walk that opens into a light bounding run. The antlers stay level as the neck absorbs the motion.',.85,1.9)
  const head=bone('head',0,20,-7)
  head(0,17,-7,4,7,4,'rock')
  head(0,22,-9,10,10,7,'rock')
  head(0,23,-12.75,8,8,1,'iris')
  head(0,21,-14,4,3,4,'armor')
  head(0,22,-16.25,2,1,1,'bone')
  for(const s of sides){
   head(s*6,28,-8,3,1,2,'petal')
   const antler=bone('antler_'+side(s),s*3,32,-9)
   antler(s*3,32,-9,2,4,2,'crystal')
   antler(s*4.5,35,-9,3,1,1,'crystal')
   antler(s*5.5,36,-9,1,4,1,'crystal')
   antler(s*3,36,-9,1,3,1,'crystal')
   antler(s*5.5,40,-9,1,1,1,'pink')
   antler(s*6.5,38,-9,2,1,1,'crystal')
  }
  const body=bone('body',0,15,1)
  body(0,11,1,9,8,15,'rock')
  body(0,12,-6,7,6,2,'ivory')
  body(0,19,1,5,1,11,'crest')
  const tail=bone('tail',0,18,9)
  tail(0,16,9.5,2,3,2,'ivory')
  for(const s of sides)for(const i of [0,1]){
   const z=i?6:-4,foot=bone('foot_'+side(s)+'_'+i,s*3,12,z)
   foot(s*3,2,z,2,10,2,'rock')
   foot(s*3,0,z,3,2,3,'bone')
  }
 }
}
