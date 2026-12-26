// The Blister Toad: a wide, flat toad with glowing blisters on its back. It moves in heavy hops and swells its throat.
import {sides,side,wave,smooth,hold,beat,ring,step,lids,blink} from './kit.mjs'
import {colors,tone,hide,char,rock,crust,map} from './paints.mjs'
import {mane} from '../paint.mjs'
const {sin,cos,PI}=Math
const skin=(base,seed)=>crust(hide({base,seed}),char({base:3,seed:seed+2}),f=>f.side===5?.1:.24,seed+4,3)
const face=[
 '.............',
 '..K.......K..',
 '.....k.k.....',
 'K...........K',
 'kkkkkkkkkkkkk']
// A blister is white-hot on top and sits in a scorched ring.
const blister=f=>f.wall&&f.y===f.h-1?colors.char[3]:tone(mane(),(f.wall?2.4:3.4+Math.min(f.edge,1)*1.2)+(f.noise(4,1)-.5)*1.6)
const blisters=[[-3.4,.2,4,2,4],[3,-1.6,3,2,3],[.8,3.4,4,3,4],[-4.6,5.2,3,1,3],[4.9,4,3,2,3]]
const legs=['front_left','front_right','rear_left','rear_right']
export default {
 id:'blister_toad',color:'#8f1236',overlay:'#ffb760',size:{width:1.1,height:.85},view:{span:46,center:8,yaw:.66,pitch:.42},
 story:'It sits in lava up to the nostrils and soaks up the heat until its back blisters. The blisters keep it warm for days. They do not hurt it, and it is not interested in how much they hurt you.',
 words:{hit:'tongue lash',fade:'The blisters and the throat fade'},
 strike:.46,lengths:{idle:4,walk:1.2,run:.75,attack:1.2,settle:1.3,sleep:4,wake:1.4,hit:.45,death:2.2},
 notes:{
  attack:'It crouches, opens the wide mouth and a burning tongue shoots out and back.',
  settle:'It wriggles down until the belly lies flat and pulls the eyes in while the blisters cool.',
  sleep:'A flat stone with dark lumps. The throat goes in and out.',
  wake:'One eye opens, then the other. It pushes itself up and the blisters swell and glow.',
  death:'It jumps once, lands on its back with a slap and the legs fall open.'},
 paints:{
  back:skin(2.6,3),
  belly:map(f=>tone(colors.tooth,1.1+(f.noise(3,2)-.5)*1.8-(f.side===5?.8:0)),{}),
  head:map(skin(2.9,8),{front:face}),
  jaw:map(f=>f.side===4?tone(mane(),1+f.noise(5,2)*2.2):f.wall&&f.y===0?tone(colors.char,1.6+f.noise(2,1)):tone(colors.tooth,1.7+(f.noise(6,2)-.5)*1.8),{}),
  // The throat glows through the thin skin.
  sac:f=>tone(mane(),1.3+(f.edge>0?1.4:0)+(f.noise(7,2)-.5)*1.8),
  eye:map(hide({base:3.2,seed:5,top:colors.brow}),{front:['.yy.','ykky','wkky','.yy.'],side:['.yy..','yky..','yky..','.y...']}),
  blister,
  tongue:f=>tone(mane(),4.6-f.k*.22+(f.noise(2,1)-.5)),
  leg:skin(2.4,12),
  foot:map(char({base:1.8,seed:6}),{front:['fkfkf'],top:['ckckc','kkkkk']}),
  hand:map(char({base:1.8,seed:7}),{front:['fkkf'],top:['ckkc']}),
  lid:hide({base:3,seed:9,top:colors.brow})
 },
 build(part){
  const body=part('body','root',[0,5,2])
  body(0,2.9,1.8,14,8,12,'back')
  body(0,1.8,1.6,12,2,11,'belly')
  const lumps=part('lumps','body',[0,10,2])
  for(const [x,z,w,h,d] of blisters)lumps(x,10.5,z,w,h,d,'blister')
  const head=part('head','body',[0,7,-3.6])
  head(0,5,-7.4,13,5,8,'head')
  const jaw=part('jaw','head',[0,5,-3.6])
  jaw(0,2.4,-7.1,12,3,8,'jaw')
  part('sac','jaw',[0,3,-6])(0,1.5,-6.6,8,2,6,'sac')
  part('fx_tongue','head',[0,5.2,-6])(0,4.7,-11,3,1,10,'tongue')
  for(const s of sides){
   const n=side(s)
   part('eye_'+n,'head',[s*4.4,9.4,-7])(s*4.4,8.9,-7.2,4,4,5,'eye')
   part('fx_lid_'+n,'eye_'+n,[s*4.4,12.9,-7.2])(s*4.4,8.9,-7.2,4,4,5,'lid',{inflate:.3})
   part('thigh_rear_'+n,'body',[s*6.8,5,5])(s*8,3,4.4,4,6,8,'leg')
   part('foot_rear_'+n,'thigh_rear_'+n,[s*8.4,2,5])(s*8.7,0,2.4,5,2,8,'foot')
   part('thigh_front_'+n,'body',[s*6.2,5,-3.6])(s*7,1.1,-4.2,3,5,4,'leg')
   part('foot_front_'+n,'thigh_front_'+n,[s*7,1,-4.2])(s*7.3,0,-5.2,4,1,5,'hand')
  }
 },
 legs:Object.fromEntries(legs.map(n=>[n,{hip:'thigh_'+n,foot:'foot_'+n}])),
 sag:2.8,
 pace:{walk:{distance:8/.52,most:4},run:{distance:9/.45,most:8}},
 touch:[['thigh','body'],['foot','thigh'],['jaw','body'],['head','body'],['sac','body'],['sac','jaw'],['jaw','head'],['eye','head'],['thigh_front','head'],['thigh_front','jaw'],['foot','body'],['foot','sac'],['foot','jaw'],['eye','body'],['lumps','head'],['thigh_front','sac'],['foot_front','thigh_rear'],['foot_front','foot_rear'],['foot_rear','thigh_front'],['thigh_front','thigh_rear'],['foot_front','head'],['eye','thigh_front','death'],['lumps','thigh']],
 pose(q){motion[q.action](q)}
}
function stance(q,k=1){
 q.turn('body',-4.5*k);q.turn('head',4*k)
 for(const s of sides){q.foot('front_'+side(s),{yaw:-s*16*k,x:s*.4*k});q.foot('rear_'+side(s),{yaw:-s*14*k,x:s*.4*k})}
}
const eyes=(q,f)=>{for(const s of sides)f('eye_'+side(s),s)}
const puff=(q,k)=>{q.move('sac',0,-.9*k,-.5*k);q.turn('jaw',2*k)}
function lie(q,k){
 q.move('body',0,-1.5*k,0)
 eyes(q,b=>q.move(b,0,-1.9*k,0))
 q.move('lumps',0,-.5*k,0)
 q.move('sac',0,.5*k,.4*k)
 for(const s of sides){q.foot('front_'+side(s),{x:s*.8*k,yaw:-s*20*k});q.foot('rear_'+side(s),{x:s*.6*k})}
}
// One hop per cycle. The feet leave together and the body flies in an arc.
function hop(q,{duty,stride,high,pitch}){
 const u=q.u,air=u<duty?0:sin(PI*(u-duty)/(1-duty)),load=beat(u,duty*.12,duty*.3)*.9+beat(u,duty*.75,duty*.24)
 q.move('body',0,high*air-.9*load+.2,0)
 q.turn('body',-pitch*sin(2*PI*(u-duty)/(1-duty))*(u<duty?0:1)*.8-3*beat(u,duty*.9,duty*.2))
 q.turn('head',4*air-3*load)
 eyes(q,b=>q.move(b,0,-.5*load,0))
 q.move('lumps',0,-.35*air+.3*load,0)
 for(const n of legs){const rear=n.startsWith('rear');q.foot(n,step(u,{at:0,duty,stride,lift:high*(rear?.75:.95),heel:rear?16:6,curl:rear?6:4,toe:rear?0:8}))}
}
const motion={
 idle(q){
  const u=q.u,t=q.t,look=q.key([[0,0],[2.1,0],[2.4,1],[3,1],[3.4,0]])
  stance(q)
  q.move('body',0,.2*(1-cos(4*PI*u)),0)
  puff(q,(1-cos(2*PI*4*u))/2*hold(t,.1,.6,3.2,3.9))
  q.turn('head',0,9*look,-2*look)
  q.move('lumps',0,.2*wave(u,0,2),0)
  eyes(q,(b,s)=>q.turn(b,0,8*look*(s>0?1:.4)))
  blink(q,.9,2.15,3.5)
 },
 walk(q){stance(q);hop(q,{duty:.52,stride:8,high:4,pitch:9})},
 run(q){stance(q,.6);hop(q,{duty:.45,stride:9,high:5.6,pitch:13})},
 attack(q){
  const t=q.t,S=q.strike,down=q.key([[0,0],[.3,1],[.44,1],[S,-.4,'in'],[.8,-.2],[1.2,0]]),gape=q.key([[0,0],[.34,.15],[S-.08,1],[S+.16,1],[S+.28,0,'in'],[1.2,0]]),lash=q.key([[S-.08,0],[S,1,'out'],[S+.05,1],[S+.2,0,'in']]),gulp=beat(t,S+.4,.14)
  stance(q)
  q.move('body',0,-1*Math.max(0,down)+.8*Math.max(0,-down),1.4*down)
  q.turn('body',4*down)
  q.turn('head',-22*gape-3*down);q.turn('jaw',18*gape)
  eyes(q,b=>q.move(b,0,-.9*gulp-.6*Math.max(0,down),0))
  puff(q,Math.max(0,down)*.8+gulp)
  if(lash>.02)q.grow('fx_tongue',1,1,1.5*lash)
  q.turn('fx_tongue',18*gape)
  lids(q,hold(t,S+.3,S+.36,S+.44,S+.52))
 },
 settle(q){
  const t=q.t,k=q.key([[0,0],[.15,0],[.95,1.02],[1.3,1]]),shuffle=sin(2*PI*3*(t-.2))*hold(t,.2,.35,.7,.95)
  stance(q,1-smooth(k));lie(q,k)
  q.turn('body',0,2.5*shuffle,2*shuffle)
  lids(q,smooth((t-.8)/.35))
 },
 sleep(q){
  const b=(1-cos(4*PI*q.u))/2
  lie(q,1);stance(q,0)
  q.move('body',0,.35*b,0);puff(q,.7*b)
  q.move('sac',0,.55*b,0)
  lids(q,1)
 },
 wake(q){
  const t=q.t,k=q.key([[0,1],[.55,1],[1.1,-.06],[1.4,0]])
  stance(q,1-smooth(k));lie(q,k)
  q.move('eye_left',0,1.6*hold(t,.1,.25,.5,1),0)
  q.turn('eye_left',0,-20*hold(t,.25,.35,.5,.8))
  q.move('eye_right',0,1.6*hold(t,.35,.5,.55,1),0)
  q.grow('fx_lid_left',...(t<.16?[1,1,1]:t<.3?[1,.5,1]:[0,0,0]))
  q.grow('fx_lid_right',...(t<.42?[1,1,1]:t<.54?[1,.5,1]:[0,0,0]))
 },
 hit(q){
  const k=q.key([[0,0],[.08,1,'out'],[.18,.8],[.45,0]])
  stance(q)
  q.move('body',0,-.6*k,1.2*k)
  q.turn('body',-3*k,0,-4*k)
  eyes(q,b=>q.move(b,0,-1.8*k,0))
  puff(q,.8*k)
  lids(q,q.t>.02&&q.t<.32?1:0)
 },
 death(q){
  const t=q.t,crouch=beat(t,.12,.12),up=t<.2?0:t>.85?0:sin(PI*(t-.2)/.65),roll=q.key([[0,0],[.25,0],[.85,1,'linear']]),slap=ring(t,.85,3,6),free=smooth((t-.15)/.12),open=q.key([[0,0],[.6,0],[1.3,1]])
  stance(q,1-roll)
  q.move('body',0,-1*crouch+10*up,0)
  q.turn('body',0,0,-180*roll)
  for(const s of sides){
   for(const n of ['front_','rear_'])q.foot(n+side(s),{free})
   q.turn('thigh_front_'+side(s),-14*free,0,-s*(24*open-6*slap)*free)
   q.turn('thigh_rear_'+side(s),18*free,0,-s*(20*open-6*slap)*free)
   q.turn('foot_rear_'+side(s),24*open*free)
  }
  q.turn('jaw',12*smooth((t-1)/.4))
  eyes(q,b=>q.move(b,0,-3.4*smooth((t-.5)/.35),0))
  q.move('lumps',0,-2.4*smooth((t-.6)/.25),0)
  q.rest(['body','head','lumps','eye_left'],smooth((t-.72)/.14))
  lids(q,smooth((t-1.2)/.3))
 }
}
