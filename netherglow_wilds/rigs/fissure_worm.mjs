// The Fissure Worm: a thick worm in blackstone rings. Fire shows in the seams between them. Four plates close over a
// throat full of lava and open like a flower.
import {sides,side,wave,smooth,hold,beat,ring} from './kit.mjs'
import {colors,tone,hide,rock,crust,map} from './paints.mjs'
import {mane} from '../paint.mjs'
const {sin,cos,PI,abs}=Math
// A ring of armor over hot flesh. The rim of the plate is worn bright.
const band=(base,seed)=>{
 const plate=crust(rock({base,seed}),hide({base:2.3,seed:seed+3}),f=>f.side===4?.2:f.wall?.04+f.j/f.H*.16:0,seed+5,3)
 return f=>f.side===5?tone(colors.tooth,.9+(f.k%2?.9:0)+(f.noise(3,2)-.5)):plate(f)
}
const seam=f=>tone(mane(),1.6+(f.noise(5,2)-.5)*2.6+(f.noise(2,1)>.8?1:0))
const bar=['........','..n..n..','.nBnnBn.','.nBooBn.','..naan..','..noon..','...nn...','........']
const petal=(seed)=>map(crust(rock({base:3,seed}),hide({base:2.4,seed:seed+1}),()=>.12,seed+2,3),{})
// The inside of a plate: teeth along the rim, glowing gums. inner names the face that looks into the mouth.
const gum=(rule,inner)=>f=>{
 const upright=inner==='left'||inner==='right',z=f.k,x=upright?f.y:f.i,w=upright?f.H:f.W
 if(f.side===1)return x%3===2?colors.char[2]:tone(colors.tooth,3.6+f.noise(5,1)*1.6)
 if(f.face!==inner)return rule(f)
 if(z<2)return x%2?colors.char[1]:tone(colors.tooth,z?3.4:5)
 if(x===0||x===w-1)return z%2?colors.tooth[4]:colors.char[1]
 return tone(mane(),z*.5+(f.noise(4,2)-.5)*1.6)
}
const chain=['tail_0','tail_1','tail_2']
export default {
 id:'fissure_worm',color:'#292129',overlay:'#e24716',size:{width:1,height:1.6},view:{span:68,center:13,yaw:.75,pitch:.3},
 story:'Most fissures in the Nether are not cracks in the rock. They are the ones it left behind. It feels footsteps through the ground, rises beside them and opens up to see who it is.',
 words:{hit:'lunge',fade:'The seams and the throat fade'},
 strike:.48,lengths:{idle:4.8,walk:1.8,run:.9,attack:1.35,settle:1.8,sleep:4,wake:1.8,hit:.5,death:2.4},
 notes:{
  attack:'It rears up with the plates wide open, then the whole front end drops forward and snaps shut.',
  settle:'The front end sinks to the ground, the plates close tight and the tail curls around.',
  sleep:'It lies in a curve like a crack that has cooled. A swell runs through the rings now and then.',
  wake:'The seams light up from tail to head, it rises and opens the plates in a wide yawn.',
  death:'It stretches up straight, sways and comes down like a felled tree. The plates fall open.'},
 paints:{
  big:band(2.7,3),mid:band(2.5,7),small:band(2.4,11),
  seam,hood:map(band(2.9,14),{top:bar}),
  petal_up:gum(map(petal(4),{top:['...BB...','..BnnB..','..BooB..','.BnaanB.','.BnoonB.','..BnnB..','...BB...','........']}),'bottom'),
  petal_down:gum(petal(8),'top'),petal_left:gum(petal(12),'right'),petal_right:gum(petal(15),'left'),
  throat:f=>tone(mane(),3.2+(f.edge>0?1.3:0)+(f.noise(6,1)-.5)*1.4),
  spike:f=>tone(mane(),5-(f.D-1-f.k)*.8+(f.noise(4,1)-.5)*1.4)
 },
 build(part){
  // Rings that overlap a narrower, glowing core.
  const body=part('body','root',[0,5,0])
  body(0,0,.4,11,9,8,'big')
  body(0,1,4.6,8,7,4,'seam')
  chain.reduce((parent,b,i)=>{
   const z=[8.6,15,20.6][i],w=[10,8,6][i],h=[8,7,5][i],d=[7,6,6][i]
   const tail=part(b,parent,[0,3.4,z-3.4])
   tail(0,0,z,w,h,d,['big','mid','small'][i])
   if(i<2)tail(0,.8,z+3.6,w-3,h-2,4,'seam')
   else tail(0,1.2,z+4,2,3,4,'spike')
   return b
  },'body')
  const neck=part('neck','body',[0,6,-.6])
  neck(0,7.6,-.4,8,3,6,'seam')
  neck(0,9.2,-.4,10,7,8,'mid')
  const nape=part('nape','neck',[0,15,-.4])
  nape(0,15.4,-.4,7,2,6,'seam')
  nape(0,16.6,-.4,9,6,8,'mid')
  const head=part('head','nape',[0,20,-1])
  head(0,16.8,-5.6,8,7,5,'seam')
  head(0,15.6,-8.8,11,10,5,'hood')
  head(0,17.8,-11.6,6,6,2,'throat')
  part('up','head',[0,25,-11])(0,23.2,-14.8,8,2,8,'petal_up')
  part('down','head',[0,16.4,-11])(0,16.2,-14.8,8,2,8,'petal_down')
  for(const s of sides)part(side(s),'head',[s*4.8,20.6,-11])(s*4.6,17.2,-14.6,2,7,8,'petal_'+side(s))
 },
 follow:[{bone:'tail_2',hz:1.6,damp:.5,limit:14}],
 pace:{},
 touch:[['tail','body'],['tail','tail'],['neck','body'],['nape','neck'],['head','nape'],['up','head'],['down','head'],['left','head'],['right','head'],['up','left'],['up','right'],['down','left'],['down','right'],['head','neck'],['nape','body'],
  ...['attack','settle','sleep','wake','death'].flatMap(c=>[['head','body',c],['down','body',c],['tail','head',c],['left','tail',c],['right','tail',c],['tail','nape',c],['tail','neck',c]])],
 pose(q){motion[q.action](q)}
}
// 0 closes the plates to a point, 1 opens them wide.
function open(q,k){q.turn('up',9-52*k);q.turn('down',-9+52*k);q.turn('left',0,9-52*k);q.turn('right',0,-9+52*k)}
// The front end stands in a swan's curve.
function stance(q,k=1){q.turn('neck',-16*k);q.turn('nape',8*k);q.turn('head',12*k)}
const snake=(q,amp,cycles=1)=>chain.forEach((b,i)=>q.turn(b,0,amp*(.7+.3*i)*(wave(q.u,-.17*i,cycles)-(q.action==='idle'?wave(0,-.17*i):0))))
// Flat on the ground in an open curve.
function lie(q,k,round=k){
 q.turn('neck',88*k,0,0);q.move('neck',0,-1.2*k,-1.6*k)
 q.turn('nape',0,0,14*round);q.turn('head',-88*k,0,10*round*0)
 chain.forEach((b,i)=>q.turn(b,0,[-24,-34,-36][i]*round))
}
const motion={
 idle(q){
  const u=q.u,t=q.t,look=q.key([[0,0],[1,0],[1.7,1],[2.3,1],[3.2,-1],[3.8,-1],[4.6,0]])
  stance(q);snake(q,5)
  open(q,.12+.09*(1-cos(4*PI*u))+.35*hold(t,2.4,2.8,3,3.4))
  q.turn('neck',2*wave(u,0,2),6*look,3*wave(u))
  q.turn('nape',2*wave(u,-.12,2)-2*wave(0,-.12),7*look)
  q.turn('head',2*wave(u,-.24,2)-2*wave(0,-.24),11*look)
 },
 walk(q){
  const u=q.u
  stance(q);snake(q,9)
  // A swell runs from the tail to the head and pushes the body along.
  q.move('body',.8*wave(u,.12),.35*(1+wave(u,.1)),.8*wave(u,.3))
  q.turn('body',0,3.5*wave(u,.15))
  q.turn('neck',8+6*wave(u,-.05),-3*wave(u,.1),2*wave(u))
  q.turn('nape',5*wave(u,-.2),-2*wave(u))
  q.turn('head',-8-8*wave(u,-.15),-3*wave(u,-.05))
  chain.forEach((b,i)=>q.move(b,0,.35*(1+wave(u,.25+.17*i)),-.6*(1+wave(u,.4+.17*i))/2))
  open(q,.12+.06*wave(u,.2))
 },
 run(q){
  const u=q.u
  stance(q,.6);snake(q,13)
  q.move('body',1.1*wave(u,.12),.4*(1+wave(u,.1,2)),0)
  q.turn('body',0,6*wave(u,.15))
  q.turn('neck',34+4*wave(u,0,2),-6*wave(u,.05));q.turn('nape',8,-5*wave(u,-.1));q.turn('head',-42-4*wave(u,0,2),6*wave(u,-.1))
  open(q,.42+.1*wave(u,.2,2))
 },
 attack(q){
  const t=q.t,S=q.strike,up=q.key([[0,0],[.36,1],[.42,1.03],[S,0,'in']]),down=q.key([[0,0],[.42,0],[S,1,'in'],[.85,1],[1.3,0]])
  const gape=q.key([[0,.12],[.3,1],[S,1],[S+.08,-.05,'in'],[.8,0],[1.35,.12]]),shake=sin(2*PI*5*(t-S-.08))*hold(t,S+.06,S+.12,.8,.95)
  stance(q)
  open(q,gape)
  q.turn('neck',-16*up+44*down,4*shake);q.turn('nape',-14*up+16*down,5*shake);q.turn('head',10*up-34*down,9*shake,5*shake)
  q.move('body',0,0,1.6*up-3.4*down)
  chain.forEach((b,i)=>q.turn(b,0,(i%2?-9:9)*up))
 },
 settle(q){
  const t=q.t,k=q.key([[0,0],[.15,-.03],[1.2,1.01],[1.8,1]]),e=smooth((t-.3)/1.4)
  stance(q,1-smooth(t/1.1));lie(q,k,e)
  open(q,.12*(1-smooth(t/.6)))
  q.clear(['head','up','down','left','right'])
 },
 sleep(q){
  const b=(1-cos(4*PI*q.u))/2,swell=i=>beat(q.t,1.2+.35*i,.5)
  lie(q,1,1);open(q,0)
  q.move('body',0,.35*b,0)
  chain.forEach((n,i)=>q.move(n,0,.45*swell(2-i),0));q.move('neck',0,.4*swell(3),0)
  q.clear(['head','up','down','left','right'])
 },
 wake(q){
  const t=q.t,k=q.key([[0,1],[.3,1],[1.1,-.04],[1.8,0]]),e=1-smooth((t-.3)/1)
  stance(q,1-smooth(1-(t-.3)/.8));lie(q,k,e)
  const yawn=hold(t,.75,1.05,1.2,1.6)
  open(q,.12*smooth((t-.8)/.8)+.95*yawn)
  q.turn('head',-16*yawn,0,6*sin(2*PI*2*(t-1))*yawn)
  if(k>.02)q.clear(['head','up','down','left','right'])
 },
 hit(q){
  const k=q.key([[0,0],[.1,1,'out'],[.2,.8],[.5,0]])
  stance(q)
  open(q,.12-.14*k)
  q.turn('neck',-10*k,0,-7*k);q.turn('nape',-9*k,9*k,-6*k);q.turn('head',-8*k,14*k)
  q.move('body',0,0,1*k)
  chain.forEach((b,i)=>q.turn(b,0,(i%2?-8:8)*k))
 },
 death(q){
  const t=q.t,up=q.key([[0,0],[.4,1],[.75,1],[1.15,0]]),sway=sin(2*PI*1.6*t)*hold(t,.2,.4,.6,.85),fall=q.key([[0,0],[.75,0],[1.2,1,'in']]),knock=ring(t,1.2,3,7),limp=smooth((t-1.15)/.5)
  q.still=smooth((t-1)/.3)
  stance(q,1-Math.max(up,smooth(fall)))
  open(q,.12+.7*up*(1-fall)-.12*fall+.6*limp)
  q.turn('down',-31*limp)
  q.turn('neck',2*up+88*fall-4*abs(knock),0,7*sway);q.move('neck',0,-1.2*fall,-1.6*fall)
  q.turn('nape',0,0,6*sway+10*limp);q.turn('head',-20*up*(1-fall)-88*fall,0,6*limp)
  chain.forEach((b,i)=>q.turn(b,0,[10,-16,-20][i]*limp))
  q.clear(['head','up','down','left','right','nape'])
 }
}
