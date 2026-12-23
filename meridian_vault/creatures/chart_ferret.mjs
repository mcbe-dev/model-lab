import {TAU,smooth,hump,hold,bounce,shut,sides} from '../kit.mjs'
import {limb,keys,ring,place,topple} from '../rig.mjs'
const {sin,cos,min,max,PI}=Math
const pale='633c30 9c6242 cf9259 ebbb80 f8dfb2 fff5de'.split(' '),dark='1b1115 2e1d1d 463029 604137 80594a a98568'.split(' ')
const night='101728 192234 243249 34455b 455e70 648497'.split(' ')

// Faces between two spine boxes only show in the crack of a bend, so they take the tones of the shaded flank and belly.
const seam=(h,w)=>Array.from({length:h},(_,y)=>(y<h-1?'h':'u').repeat(w))

function build({j,b}){
 j('torso',0,10,1)
 b('pelt:coat@front',0,10.3,-1.5,5,5,6,0,-9)
 b('pelt:coat@back',0,10.7,3.25,5,5,6,0,3)
 b('cloth:robe',0,10.75,2.5,6,6,2)
 // The big chart rides on the middle of the back and stays straight when the spine bends.
 j('roll',0,13.25,2,'torso')
 b('scroll:cream',0,15.75,2.5,5,3,14)
 b('scroll:cream',0,15.75,2.5,3,5,14)
 b('cloth:robe',0,15.75,2.5,6,6,2)
 for(const s of sides){
  b('plate:gold',0,15.75,2.5+s*7.25,4,4,1)
  b('plate:gold@buckle',s*3.25,13.25,2.5,1,3,3)
 }
 // A second chart sits inside. Its sheet hides in the roller and the roller hides in the big chart.
 j('scroll',0,15.75,0,'roll')
 j('chart',0,15.75,0,'scroll')
 b('plain:gold',0,15.75,0,1,1,13)
 for(let i=0;i<4;i++){
  j('sheet'+(i+1),0,15.75,0,'chart')
  b('page:ivory@map'+(i+1),0,15.75,0,0,3,10)
 }
 j('roller',0,15.75,0,'chart')
 b('page:ivory',0,15.75,0,3,3,10)
 j('chest',0,10,-4,'torso')
 b('pelt:coat@bib',0,9.3,-6.5,5,6,6,0,-6)
 j('neck',0,9.5,-8,'chest')
 b('pelt:coat@throat',0,12.2,-10.2,4,5,8,0,52)
 j('head',0,14.5,-11.5,'neck')
 b('pelt:coat@face',0,16.5,-13.5,8,5,7)
 b('pelt:coat@muzzle',0,15,-18.25,4,2,4)
 j('nose',0,15.5,-20,'head')
 b('plain:pink',0,15.75,-20.2,2,1,1)
 j('eyes',0,17,-17,'head')
 for(const s of sides)b('eye:ink@eye',s*2,17,-16.8,2,2,1)
 for(const s of sides){
  j('ear'+(s+2),s*3,18.75,-11.5,'head')
  b('fur:point@ear',s*3.4,19.4,-11.5,3,2,2,-s*18)
 }
 j('loin',0,10.5,5.5,'torso')
 b('pelt:coat@front',0,10.2,7.5,5,5,6,0,14)
 j('hips',0,9.5,9,'loin')
 b('pelt:coat@rump',0,9,11,6,6,5,0,24)
 j('tail1',0,9,13,'hips')
 b('dusk:coat',0,9,14.5,3,3,5,0,-8)
 j('tail2',0,9.6,16.6,'tail1')
 b('fur:point',0,10.5,18.4,4,4,5,0,-26)
 j('tail3',0,11.8,20.4,'tail2')
 b('fur:point',0,13.3,21.7,3,3,5,0,-46)
 for(const s of sides){
  limb(j,b,(s+2)+'1',{hip:[s*2,8,-6.5],knee:[s*2,4.6,-5.7],ankle:[s*2,2,-6.5],thigh:['dip:coat',3,4],shin:['fur:point',2,3],paw:['fur:point',3,3],parent:'chest'})
  limb(j,b,(s+2)+'3',{hip:[s*2.25,8,10.5],knee:[s*2.25,4.8,9.5],ankle:[s*2.25,2,11],thigh:['dip:coat',3,5],shin:['fur:point',2,3],paw:['fur:point',3,3],parent:'hips'})
 }
}
// The rest skeleton, for the frames in which the small chart flies free of the back.
const bones=[{name:'heart',pivot:[0,0,0]}]
build({j:(name,x,y,z,parent='heart')=>bones.push({name,pivot:[x,y,z],parent}),b(){}})

