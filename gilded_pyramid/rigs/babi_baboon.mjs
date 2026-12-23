// Babi, bull of the baboons: a hamadryas male with the shoulders of a gorilla. A silver cape of leaning locks
// frames a bare red face, stolen gold sits on wrists, chest and skull.
import {sides,side,wave,smooth,hold,beat,ring,step,mix} from './kit.mjs'
import {euler,rotation,linear,unit,cross,sub,add,times,dot} from './matrix.mjs'
import {colors,ramp,tone,plate,coat,beads,on,patch} from './paints.mjs'
const {gold,lapis,turq,dark,linen,blaze}=colors
const {sin,cos,max,min,PI,floor}=Math
const brown=ramp('2b2426 40363a 594b4a 73625b 8d7a6c a89683')
const silver=ramp('3d475e 566380 7f8da6 adb9c8 d6dee4 f7faf8')
const skin=ramp('4e141f 7c2430 ab3a40 cf5a54 e6857a f4b5a4')
const palm=ramp('141017 1f1922 2d2530 3d3340 504452 685a68')
const beaten=plate(gold,{base:2.9,seed:11}),blue=plate(lapis,{base:2.8,seed:4})
// Hair runs from blue-grey roots at the top of a lock to white tips at its lower end.
const lock=(from=.6,to=4.8,seed=3)=>f=>{
 if(!f.wall)return tone(silver,(f.side===5?to-.6:from+.3)-(floor(f.x/2)%3===1?1:0))
 const own=patch(floor(f.around/2),0,seed,1),u=(f.y+own*3-1.5)/max(1,f.h-1)
 return tone(silver,from+(to-from)*max(0,min(1,u))**1.35)
}
// Body hair: strands two wide that keep their tone from root to tip, a lit top row and a broken dark fringe.
const hair=(base,seed,fringe=1)=>f=>{
 if(!f.wall)return tone(brown,base+(f.side===4?.6:-.6)+(f.noise(seed,f.w>5?3:2)>.62?.8:0))
 const own=patch(floor(f.around/2),0,seed,1),tip=f.h-fringe-(own>.5?1:0)
 if(f.h>4&&f.y>=tip)return tone(brown,base-1.2)
 return tone(brown,base+(f.y===0?.8:0)+(own>.7?.7:own<.22?-.7:0)-(f.h>7&&f.y>f.h*.45+own*3?.45:0))
}
export default {
 id:'babi_baboon',color:'#836c75',size:{width:1.2,height:1.7},view:{span:67,center:20,yaw:.62,pitch:.22},
 story:'Babi, the bull of the baboons, guards the dark of the underworld and feeds on the unworthy. He prowls the tomb on all fours and pounds the floor when something living comes near.',
 strike:.47,lengths:{idle:3.4,walk:.95,attack:1.6,hit:.45,death:2.6},
 notes:{
  attack:'Babi rears up on his hind legs, screams with both arms high and slams his fists into the floor.',
  death:'He clutches his chest, staggers, drops onto his elbows and rolls onto his side. The tail falls last.'},
 paints:{
  fur:hair(2.6,4),deep:hair(1.6,6),
  long:hair(3.5,9,2),
  mane:lock(.8,4.8,3),crest:lock(.5,4.9,7),root:lock(.2,2.4,5),
  skin:coat(skin,{base:2.6,seed:3}),snout:coat(skin,{base:3,seed:5}),ridge:coat(skin,{base:4.3,seed:6}),rump:coat(skin,{base:3.2,seed:8}),
  nose:on({front:f=>f.y===1&&(f.x===0||f.x===f.w-1)?dark[0]:tone(palm,2.4),rest:coat(palm,{base:2.4})}),
  mouth:coat(skin,{base:.8,seed:2}),
  socket:f=>tone(palm,f.y===0||f.x===0||f.x===f.w-1?0:1),
  eye:f=>f.face==='front'?blaze[f.y===1?f.x===1?5:4:f.y===0?3:f.x===1?4:3]:blaze[2],
  brow:hair(1.4,12),
  tooth:f=>tone(linen,5-(f.wall&&f.y===0?1.4:0)-(f.side===5?.6:0)),
  hand:coat(palm,{base:2.5,seed:7}),finger:coat(palm,{base:3.1,seed:8}),
  gold:beaten,lapis:blue,
  cuff:f=>f.wall&&f.h>3&&(f.y===2||f.y===3&&f.h>5)?tone(lapis,2.8+(f.around%4===0?1.4:0)):beaten(f),
  collar:beads([[gold,3],[turq,3],[gold,2],[lapis,3],[gold,2.6]]),
  plaque:on({front:f=>f.edge===0?tone(gold,f.y===0?4:2.6):tone(f.X<1.1?turq:lapis,2.8+(f.y===1?1:0)),rest:beaten})
 },
 build(part){
  const body=part('body','root',[0,17,10])
  body(0,11,10.5,11,8,9,'fur')
  body(0,17.5,9.5,8,2,8,'long')
  for(const s of sides)body(s*2.9,10.5,14.8,5,6,2,'rump',{turn:[-8,s*8,0]})
  const chest=part('chest','body',[0,17,5])
  chest(0,14,2.5,9,7,9,'fur')
  chest(0,15,-6,14,10,13,'fur')
  chest(0,14.3,-7,10,1,9,'deep')
  chest(0,24,-5.5,11,4,11,'root')
  chest(0,17,-14,9,8,5,'root')
  mane(chest,part)
  const pectoral=part('pectoral','chest',[0,18,-13])
  pectoral(0,15.5,-13.4,12,4,2,'collar')
  pectoral(0,10.7,-14,7,6,1,'plaque')
  pectoral(0,9.4,-14.4,3,2,1,'gold')
  for(const s of sides){
   const n=side(s)
   const shoulder=part('shoulder_'+n,'chest',[s*7,23,-7])
   shoulder(s*9,16.5,-7,7,9,9,'fur',{turn:[0,0,-s*6]})
   const arm=part('arm_'+n,'shoulder_'+n,[s*8.5,22.5,-8])
   arm.bar([s*10.5,12.3,-4.5],[s*9,22,-7.8],6,6,'fur')
   arm(s*12.8,11.6,-4.4,2,9,6,'long',{turn:[16,0,-s*6]})
   const fore=part('forearm_'+n,'arm_'+n,[s*10.5,12.8,-4.5])
   fore.bar([s*9.6,3,-9.2],[s*10.5,12.6,-4.7],5,5,'fur')
   fore(s*12.6,5,-6.2,2,8,5,'long',{turn:[-24,0,-s*4]})
   fore(s*9.9,4,-8.4,s>0?7:6,s>0?5:2,s>0?7:6,'cuff',{turn:[-24,0,-s*4]})
   const hand=part('hand_'+n,'forearm_'+n,[s*9.5,3,-9.3])
   hand(s*9.5,0,-9.5,7,3,6,'hand')
   hand(s*5.8,.3,-9.8,2,2,4,'finger',{turn:[0,s*24,0]})
   const fingers=part('fingers_'+n,'hand_'+n,[s*9.5,1,-12])
   for(const t of [-1,0,1])fingers(s*9.5+t*2.3,.25,t?-13.6:-14.2,2,2,4,'finger')
   const thigh=part('thigh_'+n,'body',[s*5,16.5,10.5])
   thigh.bar([s*6.5,9,5.4],[s*5.2,16.5,10.5],6,8,'fur')
   thigh(s*8.4,8.5,7.6,2,8,7,'long',{turn:[-30,0,-s*8]})
   const shin=part('shin_'+n,'thigh_'+n,[s*6.5,9.5,5])
   shin.bar([s*6,3,10.8],[s*6.5,9.5,5.4],5,5,'fur')
   const foot=part('foot_'+n,'shin_'+n,[s*6,3,11])
   foot(s*6,0,9,6,3,8,'hand')
   foot(s*2.6,.3,6.6,2,2,5,'finger',{turn:[0,s*20,0]})
   const toes=part('toes_'+n,'foot_'+n,[s*6,1,5.2])
   for(const t of [-1,0,1])toes(s*6.2+t*2.2,.25,t?3.8:3.3,2,2,4,'finger')
  }
  const head=part('head','chest',[0,22,-14])
  head(0,17.5,-17.5,10,10,8,'root')
  head(0,20.4,-21.75,8,6,1,'socket')
  head(0,26.6,-18.4,9,2,6,'brow')
  for(const s of sides){
   head(s*2.3,22,-22.35,3,3,1,'eye',{turn:[0,0,-s*8]})
   head(s*2.7,24.6,-21.8,6,2,3,'brow',{turn:[0,0,-s*13]})
   head(s*4.6,17.6,-20.4,3,5,4,'skin',{turn:[0,s*10,0]})
  }
  // The muzzle steps down toward the nose, with a swollen ridge on each side.
  head(0,16.6,-23.6,7,5,5,'snout')
  head(0,15.6,-27.6,6,5,5,'snout')
  head(0,14.9,-31,5,4,4,'snout')
  head(0,17.5,-32.5,4,2,2,'nose')
  for(const s of sides){
   head(s*2.2,19.6,-26.6,2,2,8,'ridge',{turn:[15,-s*3,0]})
   head(s*2.3,12.6,-31.6,1,3,1,'tooth')
  }
  const jaw=part('jaw','head',[0,17,-19.5])
  jaw(0,13.6,-24.3,4,2,12,'skin',{turn:[8,0,0]})
  jaw(0,14.6,-19.4,6,4,3,'skin')
  jaw(0,15.2,-24.3,3,1,10,'mouth',{turn:[8,0,0]})
  for(const s of sides)jaw(s*1.3,14.1,-29.4,1,3,1,'tooth')
  // A broken circlet: tall prongs in front, one corner torn off.
  const crown=part('crown','head',[2,28,-18.5]),lean=[-7,10,19],about=[2,28,-18.5]
  const set=(x,y,z,w,h,d,paint='gold')=>{
   const [a,b,c]=add(about,linear(rotation(lean),sub([x,y+h/2,z],about)))
   crown(a,b-h/2,c,w,h,d,paint,{turn:lean})
  }
  set(2,27.6,-21.5,7,2,1)
  set(2,29.2,-21.8,1,4,1)
  set(2,28,-22.35,2,2,1,'lapis')
  set(-1.25,29,-21.2,1,2,1)
  set(5.3,29,-21.2,1,3,1)
  set(4.7,27.3,-18.4,1,2,6)
  set(5,28.8,-17.4,1,3,1)
  set(-.7,27.3,-19.8,1,2,3)
  set(2.6,26.9,-15.6,4,2,1)
  for(const s of sides){
   const n=side(s),cheek=part('cheek_'+n,'head',[s*5,22,-16])
   ring3(cheek,[0,22,-16.5],s,[[62,8.6,30,6,9,2],[98,9,34,6,9,2]],'mane')
   ring3(cheek,[0,22,-17.4],s,[[34,7.6,24,5,7,2]],'crest')
  }
  const at=[[0,18,14],[0,24,17.5],[0,24,23],[0,16.5,26.5],[0,10,26.5]],girth=[4,3,3,2]
  at.slice(0,4).forEach((a,i)=>{
   const t=part('tail_'+i,i?'tail_'+(i-1):'body',a)
   t.bar(at[i+1],a,girth[i],girth[i],i<3?'fur':'deep')
   if(i===3){t(0,6.5,26.5,4,6,4,'long');t(0,4.6,26.5,2,3,2,'deep')}
  })
 },
 legs:Object.fromEntries(sides.flatMap(s=>{const n=side(s);return [
  ['front_'+n,{hip:'arm_'+n,knee:'forearm_'+n,foot:'hand_'+n,toe:'fingers_'+n}],
  ['rear_'+n,{hip:'thigh_'+n,knee:'shin_'+n,foot:'foot_'+n,toe:'toes_'+n}]]})),
 follow:[
  {bone:['cape_left','cape_right'],hz:2.2,damp:.35,limit:12},
  {bone:'cape_back',hz:1.9,damp:.35,limit:12},
  {bone:['cheek_left','cheek_right'],hz:2.8,damp:.35,limit:9},
  {bone:'pectoral',hz:2.3,damp:.3,limit:17},
  {bone:['tail_2','tail_3'],hz:1.6,damp:.35,limit:24}],
 pace:{distance:13/.7,most:3},
 touch:[['cape','shoulder'],['cape','arm'],['cape','cheek'],['cheek','chest'],['cheek','shoulder'],['cheek','pectoral'],['cape','chest'],['cape','head'],['cheek','arm'],['cape','forearm'],['cape','cape'],['cheek','forearm','death'],['cape','crown','death']],
 pose(q){
  stance(q)
  motion[q.action](q)
 }
}
// Locks on a circle around the spine. Each entry is [angle from below, distance, backward lean, w, h, d].
function ring3(box,[x,y,z],s,list,paint){
 for(const [a,r,lean,w,h,d,fall=.9] of list){
  const t=-s*a*PI/180
  box(x-sin(t)*r,y-cos(t)*r-h/2,z,w,h,d,paint,{turn:[lean,0,-s*a*fall]})
 }
}
// One lock from root to tip. out is the way its broad side faces.
function strand(box,root,tip,out,w,d,paint){
 const v=sub(root,tip),y=unit(v),z=unit(sub(times(out,-1),times(y,-dot(out,y)))),x=cross(y,z),h=Math.round(Math.hypot(...v)),m=times(add(root,tip),.5)
 box(m[0],m[1]-h/2,m[2],w,h,d,paint,{turn:euler([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0])})
}
// Three rows hang over each other like shingles: a ruff behind the head, the shoulders, the back.
function mane(chest,part){
 const back=part('cape_back','chest',[0,27,-6])
 strand(chest,[0,26,-13.4],[0,32.5,-7],[0,.5,-1],8,3,'crest')
 strand(back,[0,29,-8],[0,30.6,3],[0,1,0],9,3,'mane')
 strand(back,[0,27.4,0],[0,25,10],[0,1,0],8,2,'mane')
 for(const s of sides){
  const cape=part('cape_'+side(s),'chest',[s*6,25,-6])
  strand(cape,[s*4.5,25.4,-13.2],[s*9.4,31,-7],[s*.5,.6,-1],8,3,'crest')
  strand(cape,[s*7.5,22.6,-13],[s*14.2,24.6,-7.4],[s*.8,.5,-1],7,3,'crest')
  strand(cape,[s*5,28.4,-7.6],[s*8.6,27.6,3.4],[s*.55,1,0],8,3,'mane')
  strand(cape,[s*9.4,26.4,-6.6],[s*14,20.4,1.6],[s*1,.8,0],8,3,'mane')
  strand(cape,[s*11.4,24.4,-9],[s*14.4,16.8,-6.4],[s*1,.3,0],7,3,'mane')
  strand(cape,[s*4.8,26,.4],[s*6.6,21.6,8.8],[s*.5,1,.2],7,2,'mane')
  strand(cape,[s*8.6,23.8,-1],[s*9.8,17.8,3.4],[s*1,.4,.3],7,2,'mane')
 }
}
const at=(name,s)=>name+'_'+side(s),tail=['tail_0','tail_1','tail_2','tail_3']
// On all fours, head low, eyes on the intruder.
function stance(q){
 q.turn('head',5)
 q.turn('jaw',2)
}
const motion={
 idle(q){
  const u=q.u,t=q.t,yawn=hold(t,1.7,2.05,2.45,2.75),scan=q.key([[0,0],[.25,0],[.75,-15],[1.2,-15],[1.75,3],[2.7,3],[3.1,0]])
  // Weight moves from one arm to the other while the ribs fill twice.
  q.move('body',.8*wave(u),-.15*(1-Math.cos(4*PI*u)),0)
  q.turn('body',0,1.2*wave(u),0)
  q.turn('chest',.9*wave(u,0,2)-4*yawn,-1*wave(u),1.6*wave(u))
  for(const s of sides)q.move(at('shoulder',s),0,.45*wave(u,-.03,2)-s*.5*wave(u),0)
  q.turn('head',-1.2*wave(u,-.05,2)-14*yawn+1.4*yawn*wave(t,0,7),scan,.35*scan)
  q.turn('jaw',33*hold(t,1.75,2.1,2.4,2.62))
  // The tail swings late and hangs still where the loop closes.
  const calm=smooth(u/.12)*(1-smooth((u-.52)/.3))
  tail.forEach((n,i)=>q.turn(n,1.5*calm*wave(u,-.1-.08*i,2),0,calm*(5+1.5*i)*wave(u,-.1-.07*i)))
 },
 walk(q){
  const u=q.u,duty=.69,stride=13
  // Lateral sequence: left foot, left hand, right foot, right hand. The foot takes the place the hand just left.
  for(const s of sides){
   const rear=s>0?0:.5,front=rear+.25
   q.foot('rear_'+side(s),{x:-s*.9,...step(u,{at:rear,duty,stride,lift:3,heel:24,curl:20,toe:8,shift:2.4})})
   q.foot('front_'+side(s),{x:s*.5,...step(u,{at:front,duty,stride,lift:3.8,heel:34,curl:26,toe:7,shift:-1.8})})
   // The fingers clear the floor while the wrist peels off.
   const p=((u-front)%1+1)%1
   q.turn(at('fingers',s),-14*hold(p,duty-.02,duty+.04,duty+.1,duty+.18))
   // The shoulder blade follows its arm and rises while it carries.
   q.move(at('shoulder',s),0,.9*wave(u,-front-.1),2.1*wave(u,-front-.32))
  }
  const sway=wave(u,-.1),yaw=4.2*wave(u,.25),roll=3*wave(u,.4)
  q.move('body',1.1*sway,-.7+.35*wave(u,-.1,2),0)
  q.turn('body',1+.8*wave(u,.15,2),yaw,roll)
  q.turn('chest',-.8*wave(u,.1,2),4.4*wave(u,.02)-yaw,2.8*wave(u,.15)-roll)
  q.level('head',[6+1.8*wave(u,.05,2),2.2*wave(u,-.06),1*wave(u,.1)],.88)
  q.chain(tail,2,{amp:6,grow:1.2,lag:.12,phase:-.2})
  q.chain(tail,0,{amp:1.8,grow:1.3,lag:.1,cycles:2})
 },
 attack(q){
  const t=q.t,T=q.strike,sweep=(a,b,p)=>max(0,min(1,(t-a)/(b-a)))**p
  const coil=hold(t,0,.13,.15,.3),down=sweep(.48,T,1.2),up=smooth((t-.13)/.27)*(1-down)
  const slam=q.key([[.5,0],[T,1,'in'],[1.02,.9],[1.45,0]]),shake=ring(t,T,7,7),scream=hold(t,.24,.38,.64,.9)
  q.move('body',0,-1.4*coil+2*up-2.6*slam+.5*shake,1.8*coil+.6*up-2.6*slam)
  q.turn('body',4*coil-44*up+5*slam+1.3*shake)
  q.turn('chest',2*coil-12*up+6*slam)
  q.move('head',0,1.2*up,-2.6*up)
  q.turn('head',3*coil+29*up+1.6*scream*wave(t,0,9)-7*slam)
  q.turn('jaw',34*scream+6*slam)
  for(const s of sides){
   const n=side(s),late=s>0?0:.1,home=smooth((t-1.02-late)/.25),rise=smooth((t-.06-late*.3)/.38),fist=hold(t,.18,.36,1.0+late,1.14+late)
   q.move(at('shoulder',s),0,1.2*up+.8*slam,-1*slam)
   q.turn(at('cape',s),0,0,-s*12*up)
   // The fists leave the floor in front of the ruff, open wide over the head and come down on a curve.
   const stand=[s*9.5,3,-9.3],high=add(q.spot(at('arm',s)),[s*9.5,14.5,-3]),strike=[s*13,5.95,-18.5]
   const curve=(a,b,c,k)=>a.map((v,i)=>v*(1-k)**2+2*b[i]*k*(1-k)+c[i]*k*k)
   let p=t<.48?curve(stand,[s*20,21,-20],high,rise):curve(high,[s*20,35,-22],strike,down)
   if(t>=T)p=mix(strike,stand,home)
   p[1]+=3.6*beat(t,1.12+late,.15)
   const lifted=t<.48?rise:t<T?1-down:0
   q.hand('front_'+n,{at:p,pitch:-100*lifted+14*beat(t,1.14+late,.13),yaw:0,roll:0,pole:mix([s*1.48,0,4.18],[s*4,0,1.5],lifted)})
   q.turn(at('fingers',s),135*fist)
  }
  for(const s of sides)q.turn(at('cheek',s),-38*slam+36*hold(t,0,.1,.24,.36))
  tail.forEach((n,i)=>q.turn(n,(20-5*i)*up-(9-3*i)*slam))
 },
 hit(q){
  const k=q.key([[0,0],[.12,1,'smooth'],[.2,.95],[.45,0]])
  q.move('body',.7*k,-2*k,2*k)
  q.turn('body',-2.5*k,3*k,2*k)
  q.turn('chest',-3*k,5*k,3*k)
  q.turn('head',-6*k,22*k,8*k)
  q.turn('jaw',20*k)
  q.turn('tail_0',-9*k)
 },
 death(q){
  const t=q.t,clutch=smooth((t-.04)/.28)*(1-smooth((t-.88)/.24)),bow=q.key([[.86,0],[1.14,1,'in'],[1.22,.94,'out'],[1.3,1]])
  const roll=q.key([[1.34,0],[1.8,1,'in'],[1.89,.95,'out'],[1.98,1,'in']]),sway=hold(t,.28,.45,.8,1)*wave(t,.05,1.8),limp=smooth((t-1.34)/.4),slide=smooth((t-1.42)/.5)
  q.still=smooth((t-1.8)/.3)
  q.move('body',1.5*sway-7*roll,-2*clutch-.6*bow,1.6*clutch-1*bow)
  q.turn('body',-6*clutch+27*bow*(1-roll),-6*roll,3.5*sway-88*roll)
  q.turn('chest',-4*clutch+4*bow*(1-roll),0,2.5*sway-8*roll)
  q.turn('head',4*clutch-36*bow*(1-roll)+4*roll,11*sway,-5*sway)
  q.turn('jaw',20*hold(t,.04,.16,.5,.8)+14*roll)
  q.turn('pectoral',48*bow*(1-roll))
  for(const s of sides)q.move(at('shoulder',s),(s>0?1.8:1)*roll,(s>0?-4.5:-2.4)*roll,0)
  const fold=smooth((t-.88)/.18)*(1-roll)
  q.turn('crown',10*fold)
  // The ruff lies back over the arms while he is on his elbows, and flat under him at the end.
  for(const s of sides)q.turn(at('cheek',s),40*fold+(s<0?25*max(clutch,roll):0),-s*20*fold,0)
  q.move('cape_right',1*roll,0,0)
  q.turn('cape_right',30*roll,15*roll,-10*roll)
  q.turn('cape_left',0,0,5*roll)
  for(const s of sides){
   const n=side(s),step=beat(t,s>0?.5:.72,.12),moved=smooth((t-(s>0?.38:.6))/.24)
   q.foot('rear_'+n,{free:limp,x:s*.6*moved,z:.2*moved,y:1.6*step,pitch:12*step})
   // One hand grips the chest. Later both forearms slide forward and take the fall.
   const grip=s<0?clutch:0,stand=[s*9.5,3,-9.3],flat=[s*12.5,3.2,-20],chest=q.spot('chest',[-8.3,11.6,-18])
   const p=mix(mix(stand,flat,bow),chest,grip)
   p[2]-=4*Math.sin(PI*grip)
   q.hand('front_'+n,{at:p,pitch:78*grip,yaw:0,roll:-68*grip,w:1,pole:mix(mix([s*1.48,0,4.18],[s*2,-3,3],bow),[s*5,-1,2],grip)})
   q.turn(at('thigh',s),(s<0?-22:36)*limp)
   q.turn(at('shin',s),(s<0?8:-22)*limp)
   q.turn(at('foot',s),30*limp)
  }
  if(roll>0){
   q.rest(['chest','body','shoulder_right','thigh_right'],smooth((t-1.34)/.2),1.8*roll+3*hold(t,1.4,1.55,1.62,1.8))
   const fall=smooth((t-1.55)/.4),slip=smooth((t-1.4)/.14),low=q.goals.front_right
   q.lay('head',1,20,fall)
   // The upper arm hangs over the ribs and its hand comes down beside the lower one.
   const [x,,z]=q.spot('arm_left'),drop=smooth((t-1.4)/.56),g=q.goals.front_left
   Object.assign(g,{at:mix(g.at,[x+12.5,12.3,z+5],drop),pitch:74*drop,yaw:-85*drop,pole:mix(g.pole,[6,-3,1],drop)})
   q.lay('thigh_left',2,60,fall)
   q.turn('thigh_right',0,0,30*slip)
   q.lay('thigh_right',2,-80,slip)
   // The lower hand stays on the floor and slides out in front of the chest. Its elbow points back and never down.
   const a=96*roll*PI/180,w=2-2*slide,pole=[.5*sin(a)-w*cos(a),.5*cos(a)+w*sin(a),3]
   Object.assign(low,{at:add(mix(low.at,[8,4.6,-20],slide),[0,0,-7*Math.sin(PI*slide)]),yaw:-45*slide,roll:-40*slide,pole:mix(low.pole,pole,slip)})
   q.lay('tail_0',1,-60,q.key([[1.9,0],[2.25,1,'in'],[2.33,.9,'out'],[2.42,1,'in']]))
  }
 }
}
