import {TAU,smooth,hump,hold,bounce,recoil,shut,sides} from '../kit.mjs'
import {keys,ring,place} from '../rig.mjs'
const {sin,cos,PI,hypot,asin,atan2,round}=Math
const rad=PI/180,middle=15.4
// The telescope hangs across the back with its lens over the +X shoulder. `slung` runs up the tube from the eyepiece.
const lean=40,foot=[-2.6,13.2,5.4],span=4.1
const slung=s=>[foot[0]+s*sin(lean*rad),foot[1]+s*cos(lean*rad),foot[2]]
const tube=(b,m,s,w,h,d=w)=>b(m,...slung(s+h/2),w,h,d,-lean)
// Two crossed boxes look round.
const round8=(b,m,s,w,h)=>{tube(b,m,s,w,h,w-2);tube(b,m,s,w-2,h,w)}
// A box from joint to joint: `post` stands on end, `rod` lies along its depth.
const mid=(A,B)=>A.map((v,i)=>(v+B[i])/2)
function post(b,m,A,B,w,d,more=1){
 const [x,y,z]=A.map((v,i)=>v-B[i]),l=hypot(x,y,z)
 b(m,...mid(A,B),w,round(l+more),d,atan2(-x,y)/rad,asin(z/l)/rad)
}
function rod(b,m,A,B,w,h,more=1){
 const [x,y,z]=A.map((v,i)=>v-B[i]),l=hypot(x,y,z)
 b(m,...mid(A,B),w,h,round(l+more),0,asin(y/l)/rad,atan2(-x,-z)/rad)
}
const tail=[[0,7.5,3],[0,4.2,6.6],[1,1.6,10.2],[4,1.1,12.8],[7.4,1.4,13.4],[10.2,3,12.2]]

