// The Glowcore Golem: a wide head on a hanging stone column, carried by four leaning slabs that touch nothing.
// A loose lump of glowstone turns below the column. A crest of fire runs over the head and down the brow.
import {sides,side,wave,smooth,hold,beat,ring,step,lids,blink} from './kit.mjs'
import {colors,tone,hide,rock,crust,map} from './paints.mjs'
import {mane} from '../paint.mjs'
const {sin,PI}=Math
const face=[
 '............',
 '............',
 '.........b..',
 '...b........',
 '..bB....bB..',
 '.bBBb..nBBb.',
 'bBnnnkknnnBb',
 'BbwwykkwwybB',
 'bBBbbkkbBBbb',
 'nbbBbnnbbnbn']
const mixed=(base,seed,where)=>crust(hide({base,seed}),rock({seed:seed+3}),where,seed+5)
// Blackstone caps at both ends of a slab, netherrack between them and a few grains of glowstone.
const slab=f=>{
 const n=Math.min(f.j,19-f.j),grain=f.noise(31,1)
 if(f.wall&&n>4&&grain>.95)return colors.stone[grain>.98?4:2]
 return mixed(2.7,4,()=>f.wall?1.15-n*.17:1)(f)
}
// A tongue of the crest. It is white-hot at the loose end.
const crest=f=>tone(mane(),(f.H<4?4.2:5.2)-f.j*1.15+(f.noise(4,1)-.5)*1.6-(f.side===5?1:0))
const names=['front_left','front_right','rear_left','rear_right']
const about=n=>({s:n.endsWith('left')?1:-1,front:n.startsWith('front')})
export default {
 id:'glowcore_golem',color:'#5c0a16',overlay:'#ffc06a',size:{width:1.6,height:2},view:{span:60,center:13,yaw:.6,pitch:.3},
 story:'A heap of netherrack and blackstone that a lump of glowstone learned to carry around. Nothing holds the pieces together but the pull of the core below its chest. When it rests, the slabs lean in, the crest burns down and it passes for a pile of rubble.',
 words:{hit:'slam',fade:'The fire of the crest and the embers in its core fade'},
 strike:.5,lengths:{idle:4,walk:1.6,run:1,attack:1.6,settle:1.8,sleep:4,wake:1.6,hit:.5,death:2.8},
 notes:{
  attack:'It rears up on the hind slabs while the core winds up and drops both front slabs on the ground.',
  settle:'The slabs shuffle inward, the head sinks and the core comes to rest on the ground.',
  sleep:'It stands like a pile of rubble with a dark crest. Only a slow breath moves the head.',
  wake:'The core lifts off and picks up its spin, the slabs step back out and the crest flares.',
  death:'The core drops dead and rolls away. The slabs topple outward and the head falls on its back between them.'},
 paints:{
  head:map(mixed(2.7,3,f=>f.wall?(f.y-3.5)*.13:.12),{front:face}),
  column:mixed(2.4,8,f=>f.wall?.16+(f.y>8?.25:0):.6),
  slab,crest,
  core:f=>{const k=f.noise(3,2),n=f.noise(8,1);return f.edge===0&&n<.55?rock({base:1.6,seed:2})(f):k>.74?mane()[3]:tone(colors.stone,1.2+k*3+(n>.7?1:0))},
  lid:rock({base:1.4,seed:2})
 },
 build(part){
  const body=part('body','root',[0,18,0])
  body(0,10,0,5,10,5,'column')
  const head=part('head','body',[0,20,0])
  head(0,19,0,12,10,10,'head')
  for(const [z,h,x] of [[-4.2,3,.4],[-2.5,5,-.35],[-.8,4,.4],[.9,6,-.35],[2.6,4,.4],[4.2,3,-.3]])head(x,29,z,1,h,2,'crest')
  head(.45,25,-5.6,2,4,1,'crest')
  head(-1.4,27,-5.6,1,2,1,'crest')
  for(const s of sides)part('fx_lid_'+side(s),'head',[s*2.5,22,-5])(s*2.5,21,-5,3,1,1,'lid',{inflate:.2})
  // The orbit carries the core up and around, the core itself only tilts.
  part('orbit','body',[0,5,0]).locator('core_fire',[0,7.5,0])
  part('core','orbit',[0,5,0])(0,2.5,0,5,5,5,'core')
  for(const n of names){
   const {s,front}=about(n),x=s*11.8,z=front?-7.4:8
   part('shoulder_'+n,'body',[x,19,z])
   part('slab_'+n,'shoulder_'+n,[x,16,z])(x,0,z,7,20,5,'slab')
  }
 },
 legs:Object.fromEntries(names.map(n=>[n,{hip:'shoulder_'+n,foot:'slab_'+n}])),
 fires:['core_fire'],adrift:['orbit','core'],drops:['orbit','core','head'],
 pace:{walk:{distance:7/.68,most:3},run:{distance:7/.55,most:6}},
 touch:['settle','sleep','wake','death'].flatMap(c=>[['slab','slab',c],['slab','head',c],['core','body',c],['core','head',c],['core','slab',c]]),
 pose(q){motion[q.action](q)}
}
// The slabs lean like tent poles, tops inward. k fades the lean out for clips that move them elsewhere.
function stance(q,k=1){
 for(const n of names){
  const {s,front}=about(n)
  q.foot(n,{x:s*1.5*k,z:(front?-1:1)*k,yaw:(front?s*20:-s*18)*k,roll:-s*9*k,pitch:(front?-7:6)*k})
 }
}
// The core keeps its own beat and turns once per loop.
const tilt=(q,k=1)=>q.turn('core',35*k,0,45*k)
const drift=q=>{q.move('orbit',0,.4+.4*wave(q.u,.3),0);q.turn('orbit',0,360*q.u);tilt(q)}
// Slabs drawn in, head down on the column, core on the ground.
function lie(q,k){
 const e=smooth(k)
 q.move('body',0,-1.2*e,0)
 q.move('head',0,-1.4*e,0)
 q.turn('head',7*e)
 for(const n of names){
  const {s,front}=about(n)
  q.foot(n,{x:-s*3.2*e,z:(front?1.6:-2)*e,roll:s*4.5*e,pitch:(front?3:-3)*e})
 }
}
const motion={
 idle(q){
  const u=q.u,look=q.key([[0,0],[1.3,0],[1.7,1],[2.6,1],[3.2,0]])
  stance(q);drift(q)
  q.move('body',0,-.35*(1-Math.cos(2*PI*u))/2,0)
  q.turn('head',.8*wave(u,0,2)-1*look,-12*look,2*look)
  blink(q,.6,1.4,3.4)
 },
 walk(q){
  const u=q.u
  stance(q);drift(q)
  q.move('body',.7*wave(u,.2),-.4-.35*Math.cos(4*PI*u),0)
  q.turn('body',1*wave(u,.1,2),2.5*wave(u),2*wave(u,.2))
  q.turn('head',1.2*wave(u,.3,2),-2*wave(u),-1.5*wave(u,.2))
  for(const n of names)q.foot(n,step(u,{at:{rear_left:0,front_left:.25,rear_right:.5,front_right:.75}[n],duty:.68,stride:7,lift:1.8,heel:2,curl:2,toe:2}))
  lids(q,0)
 },
 run(q){
  const u=q.u
  stance(q);drift(q)
  q.move('body',.4*wave(u,.2),-.5-.6*Math.cos(4*PI*(u-.05)),0)
  q.turn('body',5+1.5*wave(u,.1,2),2*wave(u),2*wave(u,.2))
  q.turn('head',-3+2*wave(u,.35,2),-2*wave(u))
  for(const n of names)q.foot(n,step(u,{at:{rear_left:0,front_right:.06,rear_right:.5,front_left:.56}[n],duty:.55,stride:7,lift:2.2,heel:2,curl:1.5,toe:2}))
  lids(q,0)
 },
 attack(q){
  const t=q.t,S=q.strike,up=q.key([[0,0],[.5,1],[.64,1.06],[S,0,'in'],[1.6,0]]),slam=hold(t,S-.03,S+.02,S+.1,1.4),shock=ring(t,S,4,7)
  stance(q)
  q.move('body',0,2.2*up-1.6*slam+.5*shock,2.5*up-1.6*slam)
  q.turn('body',-13*up+6*slam+1.5*shock)
  q.turn('head',-5*up+7*slam+3*shock)
  tilt(q)
  q.move('orbit',0,.4+1.4*up+1.2*slam+.6*shock,-2*up)
  q.turn('orbit',0,q.key([[0,0],[.5,120],[S,500,'in'],[1.6,720,'out']]))
  for(const n of names)if(about(n).front){
   const s=about(n).s,late=s>0?0:.03,k=q.key([[0,0],[.5+late,1],[.64,1.05],[S,0,'in']]),back=q.key([[0,0],[S-.16,0],[S,1,'in'],[1.05+late*3,1],[1.45,0]])
   q.foot(n,{y:9.5*k+1.3*beat(t,1.25+late*2,.17),z:-2.5*k-2.5*back,pitch:-16*k,x:s*1.2*k})
  }
  lids(q,0)
 },
 settle(q){
  const t=q.t,k=q.key([[0,0],[.3,.03],[1.35,1.03],[1.8,1]])
  stance(q)
  lie(q,k)
  const land=smooth((t-.7)/.7)
  q.turn('orbit',0,q.key([[0,0],[1.3,340,'out'],[1.8,340]]))
  q.move('orbit',0,.4-1.7*land+.5*beat(t,1.5,.1),0)
  tilt(q,1-land)
  names.forEach((n,i)=>q.foot(n,{y:1.1*beat(t,.5+.22*i,.17)}))
  lids(q,smooth((t-1.2)/.35))
 },
 sleep(q){
  const b=(1-Math.cos(2*PI*2*q.u))/2
  stance(q);lie(q,1)
  q.turn('orbit',0,340)
  q.move('orbit',0,-1.3-.7*b,0)
  q.move('body',0,.7*b,0)
  q.turn('head',-3*b)
  lids(q,1)
 },
 wake(q){
  const t=q.t,k=q.key([[0,1],[.25,1.02],[1.2,0],[1.6,0]])
  stance(q);lie(q,k)
  const lift=smooth(t/.6)
  q.turn('orbit',0,340+380*smooth(t/1.5))
  q.move('orbit',0,1.7*lift-1.3+1*beat(t,.5,.4),0)
  tilt(q,smooth((t-.15)/.6))
  q.turn('head',-7*beat(t,.6,.3),9*Math.sin(2*PI*3*(t-.5))*hold(t,.5,.6,.8,1))
  names.forEach((n,i)=>q.foot(n,{y:1.3*beat(t,.55+.2*i,.17)}))
  lids(q,1-smooth((t-.1)/.2))
 },
 hit(q){
  const t=q.t,k=q.key([[0,0],[.08,1,'out'],[.18,.8],[.5,0]])
  stance(q)
  q.move('body',0,-.6*k,1.5*k)
  q.turn('body',-5*k,0,-2*k)
  q.turn('head',-5*k,8*k,-4*k)
  tilt(q)
  q.move('orbit',1*k,.4+.9*k,1.6*k)
  q.turn('orbit',0,360*smooth(t/.5))
  lids(q,t>.05&&t<.3?1:0)
 },
 death(q){
  const t=q.t,jolt=q.key([[0,0],[.12,1,'out'],[.4,.3]]),drop=q.key([[0,0],[.3,0],[.62,1,'in']]),roll=q.key([[0,0],[.62,0],[1.7,1,'out']])
  const fall=q.key([[0,0],[.8,0],[1,.08],[1.5,1,'in']]),knock=ring(t,1.5,2.6,7)
  stance(q)
  q.move('body',0,-.8*jolt,0)
  q.turn('body',-3*jolt*(1-fall))
  // The column hits the ground, then tips over backward and takes the head along.
  q.turn('body',-87*fall+3*knock)
  q.rest(['body','head'],smooth((t-.8)/.3))
  q.move('head',0,-.8*fall,0)
  // The dead core falls straight down and rolls out to the front.
  const a=180*roll,high=2.5*(Math.abs(Math.cos(a*PI/180))+Math.abs(sin(a*PI/180)))
  q.move('orbit',0,.4,0)
  tilt(q)
  q.loose('core',[0,5.2+(high-5.2)*drop+1.2*beat(t,.78,.14),-15.7*roll],[a,0,0],smooth(t/.55))
  names.forEach((n,i)=>{
   const {s,front}=about(n),at=.7+[0,.16,.3,.1][i],k=q.key([[0,0],[at,0],[at+.15,.06],[at+.6,1,'in']]),b=ring(t,at+.6,3,8)
   q.foot(n,{roll:s*9*k,pitch:(front?97:-96)*k+(front?-4:4)*Math.abs(b),x:s*1.6*k,yaw:(front?-s*8:s*6)*k})
  })
  lids(q,smooth((t-1.6)/.3))
 }
}
