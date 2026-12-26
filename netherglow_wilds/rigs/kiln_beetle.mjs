// The Kiln Beetle: a rhinoceros beetle with blackstone wing cases. They open like the doors of a kiln over a body
// of embers. A forked horn sweeps up from its head.
import {sides,side,wave,smooth,hold,beat,ring,step,lids,blink} from './kit.mjs'
import {colors,tone,hide,char,rock,crust,map} from './paints.mjs'
import {mane} from '../paint.mjs'
const {sin,cos,PI,abs}=Math
const plate=(base,seed,much=.12)=>crust(rock({base,seed}),hide({base:2.6,seed:seed+2}),f=>f.side===5?0:much,seed+4,3)
// Grooves run along the wing cases. Embers show in every second one.
const case_=f=>{
 if(f.side===5||f.side===(f.wx>0?0:2))return f.edge===0?colors.basalt[1]:tone(mane(),1.4+f.noise(3,2)*2)
 const line=f.side===4?f.i:f.wall&&f.side%2===0?f.y:f.i,k=f.k
 if(f.side===4&&f.k===0)return colors.basalt[4]
 if(f.side===4&&line%3===1&&k>1&&k<f.D-2)return f.noise(6,2)>.45?tone(mane(),1.6+f.noise(2,1)*1.6):colors.basalt[0]
 return plate(2.9,5)(f)
}
const face=['.......','k.....k','wyk.kyw','kk...kk','.kkkkk.']
const ember=f=>{const n=f.noise(4,2),line=f.wall?f.k:f.k;return line%3===2?tone(colors.char,1+n*2):tone(mane(),1.6+n*2.8)}
const row=[[-4,-4.8,-6],[1,1.4,2],[5,7,9]]
const legs=sides.flatMap(s=>[0,1,2].map(i=>side(s)+'_'+i)),of=n=>({s:n.startsWith('left')?1:-1,i:+n.at(-1)})
export default {
 id:'kiln_beetle',color:'#1a141b',overlay:'#e24716',size:{width:1.2,height:1},view:{span:56,center:9,yaw:.68,pitch:.42},
 story:'It eats charcoal and never quite finishes digesting it. When it gets too hot inside, it opens the wing cases and lets the heat out. Piglins roast mushrooms over it and leave before it closes them again.',
 words:{hit:'horn toss',fade:'The embers under the wing cases fade'},
 strike:.46,lengths:{idle:4.4,walk:.9,run:.55,attack:1.2,settle:1.4,sleep:4,wake:1.6,hit:.45,death:2.4},
 notes:{
  attack:'It ducks, runs the horn under its target and throws it up while the wing cases spring open.',
  settle:'It draws in the legs, lowers the horn and shuts the wing cases tight.',
  sleep:'A smooth black stone. The wing cases part a little with every breath.',
  wake:'The cases open wide and let a wave of heat out. Then the legs lift it off the ground.',
  death:'It flips onto its back, the legs paddle, slow down and fold.'},
 paints:{
  thorax:plate(3.1,9,.2),neck:char({base:2.2,seed:3}),
  head:map(plate(2.6,12,.1),{front:face}),
  horn:f=>f.wall&&f.j<2?tone(mane(),4.4-f.j*1.2+(f.noise(2,1)-.5)):rock({base:2.8,seed:7})(f),
  shaft:rock({base:2.5,seed:8}),
  core:ember,belly:char({base:2.6,seed:11}),
  wing:f=>(f.i+f.k*2)%5===0?colors.fire[1]:tone(mane(),3.4+(f.noise(5,2)-.5)*2.4),
  case_,
  thigh:rock({base:2.2,seed:13}),shin:f=>f.wall&&f.j<2?tone(colors.fire,1.5+f.noise(3,1)*1.6):char({base:2.6,seed:14})(f),
  lid:char({base:2.4,seed:4})
 },
 build(part){
  const body=part('body','root',[0,6,1])
  body(0,4.6,4,11,5,13,'core')
  body(0,3.6,3.6,9,2,12,'belly')
  const thorax=part('thorax','body',[0,7.4,-2.6])
  thorax(0,4.8,-5,13,7,5,'thorax')
  const head=part('head','thorax',[0,7,-7])
  head(0,4.6,-8.8,5,4,4,'neck')
  head(0,4,-11.6,7,5,4,'head')
  for(const s of sides)part('fx_lid_'+side(s),'head',[s*2.6,7,-13.6])(s*2.6,6,-13.3,2,1,1,'lid',{inflate:.25})
  // The horn: a shaft that rises in steps and a fork at the end.
  head(0,8.6,-12,3,3,3,'shaft')
  head(0,10.8,-13.8,3,3,4,'shaft')
  head(0,12.8,-16.4,2,3,3,'shaft')
  for(const s of sides)head(s*1.9,14.4,-17.8,2,4,2,'horn',{turn:[0,0,s*24]})
  for(const s of sides){
   const n=side(s)
   part('hind_'+n,'body',[s*1.6,9.8,-1.4])(s*3,9.7,5,5,1,12,'wing')
   part('case_'+n,'body',[s*2.6,10,-2.2])(s*3.05,5.6,4.4,6,6,14,'case_')
  }
  for(const n of legs){
   const {s,i}=of(n),[a,b,c]=row[i],hip=[s*4.4,5,a],knee=[s*9.4,8,b],tip=[s*12.4,.6,c]
   part('leg_'+n,'body',hip).bar(hip,knee,2,2,'thigh')
   part('shin_'+n,'leg_'+n,knee).bar([s*9.4,8.4,b],tip,2,2,'shin',{extra:0})
  }
 },
 legs:Object.fromEntries(legs.map(n=>{const {s,i}=of(n);return [n,{hip:'leg_'+n,knee:'shin_'+n,tip:[s*12.4,.1,row[i][2]],splay:true}]})),
 pace:{walk:{distance:4.6/.56,most:4},run:{distance:5.4/.5,most:8}},
 touch:[['case','body'],['case','case'],['hind','body'],['hind','case'],['hind','hind'],['thorax','body'],['head','thorax'],['leg','body'],['leg','thorax'],['shin','leg'],['case','thorax'],['hind','thorax'],['leg','case'],['head','body'],['hind','leg'],['hind','shin'],
  ...['settle','sleep','wake','death','attack'].flatMap(c=>[['shin','case',c],['shin','thorax',c],['shin','body',c],['shin','head',c],['shin','shin',c],['leg','leg',c],['leg','head',c]])],
 pose(q){motion[q.action](q)}
}
// Open the wing cases: outward and up from the front joint.
function doors(q,k,spread=k){for(const s of sides){q.turn('case_'+side(s),14*k,-s*30*k,-s*42*k);q.move('case_'+side(s),s*1*k,.6*k,0);q.turn('hind_'+side(s),12*spread,-s*24*spread,-s*10*spread)}}
function stance(q,k=1){q.turn('thorax',-3*k);q.turn('head',-3*k)}
function lie(q,k){
 q.move('body',0,-3.5*k,0);q.turn('head',5*k);q.move('head',0,.4*k,1.2*k)
 for(const n of legs){const {s,i}=of(n);q.foot(n,{x:-s*2.4*k,z:[1.4,0,-1.2][i]*k})}
}
const gait=(q,o)=>{for(const n of legs){const {s,i}=of(n);q.foot(n,step(q.u,{at:(i%2===0)===(s>0)?0:.5,heel:0,curl:0,toe:0,...o}))}}
const motion={
 idle(q){
  const u=q.u,t=q.t,vent=hold(t,1.8,2.3,3,3.6),look=hold(t,.5,.8,1.2,1.6)
  stance(q)
  q.move('body',.2*wave(u),.18*(1-cos(4*PI*u)),0)
  doors(q,.05*(1-cos(4*PI*u))+.42*vent)
  q.turn('thorax',1*wave(u,0,2))
  q.turn('head',1.6*wave(u,-.1,2)-1.6*wave(0,-.1)-3*vent,-13*look,3*look)
  blink(q,.6,1.4,3.8)
 },
 walk(q){
  const u=q.u
  stance(q)
  q.move('body',.3*wave(u),.15-.25*cos(4*PI*u),0)
  q.turn('body',.6*wave(u,.1,2),2.5*wave(u,.1),1.8*wave(u,.2))
  q.turn('thorax',0,-2*wave(u,.1));q.turn('head',2*wave(u,.3,2),-3*wave(u,.05))
  doors(q,.05+.03*wave(u,.2,2))
  gait(q,{duty:.56,stride:4.6,lift:2.2})
 },
 run(q){
  const u=q.u
  stance(q)
  q.move('body',0,.4-.4*cos(4*PI*u),0)
  q.turn('body',-3,2.5*wave(u,.1),2*wave(u,.2))
  q.turn('head',13+3*wave(u,.2,2))
  // The cases stand open and the wings buzz.
  doors(q,.55+.03*wave(u,.1,2),.6)
  for(const s of sides)q.turn('hind_'+side(s),0,0,-s*(12+10*wave(u,0,5)))
  gait(q,{duty:.5,stride:5.4,lift:2.8})
 },
 attack(q){
  const t=q.t,S=q.strike,duck=q.key([[0,0],[.28,1],[.38,1],[S,0]]),toss=q.key([[0,0],[.36,0],[S+.02,1,'in'],[.78,.85],[1.15,0]]),shock=ring(t,S,4,8)
  stance(q)
  q.move('body',0,-.3*duck+.7*toss,1.4*duck-3.4*toss)
  q.turn('body',7*duck-11*toss+1*shock);q.turn('thorax',7*duck-9*toss);q.turn('head',12*duck-26*toss)
  doors(q,.9*q.key([[0,0],[S-.12,0],[S+.05,1,'out'],[.8,1],[1.1,0]]))
  for(const s of sides)q.turn('hind_'+side(s),0,0,-s*14*abs(sin(2*PI*8*t))*hold(t,S,S+.08,.8,.95))
 },
 settle(q){
  const t=q.t,k=q.key([[0,0],[.1,0],[1,1.03],[1.4,1]])
  stance(q,1-smooth(k));lie(q,k)
  doors(q,.4*hold(t,.1,.35,.6,1))
  lids(q,smooth((t-.8)/.3))
  legs.forEach((n,i)=>q.foot(n,{y:1.1*beat(t,.35+.09*i,.14)}))
 },
 sleep(q){
  const b=(1-cos(4*PI*q.u))/2
  lie(q,1);stance(q,0)
  doors(q,.1*b);q.turn('head',-1.5*b)
  lids(q,1)
 },
 wake(q){
  const t=q.t,k=q.key([[0,1],[.6,1],[1.15,-.04],[1.6,0]])
  stance(q,1-smooth(k));lie(q,k)
  doors(q,.85*hold(t,.1,.45,.75,1.3))
  q.turn('head',-9*hold(t,.2,.45,.6,1))
  lids(q,1-smooth((t-.08)/.15))
  legs.forEach((n,i)=>q.foot(n,{y:1.1*beat(t,.65+.08*i,.14)}))
 },
 hit(q){
  const k=q.key([[0,0],[.08,1,'out'],[.18,.8],[.45,0]])
  stance(q)
  q.move('body',0,-1.1*k,1.3*k);q.turn('body',-4*k,0,4*k)
  q.turn('head',12*k,-9*k);doors(q,.22*k)
  lids(q,q.t>.02&&q.t<.32?1:0)
 },
 death(q){
  const t=q.t,hop=t<.2||t>.85?0:sin(PI*(t-.2)/.65),roll=q.key([[0,0],[.2,0],[.85,1,'linear']]),free=smooth((t-.2)/.15),paddle=hold(t,.6,.8,1.1,1.8),curl=smooth((t-1.2)/.8),rock_=ring(t,.85,1.6,2.4)
  stance(q,1-roll)
  q.move('body',0,8*hop,0)
  q.turn('body',0,0,-180*roll+7*rock_)
  doors(q,.3*hop+.1*roll)
  legs.forEach((n,j)=>{const {s,i}=of(n);q.foot(n,{free});q.turn('leg_'+n,0,16*paddle*sin(2*PI*2.6*t+j*1.3),s*(8*free*(1-curl)+20*curl));q.turn('shin_'+n,0,0,-s*(44*curl))})
  q.turn('head',50*roll)
  lids(q,smooth((t-1.3)/.3))
  q.rest(['body','thorax','case_left','case_right','head'],smooth((t-.72)/.14))
 }
}
