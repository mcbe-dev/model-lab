// The Slagfin Shark: a blackstone fish that swims through hot air. A low blunt head with burning eyes, two tall
// stepped fins on the back, ragged side fins and a forked tail. The fin edges glow like cooling slag.
import {sides,side,key,wave,smooth,hold,beat,ring,lids,blink} from './kit.mjs'
import {colors,tone,rock,map} from './paints.mjs'
import {mane} from '../paint.mjs'
const {sin,cos,PI,abs}=Math
const slate='120d13 1d161f 2a212c 392e3c 4a3d4d 5f5063'.split(' ').map(h=>parseInt(h+'ff',16))
// Dark hide, a little lighter on the back, with thin glowing cracks along the flank.
const scale=(seed,base=2.2)=>rock({base,seed,list:slate})
const face=[
 '........',
 '........',
 'nn....nn',
 'wyn..nyw',
 'pn....np']
const cheek=['........','........','nnn.....','ywp.....','npn.....']
const flank=[
 '..............',
 '....o.........',
 '....ao....o...',
 '.....oa..oe...',
 '......e.ao....',
 '........e.....',
 '..............',
 '..............']
// A column of a fin. j counts from the tip, which glows.
const edge=down=>f=>{const n=down?f.H-1-f.j:f.j;return n===0?mane()[f.noise(3,1)>.6?2:1]:n===1&&f.noise(5,1)>.75?mane()[0]:tone(slate,3.4-n*.22+(f.noise(4,2)-.5)*1.4)}
const spine=['trunk','stalk','tail']
export default {
 id:'slagfin_shark',color:'#1d161f',overlay:'#ff8f3c',size:{width:1,height:1},view:{span:54,center:12,yaw:.74,pitch:.34},
 story:'The lava seas are too thick to swim in, so it swims above them, in the shimmer. Its fins are slag that never quite cools. By the time the two lights in the dark turn toward you, it has already smelled you.',
 words:{hit:'bite',fade:'The fin edges and the cracks in its flanks fade'},
 strike:.48,lengths:{idle:4.5,walk:2.4,run:1.2,attack:1.3,settle:1.8,sleep:4,wake:1.7,hit:.5,death:2.4},
 notes:{
  attack:'It draws back with the tail bent, darts forward, snaps the jaws shut and tears sideways.',
  settle:'It glides down onto its belly, lays the back fins together and lets the glow die.',
  sleep:'It lies on the ground like a ridge of blackstone. The tail tip stirs now and then.',
  wake:'The eyes light up, a beat of the tail runs forward through the body and lifts it into the air.',
  death:'It twists, the glow goes out and it sinks and keels over onto its flank.'},
 paints:{
  head:map(scale(3,2.5),{front:face,side:cheek}),
  jaw:f=>f.side===4?tone(colors.hide,f.edge?1:0):scale(5,1.6)(f),
  teeth:f=>tone(colors.tooth,(f.around%2?4:1.6)+f.noise(2,1)),
  hump:scale(8,2.8),trunk:map(scale(9,2.3),{side:flank}),
  stalk:scale(4,2.2),
  fin:edge(false),low:edge(true),
  // Only the outermost texel glows.
  tip:f=>(f.wx>0?f.i===f.W-1:f.i===0)?mane()[f.noise(3,1)>.5?2:1]:tone(slate,2.8+(f.noise(6,2)-.5)*1.6),
  lid:scale(2,1.6)
 },
 build(part){
  const body=part('body','root',[0,11,-1])
  body(0,6.6,-2.2,8,8,7,'hump')
  const head=part('head','body',[0,10,-5])
  head(0,7.4,-9,8,5,8,'head')
  head(0,6.6,-9.6,7,1,6,'teeth')
  part('jaw','head',[0,7,-6])(0,5.2,-9.2,7,2,7,'jaw')
  for(const s of sides)part('fx_lid_'+side(s),'head',[s*3.2,9.6,-13])(s*3.2,7.6,-12.2,2,2,2,'lid',{inflate:.3})
  const trunk=part('trunk','body',[0,11,1])
  trunk(0,6,5.4,9,10,10,'trunk')
  const stalk=part('stalk','trunk',[0,11.4,10])
  stalk(0,8.4,12.4,6,6,6,'stalk')
  const tail=part('tail','stalk',[0,11.4,15])
  tail(0,9.7,17,3,4,6,'stalk')
  // The fork: steps up and back, and a shorter lobe down.
  ;[[18.4,4,12.6],[20.2,5,14.6],[22,5,17.2]].forEach(([z,h,y],i)=>tail(.3*(i%2?1:-1),y,z,1,h,2,'fin'))
  ;[[18.8,4,7],[20.6,4,4.8]].forEach(([z,h,y],i)=>tail(.3*(i%2?-1:1),y,z,1,h,2,'low'))
  tail.locator('tail_fire',[0,21.5,22.5])
  for(const s of sides){
   const n=side(s)
   // Tall stepped fins that open like a V.
   const fin=part('fin_'+n,'trunk',[s*2.8,15.8,4])
   ;[[1.4,5],[3.3,9],[5.2,13],[7.1,8]].forEach(([z,h],i)=>fin(s*(2.9+.3*(i%2)),15.4,z,1,h,2,'fin'))
   const wing=part('wing_'+n,'body',[s*3.6,8.4,-1])
   ;[[5.6,-2.2,5,3],[7,.2,6,2],[8.4,2.1,6,2]].forEach(([x,z,w,d],i)=>wing(s*x,8+.25*(i%2),z,w,1,d,'tip'))
  }
 },
 hover:2.9,fires:['tail_fire'],
 pace:{},
 touch:[['head','body'],['trunk','body'],['stalk','trunk'],['tail','stalk'],['fin','trunk'],['wing','body'],['wing','trunk'],...['settle','sleep','wake','death','attack'].flatMap(c=>[['fin','fin',c],['fin','body',c],['jaw','body',c]])],
 pose(q){motion[q.action](q)}
}
const fins=(q,open,x=0)=>{for(const s of sides)q.turn('fin_'+side(s),x,0,s*open)}
const wings=(q,f)=>{for(const s of sides)q.turn('wing_'+side(s),...f(s))}
function stance(q,k=1){fins(q,13*k,4*k);wings(q,s=>[0,-s*12*k,-s*24*k]);q.turn('head',2*k);q.turn('stalk',-6*k);q.turn('tail',-8*k)}
// A slow bend that starts behind the head and grows toward the tail, as fish swim.
const swim=(q,amp,cycles=1)=>spine.forEach((b,i)=>q.turn(b,0,amp*[.5,1,1.5][i]*(wave(q.u,-.12*i,cycles)-(q.action==='idle'?wave(0,-.12*i):0))))
function lie(q,k){
 q.move('body',0,-5.1*k,0)
 fins(q,4*k,38*k)
 wings(q,s=>[0,-s*20*k,s*3*k])
 q.turn('head',0);q.turn('stalk',-5*k);q.turn('tail',0,0,0)
}
const motion={
 idle(q){
  const u=q.u,look=q.key([[0,0],[1.4,0],[2,1],[2.8,1],[3.5,0]])
  stance(q);swim(q,4)
  q.move('body',0,.55*(1-cos(2*PI*u)),0)
  q.turn('head',1*wave(u),-9*look,-3*look)
  q.turn('jaw',2.5*(1-cos(4*PI*u))/2)
  fins(q,2.5*wave(u,0,1))
  wings(q,s=>[0,0,s*4*wave(u,0,1)])
  blink(q,.7,3.7)
 },
 walk(q){
  const u=q.u
  stance(q);swim(q,6.5)
  q.move('body',.5*wave(u,.2),.8+.6*wave(u,.1),0)
  q.turn('body',1.5*wave(u,.3),-2.5*wave(u,.12),2.5*wave(u,.05))
  q.turn('head',0,2*wave(u,.1))
  fins(q,2*wave(u,.1))
  wings(q,s=>[0,0,s*6*wave(u,.1+.05*s)])
  lids(q,0)
 },
 run(q){
  const u=q.u
  stance(q);swim(q,9)
  q.move('body',.5*wave(u,.2),1.4+.5*wave(u,.1),0)
  q.turn('body',5+1*wave(u,.3),-3.5*wave(u,.12),2*wave(u,.05))
  q.turn('head',-4,3*wave(u,.1))
  q.turn('jaw',9)
  fins(q,-5,12)
  wings(q,s=>[0,-s*26,s*(8+3*wave(u,.1))])
  lids(q,0)
 },
 attack(q){
  const t=q.t,S=q.strike,back=q.key([[0,0],[.32,1],[.42,1.05],[S,0]]),dash=q.key([[0,0],[.42,0],[S,1],[.8,1.02],[1.3,0]]),gape=q.key([[0,0],[.32,.7],[S-.08,1],[S+.02,0],[1.3,0]])
  const tear=t<S?0:sin(2*PI*3.2*(t-S))*(1-smooth((t-S-.15)/.4))
  stance(q)
  q.move('body',0,1.4*back-.3*dash,4.5*back-7.5*dash)
  q.turn('body',-7*back+4*dash,7*tear,-9*tear)
  q.turn('head',-13*gape,8*tear,-5*tear)
  q.turn('jaw',34*gape)
  fins(q,-7*dash,10*dash)
  wings(q,s=>[0,-s*18*dash,s*(-12*back+14*dash)])
  // The tail cocks to one side and whips straight with the dash.
  spine.forEach((b,i)=>q.turn(b,0,key(t-.04*i,[[0,0],[.34,[5,9,13][i]],[.42,[5,9,13][i]],[S+.02,-[3,6,9][i]],[.9,[1,2,3][i]],[1.16,0]])))
  lids(q,t>S-.03&&t<S+.16?1:0)
 },
 settle(q){
  const t=q.t,k=q.key([[0,0],[.2,-.05],[1.3,1.01],[1.8,1]]),e=smooth((t-.2)/1.1)
  stance(q,1-e);lie(q,k)
  spine.forEach((b,i)=>q.turn(b,0,[2,4,7][i]*sin(2*PI*.9*(t-.06*i))*hold(t,.1,.35,.6,1.3)))
  q.clear(['body'])
  lids(q,smooth((t-1.2)/.35))
 },
 sleep(q){
  const b=(1-cos(4*PI*q.u))/2
  lie(q,1)
  q.turn('head',-2.6*b)
  fins(q,2.5*b,-3*b)
  q.turn('tail',0,7*beat(q.t,1.6,.6)-5*beat(q.t,2.5,.5))
  q.clear(['body'])
  lids(q,1)
 },
 wake(q){
  const t=q.t,k=q.key([[0,1],[.45,1],[1.25,-.05],[1.7,0]]),e=1-smooth((t-.4)/.9)
  stance(q,1-e);lie(q,k)
  ;[...spine].forEach((b,i)=>q.turn(b,0,[4,8,13][i]*sin(2*PI*1.1*(t-.25+.08*i))*hold(t,.2,.45,.8,1.45)))
  wings(q,s=>[0,0,s*16*sin(2*PI*1.4*(t-.45))*hold(t,.45,.6,.9,1.3)])
  q.clear(['body'])
  lids(q,1-smooth((t-.1)/.2))
 },
 hit(q){
  const k=q.key([[0,0],[.1,1,'out'],[.2,.8],[.5,0]])
  stance(q)
  q.move('body',0,.5*k,2.2*k)
  q.turn('body',-6*k,9*k,-9*k)
  q.turn('head',-5*k,8*k)
  q.turn('jaw',16*k)
  spine.forEach((b,i)=>q.turn(b,0,[4,8,11][i]*k))
  fins(q,9*k)
  lids(q,q.t>.03&&q.t<.32?1:0)
 },
 death(q){
  const t=q.t,twist=q.key([[0,0],[.18,1,'out'],[.5,-.5],[.8,0]]),fall=q.key([[0,0],[.35,0],[1.05,1,'in']]),roll=q.key([[0,0],[.3,0],[1.05,.8],[1.4,1]]),knock=ring(t,1.4,2.6,7)
  stance(q,1-fall)
  fins(q,2*fall,34*fall)
  wings(q,s=>s<0?[0,0,-84*fall]:[0,-30*fall,-20*fall])
  q.move('body',0,1.6*abs(twist)*(1-fall),0)
  q.turn('body',-8*twist,10*twist,-90*roll+4*knock)
  q.turn('jaw',18*abs(twist)*(1-fall)+13*smooth((t-1.4)/.4))
  spine.forEach((b,i)=>q.turn(b,0,[5,10,14][i]*twist))
  q.rest(['body','head','jaw','trunk','stalk','tail','wing_left','wing_right','fin_left','fin_right'],fall)
  lids(q,smooth((t-1.4)/.3))
 }
}
