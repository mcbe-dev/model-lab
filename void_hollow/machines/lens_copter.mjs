import {side,sides,turn,finish,window,key,PI,cos,sin} from './kit.mjs'
import {steel,stone,coat,horn,patch} from '../finish.mjs'

// A basalt blade: a steel strip along the leading edge, a riveted spar, one violet band and an
// ivory tip. Both ends look the same, so the root end hides inside its cuff.
finish('lens_copter_blade',(side,x,y,w,h)=>{
 const long=w>=h,[q,n,a,m]=long?[x,w,y,h]:[y,h,x,w],d=Math.min(q,n-1-q),tip=n>12?2:1
 if(d<tip)return horn[a===0?5:d===0?4:3]
 if(n>12&&d===3)return coat[a===0?3:2]
 if(m===1)return stone[d%5===2?2:5]
 if(a===0)return steel[d%6===5?2:3]
 if(a===m-1)return stone[1]
 if(m>3&&a===2)return d%4===1?steel[2]:stone[5]
 return stone[patch(x,y,side,4,2)<.35?3:4]
})
// The engine deck: a lift spine between two rows of cooling slots.
finish('lens_copter_deck',(side,x,y,w,h)=>{
 if(side<4)return y===0?coat[3]:x===0||x===w-1?coat[2]:y===h-1?coat[0]:coat[x%4===2?1:2]
 const X=Math.min(x,w-1-x),Y=Math.min(y,h-1-y),lit=x+y<(w+h)/2
 if(X===0||Y===0)return coat[lit?3:0]
 if(X===1&&Y===1)return steel[lit?5:4]
 if(X===2&&Y>1)return y%2?stone[1]:coat[3]
 return coat[patch(x,y,side)<.2?1:2]
})
// Machined steel: a lit upper bevel, a dark foot, bolts on the larger faces.
finish('lens_copter_steel',(side,x,y,w,h)=>{
 const end=x===0||x===w-1
 if(side===5)return steel[1]
 if(side===4){
  if(w>5&&h>5&&(x===1||x===w-2)&&(y===1||y===h-2))return steel[1]
  return steel[y===0?5:end||y===h-1?4:3]
 }
 if(h===1)return steel[x%4===3?2:4]
 if(y===0)return steel[end?4:5]
 if(y===h-1)return steel[x%4===2?2:1]
 if(end)return steel[x?2:4]
 return steel[patch(x,y,side)<.3?2:3]
})
// Tail fins: a steel leading edge and two pressed ribs.
finish('lens_copter_fin',(side,x,y,w,h)=>{
 if(side!==0&&side!==2)return side===1?steel[y%4===3?2:4]:coat[side===4?3:0]
 const q=side===0?w-1-x:x
 if(q===0)return steel[y%4===3?2:4]
 if(y===0)return coat[3]
 if(y===h-1||q===w-1)return coat[0]
 return coat[y%3===2?1:2]
})
// Skid tube: worn bright on top, dark underneath, one clamp every seven texels.
finish('lens_copter_rail',(side,x,y,w,h)=>{
 const long=w>=h,[q,a]=long?[x,y]:[y,x]
 if(w===h)return steel[y?1:3]
 if(side===5)return steel[1]
 if(q%7===5)return steel[a?2:5]
 return steel[side===4?a?3:4:a?1:3]
})

