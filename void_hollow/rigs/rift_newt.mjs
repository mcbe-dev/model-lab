// Rift newt: a crested newt with a broad head, a trunk of three links and a deep tail of five links.
// The spine is posed as a whole. Every link gets a direction in the world, so one wave can run from
// the nose to the tail tip while the sprawled feet stay on their marks.
import {sides,side,key,hold,beat,wave,smooth,clamp,mix,step,gaits,tau,solid,corners,boneMatrices,cubeMatrix} from './kit.mjs'
import {mul,apply,linear,turnBack,rotation,euler,add,sub} from './matrix.mjs'
import {rock,violet} from './paints.mjs'
const {sin,cos,atan2,hypot,floor,min,max,abs,PI,SQRT1_2}=Math
const ink='0a0611',soot='10091b'

// ---- paint ----
// Every texel knows its place on the animal. Spots and the pale edge run on across edges and links.
const place=(f,[x,y,z,w,h,d])=>[
 x+(f.face==='left'?w/2:f.face==='right'?-w/2:f.i+.5-w/2),
 y+(f.face==='top'?h:f.face==='bottom'?0:h-f.j-.5),
 z+(f.face==='front'?-d/2:f.face==='back'?d/2:f.k+.5-d/2)]
// Few large ringed spots per side: position along the body, height, radius. The height is measured over
// the skin, so a ring climbs across the ledges of the trunk. Left and right alternate.
const spots={
 1:[[.6,7,2.4],[-5.4,10,1.9],[7,9.6,1.9],[-11.7,8,2.1]],
 [-1]:[[2.4,7,2.4],[-3.6,10,1.9],[8.4,9.4,1.8],[-11.5,8.6,2.1]]}