const mix=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k)
// A point of a posed bone in the world, and back again. No bone on the way is scaled.
const at=({L,t},v)=>t.map((n,i)=>n+L[3*i]*v[0]+L[3*i+1]*v[1]+L[3*i+2]*v[2])
const inside=({L,t},v)=>t.map((_,i)=>[0,1,2].reduce((n,k)=>n+L[3*k+i]*(v[k]-t[k]),0))
// Slide the small chart out of the roll, fly it to a spot in the world and turn it across the chest.
const home=[0,15.75,0]
function fly(q,{slide,free,spot,tilt=0}){
 const {roll}=place(bones,q.pose),out=at(roll,[0,home[1],-slide]),to=mix(out,spot,free)
 const up=Math.asin(roll.L[7])*180/PI
 q.move('scroll',...inside(roll,to).map((v,i)=>v-home[i]))
 q.turn('scroll',(tilt-up)*free);q.turn('chart',0,90*free)
 return to
}
// Pull the sheet out by d units. Every panel waits inside the roller until its place on the wall is free.
function open(q,d){
 q.move('roller',0,-d,0)
 for(let i=1;i<5;i++)q.move('sheet'+i,i*.03,-min(d,3*i-1.5),0)
}
// Put a front paw on a spot in the world.
const paw=(q,s,v,pose)=>q.foot('leg'+(s+2)+1,{x:v[0]-s*2,y:v[1]-2,z:v[2]+6.5,...pose})

// Bend the spine up by a degrees at every joint. The neck keeps the head level.
function arch(q,a){
 q.turn('chest',-a);q.turn('neck',a*.6);q.turn('head',a*.4)
 q.turn('loin',a);q.turn('hips',a*.8)
}