// Name and direction of each blade.
const blades=[['r',-1,0],['l',1,0],['f',0,-1],['b',0,1]]
// Key poses in seconds. The rotor disc tilts first and pulls the body after it, so `disc` leads
// `turn`. `lift` bends the blades up under load and lets them hang when the rotor is slow.
const clips={
 // Hovers, slides to its left, catches itself and comes back. The belly lens looks around.
 idle:{length:3.2,
  move:[[.4,[0,0,0]],[1.1,[1.8,-.4,0]],[1.55,[1.8,-.4,0]],[2.2,[-.3,1.2,0]],[2.8,[0,0,0]]],
  turn:[[.3,[0,0,0]],[.8,[1,-3,4.5]],[1.3,[0,-3,-1]],[1.55,[0,-3,0]],[1.95,[-1,2,-5]],[2.4,[0,0,1.5]],[2.7,[0,0,0]]],
  disc:[[.2,[0,0,0]],[.45,[1,0,6]],[.95,[0,0,-5]],[1.25,[0,0,0]],[1.45,[0,0,0]],[1.7,[-1,0,-6]],[2.15,[0,0,4]],[2.5,[0,0,0]]],
  lift:[[.65,0],[1.05,2.5],[1.5,.5],[1.8,2.5],[2.45,0]],
  pods:[[.45,[0,0,0]],[.95,[-7,0,0]],[1.5,[-7,0,0]],[1.8,[5,0,0]],[2.3,[0,0,0]]],
  pendant:[[.5,[0,0,0]],[.75,[-6,34,0],'out'],[1.4,[-6,34,0]],[1.7,[-6,-34,0]],[2.3,[-6,-34,0]],[2.65,[0,0,0]]]
 },
 // Hangs nose down under the tilted disc. The tail and the lens trail behind.
 fly:{length:.6,
  move:[[0,[0,1.2,0]],[.3,[0,1.9,0]],[.6,[0,1.2,0]]],
  turn:[[0,[15,0,-1]],[.3,[16,0,1]],[.6,[15,0,-1]]],
  disc:[[0,[5,0,0]]],
  lift:[[0,3],[.15,4.5],[.3,3],[.45,4.5],[.6,3]],
  pods:[[0,[-8,0,0]]],
  boom:[[0,[-5,-1.5,0]],[.3,[-7,1.5,0]],[.6,[-5,-1.5,0]]],
  pendant:[[0,[4,0,-3]],[.3,[9,0,3]],[.6,[4,0,-3]]]
 },
 // Climbs and pulls back, dives onto the bezel, stops hard, flares and climbs out.
 attack:{length:2.5,
  move:[[0,[0,0,0]],[.15,[0,-1,-.5]],[.62,[0,7,7]],[.9,[0,8.5,7]],[1.12,[0,3.5,-13],'in'],[1.22,[0,4,-11.5],'out'],[1.65,[0,8,-5]],[2.25,[0,0,0]]],
  turn:[[0,[0,0,0]],[.12,[4,0,0]],[.55,[-15,0,0]],[.74,[-14,0,0]],[.95,[22,0,0]],[1.12,[33,0,0],'in'],[1.18,[25,0,0],'out'],[1.28,[27,0,0]],[1.68,[-17,0,0]],[2.02,[5,0,0]],[2.32,[0,0,0]]],
  disc:[[0,[0,0,0]],[.15,[-6,0,0]],[.55,[-5,0,0]],[.68,[-4,0,0]],[.84,[13,0,0]],[1.12,[8,0,0]],[1.22,[5,0,0]],[1.4,[-9,0,0]],[1.62,[-7,0,0]],[1.92,[4,0,0]],[2.25,[0,0,0]]],
  lift:[[0,0],[.3,6],[.72,3],[1,8],[1.12,7],[1.2,-4,'out'],[1.42,10],[1.75,6],[2.05,-1.5],[2.3,0]],
  pods:[[.1,[0,0,0]],[.5,[-16,0,0]],[.8,[-16,0,0]],[1.02,[10,0,0]],[1.12,[10,0,0]],[1.2,[18,0,0]],[1.52,[-20,0,0]],[1.8,[-14,0,0]],[2.2,[0,0,0]]]
 },
 // Hangs dead still on a slow rotor while the lens and both turbines lock on, then takes the kick.
 ranged:{length:2.8,
  move:[[0,[0,0,0]],[.35,[0,-.3,0]],[1.15,[0,-.3,0]],[1.4,[0,-.5,-.6]],[1.49,[0,.6,4.8],'out'],[1.75,[0,1.6,4]],[2.5,[0,0,0]]],
  turn:[[0,[0,0,0]],[.18,[4,0,0]],[.42,[0,0,0]],[1.15,[0,0,0]],[1.4,[1.5,0,0]],[1.49,[-9,0,0],'out'],[1.85,[4,0,0]],[2.25,[-1,0,0]],[2.55,[0,0,0]]],
  disc:[[0,[0,0,0]],[.12,[5,0,0]],[.36,[0,0,0]],[1.4,[0,0,0]],[1.5,[-3,0,0]],[1.7,[8,0,0]],[2.05,[-1,0,0]],[2.4,[0,0,0]]],
  lift:[[.1,0],[.5,-4],[1.4,-5],[1.48,-7,'out'],[1.65,4],[1.95,-1],[2.3,0]],
  pods:[[.15,[0,0,0]],[.32,[-22,0,0],'over'],[1.12,[-22,0,0]],[1.36,[-28,0,0]],[1.4,[-28,0,0]],[1.49,[12,0,0],'out'],[1.8,[10,0,0]],[2.2,[0,0,0]]],
  pendant:[[.2,[0,0,0]],[.45,[-26,0,0],'over'],[1.9,[-26,0,0]],[2.35,[0,0,0]]]
 },
 // The disc wobbles and every blade falls out of step.
 hit:{length:.5,
  move:[[0,[0,0,0]],[.06,[.8,1.4,2.4],'out'],[.2,[-.5,.9,.8]],[.34,[.2,.4,0]],[.46,[0,0,0]]],
  turn:[[0,[0,0,0]],[.07,[-7,5,8],'out'],[.2,[4,-3,-6]],[.33,[-1.5,1,2.5]],[.46,[0,0,0]]],
  disc:[[0,[0,0,0]],[.08,[7,0,-4],'out'],[.17,[1,0,-6]],[.27,[-1,0,3]],[.37,[2,0,2]],[.47,[0,0,0]]],
  lift_r:[[0,0],[.08,9,'out'],[.2,-4],[.34,4],[.47,0]],
  lift_l:[[0,0],[.12,-4],[.25,8],[.38,-2],[.47,0]],
  lift_f:[[0,0],[.05,-4],[.16,9],[.3,-3],[.45,0]],
  lift_b:[[0,0],[.14,8],[.24,-4],[.36,4],[.47,0]],
  pods:[[0,[0,0,0]],[.08,[12,0,0]],[.22,[-9,0,0]],[.36,[3,0,0]],[.47,[0,0,0]]]
 },
 // Comes up folded with hanging blades. The rotor bites, throws the machine up and evens out.
 summon:{length:1.2,
  move:[[.65,[0,0,0]],[.85,[0,2,0]],[1.02,[0,-1,0]],[1.17,[0,0,0]]],
  turn:[[0,[9,16,-8]],[.42,[9,16,-8]],[.72,[-8,-9,6]],[.95,[3,3,-2]],[1.17,[0,0,0]]],
  disc:[[0,[0,0,0]],[.35,[0,0,5]],[.5,[-6,0,-3]],[.68,[4,0,-5]],[.85,[2,0,3]],[1.1,[0,0,0]]],
  lift:[[0,-17],[.35,-17],[.62,8],[.82,10],[1,-2],[1.15,0]],
  pods:[[0,[38,0,0]],[.55,[38,0,0]],[.8,[-8,0,0]],[.98,[3,0,0]],[1.12,[0,0,0]]],
  boom:[[0,[-12,0,0]],[.5,[-12,0,0]],[.78,[5,0,0]],[1,[0,0,0]]],
  pendant:[[0,[48,0,0]],[.6,[48,0,0]],[.8,[-12,0,0],'in'],[1.05,[0,0,0]]]
 },
 // The tail rotor quits, so the machine turns against its own rotor, drops and tips over.
 death:{length:2.4,
  // The later heights hold it on the floor until it has toppled, against the shared sinking.
  move:[[0,[0,0,0]],[.12,[0,-.6,0]],[.46,[0,6.5,0]],[.9,[0,3.9,0],'in'],[1,[0,6,0],'out'],[1.1,[0,6.1,0]],[1.24,[0,8,0]],[1.95,[0,0,0]]],
  turn:[[.08,[0,0,0]],[.2,[-5,0,-4],'out'],[.5,[3,0,7]],[.9,[12,0,17]],[1,[7,0,10],'out'],[1.12,[10,0,16],'in'],[1.4,[15,0,25],'out'],[1.95,[7,0,11]]],
  yaw:[[.1,0],[.2,5],[.9,-112,'in'],[1.5,-168,'out']],
  disc:[[.05,[0,0,0]],[.18,[7,0,5]],[.36,[3,0,-7]],[.58,[9,0,-3]],[.78,[5,0,6]],[.95,[8,0,3]],[1.12,[9,0,5]],[1.4,[9,0,5]],[1.95,[1,0,-2]]],
  lift:[[.1,0],[.3,5],[.55,-2],[.88,-8],[.97,-14],[1.08,-9],[1.18,-15],[1.32,-13]],
  lift_r:[[.15,0],[.3,8,'out'],[.42,-5],[.56,4],[.75,-5]],
  pods:[[.2,[0,0,0]],[.42,[-14,0,0]],[.88,[22,0,0]],[.98,[36,0,0]],[1.12,[24,0,0]],[1.24,[30,0,0]]],
  boom:[[.3,[0,0,0]],[.88,[-4,8,0]],[.98,[-12,3,0]],[1.2,[-7,0,0]]]
 }
}

