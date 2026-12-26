// The Kiln Imp: a stout little devil with a furnace for a belly. It has fists of ember, a grin too wide for its head
// and a tail that burns at the end.
import {sides,side,wave,smooth,hold,beat,ring,step,lids,blink} from './kit.mjs'
import {colors,tone,hide,char,rock,crust,map,torch} from './paints.mjs'
import {mane} from '../paint.mjs'
const {sin,cos,PI}=Math
const face=[
 '..........',
 'kk......kk',
 'kwyk..kywk',
 '.kwykkywk.',
 '..........',
 'ypykypykyp',
 'kykypykypk',
 '.kkkkkkkk.']
const cheek=['.........','k........','kk.......','.........','...k.....','pk.......','k........','.........']
// Embers behind a grate of blackstone bars.
const belly=[
 '.........',
 '..nnnnn..',
 '.nBBBBBn.',
 '.noaaaon.',
 '.nBnBnBn.',
 '.naoaaon.',
 '.nnnnnnn.',
 '.........']
const at=(name,s)=>name+'_'+side(s)
export default {
 id:'kiln_imp',color:'#9c1524',overlay:'#ffc06a',size:{width:.8,height:1.55},view:{span:56,center:13,yaw:.6,pitch:.3},
 story:'It keeps the fires going in places nobody asked it to. If you feed the grate in its belly it follows you around for a while. If you do not, it feeds the grate itself.',
 words:{hit:'fist slam',fade:'The furnace, the fists and the flame on its head fade'},
 strike:.5,lengths:{idle:4,walk:.95,run:.6,attack:1.3,settle:1.5,sleep:4,wake:1.5,hit:.45,death:2.3},
 notes:{
  attack:'It jumps up with both fists over its head and brings them down together.',
  settle:'It looks around, drops onto its bottom and lets the big head sink forward.',
  sleep:'It sits with its legs stretched out and nods. The furnace is down to embers.',
  wake:'The head jerks up, it pushes itself off the ground and stamps until the furnace catches.',
  death:'It spins half around, falls flat on its back and the furnace goes out.'},
 paints:{
  head:map(hide({base:2.9,seed:4,top:colors.brow}),{front:face,side:cheek}),
  horn:rock({base:2.6,seed:5}),horntip:f=>tone(colors.tooth,2+(1-f.j/f.H)*3+(f.noise(2,1)-.5)*1.4),
  lick:f=>tone(mane(),5.2-f.j*.9+(f.noise(4,1)-.5)*1.5),
  torso:map(hide({base:2.6,seed:8}),{front:belly}),
  hip:char({base:2.4,seed:3}),
  arm:hide({base:2.5,seed:11}),
  // The fists are glowing coals in a cracked crust.
  fist:f=>{const n=f.noise(6,2),k=f.noise(3,1);return n<.3?tone(colors.basalt,1+k*2):tone(mane(),1.4+n*2.6+(k-.5)*1.4)},
  leg:hide({base:2.3,seed:13}),
  hoof:map(char({base:1.8,seed:6}),{front:['kkkk','fkkf']}),
  tail:char({base:2.8,seed:9}),
  tip:torch(char({base:2.6,seed:9}),{far:16.6,reach:2.4}),
  lid:hide({base:2.6,seed:9,top:colors.brow})
 },
 build(part){
  const body=part('body','root',[0,8,0])
  body(0,8,0,9,8,7,'torso')
  body(0,6.4,0,7,2,5,'hip')
  const head=part('head','body',[0,15.6,0])
  head(0,15.4,-.8,10,8,9,'head')
  for(const s of sides){
   head(s*6,20.4,-.6,4,3,3,'horn')
   head(s*7.3,22.8,-.6,2,4,2,'horntip')
   part(at('fx_lid',s),'head',[s*2.8,21.6,-5.3])(s*2.9,19.4,-5.1,4,2,1,'lid',{inflate:.25})
  }
  for(const [x,z,h] of [[.4,-3.4,3],[-.4,-1.4,5],[.4,.6,4],[-.3,2.4,3]])head(x,23,z,1,h,2,'lick')
  const tail=part('tail','body',[0,8.4,3])
  tail(0,7.4,5.8,2,2,6,'tail')
  const tip=part('tip','tail',[0,8.4,8.6])
  tip(0,7.1,11,2,2,6,'tail',{inflate:-.2})
  tip(0,6.4,14.6,4,4,4,'tip')
  tip.locator('tail_fire',[0,8.6,16])
  for(const s of sides){
   const x=s*6.4
   part(at('arm',s),'body',[s*5,14.4,0])(x,9.2,0,3,6,3,'arm')
   const fore=part(at('fore',s),at('arm',s),[x,9.8,0])
   fore(x,6.4,-.2,3,4,3,'arm',{inflate:-.2})
   fore(x,3.2,-.3,5,4,5,'fist')
   const l=s*2.5
   part(at('thigh',s),'body',[l,7.4,0])(l,3.8,0,3,4,3,'leg')
   part(at('shin',s),at('thigh',s),[l,4.2,-.3])(l,1.4,.1,3,3,3,'leg',{inflate:-.2})
   part(at('hoof',s),at('shin',s),[l,1.6,0])(l,0,-.7,4,2,5,'hoof')
  }
 },
 legs:Object.fromEntries(sides.map(s=>[side(s),{hip:at('thigh',s),knee:at('shin',s),foot:at('hoof',s)}])),
 follow:[{bone:['tail','tip'],hz:2.4,damp:.45,limit:18}],
 fires:['tail_fire'],
 pace:{walk:{distance:5.2/.58,most:4},run:{distance:6/.42,most:8}},
 touch:[['thigh','body'],['shin','thigh'],['hoof','shin'],['head','body'],['arm','body'],['fore','arm'],['tail','body'],['tip','tail'],['fore','body'],['arm','head'],['hoof','thigh'],
  ...['attack','settle','sleep','wake','death','hit'].flatMap(c=>[['fore','head',c],['fore','thigh',c],['fore','shin',c],['fore','hoof',c],['fore','fore',c],['tail','thigh',c],['shin','body',c],['hoof','body',c],['tip','body',c]])],
 pose(q){motion[q.action](q)}
}
const arms=(q,f)=>{for(const s of sides)f(s,at('arm',s),at('fore',s))}
// Slouched, big head forward, arms hanging wide.
function stance(q,k=1){
 q.turn('body',5*k);q.turn('head',-5*k)
 arms(q,(s,a,f)=>{q.turn(a,-8*k,0,-s*13*k);q.turn(f,-12*k,0,s*8*k)})
 q.turn('tail',24*k);q.turn('tip',18*k)
 for(const s of sides)q.foot(side(s),{x:s*.7*k,yaw:-s*10*k})
}
// Sitting with the legs stretched out.
function sit(q,k){
 // The rump goes down in an arc, which keeps the hooves above the floor while the legs swing out.
 q.move('body',0,-6.2*k+8*k*(1-k),k)
 q.turn('body',-6*k);q.turn('head',20*k);q.move('head',0,0,-.6*k)
 arms(q,(s,a,f)=>{q.turn(a,-24*k,0,-s*6*k);q.turn(f,-48*k,0,s*14*k)})
 q.turn('tail',20*k,40*k);q.turn('tip',-4*k,46*k)
 for(const s of sides){
  q.foot(side(s),{free:k})
  q.turn(at('thigh',s),-80*k-70*k*(1-k),0,-s*10*k);q.turn(at('shin',s),2*k);q.turn(at('hoof',s),-4*k)
  q.move(at('thigh',s),0,2*k,-1*k)
 }
}
const motion={
 idle(q){
  const u=q.u,t=q.t,look=q.key([[0,0],[1.2,0],[1.45,1],[2,1],[2.25,-1],[2.8,-1],[3.1,0]])
  stance(q)
  q.move('body',.25*wave(u),-.16*(1-cos(4*PI*u)),0)
  q.turn('body',.8*wave(u,-.1,2))
  q.turn('head',1.4*wave(u,-.2,2),19*look,5*look)
  arms(q,(s,a,f)=>{q.turn(a,3*wave(u,.1*s,2)-3*wave(0,.1*s),0,-s*1.6*(1-cos(4*PI*u)));q.turn(f,-5*(1-cos(4*PI*u))/2)})
  q.turn('tail',0,12*wave(u,0,2));q.turn('tip',0,14*wave(u,-.12,2)-14*wave(0,-.12))
  blink(q,.6,1.33,2.12,3.5)
 },
 walk(q){
  const u=q.u
  stance(q)
  // A swagger: the shoulders roll and the fists swing.
  q.move('body',.8*wave(u),-.4-.4*cos(4*PI*(u-.05)),0)
  q.turn('body',2,6*wave(u,.02),4*wave(u))
  q.turn('head',1.5*wave(u,.3,2),-5*wave(u,.02),-4*wave(u))
  arms(q,(s,a,f)=>{q.turn(a,26*s*wave(u,.27));q.turn(f,-10+8*s*wave(u,.2))})
  q.turn('tail',0,-12*wave(u));q.turn('tip',0,-12*wave(u,-.12))
  for(const s of sides)q.foot(side(s),step(u,{at:s>0?0:.5,duty:.58,stride:5.2,lift:2,heel:14,curl:12,toe:10}))
 },
 run(q){
  const u=q.u
  stance(q)
  q.move('body',0,-.6-.7*cos(4*PI*(u-.03)),0)
  q.turn('body',17,5*wave(u,.02),2.5*wave(u))
  q.turn('head',-12+2*wave(u,.2,2),-5*wave(u,.02))
  // Fists stretched out behind, like a child playing airplane.
  arms(q,(s,a,f)=>{q.turn(a,58+6*wave(u,.1*s,2),0,-s*14);q.turn(f,8)})
  q.turn('tail',8+5*wave(u,.1,2),6*wave(u))
  for(const s of sides)q.foot(side(s),step(u,{at:s>0?0:.5,duty:.42,stride:6,lift:2.8,heel:18,curl:14,toe:8}))
 },
 attack(q){
  const t=q.t,S=q.strike,crouch=q.key([[0,0],[.2,1],[.34,0]]),air=t>.3&&t<S?sin(PI*(t-.3)/(S-.3)):0,up=q.key([[0,0],[.12,.1],[.34,1],[.4,1],[S,0,'in']]),down=q.key([[0,0],[.4,0],[S,1,'in'],[.95,1],[1.25,0]]),shock=ring(t,S,4,8)
  stance(q)
  q.move('body',0,-1.8*crouch+6*air-2.4*down+.4*shock,-1.6*down)
  q.turn('body',8*crouch-12*up+22*down)
  q.turn('head',-6*crouch+6*up-14*down+2*shock)
  arms(q,(s,a,f)=>{q.turn(a,20*crouch-128*up-48*down,0,s*(12*up+14*down));q.turn(f,-20*up-4*down)})
  q.turn('tail',10*up-14*down)
  for(const s of sides)q.foot(side(s),{y:5.4*air,x:s*.8*down,pitch:14*air,z:.8*down})
  lids(q,hold(t,S-.05,S,S+.1,S+.2))
 },
 settle(q){
  const t=q.t,k=q.key([[0,0],[.35,.04],[.85,1,'in'],[1.5,1]]),bump=ring(t,.85,3,7)
  stance(q,1-smooth(t/.8));sit(q,k)
  q.turn('head',-12*hold(t,.6,.8,.9,1.35)+3*bump,16*hold(t,.05,.2,.35,.6))
  q.move('body',0,.4*Math.abs(bump),0)
  q.clear(['body','hoof_left','hoof_right'])
  lids(q,smooth((t-1)/.35))
 },
 sleep(q){
  const u=q.u,b=(1-cos(4*PI*u))/2,nod=q.key([[0,0],[2.4,0],[3,1],[3.2,.1],[3.6,0]])
  sit(q,1);stance(q,0)
  q.turn('body',-1.5*b);q.turn('head',2.5*b+8*nod)
  arms(q,(s,a)=>q.turn(a,0,0,-s*2*b))
  q.clear(['body','hoof_left','hoof_right'])
  lids(q,1)
 },
 wake(q){
  const t=q.t,k=q.key([[0,1],[.4,1],[.9,-.02],[1.5,0]]),stamp=i=>beat(t,.98+i*.17,.09)
  stance(q,smooth((t-.4)/.45));sit(q,k)
  q.turn('head',-26*hold(t,.12,.24,.3,.7),14*sin(2*PI*3*(t-.24))*hold(t,.22,.28,.34,.5))
  arms(q,(s,a)=>q.turn(a,16*hold(t,.35,.5,.6,.9)))
  const tuck=1.5*hold(t,.42,.52,.62,.85)
  q.foot('left',{y:tuck+1.8*(stamp(0)+stamp(2))});q.foot('right',{y:tuck+1.8*stamp(1)})
  q.turn('body',0,0,-3*(stamp(0)+stamp(2)-stamp(1)))
  if(k>.02)q.clear(['body','hoof_left','hoof_right'])
  lids(q,1-smooth((t-.1)/.1))
 },
 hit(q){
  const k=q.key([[0,0],[.08,1,'out'],[.18,.8],[.45,0]])
  stance(q)
  q.move('body',0,-.8*k,1.4*k)
  q.turn('body',-10*k,-8*k,0);q.turn('head',-8*k,14*k,9*k)
  arms(q,(s,a,f)=>{q.turn(a,-34*k,0,-s*24*k);q.turn(f,-30*k)})
  lids(q,q.t>.02&&q.t<.32?1:0)
 },
 death(q){
  const t=q.t,reel=q.key([[0,0],[.16,1,'out'],[.5,.3]]),fall=q.key([[0,0],[.4,0],[.95,1,'in']]),free=smooth((t-.45)/.25),flop=ring(t,.95,2.6,5),limp=smooth((t-.95)/.5)
  q.still=smooth((t-.7)/.3)
  stance(q,1-fall)
  q.turn('body',-12*reel*(1-fall)-86*fall+4*flop,34*smooth((t-.05)/.6)*(1-fall),0)
  q.turn('head',-10*reel*(1-fall)+4*fall,0,16*limp)
  arms(q,(s,a,f)=>{q.turn(a,-40*reel*(1-fall)-6*fall-10*flop,0,-s*(20*reel+48*fall));q.turn(f,-8*limp)})
  for(const s of sides){const n=side(s);q.foot(n,{free});q.turn(at('thigh',s),free*(-16-12*flop+8*limp),0,-s*10*free);q.turn(at('shin',s),free*18);q.turn(at('hoof',s),free*14)}
  q.turn('tail',-78*fall,0,16*fall);q.turn('tip',-26*fall,0,14*fall)
  q.rest(['body','head','arm_left','arm_right','fore_left','fore_right'],smooth((t-.45)/.4))
  lids(q,smooth((t-1.2)/.3))
 }
}