// Soft shade where a leg enters the body.
const nooks=[[4.6,4.5,-5.5,2.4],[-4.6,4.5,-5.5,2.4],[4.1,4.5,6.8,2.4],[-4.1,4.5,6.8,2.4]]
// The pale edge follows the belly line, climbs over the hips and becomes the stripe of the tail.
const line=z=>z<4?3.1+(sin(z*1.3)>.35?1:0):min(5,3.1+(z-4)*.45)
const blots=[[-2,-5.4,2.1],[1.9,-.6,2.4],[-1.8,4,2.2],[1.4,7.8,1.7],[-3.2,-12.6,2.1],[3,-14.6,1.8]]
function under(x,z,f){
 for(const [a,c,r] of blots){
  const d=hypot(x-a,z-c)
  if(d<r-1)return rock[3]
  if(d<r)return violet[1]
 }
 return violet[f.edge===0?2:abs(x)<1?4:3]
}
const skin=(box,seed=1)=>f=>{
 const [x,y,z]=place(f,box),n=f.noise(seed,3)
 if(f.face==='bottom')return under(x,z,f)
 const e=line(z)
 if(f.side<4&&y<e&&(z<5.5||y>e-2.05))return violet[f.j===f.H-1&&z<5.5||z>=5.5&&y<e-1?3:4]
 if(f.side%2===0||f.side===4)for(const [c,b,r] of spots[x<0?-1:1]){
  const v=y+5-abs(x),d=hypot(v-b,z-c)
  if(d<r)return violet[d<r-1.35?1:f.face==='top'||v>b?3:2]
 }
 for(const [a,b,c,r] of nooks)if(hypot(x-a,y-b,z-c)<r)return rock[2]
 if(f.face==='top')return rock[f.i===0||f.i===f.W-1?6:n>.6?5:4]
 if(f.j===0)return rock[6]
 if(f.j===f.H-1)return rock[2]
 return rock[n>.8?5:n>.1?4:3]
}
// Skin of the crest between its teeth. It darkens towards the back of the newt.
const sail=()=>f=>f.side>=4?violet[f.face==='top'?3:1]:f.side%2?violet[f.j<2?3:1]:violet[max(0,(f.j<f.H*.4?3:f.j<f.H*.75?2:1)-(f.k%3===1&&f.j>0?1:0))]
// Webbed fin. The rays lean back, the colour deepens towards the root. `down` turns it over.
const fin=(box,down)=>f=>{
 const h=down?f.H-1-f.j:f.j,free=down?'bottom':'top'
 if(f.side>=4)return violet[f.face===free?4:1]
 if(f.side%2)return violet[h===0?4:h<f.H/2?3:1]
 const ray=(floor(box[2]-box[5]/2+40)+f.k+floor(h/2))%4===0
 if(h===0)return violet[4]
 if(h===f.H-1)return violet[ray?0:1]
 return violet[(h<f.H*.45?3:2)-(ray?1:0)]
}
const paints={
 // A leaning tooth of the crest: a square on its corner. The tip is the upper front corner.
 newt_tooth:f=>{
  if(f.side>=4||f.side%2)return violet[f.face==='bottom'||f.face==='back'?1:4]
  if(f.j===0||f.k===0)return violet[4]
  const down=f.j+f.k
  return violet[down<f.H-1?3:down<f.H*1.5?2:1]
 },
 newt_lid:f=>violet[f.face==='top'?f.k===0?4:3:f.face==='bottom'?0:f.j===0?4:3],
 newt_temple:f=>rock[f.side===1?f.j===0?6:f.j>f.H-3?3:5:f.side%2===0&&f.k===0?4:f.j===0?5:2],
 // Lip with two nostrils and a lit rim.
 newt_lip:f=>f.face==='top'?(f.k===0?rock[6]:f.k===1&&(f.i===3||f.i===8)?rock[0]:rock[f.i>1&&f.i<10?5:4])
  :f.face==='bottom'?(f.edge===0?rock[1]:soot)
  :f.face==='front'&&(f.i===3||f.i===8)&&f.j===0?rock[0]:rock[f.j===0?6:f.X>5?3:4],
 // Lower jaw: a dark mouth line, a pale lip and freckles.
 newt_jaw:f=>f.face==='top'?(f.k===0||f.X>f.W/2-1?violet[1]:f.edge===1?ink:soot)
  :f.face==='bottom'?(f.noise(5)>.8?violet[1]:violet[f.k===0||f.X>f.W/2-1?2:f.X<1?4:3])
  :f.j===0?violet[f.around%4===1?3:4]:violet[f.around%5===2?1:3],
 newt_tongue:f=>violet[f.side<4?1:f.X<1&&f.k>0?2:f.edge===0?4:3],
 newt_throat:f=>f.side>=4?violet[f.i%3===1?2:f.face==='bottom'?4:3]:violet[f.around%3===1?2:f.j===0?3:4],
 newt_arm:f=>f.face==='bottom'?rock[f.edge===0?1:2]:f.face==='top'?rock[f.edge===0?6:f.noise(4,3)>.5?5:4]:rock[f.j===0?6:f.j===f.H-1?2:4],
 newt_shin:f=>f.side>=4?rock[f.edge===0?5:4]:f.j===f.H-2?violet[3]:rock[f.j===0?6:f.j===f.H-1?1:f.around%3===0?5:f.j<3?4:3],
 // Webbed foot in dusky violet: broad toes, a dark web between them and a lit front edge.
 newt_palm:f=>f.face==='bottom'?violet[f.k%2?1:0]:f.face==='top'?violet[f.i===1?(f.k<3?0:1):f.k===0?3:f.k===f.D-1?1:2]
  :f.face==='front'?violet[f.i===1?0:2]:violet[f.k<3?1:0],
 newt_toe:f=>f.face==='bottom'?violet[f.k%2?1:0]:f.face==='front'?violet[2]:f.face==='top'?violet[f.k===0?3:f.k===f.D-1?1:f.i===0?2:1]:violet[f.k<2?1:0]
}
// Boxes whose paint depends on where they sit: [center x, bottom, center z, width, height, depth].
const placed={}
const box=(name,rule,...b)=>{paints['newt_'+name]=rule(b);placed[name]=[...b,'newt_'+name];return placed[name]}
box('flank_b',skin,0,2,1,10,4,9);box('back_b',skin,0,5.5,1,8,2,9);box('under_b',skin,0,1,1,8,1,9)
box('flank_c',skin,0,2,-5,9,4,6);box('back_c',skin,0,5.25,-5,7,2,6);box('under_c',skin,0,1.1,-5.25,7,1,5)
box('flank_h',skin,0,2,6.9,8,4,5);box('back_h',skin,0,5,6.9,6,2,5);box('under_h',skin,0,1.1,6.75,6,1,4)
box('core_0',skin,0,2,10.5,5,5,5);box('core_1',skin,0,2,14,4,5,5);box('core_2',skin,0,3,17.5,3,3,5);box('core_3',skin,0,3,20.5,2,3,4)
// The broad flat skull ends well before the neck joint, so the head can turn between the arms.
box('skull',skin,0,2.5,-12.75,13,3,5);box('neck',skin,0,2.75,-8.75,7,3,5);box('dome',skin,0,4,-13.25,10,8,3);box('crown',skin,0,4.5,-10.75,8,7,3);box('cap',skin,0,11.5,-12.75,8,1,5);box('nape',skin,0,4.5,-8.75,6,4,3)
for(const s of sides)box('cheek_'+side(s),skin,s*6,2.75,-13.75,3,3,5)
const up=b=>fin(b),down=b=>fin(b,true)
// Neighbouring plates lie a quarter unit apart, so the exporter never has to swell them.
box('sail_1',sail,0,6.75,-5,1,4,6);box('sail_2',sail,.25,7,1.25,1,5,8);box('sail_3',sail,0,6.5,7,1,3,5)
box('fin_0',up,.25,6.25,10.75,1,3,5);box('fin_1',up,0,6.25,14.25,1,5,5);box('fin_2',up,.25,5.5,17.75,1,6,5);box('fin_3',up,0,5.25,20.75,1,5,4);box('fin_4',up,.25,4,23.25,1,4,3)
box('keel_0',down,.25,1,10.75,1,2,4);box('keel_1',down,0,.75,14.25,1,3,5);box('keel_2',down,.25,.5,17.75,1,4,5);box('keel_3',down,0,1,20.75,1,3,4);box('keel_4',down,-.25,2,23,1,2,3)

