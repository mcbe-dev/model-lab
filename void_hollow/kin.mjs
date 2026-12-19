import {side} from '../_build/sides.mjs'
// Ten newer garden residents. Each keeps the single eye on the front of its head
// and exaggerates one feature: ears, a geode back, a tail, a horn, a bell, wings,
// quills, a throat sac, a cape or a crest.
// Coordinates use the horizontal center and the bottom of each box.
export function addKin(product,products){
 const sides=[-1,1]
 function create(id,description,center,span,attack,movement,width,height,extra={}){
  const bone=product(id,description,center,span,attack)
  Object.assign(products.at(-1),{friend:true,airborne:false,collision:{width,height},movement,...extra})
  return bone
 }
 function paws(bone,x,z,w,h,d,paint='rock'){
  for(const s of sides)for(const i of [0,1]){
   const a=s*x,b=i?z:-z
   bone('foot_'+side(s)+'_'+i,a,h,b)(a,0,b,w,h,d,paint)
  }
 }
 {
  const bone=create('basalt_hound','A lean basalt hound with long ivory-tipped ears and a crystal tag on its collar.',11,36,
   'The hound drops its chest, flattens its ears and lunges with a snap of the muzzle.',
   'A loose trot turns into a stretched gallop. The long ears swing a beat behind the head.',.8,1.3)
  const head=bone('head',0,12,-6)
  head(0,8,-8,11,11,9,'rock')
  head(0,10,-12.75,8,8,1,'iris')
  head(0,7,-14,6,3,6,'armor')
  head(0,9,-17.5,2,1,1,'bone')
  head(0,6,-13,4,1,4,'bone')
  for(const s of sides){
   const ear=bone('ear_'+side(s),s*6,18,-7)
   ear(s*7,10,-7,2,9,4,'petal')
   ear(s*7,8,-7,2,2,3,'ivory')
  }
  const body=bone('body',0,8,1)
  body(0,4,2,10,8,14,'rock')
  body(0,4,-4,12,9,3,'trim')
  body(0,1,-6,3,3,1,'crystal')
  const tail=bone('tail',0,10,9)
  tail(0,10,11,3,3,4,'rock')
  tail(0,12,14,2,4,2,'plume')
  tail(0,16,14,2,2,2,'crystal')
  paws(bone,3,6,3,5,3)
 }
 {
  const bone=create('geode_corgi','A stout corgi with tall pointed ears. Its back splits open like a geode and shows a row of violet crystals.',10,34,
   'The corgi wiggles backwards, then bowls forward with its chest and big ears leading.',
   'Short legs paddle quickly while the long body stays level. The stub tail wags on every step.',.85,.95)
  const head=bone('head',0,10,-8)
  head(0,6,-10,12,10,9,'rock')
  head(0,7,-14.75,8,8,1,'iris')
  head(0,4,-16,6,3,4,'armor')
  head(0,7,-18.25,2,1,1,'bone')
  for(const s of sides)head(s*5.5,6,-13,1,3,2,'petal')
  for(const s of sides){
   const ear=bone('ear_'+side(s),s*4,16,-9)
   ear(s*4,16,-9,4,5,3,'petal')
   ear(s*4,21,-9,2,2,2,'bone')
  }
  const body=bone('body',0,6,1)
  body(0,3,1,10,7,16,'rock')
  body(0,10,1,6,1,12,'amethyst')
  for(const [x,z,h] of [[-1,-3,3],[1,1,4],[-1,5,2]])body(x,11,z,2,h,2,'crystal')
  bone('tail',0,8,9)(0,7,10,3,3,2,'plume')
  paws(bone,3.5,5,3,3,3)
 }
 {
  const bone=create('rift_newt','A low newt that slips between basalt seams. A crest of crystal spines runs from its brow to the tip of its long tail.',6,36,
   'The newt rears on its forelegs and whips the long tail forward over its back.',
   'The feet step in diagonal pairs while the body and tail swing from side to side.',.8,.6)
  const head=bone('head',0,5,-8)
  head(0,2,-10,10,9,7,'scalehide')
  head(0,2.5,-13.75,8,8,1,'iris')
  head(0,1,-13,8,1,5,'armor')
  head(0,11,-10,2,2,4,'crystal')
  const body=bone('body',0,4,0)
  body(0,1,0,8,6,13,'scalehide')
  for(const z of [-3,2])body(0,7,z,2,2,2,'crystal')
  const tail=bone('tail',0,4,7)
  tail(0,2,9,6,3,5,'rock')
  tail(0,2,13.5,4,2,4,'rock')
  tail(0,2,17,2,2,3,'plume')
  tail(0,4,17,2,1,2,'crystal')
  paws(bone,5,4,3,3,3)
 }
 {
  const bone=create('prism_beetle','A heavy beetle with a tiled wing case. A single prism horn rises above its eye and splits light into violet bands.',8,34,
   'The beetle lowers its horn, scrapes the ground and charges in a short straight line.',
   'Six legs step in alternating tripods. The shell rocks only slightly.',1,.85)
  const head=bone('head',0,5,-6)
  head(0,1,-8,10,9,4,'armor')
  head(0,1.5,-10.25,8,8,1,'iris')
  head(0,10,-8,2,4,2,'crystal')
  head(0,14,-8,2,3,2,'pink')
  for(const s of sides){
   head(s*3.5,0,-11.5,2,1,3,'bone')
   head(s*2.5,0,-13.5,1,1,2,'ivory')
  }
  const body=bone('body',0,5,2)
  body(0,2,2,12,6,12,'armor')
  body(0,8,2,10,3,10,'tile')
  body(0,11,2,4,1,8,'crest')
  for(const s of sides)for(const [i,z] of [-3,2,7].entries()){
   bone('foot_'+side(s)+'_'+i,s*6,3,z)(s*7,0,z,2,3,2,'bone')
  }
 }
 {
  const bone=create('star_jelly','A drifting jelly with a basalt bell and four crystal-tipped streamers. It pulses slowly over the garden at night.',14,38,
   'The bell squeezes shut and darts forward, trailing its streamers like a whip.',
   'The bell contracts and relaxes in a slow beat. The streamers lag behind each pulse.',1,1.6,{airborne:true,slow:true})
  const head=bone('head',0,19,0)
  head(0,14,0,14,10,14,'rock')
  head(0,15,-7.25,8,8,1,'iris')
  head(0,24,0,10,3,10,'brim')
  head(0,27,0,4,1,4,'crystal')
  head(0,12,0,16,2,16,'trim')
  // Thin strands of staggered length read as a drifting fringe rather than legs.
  for(const s of sides)for(const i of [0,1]){
   const z=i?4.5:-4.5,tail=bone('tail_'+side(s)+'_'+i,s*4,12,z)
   for(const [x,length] of [[s*5.5,i?7:5],[s*2.5,i?4:8]]){
    tail(x,12-length,z,1,length,1,'rock')
    tail(x,11-length,z,1,1,1,'crystal')
   }
  }
 }
 {
  const bone=create('hollow_bat','A round bat with ivory ear tips and webbed wings that carry a violet mark.',14,40,
   'The bat folds its wings, drops toward the target and flares open at the last moment.',
   'Quick wingbeats with a short glide between them. The ears flick back on each downstroke.',.8,1.2,{airborne:true})
  const head=bone('head',0,14,-1)
  head(0,10,-2,12,10,9,'rock')
  head(0,11,-6.75,8,8,1,'iris')
  for(const s of sides)head(s*2,9,-6,1,2,1,'ivory')
  for(const s of sides){
   const ear=bone('ear_'+side(s),s*4,20,-2)
   ear(s*4,20,-2,3,5,3,'petal')
   ear(s*4,25,-2,1,1,1,'ivory')
  }
  const body=bone('body',0,9,1)
  body(0,5,1,8,6,7,'armor')
  for(const s of sides)body(s*2,3,1,2,2,2,'bone')
  for(const s of sides){
   const wing=bone('wing_'+side(s),s*6,13,0)
   wing(s*10,8,1,8,8,1,'wing')
   wing(s*17,9,1,6,6,1,'wingmark')
   wing(s*20,15,1,2,2,1,'ivory')
  }
 }
 {
  const bone=create('quill_hedgehog','A round hedgehog whose quills are basalt at the root and violet crystal at the tip.',8,30,
   'The hedgehog curls into a ball and rolls forward in one quick tumble.',
   'Tiny feet patter under the round body. The quills bounce a little behind every step.',.7,.75)
  const head=bone('head',0,5,-6)
  head(0,1,-8,10,10,6,'rock')
  head(0,2.5,-11.25,8,8,1,'iris')
  head(0,0.5,-12.5,3,2,2,'bone')
  head(0,1.5,-13.75,1,1,1,'pink')
  const body=bone('body',0,5,1)
  body(0,1,1,12,8,11,'rock')
  for(const [x,z,h] of [[-4,-3,2],[0,-3,3],[4,-3,2],[-4,1,3],[0,1,4],[4,1,3],[-2,5,2],[2,5,2]]){
   body(x,9,z,2,h,2,'rock')
   body(x+.5,9+h,z+.5,1,2,1,'crystal')
  }
  paws(bone,4,3,3,2,3)
 }
 {
  const bone=create('gloom_toad','A broad toad with warty basalt skin and a violet throat sac that swells before it sings.',8,34,
   'The toad puffs its throat, crouches on its hind legs and leaps into a belly slam.',
   'Short hops land on the front feet first. The heavy hind legs gather under the body for the next push.',1,.9)
  const head=bone('head',0,7,-4)
  head(0,4,-6,14,9,10,'rock')
  head(0,4.5,-11.25,8,8,1,'iris')
  head(0,1,-9,8,3,4,'amethyst')
  for(const s of sides)head(s*5.5,12,-7,3,2,4,'armor')
  const body=bone('body',0,5,3)
  body(0,1,4,14,6,10,'rock')
  for(const [x,z] of [[-4,3],[3,6],[0,8]])body(x,7,z,2,1,2,'crystal')
  for(const s of sides){
   bone('foot_'+side(s)+'_0',s*6,3,-5)(s*6,0,-5,3,3,3,'armor')
   bone('foot_'+side(s)+'_1',s*7,3,6)(s*7.5,0,6,4,3,6,'armor')
  }
 }
 {
  const bone=create('veil_ray','A flat ray with broad cape wings and a whip tail. It glides through the dark like a falling cloth.',11,44,
   'The ray lifts its wingtips, then folds them down in a heavy slap.',
   'The cape wings ripple from root to tip in a slow wave. The tail trails straight behind.',1.6,.8,{airborne:true,slow:true})
  const head=bone('head',0,10,-4)
  head(0,6,-7,12,9,6,'armor')
  head(0,6.5,-10.25,8,8,1,'iris')
  for(const s of sides)head(s*7,5,-9,2,4,2,'bone')
  const body=bone('body',0,8,2)
  body(0,6,3,12,4,12,'armor')
  body(0,10,3,4,1,8,'crest')
  for(const s of sides){
   const wing=bone('wing_'+side(s),s*6,8,3)
   wing(s*11,7,3,10,2,12,'wing')
   wing(s*18,7,5,4,2,6,'wingmark')
  }
  const tail=bone('tail',0,8,9)
  tail(0,7,13,2,2,8,'rock')
  tail(0,7,18.5,1,1,3,'crystal')
 }
 {
  const bone=create('shard_crow','A sharp-eyed crow with a crystal crest. It struts along the garden walls and pecks loose shards from the mortar.',12,36,
   'The crow hops twice, spreads its wings and stabs down with its beak.',
   'Two-legged strut. The head pushes forward and pulls back on every step while the wings stay folded.',.7,1.3,{bird:true})
  const head=bone('head',0,14,-3)
  head(0,10,-4,10,10,9,'armor')
  head(0,11,-8.75,8,8,1,'iris')
  head(0,9,-11,2,2,4,'tusk')
  head(0,9,-13.5,1,1,1,'ivory')
  head(0,19,-3,2,3,4,'crystal')
  const body=bone('body',0,8,1)
  body(0,4,1,9,8,10,'armor')
  const tail=bone('tail',0,6,6)
  tail(0,5,8.5,6,2,6,'plume')
  for(const s of sides){
   const wing=bone('wing_'+side(s),s*5,11,0)
   wing(s*6,5,1,2,7,9,'plume')
   const foot=bone('foot_'+side(s)+'_0',s*2,4,1)
   foot(s*2,1,1,1,3,1,'bone')
   foot(s*2,0,0,2,1,3,'ivory')
  }
 }
}
