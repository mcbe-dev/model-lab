// The Foxhound: a fireproof hound of the Nether after a concept sheet by MCVinnyq. A broad square head with
// round ears, a mane of flat fire tongues over the shoulders, glowstone set into the back and a heavy tail
// that burns at the end.
import {sides,side,wave,smooth,hold,beat,ring,step,gaits} from './kit.mjs'
import {colors,tone,hide,char,map,torch} from './paints.mjs'
import {mane} from '../paint.mjs'
const {sin,cos,PI}=Math
// Hand-drawn maps. Letters are listed in paints.mjs, a dot keeps the hide.
const face=[
 '...qp...',
 'k..py..k',
 'kk....kk',
 'pwk..kwp',
 '........',
 '........']
const cheek=[
 '...kk.',
 'k..kk.',
 'kkk.k.',
 'q.....',
 '......',
 '......']
// The back from the shoulders to the rump, seen from above.
const shoulders=[
 'aoaooaoa',
 'oaeaaoao',
 'oopadwpo',
 'aoeoaodo',
 'po..oe.p',
 '.p.pyo.y',
 '.y.wa.o.',
 '...yp...',
 '...wy...']
const flank=[
 '.........',
 '...o.....',
 '..oao....',
 '..aaoaap.',
 '..oa.....',
 '...r.oo..',
 '..oaaoay.',
 '...ao....']