// ---- spine ----
const links=['body','chest','head','hips','tail_0','tail_1','tail_2','tail_3','tail_4'],tail=links.slice(4)
const joint={body:[0,5,0],chest:[0,5,-2.5],head:[0,5,-7.5],hips:[0,5,4.75],tail_0:[0,4.5,8.5],tail_1:[0,4.5,12],tail_2:[0,4.5,15.5],tail_3:[0,4.5,19],tail_4:[0,4.5,22]}
const carrier={chest:'body',head:'chest',hips:'body',tail_0:'hips',tail_1:'tail_0',tail_2:'tail_1',tail_3:'tail_2',tail_4:'tail_3'}
const reach={body:[-2.5,4.75],chest:[-7.5,-2.5],head:[-16.5,-7.5],hips:[4.75,8.5],tail_0:[8.5,12],tail_1:[12,15.5],tail_2:[15.5,19],tail_3:[19,22],tail_4:[22,26]}
const rest=()=>Object.fromEntries(links.map(n=>[n,[0,0,0]]))
// Directions of all links along a midline that is x aside and y above its place at rest.
const along=(x,y=()=>0,roll=()=>0)=>Object.fromEntries(links.map(name=>{
 const [a,b]=reach[name],slope=f=>atan2(f(b)-f(a),b-a)*180/PI
 return [name,[slope(y),slope(x),roll((a+b)/2)]]
}))
// Turn every link to its direction: pitch, yaw and a roll about its own axis. One point of one link
// keeps its place, so the body pivots over the legs that carry it.
function aim(q,dir,{link='body',point=joint.body,shift=[0,0,0]}={}){
 const world={}
 for(const name of links){
  const [p,y,r]=dir[name],own=mul(rotation([0,y,0]),mul(rotation([p,0,0]),rotation([0,0,r]))),up=carrier[name]
  world[name]=own
  q.turn(name,...euler(up?mul(turnBack(world[up]),own):own))
 }
 const spot=(name,v)=>add(carrier[name]?spot(carrier[name],joint[name]):joint.body,linear(world[name],sub(v,joint[name])))
 q.move('body',...add(shift,sub(point,spot(link,point))))
}
const shoulders={link:'chest',point:[0,4.5,-5.5]},pelvis={link:'hips',point:[0,4.5,6.75]}
// Pitch keys for a run of links: [time,[...],ease].
const pitch=(q,dir,names,list)=>q.key(list).forEach((v,i)=>dir[names[i]][0]+=v)
const mark={left:1,right:-1}
const each=(q,fn)=>{for(const name in q.legs){const [a,i]=name.split('_');fn(name,mark[a],+i)}}
let rig
// The crest is soft skin. Laid down, it leans over and slides into the furrow of the back.
const furl=(q,k,lean)=>[4.5,5.5,3.5].forEach((sink,i)=>{q.turn('sail_'+(i+1),0,0,lean*k);q.move('sail_'+(i+1),0,-sink*k,(i?0:.9)*k)})
// Drop the posed body until its lowest corner lies on the floor.
function settle(q,weight=1){
 const bones=solid(rig.bones),mats=boneMatrices(bones,q.bones);let low=Infinity
 for(const b of bones)if(!/^(arm|fore|foot)/.test(b.name))for(const c of b.cubes)for(const v of corners(c,mul(mats[b.name],cubeMatrix(c))))low=min(low,v[1])
 each(q,(name,s,i)=>{
  const f=q.foot(name),m=mats[i?'hips':'chest'],[x,y,z]=bones.find(b=>b.name==='foot_'+name).pivot
  const reach=(...v)=>low=min(low,apply(m,v)[1])
  for(const dx of [-3,3])for(const dz of [-3.5,2])for(const dy of [-1,.3])reach(x+f.x+dx,y+f.y+dy,z+f.z+dz)
  // The elbow follows the foot about halfway and is the first thing to touch when the newt tips over.
  for(const dy of [1,5])for(const dz of [-1.5,1.5])reach(x+s*1.4+f.x*.5,y+dy+f.y*.6,z+dz+f.z*.5)
 })
 q.move('body',0,-low*weight,0)
}

