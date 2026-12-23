import {TAU,smooth,hump,hold,shut,recoil,drop,bounce,shudder,sides} from '../kit.mjs'
import {step} from '../joints.mjs'
import {turned} from '../rotor.mjs'
import {starmap} from '../surfaces.mjs'
const {sin,cos,PI,max,hypot}=Math

// Three legs on each side fan out from under the shell: 0 in front, 1 in the middle, 2 behind.
const legs=sides.flatMap(s=>[0,1,2].map(i=>({n:''+(s+2)+i,s,i,
 hip:[s*8,7.8,-.4+3.1*i],knee:[s*[16,16.6,15.4][i],11.8,[-1,3.8,9][i]],foot:[s*[19,20,18][i],4,[-2.4,4.8,12.4][i]]})))
const chain=n=>['leg'+n,'shin'+n,'toe'+n]
const shoulder=s=>[s*6.5,9,-5.5],elbow=s=>[s*12,9.4,-11.2],tip=s=>[s*12,9.4,-29.6],guard=s=>[s*8.6,8.6,-26.4,6]
// A quarter turn sends the left flank ahead.
const spin=([x,y,z],turn)=>{const a=turn*PI/180;return [x*cos(a)+z*sin(a),y,z*cos(a)-x*sin(a)]}
// A smooth path through timed points without overshoot. A point that repeats is a stop.
function flow(u,keys){
 const n=keys.length-1,at=keys.map(k=>k[0]),v=keys.map(k=>k.slice(1))
 if(u<=at[0])return v[0]
 if(u>=at[n])return v[n]
 const i=at.findIndex(t=>t>u)-1,h=at[i+1]-at[i],k=(u-at[i])/h
 const slope=m=>v[m].map((x,c)=>{
  if(!m||m===n)return 0
  const a=(x-v[m-1][c])/(at[m]-at[m-1]),b=(v[m+1][c]-x)/(at[m+1]-at[m])
  return a*b<=0?0:2*a*b/(a+b)
 })
 const a=slope(i),b=slope(i+1)
 return v[i].map((x,c)=>x*(2*k**3-3*k*k+1)+h*a[c]*(k**3-2*k*k+k)+v[i+1][c]*(3*k*k-2*k**3)+h*b[c]*(k**3-k*k))
}
// Set every toe on the floor. `at` shifts one toe: [x, lift, z, tilt].
function stand(q,at={},turn=0){
 for(const {n,s,foot} of legs){
  const [dx=0,y=0,dz=0,tilt=0]=at[n]??[],[x,,z]=spin(foot,turn)
  q.plant(chain(n),[x+dx,y,z+dz],{pole:spin([s*.45,1,0],turn),flat:[0,turn,s*tilt]})
 }
}
// Carry the fingertips of one pincer to a point and open it.
function grab(q,s,[x,y,z,open=0],turn=0){
 q.limb(['arm'+(s+2),'hand'+(s+2)],spin([x,y,z],turn),{end:tip(s),pole:spin([s,.55,.1],turn)})
 q.turn('claw'+(s+2),0,s*open)
}
const look=(q,pitch,yaw,meet=0)=>{for(const s of sides)q.turn('stalk'+(s+2),pitch,yaw+s*meet)}
// One pallet falls for every tooth of the wheel.
const tick=(q,phase,k=1)=>q.turn('anchor',0,6*sin(8*phase*PI/180)*k)
const chew=(q,u,k,rate)=>{for(const s of sides)q.turn('jaw'+(s+2),0,-s*(7+7*sin(TAU*rate*u+s*.9))*k)}

