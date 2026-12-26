// The Ashcrest Strutter: a long-necked ground bird. It carries a comb of fire and spreads a fan of burning tail plumes.
import {sides,side,wave,smooth,hold,beat,ring,step,lids,blink} from './kit.mjs'
import {colors,tone,hide,char,rock,map} from './paints.mjs'
import {mane} from '../paint.mjs'
const {sin,cos,PI}=Math
const face=[
 '......',
 '.k..k.',
 'wk..kw',
 'kk..kk',
 '......']
const cheek=['......','.kkk..','kywk..','.kk...','......']
// Scaled feathers: arcs of three texels, dark at the root.
const plumage=(base,seed)=>f=>{
 const y=f.wall?f.y:f.k,x=(f.wall?f.around:f.i)+(Math.floor(y/2)&1)*2
 return tone(f.wall?colors.flank:colors.hide,base+(y%2?-.9:.5)+(x%4===3?-1.2:0)+(f.noise(seed,2)-.5)*1.5-(f.side===5?1.2:0))
}
const lick=f=>tone(mane(),5.2-f.j*.85+(f.noise(4,1)-.5)*1.4)
// A tail plume: charcoal shaft, fire toward the end and one glowing eye.
const plume=f=>{
 const j=f.side===4?0:f.side===5?f.H-1:f.j
 if(f.W>2&&f.side%2&&f.wall){
  if(f.x===1&&j===3)return colors.stone[4]
  if(Math.abs(f.x-1)+Math.abs(j-3)===1)return colors.char[1]
 }
 if(j>7)return tone(colors.char,1.6+f.noise(3,1)*1.6)
 return tone(mane(),4.9-j*.55+(f.noise(6,1)-.5)*1.5)
}
const fan=[-58,-29,0,29,58]
export default {
 id:'ashcrest_strutter',color:'#8f1236',overlay:'#ff8f3c',size:{width:.8,height:1.7},view:{span:58,center:14,yaw:.72,pitch:.28},
 story:'It cannot fly, but it has never admitted that. It walks its ridge from end to end every day and spreads its tail at anything that looks impressed. Anything that does not look impressed gets pecked.',
 words:{hit:'peck',fade:'The comb and the tail plumes fade'},
 strike:.44,lengths:{idle:4.4,walk:1.05,run:.6,attack:1.15,settle:1.5,sleep:4,wake:1.5,hit:.45,death:2.3},
 notes:{
  attack:'It spreads the tail, draws the neck back like a spring and hammers the beak down.',
  settle:'It folds the legs, sits down on them, closes the fan and tucks the head back over the wing.',
  sleep:'It sits like a hen on a nest. The plumes are dark.',
  wake:'The head comes up, it stands, shakes and the fan flares open.',
  death:'It staggers with a stretched neck, tips over onto its side and the plumes sink.'},
 paints:{
  body:plumage(2.7,3),breast:map(plumage(3.3,6),{front:['.......','..p.p..','...y...','.......','...q...','.......','.......']}),
  neck:plumage(2.9,8),
  head:map(hide({base:3,seed:4,top:colors.brow}),{front:face,side:cheek}),
  beak:map(rock({base:2.2,seed:5}),{front:['BBB','nnn'],top:['.B.','.B.','.B.','bBb']}),
  jaw:rock({base:1.4,seed:7}),wattle:f=>tone(mane(),1.6+f.j*.9+(f.noise(2,1)-.5)),
  lick,plume,
  wing:f=>f.wall&&f.j>f.H-3?tone(f.j===f.H-1?colors.char:colors.flank,1.4+(f.k%3===2?-1:.6)):plumage(2.2,11)(f),
  thigh:plumage(2.4,9),shin:char({base:3,seed:3}),
  foot:map(char({base:2,seed:6}),{front:['fkf'],top:['ckc','kkk']}),
  lid:hide({base:2.6,seed:9,top:colors.brow})
 },
 build(part){
  const body=part('body','root',[0,12,1])
  body(0,9.2,1.4,8,8,11,'body')
  body(0,8.6,-4,7,7,4,'breast')
  const neck=part('neck','body',[0,14,-4])
  neck(0,12.6,-5,4,10,4,'neck')
  const head=part('head','neck',[0,21.6,-5])
  head(0,20.8,-6,6,5,6,'head')
  head(0,22,-10.6,3,2,4,'beak')
  part('jaw','head',[0,22,-8.6])(0,21,-10.2,2,1,4,'jaw')
  head(0,18.4,-8.4,2,3,1,'wattle')
  for(const [x,z,h] of [[.4,-8,4],[-.4,-6,6],[.4,-4,5]])head(x,25.4,z,1,h,2,'lick')
  for(const s of sides){
   const n=side(s)
   part('fx_lid_'+n,'head',[s*2.6,24,-8.6])(s*2.6,22.6,-7.5,1,2,3,'lid',{inflate:.3})
   part('wing_'+n,'body',[s*4,16,-2])(s*4.7,9.9,1.4,1,6,9,'wing')
  }
  // The fan starts at one point over the rump. Each plume stands a little behind the last one.
  const tail=part('tail','body',[0,14,6])
  tail(0,12.4,7,4,3,3,'body')
  fan.forEach((a,i)=>part('plume_'+i,'tail',[0,14,7])(0,14.6,7.2+.6*Math.abs(i-2),3,13,1,'plume',{turn:[0,0,a],about:[0,14,7.2]}))
  for(const s of sides){
   const n=side(s),x=s*2.4
   part('thigh_'+n,'body',[x,10.4,.6])(x,6,1.2,3,5,4,'thigh')
   part('shin_'+n,'thigh_'+n,[x,6.4,2.4]).bar([x,6.8,2.5],[x,1,.6],2,2,'shin',{extra:0})
   part('foot_'+n,'shin_'+n,[x,1,.6])(x,0,-.8,3,1,6,'foot')
  }
 },
 legs:Object.fromEntries(sides.map(s=>[side(s),{hip:'thigh_'+side(s),knee:'shin_'+side(s),foot:'foot_'+side(s),bend:-1}])),
 pace:{walk:{distance:7.6/.6,most:4},run:{distance:9/.42,most:9}},
 touch:[['thigh','body'],['shin','thigh'],['foot','shin'],['wing','body'],['neck','body'],['head','neck'],['plume','plume'],['plume','tail'],['tail','body'],['wing','thigh'],['wing','shin','run'],['wing','shin','run>hit'],['wing','shin','run>death'],['jaw','head'],['plume','body'],
  ...['settle','sleep','wake','death'].flatMap(c=>[['shin','body',c],['foot','body',c],['foot','thigh',c],['head','body',c],['head','wing',c],['neck','wing',c],['shin','wing',c],['foot','wing',c],['jaw','body',c],['jaw','neck',c],['jaw','wing',c],['foot','foot',c],['plume','wing',c],['shin','shin',c],['head','plume',c]])],
 pose(q){motion[q.action](q)}
}
// open 1 spreads the plumes, 0 folds them into one stack.
function tail(q,open,lean){q.turn('tail',lean);fan.forEach((a,i)=>q.turn('plume_'+i,0,0,-a*(1-open)))}
function stance(q,open=1,lean=-24){tail(q,open,lean);q.turn('body',-5);q.turn('neck',7);q.turn('head',-2)}
const wings=(q,x,z)=>{for(const s of sides)q.turn('wing_'+side(s),x,0,s*z)}
function lie(q,k){
 q.move('body',0,-8*k,0)
 q.turn('neck',-28*k,0,0);q.turn('head',24*k,0,0)
 q.move('neck',0,-1.5*k,1.5*k)
 for(const s of sides){q.foot(side(s),{z:-1.6*k});q.move('thigh_'+side(s),0,2.4*k,0)}
}
const motion={
 idle(q){
  const u=q.u,t=q.t,look=q.key([[0,0],[.9,0],[1.05,1],[1.9,1],[2.05,-1],[2.9,-1],[3.05,0]]),show=hold(t,3,3.3,3.8,4.2)
  stance(q)
  q.move('body',.15*wave(u),-.1*(1-cos(4*PI*u)),0)
  q.turn('neck',1.6*wave(u,0,2),0)
  q.turn('head',-2*Math.abs(look),24*look,7*look)
  q.turn('tail',-4*show+1.5*wave(u,.2,2))
  fan.forEach((a,i)=>q.turn('plume_'+i,0,0,1.6*wave(u,i*.12,2)-1.6*wave(0,i*.12)+2.4*show*sin(2*PI*7*t+i)*.6))
  wings(q,0,2*show)
  blink(q,.97,1.98,2.97)
 },
 walk(q){
  const u=q.u
  stance(q,.8,-10)
  q.move('body',.5*wave(u),-.5-.35*cos(4*PI*(u-.05)),0)
  q.turn('body',0,2.5*wave(u,.05),2.4*wave(u))
  // The head stays in place while the body passes under it, then jerks ahead: twice per cycle.
  const p=(2*u+.15)%1,bob=p<.7?p/.7:1-smooth((p-.7)/.3)
  q.move('neck',0,0,.6*bob)
  q.turn('neck',12*(.5-bob),-1.5*wave(u,.05));q.turn('head',-12*(.5-bob),0,-2*wave(u))
  q.turn('tail',3*wave(u,.2,2),0,4*wave(u,.1))
  for(const s of sides)q.foot(side(s),{x:-s*.7,...step(u,{at:s>0?0:.5,duty:.6,stride:7.6,lift:2.6,heel:22,curl:26,toe:12})})
 },
 run(q){
  const u=q.u
  stance(q,.25,18)
  q.move('body',0,-1.3-.7*cos(4*PI*(u-.03)),0)
  q.turn('body',14,2*wave(u),2.5*wave(u,.05))
  q.turn('neck',14+4*wave(u,.1,2));q.turn('head',-26-3*wave(u,.1,2))
  q.turn('tail',-12+4*wave(u,.2,2))
  wings(q,-4,14+9*wave(u,.1,2))
  for(const s of sides)q.foot(side(s),{x:-s*.8,...step(u,{at:s>0?0:.5,duty:.42,stride:9,lift:4,heel:26,curl:24,toe:10})})
 },
 attack(q){
  const t=q.t,S=q.strike,back=q.key([[0,0],[.28,1],[.34,1.05],[S,0,'in']]),peck=q.key([[0,0],[.32,0],[S,1,'in'],[S+.08,.9],[1.05,0]]),gape=hold(t,.15,.32,S-.02,S+.03),flare=hold(t,.05,.3,.7,1.1)
  stance(q)
  q.move('body',0,-.6*back-.8*peck,1.6*back-2*peck)
  q.turn('body',-8*back+17*peck)
  q.turn('neck',-20*back+27*peck);q.turn('head',22*back-6*peck)
  q.turn('jaw',22*gape)
  q.turn('tail',-10*flare)
  wings(q,0,26*flare)
  for(const s of sides)q.foot(side(s))
  lids(q,hold(t,S-.05,S,S+.06,S+.16))
 },
 settle(q){
  const t=q.t,k=q.key([[0,0],[.1,0],[1,1.03],[1.5,1]]),e=smooth(k)
  stance(q,1-e,-24-36*e);lie(q,k)
  q.turn('head',0,-14*hold(t,.1,.25,.4,.7))
  wings(q,0,12*hold(t,.3,.5,.7,1))
  lids(q,smooth((t-1)/.35))
 },
 sleep(q){
  const b=(1-cos(4*PI*q.u))/2
  stance(q,0,-60);lie(q,1)
  q.move('body',0,.45*b,0);q.turn('neck',2*b);wings(q,0,4*b)
  lids(q,1)
 },
 wake(q){
  const t=q.t,k=q.key([[0,1],[.3,1],[.95,-.03],[1.5,0]]),e=smooth(k),shake=sin(2*PI*6*(t-.9))*hold(t,.88,.95,1.1,1.35),open=q.key([[0,0],[.85,0],[1.1,1.12],[1.5,1]])
  stance(q,open,-24-36*e);lie(q,k)
  q.turn('neck',20*hold(t,.1,.35,.4,.9));q.turn('head',-20*hold(t,.1,.35,.4,.9),8*shake)
  q.turn('body',0,3*shake,4*shake);wings(q,0,14*hold(t,.85,.95,1.1,1.4))
  lids(q,1-smooth((t-.1)/.2))
 },
 hit(q){
  const k=q.key([[0,0],[.08,1,'out'],[.18,.8],[.45,0]])
  stance(q,1)
  q.move('body',0,-.7*k,1.4*k)
  q.turn('body',-8*k,0,4*k)
  q.turn('neck',-14*k,8*k);q.turn('head',-8*k,14*k,8*k);q.turn('jaw',22*k)
  q.turn('tail',14*k);wings(q,0,34*k)
  lids(q,q.t>.02&&q.t<.32?1:0)
 },
 death(q){
  const t=q.t,reel=q.key([[0,0],[.18,1,'out'],[.6,0]]),roll=q.key([[0,0],[.45,0],[1.05,1,'in']]),free=smooth((t-.5)/.3),knock=ring(t,1.05,3,7),limp=smooth((t-1)/.6)
  q.still=1
  stance(q,1-.7*roll,-24+20*roll)
  q.move('body',-3*roll,-1*reel,0)
  q.turn('body',-9*reel*(1-roll)+5*roll,0,-86*roll+4*knock)
  q.turn('neck',-22*reel+10*limp,0,14*roll);q.turn('head',-12*reel+14*limp,0,8*roll);q.turn('jaw',24*reel+12*limp)
  wings(q,0,30*reel);q.turn('wing_left',0,0,14*roll)
  for(const s of sides){const n=side(s);q.foot(n,{free});q.turn('thigh_'+n,free*(s>0?-24:12));q.turn('shin_'+n,free*(s>0?-20:-34));q.turn('foot_'+n,free*40)}
  q.rest(['body','neck','head'],smooth((t-.5)/.45))
  lids(q,smooth((t-1.3)/.3))
 }
}
