// The Glowfuse Creeper: the Nether cousin of a creeper of the sea. A big square head bristles with glowing quills,
// fins of flame fan out at the cheeks, ash hangs from the mouth like a beard and a short body ends in burning flukes.
import {sides,side,wave,smooth,hold,beat,ring,lids} from './kit.mjs'
import {colors,tone,hide,map} from './paints.mjs'
import {mane} from '../paint.mjs'
const {sin,cos,PI,abs,max}=Math
// The creeper face is sunk into the hide. T and t are the ash beard that starts at the mouth.
const face=[
 '..........',
 '..p....y..',
 '.kkk..kkk.',
 '.kok..kok.',
 '.kkk..kkk.',
 '....kk....',
 '...kkkk...',
 '.TkkkkkkT.',
 'TtkttTtktT',
 '.tTtTtTTt.']
const cheek=[
 '......yp..',
 '..p.......',
 '..yy......',
 '...p...k..',
 '.......ky.',
 '........p.',
 'k.........',
 'kk...k....',
 '.t........',
 '.T........']
const crown=[
 '..........',
 '.py...k...',
 '..p...yy..',
 '......p...',
 '...kp.....',
 '...yy...p.',
 '.......yy.',
 '.p......p.',
 '.yy..k....',
 '..........']
const skin=hide({base:2.7,seed:4,top:colors.brow})
// Quills along the edges of the head: the four edges of the crown and the four corners.
const top=[[-3.6,-1.2,1.2,3.6].map(x=>[x,-5,0,-1]),[-3,0,3].map(z=>[5,z,1,0]),[-3.6,-1.2,1.2,3.6].map(x=>[x,5,0,1]),[-3,0,3].map(z=>[-5,z,-1,0])]
const corners=[[-1,-1],[1,-1],[1,1],[-1,1]]
export default {
 id:'glowfuse_creeper',color:'#9c1524',overlay:'#fff07a',size:{width:.9,height:1.5},view:{span:48,center:14,yaw:.62,pitch:.34},
 story:'It hovers up to strangers without a sound, the way creepers do. Then the quills light up, one row after the other. Unlike its cousins it survives the bang and comes back for another.',
 words:{hit:'burst',fade:'The fins and flukes fade'},
 strike:.58,lengths:{idle:4.5,walk:2.4,run:1.3,attack:1.7,settle:1.7,sleep:4,wake:1.6,hit:.5,death:2.3},
 notes:{
  attack:'It freezes, trembles and swells while the quills rise, then bursts in a flash of heat and shrinks back.',
  settle:'It sinks to the ground, folds the flukes under the head and lays the quills flat.',
  sleep:'It rests on its beard. The quills lift a little with each breath.',
  wake:'The quills bristle row by row, the fins catch fire and lift it off the ground.',
  death:'It flickers, drops and rolls onto its cheek and the last quills sag.'},
 paints:{
  head:map(skin,{front:face,side:cheek,top:crown}),
  // Ash and soot in uneven strands.
  beard:f=>{const n=f.noise(3,1),s=f.around%3;return f.side===4||f.side===5?tone(colors.tooth,.6+n*2):tone(colors.tooth,(s===1?1.2:3.4)-f.y/f.H*1.8+n*1.6)},
  body:map(hide({base:2.3,seed:9}),{front:['.t.Tt.','.T.t..','..k...','.yp...','......']}),
  quill:f=>f.k===0&&f.side!==3||f.side===1?colors.stone[4]:f.k===1?colors.stone[1]:colors.char[2],
  // White-hot at the loose rear end.
  fin:f=>tone(mane(),(f.side===3?5:4.8-(f.D-1-f.k)*.75)+(f.noise(5,1)-.5)*1.6),
  // Stepped lobes: longest in front, cut away in ragged steps behind.
  fluke:f=>{const end=[7,7,5,6,4,3][f.k];return f.j>=end||f.side===5&&end<7?0:tone(mane(),1+f.j*.8+(f.noise(6,1)-.5)*1.6)},
  lid:skin
 },
 build(part){
  const body=part('body','root',[0,16,0])
  const head=part('head','body',[0,14,0])
  head(0,13,0,10,10,10,'head')
  top.forEach((row,i)=>{
   const b=part('quill_top_'+i,'head',[[0,23,-5],[5,23,0],[0,23,5],[-5,23,0]][i])
   // Front, left, back, right: each quill leans out at half a right angle.
   for(const [x,z,dx,dz] of row)b(x+dx,23.4,z+dz,1,1,4,'quill',{turn:[-45,[0,-90,180,90][i],0]})
  })
  corners.forEach(([sx,sz],i)=>{
   const b=part('quill_edge_'+i,'head',[sx*5,18,sz*5])
   for(const y of [14.6,17.6,20.6])b(sx*5.6,y,sz*5.6,1,1,4,'quill',{turn:[0,[45,-45,-135,135][i],0]})
  })
  for(const s of sides){
   const fin=part('fin_'+side(s),'head',[s*5,17.5,.5])
   ;[[20,4],[17.5,6],[15,4]].forEach(([y,d],i)=>fin(s*(5.4+.3*(i%2)),y,1.2+d/2-1.5,1,2,d,'fin'))
   part('fx_lid_'+side(s),'head',[s*2.9,20,-5])(s*2.9,18,-4.9,3,3,1,'lid',{inflate:.25})
  }
  const chest=part('chest','body',[0,13.5,0])
  chest(0,8.4,0,6,5,5,'body')
  chest(0,9.6,-1.6,7,4,3,'beard')
  const hip=part('hip','chest',[0,9,.5])
  hip(0,5.6,.6,4,4,3,'body')
  hip.locator('tail_fire',[0,4.5,2])
  for(const s of sides){
   const fluke=part('fluke_'+side(s),'hip',[s*1.6,6.4,.8])
   fluke(s*2.9,.2,1.4,1,7,6,'fluke')
  }
 },
 ragged:['fluke'],hover:.3,fires:['tail_fire'],
 follow:[{bone:['fluke_left','fluke_right'],hz:1.6,damp:.5,limit:20,gain:.7}],
 pace:{},
 touch:[['quill','head'],['fin','head'],['chest','head'],['hip','chest'],['fluke','hip'],['fluke','chest'],['quill','quill'],['quill','fin'],...['settle','sleep','wake','death'].flatMap(c=>[['hip','head',c],['fluke','head',c],['quill','chest',c],['fluke','fluke',c],['fin','chest',c],['fin','fluke',c],['fin','hip',c]])],
 pose(q){motion[q.action](q)}
}
// Quills rise with k above 0 and lie flat below. late staggers the rows from front to back.
function quills(q,f){
 top.forEach((_,i)=>{const k=f(i*2);q.turn('quill_top_'+i,...[[-14*k,0,0],[0,0,14*k],[14*k,0,0],[0,0,-14*k]][i])})
 corners.forEach(([sx,sz],i)=>{const k=f(i*2+1);q.move('quill_edge_'+i,sx*.5*k,0,sz*.5*k)})
}
const fins=(q,open,x=0)=>{for(const s of sides)q.turn('fin_'+side(s),x,s*open,0)}
const flukes=(q,f)=>{for(const s of sides)q.turn('fluke_'+side(s),...f(s))}
function stance(q,k=1){
 fins(q,34*k)
 q.turn('chest',5*k)
 q.turn('hip',12*k)
 flukes(q,s=>[14*k,s*10*k,-s*10*k])
}
// One slow blink at time a.
const shut=(t,a)=>hold(t,a-.1,a-.02,a+.05,a+.14)
function foldTo(q,down,k){
 q.move('body',0,-12.4*down,0)
 // The short body folds back under the head and out behind it.
 q.turn('chest',86*k)
 q.move('chest',0,2.4*k,1.6*k)
 q.turn('hip',4*k)
 fins(q,8*k)
 flukes(q,s=>[0,0,-s*8*k])
}
const breathe=(q,cycles=1)=>i=>.35*(wave(q.u,-.06*i,cycles)-wave(0,-.06*i))
const motion={
 idle(q){
  const u=q.u,look=q.key([[0,0],[1.2,0],[1.8,1],[2.7,1],[3.3,0]])
  stance(q);quills(q,breathe(q,2))
  q.move('body',0,.55*(1-cos(2*PI*u)),0)
  q.turn('head',1.4*wave(u),-12*look,5*look)
  fins(q,6*(1-cos(4*PI*u))/2)
  q.turn('chest',2.5*wave(u,0,1))
  q.turn('hip',3*(wave(u,-.12)-wave(0,-.12)))
  flukes(q,s=>[4*(wave(u,-.24)-wave(0,-.24)),0,-s*2*(1-cos(4*PI*u))])
  lids(q,max(shut(q.t,.6),shut(q.t,1.5),shut(q.t,3.8)))
 },
 walk(q){
  const u=q.u
  stance(q);quills(q,breathe(q))
  q.move('body',.4*wave(u),1+.6*wave(u,.1,2),0)
  q.turn('body',7,1.5*wave(u,.1),2*wave(u,-.05))
  q.turn('head',-5+1*wave(u,.3,2))
  fins(q,9*wave(u,0,2))
  q.turn('chest',9+3.5*wave(u,.05,2))
  q.turn('hip',7+5*wave(u,-.08,2))
  flukes(q,s=>[7*wave(u,-.2,2),0,-s*3])
  lids(q,0)
 },
 run(q){
  const u=q.u
  stance(q);quills(q,()=>-.8)
  q.move('body',0,2+.8*wave(u,.1),0)
  q.turn('body',17+2*wave(u,.2))
  q.turn('head',-13)
  fins(q,-14+8*wave(u))
  q.turn('chest',15+5*wave(u,.05))
  q.turn('hip',12+7*wave(u,-.1))
  flukes(q,s=>[10*wave(u,-.24),0,-s*4])
  lids(q,0)
 },
 attack(q){
  const t=q.t,S=q.strike,swell=q.key([[0,0],[.35,.35],[.9,.85],[S,1.25,'in'],[S+.14,-.35,'out'],[S+.4,.1],[1.7,0]]),shiver=sin(2*PI*9*t)*hold(t,.2,.6,S-.04,S)
  stance(q)
  // Row after row stands up, then everything lets go at once.
  quills(q,i=>q.key([[0,0],[.15+.07*i,0],[.35+.07*i,2],[S-.02,2.3],[S+.06,-1.4],[S+.4,0],[1.7,0]]))
  q.grow('head',1+.13*swell)
  q.move('body',.25*shiver,1.2*swell,-3.5*beat(t,S,.25))
  q.turn('body',-5*hold(t,.1,.7,S-.05,S)+9*beat(t,S+.04,.22))
  q.turn('head',0,0,1.6*shiver)
  fins(q,30*hold(t,.2,.8,S+.1,1.5))
  q.turn('chest',-6*swell)
  flukes(q,s=>[-8*swell,0,-s*16*hold(t,S-.05,S+.05,S+.1,1.5)])
  lids(q,0)
 },
 settle(q){
  const t=q.t,k=q.key([[0,0],[.2,-.04],[1.25,1.02],[1.7,1]]),fold=smooth((t-.15)/.95)
  stance(q,1-fold);foldTo(q,k,fold)
  quills(q,i=>-1.6*smooth((t-.5-.07*i)/.4))
  lids(q,smooth((t-1.1)/.35))
 },
 sleep(q){
  const b=(1-cos(4*PI*q.u))/2
  foldTo(q,1,1);quills(q,()=>-1.6+.7*b)
  q.turn('head',-2.2*b)
  q.move('head',0,.3*b,0)
  lids(q,1)
 },
 wake(q){
  const t=q.t,k=q.key([[0,1],[.4,1],[1.15,-.06],[1.6,0]]),fold=1-smooth((t-.4)/.8)
  stance(q,1-fold);foldTo(q,k,fold)
  quills(q,i=>q.key([[0,-1.6],[.1+.05*i,-1.6],[.3+.05*i,1.4],[1.2,.4],[1.6,0]]))
  q.turn('head',0,8*sin(2*PI*2.5*(t-.9))*hold(t,.9,1,1.15,1.45))
  lids(q,1-smooth((t-.1)/.2))
 },
 hit(q){
  const k=q.key([[0,0],[.1,1,'out'],[.2,.8],[.5,0]])
  stance(q);quills(q,()=>2*k)
  q.move('body',0,.6*k,2.2*k)
  q.turn('body',-12*k,0,-4*k)
  q.turn('head',-4*k,8*k,-5*k)
  fins(q,-22*k)
  q.turn('chest',-9*k)
  lids(q,q.t>.03&&q.t<.32?1:0)
 },
 death(q){
  const t=q.t,jolt=q.key([[0,0],[.14,1,'out'],[.5,.3],[.8,0]]),fall=q.key([[0,0],[.35,0],[.85,1,'in']]),roll=q.key([[0,0],[.85,0],[1.45,1]]),knock=ring(t,.85,3,7),flick=sin(2*PI*7*t)*hold(t,.1,.2,.4,.6)
  q.still=smooth((t-.9)/.3)
  stance(q,1-fall);foldTo(q,0,fall)
  quills(q,i=>2*jolt-2.2*smooth((t-.9-.08*i)/.4))
  q.move('body',.3*flick,1.5*jolt,.8*jolt)
  q.turn('body',-10*jolt+2*knock,0,-90*roll+3*ring(t,1.45,3,7))
  q.rest(['head','chest','hip','fluke_left','fluke_right','quill_edge_0','quill_edge_1','quill_edge_2','quill_edge_3'],fall)
  lids(q,smooth((t-1.4)/.3))
 }
}
