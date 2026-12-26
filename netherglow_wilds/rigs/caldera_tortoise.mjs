// The Caldera Tortoise: a walking crater. Jagged blackstone rims stand around a pool of lava on its back, the low
// flat head sticks out in front and four boulder legs end in glowing feet.
import {sides,side,wave,smooth,hold,beat,ring,step,lids,blink} from './kit.mjs'
import {colors,tone,hide,rock,crust,map} from './paints.mjs'
import {mane} from '../paint.mjs'
const {sin,cos,PI,abs}=Math
const stone=(base,seed,much=.2)=>crust(rock({base,seed}),hide({base:1.6,seed:seed+2}),f=>f.wall?much+(f.y/f.h-.5)*.24:much*.6,seed+4,3)
// The pool and the cracks burn with the mane. The crust floats on it in dark flakes.
const lava=f=>{const n=f.noise(6,3)*.65+f.noise(2,1)*.35;return n<.24?colors.char[3]:tone(mane(),n*6.2-.6)}
const face=[
 '.........',
 'nbbbbbbbn',
 'nnbnnnbnn',
 'yynkkknyy',
 'pfnkkknfp']
const temple=['........','........','nnb.....','pnn.....','nnn.....']
// Rim stones: x, z, width, height, depth and lean outward. The crater is highest in front, like a hood.
const rim=[
 [-5.6,-7.4,4,8,2],[-1.8,-7.8,4,6,2],[2.1,-7.4,4,9,2],[5.8,-7.8,3,7,2],
 [-7.2,-4,2,7,4],[-6.8,0,2,5,4],[-7.2,4,2,6,4],
 [7.2,-4,2,8,4],[6.8,0,2,6,4],[7.2,4,2,4,4],
 [-5.2,7.4,4,4,2],[-1.3,7.8,4,5,2],[2.6,7.4,4,3,2],[5.9,7.8,3,4,2]]
