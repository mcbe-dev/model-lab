// The Coil Hermit: a snail of soft amber flesh that lives in a chiseled blackstone block. An ember coil glows in both
// walls of the shell. It creeps on its belly and only puts out four stub legs when it is in a hurry. Everything soft
// fits through the opening, so it can pull itself in.
import {sides,side,wave,smooth,hold,beat,ring,step,lids,blink} from './kit.mjs'
import {colors,tone,hide,rock,crust,map} from './paints.mjs'
import {mane} from '../paint.mjs'
const {sin,cos,PI}=Math
// The coil on the walls. o a are its embers, n the groove, B the lit rim. Rows count from the front edge.
const coil=[
 '..............',
 '.BBBBBBBBBBBB.',
 '.BoooaoooaaeB.',
 '.BnnnnnnnnnaB.',
 '.BaeoooaoonaB.',
 '.BonnnnnnenoB.',
 '.BonaeoonanoB.',
 '.BononnonaneB.',
 '.BononnnnonaB.',
 '.BanoooaoonaB.',
 '.BonnnnnnnnoB.',
 '.BoaaeoooaooB.',
 '.BBBBBBBBBBBB.',
 '..............']
const wall=rock({base:2.5,seed:4})
// Netherrack grows over the top of the shell and runs down the back.
const shell=map(crust(wall,hide({base:2.5,seed:9}),f=>f.side===4?.46:f.side===3?.36-f.y*.02:.1,6,4),{side:coil})
const flesh=({base=2.6,seed=1}={})=>f=>{
 const n=f.noise(seed,2),k=f.noise(seed+5,1)
 return tone(colors.amber,base+(n-.5)*2.2+(k>.85?1:k<.12?-1:0)+(f.side===4?1:f.side===5?-1.3:f.y===0?.6:0)-(f.wall?f.y/f.h*.9:0))
}
const soles=['sole_front','sole_mid','sole_rear']
const legs=['front_left','front_right','rear_left','rear_right']
export default {
 id:'coil_hermit',color:'#3a303a',overlay:'#e5ae48',size:{width:.95,height:.95},view:{span:42,center:7.5,yaw:.68,pitch:.36},
 story:'It hollows out a block of chiseled blackstone, moves in and never leaves again. It creeps along like a snail, until something is worth running for and four stubby legs come out. An ember coil in the walls keeps the shell warm. Poke it and all that remains is a dark hole in a stone.',
 words:{hit:'shell slam',fade:'The coil fades'},
 strike:.5,lengths:{idle:4.5,walk:2,run:.6,attack:1.3,settle:1.2,sleep:4,wake:1.8,hit:.75,death:2.2},
 notes:{
  attack:'It ducks into the shell, tips the whole block back and slams the front edge down.',
  settle:'The eyes duck and the soft body slides back into the shell while the coil burns down.',
  sleep:'Only the shell is left, with a dark opening. It rocks a little with each breath.',
  wake:'Two eyes come out first and look around. The rest follows and the coil lights up again.',
  death:'The shell drops with a thud, the body slumps out across the ground and the eyes sink and close.'},
 paints:{
  shell,
  // The front wall lies inside the frame and shows a dark hollow.
  frame:map(rock({base:3,seed:2}),{side:['B..','.n.','...','B..','.n.','...','...','B..','.n.','...','...','B..','.n.']}),
  lintel:map(rock({base:3.2,seed:7}),{front:['...BBBBBBBBB...','..Bn..noon..nB.']}),
  hollow:f=>f.side===1?tone(colors.char,f.edge<1?1.4:.3+f.noise(3,2)*.8):wall(f),
  head:map(flesh({seed:3}),{front:['.........','.........','.........','..kkkkk..','...KKK...','.........']}),
  chest:flesh({base:2,seed:6}),foot:map(flesh({base:1.8,seed:8}),{front:['..','..','..','KK']}),
  sole:flesh({base:1.2,seed:9}),
  stalk:flesh({base:1.8,seed:2}),
  band:rock({base:2.4,seed:5}),
  eye:map(f=>tone(colors.stone,2.7+(f.noise(4,1)-.5)*1.6-(f.side===5?1.2:0)+(f.y===0&&f.wall?.8:0)),{front:['yyyy','ykky','pyyp','pppp'],side:['yy.','kk.','yp.','pp.']}),
  lid:flesh({base:2.8,seed:11})
 },
 build(part){
  const body=part('body','root',[0,0,-2])
  const shell=part('shell','body',[0,0,-2])
  shell(0,0,5.25,14,14,14,'shell')
  shell(0,.5,-1.75,13,11,1,'hollow')
  for(const s of sides)shell(s*7.1,.25,-3,2,13,3,'frame')
  shell(0,11,-2.75,15,2,3,'lintel')
  const torso=part('torso','body',[0,5,-3])
  torso(0,4.4,-8,9,6,10,'head')
  torso(0,2,-7.25,6,3,8,'chest')
  // The creeping sole, in three pieces that a wave can pass through.
  soles.forEach((b,i)=>part(b,'torso',[0,2.4,-10.2+3.3*i])(0,1.6,-10.2+3.3*i,8,1,3,'sole'))
  for(const s of sides){
   const eye=part('eye_'+side(s),'torso',[s*3.4,9,-12])
   eye(s*3.4,7.7,-11.7,3,2,3,'stalk')
   eye(s*3.4,6.8,-13.3,4,4,1,'band')
   eye(s*3.4,6.8,-15.3,4,4,3,'eye')
   part('fx_lid_'+side(s),'eye_'+side(s),[s*3.4,10.8,-15.3])(s*3.4,6.8,-15.3,4,4,3,'lid',{inflate:.25})
  }
  for(const n of legs){
   const x=(n.endsWith('left')?1:-1)*2.5,z=n.startsWith('front')?-10.4:-5.6
   part('leg_'+n,'torso',[x,6,z])(x,0,z,2,4,2,'foot')
  }
 },
 legs:Object.fromEntries(legs.map(n=>[n,{hip:'leg_'+n,tip:[(n.endsWith('left')?1:-1)*2.5,0,n.startsWith('front')?-10.4:-5.6]}])),
 follow:[{bone:['eye_left','eye_right'],hz:3.4,damp:.4,limit:12}],
 pace:{run:{distance:2.2/.5,most:6}},
 // The soft parts slide through the opening into the block.
 touch:[['torso','shell'],['eye','shell'],['leg','shell'],['eye','torso'],['leg','torso'],['leg','sole'],['sole','shell'],['eye','sole']],
 pose(q){motion[q.action](q)}
}
const eyes=(q,f)=>{for(const s of sides)f('eye_'+side(s),s)}
// The usual posture: belly on the ground and the legs drawn up into the body. k fades it out for the sprint.
function low(q,k=1){
 q.move('torso',0,-1.6*k,0)
 for(const n of legs){q.foot(n,{free:1});q.move('leg_'+n,0,4.8*k,0)}
}
// 0 is out, 1 is all the way in the shell.
function tuck(q,k){
 q.move('torso',0,0,15*k)
 q.still=k
 low(q)
 for(const b of soles)q.move(b,0,.3*k,-1.3*k)
 eyes(q,(b,s)=>q.move(b,-s*.3*Math.min(1,k*3),-.6*Math.min(1,k*3),0))
}
const motion={
 idle(q){
  const u=q.u,t=q.t
  low(q)
  q.move('torso',0,.15*(1-cos(4*PI*u)),0)
  q.turn('shell',0,0,.5*wave(u,.2))
  // The eyes look around one after the other.
  const a=q.key([[0,0],[.7,0],[1,1],[1.9,1],[2.2,0]]),b=q.key([[0,0],[1.5,0],[1.8,1],[2.9,1],[3.3,0]])
  q.move('eye_left',0,.4*a,-1.2*a)
  q.move('eye_right',0,.4*b,-1.2*b)
  q.turn('eye_left',-7*a+3*wave(u,.25,2)-3,-20*a,0)
  q.turn('eye_right',5*b+3*wave(u,.5,2),18*b,0)
  blink(q,.5,3.6)
 },
 walk(q){
  const u=q.u,reach=wave(u,.1),pull=wave(u,-.2)
  low(q)
  // The body stretches ahead, then the shell is dragged after it. The sole ripples from back to front.
  q.move('torso',0,.25*(1+wave(u,.35)),-1.3*reach)
  q.turn('torso',1.2*wave(u,.35))
  q.move('shell',0,.15+.15*pull,-.9*pull)
  q.turn('shell',.8*wave(u,-.05),0,1.2*wave(u,.05))
  soles.forEach((b,i)=>q.move(b,0,.35*(1+wave(u,.25*i,2))/2,.35*wave(u,.25*i+.25,2)))
  eyes(q,(b,s)=>{q.move(b,0,.3*wave(u,.2),-.7*(1+wave(u,s>0?.15:.4))/2);q.turn(b,4*wave(u,.2+.12*s),6*s*wave(u,.3))})
  blink(q,1.3)
 },
 run(q){
  const u=q.u
  // In a hurry the legs come out and lift belly and shell off the ground.
  q.move('body',0,1.3-.5*cos(4*PI*u),0)
  q.turn('body',-2.5+1.5*wave(u,.1,2),3*wave(u),3*wave(u,.15))
  q.move('torso',0,-.6,-.6+.4*wave(u,.1,2))
  q.turn('torso',2.5,-3*wave(u))
  eyes(q,(b,s)=>q.turn(b,-8+5*wave(u,.2+.1*s,2)))
  for(const n of legs)q.foot(n,step(u,{at:{rear_left:0,front_right:.06,rear_right:.5,front_left:.56}[n],duty:.5,stride:2.2,lift:1.3,heel:0,curl:0,toe:0}))
  lids(q,0)
 },
 attack(q){
  const t=q.t,S=q.strike,k=q.key([[0,0],[.22,1],[.8,1],[1.15,0]]),tip=q.key([[0,0],[.16,0],[.42,1],[.46,1],[S,0]]),knock=ring(t,S,4,8)
  tuck(q,k)
  // The block rocks back on its rear edge, hops forward and comes down on the frame.
  q.turn('body',-30*tip)
  const hop=beat(t,S-.05,.14)
  q.move('body',0,2*hop,q.key([[0,0],[.48,1.6],[S,-5.5],[.85,-5.5],[1.3,0]]))
  if(t<S)q.rest(['shell'],1,2*hop)
  q.move('body',0,.7*Math.abs(knock),0)
  lids(q,t>.12&&t<1?1:0)
 },
 settle(q){
  const t=q.t,k=q.key([[0,0],[.15,0],[.3,-.03],[.8,1,'in'],[1.2,1]])
  tuck(q,Math.max(0,k))
  eyes(q,b=>q.turn(b,10*beat(t,.22,.2)))
  q.turn('body',-1*beat(t,.86,.12))
  lids(q,smooth((t-.3)/.2))
 },
 sleep(q){
  tuck(q,1)
  const r=2.2*wave(q.u,0,1)
  q.turn('shell',0,0,r)
  q.move('shell',0,8*Math.abs(sin(r*PI/180)),0)
  lids(q,1)
 },
 wake(q){
  const t=q.t,k=q.key([[0,1],[.15,1],[.45,.56],[1,.52],[1.5,0],[1.8,0]])
  tuck(q,k)
  const peek=hold(t,.4,.5,.9,1.1)
  q.turn('eye_left',0,-16*peek*sin(2*PI*1.6*(t-.4)))
  q.turn('eye_right',0,-16*peek*sin(2*PI*1.6*(t-.48)))
  lids(q,1-smooth((t-.35)/.12))
 },
 hit(q){
  const t=q.t,k=q.key([[0,0],[.17,1],[.36,1],[.68,0],[.75,0]])
  tuck(q,k)
  q.move('body',0,1.4*beat(t,.1,.1),1.2*hold(t,0,.1,.3,.6))
  lids(q,t>.04&&t<.5?1:0)
 },
 death(q){
  const t=q.t,duck=q.key([[0,0],[.1,.5,'out'],[.35,.45],[.8,0]]),slump=q.key([[0,0],[.45,0],[1.05,1,'in']]),thud=ring(t,.45,3,7)
  low(q)
  q.move('torso',0,-.1*slump,15*duck-1.5*slump)
  q.turn('body',0,0,-4*Math.abs(thud))
  q.move('body',0,1.5*beat(t,.3,.15),0)
  q.turn('torso',4*slump,6*slump,-3*slump)
  eyes(q,(b,s)=>{const d=q.key([[0,0],[.7+.12*(s>0),0],[1.2+.12*(s>0),1,'in']]);q.turn(b,16*d,s*-14*d,s*-9*d);q.move(b,0,-3.2*d,-.6*d)})
  lids(q,smooth((t-1.3)/.35))
 }
}
