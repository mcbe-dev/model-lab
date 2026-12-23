// A round, fluffy bat. Each wing is an arm with loose skin below it and a hand whose three fingers open
// and close like an umbrella. The wings are drawn flat, then tilted, so the skin hangs down and back.
import {sides,side,key,hold,beat,wave,smooth,mix,clamp,tau} from './kit.mjs'
import {fur,patch,rock,violet,gem,ivory} from './paints.mjs'
import {mul,linear,rotation,euler,turnBack} from './matrix.mjs'
const lift=3,down=-6
const {sin,cos,abs,min,max,floor,round,hypot,PI}=Math
// Boxes and joints given in a turned frame.
const frame=(put,[ox,oy,oz],m)=>(x,y,z,w,h,d,paint,turn)=>{
 const c=linear(m,[x,y+h/2,z])
 put(ox+c[0],oy+c[1]-h/2,oz+c[2],w,h,d,paint,euler(turn?mul(m,rotation(turn)):m))
}
const shift=(o,m,v)=>linear(m,v).map((n,i)=>n+o[i])
// The wing in its own plane: shoulder in the animal, elbow and wrist measured from it.
const shoulder=[5,14,4.5],elbow=[5,-1],wrist=[10,3.5]
const plane=s=>{
 const arm=rotation([22,s*-5,0]),fore=mul(arm,rotation([0,s*12,0])),hand=mul(fore,rotation([0,s*-22,0]))
 const S=[s*shoulder[0],shoulder[1],shoulder[2]],E=shift(S,arm,[s*elbow[0],elbow[1],0]),W=shift(E,fore,[s*(wrist[0]-elbow[0]),wrist[1]-elbow[1],0])
 return {S,E,W,arm,fore,hand}
}
const planes={'-1':plane(-1),1:plane(1)}
// Skin below the arm: link, inner edge, width, top, length.
const skins=[['arm',.5,2,.25,11],['arm',2.5,3,-.25,9],['fore',5,2,.5,9],['fore',7,2,1.75,10],['fore',9,2,2.75,12]]
// Hand: bone, angle away from straight down, width, length, layer, paint. Skin spans from finger to finger.
// The hand sits one unit behind the forearm skin, so it can slide past when the wing folds.
const palms=[
 ['finger_c',10,3,13,1,'bat_web'],['finger_c',26,6,10,1.25,'bat_web'],
 ['hand',43,3,13,1,'bat_web'],['finger_a',60,6,10,.75,'bat_web'],
 ['finger_c',10,1,14,1,'bat_strut'],['hand',43,1,15,1,'bat_strut'],['finger_a',77,1,14,1,'bat_strut']
]
const soft=[rock[3],rock[4],rock[5],rock[6]]
const locks=fur(soft,{seed:4,fringe:2})
const under=f=>rock[(f.x+2*f.y)%5<2?1:f.edge===0?3:2]
const pelt=f=>f.face==='bottom'?under(f):locks(f)
// Skin hangs in soft pleats: dark at the bone, lighter below, a pale hem.
const pleat=(f,seed)=>{
 const v=f.H-1-f.j,fold=patch(f.i,0,seed,1),y=f.j+floor(fold*3)
 if(f.face==='bottom'||v===0)return violet[4]
 if(f.face==='top')return violet[1]
 return violet[y<3?0:v<2+floor(fold*2)?3:fold>.7&&v>2?1:y<6?1:2]
}
const paints={
 bat_fur:pelt,
 bat_belly:fur([rock[4],rock[5],rock[6],rock[6]],{seed:6,fringe:1}),
 bat_head:f=>f.face==='front'?rock[f.j===0?6:f.X>f.W/2-1?4:1]:pelt(f),
 bat_cheek:f=>{
  if(f.face==='top')return rock[f.k<2?6:5]
  if(f.face==='bottom')return rock[f.edge?2:3]
  if(f.j===0)return rock[6]
  if(f.j>=f.H-2&&(f.around+f.j)%2)return rock[3]
  return rock[f.face==='front'?5:f.face==='back'?3:4]
 },
 bat_tuft:f=>f.side>=4?rock[f.face==='top'?6-(f.edge>0):2+(f.edge===0)]:rock[f.j===0?6:f.j>=f.H-1-f.around%2?3:f.j<2?5:4],
 bat_brow:f=>rock[f.face==='top'?6-(f.k>1):f.face==='bottom'?1+(f.edge>0):f.j===0?6:4],
 bat_ruff:f=>{
  if(f.face==='top')return violet[f.edge===0?4:f.noise(5)>.6?2:3]
  if(f.face==='bottom')return violet[f.edge===0?1:0]
  const lock=patch(f.around,0,9,2),tip=f.H-1-floor(lock*2.4)
  if(f.j===0)return violet[4]
  if(f.j>=tip&&f.around%2)return violet[0]
  return violet[f.j<2?3:patch(f.around,floor(f.j/2),12,2)>.55?2:1]
 },
 bat_ear:f=>f.face==='bottom'?under(f):rock[f.face==='top'||f.j===0?6-(f.face==='top'&&f.k>0):f.j>f.H-2?3:f.face==='back'?4+(f.X<1):5-(f.k>0)],
 bat_velvet:f=>{
  if(f.face!=='front')return rock[f.face==='back'?f.j===0?6:f.noise(3)>.7?5:f.X<1?5:4:f.side>=4?2+(f.edge===0):3]
  const v=f.H-1-f.j,rib=v%3===1&&f.X>1
  return violet[v<1?0:f.X>f.W/2-1||v<2?1:rib?2:v>f.H-4?4:3]
 },
 bat_ear_top:f=>{
  if(f.face!=='front')return f.face==='bottom'?under(f):rock[f.face==='top'?6-(f.k>0):f.j===0?6:f.face==='back'?4+(f.X<1):4]
  return f.j===0||f.X>f.W/2-1?rock[f.j===0?6:5]:violet[f.j<2||f.X>f.W/2-2?3:4]
 },
 bat_snout:f=>{
  if(f.face==='top')return rock[f.X<1?6:f.k===0?5:4]
  if(f.face==='bottom')return f.edge?gem[3]:rock[1]
  if(f.j===f.H-1)return violet[f.face==='front'?2:1]
  return rock[f.j===0?6:f.face==='front'?f.X>f.W/2-1?4:5:f.k<2?5:4]
 },
 bat_nose:f=>f.face==='front'?f.j===f.H-1?f.X>.6?rock[0]:violet[2]:violet[f.X<1?4:3]:violet[f.face==='top'?4:f.face==='bottom'?0:f.j===0?3:2],
 bat_jaw:f=>rock[f.face==='top'?f.edge===0?3:1:f.face==='bottom'?f.edge===0?3:4:f.j===0?6:f.face==='front'?4:3],
 bat_throat:f=>gem[f.side<4?3:f.edge===0?4:5],
 bat_skin:f=>pleat(f,8),
 bat_web:f=>f.side<4&&f.j>4&&f.j<f.H-3&&f.W>3&&f.X>f.W/2-1?violet[1]:pleat(f,15),
 bat_tail:f=>f.side<4?violet[4]:violet[f.k===f.D-1?4:f.X<1?1:f.k===0?1:f.face==='top'?3:2],
 bat_bone:f=>rock[f.face==='top'||f.j===0?f.i%5===4?5:6:f.face==='bottom'||f.j===f.H-1?f.i%5===4?2:3:5],
 bat_strut:f=>rock[f.side>=4?6:f.j===f.H-1?6:f.j%4===3?3:5-(f.side===3)],
 bat_foot:f=>rock[f.face==='front'?f.x%2?1:5:f.face==='top'?5-(f.edge>0):f.face==='bottom'?1+(f.edge>0):4-(f.j>0)],
 bat_claw:f=>ivory[f.face==='top'||f.j===0?4:2]
}
// One bone turned in the frame of its link: twist about the bone, bend across the skin, fold within it.
const bend=(q,name,m,x,y,z)=>q.turn(name,...euler(mul(mul(m,rotation([x,y,z])),turnBack(m))))
// up raises the arm, sweep carries it forward, pitch lifts the hem. elbow and wrist fold in the plane
// of the skin, fan closes the fingers, lag bends the hand back against the air.
function wing(q,s,{up=0,sweep=0,pitch=0,elbow=0,wrist=0,fan=0,lag=0,hang=0}){
 const n=side(s),m=planes[s]
 q.turn('arm_'+n,pitch,s*sweep,-s*up)
 bend(q,'fore_'+n,m.fore,0,-s*lag*.35,-s*elbow)
 bend(q,'hand_'+n,m.hand,0,-s*lag*.8,s*wrist)
 bend(q,'finger_a_'+n,m.hand,0,-s*lag*.35,s*fan)
 bend(q,'finger_c_'+n,m.hand,0,s*lag*.15,-s*fan)
 bend(q,'web_arm_'+n,m.arm,hang,0,s*up*(up>0?.5:.8))
 bend(q,'web_fore_'+n,m.fore,hang,0,s*elbow*.3)
}
// One beat. 0 is the top. The way down is stretched, the way up runs with a folded wrist.
const stroke=(u,k=1)=>{
 const p=((u%1)+1)%1,shut=p>.45?sin((p-.45)/.55*PI)**2:0,down=sin(tau*p)
 return {
  up:k*(4+37*cos(tau*p)),sweep:-k*15*cos(tau*(p-.05)),pitch:k*(down>0?9*down:12*down),
  elbow:k*(27*shut-7*max(0,down)),wrist:k*(60*shut-9*max(0,down)),fan:k*(15*shut-3*max(0,down)),
  lag:k*20*sin(tau*(p-.07)),hang:k*8*sin(tau*(p-.14))
 }
}
// Named shapes of the wing. blend adds them with weights.
const cloak={up:-38,sweep:-22,pitch:-6,elbow:74,wrist:78,fan:26,lag:-4}
// Spread on the floor after the fall: the arms reach down, wrist and fingers lie flat.
const spread={up:0,sweep:54,pitch:4,elbow:-22,wrist:-20,fan:3,lag:27,hang:-11}
const flare={up:30,sweep:14,pitch:4,elbow:-12,wrist:-16,fan:-9,lag:10}
const blend=(...list)=>{
 const o={}
 for(const [shape,k] of list)for(const n in shape)o[n]=(o[n]??0)+shape[n]*k
 return o
}
export default {
 id:'hollow_bat',
 description:'A round, fluffy bat with huge ears, a violet collar and wide wings of violet skin stretched over basalt fingers.',
 attack:'The bat folds its wings, drops back, dives forward and flares wide open for one bite.',
 center:18,span:52,
 props:{friend:true,airborne:true,collision:{width:.8,height:1.2},movement:'Every beat stretches the wings on the way down and folds wrist and fingers on the way up. The ears flick back on each downstroke.'},
 lengths:{idle:4,fly:.6},
 paints,
 follow:[
  {bone:['ear_tip_left','ear_tip_right'],hz:3,damp:.3,limit:28},
  {bone:['foot_left','foot_right'],hz:2.6,damp:.35,limit:25},
  {bone:'tail',hz:2.2,damp:.35,limit:22}
 ],
 // The skin of a folding wing slides over itself, and the chin sinks into the soft collar.
 touch:[['finger','web'],['hand','web'],['web_arm','web_fore'],['ruff','head']],
 build(open){
  // The bat hovers. Its feet and tail stay clear of the floor in every beat.
  const part=(name,up,[x,y,z])=>{const put=open(name,up,[x,y+lift,z]);return (x,y,z,...box)=>put(x,y+lift,z,...box)}
  const body=part('body',null,[0,10,3])
  body(0,5.5,3.5,11,9,8,'bat_fur')
  body(0,13.5,4.5,8,2,6,'bat_fur')
  body(0,3.5,2.75,9,5,7,'bat_belly')
  body(0,3.5,7,7,6,4,'bat_fur',[18,0,0])
  body(0,6.75,5.5,9,6,8,'bat_fur')
  body(0,8.25,9,5,4,2,'bat_tuft',[14,0,0])
  for(const s of sides){
   body(s*5.75,6.5,3.5,2,6,6,'bat_fur')
   body(s*3.25,5.75,8.25,3,5,2,'bat_tuft',[16,s*10,-s*8])
  }
  const ruff=part('ruff','body',[0,12,2])
  ruff(0,9,.25,13,4,7,'bat_ruff')
  ruff(0,11,6.5,9,3,4,'bat_ruff',[14,0,0])
  ruff(0,6.25,-1.5,9,4,3,'bat_ruff',[-10,0,0])
  ruff(0,4.5,-1,5,3,2,'bat_ruff',[-14,0,0])
  for(const s of sides)ruff(s*6,7,.25,3,5,5,'bat_ruff',[0,0,-s*14])
  const head=part('head','body',[0,12.5,1.5])
  head(0,11.5,-2.5,11,11,9,'bat_head')
  head(0,13.25,-2.25,13,7,7,'bat_fur')
  head(0,21.25,-2.25,8,2,6,'bat_fur')
  head(0,13,2,9,8,3,'bat_fur')
  head(0,13,-7,8,8,1,'iris')
  for(const s of sides){
   head(s*2.75,20.75,-6.75,5,2,3,'bat_brow',[0,0,s*8])
   head(s*5.25,12.5,-6,2,8,4,'bat_cheek')
   head(s*6.5,11,-3.75,2,6,4,'bat_tuft',[0,0,-s*15])
   head(s*6.25,11.5,.25,2,5,4,'bat_tuft',[0,0,-s*22])
   head(s*1.75,8.75,-8.75,1,2,1,'bat_claw')
  }
  head(0,10.25,-7,6,3,4,'bat_snout')
  head(0,11.75,-9,3,2,1,'bat_nose')
  head(0,22.5,-3.5,3,2,2,'bat_tuft',[-24,0,0])
  head(0,22.25,-.75,5,2,3,'bat_tuft',[-16,0,0])
  head(0,9.5,-3,8,3,6,'bat_fur')
  const jaw=part('jaw','head',[0,10.25,-5])
  jaw(0,8.25,-6.75,5,2,4,'bat_jaw')
  jaw(0,9.5,-6.75,3,1,3,'bat_throat')
  for(const s of sides){
   const n=side(s),root=[s*4,21.25,-1.25],turn=rotation([-7,-s*14,s*28])
   const ear=part('ear_'+n,'head',root),put=frame(ear,root,turn)
   put(0,-1.5,.25,5,4,3,'bat_ear')
   put(0,1.5,.75,7,7,1,'bat_velvet')
   put(s*4,2,.25,1,6,2,'bat_ear')
   put(s*3,.5,0,1,3,2,'bat_ear')
   put(-s*4,1.75,.25,1,5,2,'bat_ear')
   const tip=frame(part('ear_tip_'+n,'ear_'+n,shift(root,turn,[0,8,.75])),root,turn)
   tip(s*.25,8,.75,7,3,2,'bat_ear_top')
   tip(s*.75,10.5,.75,5,2,1,'bat_ear')
   tip(s*1.25,12,.75,3,2,1,'bat_ear')
   tip(s*1.75,13.5,.75,1,1,1,'bat_claw')
  }
  for(const s of sides){
   const n=side(s),foot=part('foot_'+n,'body',[s*2.5,4,5.5])
   foot(s*2.5,2,5.5,2,3,2,'bat_foot')
   foot(s*2.75,1.25,4.75,3,1,3,'bat_foot')
  }
  const tail=part('tail','body',[0,4,8.5])
  tail(0,2.5,10,7,1,4,'bat_tail',[-32,0,0])
  tail(0,1.25,12,3,1,2,'bat_tail',[-32,0,0])
  for(const s of sides){
   const n=side(s),{S,E,W,arm,fore,hand}=planes[s],p={}
   p.arm=part('arm_'+n,'body',S);p.fore=part('fore_'+n,'arm_'+n,E);p.hand=part('hand_'+n,'fore_'+n,W)
   for(const name of ['finger_a','finger_c'])p[name]=part(name+'_'+n,'hand_'+n,W)
   const skin={arm:frame(part('web_arm_'+n,'arm_'+n,shift(S,arm,[s*2.5,-.5,0])),S,arm),fore:frame(part('web_fore_'+n,'fore_'+n,shift(E,fore,[s*2.5,2.25,0])),E,fore)}
   frame(p.arm,S,arm)(s*2.5,-1.5,0,7,2,2,'bat_bone',[0,0,s*11])
   frame(p.fore,E,fore)(s*2.5,1.25,0,8,2,2,'bat_bone',[0,0,-s*42])
   for(const [link,x,w,top,L] of skins){
    const o=link==='arm'?[0,0]:elbow
    skin[link](s*(x+w/2-o[0]),top-L-o[1],0,w,L,1,'bat_skin')
   }
   const knuckle=frame(p.hand,W,hand)
   knuckle(0,-1.5,0,3,3,3,'bat_bone')
   knuckle(-s*.5,1,-.75,1,3,1,'bat_claw',[0,0,-s*14])
   for(const [bone,angle,w,L,layer,paint] of palms)frame(p[bone],W,mul(hand,rotation([0,0,-s*angle])))(0,-L,layer,w,L,paint==='bat_strut'?2:1,paint)
  }
 },
 pose(q){
  const {t,u}=q,both=o=>sides.forEach(s=>wing(q,s,o))
  const ears=(x,z=0)=>sides.forEach(s=>q.turn('ear_'+side(s),x,0,s*z))
  if(q.action==='fly'){
   both(stroke(u))
   q.move('body',0,-1.6*cos(tau*(u-.1)),.5*wave(u))
   q.turn('body',10+3.5*wave(u,-.1))
   q.turn('head',-9-2.8*wave(u,-.16))
   q.turn('ruff',3*wave(u,-.25))
   ears(-9-9*wave(u,-.05),4*wave(u,-.15))
   q.turn('tail',8*wave(u,-.3))
   for(const s of sides)q.turn('foot_'+side(s),18+7*wave(u,-.3+s*.04))
  }else if(q.action==='idle'){
   // Three calm beats with a curious head tilt, a short glide that loses height, and one beat to climb back.
   const p=key(t,[[0,0],[2.4,3,'linear'],[2.7,3.2,'out'],[3.25,3.24,'linear'],[3.55,3.43,'in'],[4,4,'linear']])
   const glide=hold(t,2.5,2.85,3.2,3.6),tilt=hold(t,.7,.98,1.65,2)
   const beatNow=stroke(p,.72)
   for(const s of sides)wing(q,s,blend([beatNow,1],[{up:3+s*4,sweep:4,lag:3*sin(tau*2.5*t+s)},glide]))
   q.move('body',0,-1.3*cos(tau*(p-.1))-1.5*hold(t,2.65,3.25,3.3,3.75),-.6*glide)
   q.turn('body',2.6*sin(tau*(p-.1))+5*glide,0,-5*hold(t,2.6,2.95,3.1,3.55))
   q.turn('head',-2*sin(tau*(p-.16))-4*glide,-7*tilt,15*tilt+4*glide)
   q.turn('ruff',2*sin(tau*(p-.28)))
   ears(-4-6*sin(tau*(p-.05))+7*glide,3*sin(tau*(p-.15)))
   q.turn('ear_left',13*tilt,0,5*tilt)
   q.turn('ear_right',-16*beat(t,3.02,.13)-10*beat(t,1.25,.12),-22*beat(t,3.02,.13))
   q.turn('tail',6*sin(tau*(p-.3))+6*glide)
  }else if(q.action==='attack'){
   // One lifting beat, fold and drop back, a held breath, the dive, and the wings brake wide open around the bite.
   const lift=q.key([[0,0],[.22,1],[.5,0]]),shut=q.key([[.22,0],[.82,1],[1.08,1.05],[1.49,0]]),wide=q.key([[1.2,0],[1.5,1],[1.6,1.08,'out'],[1.8,0]])
   const flap=q.key([[1.6,0],[1.8,1],[2.1,.8],[2.4,0]]),quake=hold(t,.9,1,1.08,1.18)*sin(tau*t*9)
   both(blend([flare,wide+.6*lift],[cloak,shut],[stroke((t-1.62)/.46,.8),flap]))
   q.drift(0,q.key([[0,0],[.28,1.6],[.95,-1.4],[1.24,-1.5],[1.5,.4],[1.68,2.4,'out'],[1.95,1],[2.35,0]])+.12*quake,
    q.key([[0,0],[.28,.4],[.95,5],[1.24,5.8],[1.5,-7,'in'],[1.64,-8.6,'out'],[2.35,0]]))
   q.turn('body',q.key([[0,0],[.28,4],[.95,-14],[1.18,-16],[1.39,20],[1.5,4],[1.66,-15,'out'],[1.95,-5],[2.35,0]]),0,1.2*quake)
   q.turn('head',q.key([[0,0],[.95,13],[1.18,16],[1.39,-16],[1.5,6],[1.62,14,'out'],[1.9,2],[2.3,0]]))
   q.turn('jaw',q.key([[1.12,0],[1.38,36],[1.45,38],[1.5,-2,'in'],[1.6,0]]))
   ears(q.key([[0,0],[.28,8],[.95,-16],[1.24,-22],[1.42,-34],[1.62,14],[1.9,-6],[2.3,0]]),q.key([[.3,0],[1.2,-7],[1.6,6],[2.1,0]]))
   q.turn('ruff',q.key([[1.3,0],[1.5,-8],[1.64,7],[1.9,0]]))
   q.turn('tail',q.key([[0,0],[.6,-7],[1.2,-3],[1.42,14],[1.64,-18],[2,6],[2.3,0]]))
   for(const s of sides)q.turn('foot_'+side(s),q.key([[.2,0],[1,-14],[1.38,34],[1.6,-32],[1.95,8],[2.3,0]]))
  }else if(q.action==='ranged'){
   // Hovers on short beats, cups wings and ears forward while the chest fills, then shrieks.
   const charge=q.key([[.15,0],[1.15,1],[1.3,1.05],[1.42,0]]),out=q.key([[1.3,0],[1.44,1],[1.6,1.1],[2.2,0]])
   const k=q.key([[0,0],[.25,.5],[1,.32],[1.3,0],[1.8,0],[2.1,.55],[2.45,.4],[2.75,0]]),ring=hold(t,1.4,1.46,1.62,1.95)*sin(tau*t*8)
   both(blend([stroke(t/.7,k),1],[{up:16,sweep:20,elbow:12,wrist:14,lag:8},charge],[{up:-6,sweep:-24,elbow:-10,wrist:-14,fan:-7,lag:-12},out]))
   q.drift(0,q.key([[0,0],[1.1,1.1],[1.4,.3],[1.58,1.4],[2.6,0]])+.5*k*sin(tau*(t/.7-.35)),q.key([[0,0],[1.2,1.4],[1.4,0],[1.58,3.6,'out'],[2.5,0]]))
   q.turn('body',-7*charge+q.key([[1.3,0],[1.42,5],[1.6,-9],[2,-3],[2.5,0]]))
   q.turn('head',-3*charge+q.key([[1.3,0],[1.42,-6],[1.6,8],[2.1,1],[2.5,0]])+.8*ring)
   q.move('ruff',0,.5*charge,-1.3*charge+.4*out)
   q.turn('ruff',-9*charge+4*out)
   q.turn('jaw',q.key([[1.15,0],[1.32,8],[1.4,40],[1.62,34],[1.95,0]])+3*ring)
   ears(20*charge-24*out+3*ring,-7*charge+6*out)
   q.turn('tail',-10*charge+16*out)
  }else if(q.action==='hit'){
   // Thrown back into half a roll. One wing collapses, the other one catches the air.
   const k=q.key([[0,0],[.05,.45,'linear'],[.12,1,'out'],[.2,.9],[.45,0]]),l=q.key([[.02,0],[.15,1],[.26,.6],[.46,0]]),grab=beat(t,.31,.13)
   wing(q,1,blend([{up:-22,elbow:34,wrist:52,fan:20},l],[flare,.5*grab]))
   wing(q,-1,blend([{up:40,elbow:12,wrist:20,fan:8,lag:-12},l],[flare,.6*grab]))
   q.move('body',.8*k,.6*k,2.8*k)
   q.turn('body',-20*k,-8*k,-34*k)
   q.turn('head',12*k,6*l,16*l)
   q.turn('jaw',14*k)
   ears(-24*l,-5*l)
   q.turn('tail',-16*l)
  }else if(q.action==='summon'){
   // Rises wrapped in its wings, throws them open and shakes the dust off.
   const shut=1-q.key([[.5,0],[.92,1.12],[1.12,1]]),shake=hold(t,.8,.86,.95,1.12)*sin(tau*(t-.8)*7)
   both(blend([cloak,shut]))
   q.turn('body',10*shut,0,6*shake)
   q.turn('head',16*shut,0,-8*shake)
   q.turn('ruff',0,7*shake)
   ears(-30*shut,-8*shut+5*shake)
   q.turn('tail',-24*shut)
   for(const s of sides)q.turn('foot_'+side(s),-24*shut)
  }else if(q.action==='death'){
   // The wings crumple, it drops on its belly, bounces once and the wings settle flat beside it.
   const flat=q.key([[.12,0],[.55,1,'in']]),crumple=q.key([[0,0],[.18,1],[.42,.85],[.72,0]])
   const slap=late=>q.key([[.3,0],[.7+late,1,'in'],[.78+late,.9,'out'],[.88+late,1,'in']])
   q.move('body',0,q.key([[0,0],[.14,.8],[.55,down,'in'],[.68,down+1.5,'out'],[.82,down,'in']]),0)
   q.turn('body',62*flat,0,q.key([[0,0],[.25,12],[.55,0],[.68,-3],[.82,0]]))
   q.move('head',0,2*flat,-flat)
   q.turn('head',-54*flat+q.key([[.5,0],[.6,7],[.72,-4],[.86,0]]),0,q.key([[.6,0],[.95,3]]))
   for(const s of sides)wing(q,s,blend([spread,slap(s>0?.05:0)],[{up:4+s*5,sweep:-8,elbow:46,wrist:58,fan:20,lag:-8},crumple]))
   // The ears stay up for a moment, then sink back one after the other.
   ears(-44*flat-10*beat(t,.62,.14),5*flat)
   for(const s of sides){
    const limp=q.key([[.56,0],[s>0?.8:.86,1,'in']])
    q.turn('ear_'+side(s),-14*limp,0,s*(s>0?20:14)*limp)
    q.turn('ear_tip_'+side(s),-16*limp,0,s*12*limp)
   }
   q.turn('jaw',q.key([[.05,0],[.2,22],[.6,4]]))
  }
 }
}