const legs=['front_left','front_right','rear_left','rear_right']
const about=n=>({s:n.endsWith('left')?1:-1,front:n.startsWith('front')})
// Glowing lumps thrown out by the attack.
const lumps=[[-3,-3],[3,-1],[-1,3],[2,4],[0,-5]]
export default {
 id:'caldera_tortoise',color:'#292129',overlay:'#ff6a24',size:{width:1.3,height:1.3},view:{span:48,center:10,yaw:.66,pitch:.42},
 story:'It drinks lava and carries the rest on its back. The older the animal, the higher the rim. Young striders are said to ride in the crater to keep warm, which it pretends not to notice.',
 words:{hit:'eruption',fade:'The crater and the feet fade'},
 strike:.5,lengths:{idle:5,walk:2,run:1.1,attack:1.7,settle:1.8,sleep:4,wake:1.9,hit:.5,death:2.4},
 notes:{
  attack:'It rears up, drops its whole weight on the front feet and the shock throws lumps of lava out of the crater.',
  settle:'It lowers the shell onto the ground, draws in the head and the legs and the crater crusts over.',
  sleep:'It passes for a dead vent. The crust rises and falls with its breath.',
  wake:'The crater lights up, the head comes out first and the legs push the rock off the ground.',
  death:'The legs give way one after the other, the shell crashes down and tips and the lava goes cold.'},
 paints:{
  shell:stone(2.5,3),
  pool:lava,
  belly:rock({base:1.3,seed:8}),
  rim:stone(2.9,5,.12),
  head:map(stone(2.7,11,.14),{front:face,side:temple}),
  leg:stone(2.8,7,.16),
  // Lava shows through the cracked feet.
  foot:f=>{const n=f.noise(4,2);return f.side===4?rock({base:2,seed:3})(f):f.wall&&f.y===0&&n<.6?colors.hide[1]:n<.2?colors.hide[2]:tone(mane(),1+n*3.4)},
  tail:stone(2.3,13,.3),
  lump:f=>tone(mane(),2.4+f.noise(3,1)*2.4),
  lid:rock({base:1.6,seed:4})
 },
 build(part){
  const body=part('body','root',[0,8,0])
  body(0,5,0,14,8,16,'shell')
  body(0,12,.2,12,3,13,'pool')
  body(0,4,0,11,2,13,'belly')
  for(const [x,z,w,h,d] of rim)body(x,8.6,z,w,h+2,d,'rim')
  body.locator('crater_fire',[0,15.5,1])
  const head=part('head','body',[0,7.5,-6])
  head(0,4.2,-12.2,9,5,8,'head')
  for(const s of sides)part('fx_lid_'+side(s),'head',[s*3.5,6.2,-16.2])(s*3.5,4.2,-15.8,2,2,1,'lid',{inflate:.3})
  part('tail','body',[0,7,8])(0,5.4,9.6,3,2,4,'tail')
  for(const n of legs){
   const {s,front}=about(n),x=s*8.2,z=front?-4.6:5.4
   part('thigh_'+n,'body',[x,7,z])(x,3,z,5,6,5,'leg')
   part('foot_'+n,'thigh_'+n,[x,3.4,z])(x,0,z,6,4,6,'foot',{inflate:-.1})
  }
  lumps.forEach(([x,z],i)=>part('fx_lump_'+i,'body',[x,14,z])(x,14,z,2,2,2,'lump'))
 },
 legs:Object.fromEntries(legs.map(n=>[n,{hip:'thigh_'+n,foot:'foot_'+n}])),
 follow:[{bone:'tail',hz:2.2,damp:.4,limit:14}],
 fires:['crater_fire'],
 pace:{walk:{distance:5/.7,most:3},run:{distance:6/.58,most:6}},
 // It pulls head, tail and legs in under the shell.
 touch:[['thigh','body'],['head','thigh'],['foot','thigh'],...['settle','sleep','wake','hit','death'].flatMap(c=>[['foot','body',c],['head','body',c],['tail','body',c],['foot','head',c],['thigh','head',c]])],
 pose(q){motion[q.action](q)}
}
function stance(q,k=1){for(const n of legs){const {s,front}=about(n);q.foot(n,{x:s*.9*k,z:(front?-.7:.7)*k,yaw:(front?s*12:-s*12)*k})}}
function lie(q,k){
 q.move('body',0,-4*k,0)
 q.move('head',0,.1*k,5.4*k)
 q.move('tail',0,-.5*k,-2.6*k)
 for(const n of legs)q.move('thigh_'+n,0,1.4*k,0)
 for(const n of legs){const {s,front}=about(n);q.foot(n,{x:-s*2.6*k,z:(front?.9:-.9)*k})}
}
const motion={
 idle(q){
  const u=q.u,look=q.key([[0,0],[1.4,0],[2,1],[3,1],[3.7,0]])
  stance(q)
  q.move('body',0,-.3*(1-cos(4*PI*u))/2,0)
  q.turn('head',1.5*wave(u,0,2)+2*look,-13*look,2*look)
  q.turn('tail',0,9*wave(u,0,2))
  blink(q,.8,1.7,4)
 },
 walk(q){
  const u=q.u
  stance(q)
  // Heavy: the weight rolls from side to side over the planted feet.
  q.move('body',.9*wave(u,.12),-.3-.35*cos(4*PI*u),0)
  q.turn('body',.8*wave(u,.1,2),2.4*wave(u),2.6*wave(u,.12))
  q.turn('head',2*wave(u,.3,2),-3*wave(u),-1.5*wave(u,.12))
  q.move('head',0,0,-.5*wave(u,.2,2))
  q.turn('tail',0,9*wave(u,.1))
  for(const n of legs)q.foot(n,step(u,{at:{rear_left:0,front_left:.25,rear_right:.5,front_right:.75}[n],duty:.7,stride:5,lift:1.7,heel:5,curl:5,toe:4}))
  lids(q,0)
 },
 run(q){
  const u=q.u
  stance(q)
  q.move('body',.5*wave(u,.12),-.2-.6*cos(4*PI*(u-.05)),0)
  q.turn('body',2+1.5*wave(u,.1,2),2*wave(u),3*wave(u,.12))
  q.turn('head',-4+3*wave(u,.35,2),-2*wave(u))
  q.turn('tail',10,8*wave(u,.1))
  for(const n of legs)q.foot(n,step(u,{at:{rear_left:0,front_right:.08,rear_right:.5,front_left:.58}[n],duty:.58,stride:6,lift:2.2,heel:7,curl:6,toe:5}))
  lids(q,0)
 },
 attack(q){
  const t=q.t,S=q.strike,up=q.key([[0,0],[.55,1],[.66,1.05],[S,0,'in'],[1.7,0]]),slam=q.key([[0,0],[S-.06,0],[S+.03,1],[S+.14,1],[1.4,0]]),shock=ring(t,S,4,7)
  stance(q)
  q.move('body',0,3.4*up-1.1*slam+.4*shock,2.2*up-1.4*slam)
  q.turn('body',-19*up+4*slam+1.5*shock)
  q.turn('head',-9*up+5*slam+3*shock)
  q.turn('tail',14*up-12*slam)
  for(const n of legs)if(about(n).front){const s=about(n).s;q.foot(n,{y:7*up,z:-1.5*up,pitch:-12*up,x:s*.5*up})}
  // The lumps fly in an arc and burn out before they land.
  lumps.forEach(([x,z],i)=>{
   const v=(t-S)/(.62+.05*i)
   if(v<=0||v>=1){q.grow('fx_lump_'+i,0);return}
   q.move('fx_lump_'+i,x*3.1*v,24*v-23*v*v,(z-1.5)*2.6*v)
   q.turn('fx_lump_'+i,200*v,120*v)
   q.grow('fx_lump_'+i,1.15*(1-v**3))
  })
  lids(q,t>S-.04&&t<S+.2?1:0)
 },
 settle(q){
  const t=q.t,k=q.key([[0,0],[.3,.04],[1.3,1.02],[1.8,1]])
  stance(q,1-smooth(t/1.2));lie(q,k)
  legs.forEach((n,i)=>q.foot(n,{y:.9*beat(t,.4+.2*i,.18)}))
  q.turn('body',2.5*beat(t,.7,.5))
  lids(q,smooth((t-1)/.3))
 },
 sleep(q){
  const b=(1-cos(4*PI*q.u))/2
  lie(q,1)
  q.turn('body',-1.6*b)
  q.move('body',0,.5*b,0)
  q.turn('head',1.6*b)
  lids(q,1)
 },
 wake(q){
  const t=q.t,k=q.key([[0,1],[.55,1],[1.5,-.02],[1.9,0]]),peek=smooth((t-.15)/.45)*(1-smooth((t-.6)/.6))
  stance(q,smooth((t-.6)/1));lie(q,k)
  q.move('head',0,0,-3.6*peek)
  q.turn('head',-4*peek,14*sin(2*PI*1.1*(t-.4))*hold(t,.4,.6,1.1,1.5))
  legs.forEach((n,i)=>q.foot(n,{y:1*beat(t,.75+.17*i,.17)}))
  lids(q,1-smooth((t-.12)/.2))
 },
 hit(q){
  const t=q.t,k=q.key([[0,0],[.1,1,'out'],[.22,.8],[.5,0]])
  stance(q)
  // The head snaps back under the rim.
  q.move('body',0,-1.1*k,.9*k)
  q.turn('body',-3*k,0,-2.5*k)
  q.move('head',0,0,3*k)
  q.turn('tail',-12*k)
  lids(q,t>.03&&t<.36?1:0)
 },
 death(q){
  const t=q.t,jolt=q.key([[0,0],[.14,1,'out'],[.45,0]]),front=q.key([[0,0],[.3,0],[.65,1,'in']]),rear=q.key([[0,0],[.65,0],[1,1,'in']]),tip=q.key([[0,0],[1,0],[1.35,1,'in']]),knock=ring(t,1.35,3,7)
  stance(q)
  q.turn('body',-4*jolt+9*front*(1-rear),0,-5*tip+1.5*knock)
  q.move('body',0,-4.2*(front+rear)/2,1*jolt)
  legs.forEach(n=>{const {s,front:f}=about(n),k=f?front:rear;q.foot(n,{x:s*2.6*k,z:(f?-1.6:1.6)*k,roll:-s*0*k})})
  q.turn('head',-8*jolt+5*front,0,6*tip)
  q.move('head',0,-.3*rear,-.6*rear)
  q.rest(['body','head'],rear)
  lids(q,smooth((t-1.3)/.35))
 }
}