export default {
 id:'chart_ferret',action:'unroll',
 story:'A ferret courier that carries rolled star charts across the stacks. It sits up to unroll one for anyone who asks.',
 view:{span:44,center:12.2,yaw:.8,pitch:.2},size:{width:.7,height:1.1},egg:['#e3c086','#50352c'],
 limbs:Object.fromEntries(sides.flatMap(s=>[-1,1].map(a=>{
  const k=''+(s+2)+(a+2)
  return ['leg'+k,{shin:'shin'+k,paw:'paw'+k,bend:[0,0,-a]}]
 }))),
 springs:{
  ear1:{hz:4,damp:.5,limit:18},ear3:{hz:4,damp:.5,limit:18},
  tail1:{hz:2.8,damp:.42,limit:18},tail2:{hz:2.4,damp:.38,limit:22},tail3:{hz:2,damp:.34,limit:28}
 },
 ramps:{coat:pale,point:dark,pink:'6b2f38 9a4a50 c96a6a ea9088 f6b5a4 fdd8c6'},
 inks:{f:dark[2],l:dark[4],h:'b58c5e',u:'cdb892',a:'9a5a2c'},
 surfaces:{
  // Calm sand on the back, a cream belly line and a few long guard hairs, so the spine reads as one tube.
  pelt({x,y,W,H,side,seed,hash}){
   const flat=side==='top'||side==='bottom'
   if(side==='bottom')return hash(x,y>>1,seed)<.3?4:5
   if(flat)return x===0||x===W-1?3:hash(x,y>>2,seed)<.3?2:3
   const r=hash((x+y*3)>>2,y,seed)
   if(y===H-1)return 5
   if(y===H-2)return r<.45?3:4
   return y===0?(r<.3?3:4):y===1?3:r<.22?2:3
  },
  dusk({x,y,W,H,side,seed,hash}){
   const k=side==='top'?y:side==='bottom'?H-1-y:side==='back'?0:side==='front'?9:side==='right'?W-1-x:x
   return hash(x,y,seed)*4>k+1?dark[3]:k<2?dark[4]:3
  },
  // A paper roll: a navy band with one star at each end, a gold line, then calm vellum with the free edge of the sheet.
  scroll({x,y,W,H,side}){
   const flat=side==='top'||side==='bottom',long=flat?y:x,at=min(long,(flat?H:W)-1-long),a=flat?x:y,n=flat?W:H
   if(side==='front'||side==='back')return (x+y)%2?1:3
   if(at<3)return at===1&&a===n>>1?(long<8?'4df4ce':'fff4d5'):night[a===0?4:a===n-1?1:2]
   if(at===3)return a===0?'ffd98a':'d9984a'
   if(side==='bottom')return 1
   return flat?4:a===n-1?2:a===0?4:3
  },
  // The coat darkens down the leg.
  dip({x,y,W,H,side,seed,hash}){
   const edge=H*.5+(hash(x,3,seed)<.5?0:1)
   if(side==='top')return 3
   if(side==='bottom')return dark[1]
   const r=hash(x,y>>1,seed)
   return y<edge?(y===0?4:r<.25?2:3):dark[y<edge+1?3:r<.3?1:2]
  }
 },
 marks:{
  face:{front:[
   '.55..55.',
   'ffffffff',
   'fff44fff',
   '55555555',
   '55555555'],
   side:[
   '.......',
   'fff....',
   'ffff...',
   '55ff...',
   '5555...']},
  eye:{front:['Wk','ka']},
  muzzle:{front:['5555','4ll4'],side:['5555','l554'],top:['4554','5555','5555','5555']},
  ear:{front:['434','4p4']},
  bib:{front:['.....','.....','.555.','.555.','.555.','.555.'],back:seam(6,5)},
  throat:{bottom:Array(8).fill('.55.'),back:seam(5,4)},
  back:{back:seam(5,5),front:seam(5,5)},
  front:{front:seam(5,5)},
  rump:{front:seam(6,6)},
  buckle:{side:['555','5r4','443']},
  // One map over four panels: the Plough with its handle and bowl.
  map1:{side:['wwwwwwwwww','wrrrrrrrrw','wrJrrrrrrw']},
  map2:{side:['wrrRrrrrrw','wrrrJrrSrw','wrrrrRrrrw']},
  map3:{side:['wrrrrJRRJw','wrrrrRrrRw','wGrrrJRRJw']},
  map4:{side:['wrGGrrrrGw','wrrrGGGGrw','wwwwwwwwww']}
 },
 build,
 clips:{
  idle:[4.5,(q,u,t)=>{
   const {pop,look,shake}={pop:hold(u,.1,.15,.42,.48),look:keys(u,[0,0],[.12,0],[.155,-30,'out'],[.25,-30],[.31,26],[.41,26],[.46,0],[1,0]),shake:hold(u,.66,.69,.74,.78)}
   const sniff=hold(u,.52,.55,.6,.63)+hold(u,.84,.87,.92,.95),puff=.5-.5*cos(TAU*6*(u%.5)*2)
   q.move('torso',0,-.25*(1-cos(TAU*2*u))/2-.5*shake,0)
   arch(q,1.5*(1-cos(TAU*2*u))+9*shake)
   // The head pops up for two quick looks, then goes back to sniffing.
   q.turn('chest',7*pop-3*sniff);q.turn('neck',18*pop-16*sniff,look*.4)
   q.turn('head',-22*pop+9*sniff+2.5*puff*sniff,look*.6,9*hold(u,.3,.33,.38,.42))
   q.move('nose',0,.3*puff*sniff,0)
   q.size('eyes',1,shut(u,.14,4.5)*shut(u,.28,4.5)*shut(u,.45,4.5)*shut(u,.8,4.5))
   // A shiver runs down to the tail and fluffs it up like a bottle brush.
   const buzz=sin(TAU*8*t)*shake
   q.turn('hips',0,0,3*buzz);q.turn('tail1',-12*shake+2*sin(TAU*u),6*sin(TAU*2*u)+8*buzz);q.turn('tail2',-8*shake,5*sin(TAU*2*u-.8))
   for(const n of ['tail2','tail3'])q.size(n,1+.22*shake,1+.22*shake,1)
   q.turn('roll',0,0,-2*buzz)
  }],
  walk:[.7,(q,u)=>{
   // The hind feet land beside the front feet under a high back, then the ferret stretches out long.
   const a=TAU*(u-.02),c=cos(a)
   q.walk(u,{gait:{leg13:0,leg33:.07,leg11:.46,leg31:.53},duty:.45,reach:3.8,lift:2.2,toe:28})
   arch(q,5+18*c)
   q.move('torso',0,.1+1.4*c,0);q.turn('torso',5*sin(a))
   for(const k of sides){q.foot('leg'+(k+2)+1,{z:.4});q.foot('leg'+(k+2)+3,{z:-.3})}
   q.turn('head',-5*sin(a))
   q.move('roll',0,.45*max(0,sin(a-.6)),0);q.turn('roll',3*sin(a-.9))
   q.turn('tail1',-10*c,0);q.turn('tail2',-8*cos(a-.7));q.turn('tail3',-8*cos(a-1.3))
  }],
  unroll:[3.2,(q,u,t)=>{
   const sit=hold(u,.165,.3,.83,.94),duck=hold(u,.01,.09,.15,.22)+hold(u,.85,.91,.95,1)
   const read=hold(u,.43,.48,.54,.58),show=hold(u,.55,.6,.7,.75)
   q.turn('torso',70*sit+3*ring(t,.98,2,4));q.move('torso',0,4*sit-1*duck,7*sit+.6*duck)
   q.turn('roll',14*duck);q.turn('chest',-14*duck+3*show)
   q.turn('loin',-14*sit);q.turn('hips',-30*sit)
   q.turn('neck',-50*sit-46*duck-6*read,-6*show);q.turn('head',-26*sit+54*duck-16*read+4*show,8*read-24*show,9*show)
   q.turn('ear1',0,0,-14*show);q.turn('ear3',0,0,14*show)
   q.size('eyes',1,shut(u,.57,3.2)*shut(u,.72,3.2)*shut(u,.12,3.2))
   q.turn('tail1',-14*sit);q.turn('tail2',4*sit,16*sin(TAU*3*u)*show)
   // Out of the roll over the ducked head, around in the air, into the paws and back again.
   const slide=13*hold(u,.08,.155,.92,.985),free=hold(u,.145,.26,.84,.935),near=hold(u,.24,.31,.8,.86),grip=hold(u,.24,.31,.785,.83)
   const {chest}=place(bones,q.pose),spot=mix([0,24,-15],at(chest,[0,4.4,-8.4]),near)
   // Both flights pass high in front of the face, clear of the ears and the eyes.
   const toss=hump(u,.16,.29),back=hump(u,.79,.94)
   spot[1]+=8*toss+9*back-.7*bounce(u,.315,.03)-.8*bounce(u,.44,.03);spot[2]-=3*toss+3*back
   const to=fly(q,{slide,free,spot})
   open(q,12*keys(u,[.335,0],[.43,1,'in'],[.455,.93,'out'],[.475,1,'in'],[.72,1],[.8,0]))
   const lift=hold(u,.15,.22,.86,.94)
   for(const s of sides)paw(q,s,mix(mix([s*2,2,-6.5],at(chest,[s*2.4,4.5,-9]),lift),[to[0]+s*5.75,to[1]-.5,to[2]+.4],grip),{pitch:20*lift})
  }],
  hit:[.4,(q,u)=>{
   const k=keys(u,[0,0],[.24,1,'out'],[.38,.92],[.82,-.1],[1,0]),hop=hump(u,0,.56),land=hump(u,.46,.86)
   // A startled hop straight up: the feet bunch under a sharp cat back, then the legs give on landing.
   q.carry(0,2.6*hop,0)
   for(const s of sides){q.foot('leg'+(s+2)+1,{z:1.6*hop,pitch:-16*hop});q.foot('leg'+(s+2)+3,{z:-1.6*hop,pitch:16*hop})}
   arch(q,26*k);q.move('torso',0,1.4*k-.8*land,.9*k)
   q.turn('head',12*k,-16*k,9*k)
   q.turn('tail1',-28*k);q.turn('tail2',-14*k)
   for(const n of ['tail2','tail3'])q.size(n,1+.28*k,1+.28*k,1)
   q.move('roll',0,.6*k,0);q.turn('roll',6*k-3*land,0,-5*k)
   q.size('eyes',1,1-.88*hold(u,0,.1,.6,.9))
  }]
 },
 death:[2.3,'The ferret startles under an arched back, its knees give way and it drops onto its side in a long curve. The tail falls last and the rolled chart stays strapped to its back.',(q,u)=>{
  const jolt=hold(u,0,.06,.1,.22),{roll}=topple(q,u),rest=smooth((u-.44)/.18),curl=smooth((u-.38)/.24)
  arch(q,22*jolt+7*roll)
  // The bends of the spine lie flat on the floor now and draw a long curve.
  q.move('heart',0,0,-2.5*roll)
  // The head turns on the limp neck until the cheek lies on the floor, with the shut eyes in view.
  q.turn('neck',-12*rest,2*rest,8*roll-16*rest);q.turn('head',14*jolt-8*rest,2*rest,-16*rest+4*bounce(u,.57,.06))
  q.turn('loin',10*rest);q.turn('hips',14*rest)
  q.firm(roll,'ear1','ear3');q.firm(smooth((u-.2)/.14),'tail1','tail2','tail3')
  // The tail stays up for a moment while the body lands, then it drops, knocks once and lies still.
  const up=keys(u,[.28,0],[.46,1],[.6,0,'in'],[.645,.16,'out'],[.69,0,'in'])
  q.turn('tail1',-24*jolt+34*curl,34*up-17*roll);q.turn('tail2',54*curl,16*up+9*roll);q.turn('tail3',58*curl,14*up)
  // The lower ear folds under the cheek, so the head can lie flat.
  q.turn('ear1',0,0,-16*roll);q.move('ear1',1.9*roll,-.6*roll,0)
  q.turn('roll',0,0,3*bounce(u,.52,.06))
  q.size('eyes',1,1-.88*Math.max(hold(u,0,.05,.1,.18),smooth((u-.5)/.08)))
  q.land(1)
 }]
}