export default {
 id:'rift_newt',
 description:'A low crested newt that slips between basalt seams. A sail of violet fins with crystal points runs from its brow to the tip of its long, deep tail.',
 attack:'The newt rears onto its forelegs, draws its tail up like a scorpion and lashes the crystal tip down in front of its head.',
 center:7.5,span:48,
 props:{friend:true,airborne:false,collision:{width:.8,height:.8},movement:'One slow wave runs from the head to the tail tip while the sprawled legs step in turn. In a hurry the whole body wriggles and the legs are swept along.'},
 lengths:{idle:5,walk:1.2,run:.5,jump:.5,hit:.5},
 paints,
 legs:Object.fromEntries([0,1].flatMap(i=>sides.map(s=>{const n=side(s)+'_'+i;return [n,{hip:'arm_'+n,knee:'fore_'+n,foot:'foot_'+n,splay:true}]}))),
 follow:[{bone:['sail_1','sail_2','sail_3'],hz:3.2,damp:.32,limit:12},{bone:'sail_0',hz:4,damp:.35,limit:8}],
 // The throat hangs behind the jaw. A lowered crest slides into the back and folds where the spine bends.
 // Its plates stand side by side by a quarter unit, so they fan past each other when the back arches.
 touch:[['jaw','throat'],['sail_','sail_'],...['chest','body','hips','tail_','head'].map(n=>['sail_',n])],
 build(part,p){
  rig=p
  const put=(bone,...names)=>{for(const n of names)bone(...placed[n])}
  // A square on its corner makes a pointed tooth around its center. A crystal caps the tallest ones.
  const tooth=(bone,x,y,z,s,lean,tip)=>{
   const a=lean*PI/180,turn=[-45-lean,0,0],r=(s-tip)*SQRT1_2+.5
   bone(x,y-s/2,z,1,s,s,'newt_tooth',turn)
   if(tip)bone(x,y+cos(a)*r-tip/2,z+sin(a)*r,1,tip,tip,'crystal',turn)
  }
  const body=part('body',null,joint.body);put(body,'flank_b','back_b','under_b')
  const chest=part('chest','body',joint.chest);put(chest,'flank_c','back_c','under_c')
  const hips=part('hips','body',joint.hips);put(hips,'flank_h','back_h','under_h')
  // The sail follows each link on its own joint and flutters behind it.
  const s1=part('sail_1','chest',[0,7,-5]);put(s1,'sail_1');tooth(s1,.25,10.5,-6.6,4,12);tooth(s1,.5,11.5,-3.2,5,14,2)
  const s2=part('sail_2','body',[0,7.25,1]);put(s2,'sail_2');tooth(s2,-.25,12.25,.6,5,16,3);tooth(s2,.5,11,4.6,4,18)
  const s3=part('sail_3','hips',[0,6.75,7]);put(s3,'sail_3');tooth(s3,-.25,9,8.6,3,20)
  // Tail: a muscular core between a tall upper fin and a keel.
  for(const [i,name] of tail.entries()){
   const link=part(name,i?'tail_'+(i-1):'hips',joint[name])
   if(i<4)put(link,'core_'+i)
   // The outline rises, levels off and falls to the point.
   const slope=[12,8,0,-10,-18][i]
   link(...placed['fin_'+i],[slope,0,0]);link(...placed['keel_'+i],[-slope,0,0])
   if(i===4)link(0,3.6,25.5,1,2,3,'crystal')
  }
  const head=part('head','chest',joint.head)
  put(head,'skull','neck','dome','crown','cap','nape','cheek_left','cheek_right')
  head(0,2.5,-16,12,2,3,'newt_lip')
  head(0,4,-15,8,8,1,'iris')
  for(const s of sides){
   head(s*4.75,4.5,-15,1,7,2,'newt_temple')
   head(s*2.3,11,-15.25,5,1,2,'newt_lid',[0,0,s*6])
  }
  const s0=part('sail_0','head',[0,12,-11]);tooth(s0,-.25,12.75,-13,3,14);tooth(s0,.5,12.25,-10.3,3,18);tooth(s0,-.25,9.5,-8.6,4,24)
  const jaw=part('jaw','head',[0,2.75,-9])
  jaw(0,.5,-12.75,12,2,6,'newt_jaw');jaw(0,.5,-16.4,10,2,2,'newt_jaw');jaw(0,1.9,-13.5,5,1,6,'newt_tongue')
  const throat=part('throat','head',[0,3,-8])
  throat(0,1,-9.25,8,2,4,'newt_throat');throat(0,.6,-9.25,6,1,3,'newt_throat')
  for(const s of sides)for(const i of [0,1]){
   const n=side(s)+'_'+i,[x,z,k,a,b]=i?[3.5,6.75,6.4,9,7.75]:[4,-5.5,-5.2,9.25,-6.25]
   const arm=part('arm_'+n,i?'hips':'chest',[s*x,4.5,z]);arm(s*(x+2.25),3.25,(z+k)/2,5,3,3,'newt_arm',[0,0,-s*7])
   const fore=part('fore_'+n,'arm_'+n,[s*(x+4),5,k]);fore(s*(a-.25),.75,(k+b)/2,3,5,3,'newt_shin',[0,0,-s*8])
   const foot=part('foot_'+n,'fore_'+n,[s*a,1,b])
   foot(s*(a+.25),0,b-1,3,1,5,'newt_palm',[0,-s*10,0])
   foot(s*(a+2.2),0,b-.75,2,1,4,'newt_toe',[0,-s*34,0]);foot(s*(a-1.7),0,b-1,2,1,4,'newt_toe',[0,s*14,0])
  }
 },
 pose(q){
  const {t,u}=q
  if(q.action==='idle'){
   // Slow breath, a fluttering throat, one long look aside with a freeze, then the tail tip curls.
   const breath=wave(u,0,2),late=wave(u,-.08,2),look=q.key([[1,0],[1.65,1],[2.7,1],[3.4,0]]),curl=hold(t,2.9,3.9,4.1,4.95)
   const dir=rest(),sway=i=>2.5*wave(u,-.1*i)
   dir.chest=[-1.1*breath,-3+5*look,0];dir.head=[.9*late-2*look,-5+27*look,-5*look];dir.hips=[.5*breath,-5,0]
   for(const [i,yaw] of [-10,-5,6,18,28].entries())dir[tail[i]]=[[0,0,6,16,28][i]*curl,yaw+sway(i)+[0,2,8,20,34][i]*curl,0]
   aim(q,dir,{shift:[0,.14*breath,0]})
   const flutter=(.5-.5*cos(tau*16*u))*(1-hold(t,1.3,1.6,2.7,3))*(.65+.35*wave(u,.1,3))
   q.move('throat',0,-.5*flutter,-.2*flutter);q.turn('jaw',1.2*flutter)
   for(const i of [0,1,2,3])q.turn('sail_'+i,0,0,8*beat(t,3.7+i*.12,.28)-5*beat(t,3.95+i*.12,.26))
  }else if(q.action==='walk'||q.action==='run'){
   const fast=q.action==='run',falls=fast?gaits.trot:{left_1:0,left_0:.36,right_1:.5,right_0:.86},duty=fast?.42:.7
   const amp=z=>fast?.6+.5*smooth((z+15)/12)+4*clamp((z-4)/20)**1.3:.3+.45*smooth((z+15)/12)+2.4*clamp((z-3)/20)**1.4
   const lag=fast?-.22:.18,long=fast?20:21,x=z=>amp(z)*sin(tau*(u-lag-z/long))
   const dir=along(x)
   dir.head[1]*=.45
   const lift=fast?.45+.5*cos(2*tau*(u-.46)):.25*cos(2*tau*(u-.1))
   const roll=fast?5:3.5,front=roll*cos(tau*(u-(fast?.71:.21))),hind=roll*cos(tau*(u-(fast?.24:.85)))
   dir.chest[2]+=front;dir.head[2]+=.3*front;dir.hips[2]+=hind
   dir.head[0]+=(fast?2.5:1.2)*cos(2*tau*(u-.2));dir.chest[0]+=(fast?2:1)*cos(2*tau*(u-.35))
   aim(q,dir,{shift:[(x(-2.5)+x(2.5))/2,lift,0]})
   each(q,(name,s,i)=>{
    const o=step(u,{at:falls[name],duty,stride:fast?8.5:6.5,lift:fast?1.8:1.6,roll:fast?18:12,heel:fast?14:9})
    const p=((u-falls[name])%1+1)%1,swing=o.down?0:sin(PI*(p-duty)/(1-duty))
    q.foot(name,{z:o.z,y:o.y,pitch:o.pitch,x:s*(fast?-.8:0)+s*swing*(fast?.4:.9),yaw:-s*8*swing})
   })
  }else if(q.action==='jump'){
   // Tail whip push, then a long stretch with the legs swept along the body.
   const dir=rest(),whip=q.key([[0,0],[.1,1],[.28,-1],[.5,-.25]])
   pitch(q,dir,['head','chest','body','hips'],[[0,[0,0,0,0]],[.1,[-3,3,2,0]],[.25,[-12,-19,-13,-6]],[.5,[-2,-8,-5,-2]]])
   for(const [i,name] of tail.entries())dir[name][1]=whip*[8,18,28,36,42][i],dir[name][0]=q.key([[0,0],[.1,4+3*i],[.25,1+2*i],[.5,3+3*i]])
   aim(q,dir,{shift:q.key([[0,[0,0,0]],[.1,[0,-.7,.8]],[.28,[0,2.6,-1.8]],[.5,[0,2.6,-2]]])})
   each(q,(name,s,i)=>{
    const h=smooth((t-(i?.2:.12))/.1),k=smooth((t-(i?.24:.16))/.22)
    q.foot(name,{hang:h,x:-s*1.8*k,y:1.6*k,z:(i?3:3.4)*k,pitch:20*k})
   })
  }else if(q.action==='attack'){
   const dir=rest(),shift=q.key([[0,[0,0,0]],[.3,[0,-.5,1.1]],[.85,[0,.6,-.2]],[1.2,[0,1.2,.5]],[1.32,[0,1.2,.7]],[1.5,[0,1.4,-1.6],'in'],[1.66,[0,1.5,-1.4]],[1.9,[0,.9,-.2]],[2.15,[0,-.1,.5]],[2.42,[0,0,0]]])
   pitch(q,dir,['head','chest','body','hips',...tail],[
    [0,[0,0,0,0,0,0,0,0,0]],
    [.3,[-5,-4,-2,0,6,12,16,18,20]],          // sinks back, the tail tip wakes
    [.62,[-1,12,20,30,50,70,86,98,108]],      // kicks the hips up
    [.9,[1,30,58,80,104,132,160,184,206]],    // balances on the forelegs
    [1.18,[0,34,64,90,114,142,176,212,246]],  // scorpion
    [1.32,[-4,32,58,80,96,116,140,172,208]],  // drawn back
    [1.41,[-2,38,74,104,136,154,162,168,180],'in'],  // the root leads, the tip trails
    [1.5,[-3,42,84,120,158,184,212,238,254],'linear'], // contact, fully extended
    [1.62,[-3,42,83,118,156,186,216,244,264],'out'],
    [1.84,[-1,34,64,90,118,144,170,194,212]],
    [2.08,[-2,11,22,34,56,76,94,108,120],'linear'],
    [2.3,[-1,-1,-1,0,7,14,21,27,32],'linear'],
    [2.5,[0,0,0,0,0,0,0,0,0],'out']])
   // It winds up a little aside and strikes straight ahead.
   const aside=q.key([[.3,0],[1.2,9],[1.32,10],[1.5,-3,'in'],[1.7,-4],[2.3,0]])
   links.forEach((name,i)=>dir[name][1]+=aside*(name==='head'?.3:name==='chest'?.6:1))
   aim(q,dir,{...shoulders,shift})
   each(q,(name,s,i)=>{
    if(!i)return
    const o=s>0?0:.05,h=hold(t,.4+o,.58+o,2+o,2.16+o),k=hold(t,.45+o,.95,1.8,2.12+o)
    q.foot(name,{hang:h,x:s*.6*k,y:.6*k,z:(s>0?-2.8:-1)*k,pitch:25*k})
   })
   // The spine lengthens in the lash. The sail lies down so the tail can pass over it.
   const stretch=hold(t,1.38,1.5,1.58,1.8),flat=hold(t,.38,.72,1.95,2.3)
   for(const name of tail)q.move(name,0,0,.9*stretch)
   furl(q,flat,18)
   q.turn('jaw',9*hold(t,1.36,1.5,1.6,1.9))
  }else if(q.action==='ranged'){
   const dir=rest(),shift=q.key([[0,[0,0,0]],[.35,[0,-.2,-.4]],[1.2,[0,.3,1.2]],[1.4,[0,0,-.8],'in'],[1.52,[0,.2,1.6],'out'],[1.9,[0,0,.8]],[2.5,[0,0,0]]])
   pitch(q,dir,['head','chest','body','hips',...tail],[
    [0,[0,0,0,0,0,0,0,0,0]],
    [.35,[2,2,1,0,0,2,4,6,8]],
    [1.2,[12,-21,-10,-3,8,18,26,32,36]],      // swan neck, tail lifted against it
    [1.4,[-9,-4,-2,-1,3,6,8,10,12],'in'],    // spit
    [1.54,[-23,-16,-7,-2,8,20,32,44,54],'out'],
    [1.9,[-9,-9,-4,-1,5,12,18,24,28]],
    [2.5,[0,0,0,0,0,0,0,0,0]]])
   for(const [i,name] of tail.entries())dir[name][1]=(2+3*i)*q.key([[.35,0],[1.2,1],[1.5,-1.2,'out'],[1.9,.4],[2.5,0]])
   aim(q,dir,{...pelvis,shift})
   const puff=q.key([[.35,0],[1.1,1],[1.3,1.1],[1.42,-.1,'in'],[1.7,.25],[2.2,0]])*(1+.08*sin(t*38)*hold(t,.6,.9,1.25,1.35))
   q.move('throat',0,-1.9*puff,-.8*puff);q.turn('throat',10*puff)
   q.turn('jaw',q.key([[1.25,0],[1.4,22,'in'],[1.52,30],[1.75,10],[2.1,0]]))
  }else if(q.action==='hit'){
   const k=q.key([[0,0],[.1,1,'out'],[.2,.8],[.45,0]]),w=q.key([[0,0],[.15,1,'out'],[.3,-.4],[.45,0]])
   const dir=rest()
   dir.head=[-13*k,20*k,8*k];dir.chest=[-6*k,9*k,-4*k];dir.hips=[4*k,-8*k,3*k]
   for(const [i,name] of tail.entries())dir[name]=[(4+3*i)*k,-(12+6*i)*w,0]
   aim(q,dir,{shift:[0,-.4*k,1.3*k]})
   q.turn('jaw',14*beat(t,.12,.12))
  }else if(q.action==='summon'){
   const c=1-smooth((t-.4)/.5),e=hold(t,.68,.8,.95,1.18)
   const dir=rest(),shake=i=>e*sin(tau*(4.5*t-.13*i))
   const yaw={head:40,chest:20,hips:-22,tail_0:-44,tail_1:-68,tail_2:-92,tail_3:-114,tail_4:-132}
   links.forEach((name,i)=>{const n={head:0,chest:1,body:2,hips:3}[name]??i;dir[name]=[0,(yaw[name]??0)*c+(3+1.9*n)*shake(n),5*shake(n+1)]})
   dir.head[0]=14*c
   aim(q,dir,{shift:[0,-1.2*c+.7*beat(t,.88,.14),0]})
   each(q,(name,s,i)=>q.foot(name,{hang:1-smooth((t-.45)/.3),x:-s*1.2*c,y:1.2*c,z:(i?-1:2.2)*c}))
  }else if(q.action==='death'){
   // Unken reflex: it arches, tips over its left side and shows the belly.
   const arch=q.key([[0,0],[.3,1],[.6,.75],[.95,0]]),turn=q.key([[.24,0],[.72,176],[.84,170],[.97,175]]),down=smooth((turn-80)/80),limp=smooth((t-.8)/.2)
   const dir=rest(),lie={head:3,chest:-17,body:-15,hips:-8,tail_0:6,tail_1:8,tail_2:3,tail_3:0,tail_4:0},bow={head:-44,chest:-20,body:0,hips:18,tail_0:36,tail_1:54,tail_2:72,tail_3:88,tail_4:100}
   for(const name of links)dir[name]=[bow[name]*arch+lie[name]*down,0,turn]
   // The deep tail cannot stand on its edge. It twists flat and curls along the floor.
   for(const [i,name] of tail.entries()){dir[name][2]=turn-[20,42,60,70,74][i]*down;dir[name][1]=[-6,-16,-30,-48,-68][i]*down}
   aim(q,dir)
   furl(q,q.key([[.05,0],[.3,.6],[.6,1]]),-32)
   q.move('sail_0',0,-3*down,0)
   // The legs it rolls over are swept back along the body, so it lands on its flank and not on its feet.
   const twitch=beat(t,.88,.08),sweep=hold(t,.2,.4,.56,.82)
   each(q,(name,s,i)=>{
    const h=smooth((t-.08)/.2),k=smooth((t-.2)/.35)
    const w=sweep*(s>0?1:.35)
    q.foot(name,{hang:h,x:-s*(1.4*k*(1-limp)+twitch+(i?2:2.6)*w)+s*2*limp,y:(1.5*k+1.5*twitch)*(1-limp)+(i?2.6:2.4)*limp+w,z:(i?-1:1)*k*(1-limp)*(1-w)+(i?5:4.5)*w,yaw:s*35*w})
   })
   settle(q,smooth((t-.1)/.15))
   // The estimate knows straight legs only. This is what the folded ones measure, tick by tick.
   q.move('body',0,q.key([[0.25,0],[0.3,-0.4,'linear'],[0.35,-0.77,'linear'],[0.4,-1,'linear'],[0.5,-1.2,'linear'],[0.55,-1,'linear'],[0.6,-0.2,'linear'],[0.65,0.65,'linear'],[0.7,0.8,'linear'],[0.75,0.6,'linear'],[0.8,0.7,'linear'],[0.85,0.74,'linear'],[0.9,0.45,'linear'],[0.95,0,'linear']]),0)
  }
 }
}