export default function(create){
 const {bone,child,p}=create('lens_copter','A basalt lamp box that learned to fly. One violet eye looks out through a basalt bezel, two turbines sit on stub wings and four ivory-tipped blades turn on a steel mast.',20.5,62,
  'The copter tips back, then dives nose first and rams with its bezel.',
  'It slides aside under its rotor, corrects and comes to rest. In flight it noses down, the blades cone up under the load and the tail trails behind.',.9,1.1,{airborne:true})
 const body=bone('body',0,21,0)
 // Lamp box: a basalt cage around a recessed core.
 window(body,10,-6)
 body(0,10,-1,12,10,10,'plate')
 body(0,20,-1,14,2,10,'rock')
 body(0,8,-1,14,2,10,'rock')
 for(const s of sides){
  body(s*6,10,3,2,10,2,'rock')
  body(s*6,11,-2,1,8,7,'enamel')
 }
 // Engine cowl behind it, stepped down to the boom.
 body(0,10.5,6,11,9,4,'enamel')
 body(0,12,9,8,7,3,'enamel')
 for(const s of sides)body(s*5.5,12,6,1,5,3,'vent')
 // Roof: engine deck, gearbox and mast.
 body(0,22,-.5,10,2,11,'lens_copter_deck')
 body(0,23,0,8,2,6,'lens_copter_steel')
 body(0,23.5,0,6,2,8,'lens_copter_steel')
 body(0,25,0,3,3,3,'pipe')
 const swash=child('swash','body',0,27.5,0)
 swash(0,27,0,7,1,7,'lens_copter_steel')
 swash(turn(0,27,0,6,1,6,'lens_copter_steel',[0,45,0]))
 // The upper mast leans with the disc and joins the lower one inside the swash plate.
 const hub=child('hub','body',0,31,0)
 hub(0,27,0,2,3,2,'pipe')
 const rotor=child('rotor','hub',0,31,0)
 rotor(0,29.5,0,6,3,6,'lens_copter_steel')
 rotor(turn(0,30,0,5,2,5,'lens_copter_steel',[0,45,0]))
 rotor(0,32,0,5,2,5,'enamel')
 rotor(turn(0,32,0,4,1,4,'enamel',[0,45,0]))
 rotor(0,34,0,2,1,2,'crystal')
 for(const s of sides)rotor(s*2.5,28,-s*2.5,1,2,1,'lens_copter_steel')
 // Each blade hinges at its own grip. It rests coned and pitched into the wind.
 const cone=4,pitch=9,out=PI/180*cone
 for(const [name,x,z] of blades){
  rotor(x*4.5,30,z*4.5,x?4:3,2,x?3:4,'lens_copter_steel')
  const blade=child('blade_'+name,'rotor',x*6,31,z*6)
  const put=(d,l,h,w,paint)=>{
   const r=6+d*cos(out)
   blade(turn(+(x*r).toFixed(3),+(31+d*sin(out)-h/2).toFixed(3),+(z*r).toFixed(3),x?l:w,h,x?w:l,paint,[z*cone-x*pitch,0,-x*cone-z*pitch]))
  }
  put(3,6,2,6,'enamel')
  put(10.5,18,1,5,'lens_copter_blade')
 }
 // Turbines on stub wings.
 for(const s of sides){
  const x=s*12.5
  body(s*8,13,0,4,2,4,'lens_copter_steel')
  const pod=child('pod_'+side(s),'body',x,14,0)
  // Two crossed shells without corners read as round. The intake is an open ring.
  pod(x,11.5,.5,7,5,8,'enamel')
  pod(x,10.5,.5,5,7,7,'enamel')
  for(const y of [10,16])pod(x,y,-4,6,2,3,'lens_copter_steel')
  for(const t of sides)pod(x+t*3,12,-4,2,4,3,'lens_copter_steel')
  pod(x,12,-3.5,4,4,2,'vent')
  pod(x,11.5,5,5,5,2,'lens_copter_steel')
  pod(x,12,7,4,4,4,'pipe')
 }
 // Tail: boom, stabilizer, swept fin and the tail rotor on its gearbox.
 const boom=child('boom','body',0,15.5,10)
 boom(0,12.5,12,6,6,4,'enamel')
 boom(0,13.5,18,4,4,9,'pipe')
 boom(0,13,19,5,5,1,'lens_copter_steel')
 boom(0,13,23,4,5,4,'lens_copter_steel')
 boom(0,15,15.5,13,1,3,'enamel')
 for(const s of sides)boom(s*6.5,13.5,16,1,4,4,'enamel')
 boom(turn(0,16.5,26,2,7,5,'lens_copter_fin',[-38,0,0]))
 boom(turn(0,9,24.5,2,5,3,'lens_copter_fin',[25,0,0]))
 boom(turn(0,22.4,28.7,1,2,2,'crystal',[-38,0,0]))
 const stern=child('stern','boom',3,15.5,23)
 stern(3,14.5,23,4,2,2,'lens_copter_steel')
 stern(4,10.5,23,1,10,2,'lens_copter_blade')
 stern(4,14.5,23,1,2,10,'lens_copter_blade')
 // Skids.
 const skids=child('skids','body',0,8,0)
 for(const s of sides){
  skids(s*9,1,1,2,2,17,'lens_copter_rail')
  skids(turn(s*9,1.9,-9,2,2,5,'lens_copter_rail',[-25,0,0]))
  for(const z of [-4,5])skids(turn(s*6.8,2,z,1,8,2,'rock',[0,0,-s*32]))
 }
 // Lens pendant: a crystal between the arms of a gimbal, on a swivel under the box.
 body(0,6,0,2,2,2,'lens_copter_steel')
 const pendant=child('pendant','body',0,6.5,0)
 pendant(0,5.5,0,6,1,2,'lens_copter_steel')
 for(const s of sides)pendant(s*2.5,2.5,0,1,3,2,'lens_copter_steel')
 pendant(0,2,0,4,3,3,'crystal')
 p.machine={
  spin:{
   rotor:{axis:1,rates:{idle:450,fly:600,attack:720,ranged:225,summon:600,death:0}},
   stern:{axis:0,rates:{idle:900,fly:1200,attack:900,ranged:450,summon:900,death:0}}
  },
  loose:{
   pendant:{arm:[0,-4,0],stiff:1.8,damp:.2,limit:16},
   boom:{arm:[0,0,12],stiff:3.2,damp:.3,limit:5,gain:.5}
  },
  pose(action,u){
   const clip=clips[action]
   if(!clip)return {}
   const at=(name,rest=[0,0,0])=>clip[name]?key(u*clip.length,clip[name]):rest
   const disc=at('disc'),[x,y,z]=at('turn'),out={
    body:{position:at('move'),rotation:[x,y+at('yaw',0),z]},
    swash:{rotation:disc},hub:{rotation:disc},
    boom:{rotation:at('boom')},pendant:{rotation:at('pendant')}
   }
   for(const s of sides)out['pod_'+side(s)]={rotation:at('pods')}
   for(const [name,sx,sz] of blades){
    const lift=at('lift',0)+at('lift_'+name,0)
    out['blade_'+name]={rotation:[sz*lift,0,-sx*lift]}
   }
   return out
  }
 }
}
