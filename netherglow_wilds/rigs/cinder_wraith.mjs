// The Cinder Wraith: a hollow cube of netherrack with a face of dark pits, drifting on two thick limbs that turn
// into fire and fray before they reach the ground. The cracks on top glow with what is left inside.
import {sides,side,wave,smooth,hold,beat,ring} from './kit.mjs'
import {colors,tone,hide,char,crust,map,blaze} from './paints.mjs'
import {mane} from '../paint.mjs'
const {sin,cos,PI}=Math
// Pits of the face. k is the hollow, K its worn edge, e a the embers deep inside.
const face=[
 '...K....K..',
 '.KKK..KKK..',
 '.Kkkk.Kkkk.',
 '.kaakdkaak.',
 '.kkkkKkkkk.',
 '..KK.k.KK..',
 '....KkK....',
 '..kkkkkkkK.',
 '..kkkokkkk.',
 '..Kkk.kkK..',
 '...K...K...']
const cheek=[
 '...........',
 '..KK...K...',
 '..kkK.Kkk..',
 '..Kkk..kk..',
 '...K.......',
 '......KK...',
 '.K...KkkK..',
 'Kkk...kk...',
 '.kK........',
 '.......KK..',
 '...K...K...']
const crown=[
 '...........',
 '..eo...e...',
 '...ao.oa...',
 '....aoa....',
 '..oaawao...',
 '.e..oaaaoe.',
 '.....ao.oa.',
 '...eoa...e.',
 '...a.oe....',
 '...e..o....',
 '...........']