const rump=['........','...wy...','...yp...']
// A tongue of the mane: white-hot at the loose end, embers at the root. It lies along z.
const lick=f=>{
 const n=f.side===3?0:f.D-1-f.k
 return tone(mane(),(f.D<5?4.6:5.2)-n*.75+(f.noise(4,1)>.7?.7:0)-(f.side===5?1:0))
}
const at=(name,s)=>name+'_'+side(s),legs=['front_left','front_right','rear_left','rear_right']
export default {
 id:'foxhound',color:'#9c1524',overlay:'#ffff9a',size:{width:.9,height:1.2},view:{span:46,center:11,yaw:.62,pitch:.34},
 story:'A hound of the Nether with fireproof skin, flaming teeth and stones of glowstone grown into its back. Its mane flares to scare off careless adventurers and burns low when it naps on magma. The tail never goes out, not even in its sleep.',
 strike:.42,lengths:{idle:3.6,walk:.8,run:.5,attack:1.1,settle:1.4,sleep:4,wake:1.2,hit:.4,death:2.2},
 notes:{
  attack:'It drops its chest, bares the flaming teeth and lunges with a snap and a shake of the head.',
  settle:'It looks for a comfortable spot, lowers itself onto the belly and curls the tail around while the mane burns down.',
  sleep:'It breathes slowly with closed eyes and a dark mane. The tail stays alight.',
  wake:'It opens its eyes, stretches its front legs, stands up and the mane flares again.',
  death:'It staggers, falls onto its side and the mane goes out.'},
 paints:{
  head:map(hide({base:2.6,seed:3,top:colors.brow}),{front:face,side:cheek}),
  neck:hide({base:1,seed:6,top:colors.hide}),
  ear:map(char({base:2.2,seed:4}),{front:['Kd','kd']}),
  muzzle:map(hide({base:3.2,seed:8,top:colors.brow}),{front:['.kk.'],top:['.dd.','....','d...','....'],bottom:['wyyw','y..y','d..d','....']}),
  // The lower row of teeth is the jaw itself.
  jaw:map(f=>f.side===4?tone(colors.hide,f.edge?1:0):hide({base:2.4,seed:9})(f),{front:['wyyw'],side:['yw..'],top:['yywy','y..y']}),
  chest:map(hide({base:2.7,seed:2}),{top:shoulders,side:flank}),
  rump:map(hide({base:2.5,seed:12}),{top:rump}),
  lick,
  leg:hide({base:2.7,seed:7}),shank:hide({base:2.4,seed:10}),
  paw:map(char({base:1.2,seed:3}),{front:['kKk','ccf'],side:['kkk','fkk'],top:['kkK']}),
  tail:map(torch(hide({base:2.4,seed:5}),{far:18.6,reach:3.2}),{top:['....','....','.yw.','.yp.','....']}),
  tip:map(torch(hide({base:2.2,seed:5}),{far:18.6,reach:3.2}),{top:['.wy.']}),
  lid:f=>tone(colors.char,2.4+(f.noise(2,1)>.6?.8:0))
 },
 build(part){
  const body=part('body','root',[0,12,1])
  body(0,9,4.5,8,7,7,'rump',{inflate:-.25})
  const chest=part('chest','body',[0,12.5,1])
  chest(0,8,-3,8,8,9,'chest')
  // Loose tongues of the mane stand off the coat by half a unit.
  for(const [x,z,w,d] of [[-3,-2.4,1,7],[-.9,-3,2,7],[2.4,-2,1,8]])chest(x,15.5,z,w,1,d,'lick')
  for(const s of sides){
   chest(s*4,12.1,-1.7,1,1,8,'lick')
   chest(s*4,9.1,-2.2,1,1,7,'lick')
  }
  const head=part('head','chest',[0,14.2,-7])
  head(0,12.5,-7.6,5,5,4,'neck')
  head(0,12,-11,8,6,6,'head')
  head(0,13.2,-15.6,4,1,4,'muzzle')
  part('jaw','head',[0,12.8,-13.8])(0,12.2,-15.5,4,1,4,'jaw')
  for(const s of sides){
   part('ear_'+side(s),'head',[s*3.4,17.8,-10])(s*3.5,17.1,-10,2,3,3,'ear')
   // The lid covers the two front texels of the eye and the one around the corner.
   part('fx_lid_'+side(s),'head',[s*3,15,-13.5])(s*3,14,-13.5,2,1,1,'lid',{inflate:.25})
  }
  const tail=part('tail','body',[0,13.6,7])
  tail(0,11.4,9,4,5,6,'tail')
  const tip=part('tail_tip','tail',[0,13.8,11.4])
  tip(0,11.4,14.8,4,5,7,'tip',{inflate:.25})
  tip.locator('tail_fire',[0,14.6,18])
  for(const s of sides){
   const n=side(s),x=s*3
   for(const [upper,lower,foot,home,z,lean] of [['arm_','fore_','paw_','chest',-5,-.3],['thigh_','shin_','hind_','body',5.6,.3]]){
    part(upper+n,home,[x,10.6,z])(x,6,z,3,6,3,'leg',{inflate:.25})
    part(lower+n,upper+n,[x,6.4,z+lean])(x,1.4,z,3,6,3,'shank')
    part(foot+n,lower+n,[x,2,z])(x,0,z,3,2,3,'paw',{inflate:0})
   }
  }
 },
 legs:Object.fromEntries(sides.flatMap(s=>[
  ['front_'+side(s),{hip:at('arm',s),knee:at('fore',s),foot:at('paw',s)}],
  ['rear_'+side(s),{hip:at('thigh',s),knee:at('shin',s),foot:at('hind',s)}]])),
 follow:[
  {bone:['ear_left','ear_right'],hz:4.5,damp:.35,limit:14},
  {bone:'tail',hz:2.6,damp:.4,limit:12},
  {bone:'tail_tip',hz:3.2,damp:.35,limit:12}],
 pace:{walk:{distance:7/.6,most:3},run:{distance:8.4/.42,most:9}},
 // Curled up on the floor the chin rests on the forelegs and the tail settles between the thighs.
 touch:['settle','sleep','wake'].flatMap(c=>[['head','arm',c],['head','fore',c],['tail','thigh',c],['tail','shin',c]]),
 pose(q){motion[q.action](q)}
}
// The stance of the concept sheet: legs planted wide, chest low, head forward and the tail held high.
// k fades it out for clips that leave the feet elsewhere.
function stance(q,wide=1){
 q.move('body',0,-.7,0)
 q.turn('body',2)
 q.turn('head',1)
 q.turn('tail',30)
 q.turn('tail_tip',7)
 if(wide)for(const s of sides){
  q.foot(at('front',s),{x:s*1.7*wide,z:-1.9*wide})
  q.foot(at('rear',s),{x:s*1.5*wide,z:1.7*wide})
 }
}
const ears=(q,x,z=0)=>{for(const s of sides)q.turn(at('ear',s),x,0,s*z)}
// 0 leaves the eyes open, 1 shuts them.
const lids=(q,k)=>{for(const s of sides)q.grow('fx_lid_'+side(s),k>.01?1:0,k>.01?Math.max(.05,k):0,k>.01?1:0)}
const blink=(q,...times)=>lids(q,Math.max(...times.map(t=>hold(q.t,t-.1,t-.02,t+.04,t+.12))))
// Flat on the belly: front legs stretched ahead, hind legs back, chin on the floor and the tail curled round.
function lie(q,k){
 const e=smooth(k)
 q.move('body',0,-6.8*e,0)
 q.turn('body',-2*e)
 q.move('head',0,1.1*e,-1.2*e)
 q.turn('head',1*e,-3*e,0)
 ears(q,-6*e,10*e)
 q.turn('tail',-36*e,2*e)
 q.turn('tail_tip',2*e,18*e)
 for(const s of sides){
  q.foot(at('front',s),{x:s*1.2*e,z:-5*e})
  q.foot(at('rear',s),{x:s*3.6*e,z:3.7*e})
 }
}
const motion={
 idle(q){
  const u=q.u,t=q.t
  stance(q)
  const look=q.key([[0,0],[1.5,0],[1.72,1,'out'],[2.5,1],[2.9,0]]),wag=hold(t,2.3,2.5,3.1,3.5)*sin(2*PI*2.5*(t-2.3))
  q.move('body',.25*wave(u),-.12*(1-cos(4*PI*u)),0)
  q.turn('chest',.8*wave(u,-.25,2))
  q.turn('head',-1.2*wave(u,-.15,2)-3*look,-20*look,7*look)
  q.turn('ear_left',0,0,14*beat(t,.8,.16))
  q.turn('ear_right',0,0,-14*beat(t,1.05,.16))
  q.chain(['tail','tail_tip'],1,{amp:5,grow:1.2,lag:.1})
  q.turn('tail',0,10*wag)
  q.turn('tail_tip',0,9*wag)
  blink(q,.5,1.62)
 },
 walk(q){
  const u=q.u
  stance(q,0)
  q.move('body',.35*wave(u,.1),-.35-.3*cos(4*PI*(u-.05)),0)
  q.turn('body',0,2*wave(u),1.4*wave(u,.1))
  q.turn('chest',1*wave(u,.1,2),-3.5*wave(u))
  q.turn('head',1.5*wave(u,.3,2),2*wave(u),-1.2*wave(u,.1))
  for(const n of legs){
   const s=n.endsWith('left')?1:-1,front=n.startsWith('front')
   q.foot(n,{x:s*.5,...step(u,{at:gaits.walk[n],duty:.6,stride:7,lift:1.9,heel:6,curl:front?10:5,toe:3,shift:front?-.8:.6})})
  }
  q.chain(['tail','tail_tip'],1,{amp:8,grow:1.2,lag:.12})
  q.turn('tail',2*wave(u,.1,2))
  lids(q,0)
 },
 run(q){
  const u=q.u
  stance(q,0)
  // Hind legs drive, the body stretches, the front legs catch it.
  q.move('body',0,-1.5+.6*wave(u,-.05),0)
  q.turn('body',-4*wave(u,.12))
  q.turn('chest',4*wave(u,.02))
  q.turn('head',2+4*wave(u,.4))
  ears(q,-16+4*wave(u,.3),0)
  for(const n of legs){
   const s=n.endsWith('left')?1:-1,front=n.startsWith('front'),off={rear_left:0,rear_right:.09,front_left:.45,front_right:.54}[n]
   q.foot(n,{x:s*.4,...step(u,{at:off,duty:.42,stride:8.4,lift:2.4,heel:8,curl:front?10:6,toe:2,shift:front?-1.8:1.5})})
  }
  q.turn('tail',-14+9*wave(u,.25))
  q.turn('tail_tip',-4+9*wave(u,.05))
  lids(q,0)
 },
 attack(q){
  const t=q.t,S=q.strike
  stance(q)
  const coil=q.key([[0,0],[.22,1],[.32,1.1],[.44,0,'in']]),lunge=q.key([[0,0],[.3,0],[S,1,'in'],[.62,1.05,'out'],[1.05,0]])
  const gape=q.key([[0,0],[.2,.25],[.32,.45],[.41,1],[S-.01,1],[S+.05,0,'in'],[1.1,0]])
  const shake=t<S+.05?0:sin(2*PI*5*(t-S-.05))*(1-smooth((t-S-.12)/.28))
  q.move('body',0,-1.2*coil-.5*hold(t,.3,.44,.6,.95),2*coil-3.2*lunge)
  q.turn('body',3*coil-3*lunge)
  q.turn('chest',2*coil-3*lunge)
  q.turn('head',-8*coil-12*gape+6*hold(t,S,S+.06,.7,.95),13*shake,-7*shake)
  q.turn('jaw',34*gape)
  ears(q,-26*hold(t,.02,.2,.7,1),0)
  q.turn('tail',12*coil-14*hold(t,.34,.48,.6,.95))
  q.turn('tail_tip',6*coil-8*hold(t,.36,.5,.62,.95))
  for(const s of sides){
   const late=s>0?0:.04,go=q.key([[0,0],[.3+late,0],[S,1],[.74+late,1],[1+late,0]])
   q.foot(at('front',s),{z:-3.6*go,y:1.9*hold(t,.3+late,.37,.4,S)+1.2*beat(t,.87+late,.13)})
   q.foot(at('rear',s),{pitch:18*hold(t,.34,.45,.55,.75)})
  }
  blink(q,.98)
 },
 settle(q){
  const t=q.t,L=q.length,down=q.key([[0,0],[.35,.06],[1.05,1.02],[1.4,1]])
  stance(q,1-smooth(down))
  lie(q,down)
  // A glance at the spot before it lies down, and a sigh once it is there.
  q.turn('head',7*hold(t,.02,.25,.4,.75),9*hold(t,.02,.25,.4,.75))
  q.move('body',0,.25*beat(t,1.2,.14),0)
  for(const s of sides){
   const d=s>0?0:.12
   q.foot(at('front',s),{y:1.1*beat(t,.55+d,.2)})
   q.foot(at('rear',s),{y:1.1*beat(t,.75+d,.2)})
  }
  lids(q,smooth((t-1)/.35))
 },
 sleep(q){
  const u=q.u,t=q.t
  lie(q,1)
  stance(q,0)
  q.move('body',0,.22*(1-cos(2*PI*2*u))/2,0)
  q.turn('chest',-.8*(1-cos(2*PI*2*u))/2)
  q.turn('head',.8*(1-cos(2*PI*2*u))/2)
  q.turn('ear_left',0,0,12*beat(t,2.6,.14)+8*beat(t,2.85,.12))
  q.turn('tail_tip',0,5*beat(t,1.4,.5))
  lids(q,1)
 },
 wake(q){
  const t=q.t,up=q.key([[0,0],[.3,.02],[.62,.4],[1.02,1],[1.2,1]]),bow=hold(t,.35,.6,.72,1.02)
  stance(q,smooth(up))
  lie(q,1-up)
  // The rump rises first, so the hound bows into a stretch.
  q.turn('body',12*bow)
  q.move('body',0,1*bow,0)
  q.turn('head',-20*bow)
  q.turn('jaw',22*beat(t,.66,.2))
  q.turn('tail',10*bow)
  for(const s of sides){
   const d=s>0?0:.08
   q.foot(at('rear',s),{y:1*beat(t,.56+d,.16)})
   q.foot(at('front',s),{y:1*beat(t,.9+d,.14)})
  }
  lids(q,1-smooth((t-.08)/.2)+.0)
 },
 hit(q){
  const k=q.key([[0,0],[.08,1,'out'],[.16,.85],[.4,0]])
  stance(q)
  q.move('body',.3*k,-.7*k,1.2*k)
  q.turn('body',-3*k,0,-3*k)
  q.turn('head',-9*k,12*k,8*k)
  q.turn('jaw',14*k)
  ears(q,-24*k,0)
  q.turn('tail',-14*k,8*k)
  lids(q,k>.4?1:0)
  if(q.t<.01||q.t>.39)lids(q,0)
 },
 death(q){
  const t=q.t,reel=q.key([[0,0],[.14,1,'out'],[.4,0]]),fold=q.key([[0,0],[.18,.1],[.55,1,'in']])
  const roll=q.key([[0,0],[.45,0],[.62,.15],[.95,1,'in']]),knock=ring(t,.95,2.6,6),free=smooth((t-.72)/.2),slack=smooth((t-1.1)/.6)
  q.still=smooth((t-1)/.25)
  stance(q,1-roll)
  q.move('body',-7*roll,(-1*reel-2.4*fold)*(1-roll),0)
  q.turn('body',(-5*reel+5*fold)*(1-roll)-3*roll,0,-90*roll+5*knock)
  q.turn('head',(-14*reel-5*fold)*(1-roll)+4*roll,9*reel,0)
  q.move('head',0,.5*fold,-.8*fold)
  q.turn('jaw',16*reel+9*slack)
  ears(q,-20*reel,0)
  q.turn('tail',-24*roll-6*slack)
  q.turn('tail_tip',-7*roll)
  for(const s of sides){
   const up=s>0?1:0,twitch=beat(t,1.25,.14)
   q.foot(at('front',s),{x:2*roll,free})
   q.foot(at('rear',s),{x:2*roll,free})
   q.turn(at('arm',s),free*((up?14:-8)-8*twitch-4*slack),0,free*(up?3+3*slack:-3))
   q.turn(at('fore',s),free*(up?16:10))
   q.turn(at('thigh',s),free*((up?-14:8)+6*twitch+4*slack),0,free*(up?3+3*slack:-3))
   q.turn(at('shin',s),free*(up?-14:-8))
   q.turn(at('paw',s),free*12)
   q.turn(at('hind',s),free*12)
  }
  q.rest(['body','chest','arm_right','thigh_right'],smooth((t-.5)/.35))
  q.move('body',0,.8*beat(t,1.05,.1))
  if(t>.95){
   const sink=smooth((t-.95)/.35)
   q.lay('head',1,14,sink)
   q.lay('tail',1,-30,sink)
  }
  lids(q,smooth((t-1.2)/.3))
 }
}