export default {
 id:'escapement_crab',action:'pinch',
 story:'A six-legged mechanic tests worn gear teeth with two hinged pincers. The movement on its back ticks with every step.',
 view:{span:62,center:11,yaw:.5,pitch:.42},size:{width:1.45,height:1.1},egg:['#b9853f','#e8dcc0'],
 pace:20,
 review:{feet:Object.fromEntries(legs.map(({n,foot:[x,,z]})=>['toe'+n,[x,0,z]])),touching:[['claw1','claw3'],['hand1','hand3'],['claw1','hand3'],['claw3','hand1']]},
 build({j,b,beam}){
  j('heart',0,9,0,null)
  j('shell',0,9,0)
  // A wide crab shell built like a watch: ink belly, an ivory dial as the rim and a low brass dome.
  b('ink',0,8.3,.5,16,4,11)
  b('dial',0,11,.5,27,2,8)
  b('dial',0,11.3,.5,24,2,12)
  b('dial',0,10.7,.5,19,2,15)
  b('case',0,13.6,.5,23,3,7)
  b('case',0,13.9,.5,19,3,11)
  b('enamel',0,16,.5,17,2,8)
  b('plate',0,17.2,.8,14,1,10)
  // The winding crown sticks out behind and carries the post of the anchor.
  b('knurl',0,12.6,9.9,5,3,3)
  b('bronze',0,15.6,9.9,2,9,2)
  // The escape wheel is the one bright thing on the back: eight teeth, two spokes and a jewel.
  j('gear',0,18.2,1.9,'shell')
  for(let i=0;i<8;i++){
   const a=i*45+11.25,x=sin(a*PI/180),z=cos(a*PI/180)
   b('gold',5.7*x,19.2,1.9+5.7*z,2,2,2,0,0,a)
   b('gold',4.3*x,19.4+i%2*.35,1.9+4.3*z,4,1,2,0,0,a)
  }
  b('gold',0,19.05,1.9,7,1,1,0,0,11.25)
  b('gold',0,20.05,1.9,1,1,7,0,0,11.25)
  b('bronze',0,20.85,1.9,3,2,3,0,0,11.25)
  b('prism',0,22.5,1.9,2,2,2,0,0,56.25)
  // The anchor rocks behind the wheel and drops its pallets between the teeth in turn.
  j('anchor',0,20.2,10.3,'shell')
  b('bronze',0,20.6,10.2,4,2,3)
  for(const s of sides){
   beam('bronze',[s*1.4,20.6,10],[s*6.9,20.3,7.4],1,2)
   b('ivory',s*7,19.3,6.8,1,3,2,0,0,-s*52)
  }
  for(const s of sides){
   const n=s+2
   j('jaw'+n,s*3.2,9.4,-5.6,'shell')
   b('ivory',s*1.8,7.9,-6.1,3,3,1)
   j('feeler'+n,s*1.1,12,-7,'shell')
   b('gold',s*1.4,13.6,-7.6,1,4,1,-s*12,-16)
   j('stalk'+n,s*3.4,12.2,-6.4,'shell')
   b('bronze',s*3.5,14.4,-6.6,2,5,2)
   b('ink',s*3.7,18.4,-7.2,4,4,4)
   if(s<0)b('case',s*3.7,20.8,-7.1,5,1,5)
   else{
    // The left eye wears a watchmaker's loupe.
    j('loupe',3.7,18.4,-9,'stalk3')
    b('gold',3.7,18.4,-9.9,5,5,2)
   }
   j('eye'+n,s*3.7,18.4,-9.2,s<0?'stalk1':'loupe')
   if(s<0)b('jade',s*3.7,18.4,-9.3,2,2,1)
   else b('star',3.7,18.4,-11,3,3,1)
   // Big pincers: a brass palm, one fixed ivory finger outside and one hinged finger inside.
   j('arm'+n,...shoulder(s),'shell')
   beam('case',shoulder(s),elbow(s),4)
   b('case@plain',s*12,9.4,-11.4,4,5,4,0,0,45)
   j('hand'+n,...elbow(s),'arm'+n)
   b('gold',s*12.1,9.4,-13.4,5,6,2)
   b('case@inlay',s*12.2,9.4,-17.6,7,8,8)
   b('finger',s*13.9,8.9,-24,3,5,7)
   b('tip',s*13.2,8.9,-28.6,2,4,4,0,0,s*20)
   j('claw'+n,s*10,9.8,-20.6,'hand'+n)
   b('gold',s*10,9.7,-21.3,2,7,2)
   b('finger',s*9.9,9.8,-24,3,4,6)
   b('tip',s*10.7,9.8,-28,2,3,4,0,0,-s*18)
  }
  for(const {n,s,hip,knee,foot} of legs){
   j('leg'+n,...hip,'shell')
   beam('case@plain',hip,knee,2,3)
   j('shin'+n,...knee,'leg'+n)
   b('case@plain',...knee,3,3,3)
   beam('shank',foot,knee,2)
   j('toe'+n,...foot,'shin'+n)
   b('toe',foot[0],2.9,foot[2],2,3,2)
   b('ink',foot[0],1,foot[2],1,2,1)
  }
 },
 paints:{
  plate:starmap('gold'),
  // A night-blue step under the wheel sets it off from the brass.
  enamel:['robe',({x,y,h,i,j,side,patch,ramps})=>{
   if(side==='bottom')return undefined
   if(side==='top')return i===0||j===0?ramps.robe[4]:ramps.robe[patch%5===0?2:3]
   return y===h-1?ramps.gold[x%5===2?4:2]:ramps.robe[patch%3?3:4]
  }],
  // Worn brass: a wide quiet field with soft patches, one lit edge on top and a dark one below.
  case:['bronze',({x,y,w,h,i,j,side,mark,patch,ramps})=>{
   const c=ramps.bronze
   if(side==='bottom')return c[patch%3?1:2]
   if(mark==='inlay'&&side==='top'){
    const a=Math.abs(x-3),d=Math.abs(y-4)
    if(a+d<3)return a+d?ramps.robe[a+d>1?2:3]:ramps.jade[3]
    if(a+d===3)return ramps.gold[3]
   }
   if(side==='top')return c[mark==='plain'?patch%3?3:4:(i===0||j===0)&&(x+y)%5?4:patch%5===0?2:3]
   if(y===0)return c[x%6<2&&mark!=='plain'?5:4]
   if(y===h-1)return c[1]
   return c[patch%7===1?4:patch%5===0?2:3]
  }],
  // An enamel dial: minute marks run around the wall and along the edge of every face.
  dial:['ivory',({x,y,w,h,i,j,side,patch,ramps})=>{
   if(side==='bottom')return ramps.bronze[patch%3?2:1]
   if(side==='top'){
    if(i===0||j===0)return ramps.ivory[4]
    if(j===1&&x%3===1||i===1&&y%3===1)return ramps.ink[3]
    return ramps.ivory[patch%5===0?2:3]
   }
   if(y===h-1)return ramps.ivory[x%3===1?0:patch%4===0?1:2]
   return x%3===1?ramps.ink[3]:ramps.ivory[patch%5===0?3:4]
  }],
  knurl:['gold',({x,y,h,side,ramps})=>side==='top'||side==='bottom'?undefined:ramps.gold[x%2?1:y===0?5:y===h-1?2:4]],
  // Horn fingers, darker toward the hinge and with a worn bronze tip row.
  finger:['ivory',({x,y,w,h,side,patch,ramps})=>{
   if(side==='top')return ramps.ivory[(x*2+y)%5===1?3:4]
   if(side==='bottom')return ramps.ivory[patch%3?1:2]
   if((side==='left'||side==='right')&&y===h-2&&x%2)return ramps.bronze[2]
   return ramps.ivory[y===h-1?2:patch%7===1?4:patch%5===0?2:3]
  }],
  // Dark horn at the ends, as on a real pincer.
  tip:['bronze',({y,h,side,patch,ramps})=>ramps.bronze[side==='top'?patch%2?3:2:y===h-1?0:patch%3?1:2]],
  shank:['bronze',({x,y,h,side,patch,ramps})=>{
   if(side==='top'||side==='bottom')return undefined
   if(y===h-3)return ramps.gold[x%2?3:4]
   if(y>h-3)return ramps.ink[patch%3?2:3]
   return ramps.bronze[x===0?2:patch%5===0?3:4]
  }],
  toe:['ink',({x,y,side,ramps})=>side!=='top'&&side!=='bottom'&&y===0?ramps.ink[x%2?4:5]:undefined]
 },
 loose:{
  feeler1:{to:[-1.8,15.6,-8.2],stiff:150,damp:7,limit:12},
  feeler3:{to:[1.8,15.6,-8.2],stiff:150,damp:7,limit:12},
  stalk1:{to:[-3.7,20,-7.2],stiff:320,damp:15,limit:16},
  stalk3:{to:[3.7,20,-7.2],stiff:320,damp:15,limit:16}
 },
 clips:{
  idle:[4.8,(q,u,t)=>{
   tick(q,37.5*t)
   // One pincer picks a crumb of brass off the floor and holds it before the loupe. The other tries two snaps.
   const breath=(1-cos(TAU*2*u))/2,down=hold(u,.07,.15,.22,.32),study=hold(u,.3,.37,.47,.55),snap=hold(u,.56,.64,.76,.86)
   q.move('heart',-.5*down,-.4*breath-.5*down,-.4*down)
   q.turn('shell',-3*down+2*study,1.5*down-2*snap,-1.5*down+1.5*snap)
   grab(q,-1,flow(u,[[0,...guard(-1)],[.06,...guard(-1)],[.14,-8.6,4.4,-26,30],[.185,-8.2,2.6,-25.4,30],[.215,-8.2,2.6,-25.4,0],[.36,1.4,15.2,-20.4,0],[.46,1,14.8,-20,2],[.6,...guard(-1)],[1,...guard(-1)]]))
   grab(q,1,flow(u,[[0,...guard(1)],[.54,...guard(1)],[.63,9.6,11.6,-25,28],[.655,9.6,11.4,-25,-1],[.7,9.6,11.8,-25,24],[.725,9.6,11.6,-25,-1],[.77,9.6,11.4,-25,4],[.9,...guard(1)],[1,...guard(1)]]))
   look(q,-16*down+4*study,16*down-22*snap+5*sin(TAU*u)*(1-down-study-snap),10*study)
   q.move('loupe',0,0,-1.3*study)
   chew(q,u,.35+.65*study,9)
   for(const s of sides)q.turn('feeler'+(s+2),0,0,s*9*sin(TAU*5*u+s)*hump(u,.4,.62))
   for(const s of sides)q.size('eye'+(s+2),1,Math.min(shut(u,.045,4.8),shut(u,.55,4.8)),1)
   const tap=hump(u,.66,.74),tap2=hump(u,.84,.92)
   stand(q,{'32':[.6*sin(PI*smooth((u-.66)/.08)),1.8*tap,0,10*tap],'10':[0,1.6*tap2,0,10*tap2]})
  }],
  walk:[.75,(q,u,t)=>{
   tick(q,60*t)
   // The left flank leads. Neighbouring legs alternate, so three toes always hold the shell level.
   const turn=80,beat=TAU*2*u
   q.turn('heart',0,turn+2*sin(TAU*u))
   q.move('heart',0,-1.2+.3*cos(beat),0)
   q.turn('shell',1.2*sin(beat+.6),0,-4+1.4*sin(TAU*u+.5))
   stand(q,Object.fromEntries(legs.map(({n,s,i})=>{
    const f=step(u,{phase:((i+(s>0?0:1))%2)*8/15,duty:.6,reach:4.5,lift:s>0?2.8:2.2,toe:0})
    return [n,[0,f.y,f.z-.9*s]]
   })),turn)
   grab(q,1,[10.4,10+.6*sin(beat),-26,10+5*sin(beat+1)],turn)
   grab(q,-1,[-7.6,9-.6*sin(beat),-26.2,7+4*sin(beat+2)],turn)
   look(q,2*sin(beat),-36)
   chew(q,u,.4,2)
  }],
  pinch:[2.4,(q,u,t)=>{
   tick(q,75*t)
   // It rears up with spread pincers, snaps right, snaps left and claps both together twice.
   const wind=hump(u,0,.16),rear=hold(u,.1,.24,.76,.93),right=hump(u,.27,.38),left=hump(u,.41,.52),join=hold(u,.54,.63,.78,.9),clap=hump(u,.64,.7)+.8*hump(u,.73,.79)
   q.move('heart',0,-1.4*wind+2.4*rear-.9*clap,.3*wind-.6*rear)
   q.turn('shell',-3*wind+13*rear-3*clap,-5*right+5*left,3*right-3*left)
   const out=s=>[s*18,24,-20],near=s=>[s*2.8,20.5,-24]
   grab(q,-1,flow(u,[[0,...guard(-1)],[.09,-8.2,8.2,-25.8,3],[.165,-13.6,15,-27,18],[.24,...out(-1),38],[.3,-17.4,25,-22,40],[.33,-17,25,-22.6,-3],[.38,-18,24,-20.4,24],[.54,...out(-1),30],[.625,...near(-1),26],[.66,-2.2,20,-24.4,-3],[.7,...near(-1),22],[.745,-2.2,20,-24.4,-3],[.79,...near(-1),6],[1,...guard(-1)]]))
   grab(q,1,flow(u,[[0,...guard(1)],[.09,8.2,8.2,-25.8,3],[.165,13.6,15,-27,18],[.24,...out(1),38],[.38,...out(1),36],[.44,17.4,25,-22,40],[.47,17,25,-22.6,-3],[.52,18,24,-20.4,26],[.625,...near(1),26],[.66,2.2,20,-24.4,-3],[.7,...near(1),22],[.745,2.2,20,-24.4,-3],[.79,...near(1),6],[1,...guard(1)]]))
   look(q,-8*rear+8*join,26*hold(u,.2,.27,.36,.42)-26*hold(u,.36,.42,.5,.56),12*join)
   q.move('loupe',0,0,-1.3*join)
   chew(q,u,.3+.6*join,5)
   for(const s of sides)q.size('eye'+(s+2),1,shut(u,.08,2.4),1)
   stand(q)
  }],
  hit:[.5,(q,u,t)=>{
   tick(q,37.5*t,1-smooth((u-.6)/.4))
   // It ducks under its shell, folds the stalks aside and pulls both pincers in front of its face.
   const k=recoil(u)
   q.move('heart',.5*k,-3*k,1.4*k)
   q.turn('shell',-4*k,0,-3*k)
   for(const s of sides){
    const [x,y,z,o]=guard(s)
    grab(q,s,[x-s*2.6*k,y-1.6*k,z+.4*k,o-5*k])
    q.turn('stalk'+(s+2),4*k,0,-s*27*k)
    q.size('eye'+(s+2),1,1-.75*hump(u,0,.5),1)
   }
   chew(q,u,k,2)
   stand(q)
  }]
 },
 death:[2.4,'The spring lets go with a shudder. The legs slide out from under the shell, it drops flat on its belly and the pincers sag open while the wheel winds down.',(q,u,t)=>{
  tick(q,turned('death',t))
  const jolt=hump(u,0,.1),shake=shudder(u,.34,11)*smooth(u/.04),fall=drop((u-.24)/.19),slump=smooth((u-.44)/.24)
  const knock=bounce(u,.48,.055)+.35*bounce(u,.58,.04)
  q.move('heart',.25*shake,1.2*jolt-6.3*fall+1.1*knock,0)
  q.turn('shell',3*jolt+1.2*shake+2.2*knock,0,-8*hump(u,.16,.43)+2*shake+1.6*bounce(u,.5,.08))
  stand(q,Object.fromEntries(legs.map(({n,s,i,hip,foot})=>{
   // The left legs give way first. Every leg ends stretched out and flat.
   const k=smooth((u-(s>0?.15:.2)-.02*i)/.26),way=[foot[0]-hip[0],foot[2]-hip[2]],l=16.6/hypot(...way)
   return [n,[k*(hip[0]+way[0]*l-foot[0]),0,k*(hip[2]+way[1]*l-foot[2]),66*k]]
  })))
  for(const s of sides)grab(q,s,flow(u-(s>0?0:.03),[[0,...guard(s)],[.06,s*9.6,10,-26.6,14],[.22,s*11,10.6,-26.6,20],[.44,s*12.4,4.6,-27.4,30],[.5,s*12.4,5,-27.4,18],[.58,s*12.4,4.2,-27.4,24],[1,s*12.4,4.2,-27.8,22]]))
  for(const s of sides){
   q.turn('stalk'+(s+2),6*jolt-10*slump,0,-s*42*slump)
   q.turn('feeler'+(s+2),0,0,-s*40*slump)
   q.size('eye'+(s+2),1,1-.88*smooth((u-.5)/.14),1)
  }
  chew(q,u,.8*(1-smooth(u/.4)),7)
 }]
}