function build({j,b}){
 j('torso',0,8.5,.5)
 b('pelt:coat@hips',0,8.6,.4,7,7,6)
 j('waist',0,12,.5,'torso')
 b('pelt:coat@waist',0,14.4,-.5,6,7,5)
 j('chest',0,17,.25,'waist')
 b('pelt:coat@chest',0,19.4,-.25,5,6,5)
 b('strap:robe',0,17.4,-.35,2,12,6,-lean)
 b('plain:gold',-.4,17.2,-3.2,3,3,1,-lean)
 // The holster keeps the eyepiece end.
 tube(b,'holster:robe',-1.4,5,5)
 tube(b,'plain:gold',3,6,1)
 j('sling',...slung(8),'chest')
 j('scope',...slung(8),'sling')
 tube(b,'plain:ink',0,4,1)
 tube(b,'plain:gold',.5,3,8)
 j('tube',...slung(6),'scope')
 tube(b,'plain:gold',4.2,5,1)
 tube(b,'brass:gold',4.8,4,7)
 j('barrel',...slung(8),'tube')
 tube(b,'plain:gold',6.6,6,1)
 tube(b,'barrel:robe',7,5,8)
 round8(b,'plain:gold',14.6,7,2)
 tube(b,'lens:jade',16,5,1)
 j('neck',0,22,-.25,'chest')
 b('pelt:coat@throat',0,23,-.5,4,4,4)
 j('head',0,24.5,-1,'neck')
 b('crown:coat@face',0,27.5,-2.5,8,7,7)
 b('crown:coat',0,31.2,-2.2,6,1,5)
 b('snout:pale',0,24.6,-6.7,4,2,2)
 b('snout:pale',0,24.4,-8.5,2,2,3,0,-6)
 j('nose',0,25,-10,'head')
 b('plain:ink',0,24.9,-10.1,2,1,1)
 for(const s of sides){
  j('eye'+(s+2),s*2,27,-5.8,'head')
  b('eye:iris',s*2,27,-5.8,2,2,1)
  j('ear'+(s+2),s*4,27,-1.6,'head')
  b('plain:dark@ear',s*4.6,27.2,-.6,1,3,3,0,0,s*22)
 }
 for(const n of [1,2,3,4,5]){
  j('tail'+n,...tail[n-1],n>1?'tail'+(n-1):'torso')
  const w=n<2?3:2
  rod(b,n<4?'limb:coat':n<5?'tip:coat':'plain:dark',tail[n-1],tail[n],w,w)
 }
 for(const s of sides){
  leg(j,b,s)
  arm(j,b,s)
 }
}
// The haunch leans forward and its upper end is lost in the hips.
function leg(j,b,s){
 const n=s+2,H=[s*2.3,9,.9],K=[s*2.7,4.7,-.8],A=[s*2.7,2,.8]
 j('leg'+n,...H,'torso')
 post(b,'limb:coat',H,K,4,5,1)
 j('shin'+n,...K,'leg'+n)
 post(b,'limb:coat',K,A,2,2,1)
 j('paw'+n,...A,'shin'+n)
 b('limb:coat@toes',s*2.7,1,-1.1,3,2,6)
}
function arm(j,b,s){
 const n=s+2,A=[s*2.9,20.6,0],E=[s*4.5,15.2,1],H=[s*1.3,14.4,-4.6]
 j('arm'+n,...A,'chest')
 post(b,'limb:coat',A,E,2,3,2)
 j('fore'+n,...E,'arm'+n)
 rod(b,'limb:coat',E,H,2,2)
 j('hand'+n,...H,'fore'+n)
 b('plain:dark',s*1.2,13.8,-5,2,3,2)
}
// The rest skeleton, to find the grips on the telescope.
const bones=[{name:'heart',pivot:[0,middle,0]}]
build({j:(name,x,y,z,parent='heart')=>bones.push({name,pivot:[x,y,z],parent}),b(){}})
const spin=(A,[x,y,z])=>[A[0]*x+A[1]*y+A[2]*z,A[3]*x+A[4]*y+A[5]*z,A[6]*x+A[7]*y+A[8]*z]
const put=({L,t},v)=>spin(L,v).map((x,i)=>x+t[i])
const pull=({R,t},v)=>{const [x,y,z]=v.map((c,i)=>c-t[i]);return [R[0]*x+R[3]*y+R[6]*z,R[1]*x+R[4]*y+R[7]*z,R[2]*x+R[5]*y+R[8]*z]}
const pivot=Object.fromEntries(bones.map(o=>[o.name,o.pivot])),home=pivot.sling
const blink=(q,v)=>{q.size('eye1',1,v);q.size('eye3',1,v)}

// The path of the telescope in the space of the chest: its middle, then pitch, yaw and roll.
const path=[
 [.24,[...home,0,0,0]],
 [.38,[7.4,24.6,5,0,0,12],'in'],
 [.5,[8.8,24.5,-2,-58,0,34],'lin'],
 [.58,[7.8,20.6,-7,-80,8,lean],'lin'],
 [.72,[3,18.6,-8,-86,58,lean],'out']]
