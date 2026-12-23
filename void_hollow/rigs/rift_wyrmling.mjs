// Rift Wyrmling: a dragon pup with a head too big for its neck and wings a size too large.
// It is built at three times its size in the game, so every painted patch is three texels wide.
import {side,sides,tau,clamp,smooth,mix,beat,wave} from './kit.mjs'
import {rock,gem,ivory,violet,describe} from './paints.mjs'
import {mul,apply,about,arc,euler,sub,unit} from './matrix.mjs'
const {PI,atan2,hypot,round,floor,min,max}=Math
const rad=PI/180
const px=3
const cells=n=>max(1,round(n/px)),cell=(v,n)=>min(floor(v/px),cells(n)-1)
// A rule picks a ramp and a step for one patch. Lids and floors catch one brighter texel row, so no small face stays flat.
const bold=rule=>f=>{
 const [ramp,i]=rule(describe(f.side,cell(f.x,f.w),cell(f.y,f.h),cells(f.w),cells(f.h),[f.W,f.H,f.D].map(cells)))
 if(f.side<4&&f.h<6&&f.y===f.h-1)return ramp[max(0,i-1)]
 const rim=f.side===4?f.y===f.h-1||f.x===0:f.side===5&&(f.y===0||f.x===f.w-1)
 return ramp[rim?i+(i<ramp.length-1?1:-1):i]
}
const hide=bold(f=>{
 const n=f.noise(1)
 if(f.side<4&&f.y===0&&f.h>1)return [rock,6]
 if(f.side<4&&f.y===f.h-1&&f.h>2)return [rock,n>.5?3:2]
 if(f.face==='bottom')return [rock,n>.6?3:2]
 if(f.face==='top')return [rock,n>.6?6:5]
 return [rock,n>.68?5:n>.2?4:3]
})
const plum=bold(f=>{
 const n=f.noise(2)
 if(f.side<4&&f.y===0)return [violet,f.x%3===1&&f.h>1?3:4]
 if(f.side<4&&f.y===f.h-1&&f.h>1)return [violet,1]
 if(f.face==='bottom')return [violet,n>.6?2:1]
 return [violet,n>.6?3:2]
})
// The membrane is darkest between the bones and lightens toward its torn hem.
const web=bold(f=>{
 const n=f.noise(4)
 if(f.side<4&&f.y>=f.h-1)return [violet,3]
 if(f.side<4&&f.y===f.h-2)return [violet,n>.4?2:1]
 return [violet,f.y===0?0:n>.55?1:0]
})
const paints={
 pup_hide:hide,
 pup_belly:plum,
 pup_web:web,
 pup_bone:bold(f=>[rock,f.side<4&&f.x===0?6:f.noise(5)>.5?5:4]),
 pup_horn:bold(f=>f.side<4&&f.y===f.h-1?[rock,5]:[ivory,f.side<4&&f.y===0?5:4]),
 pup_tip:bold(f=>[ivory,f.side===4||f.y===0?5:3]),
 pup_mouth:bold(f=>[gem,f.noise(3)>.5?5:3])
}
// The wing lies in its own plane: u runs out from the shoulder, v up to the leading edge, n back.
const root=[15,61,8]
const plane=mul(about([0,1,0],-16*rad),about([1,0,0],-12*rad))
const wing={elbow:[18,24],wrist:[42,42],one:[88,26],two:[74,-6],three:[44,-16]}
function strut(put,s,from,to,w,d,paint,n=0,extra=0){
 const du=to[0]-from[0],dv=to[1]-from[1]
 const [x,y,z]=apply(plane,[(from[0]+to[0])/2,(from[1]+to[1])/2,n]).map((v,i)=>v+root[i])
 const h=round(hypot(du,dv)+extra)
 const [a,b,c]=euler(mul(plane,about([0,0,1],atan2(-du,dv)))).map(v=>+v.toFixed(3))
 put(s*x,y-h/2,z,w,h,d,paint,[a,s*b,s*c])
}
// A box whose long side runs from one point to the next.
function bar(put,from,to,w,d,paint,extra=2){
 const [x,y,z]=from.map((v,i)=>(v+to[i])/2),h=round(hypot(...sub(to,from))+extra)
 put(x,y-h/2,z,w,h,d,paint,euler(arc([0,1,0],unit(sub(to,from)))).map(v=>+v.toFixed(3)))
}
const place=(s,[u,v])=>{const [x,y,z]=apply(plane,[u,v,0]);return [s*(root[0]+x),root[1]+y,root[2]+z].map(v=>+v.toFixed(3))}
// A point on the way from the wrist, by angle between two fingers and by distance.
const ray=(a,b,k,r)=>{
 const [x,y]=wing.wrist,p=atan2(wing[a][1]-y,wing[a][0]-x),q=atan2(wing[b][1]-y,wing[b][0]-x),t=p+(q-p)*k
 return [x+r*Math.cos(t),y+r*Math.sin(t)]
}
const tail=[0,1,2,3,4,5,6].map(i=>'tail_'+i)
const normal=apply(plane,[0,0,1])
// One wing: raise lifts it, sweep draws it back, pitch lets the membrane trail, fold closes the hand
// like a fan inside the plane of the wing.
function fly(q,s,{raise=0,sweep=0,pitch=0,fold=0,flick=0}){
 const w='wing_'+side(s),n=[s*normal[0],normal[1],normal[2]]
 q.turn(w,pitch,-s*sweep,-s*raise)
 const turn=(name,a)=>q.turn(name,...euler(about(n,-s*a*rad)))
 turn(w+'_hand',fold*.62-flick*.6)
 turn(w+'_tip',fold*.38-flick*.4)
}
// Neck and head share a bend. The head keeps its own level unless it is told otherwise.
function neck(q,bend,yaw=0,nod=0,tilt=0){
 q.turn('neck_0',bend*.4,yaw*.34,0);q.turn('neck_1',bend*.35,yaw*.3,0);q.turn('neck_2',bend*.25,yaw*.18,0)
 q.turn('head',nod-bend,yaw*.18,tilt)
}
// One beat: lift, quick press down, back to the glide.
const press=p=>p<=0||p>=1?0:p<.45?smooth(p/.45):p<.75?mix(1,-.8,smooth((p-.45)/.3)):mix(-.8,0,smooth((p-.75)/.25))
const hover=[[0,1.25,1],[1.2,1.05,.72],[3,1,.9]]
const strokes=t=>hover.reduce((sum,[at,len,k])=>{const v=((t-at)%4+4)%4;return sum+k*press(v/len)},0)
const clips={
 idle(q,t,u){
  const a=strokes(t),late=strokes(t-.09),later=strokes(t-.2)
  q.move('body',0,-2.4*later+wave(u,.1),1.2*wave(u,.3))
  q.turn('body',1.5*later+1.5*wave(u,.2),0,1.6*wave(u,.05))
  // A curious look to one side with a tilted head.
  const look=q.key([[0,0],[1.1,0],[1.7,1],[2.7,1],[3.3,-.25],[3.8,0]])
  neck(q,1.2*wave(u,.4)-look,-19*look,-1.4*later,8*look)
  q.turn('jaw',4*look+3*beat(t,2.3,.5),0,0)
  for(const s of sides)fly(q,s,{raise:23*a+2*wave(u,.1),pitch:5*Math.max(0,-late)+2,sweep:5*Math.max(0,a),fold:26*Math.max(0,late),flick:12*Math.max(0,-late)})
  q.chain(tail,1,{amp:3,grow:1.17,lag:.09})
  q.chain(tail,0,{amp:1.3,grow:1.15,lag:.08,phase:.3})
 },
 fly(q,t,u){
  const beatAt=v=>{const p=2*v;return (1-.1*(1-Math.cos(tau*v)))*Math.sin(tau*p+.36*Math.sin(tau*p))}
  const a=beatAt(u),late=beatAt(u-.05),later=beatAt(u-.09)
  q.move('body',0,2.5-4.2*later,1.5*wave(u,.1))
  q.turn('body',13+2.6*later,0,2*wave(u))
  neck(q,-13-2.5*later,3*wave(u,.2),-9-1.2*later,-2*wave(u))
  for(const s of sides)fly(q,s,{raise:9+22*a,pitch:24-8*late,sweep:12+6*(late+1)/2,fold:24*smooth((late+.3)/1.3),flick:9*smooth(-late)})
  q.turn('tail_0',-3,0,0);q.turn('tail_2',-4,0,0);q.turn('tail_4',9,0,0);q.turn('tail_5',9,0,0)
  q.chain(tail,0,{amp:2.4,grow:1.18,lag:.09,cycles:2,phase:.3})
  q.chain(tail,1,{amp:2,grow:1.18,lag:.09})
 },
 // The neck draws back like a bow, the jaw drops, and the head stays put while the fire burns.
 attack(q,t){
  const bow=q.key([[0,0],[.25,-.12],[1.45,1],[1.7,1],[1.98,-.5,'in'],[2.25,-.38],[3.25,-.32],[3.8,.06],[4,0]])
  const burn=q.key([[0,0],[1.8,0],[2.05,1],[3.2,1],[3.6,0]]),shake=burn*Math.sin(t*38)
  const spread=q.key([[0,0],[1.45,1],[1.62,1],[2.08,-.5],[2.4,-.4],[3.2,-.35],[4,0]])
  q.move('body',0,3*bow+1.6*burn+.25*shake,3*bow+2.4*burn)
  q.turn('body',-7*bow-3*burn,0,0)
  neck(q,-15*bow+2*burn,0,2.5*bow+2*burn+.3*shake,0)
  q.turn('jaw',q.key([[0,0],[1.2,3],[1.7,9],[1.96,32,'in'],[2.1,28],[3.2,28],[3.42,-1],[3.6,1.5],[4,0]])+.8*shake,0,0)
  for(const s of sides)fly(q,s,{raise:27*spread+8*burn,sweep:13*spread-7*burn,pitch:-3*spread+8*burn,fold:20*Math.max(0,spread),flick:11*burn+.6*shake})
  for(const s of sides)q.turn('ear_'+side(s),0,-s*(7*Math.max(0,bow)-12*burn),0)
  q.turn('tail_0',9*Math.max(0,bow)+1.5*burn,0,0)
  tail.slice(1).forEach((n,i)=>q.turn(n,3.5*Math.max(0,bow)-burn,5*burn*Math.sin(t*2.6-i*.7),0))
  for(const n in q.legs)q.foot(n,{x:(n.startsWith('left')?3:-3)*Math.max(0,bow),y:1.5*Math.max(0,bow)+2*burn,z:n.endsWith('0')?-3*burn+2*bow:4*burn-2*bow})
 },
 // It gulps, hacks the orb out with the whole neck and is thrown back.
 ranged(q,t){
  const gulp=q.key([[0,0],[1.55,1],[1.8,1],[2,-.7,'snap'],[2.2,-1],[2.75,.25],[3.3,-.06],[4,0]])
  const kick=q.key([[0,0],[1.98,0],[2.2,1],[2.8,-.18],[3.5,0]])
  q.move('body',0,2.4*gulp+3.6*kick,2*Math.max(0,gulp)+7*kick)
  q.turn('body',-5*gulp-3.5*kick,0,0)
  neck(q,-10*gulp+3*kick,0,2*gulp-5*kick,3*Math.max(0,gulp)*Math.sin(t*9)*(t<1.8?1:0))
  q.turn('jaw',q.key([[0,0],[.8,5],[1.75,3],[2,25,'in'],[2.25,20],[2.7,0],[4,0]]),0,0)
  // The wings start down before the cough and trail behind it.
  const scoop=q.key([[0,0],[1.45,1],[1.7,1],[2.25,-.9],[2.85,.2],[3.4,-.05],[4,0]])
  for(const s of sides){
   fly(q,s,{raise:20*scoop,sweep:8*scoop,pitch:5*kick,fold:14*Math.max(0,scoop),flick:9*Math.max(0,-scoop)})
   q.turn('ear_'+side(s),0,-s*(6*Math.max(0,gulp)-13*kick),0)
  }
  tail.forEach((n,i)=>q.turn(n,2.6*gulp+q.key([[0,0],[2+.05*i,0],[2.25+.05*i,-3],[2.75+.05*i,2.4],[3.4,0]]),0,0))
  for(const n in q.legs)q.foot(n,{y:2.2*Math.abs(gulp)+1.5*kick+.8*beat(t,3.1,.8),z:-3*kick})
 },
 hit(q,t){
  const k=q.key([[0,0],[.1,1,'out'],[.32,-.2],[.5,0]]),late=q.key([[0,0],[.05,0],[.18,1],[.38,-.15],[.5,0]])
  q.move('body',0,2.1*k,4.5*k)
  q.turn('body',-5*k,0,3*k)
  neck(q,-7*k,8*k,-5*late,-6*late)
  q.turn('jaw',11*k,0,0)
  for(const s of sides)fly(q,s,{raise:(s>0?13:9)*k,sweep:-6*k,fold:15*late})
  tail.slice(0,4).forEach(n=>q.turn(n,-3*late,0,0))
  for(const n in q.legs)q.foot(n,{y:1.6*Math.max(0,late)+Math.max(0,-2*k)})
 },
 // The wings fail, it drops on its belly, and neck and tail go limp one after another.
 death(q,t){
  const flail=beat(t,.42,.34),drop=q.key([[0,0],[.3,-.06],[1.02,1,'in'],[1.14,.95],[1.27,1]])
  const limp=q.key([[.55,0],[1.1,.8,'in'],[1.42,1]]),lay=q.key([[.8,0],[1.28,1,'in'],[1.42,.96],[1.55,1]])
  fallen(q,drop,limp,lay,8*flail)
  q.turn('body',-6*beat(t,.5,.4),0,0)
 },
 // It rises curled up, opens its wings near the top and catches itself with one beat.
 summon(q,t){
  const curl=1-smooth((t-.75)/.85),wings=1-smooth((t-.95)/.95),catching=beat(t,1.75,.32),settle=beat(t,2.12,.2)
  fallen(q,curl,curl,curl,0,wings)
  q.move('body',0,4*catching-1.2*settle,0)
  for(const s of sides)fly(q,s,{raise:15*beat(t,1.62,.26)-17*beat(t,1.94,.26)})
  neck(q,-6*catching,0,0,0)
 }
}
// The resting heap of death and arrival. drop lays the belly on the floor, limp hangs neck and wings, lay settles head and tail.
function fallen(q,drop,limp,lay,flail=0,wings=limp){
 q.move('body',0,-21*drop,0)
 q.turn('body',0,0,4*lay)
 neck(q,26*lay,-10*lay,10*lay,-7*lay)
 q.turn('neck_2',9*lay,0,0)
 q.turn('jaw',7*lay,0,0)
 for(const s of sides){
  fly(q,s,{raise:-28.5*wings+3*flail,sweep:27*wings,pitch:20*wings,fold:58*wings})
  q.turn('ear_'+side(s),0,0,s*9*lay)
  for(const i of [0,1]){
   // The hips slide out over the folding legs. The soles tip onto their outer edge.
   const n=side(s)+'_'+i,g=i?{out:3.3,up:1.7,x:19.4,y:-2.2,z:-9,yaw:45,pitch:-10,roll:-30}:{out:1,up:0,x:14,y:-6,z:-15,yaw:30,pitch:-18,roll:0}
   q.move('thigh_'+n,s*g.out*drop,g.up*drop,0)
   q.foot(n,{hang:1-drop,x:s*g.x*drop,y:g.y*drop+6.4*drop*(1-drop),z:g.z*drop,yaw:-s*g.yaw*drop,pitch:g.pitch*drop,roll:s*g.roll*drop})
  }
 }
 const lift=[10.5,10,5.5,-4,-9,-9,-5]
 tail.forEach((n,i)=>q.turn(n,lift[i]*lay,4*lay,0))
}
export default {
 id:'rift_wyrmling',center:56,span:222,icon:[66,.46,.2,150],paints,
 description:'A horned dragon with a segmented tail, swept obsidian wings and a furnace behind its lower jaw.',
 attack:'**Nightfall breath** · The jaw drops and a charged lance of violet fire pours down the throat of the rift.',
 props:{boss:true,young:true,family:'rift_wyrm',airborne:true,muzzle:[54,-70],collision:{width:3.5,height:6.5},movement:'The wing spars rise together. The crest follows the chest and the tail flexes from base to tip.'},
 build(part){
  const b=part('body',null,[0,46,8])
  b(0,31,-10,27,27,9,'pup_hide')
  b(0,27,0,36,36,16,'pup_hide')
  b(0,28,12,33,30,12,'pup_hide')
  b(0,29,22,27,24,12,'pup_hide')
  b(0,26,33,30,24,14,'pup_hide')
  b(0,44,-15,21,9,6,'pup_belly',[24,0,0])
  b(0,34,-16,24,9,6,'pup_belly',[4,0,0])
  b(0,25,-9,24,9,9,'pup_belly',[-24,0,0])
  b(0,23,2,24,6,15,'pup_belly')
  b(0,24,16,21,6,15,'pup_belly')
  for(const [y,z] of [[57,14],[52,25],[47,36]])b(0,y,z,4,9,9,'pup_belly',[-42,0,0])
  const n0=part('neck_0','body',[0,57,-5])
  n0(0,54.5,-8.5,24,12,24,'pup_hide',[40,0,0])
  const n1=part('neck_1','neck_0',[0,64,-12])
  n1(0,61,-15,21,12,21,'pup_hide',[45,0,0])
  n1(0,72,-6,4,9,9,'pup_belly',[-10,0,0])
  const n2=part('neck_2','neck_1',[0,70,-18])
  n2(0,66,-21,18,12,18,'pup_hide',[50,0,0])
  const h=part('head','neck_2',[0,74,-24])
  h(0,63.5,-37.5,34,29,22,'pup_hide')
  h(0,68,-25.4,27,20,9,'pup_hide',[-10,0,0])
  h(0,55,-37,29,11,17,'pup_hide')
  h(0,66,-49.5,26,26,3,'iris')
  h(0,89.5,-35,28,8,24,'pup_hide',[-9,0,0])
  h(0,92.8,-46.5,12,7,18,'pup_belly',[-3,0,0])
  h(0,54.2,-55,25,11,17,'pup_hide',[3,0,0])
  h(0,53.4,-63,20,10,9,'pup_hide',[8,0,0])
  h(0,61.6,-57.4,10,4,16,'pup_belly',[5,0,0])
  for(const s of sides){
   h(s*12,90.8,-47.2,19,7,16,'pup_hide',[4,0,s*-10])
   h(s*17.4,66,-44.6,7,26,16,'pup_hide',[0,s*-9,0])
   h(s*19.2,68,-31,4,19,14,'pup_belly',[-8,s*-5,0])
   h(s*16.4,50.6,-38,6,17,17,'pup_hide',[10,0,s*-10])
   h(s*11.6,50.6,-56.6,3,7,16,'pup_hide',[3,0,0])
   h(s*6.4,61.4,-64,6,4,6,'pup_hide',[8,0,0])
   h(s*9.4,46,-66.2,3,9,3,'pup_tip')
   const horn=[[11.5,93,-32],[14.5,102,-25],[17.5,108.5,-15],[18.5,112,-5]].map(([x,y,z])=>[s*x,y,z])
   bar(h,horn[0],horn[1],10,10,'pup_hide',4)
   bar(h,horn[1],horn[2],7,8,'pup_bone',3)
   bar(h,horn[2],horn[3],5,5,'pup_horn',2)
   const e=part('ear_'+side(s),'head',[s*17,76,-26])
   e(s*26,79,-22,20,5,5,'pup_bone',[0,s*-34,s*-30])
   e(s*25,73.6,-21.6,15,8,3,'pup_web',[0,s*-34,s*-24])
   e(s*24,67.4,-23,15,5,5,'pup_bone',[0,s*-34,s*-4])
  }
  const j=part('jaw','head',[0,54,-33])
  j(0,46.6,-49,19,6,30,'pup_hide')
  j(0,47.6,-36,21,10,11,'pup_hide')
  j(0,45,-62.4,15,6,6,'pup_hide',[-8,0,0])
  j(0,44.4,-47,11,4,24,'pup_belly')
  j(0,51.6,-50.4,16,2,25,'pup_mouth')
  for(const s of sides){
   const w=part('wing_'+side(s),'body',place(s,[0,0]))
   const P=wing
   strut(w,s,[0,0],P.elbow,9,9,'pup_bone',0,4)
   strut(w,s,P.elbow,P.wrist,8,8,'pup_bone',0,4)
   strut(w,s,[36,-10],[37,36],12,3,'pup_web')
   strut(w,s,[25,0],[27,30],12,5,'pup_web')
   strut(w,s,[13,3],[18,22],12,3,'pup_web')
   strut(w,s,P.three,P.wrist,6,8,'pup_bone')
   const hand=part('wing_'+side(s)+'_hand','wing_'+side(s),place(s,P.wrist))
   strut(hand,s,ray('two','three',.84,52),ray('two','three',.84,6),12,3,'pup_web')
   strut(hand,s,ray('two','three',.5,45),ray('two','three',.5,6),12,5,'pup_web')
   strut(hand,s,ray('two','three',.16,52),ray('two','three',.16,6),12,3,'pup_web')
   strut(hand,s,P.two,P.wrist,6,8,'pup_bone')
   const tip=part('wing_'+side(s)+'_tip','wing_'+side(s)+'_hand',place(s,P.wrist))
   strut(tip,s,ray('one','two',.84,50),ray('one','two',.84,6),12,3,'pup_web')
   strut(tip,s,ray('one','two',.5,42),ray('one','two',.5,6),12,5,'pup_web')
   strut(tip,s,ray('one','two',.16,45),ray('one','two',.16,6),12,3,'pup_web')
   strut(tip,s,P.one,P.wrist,6,8,'pup_bone')
   strut(tip,s,[P.wrist[0]+1,P.wrist[1]-2],[P.wrist[0]+3,P.wrist[1]+9],5,5,'pup_tip')
   for(const i of [0,1]){
    const n=side(s)+'_'+i
    if(i){
     const t=part('thigh_'+n,'body',[s*14,38,33])
     t(s*16,20,31,12,21,18,'pup_hide',[-12,0,0])
     t(s*22,26,30.4,3,12,12,'pup_belly',[-12,0,0])
     const k=part('shin_'+n,'thigh_'+n,[s*16.5,22,26])
     k(s*16.5,9,30,9,15,9,'pup_hide',[28,0,0])
     const f=part('paw_'+n,'shin_'+n,[s*16.5,12,33])
     f(s*16.5,4,29,15,8,18,'pup_hide',[24,0,0])
     for(const c of [-1,0,1])f(s*16.5+c*5,1,20,3,4,6,'pup_tip',[24,0,0])
    }else{
     const t=part('thigh_'+n,'body',[s*16,42,-2])
     t(s*17.5,26,0,9,18,12,'pup_hide',[14,0,0])
     t(s*22,31,-.6,3,11,8,'pup_belly',[14,0,0])
     const k=part('shin_'+n,'thigh_'+n,[s*17.5,28,2])
     k(s*17.5,14,-1,9,15,9,'pup_hide',[-20,0,0])
     const f=part('paw_'+n,'shin_'+n,[s*17.5,16,-4])
     f(s*17.5,8,-7,15,8,15,'pup_hide',[16,0,0])
     for(const c of [-1,0,1])f(s*17.5+c*5,6,-15,3,4,6,'pup_tip',[16,0,0])
    }
   }
  }
  // The tail sinks away from the hips, levels out and lifts its blade.
  let at=[0,38,36],parent='body'
  const sizes=[21,18,16,14,12,10,9],drop=[22,28,24,8,-14,-34,-50],turn=[0,7,15,24,32,38,40]
  sizes.forEach((w,i)=>{
   const len=i<2?11:10,a=drop[i]*rad,c=turn[i]*rad
   const dir=[Math.sin(c)*Math.cos(a),-Math.sin(a),Math.cos(c)*Math.cos(a)]
   const t=part('tail_'+i,parent,at.map(v=>+v.toFixed(3)))
   const mid=at.map((v,q)=>v+dir[q]*len/2)
   t(mid[0],mid[1]-w/2,mid[2],w,w,len+4,'pup_hide',[-drop[i],-turn[i],0])
   if(i===6){
    const end=at.map((v,q)=>v+dir[q]*(len+6))
    t(end[0],end[1]-9,end[2],4,18,18,'pup_belly',[45-drop[i],-turn[i],0])
   }
   at=at.map((v,q)=>v+dir[q]*len)
   parent='tail_'+i
  })
 },
 lengths:{fly:2},
 legs:Object.fromEntries(sides.flatMap(s=>[0,1].map(i=>{const n=side(s)+'_'+i;return [n,{hip:'thigh_'+n,knee:'shin_'+n,foot:'paw_'+n}]}))),
 // The fingers of a closing wing slide over each other like a fan. A bent throat pushes its rings together.
 touch:[['wing_','wing_'],['neck_1','neck_2']],
 follow:[
  {bone:'ear_left',hz:2.6,damp:.3,limit:10},
  {bone:'ear_right',hz:2.1,damp:.3,limit:10},
  {bone:['tail_4','tail_5','tail_6'],hz:1.5,damp:.4,limit:12,gain:.6}
 ],
 pose(q){
  const {action,t,u,length}=q
  clips[action](q,t,u)
  // The legs hang from the body. Only the fallen dragon keeps its paws on the floor.
  if(action!=='death'&&action!=='summon')for(const n in q.legs){
   const v=t/length,lag=n.endsWith('1')?.12:0
   const s=n.startsWith('left')?1:-1,hind=n.endsWith('1')
   q.foot(n,{hang:1,...action==='fly'?{x:s*(hind?2:8),y:hind?1.5:0,z:hind?7:9,pitch:hind?6:16}:action==='idle'?{y:hind?2.3:0}:{}})
   if(action==='idle'||action==='fly')q.foot(n,{z:1.6*wave(v,(n.startsWith('left')?0:.13)+lag,action==='fly'?2:1),y:.8+.8*wave(v,.3+lag,action==='fly'?2:3)})
  }
 }
}
