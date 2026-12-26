// The Ember Gnasher: a floating box of netherrack that is all jaw. Two rows of teeth wrap around the front, and
// the rear half dissolves into fire that frays into loose sparks.
import {wave,smooth,hold,beat,ring} from './kit.mjs'
import {colors,tone,hide,char,crust,map,blaze} from './paints.mjs'
import {mane} from '../paint.mjs'
const {sin,PI}=Math
const skin=crust(hide({base:2.5,seed:3}),char({base:3.2,seed:8}),()=>.2,5)
// Teeth stand two texels wide. The dark line between them shifts from tooth to tooth.
const teeth=(rows,up)=>f=>{
 const r=up?f.H-1-f.y:f.y
 if(!f.wall||f.side===3||r>=rows||f.side!==1&&f.k>f.D-3-(f.noise(5,1)>.5?1:0))return skin(f)
 const c=f.side===1?f.x:f.k+1,gap=c%3===2
 return tone(colors.tooth,(gap?1.6:3.7)+(f.noise(2,1)-.5)*1.4-(r===rows-1?1.1:0)+(r===0&&!gap?.8:0))
}
const jawface=(rows,up,tongue)=>{
 const wall=teeth(rows,up)
 return f=>{
  if(up?f.side===5:f.side===4)return f.edge<1&&f.k<f.D-2?tone(colors.tooth,f.x%3===2?1.4:3.4):tone(colors.char,f.edge<2?.6:1.4+f.noise(9,2)*1.6)
  return wall(f)
 }
}
// Loose sparks behind the ragged end, each on its own beat.
const sparks=[[3.6,13,15],[-3.2,11.5,16.5],[1,14.6,13.6],[4.6,6.4,15.6],[-4.2,5,14.8],[-1,8.6,17.5]],loose=sparks.map((_,i)=>'spark_'+i)
const flame=(root,from,to,seed)=>blaze(skin,{root,from,to,seed})
export default {
 id:'ember_gnasher',color:'#7d0e1c',overlay:'#eedcb8',size:{width:.9,height:.95},view:{span:46,center:9,yaw:.7,pitch:.34},
 story:'A block of netherrack that caught fire and never stopped being hungry. It has no eyes and no legs. It drifts after anything warm, teeth first, and leaves a trail of sparks.',
 words:{hit:'bite',fade:'The burning half fades'},
 strike:.46,lengths:{idle:3.2,walk:1.2,run:.7,attack:1.2,settle:1.5,sleep:4,wake:1.3,hit:.45,death:2.2},
 notes:{
  attack:'It backs up with a widening grin, shoots forward and clamps the jaws shut with a shake.',
  settle:'It sinks to the ground, lets the jaw rest and the fire burns down to embers.',
  sleep:'It lies flat like a scorched log. The jaw opens a crack with every breath.',
  wake:'The jaws yawn wide, the fire catches again and lifts it off the ground.',
  death:'It bucks, the fire goes out and the box drops, rolls onto a flank and lies with its mouth open.'},
 paints:{
  upper:jawface(2,true),lower:jawface(2,false),
  gullet:f=>f.side===1?tone(colors.fire,f.edge<1?0:1.2+f.noise(3,1)*2):tone(colors.char,.4+f.noise(3,2)*1.4),
  collar:skin,
  front:flame(1,1.5,15,2),rear:flame(1,-4,12.6,2),
  core:f=>tone(mane(),4.4+f.noise(6,1)*1.4-(f.side===5?1:0)),
  spark:f=>mane()[4]
 },
 ragged:['front','rear'],
 build(part){
  const body=part('body','root',[0,8.5,0])
  const head=part('head','body',[0,8.5,1])
  head(0,3.75,-.5,10,10,3,'collar')
  head(0,9.5,-7,10,4,10,'upper')
  head(0,5.5,-5.6,8,6,9,'gullet')
  part('jaw','head',[0,6.4,-1.5])(0,3.5,-7,10,4,10,'lower')
  const waist=part('waist','body',[0,8.75,1])
  waist(0,3.5,4,10,10,6,'front')
  waist(0,5.5,5.5,6,6,7,'core')
  const tail=part('tail','waist',[0,8.5,7])
  tail(0,3.75,10.25,10,10,7,'rear',{inflate:-.25})
  tail(0,6.5,10,4,4,5,'core')
  tail.locator('tail_fire',[0,9,13])
  sparks.forEach(([x,y,z],i)=>part('spark_'+i,'tail',[x,y,z])(x,y-.5,z,1,1,i%2?1:2,'spark'))
 },
 hover:3.5,fires:['tail_fire'],adrift:loose,drops:loose,
 follow:[{bone:'waist',hz:2,damp:.45,limit:14},{bone:'tail',hz:2.4,damp:.4,limit:18}],
 pace:{},touch:[['spark','tail'],['spark','waist'],['waist','head'],['tail','waist']],
 pose(q){motion[q.action](q)}
}
// The sparks drift backward and up and are pulled in again. k scales the drift.
function drift(q,k=1){
 sparks.forEach((_,i)=>{const c=1+i%3,p=i*.37;q.move('spark_'+i,.6*wave(q.u,p+.2,c)*k,.9*wave(q.u,p,c)*k,1.1*wave(q.u,p+.3,c)*k);q.turn('spark_'+i,0,40*wave(q.u,p,c)*k)})
}
// The same at rest. It starts from a straight line, where every other clip picks it up.
const sway=(q,amp,u)=>['waist','tail'].forEach((b,i)=>q.turn(b,0,amp*(1+.3*i)*(wave(u,-.16*i)-wave(0,-.16*i))))
const swim=(q,amp,cycles=1)=>q.chain(['waist','tail'],1,{amp,grow:1.3,lag:.16,cycles})
// On the ground: no hover, tail straight and the sparks burnt down onto the box.
function lie(q,k){
 q.move('body',0,-3.5*k,0)
 sparks.forEach(([x,y,z],i)=>q.move('spark_'+i,-x*.3*k,(8.6-y)*k,(-5-i*.4)*k))
}
const motion={
 idle(q){
  const u=q.u,t=q.t,chew=hold(t,1.5,1.6,2.1,2.3)
  q.move('body',0,.45*(1-Math.cos(2*PI*u)),0)
  q.turn('head',1.2*wave(u,-.1),2.5*wave(u,0))
  q.turn('jaw',5*(1-Math.cos(2*PI*u))/2+7*chew*Math.abs(sin(2*PI*2.5*(t-1.5))))
  sway(q,4,u);drift(q)
 },
 walk(q){
  const u=q.u
  q.move('body',.6*wave(u,.1),.5+.7*wave(u,0,2),0)
  q.turn('body',2*wave(u,.2,2),3*wave(u),3*wave(u,.15))
  q.turn('jaw',6+3*wave(u,.1,2))
  swim(q,10);drift(q,1.2)
 },
 run(q){
  const u=q.u
  q.move('body',0,1+.6*wave(u),0)
  q.turn('body',7+2*wave(u,.25),2*wave(u,.1),5*wave(u,.1))
  q.turn('head',-5)
  q.turn('jaw',18+7*wave(u,.2))
  swim(q,12);drift(q,1.4)
 },
 attack(q){
  const t=q.t,S=q.strike,back=q.key([[0,0],[.3,1],[.38,1.05],[S,0]]),dash=q.key([[0,0],[.38,0],[S,1],[.68,1.02],[1.2,0]])
  const gape=q.key([[0,0],[.3,.8],[S-.07,1],[S+.02,0],[1.2,0]]),shake=t<S?0:sin(2*PI*5*(t-S))*(1-smooth((t-S-.1)/.35))
  q.move('body',0,1.2*back+.4*dash,4*back-7*dash)
  q.turn('body',-8*back+4*dash,0,0)
  q.turn('head',-15*gape,11*shake,-8*shake)
  q.turn('jaw',44*gape)
  drift(q,1+dash)
 },
 settle(q){
  const t=q.t,k=q.key([[0,0],[.2,-.06],[1,1],[1.5,1]])
  lie(q,k);drift(q,1-smooth(t/1))
  q.turn('body',3*beat(t,.55,.5)*(1-smooth((t-.7)/.3)))
  q.turn('jaw',14*hold(t,.05,.3,.4,.65))
 },
 sleep(q){
  const b=(1-Math.cos(2*PI*2*q.u))/2
  lie(q,1)
  q.turn('head',-5*b)
  q.turn('jaw',5*b)
 },
 wake(q){
  const t=q.t,k=q.key([[0,1],[.35,1],[.95,-.1],[1.3,0]])
  lie(q,k);drift(q,smooth((t-.4)/.9))
  const yawn=hold(t,.1,.42,.6,.95)
  q.turn('head',-24*yawn)
  q.turn('jaw',24*yawn)
  q.turn('body',0,0,6*sin(2*PI*2.5*(t-.75))*hold(t,.75,.85,1,1.25))
 },
 hit(q){
  const k=q.key([[0,0],[.08,1,'out'],[.16,.85],[.45,0]])
  q.move('body',.5*k,.8*k,2.6*k)
  q.turn('body',-9*k,8*k,-7*k)
  q.turn('jaw',22*k)
  drift(q,1+k)
 },
 death(q){
  const t=q.t,buck=q.key([[0,0],[.14,1,'out'],[.42,.2],[.6,0]]),fall=q.key([[0,0],[.35,0],[.75,1,'in']]),roll=q.key([[0,0],[.75,0],[1.25,1]]),knock=ring(t,.75,3,7)
  q.still=smooth((t-.8)/.3)
  q.move('body',0,1.6*buck,1.5*buck)
  q.turn('body',-14*buck+2.5*knock,0,-90*roll+4*ring(t,1.25,3,7))
  q.turn('head',-8*buck,0,0)
  q.turn('jaw',26*buck+4+16*smooth((t-1.2)/.45)-4*(1-smooth(t/.2)))
  drift(q,1-smooth(t/.5))
  q.rest(['body','head','jaw','waist','tail'],fall)
  // The sparks go out and drop with the ash.
  sparks.forEach(([x,y,z],i)=>{const k=smooth((t-.5-i*.06)/.7);q.move('spark_'+i,-x*.4*k,(8.5-y)*.7*k,(9-z)*k)})
 }
}