function carry(q,at){
 q.move('sling',at[0]-home[0],at[1]-home[1],at[2]-home[2]);q.turn('sling',at[3],at[4]);q.turn('scope',0,0,at[5])
}
// A paw holds the tube at `s`: at its outer side while it stands, from below once it lies.
function grip(q,world,n,s,r,under,side=1-under,yaw=0){
 const [x,y,z]=slung(s),d=r+1,h=pivot['hand'+n]
 const v=put(world.scope,[x+d*side*cos(lean*rad),y-d*side*sin(lean*rad),z-d*under])
 q.foot('arm'+n,{x:v[0]-h[0],y:v[1]-h[1],z:v[2]-h[2],yaw})
}
// The near paw reaches back, then moves from the barrel to the eyepiece while the tube comes over the
// shoulder and the far paw catches the barrel.
function fetch(q,t){
 q.turn('arm3',0,0,40*hump(t,.06,.24));q.turn('arm1',0,0,-34*hump(t,.52,.72))
 q.limp(1-smooth((t-.06)/.16),'arm3');q.limp(1-smooth((t-.52)/.18),'arm1')
 // The solver picks the angles closest to this pose. Without it the forearm whips around between two keyframes.
 if(t>.38&&t<.42)q.turn('fore3',-37,72,-211)
 return {lies:smooth((t-.36)/.18),slide:keys(t,[.5,9],[.72,3])}
}
function lookout(q,u,t){
 // The way back is the way out in reverse.
 const way=Math.min(t,3.2-t),aim=hold(t,1.02,1.2,2.4,2.55),again=hold(t,2.02,2.12,2.4,2.52)
 // A slow scan past the viewer, a stop, and a double take.
 const scan=keys(t,[.9,0],[1.2,-3],[1.3,-3],[1.84,-60],[2,-60],[2.12,-6,'out'],[2.2,-10],[2.4,-10],[2.6,0])
 const back=hold(way,0,.12,.36,.6),dip=hump(way,.05,.34)
 q.move('torso',0,-.8*dip-.3*aim,1.4*aim-1.8*again)
 q.turn('torso',4*aim-7*again,.4*scan);q.turn('waist',0,.3*scan);q.turn('chest',0,.3*scan)
 q.turn('neck',0,-14*back);q.turn('head',-4*aim,-24*back-10*aim,5*aim)
 q.turn('tail1',-14*hold(t,.8,1.05,2.5,2.8)-7*hold(way,.05,.2,.9,1.2));q.turn('tail4',-10*aim)
 // Two clicks draw the tubes, one snap shuts them.
 const one=keys(t,[.8,0],[.86,1,'in'],[2.5,1],[2.58,0,'in']),two=keys(t,[.94,0],[1,1,'in'],[2.46,1],[2.54,0,'in'])
 for(const [n,v] of [['tube',one],['barrel',two]])q.move(n,span*v*sin(lean*rad),span*v*cos(lean*rad),0)
 let at=keys(way,...path)
 if(aim){
  // While it aims, the eyepiece sticks to the far eye.
  const world=place(bones,q.pose),eye=pull(world.chest,put(world.head,[-2.5,27.6,-6.9])),p=5-4*again,y=-10
  const goal=[eye[0]-8*sin(y*rad),eye[1]+8*sin(p*rad),eye[2]-8*cos(y*rad),-90+p,y,lean]
  at=at.map((v,i)=>v+(goal[i]-v)*aim)
  // On its way up and down it keeps clear of the snout.
  at[2]-=22*aim*(1-aim)
 }
 carry(q,at)
 const {lies,slide}=fetch(q,way),world=place(bones,q.pose)
 grip(q,world,3,slide+1.6*aim,slide>5?2.5:2,lies,1-lies,scan)
 grip(q,world,1,9+span*(one+two)+(4-9-2*span)*hold(t,.92,1.1,2.45,2.6),2.5-.5*aim,1-.6*aim,-.9*aim,scan)
 // The near eye squints until the double take pops it open.
 q.size('eye3',1,(1-.6*aim*(1-keys(t,[2.1,0],[2.16,1,'out'])))*(1+.3*hold(t,2.12,2.18,2.4,2.52)))
}

