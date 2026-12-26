// The Glowcap Shambler: a mushroom that got up. A broad netherrack cap sits on a pale stem, embers glow between the
// gills and lumps of glowstone hang under the rim.
import {sides,side,wave,smooth,hold,beat,ring,step,lids,blink} from './kit.mjs'
import {colors,tone,hide,char,crust,map} from './paints.mjs'
import {mane} from '../paint.mjs'
const {sin,cos,PI,abs}=Math
const pale=(base,seed)=>f=>{
 const line=f.wall?f.around:f.i,n=f.noise(seed,2)
 return tone(colors.tooth,base+(line%3===0?-.9:.2)+(n-.5)*1.6-(f.wall?f.y/f.h*1.2:f.side===5?1.4:-.4))
}
const face=[
 '........',
 '.kk..kk.',
 'kwyKKywk',
 'kkk..kkk',
 '........',
 '..kkkk..',
 '.kaoaok.',
 '..kkkk..',
 '........']
// Netherrack above, with raised pale warts and a dark rim.
const cap=(seed)=>f=>{
 if(f.side===5)return gills(f)
 const wart=f.side===4?f.noise(seed+9,3):0
 if(wart>.8)return tone(colors.brow,4.2+f.noise(3,1))
 if(f.wall&&f.y===f.h-1)return tone(colors.char,2+f.noise(2,1)*1.6)
 return hide({base:3,seed})(f)
}
// Gills run from the rim to the stem, with fire between them.
const gills=f=>{
 const x=f.i-f.W/2+.5,z=f.k-f.D/2+.5,r=Math.max(abs(x),abs(z)),a=abs(x)>abs(z)?f.k:f.i
 if(f.edge===0)return colors.char[2]
 return a%2?tone(colors.char,1.2+f.noise(4,1)*1.4):tone(mane(),4.6-r*.45+(f.noise(3,1)-.5))
}
const lumps=[[-6.6,-5.6,3,3],[6.2,-6.4,2,4],[7,4.6,3,3],[-5.4,6.4,2,3]],drops=lumps.map((_,i)=>'lump_'+i)
export default {
 id:'glowcap_shambler',color:'#9c1524',overlay:'#eedcb8',size:{width:1,height:1.5},view:{span:58,center:12,yaw:.6,pitch:.26},
 story:'It grows in one place for years, decides that the place is wrong and leaves. The glowstone under its cap is ripe when it falls off. Picking it early is what makes it angry.',
 words:{hit:'cap slam',fade:'The fire between the gills fades'},
 strike:.5,lengths:{idle:4.6,walk:1.3,run:.8,attack:1.5,settle:1.6,sleep:4,wake:1.7,hit:.5,death:2.4},
 notes:{
  attack:'It leans far back, bows and slams the rim of the cap onto the ground. A cloud of glowing spores flies up.',
  settle:'It pulls in its feet and the cap sinks down over the stem like a hat over the eyes.',
  sleep:'Just a mushroom. The cap rises and falls a little.',
  wake:'The cap lifts at one side and an eye looks out. Then it stands up and shakes the dust off.',
  death:'It wobbles, the stem bends and it falls on its side. The cap slides off and comes to rest beside it.'},
 paints:{
  stem:map(pale(3.4,3),{front:face}),foot:map(pale(2.2,7),{front:['....','....','kKkK']}),skirt:pale(4,5),
  arm:pale(2.8,9),fist:f=>f.wall&&f.y<1?tone(colors.tooth,1.4):tone(colors.char,1.8+(f.noise(3,2)-.5)*1.6),
  rim:cap(4),dome:cap(8),knob:cap(12),
  lump:f=>tone(colors.stone,1.4+(f.edge>0?1.6:0)+(f.noise(6,1)-.5)*2.2),
  string:f=>colors.char[2+(f.y&1)],
  spore:f=>tone(colors.stone,3+f.noise(2,1)*2),
  lid:pale(2.2,3)
 },
 build(part){
  const body=part('body','root',[0,5,0])
  body(0,3.6,0,8,11,7,'stem')
  body(0,4.3,0,9,2,8,'skirt')
  const hat=part('hat','body',[0,13.6,0])
  hat(0,12.6,0,18,4,17,'rim')
  hat(0,16.2,0,13,3,12,'dome')
  hat(.6,18.8,.4,7,2,6,'knob')
  lumps.forEach(([x,z,w,h],i)=>{
   const lump=part('lump_'+i,'hat',[x,13,z])
   lump(x,11.2,z,1,2,1,'string')
   lump(x,11.6-h,z,w,h,w,'lump')
  })
  for(const s of sides){
   const n=side(s)
   part('fx_lid_'+n,'body',[s*2.4,12.6,-3.5])(s*2.5,11.4,-3.5,2,1,1,'lid',{inflate:.3})
   part('arm_'+n,'body',[s*4,8.4,0])(s*5.2,3.4,0,2,6,3,'arm')
   part('fist_'+n,'arm_'+n,[s*5.2,3.8,0])(s*5.4,1.6,0,3,3,4,'fist')
   part('leg_'+n,'body',[s*2.3,5,0])(s*2.3,2,.2,3,3,3,'arm')
   part('foot_'+n,'leg_'+n,[s*2.4,2,0])(s*2.4,0,-.8,4,3,6,'foot')
  }
  ;[[-5,-4],[4,-6],[0,-8],[7,-3],[-8,-1]].forEach(([x,z],i)=>part('fx_spore_'+i,'root',[x,1,z-7])(x,.5,z-7,1,1,1,'spore'))
 },
 legs:Object.fromEntries(sides.map(s=>[side(s),{hip:'leg_'+side(s),foot:'foot_'+side(s)}])),
 follow:[{bone:drops,hz:1.8,damp:.18,limit:26},{bone:'hat',hz:2.6,damp:.4,limit:7,gain:.6}],
 pace:{walk:{distance:4.4/.6,most:3},run:{distance:5/.5,most:6}},drops:['hat'],
 touch:[['leg','body'],['foot','leg'],['foot','body'],['foot','foot'],['fist','foot'],['hat','body'],['lump','hat'],['arm','body'],['fist','arm'],['fist','body'],['fist','leg'],['leg','leg'],['arm','leg'],...['attack','settle','sleep','wake','death','hit','run'].flatMap(c=>[['hat','arm',c],['hat','fist',c],['lump','fist',c],['lump','arm',c],['lump','body',c],['hat','leg',c],['hat','foot',c],['arm','foot',c],['lump','foot',c],['lump','leg',c]])],
 pose(q){motion[q.action](q)}
}
const arms=(q,f)=>{for(const s of sides)f(s,'arm_'+side(s),'fist_'+side(s))}
function stance(q,k=1){arms(q,(s,a,f)=>{q.turn(a,0,0,-s*16*k);q.turn(f,-8*k,0,s*10*k)});q.turn('hat',2*k);for(const s of sides)q.foot(side(s),{x:s*.4*k,yaw:-s*9*k})}
// The feet go in and the cap comes down to the ground.
function sit(q,k){
 q.move('body',0,-3.4*k,0)
 q.move('hat',0,-4.4*k,0)
 lumps.forEach((_,i)=>q.move('lump_'+i,0,2.4*k,0))
 arms(q,(s,a)=>{q.move(a,-s*1.6*k,2.6*k,0);q.turn(a,0,0,s*10*k)})
 for(const s of sides){q.foot(side(s),{free:k});q.move('leg_'+side(s),-s*.4*k,3.4*k,.6*k)}
}
const motion={
 idle(q){
  const u=q.u,t=q.t,look=q.key([[0,0],[1.2,0],[1.7,1],[2.4,1],[2.8,-.8],[3.4,-.8],[3.9,0]])
  stance(q)
  q.move('body',.2*wave(u),0,0)
  q.turn('body',.9*wave(u,.25,2)-.9,1.4*look,1.2*wave(u))
  q.move('hat',0,.25*(1-cos(4*PI*u)),0)
  q.turn('hat',-3*abs(look),12*look,-4*look)
  arms(q,(s,a)=>q.turn(a,3*wave(u,.12*s,2)-3*wave(0,.12*s),0,-s*2*(1-cos(4*PI*u))))
  blink(q,.7,1.5,2.6,3.6)
 },
 walk(q){
  const u=q.u
  stance(q)
  // A waddle: the whole mushroom tips over the standing foot and the cap follows late.
  q.move('body',1.1*wave(u,.02),-.25-.3*cos(4*PI*(u-.05)),0)
  q.turn('body',2,6*wave(u,.05),7*wave(u,.02))
  q.turn('hat',2*wave(u,.1,2),-5*wave(u,.02),-7*wave(u,-.06))
  arms(q,(s,a)=>q.turn(a,22*s*wave(u,.27),0,-s*4))
  for(const s of sides)q.foot(side(s),step(u,{at:s>0?0:.5,duty:.6,stride:4.4,lift:1.8,heel:8,curl:4,toe:8}))
 },
 run(q){
  const u=q.u
  stance(q)
  q.move('body',.8*wave(u,.02),.1-.6*cos(4*PI*(u-.04)),0)
  q.turn('body',13,7*wave(u,.05),7*wave(u,.02))
  q.turn('hat',-9+4*wave(u,.1,2),0,-7*wave(u,-.06))
  arms(q,(s,a)=>q.turn(a,-20+10*wave(u,.25*s,2),0,-s*34))
  for(const s of sides)q.foot(side(s),step(u,{at:s>0?0:.5,duty:.5,stride:5,lift:2.4,heel:10,curl:6,toe:8}))
 },
 attack(q){
  const t=q.t,S=q.strike,back=q.key([[0,0],[.42,1],[.5,1.05],[S,0,'in']]),bow=q.key([[0,0],[.48,0],[S,1,'in'],[1,1],[1.45,0]]),shock=ring(t,S,4,8)
  stance(q)
  q.move('body',0,.5*back,1.2*back-1.4*bow)
  q.turn('body',-20*back+52*bow+1.5*shock)
  q.turn('hat',-10*back+17*bow+3*shock);q.move('hat',0,.8*bow,0)
  arms(q,(s,a)=>q.turn(a,-30*back+52*bow,0,-s*(22*back+10*bow)))
  q.clear(['body'])
  for(let i=0;i<5;i++){
   const v=(t-S-.02*i)/(.56+.025*i),x=[-5,4,0,7,-8][i]
   if(v<=0||v>=1){q.grow('fx_spore_'+i,0);continue}
   q.move('fx_spore_'+i,x*.7*v,11*v*(2-v)+i*.8*v,-2*v);q.turn('fx_spore_'+i,90*v,160*v)
   q.grow('fx_spore_'+i,1.5*(1-v**2))
  }
  lids(q,hold(t,S-.05,S,S+.15,S+.25))
 },
 settle(q){
  const t=q.t,k=q.key([[0,0],[.15,-.03],[1,1.03],[1.6,1]]),wig=sin(2*PI*2.5*(t-.3))*hold(t,.3,.45,.8,1.05)
  stance(q,1-smooth(t/.9));sit(q,k)
  q.turn('body',0,4*wig);q.turn('hat',0,-7*wig,3*wig)
  lids(q,smooth((t-.6)/.3))
 },
 sleep(q){
  const b=(1-cos(4*PI*q.u))/2
  sit(q,1);stance(q,0)
  q.move('hat',0,.7*b,0);q.turn('hat',0,0,1.4*wave(q.u))
  lids(q,1)
 },
 wake(q){
  const t=q.t,k=q.key([[0,1],[.7,1],[1.2,-.04],[1.7,0]]),peek=hold(t,.1,.3,.6,.9),shake=sin(2*PI*4.5*(t-1.05))*hold(t,1.02,1.12,1.25,1.6)
  stance(q,smooth((t-.7)/.6));sit(q,k)
  q.turn('hat',-13*peek,0,12*peek+4*shake);q.move('hat',0,3.4*peek,0)
  q.turn('hat',0,12*shake);q.turn('body',0,-5*shake)
  lids(q,1-smooth((t-.2)/.12))
 },
 hit(q){
  const k=q.key([[0,0],[.09,1,'out'],[.2,.8],[.5,0]])
  stance(q)
  q.move('body',0,.3*k,1.2*k);q.turn('body',-9*k,0,-5*k)
  q.move('hat',0,-2.6*k,0);q.turn('hat',8*k,-9*k,6*k)
  arms(q,(s,a)=>q.turn(a,-26*k,0,-s*22*k))
  lids(q,q.t>.02&&q.t<.34?1:0)
 },
 death(q){
  const t=q.t,sway=sin(2*PI*1.7*t)*hold(t,.02,.2,.45,.7),fall=q.key([[0,0],[.5,0],[1.05,1,'in']]),free=smooth((t-.5)/.25),slide=q.key([[0,0],[.8,0],[1.5,1]]),knock=ring(t,1.05,3,7)
  q.still=smooth((t-.7)/.2)
  stance(q,1-fall)
  q.turn('body',-3*sway,0,8*sway-84*fall+4*knock);q.move('body',9*fall,0,0)
  for(const s of sides){const n=side(s);q.foot(n,{free});q.turn('leg_'+n,free*s*14)}
  arms(q,(s,a)=>q.turn(a,(s>0?-20:-84)*free,0,s>0?-24*fall:0))
  q.turn('hat',0,0,-10*sway)
  q.rest(['body','arm_right','fist_right'],smooth((t-.55)/.45))
  // The cap comes loose, lands on its rim and lies flat.
  q.loose('hat',[-16,1.6,1],[0,24*slide,0],slide*slide)
  lumps.forEach((_,i)=>q.move('lump_'+i,0,3.4*slide,0))
  lids(q,smooth((t-1.2)/.3))
 }
}