// Loose sparks around the ragged ends.
const sparks=[[6.8,3.6,-3.4],[2.4,2.6,-6],[4.6,3,.8],[-6.8,4.4,-1.6],[-2.4,3.2,-6],[-4.8,2.4,.8]],loose=sparks.map((_,i)=>'spark_'+i)
const skin=crust(hide({base:2.5,seed:6}),char({base:3.4,seed:3}),()=>.2,7)
export default {
 id:'cinder_wraith',color:'#5a0a1f',overlay:'#ff8f3c',size:{width:.95,height:1.5},view:{span:48,center:12,yaw:.6,pitch:.32},
 story:'When a netherrack ridge burns through, the last block sometimes gets up and leaves. Its limbs are nothing but fire below the elbow. It pats the ground as it drifts, looking for something solid to stand on.',
 words:{hit:'slap',fade:'The limbs and the cracks on its crown fade'},
 strike:.5,lengths:{idle:3.6,walk:1.4,run:.8,attack:1.4,settle:1.6,sleep:4,wake:1.5,hit:.5,death:2.4},
 notes:{
  attack:'It leans back, throws both limbs over its head and slaps them together on the ground in front.',
  settle:'It sinks until the cube sits on the ground, spreads the limbs to both sides and lets them burn down.',
  sleep:'It could be any block of netherrack with two scorched marks beside it. It swells a little with each breath.',
  wake:'The cracks light up, the limbs push the cube off the ground and it shakes off the ash.',
  death:'The fire runs out of the limbs, the cube falls, rocks on an edge and comes to rest on its face.'},
 paints:{
  head:map(f=>f.side===5&&f.edge>1?tone(mane(),1+f.noise(3,2)*3):skin(f),{front:face,side:cheek,top:crown}),
  upper:blaze(skin,{axis:'y',root:18,from:5,to:22,seed:3}),
  lower:blaze(skin,{axis:'y',root:18,from:2,to:18.4,seed:3,fray:5}),
  core:f=>tone(mane(),4.3+f.noise(6,1)*1.5-(f.wall?0:.6)),
  spark:f=>mane()[4]
 },
 ragged:['upper','lower'],
 build(part){
  const body=part('body','root',[0,19.5,0])
  part('head','body',[0,18,0])(0,14,0,11,11,11,'head')
  for(const s of sides){
   const n=side(s),x=s*3.6
   const arm=part('arm_'+n,'body',[x,16,-2.6])
   arm(x,8.75,-2.6,5,9,5,'upper')
   arm(x,7.5,-2.6,3,8,3,'core')
   const hand=part('hand_'+n,'arm_'+n,[x,9.5,-2.6])
   hand(x,.5,-2.6,5,9,5,'lower',{inflate:-.25})
   hand(x,4,-2.6,3,5,3,'core')
   hand.locator('fire_'+n,[x,1.5,-2.6])
  }
  sparks.forEach(([x,y,z],i)=>part('spark_'+i,'hand_'+side(Math.sign(x)),[x,y,z])(x,y-.5,z,1,i%2?2:1,1,'spark'))
 },
 hover:.6,fires:['fire_left','fire_right'],adrift:loose,drops:loose,
 follow:[{bone:['hand_left','hand_right'],hz:2.6,damp:.4,limit:20}],
 pace:{},touch:[['spark','hand'],['spark','arm'],['head','arm'],['arm','hand']].concat([['arm','arm'],['hand','hand'],['hand','head'],['arm','hand'],['spark','head']].flatMap(([a,b])=>['attack','death','hit'].map(c=>[a,b,c]))),
 pose(q){motion[q.action](q)}
}
const limbs=['arm_left','arm_right']
const arms=(q,f)=>{for(const s of sides)f(s,'arm_'+side(s),'hand_'+side(s))}
// The limbs stand out to the sides and forward, as in the concept.
function stance(q,k=1){arms(q,(s,a,h)=>{q.turn(a,-14*k,s*10*k,-s*19*k);q.turn(h,-3*k,0,s*7*k)})}
function drift(q,k=1){sparks.forEach((_,i)=>{const c=1+i%2,p=i*.31;q.move('spark_'+i,.5*wave(q.u,p+.2,c)*k,.8*wave(q.u,p,c)*k,.5*wave(q.u,p+.4,c)*k)})}
// The cube sits on the ground with the limbs laid out to both sides.
// open spreads the limbs ahead of the drop.
function lie(q,k,open=k){
 q.move('body',0,-14*k,0)
 k=open
 arms(q,(s,a,h)=>{q.move(a,s*1.2*k,.4*k,0);q.turn(a,0,0,-s*88*k);q.turn(h,0,0,-s*2*k)})
 sparks.forEach(([x,y,z],i)=>{q.move('spark_'+i,-(x-Math.sign(x)*3.6)*.8*k,(5-y)*.8*k,(-2.6-z)*.8*k)})
}
const motion={
 idle(q){
  const u=q.u,c=1-cos(2*PI*u)
  stance(q);drift(q)
  q.move('body',0,.45*c,0)
  q.turn('head',1.5*wave(u),-9*hold(q.t,.9,1.3,1.9,2.4)+9*hold(q.t,2.1,2.6,3,3.5),2.5*wave(u))
  arms(q,(s,a,h)=>{q.turn(a,3*wave(u),0,-s*2.5*c);q.turn(h,4*wave(u,0),0,s*2*c)})
 },
 walk(q){
  const u=q.u
  stance(q);drift(q)
  // Limb after limb reaches out and paddles back.
  q.move('body',.9*wave(u,.05),1.1+.7*wave(u,.1,2),0)
  q.turn('body',4,3*wave(u),4*wave(u,.05))
  q.turn('head',-2+1.5*wave(u,.2,2),-3*wave(u),-3*wave(u,.05))
  arms(q,(s,a,h)=>{const p=s>0?0:.5;q.turn(a,-24*wave(u,p));q.turn(h,-8+16*wave(u,p-.22),0,0)})
 },
 run(q){
  const u=q.u,p=wave(u)
  stance(q);drift(q,1.3)
  // Both limbs push together like the stroke of a squid.
  q.move('body',0,2.3+1.1*wave(u,-.18),0)
  q.turn('body',12+3*wave(u,.1))
  q.turn('head',-7-2*wave(u,.1))
  arms(q,(s,a,h)=>{q.turn(a,14+17*p,0,-s*(4+9*wave(u,.25)));q.turn(h,12+14*wave(u,-.2))})
 },
 attack(q){
  const t=q.t,S=q.strike,up=q.key([[0,0],[.38,1],[.44,1],[S,0]]),down=q.key([[0,0],[.44,0],[S,1],[.9,1],[1.4,0]]),shock=ring(t,S,4,7)
  stance(q,1-.6*down);drift(q)
  q.move('body',0,2.4*up-1.2*down+.7*shock,2.5*up-2*down)
  q.turn('body',-14*up+9*down+1.5*shock)
  q.turn('head',-8*up+9*down)
  arms(q,(s,a,h)=>{q.turn(a,-98*up-44*down,0,s*(9*up+4*down));q.turn(h,-24*up+10*down)})
  q.clear(limbs)
 },
 settle(q){
  const t=q.t,k=q.key([[0,0],[.25,-.05],[1.15,1],[1.6,1]])
  stance(q,1-smooth(t/.9));lie(q,k,smooth((t-.1)/.8));drift(q,1-smooth(t/.8))
  q.turn('head',4*hold(t,.1,.4,.5,.85),7*sin(2*PI*1.4*t)*hold(t,.1,.3,.6,.9),0)
  q.move('body',0,.4*beat(t,1.27,.12),0)
  q.clear(limbs)
 },
 sleep(q){
  const b=(1-cos(2*PI*2*q.u))/2
  lie(q,1)
  q.move('head',0,.9*b,0)
  arms(q,(s,a)=>q.turn(a,0,0,-s*1*b))
 },
 wake(q){
  const t=q.t,k=q.key([[0,1],[.3,1.0],[.95,-.06],[1.5,0]]),shake=sin(2*PI*4*(t-.85))*hold(t,.85,.95,1.05,1.35)
  stance(q,smooth((t-.4)/.7));lie(q,k,q.key([[0,1],[.45,1],[1.15,0]]));drift(q,smooth((t-.5)/.9))
  q.turn('head',-7*beat(t,.7,.4),11*shake,4*shake)
  q.clear(limbs)
 },
 hit(q){
  const k=q.key([[0,0],[.08,1,'out'],[.18,.8],[.5,0]])
  stance(q);drift(q)
  q.move('body',0,.7*k,2.6*k)
  q.turn('body',-10*k,0,-5*k)
  q.turn('head',-6*k,10*k,-5*k)
  arms(q,(s,a,h)=>{q.turn(a,-26*k,0,-s*18*k);q.turn(h,-18*k)})
 },
 death(q){
  const t=q.t,jolt=q.key([[0,0],[.14,1,'out'],[.45,0]]),fall=q.key([[0,0],[.35,0],[.75,1,'in']]),tip=q.key([[0,0],[.75,0],[.95,.12],[1.35,1,'in']]),knock=ring(t,1.35,2.6,7)
  q.still=smooth((t-.9)/.3)
  stance(q,1-fall);drift(q,1-smooth(t/.5))
  q.move('body',0,1.2*jolt,1.5*jolt)
  q.turn('body',-9*jolt+(90*tip-4*Math.abs(knock)))
  q.turn('head',-5*jolt,8*jolt)
  // The limbs go limp beside the cube and stay flat on the ground while it tips.
  arms(q,(s,a,h)=>{q.move(a,s*1.6*fall,1*fall-1.4*tip,0);q.turn(a,-20*jolt,0,-s*88*fall);q.turn(h,-14*jolt)})
  sparks.forEach(([x,y,z],i)=>{const k=smooth((t-.4-i*.06)/.6);q.move('spark_'+i,-(x-Math.sign(x)*3.6)*.8*k,(5-y)*.8*k,(-2.6-z)*.8*k)})
  q.rest(['head','arm_left','arm_right','hand_left','hand_right'],fall)
 }
}