export default {
 id:'telescope_meerkat',action:'lookout',
 story:'A meerkat lookout with a brass telescope strapped to its back. It stands tall and draws the tube out to watch the dark aisles.',
 view:{span:43,center:middle,yaw:.6,pitch:.2},size:{width:.6,height:1.9},egg:['#e0b368','#54332a'],
 limbs:{
  leg1:{shin:'shin1',paw:'paw1',bend:[0,0,-1]},leg3:{shin:'shin3',paw:'paw3',bend:[0,0,-1]},
  // The arms follow the chest. They only reach for a spot while they hold the telescope.
  arm1:{shin:'fore1',paw:'hand1',bend:[-.7,-.5,.6]},arm3:{shin:'fore3',paw:'hand3',bend:[.7,-.5,.6]}
 },
 springs:{
  tail2:{hz:2.6,damp:.45,limit:16},tail3:{hz:2.4,damp:.4,limit:20},tail4:{hz:2.2,damp:.35,limit:26},tail5:{hz:2.2,damp:.35,limit:26}
 },
 ramps:{
  coat:'573a34 865c44 b78a5c d6ad78 ecd09e fbecc8',
  pale:'8a6748 b8936a dcc096 f1dfb8 fbf0d2 fffbea',
  iris:'110f20 1e192e 5b3a3c e2a95a f8d78c fff1bb',
  dark:'1d1216 33201f 4f3029 6e4632 946244 c08f63'
 },
 surfaces:{
  // Short fur in long soft strokes. No lit rim, so the stacked boxes melt into one slim column.
  pelt({x,y,W,H,side,seed,hash}){
   const r=hash(x,(y+x*3)>>2,seed)
   if(side==='bottom')return r<.4?1:2
   return r<.12?2:r>.9?4:3
  },
  // The head keeps a lit crown.
  crown({x,y,W,H,side,seed,hash}){
   const r=hash(x,(y+x*3)>>1,seed)
   if(side==='bottom')return x&1?2:1
   if(side==='top')return r<.2?4:3
   return y===0?4:r<.1?2:3
  },
  limb({x,y,W,H,side,seed,hash}){
   if(side==='bottom')return y?2:3
   if(side==='top')return hash(x,y,seed)<.2?4:3
   return y===H-1&&H>2?2:hash(x,y>>1,seed)>.9?4:3
  },
  brass({x,y,W,H,side}){return side==='top'||side==='bottom'?x&1?2:3:x===0?4:x===W-1?2:x===1?5:3},
  // Sand that darkens towards the tip of the tail.
  tip({x,y,W,H,side,seed,hash}){
   const k=side==='top'?y:side==='bottom'?H-1-y:side==='right'?W-1-x:side==='left'?x:side==='back'?0:9
   return k+hash(x,y,seed)<1.6?'6e4632':k<3?2:3
  },
  holster({x,y,W,H,side}){return side==='top'||side==='bottom'?x&&x<W-1&&y&&y<H-1?0:1:y===0?1:y===H-1?1:x===0?3:x===W-1?1:2},
  // A tan bridge over pale cheeks.
  snout({x,y,W,H,side}){
   if(side==='bottom')return 2
   if(side==='top')return y===H-1?'c89c6c':'d6ad78'
   return y===0?4:3
  },
  // The strap is lighter than the dark barrel, so the two never melt together.
  strap({x,y,W,H,side}){return side==='top'?4:side==='bottom'?2:y%4===3?'c9a468':x===0?4:3},
  barrel({x,y,W,H,side}){return side==='top'||side==='bottom'?x&1:x===1?3:x===W-1?0:1},
  lens({x,y,W,H,side}){
   const i=Math.min(x,W-1-x),k=Math.min(y,H-1-y)
   if(side==='bottom')return i+k?1:2
   if(side==='top')return i+k===0?'b97940':i===0||k===0?2:i+k===2?3:5
   return 3
  }
 },
 marks:{
  face:{front:[
   '........',
   '.ii..ii.',
   '.nn..nn.',
   'nnn..nnn',
   'nnn..nnn',
   'innnnnni',
   'iiiiiiii'],
   side:[
   '.......',
   '.......',
   '.......',
   'n......',
   'n......',
   'i......',
   'ii.....']},
  ear:{side:['...','.0.','00.']},
  hips:{front:['..iii..','..iii..','.iiiii.','.iiiii.','.iiiii.','..iii..','...e...'],
   side:['......','...nnn','......','......','..nnnn','......','......'],
   back:['.......','nnnnnnn','.......','.......','nnnnnnn','.......','.......']},
  waist:{front:['.iiii.','.iiii.','.iiii.','.iiii.','.iiii.','.iiii.','.iiii.'],
   side:['.....','..nnn','.....','.....','...nn','.....','.....'],
   back:['......','nnnnnn','......','......','nnnnnn','......','......']},
  chest:{front:['.eee.','.iii.','.iii.','.iii.','.iii.','.iii.']},
  throat:{front:['.ii.','.ii.','.ii.','.ii.']},
  toes:{front:['...','n.n'],top:['...','...','...','...','...','n.n']}
 },
 inks:{n:'623c2c'},
 build,
 clips:{
  idle:[4.4,(q,u)=>{
   q.limp(1,'arm1','arm3')
   const tall=keys(u,[.47,0],[.56,1],[.66,1],[.73,0]),rub=hold(u,.77,.81,.9,.94)
   q.move('torso',0,.13*(1-cos(TAU*2*u))+.45*tall,0);q.turn('waist',2*tall-3*rub)
   // Long still holds and snap looks, first to one side of the aisle, then to the other.
   const look=keys(u,[.09,0],[.125,-40,'out'],[.26,-37],[.3,42,'out'],[.43,40],[.47,0])
   q.turn('chest',0,.12*look);q.turn('neck',0,.25*look);q.turn('head',keys(u,[.47,0],[.56,9],[.66,9],[.74,0])-20*rub,.63*look)
   q.move('neck',0,.5*tall,0);q.move('head',0,.5*tall,0)
   blink(q,shut(u,.105,4.4)*shut(u,.28,4.4)*shut(u,.6,4.4)*shut(u,.95,4.4)*(1-.3*rub))
   // It washes its face with both paws.
   const w=rub*sin(TAU*11*u)
   for(const s of sides){q.turn('arm'+(s+2),44*rub+5*s*w);q.turn('fore'+(s+2),30*rub-9*s*w)}
   const twitch=hump(u,.17,.2)+hump(u,.35,.38)
   q.turn('ear1',0,-24*twitch);q.turn('ear3',0,24*(twitch+hump(u,.62,.65)))
   q.turn('tail1',0,5*sin(TAU*u));q.turn('tail4',-14*hump(u,.36,.46)-14*hump(u,.86,.96))
  }],
  walk:[.5,(q,u)=>{
   q.limp(1,'arm1','arm3')
   q.walk(u,{gait:'biped',duty:.55,reach:2.5,lift:2,toe:24,bob:.45,roll:5,yaw:8})
   const a=TAU*(u-.275)
   q.move('torso',0,-.5,-.4);q.turn('torso',-7);q.turn('waist',-3,0,-2*cos(a))
   // The head stays level and looks ahead while the body patters.
   q.turn('neck',4+1.5*sin(2*a-.6));q.turn('head',6-2*sin(2*a-.9),-6*sin(a+PI/2),-2.4*cos(a))
   q.turn('arm1',5*sin(a));q.turn('arm3',-5*sin(a));q.turn('fore1',4*sin(2*a-1));q.turn('fore3',4*sin(2*a-1))
   const jolt=.28*(1+sin(2*a-1.2))
   q.move('sling',jolt*sin(lean*rad),jolt*cos(lean*rad),0)
   q.turn('tail1',-22+3*sin(2*a-1),12*sin(a));q.turn('tail2',-6);q.turn('tail3',-4);q.turn('tail4',-8)
  }],
  lookout:[3.2,lookout],
  hit:[.4,(q,u)=>{
   q.limp(1,'arm1','arm3')
   const k=recoil(u)
   // It ducks into its shoulders and springs back up.
   q.move('torso',0,-1.9*k,1*k);q.turn('torso',5*k);q.turn('waist',-13*k);q.turn('chest',-6*k,0,3*k)
   q.move('neck',0,-1.2*k,-.4*k);q.move('head',0,-1*k,0);q.turn('head',16*k,-12*k,-6*k)
   q.turn('arm1',22*k);q.turn('arm3',22*k);q.turn('fore1',26*k);q.turn('fore3',26*k)
   q.turn('ear1',0,20*k);q.turn('ear3',0,-20*k)
   q.move('sling',2*k*sin(lean*rad),2*k*cos(lean*rad),0)
   q.turn('tail1',-36*k);q.turn('tail2',-8*k);q.turn('tail4',-20*k)
   blink(q,1-.88*hold(u,0,.1,.6,.9))
  }]
 },
 death:[2.4,'The meerkat pulls the telescope over its shoulder in alarm and gets it half open. It sways, its knees give way and it topples onto its side. The telescope rolls out of its paws.',(q,u,t)=>{
  const start=hold(t,0,.08,.18,.42),sway=keys(t,[.46,0],[.7,-9],[.94,7],[1.06,3])
  const kneel=smooth((t-.88)/.24),fall=keys(t,[1.04,0],[1.44,1,'in']),down=smooth((t-1.14)/.28)
  const drop=keys(t,[1.06,0],[1.46,1,'in']),knock=bounce(t,1.55,.11),limp=smooth((t-1.04)/.14)
  // Knees first, then the body tips over its feet and the head trails behind until it hits the floor.
  q.turn('heart',0,0,sway*(1-down)+90*fall-5*knock);q.move('heart',-3*down,0,0)
  q.move('torso',0,.6*start-3.4*kneel*(1-down),-.6*kneel*(1-down))
  q.turn('torso',-5*kneel*(1-down));q.turn('waist',5*start-4*kneel-10*down);q.turn('chest',-6*down)
  const lag=-14*hump(t,1.06,1.46)
  q.turn('neck',4*start-4*down,0,-.5*sway+.5*lag);q.turn('head',8*start+8*kneel*(1-down)-6*down,0,-.8*sway*(1-down)+lag-5*down+8*knock)
  q.move('neck',0,.6*start,0)
  // One tube clicks out, then the telescope leaves the paws, lands in front of the belly and rocks.
  const out=keys(t,[.66,0],[.72,1,'in'])
  q.move('barrel',span*out*sin(lean*rad),span*out*cos(lean*rad),0)
  const floor=[-1.4+.9*knock,10,-12.4,-140,0,lean],rock=20*ring(t,1.48,2.2,4.5)
  carry(q,keys(t<.5?1.2*t:t+.1,...path).map((v,i)=>v+(floor[i]-v)*drop+(i?0:4*hump(t,1.16,1.54))))
  q.turn('sling',0,0,5*knock);q.turn('scope',rock*sin(lean*rad),rock*cos(lean*rad))
  const {lies,slide}=fetch(q,t<.5?1.2*t:t+.1),world=place(bones,q.pose)
  grip(q,world,3,slide,slide>5?2.5:2,lies);grip(q,world,1,9+span*out,2.5,1)
  // Arms and legs go loose.
  const loose=smooth((t-1.04)/.12)
  if(loose)q.limp(Math.max(loose,1-smooth((t-.42)/.18)),'arm1','arm3')
  q.limp(limp,'leg1','leg3')
  const bent=kneel*(1-down)
  q.turn('leg1',52*bent+30*down);q.turn('shin1',-84*bent-40*down);q.turn('paw1',36*bent-8*down)
  q.turn('leg3',52*bent+48*down);q.turn('shin3',-84*bent-58*down);q.turn('paw3',36*bent-8*down)
  q.turn('arm1',62*down,0,14*down);q.turn('fore1',-16*down);q.turn('arm3',34*down,0,down);q.turn('fore3',-26*down)
  // The tail stays above the floor while the body sways and drops flat behind it at the end.
  q.turn('tail1',-16*start-7*hold(t,.24,.42,.7,.9)-31*smooth((t-.82)/.22)*(1-down)-14*down,-34*down,-sway*(1-down));q.turn('tail2',0,14*down);q.turn('tail3',9*bent-8*down,-34*down);q.turn('tail4',-12*down,-28*down);q.turn('tail5',-6*down,-30*down)
  q.turn('ear3',0,16*knock)
  blink(q,(1+.25*start)*(1-.88*smooth((t-1.46)/.12)))
  q.firm(down,'tail2','tail3','tail4','tail5')
  q.land(1,'sling','scope','tube','barrel','tail1','tail2','tail3','tail4','tail5','ear1','ear3')
 }]
}
