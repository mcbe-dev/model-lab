// The Slagclaw Crab: a blackstone crab with one claw as big as its body. The claw is a small furnace, and lava
// glows between its jaws.
import {sides,side,wave,smooth,hold,beat,ring,step,lids,blink} from './kit.mjs'
import {colors,tone,hide,char,rock,crust,map} from './paints.mjs'
import {mane} from '../paint.mjs'
const {sin,cos,PI,abs}=Math
const plate=(base,seed,much=.2)=>crust(rock({base,seed}),hide({base:2.2,seed:seed+2}),f=>f.side===4?much+.16:much,seed+4,3)
const face=[
 '................',
 '..n..........n..',
 '.nkkn......nkkn.',
 '...kkoakkaokk...',
 '....kkaookk.....',
 '................']
const top=[
 '..............',
 '...B......B...',
 '..Boo.BB.ooB..',
 '..Boa.oo.aoB..',
 '...B.oaao.B...',
 '.....BooB.....',
 '......BB......',
 '..............']
// Lava behind the bars of the claw.
const grate=['BBBBBBBB','BooaaooB','BoaaaaoB','BnBnnBnB','BoaaaaoB','BeooooeB','BBBBBBBB','nnnnnnnn']
const jawed=f=>tone(mane(),2+(f.edge>0?1.5:0)+(f.noise(5,2)-.5)*1.8)
// Three pairs of legs: where they leave the shell, where the knee is and where the tip stands.
const row=[[-.7,-1.2,-1.9],[2.6,3.5,4.6],[6,8.5,11.1]]
const legs=sides.flatMap(s=>[0,1,2].map(i=>side(s)+'_'+i)),of=n=>({s:n.startsWith('left')?1:-1,i:+n.at(-1)})
export default {
 id:'slagclaw_crab',color:'#292129',overlay:'#ff8f3c',size:{width:1.4,height:.9},view:{span:56,center:8,yaw:.6,pitch:.42},
 story:'It scrapes slag off the lava shore and melts it down in its claw. What it does with the rest of its day is wave the claw at other crabs. The small claw does all the actual work.',
 words:{hit:'claw slam',fade:'The furnace in the claw fades'},
 strike:.5,lengths:{idle:4,walk:1,run:.6,attack:1.4,settle:1.4,sleep:4,wake:1.5,hit:.45,death:2.2},
 notes:{
  attack:'It lifts the huge claw over its head with the jaws wide open, then brings it down and snaps it shut.',
  settle:'It sinks onto its belly, pulls the legs in and lays the claw in front of its face like a door.',
  sleep:'A heap of blackstone. The dark claw moves a little with each breath.',
  wake:'The eyes pop up over the claw, the furnace lights and the legs push it off the ground.',
  death:'It rears up, topples onto its back and the legs curl in while the claw goes cold.'},
 paints:{
  shell:map(plate(2.6,3),{front:face}),crown:map(plate(3,9,.12),{top}),
  belly:rock({base:1.4,seed:8}),
  stalk:char({base:2.6,seed:4}),
  eye:map(f=>tone(colors.stone,3.4+(f.noise(4,1)-.5)*1.4-(f.side===5?2:0)),{front:['yyy','kky','yyq']}),
  arm:plate(2.4,14,.35),
  claw:map(plate(2.8,5,.14),{top:grate}),
  low:f=>f.side===4&&f.edge>0?jawed(f):plate(2.3,11,.1)(f),
  high:f=>f.side===5&&f.edge>0?jawed(f):plate(3,7,.1)(f),
  nip:hide({base:2.6,seed:6}),
  thigh:hide({base:2.3,seed:12}),
  shin:f=>f.wall&&f.j<3?tone(colors.char,1.3+f.noise(3,1)):hide({base:2,seed:13})(f),
  lid:char({base:2.8,seed:9})
 },
 build(part){
  const body=part('body','root',[0,7,1])
  body(0,5,1.2,16,6,11,'shell')
  body(0,10.7,1.6,14,2,8,'crown')
  body(0,3.7,1.4,12,2,9,'belly')
  for(const s of sides){
   const n=side(s),eye=part('eye_'+n,'body',[s*3,10,-3])
   eye(s*3,9.6,-3.4,2,4,2,'stalk')
   eye(s*3,13,-3.6,3,3,3,'eye')
   part('fx_lid_'+n,'eye_'+n,[s*3,16,-3.6])(s*3,13,-3.6,3,3,3,'lid',{inflate:.25})
  }
  // The furnace claw on the left and the working claw on the right.
  part('arm_left','body',[7,8,-2.6])(8.3,5.6,-6,4,5,7,'arm')
  const claw=part('claw','arm_left',[9.2,8,-8])
  claw(9.6,3.6,-12,8,8,8,'claw')
  claw(9.6,3.9,-19,7,3,8,'low')
  part('pincer','claw',[9.6,10.4,-14.8])(9.6,8.3,-19.2,7,3,9,'high')
  part('arm_right','body',[-7,7.4,-2.6])(-8.2,5.8,-5.4,3,3,5,'arm')
  const nip=part('nip','arm_right',[-8.4,7.3,-7])
  nip(-8.4,5.3,-9,4,4,4,'nip')
  nip(-8.4,5.5,-12,3,1,3,'nip')
  part('nipper','nip',[-8.4,8,-10.6])(-8.4,7.7,-12,3,1,3,'nip')
  for(const n of legs){
   const {s,i}=of(n),[a,b,c]=row[i],hip=[s*7,6.8,a],knee=[s*12,9.6,b],tip=[s*15,.7,c]
   part('leg_'+n,'body',hip).bar(hip,knee,2,2,'thigh')
   part('shin_'+n,'leg_'+n,knee).bar([s*12,10.2,b],tip,2,2,'shin',{extra:0})
  }
 },
 legs:Object.fromEntries(legs.map(n=>{const {s,i}=of(n);return [n,{hip:'leg_'+n,knee:'shin_'+n,tip:[s*15,.1,row[i][2]],splay:true}]})),
 pace:{walk:{distance:4.6/.55,most:4},run:{distance:4.6/.5,most:8}},
 touch:[['leg','body'],['shin','leg'],['arm','body'],['claw','arm'],['pincer','claw'],['nip','arm'],['nipper','nip'],['eye','body'],['arm','leg','run'],['arm','shin','run'],
  ...['settle','sleep','wake','death','attack','hit'].flatMap(c=>[['claw','leg',c],['claw','body',c],['claw','eye',c],['pincer','body',c],['pincer','eye',c],['shin','body',c],['shin','shin',c],['shin','arm',c],['leg','arm',c],['leg','leg',c],['claw','shin',c],['nip','body',c],['nip','shin',c],['claw','nip',c],['pincer','arm',c],['claw','arm',c],['pincer','nip',c]])],
 pose(q){motion[q.action](q)}
}
const eyes=(q,f)=>{for(const s of sides)f('eye_'+side(s),s)}
function stance(q,k=1){
 q.turn('body',-3*k)
 q.turn('claw',2*k,14*k);q.turn('pincer',-14*k)
 q.turn('nip',0,-16*k);q.turn('nipper',-10*k)
}
// On the belly with the legs drawn in and the claw laid across the face.
function lie(q,k){
 q.move('body',0,-3.7*k,0)
 q.turn('arm_left',0,18*k);q.turn('claw',0,34*k);q.move('claw',0,.2*k,0)
 q.turn('arm_right',0,-12*k);q.turn('nip',0,-30*k)
 eyes(q,b=>q.move(b,0,-4.4*k,0))
 for(const n of legs){const {s,i}=of(n);q.foot(n,{x:-s*2.6*k,z:[1.2,0,-1][i]*k})}
}
const gait=(q,options)=>{for(const n of legs){const {s,i}=of(n);q.foot(n,step(q.u,{at:(i%2===0)===(s>0)?0:.5,heel:0,curl:0,toe:0,...options}))}}
const motion={
 idle(q){
  const u=q.u,t=q.t,shift=wave(u),flex=hold(t,1.6,2,2.6,3)
  stance(q)
  q.move('body',.3*shift,.2*(1-cos(4*PI*u)),0)
  q.turn('arm_left',-6*flex,-8*flex)
  q.turn('claw',-5*flex);q.turn('pincer',-9*flex*abs(sin(2*PI*1*(t-1.6)))-3*(1-cos(4*PI*u))/2)
  // The small claw keeps picking at the ground.
  const pick=hold(t,.2,.4,1.2,1.5)
  q.turn('arm_right',12*pick);q.turn('nip',10*pick*abs(sin(2*PI*1.5*t)));q.turn('nipper',-14*pick*abs(sin(2*PI*1.5*t+1)))
  eyes(q,(b,s)=>q.turn(b,4*wave(u,.2+.2*s,2),0,s*3*wave(u,.1)))
  blink(q,.9,3.3)
 },
 walk(q){
  const u=q.u
  stance(q)
  q.move('body',.4*wave(u),.3-.3*cos(4*PI*u),0)
  q.turn('body',0,2.5*wave(u,.1),2*wave(u,.2))
  q.turn('arm_left',2.5*wave(u,.1,2));q.turn('claw',3*wave(u,0,2))
  q.turn('arm_right',4*wave(u,.4,2))
  eyes(q,(b,s)=>q.turn(b,5*wave(u,.3+.1*s,2)))
  gait(q,{duty:.55,stride:4.6,lift:2.4})
 },
 run(q){
  const u=q.u
  stance(q)
  q.move('body',0,.4-.5*cos(4*PI*u),0)
  q.turn('body',3,3*wave(u,.1),2.5*wave(u,.2))
  q.turn('arm_left',-14+3*wave(u,.1,2));q.turn('claw',-6);q.turn('pincer',-14)
  q.turn('arm_right',-12+4*wave(u,.4,2))
  eyes(q,b=>q.turn(b,-14))
  gait(q,{duty:.5,stride:4.6,lift:3})
 },
 attack(q){
  const t=q.t,S=q.strike,up=q.key([[0,0],[.38,1],[.44,1.03],[S,0,'in'],[1.4,0]]),slam=q.key([[0,0],[S-.08,0],[S,1],[1,1],[1.35,0]]),shock=ring(t,S,4,7),open=q.key([[0,0],[.4,1],[S,1],[S+.07,0,'in'],[1.4,0]])
  stance(q)
  q.move('body',0,1.2*up-1.2*slam+.3*shock,1.6*up-1.6*slam)
  q.turn('body',-11*up+2*slam+1.5*shock,-8*up+7*slam,-5*up)
  q.turn('arm_left',-23*up+4*slam,6*slam);q.turn('claw',-22*up)
  q.turn('pincer',-26*open+13*hold(t,S+.03,S+.08,1,1.3))
  q.turn('arm_right',-18*up,-16*up)
  eyes(q,b=>q.turn(b,-10*up+14*slam))
  lids(q,hold(t,S-.04,S,S+.12,S+.22))
 },
 settle(q){
  const t=q.t,k=q.key([[0,0],[.1,0],[1,1.02],[1.4,1]])
  stance(q,1-smooth(k));lie(q,k)
  legs.forEach((n,i)=>q.foot(n,{y:1.2*beat(t,.3+.09*i,.14)}))
  lids(q,smooth((t-.7)/.3))
 },
 sleep(q){
  const b=(1-cos(4*PI*q.u))/2
  lie(q,1);stance(q,0)
  q.move('body',0,.4*b,0);q.turn('claw',0,2*b)
  lids(q,1)
 },
 wake(q){
  const t=q.t,k=q.key([[0,1],[.45,1],[1.1,-.04],[1.5,0]]),peek=hold(t,.1,.3,.5,1.1)
  stance(q,1-smooth(k));lie(q,k)
  eyes(q,(b,s)=>{q.move(b,0,4*peek*k,0);q.turn(b,0,16*sin(2*PI*1.6*(t-.3))*hold(t,.3,.4,.6,.8))})
  legs.forEach((n,i)=>q.foot(n,{y:1.2*beat(t,.55+.08*i,.14)}))
  lids(q,1-smooth((t-.1)/.15))
 },
 hit(q){
  const k=q.key([[0,0],[.08,1,'out'],[.18,.8],[.45,0]])
  stance(q)
  q.move('body',0,-1*k,1.4*k)
  q.turn('body',-5*k,0,-4*k)
  q.turn('arm_left',-10*k,14*k);q.turn('claw',0,14*k)
  eyes(q,b=>{q.move(b,0,-2.6*k,0)})
  lids(q,q.t>.02&&q.t<.32?1:0)
 },
 death(q){
  const t=q.t,rear=q.key([[0,0],[.35,1],[.6,1]]),roll=q.key([[0,0],[.4,0],[.95,1,'in']]),free=smooth((t-.3)/.2),curl=smooth((t-1)/.6),kick=hold(t,.5,.6,.95,1.3)*sin(2*PI*4*t)
  stance(q,1-roll)
  q.turn('body',-24*rear*(1-roll),0,-180*roll+3*ring(t,.95,3,6))
  for(const n of legs){const {s,i}=of(n);q.foot(n,{free});q.turn('leg_'+n,0,0,s*(-6*free+10*kick*(i%2?1:-1)+16*curl));q.turn('shin_'+n,0,0,-s*(34*curl))}
  q.turn('arm_left',10*roll,10*roll);q.turn('claw',8*roll,20*roll);q.turn('pincer',-10*curl)
  q.move('arm_left',0,-1.4*roll,0)
  eyes(q,b=>q.move(b,0,-5.6*smooth((t-.5)/.4),0))
  q.rest(['body','claw','pincer'],smooth((t-.45)/.4))
  lids(q,smooth((t-1.1)/.3))
 }
}
