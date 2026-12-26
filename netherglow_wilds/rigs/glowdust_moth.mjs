// The Glowdust Moth: a fat, furry moth of ash and netherrack. Glowstone eyes stare from its ragged wings, and the
// edges of the wings never stop smoldering.
import {sides,side,wave,smooth,hold,beat,ring,lids,blink} from './kit.mjs'
import {colors,tone,hide,char,map} from './paints.mjs'
import {mane} from '../paint.mjs'
const {sin,cos,PI,abs,hypot}=Math
// Fur in short tufts, dark at the root.
const fur=(base,seed,list=colors.char)=>f=>{
 const y=f.wall?f.y:f.k,x=f.wall?f.around:f.i
 return tone(list,base+((y+(x&1))%3===2?-1.1:.5)+(f.noise(seed,2)-.5)*1.6-(f.side===5?.8:0))
}
// Both faces of a wing carry the same drawing. u runs from the body to the tip, v from the front edge to the rear.
const wing=(eye,seed,ragged)=>f=>{
 const u=f.wx>=0?f.i:f.W-1-f.i,v=f.k,[a,b,r]=eye,d=hypot(u-a,v-b),out=Math.min(f.W-1-u,f.D-1-v,v+(u>2?0:9)),n=f.noise(seed,1)
 if(f.wall)return u>f.W-3||v>f.D-3?tone(mane(),2+n*2):colors.char[2]
 // Bites along the outer and the rear edge.
 if(out===0&&(u+v)%4<2&&(u===f.W-1||v===f.D-1))return 0
 if(d<r*.34)return colors.char[0]
 if(d<r*.7)return tone(colors.stone,4.6-d*.4+n*.6)
 if(d<r)return tone(colors.stone,1+n)
 if(d<r+1.1)return colors.char[1]
 if(out<1.5)return tone(mane(),3.4+n*1.6-out)
 if(out<2.5)return n>.5?mane()[1]:colors.char[1]
 // Veins fan out from the shoulder.
 if(abs((v-1)/(u+1.5)*3%1)<.22&&u>1)return tone(colors.flank,1+n)
 return hide({base:f.side===5?2:2.9,seed,top:v<3?colors.brow:colors.hide})(f)
}
const at=(name,s)=>name+'_'+side(s)
const specks=[[-7,1,-2],[6,-1,-4],[-3,2,3],[8,0,3],[1,3,-6],[-9,0,4]]
export default {
 id:'glowdust_moth',color:'#32141a',overlay:'#fff07a',size:{width:1,height:.9},view:{span:58,center:13,yaw:.5,pitch:.5},
 story:'It eats glowstone and leaves the ceiling of the Nether full of holes. The eyes on its wings are there to scare off ghasts. It works on everybody else as well, until they notice how soft it looks.',
 words:{hit:'dust burst',fade:'The smoldering edges of the wings fade'},
 strike:.5,lengths:{idle:2.4,walk:1.6,run:.8,attack:1.4,settle:1.8,sleep:4,wake:1.7,hit:.5,death:2.4},
 notes:{
  attack:'It rises, folds the wings high over its back and beats them down once. The gust is full of burning dust.',
  settle:'It flutters down, sits on the ground and folds the wings over its back like a roof.',
  sleep:'It looks like a dead leaf. The feelers twitch.',
  wake:'The wings shiver to get warm, spread out and carry it up.',
  death:'It loses the beat, spirals down and lands with spread wings.'},
 paints:{
  thorax:map(fur(3.6,3),{top:['.......','..ypy..','.y...y.','..qpq..']}),
  ruff:fur(4.2,6,colors.tooth.map((c,i)=>i<3?colors.char[i+2]:c)),
  tail:f=>f.k%3===2&&f.side!==5?tone(colors.stone,1.4+f.noise(4,1)*2):fur(3.2,8)(f),
  head:fur(3.4,5),eye:map(f=>tone(colors.stone,3.6+(f.noise(4,1)-.5)*2),{front:['yk','wk','yy'],side:['yyk','ywy','qyq']}),
  feeler:f=>f.k<2?tone(mane(),4-f.k):(f.k&1)?colors.char[3]:colors.char[1],
  comb:f=>(f.k&1)?colors.char[4]:colors.char[2],
  leg:f=>f.wall&&f.j>1?colors.char[1]:tone(colors.char,3+(f.noise(3,1)-.5)),
  fore:wing([8,6,3.4],4),hind:wing([5,5,2.6],9),
  dust:f=>tone(colors.stone,3+f.noise(2,1)*2),
  lid:fur(3,7)
 },
 ragged:['fore','hind'],
 build(part){
  const body=part('body','root',[0,11,0])
  body(0,8,.4,7,6,7,'thorax')
  body(0,8.6,-3.6,8,6,3,'ruff')
  for(const s of sides)for(const z of [-2.4,.4,2.8])body(s*2.4,5.4,z,1,3,1,'leg')
  const head=part('head','body',[0,11,-4.6])
  head(0,8.9,-6.8,5,5,4,'head')
  for(const s of sides){
   head(s*2.7,9.8,-7.4,2,3,3,'eye')
   part(at('fx_lid',s),'head',[s*2.7,12.8,-7.4])(s*2.7,9.8,-7.4,2,3,3,'lid',{inflate:.25})
   const f=part(at('feeler',s),'head',[s*1.4,13.4,-7.4])
   f(s*1.6,13.2,-11,1,1,8,'feeler');f(s*1.6,12.7,-10.6,3,1,5,'comb')
  }
  const tail=part('tail','body',[0,11,3.6])
  tail(0,8.3,6.2,6,5,6,'tail')
  part('tip','tail',[0,10.6,8.8])(0,8.7,10.8,4,4,5,'tail')
  // Hind wings lie half a unit below the fore wings.
  for(const s of sides){
   part(at('fore',s),'body',[s*2.6,13,-1.6])(s*10.2,12.6,-1.4,15,1,12,'fore',{turn:[0,s*14,0],about:[s*2.6,13,-1.6]})
   part(at('hind',s),'body',[s*2.6,12,2])(s*7.8,11.4,5,10,1,10,'hind',{turn:[0,-s*20,0],about:[s*2.6,12,2]})
  }
  specks.forEach(([x,y,z],i)=>part('fx_dust_'+i,'root',[x,9+y,z-7])(x,8.5+y,z-7,1,1,1,'dust'))
 },
 hover:5.1,pace:{},
 follow:[{bone:['feeler_left','feeler_right'],hz:3,damp:.35,limit:14}],
 touch:[['fore','body'],['hind','body'],['fore','hind'],['tail','body'],['tip','tail'],['head','body'],['feeler','head'],['fore','fore'],['hind','hind'],['fore','tail'],['hind','tail'],['hind','tip'],['fore','tip'],['fore','head'],['fore','feeler'],['feeler','feeler'],['feeler','body']],
 pose(q){motion[q.action](q)}
}
// One wing beat. a is the angle above the horizon, the hind wings follow a little later.
const flap=(q,a,b=a)=>{for(const s of sides){q.turn(at('fore',s),0,0,-s*a);q.turn(at('hind',s),0,0,-s*b)}}
const beatOf=(u,n,p=0)=>wave(u,p,n)
function stance(q,k=1){q.turn('body',-7*k);q.turn('head',7*k);q.turn('tail',-8*k);q.turn('tip',-8*k);for(const s of sides)q.turn(at('feeler',s),-24*k,-s*24*k)}
// Sitting on its feet with the wings folded back into a roof.
function sit(q,k){
 q.move('body',0,-5.3*k,0)
 for(const s of sides){
  q.turn(at('fore',s),-4*k,-s*52*k,s*20*k);q.move(at('fore',s),0,1.2*k,0)
  q.turn(at('hind',s),-3*k,-s*28*k,s*16*k);q.move(at('hind',s),0,.8*k,0)
  q.turn(at('feeler',s),-14*k,-s*34*k)
 }
 q.turn('tail',-3*k)
}
const motion={
 idle(q){
  const u=q.u,n=3
  stance(q);flap(q,16+24*beatOf(u,n),12+20*(beatOf(u,n,-.1)-beatOf(0,n,-.1)))
  q.move('body',0,.25*(1-cos(2*PI*n*u))+.3*(1-cos(2*PI*u)),0)
  q.turn('body',1*wave(u),0,1.2*wave(u))
  q.turn('head',0,-7*wave(u),2*wave(u))
  q.turn('tail',2.5*wave(u,.1)-2.5*wave(0,.1));q.turn('tip',3*wave(u,0))
  blink(q,1.1)
 },
 walk(q){
  const u=q.u,n=3
  stance(q);flap(q,14+30*beatOf(u,n),10+25*beatOf(u,n,-.1))
  // Moths never fly straight.
  q.move('body',1.4*wave(u,.1),2+.8*wave(u,.05,2)-.7*beatOf(u,n,-.2),0)
  q.turn('body',13+1.5*wave(u,.2,2),4*wave(u,.05),6*wave(u,.05))
  q.turn('head',-9,-4*wave(u,.05),-4*wave(u,.05))
  q.turn('tail',4*beatOf(u,n,.1));q.turn('tip',5*beatOf(u,n))
 },
 run(q){
  const u=q.u,n=2
  stance(q);flap(q,12+36*beatOf(u,n),8+31*beatOf(u,n,-.1))
  q.move('body',.7*wave(u,.1),3-1*beatOf(u,n,-.2),0)
  q.turn('body',27,2*wave(u),4*wave(u,.05));q.turn('head',-20)
  q.turn('tail',8+4*beatOf(u,n,.1));q.turn('tip',6+5*beatOf(u,n))
  for(const s of sides)q.turn(at('feeler',s),-16,s*10)
 },
 attack(q){
  const t=q.t,S=q.strike,up=q.key([[0,0],[.4,1],[.54,1.04],[S,0,'in']]),down=q.key([[0,0],[.5,0],[S,1,'in'],[.88,.9],[1.25,0]])
  stance(q)
  flap(q,16+39*up-29*down,12+34*up-26*down)
  q.move('body',0,3.6*up+2*down,2.6*up-1.6*down)
  q.turn('body',-24*up+8*down);q.turn('head',10*up-4*down)
  q.turn('tail',-12*up+16*down);q.turn('tip',-12*up+14*down)
  specks.forEach(([x,y,z],i)=>{
   const v=(t-S+.02-.015*i)/(.48+.03*i)
   if(v<=0||v>=1){q.grow('fx_dust_'+i,0);return}
   q.move('fx_dust_'+i,x*.7*v,y*v+1.4*sin(PI*v),-10*v*(1.4-.4*v));q.turn('fx_dust_'+i,130*v,90*v)
   q.grow('fx_dust_'+i,1.5*(1-v**2))
  })
  lids(q,hold(t,S-.05,S,S+.12,S+.22))
 },
 settle(q){
  const t=q.t,k=q.key([[0,0],[.2,-.04],[1.05,1.02],[1.4,1],[1.8,1]]),fold=smooth((t-.9)/.8),land=1-smooth((t-.6)/.45)
  stance(q,1-smooth(k));sit(q,fold);q.move('body',0,-5.3*(k-fold),0)
  flap(q,(16+24*wave(t,0,2))*land,(12+20*(wave(t,-.05,2)-wave(0,-.05)))*land)
  q.clear(['body'])
  lids(q,smooth((t-1.3)/.35))
 },
 sleep(q){
  const u=q.u,t=q.t,b=(1-cos(4*PI*u))/2
  sit(q,1)
  for(const s of sides){q.turn(at('fore',s),0,0,-s*3.5*b);q.turn(at('hind',s),0,0,-s*2.5*b)}
  q.turn('feeler_left',-10*beat(t,1.4,.2)-7*beat(t,1.75,.16));q.turn('feeler_right',-10*beat(t,2.9,.2))
  lids(q,1)
 },
 wake(q){
  const t=q.t,fold=1-smooth((t-.45)/.45),k=q.key([[0,1],[.75,1],[1.4,-.04],[1.7,0]]),warm=hold(t,.1,.2,.4,.6)*sin(2*PI*9*t),fly=smooth((t-.7)/.3)
  stance(q,1-smooth(k));sit(q,fold);q.move('body',0,-5.3*(k-fold),0)
  flap(q,(16+28*sin(2*PI*2.5*(t-1.7)))*fly+3*warm,(12+24*sin(2*PI*2.5*(t-1.7)))*fly+2*warm)
  q.clear(['body'])
  lids(q,1-smooth((t-.06)/.15))
 },
 hit(q){
  const k=q.key([[0,0],[.1,1,'out'],[.2,.8],[.5,0]])
  stance(q)
  flap(q,16+40*k,12+34*k)
  q.move('body',0,-.8*k,2.4*k);q.turn('body',-14*k,0,9*k);q.turn('head',-6*k,10*k)
  q.turn('tail',-14*k)
  lids(q,q.t>.02&&q.t<.34?1:0)
 },
 death(q){
  const t=q.t,fail=smooth((t-.3)/.5),fall=q.key([[0,0],[.35,0],[1.2,1,'in']]),spin=q.key([[0,0],[.25,0],[1.25,1]]),land=smooth((t-1.1)/.2),knock=ring(t,1.2,3,7)
  q.still=smooth((t-1)/.3)
  stance(q,1-land)
  const loose=(1-fail*.6)*(1-land)*sin(2*PI*2.6*t)
  for(const s of sides){q.turn(at('fore',s),0,0,-s*((16+30*loose)*(1-land)+(s>0?34:20)*hold(t,.3,.6,.9,1.2)-24*land-5*knock));q.turn(at('hind',s),0,0,-s*((12+24*loose)*(1-land)-32*land-4*knock))}
  q.move('body',0,1.4*beat(t,.2,.2),0)
  q.turn('body',10*hold(t,.3,.6,.9,1.2),200*spin,(14*hold(t,.3,.7,.9,1.2)))
  q.turn('head',10*land,14*land)
  q.move('head',0,-.6*land,0)
  for(const s of sides)q.turn(at('feeler',s),10*land,-s*20*land)
  q.rest(['body','fore_left','fore_right','hind_left','hind_right'],fall)
  lids(q,smooth((t-1.35)/.3))
 }
}
