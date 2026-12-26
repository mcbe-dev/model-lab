// The Emberhorn Ram: a stocky ram in a coat of netherrack clumps. Two heavy blackstone horns curl around its cheeks and
// glow through every groove, hottest at the tips.
import {sides,side,wave,smooth,hold,beat,ring,step,gaits,lids,blink} from './kit.mjs'
import {colors,tone,hide,char,rock,map} from './paints.mjs'
import {mane} from '../paint.mjs'
const {sin,cos,PI}=Math
const face=[
 '.......',
 'n.....n',
 'kk...kk',
 'wyk.kyw',
 'kk...kk',
 '.......',
 '.......']
const cheek=['.......','.......','kk.....','yk.....','k......','.......','.......']
const back=[
 '...........',
 '...wy......',
 '..pyp..q...',
 '....q.yw...',
 '......yp...']
// Clumps of wool: rows of rounded tufts, each dark below and bright on top.
const wool=({base=2.7,seed=1}={})=>f=>{
 const row=Math.floor((f.wall?f.y:f.k)/3),n=((f.wall?f.around:f.i)+row*2)%4,y=(f.wall?f.y:f.k)%3
 const shade=(y===2?-1.5:y===0?.7:0)+(n===3?-1.1:0)+(f.noise(seed,2)-.5)*1.4
 return tone(f.wall?colors.flank:colors.hide,base+shade-(f.side===5?1.3:0))
}
// Glowing grooves run around the horn. heat turns them up toward the tip.
const horn=heat=>f=>{
 const n=(f.wall?f.j+f.k:f.k+2)%5,k=f.noise(5,2)
 if(n===0||heat>.5&&n===1)return tone(mane(),(n?.4:1.4)+heat*1.6+k*1.4)
 return tone(colors.basalt,[0,1.4,2.4,3.2,2.2][n]+(f.noise(6,1)-.5)*.9+(f.side===4?.8:f.side===5?-1:0))
}
const at=(name,s)=>name+'_'+side(s),legs=['front_left','front_right','rear_left','rear_right']
export default {
 id:'emberhorn_ram',color:'#7d0e1c',overlay:'#ff6a24',size:{width:1,height:1.35},view:{span:54,center:12,yaw:.66,pitch:.32},
 story:'The horns grow around a vein of lava and get heavier every year. Two rams that meet on a ledge knock heads until one of them glows brighter. Travelers make a good substitute.',
 words:{hit:'headbutt',fade:'The grooves of the horns fade'},
 strike:.52,lengths:{idle:4,walk:.95,run:.55,attack:1.25,settle:1.5,sleep:4,wake:1.4,hit:.45,death:2.2},
 notes:{
  attack:'It scrapes the ground with a hoof, tucks the chin in and rams forward with both horns.',
  settle:'It kneels in front, drops the rump and rests its heavy head on the ground while the horns cool.',
  sleep:'It lies like a clump of netherrack between two dark coils.',
  wake:'It lifts the head first, pushes up the rump and shakes the horns until they glow.',
  death:'The front legs buckle, it rolls onto its side and the horns go dark.'},
 paints:{
  wool:map(wool({seed:3}),{top:back.map(r=>r.slice(0,10))}),cape:map(wool({base:3.1,seed:8}),{top:back}),
  neck:wool({base:1.8,seed:5}),
  head:map(hide({base:2.7,seed:4,top:colors.brow}),{front:face,side:cheek}),
  muzzle:map(char({base:2.6,seed:6}),{front:['.....','k...k','.....','KkkkK']}),
  plate:map(rock({base:2.9,seed:2}),{front:['..B.B..B','.oB.Bbo.','n.oonoon']}),
  horn:horn(.1),curl:horn(.6),tip:f=>tone(mane(),4.8-f.k*.7+(f.noise(3,1)-.5)*1.6),
  leg:hide({base:2.3,seed:7}),shank:char({base:2.4,seed:2}),
  hoof:map(rock({base:1.6,seed:3}),{front:['nb.n','ofoo']}),
  tail:wool({base:2.4,seed:9}),
  lid:f=>tone(colors.char,2.4+(f.noise(2,1)>.6?.8:0))
 },
 build(part){
  const body=part('body','root',[0,13,1])
  body(0,8.4,1.6,10,9,13,'wool')
  const chest=part('chest','body',[0,13,0])
  chest(0,9.2,-2.2,11,10,7,'cape')
  const head=part('head','chest',[0,15,-6])
  head(0,10.6,-7.4,6,7,5,'neck')
  head(0,11.4,-13,7,7,7,'head')
  head(0,11.8,-17.6,5,4,3,'muzzle')
  head(0,17.7,-13.4,8,3,5,'plate')
  // Each horn runs back from the brow, down behind the cheek and forward again to a white-hot tip.
  for(const s of sides){
   head(s*5.4,16.2,-11.6,4,5,6,'horn')
   head(s*6.3,11.4,-8,4,8,4,'horn')
   head(s*6.7,8.7,-11.4,4,4,5,'curl')
   head(s*7,9.5,-14.8,3,3,4,'tip')
   part('fx_lid_'+side(s),'head',[s*2.6,15.4,-16.2])(s*2.6,14.4,-16,2,1,1,'lid',{inflate:.25})
  }
  part('tail','body',[0,16,8])(0,12.4,8.8,3,5,3,'tail')
  for(const s of sides){
   const n=side(s),x=s*3.4
   for(const [upper,lower,foot,home,z,lean] of [['arm_','fore_','hoof_','chest',-3.4,-.3],['thigh_','shin_','hind_','body',6,.4]]){
    part(upper+n,home,[x,9.6,z])(x,5.4,z,4,5,4,'leg')
    part(lower+n,upper+n,[x,5.6,z+lean])(x,1.5,z,3,5,3,'shank')
    part(foot+n,lower+n,[x,2,z])(x,0,z-.2,4,2,4,'hoof')
   }
  }
 },
 legs:Object.fromEntries(sides.flatMap(s=>[
  ['front_'+side(s),{hip:at('arm',s),knee:at('fore',s),foot:at('hoof',s)}],
  ['rear_'+side(s),{hip:at('thigh',s),knee:at('shin',s),foot:at('hind',s)}]])),
 follow:[{bone:'tail',hz:4,damp:.3,limit:20}],
 pace:{walk:{distance:6.4/.62,most:3},run:{distance:7.6/.44,most:9}},
 // The legs fold into the thick coat, and the horns press into it when the head turns.
 touch:[['head','chest'],['arm','chest'],['thigh','body'],['head','body'],...['settle','sleep','wake','death'].flatMap(c=>['arm','fore','hoof','thigh','shin','hind'].flatMap(l=>[[l,'body',c],[l,'chest',c],[l,'head',c]])),['head','arm','attack'],['head','fore','attack'],['head','hoof','attack'],['hoof','hind','death'],['hoof','shin','death']],
 pose(q){motion[q.action](q)}
}
function stance(q,k=1){
 q.turn('head',4)
 q.turn('tail',8)
 for(const s of sides){q.foot(at('front',s),{x:s*.7*k,z:-.7*k});q.foot(at('rear',s),{x:s*.7*k,z:.8*k})}
}
function lie(q,k){
 q.move('body',0,-7*k,0)
 for(const s of sides){q.move(at('arm',s),0,2.2*k,0);q.move(at('thigh',s),0,2.4*k,0)}
 q.turn('head',5*k)
 q.move('head',0,.4*k,-1*k)
 for(const s of sides){q.foot(at('front',s),{x:s*1.6*k,z:-3.4*k});q.foot(at('rear',s),{x:s*2.2*k,z:-2.6*k})}
}
const motion={
 idle(q){
  const u=q.u,t=q.t,look=q.key([[0,0],[1.5,0],[2,1],[2.7,1],[3.2,0]])
  stance(q)
  q.move('body',.2*wave(u),-.14*(1-cos(4*PI*u)),0)
  q.turn('chest',.6*wave(u,-.2,2))
  q.turn('head',1*wave(u,-.1,2)-3*look,15*look,-4*look)
  q.turn('tail',0,0,16*sin(2*PI*4*(t-.6))*hold(t,.6,.75,1.1,1.3))
  blink(q,.6,1.7,3.4)
 },
 walk(q){
  const u=q.u
  stance(q,.4)
  q.move('body',.4*wave(u,.1),-1.1-.3*cos(4*PI*(u-.05)),0)
  q.turn('body',0,1.6*wave(u),1.6*wave(u,.1))
  q.turn('chest',.8*wave(u,.1,2),-2.5*wave(u))
  // The horns are heavy. The head nods with every step.
  q.turn('head',3*wave(u,.3,2),1.5*wave(u),-1.4*wave(u,.1))
  for(const n of legs)q.foot(n,step(u,{at:gaits.walk[n],duty:.62,stride:6.4,lift:1.8,heel:8,curl:10,toe:3,shift:n.startsWith('front')?-.5:.5}))
 },
 run(q){
  const u=q.u
  stance(q,.2)
  q.move('body',0,-2.1+.8*wave(u,-.05),0)
  q.turn('body',-4.5*wave(u,.12))
  q.turn('chest',4*wave(u,.02))
  q.turn('head',3+3*wave(u,.4));q.move('head',0,1,-.8)
  q.turn('tail',30)
  for(const n of legs){const front=n.startsWith('front');q.foot(n,step(u,{at:{rear_left:0,rear_right:.1,front_left:.45,front_right:.55}[n],duty:.44,stride:7.6,lift:2.4,heel:10,curl:10,toe:2,shift:front?-1.2:1}))}
 },
 attack(q){
  const t=q.t,S=q.strike,scrape=hold(t,.02,.12,.3,.42)*sin(2*PI*3.4*t),back=q.key([[0,0],[.34,1],[.46,1.1],[S,0,'in']]),ram=q.key([[0,0],[.45,0],[S,1,'in'],[.8,.9],[1.2,0]]),shock=ring(t,S,5,8)
  stance(q)
  q.move('body',0,-.9*back-1.5*ram,2.6*back-4.4*ram)
  q.turn('body',-3*back+3*ram)
  q.turn('chest',2*back)
  q.turn('head',16*back+20*ram+5*shock)
  q.turn('tail',30*ram)
  q.foot('front_left',{z:-1.4*scrape-2.6*ram,y:.7*hold(t,0,.1,.32,.42)*(1+scrape)/2+1.4*hold(t,.42,.5,.56,S+.02)+1.2*beat(t,.98,.14)})
  q.foot('front_right',{z:-2.6*ram,y:1.4*hold(t,.45,.53,.58,S+.02)+1.2*beat(t,1.04,.14)})
  for(const s of sides)q.foot(at('rear',s),{pitch:20*hold(t,.46,.6,.72,.95)})
  lids(q,hold(t,S-.05,S,S+.08,S+.18))
 },
 settle(q){
  const t=q.t,k=q.key([[0,0],[.2,.03],[1.15,1.02],[1.5,1]])
  stance(q,1-smooth(k));lie(q,k)
  q.turn('body',7*hold(t,.15,.45,.6,1))
  for(const s of sides){const d=s>0?0:.1;q.foot(at('front',s),{y:1*beat(t,.4+d,.2)});q.foot(at('rear',s),{y:1*beat(t,.7+d,.2)})}
  lids(q,smooth((t-1)/.35))
 },
 sleep(q){
  const b=(1-cos(4*PI*q.u))/2
  lie(q,1);stance(q,0)
  q.move('body',0,.3*b,0)
  q.turn('chest',-.8*b);q.turn('head',.8*b)
  q.turn('tail',0,0,8*beat(q.t,2.7,.2))
  lids(q,1)
 },
 wake(q){
  const t=q.t,k=q.key([[0,1],[.25,1],[1,-.01],[1.4,0]]),shake=sin(2*PI*4*(t-.85))*hold(t,.85,.95,1.05,1.3)
  stance(q,1-smooth(k));lie(q,k)
  q.turn('body',8*hold(t,.25,.5,.6,.9))
  q.turn('head',-14*hold(t,.1,.35,.5,.9),6*shake,12*shake)
  for(const s of sides){const d=s>0?0:.08;q.foot(at('rear',s),{y:1*beat(t,.5+d,.16)});q.foot(at('front',s),{y:1*beat(t,.75+d,.16)})}
  lids(q,1-smooth((t-.08)/.2))
 },
 hit(q){
  const k=q.key([[0,0],[.08,1,'out'],[.18,.8],[.45,0]])
  stance(q)
  q.move('body',0,-.6*k,1.3*k)
  q.turn('body',-3*k,0,3*k)
  q.turn('head',-10*k,-9*k,-9*k)
  q.turn('tail',35*k)
  lids(q,q.t>.02&&q.t<.32?1:0)
 },
 death(q){
  const t=q.t,reel=q.key([[0,0],[.14,1,'out'],[.4,0]]),fold=q.key([[0,0],[.15,.1],[.55,1,'in']]),roll=q.key([[0,0],[.45,0],[1,1,'in']]),knock=ring(t,1,2.8,7),free=smooth((t-.7)/.25)
  q.still=smooth((t-1)/.25)
  stance(q,1-roll)
  q.move('body',-6*roll,(-.6*reel-3*fold)*(1-roll),0)
  q.turn('body',(-4*reel+9*fold)*(1-roll),0,-88*roll+4*knock)
  q.turn('head',(-12*reel-6*fold)*(1-roll)+8*roll,0,3*roll)
  q.move('head',3.4*roll,0,0)
  for(const s of sides){
   const up=s>0?1:0
   for(const l of ['front','rear'])q.foot(at(l,s),{free})
   q.turn(at('arm',s),free*(up?20:-6),0,free*(up?4:-2));q.turn(at('fore',s),free*(up?24:14))
   q.turn(at('thigh',s),free*(up?-16:6),0,free*(up?4:-2));q.turn(at('shin',s),free*(up?-20:-10))
  }
  q.rest(['body','chest','head','arm_right','thigh_right'],smooth((t-.5)/.4))
  lids(q,smooth((t-1.2)/.3))
 }
}
