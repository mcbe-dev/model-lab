// The Cinder Wraith: a ghost with a netherrack cube for a head. A narrow trunk hangs below it, turns into fire and
// frays to nothing above the ground, with a burning arm on each side. The cracks on top glow with what is left inside.
import {sides,side,key,wave,smooth,hold,beat,ring} from './kit.mjs'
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
// Loose sparks below the ragged hem.
const sparks=[[3.4,1.6,-1.6],[-2.6,.6,1.4],[.6,-.4,-2.4],[-4.4,3,-.6],[2,.2,2.2]],loose=sparks.map((_,i)=>'spark_'+i)
const skin=crust(hide({base:2.5,seed:6}),char({base:3.4,seed:3}),()=>.2,7)
export default {
 id:'cinder_wraith',color:'#5a0a1f',overlay:'#ff8f3c',size:{width:.95,height:2},view:{span:60,center:16,yaw:.6,pitch:.32},
 story:'When a netherrack ridge burns through, what lived inside it sometimes gets up and leaves. A scorched head and two arms are all that is solid. The rest is a trail of fire that never touches the ground.',
 words:{hit:'claw swipe',fade:'The trunk, the arms and the cracks on its crown fade'},
 strike:.5,lengths:{idle:5,walk:2.6,run:1.4,attack:1.5,settle:1.9,sleep:4,wake:1.8,hit:.55,death:2.6},
 notes:{
  attack:'It rears back with both arms over its head, then swoops forward and rakes them down.',
  settle:'It glides down until the head rests on the ground, the trunk trails out behind it and the fire burns down.',
  sleep:'The head lies on the ground like a scorched block. It swells a little with each breath.',
  wake:'The cracks light up, the head lifts and the trunk gathers below it again.',
  death:'It arches back, the fire runs out and the head drops, rolls onto its cheek and drags the rest down with it.'},
 paints:{
  head:map(f=>f.side===5&&f.edge>1?tone(mane(),1+f.noise(3,2)*3):skin(f),{front:face,side:cheek,top:crown}),
  trunk:blaze(skin,{axis:'y',root:22,from:3,to:22,seed:3,fray:6}),
  // The arms burn as well, but keep a solid end with patches of hide left in the fire.
  arm:f=>{const n=f.wall?f.j:f.side===4?0:12,hole=f.noise(12,2);return n>4&&hole>.83?tone(colors.flank,1.5+f.noise(3,1)*1.5):blaze(skin,{axis:'y',root:21,from:4,to:19.5,seed:9,fray:0})(f)},
  core:f=>tone(mane(),4.3+f.noise(6,1)*1.5-(f.wall?0:.6)),
  spark:f=>mane()[4]
 },
 ragged:['trunk'],
 build(part){
  const body=part('body','root',[0,20,0])
  part('head','body',[0,21,0])(0,21,0,11,11,11,'head')
  const chest=part('chest','body',[0,21,0])
  chest(0,14.5,0,8,8,5,'trunk')
  const waist=part('waist','chest',[0,15,0])
  waist(0,8,0,8,7,5,'trunk',{inflate:-.2})
  waist(0,7,0,5,9,2,'core')
  const hem=part('hem','waist',[0,8.5,0])
  hem(0,1.5,0,8,7,5,'trunk',{inflate:-.4})
  hem(0,4,0,4,4,1,'core')
  hem.locator('tail_fire',[0,3,0])
  sparks.forEach(([x,y,z],i)=>part('spark_'+i,'hem',[x,y+2.5,z])(x,y+2,z,1,i%2?1:2,1,'spark'))
  for(const s of sides)part('arm_'+side(s),'body',[s*5.6,19.6,0])(s*6.8,9,0,5,12,5,'arm')
 },
 hover:.6,fires:['tail_fire'],adrift:loose,drops:loose,
 follow:[{bone:['arm_left','arm_right'],hz:1.5,damp:.6,limit:16,gain:.6}],
 pace:{},touch:[['spark','hem'],['spark','waist'],['head','arm'],['head','chest'],['arm','chest'],['chest','waist'],['waist','hem']].concat([['arm','waist'],['arm','hem'],['arm','arm'],['head','waist'],['spark','head'],['spark','arm']].flatMap(([a,b])=>['attack','settle','sleep','wake','hit','death'].map(c=>[a,b,c]))),
 pose(q){motion[q.action](q)}
}
const trunk=['chest','waist','hem']
const arms=(q,f)=>{for(const s of sides)f(s,'arm_'+side(s))}
// The arms stand off the trunk. The trunk trails back a little, more toward the hem.
function stance(q,k=1){
 arms(q,(s,a)=>q.turn(a,-10*k,0,-s*20*k))
 trunk.forEach((b,i)=>q.turn(b,[4,5,7][i]*k))
}
// A slow wave runs down the trunk, one joint after the other. It starts from rest at time 0.
const flow=(q,pitch,sway=pitch*.6,cycles=1)=>trunk.forEach((b,i)=>{
 const w=p=>wave(q.u,p-.13*i,cycles)-(q.action==='idle'?wave(0,p-.13*i):0)
 q.turn(b,pitch*(1+.35*i)*w(0),0,sway*(1+.35*i)*w(.25))
})
function drift(q,k=1){sparks.forEach((_,i)=>{const p=i*.31;q.move('spark_'+i,.6*wave(q.u,p+.2)*k,.9*wave(q.u,p)*k,.6*wave(q.u,p+.4)*k)})}
// The head on the ground, the trunk laid out behind it, the arms to both sides.
function lie(q,k,trail=k){
 q.move('body',0,-21*k,0)
 trunk.forEach((b,i)=>q.turn(b,[89,0,0][i]*trail))
 q.move('chest',0,2.5*trail,1.5*trail)
 arms(q,(s,a)=>{q.turn(a,0,s*18*trail,-s*88*trail);q.move(a,-s*.6*trail,3.7*trail,-2*trail)})
 sparks.forEach(([x,y,z],i)=>q.move('spark_'+i,-x*.5*k,(5-y)*k,-z*.6*k))
}
const motion={
 idle(q){
  const u=q.u
  stance(q);drift(q);flow(q,4,2.5)
  q.move('body',0,.55*(1-cos(4*PI*u)),0)
  q.turn('head',1.5*wave(u,0,2),-10*hold(q.t,1,1.7,2.3,3)+8*hold(q.t,2.7,3.4,3.9,4.6),2.5*wave(u))
  arms(q,(s,a)=>q.turn(a,4*wave(u,0,2),0,-s*2*(1-cos(4*PI*u))))
 },
 walk(q){
  const u=q.u
  stance(q);drift(q);flow(q,5,3.5)
  // It glides: the head leads, the trunk and arms are drawn along.
  q.move('body',1*wave(u),1+.7*wave(u,.1,2),0)
  q.turn('body',9,2.5*wave(u,.1),3*wave(u,-.05))
  q.turn('head',-7+1.5*wave(u,.2,2),-2*wave(u),-3*wave(u,-.1))
  trunk.forEach(b=>q.turn(b,5))
  arms(q,(s,a)=>q.turn(a,14+5*wave(u,s>0?0:.2),0,-s*3*wave(u,.3,2)))
 },
 run(q){
  const u=q.u
  stance(q);drift(q,1.2);flow(q,5,2)
  // Stretched out in the wind of its own flight, arms reaching ahead.
  q.move('body',0,3+.7*wave(u),0)
  q.turn('body',24+1.5*wave(u,.2),0,2.5*wave(u,.1))
  q.turn('head',-19-1.5*wave(u,.2),0,-1.5*wave(u))
  trunk.forEach((b,i)=>q.turn(b,8+3*i))
  arms(q,(s,a)=>q.turn(a,-62+6*wave(u,s>0?.1:.35),0,s*8))
 },
 attack(q){
  const t=q.t,S=q.strike,up=q.key([[0,0],[.42,1],[.5,1],[S,0]]),down=q.key([[0,0],[.5,0],[S,1],[.92,1],[1.5,0]])
  stance(q);drift(q)
  q.move('body',0,2.4*up-.4*down,3*up-5.5*down)
  q.turn('body',-14*up+20*down)
  q.turn('head',-5*up-6*down)
  // The trunk whips after the body.
  trunk.forEach((b,i)=>q.turn(b,key(t-.06*i,[[0,0],[.42,-7],[.5,-7],[S,8],[.92,10],[1.38,0]])))
  arms(q,(s,a)=>q.turn(a,-128*up-52*down,0,s*(4*up+12*down)))
 },
 settle(q){
  const t=q.t,k=q.key([[0,0],[.2,-.03],[1.45,1],[1.9,1]]),trail=smooth((t-.2)/1.1)
  stance(q,1-smooth(t/1.2));lie(q,k,trail);drift(q,1-smooth(t/.9))
  q.turn('head',5*hold(t,.1,.5,.8,1.4),6*wave(q.u,0,1.5)*hold(t,.1,.4,.7,1.2))
  q.clear(['body'])
 },
 sleep(q){
  const b=(1-cos(4*PI*q.u))/2
  lie(q,1,1)
  q.move('head',0,.9*b,0)
  q.turn('waist',0,2*wave(q.u))
  q.turn('hem',0,3*wave(q.u,-.15)-3*wave(0,-.15))
 },
 wake(q){
  const t=q.t,k=q.key([[0,1],[.35,1],[1.3,-.05],[1.8,0]]),trail=1-smooth((t-.45)/1),shake=sin(2*PI*2.5*(t-1))*hold(t,1,1.15,1.25,1.65)
  stance(q,smooth((t-.5)/1));lie(q,k,trail);drift(q,smooth((t-.7)/1))
  q.turn('head',-8*beat(t,.75,.45),10*shake,3*shake)
  q.clear(['body'])
 },
 hit(q){
  const k=q.key([[0,0],[.1,1,'out'],[.2,.8],[.55,0]])
  stance(q);drift(q)
  q.move('body',0,.7*k,2.6*k)
  q.turn('body',-12*k,0,-5*k)
  q.turn('head',-6*k,12*k,-5*k)
  trunk.forEach((b,i)=>q.turn(b,-6*key(q.t-.04*i,[[0,0],[.12,1],[.2,.8],[.45,0]])))
  arms(q,(s,a)=>q.turn(a,-24*k,0,-s*20*k))
 },
 death(q){
  const t=q.t,arch=q.key([[0,0],[.25,1,'out'],[.6,.7],[.9,0]]),fall=q.key([[0,0],[.5,0],[1.05,1,'in']]),roll=q.key([[0,0],[1,0],[1.6,1]]),knock=ring(t,1.05,3,7)
  q.still=smooth((t-1)/.3)
  stance(q,1-smooth((t-.4)/.6));lie(q,0,smooth((t-.45)/.6));drift(q,1-smooth(t/.6))
  q.move('body',0,2*arch,1.5*arch)
  q.turn('body',-16*arch)
  q.turn('head',-10*arch,6*arch,-90*roll+3*knock)
  q.move('head',5.5*roll,5.5*roll,-1.5*roll)
  arms(q,(s,a)=>q.turn(a,-30*arch))
  sparks.forEach(([x,y,z],i)=>{const k=smooth((t-.4-i*.06)/.6);q.move('spark_'+i,-x*.5*k,(5-y)*k,-z*.6*k)})
  q.rest(['head','chest','waist','hem','arm_left','arm_right'],fall)
 }
}
