// The Glowcore Golem: a wide head on a stone column that floats like a blaze. Four leaning slabs circle around it
// and a loose lump of glowstone turns below the column. A crest of fire runs over the head and down the brow.
import {sides,side,wave,smooth,hold,beat,ring,lids,blink} from './kit.mjs'
import {rotation,mul,euler} from './matrix.mjs'
import {colors,tone,hide,rock,crust,map} from './paints.mjs'
import {mane} from '../paint.mjs'
const {sin,cos,PI,abs}=Math
const face=[
 '............',
 '............',
 '.........b..',
 '...b........',
 '..bB....bB..',
 '.bBBb..nBBb.',
 'bBnnnkknnnBb',
 'BbwwykkwwybB',
 'bBBbbkkbBBbb',
 'nbbBbnnbbnbn']
const mixed=(base,seed,where)=>crust(hide({base,seed}),rock({seed:seed+3}),where,seed+5)
// Blackstone caps at both ends of a slab, netherrack between them and a few grains of glowstone.
const slab=f=>{
 const n=Math.min(f.j,19-f.j),grain=f.noise(31,1)
 if(f.wall&&n>4&&grain>.95)return colors.stone[grain>.98?4:2]
 return mixed(2.7,4,()=>f.wall?1.15-n*.17:1)(f)
}
// A tongue of the crest. It is white-hot at the loose end.
const crest=f=>tone(mane(),(f.H<4?4.2:5.2)-f.j*1.15+(f.noise(4,1)-.5)*1.6-(f.side===5?1:0))
// Four slabs on a ring around the body, a quarter turn apart.
const slabs=[45,135,225,315],R=13.5,A=2
export default {
 id:'glowcore_golem',color:'#5c0a16',overlay:'#ffc06a',size:{width:1.6,height:2.2},view:{span:76,center:17,yaw:.6,pitch:.3},
 story:'A heap of netherrack and blackstone that a lump of glowstone learned to carry around. It floats, and its four slabs circle around it, held by nothing but the pull of the core. When it rests, the slabs touch down, the crest burns down and it passes for a pile of rubble.',
 words:{hit:'slam',fade:'The fire of the crest and the embers in its core fade'},
 strike:.5,lengths:{idle:6,walk:3,run:1.5,attack:1.6,settle:1.9,sleep:4,wake:1.7,hit:.5,death:2.8},
 notes:{
  attack:'It rises while the slabs fly up and whirl, then slams all four into the ground at once.',
  settle:'One slab after the other touches down and the column sinks onto the core.',
  sleep:'It stands like a pile of rubble with a dark crest. Only a slow breath moves the head.',
  wake:'The core lifts the column, the slabs leave the ground one by one and start to circle again and the crest flares.',
  death:'The core drops dead and rolls away. The slabs fall and topple outward, the column tips over and the head slips off.'},
 paints:{
  head:map(mixed(2.7,3,f=>f.wall?(f.y-3.5)*.13:.12),{front:face}),
  column:mixed(2.4,8,f=>f.wall?.16+(f.y>8?.25:0):.6),
  slab,crest,
  core:f=>{const k=f.noise(3,2),n=f.noise(8,1);return f.edge===0&&n<.55?rock({base:1.6,seed:2})(f):k>.74?mane()[3]:tone(colors.stone,1.2+k*3+(n>.7?1:0))},
  lid:rock({base:1.4,seed:2})
 },
 build(part){
  const body=part('body','root',[0,22,0])
  body(0,14,0,5,10,5,'column')
  const head=part('head','body',[0,24,0])
  head(0,23,0,12,10,10,'head')
  for(const [z,h,x] of [[-4.2,3,.4],[-2.5,5,-.35],[-.8,4,.4],[.9,6,-.35],[2.6,4,.4],[4.2,3,-.3]])head(x,33,z,1,h,2,'crest')
  head(.45,29,-5.6,2,4,1,'crest')
  head(-1.4,31,-5.6,1,2,1,'crest')
  for(const s of sides)part('fx_lid_'+side(s),'head',[s*2.5,26,-5])(s*2.5,25,-5,3,1,1,'lid',{inflate:.2})
  // Core and slabs hang on the root, because nothing but the pull of the core ties them to the body.
  part('orbit','root',[0,9,0]).locator('core_fire',[0,11.5,0])
  part('core','orbit',[0,9,0])(0,6.5,0,5,5,5,'core')
  part('halo','root',[0,14,0])
  part('ring','halo',[0,14,0])
  slabs.forEach((a,i)=>{
   const x=R*sin(a*PI/180),z=R*cos(a*PI/180)
   part('slab_'+i,'ring',[x,14,z])(x,4,z,7,20,5,'slab',{turn:[0,a,0]})
  })
 },
 fires:['core_fire'],hover:1.9,adrift:['orbit','core','halo','ring',...slabs.map((_,i)=>'slab_'+i)],drops:['head'],
 // The ring and the core keep circling at their own speed through every waking clip.
 spin:{bones:{ring:1,orbit:-2},rate:{idle:60,walk:120,run:240}},
 pace:{},
 touch:['settle','sleep','wake','death'].flatMap(c=>[['core','body',c],['core','head',c],['head','body',c]]),
 pose(q){motion[q.action](q)}
}
// Everything that floats moves together. The slabs follow the body a little later in the idle bob.
function carry(q,x,y,z){for(const b of ['body','orbit','halo'])q.move(b,x,y,z)}
const tilt=(q,k=1)=>q.turn('core',35*k,0,45*k)
// One slab in its own directions: out from the center, up, lean of the top toward the center and a rock sideways.
function place(q,i,{out=0,y=0,lean=9,rock=0}){
 const a=slabs[i]*PI/180,own=[[0,slabs[i],0],[lean,0,0],[0,0,rock],[0,-slabs[i],0]].map(rotation).reduce(mul)
 q.move('slab_'+i,out*sin(a),y,out*cos(a))
 q.bones['slab_'+i].rotation=euler(own)
}
// k lowers the body onto the core, down lands the core.
function lie(q,k,down){
 q.move('body',0,-9*k,0)
 q.turn('head',6*k)
 tilt(q,1-down)
 q.move('orbit',0,-6.5*down,0)
}
const each=(q,f)=>slabs.forEach((_,i)=>place(q,i,f(i)))
// Slabs rise and sink one after the other, like the rods of a blaze.
const bob=(q,amp=A,cycles=1)=>each(q,i=>({y:amp*wave(q.u,i*.25,cycles),lean:9+1.6*wave(q.u,i*.25+.2,cycles),out:.5*wave(q.u,i*.25+.4,cycles)}))
// The slabs stand on the ground and lean on nothing, the core lies below the column.
const rest=k=>i=>({y:-4*k+A*wave(0,i*.25)*(1-k),lean:9+1.6*wave(0,i*.25+.2)*(1-k)-6*k,out:.5*wave(0,i*.25+.4)*(1-k)-.5*k})
const motion={
 idle(q){
  const u=q.u,look=q.key([[0,0],[1.8,0],[2.4,1],[3.6,1],[4.3,0]])
  carry(q,0,.7*(1-cos(4*PI*u))/2,0)
  bob(q);tilt(q)
  q.move('orbit',0,.5*wave(u,0,3),0)
  q.turn('head',1.2*wave(u)-1*look,-14*look,2*look)
  q.move('head',0,.25*wave(u,0,2),0)
  blink(q,.8,2.1,4.8)
 },
 walk(q){
  const u=q.u
  carry(q,.5*wave(u),.6+.6*wave(u,.1,2),0)
  bob(q);tilt(q)
  q.turn('body',6+1*wave(u,.1,2),0,1.5*wave(u))
  q.turn('head',-4+1*wave(u,.3,2),2*wave(u,.2))
  q.turn('halo',4)
  q.move('orbit',0,.4*wave(u,.2,2),.6)
  lids(q,0)
 },
 run(q){
  const u=q.u
  carry(q,0,1.4+.5*wave(u,0,2),0)
  each(q,i=>({y:1.6*wave(u,i*.25),lean:15+2*wave(u,i*.25+.2),out:.8}))
  tilt(q)
  q.turn('body',14+1*wave(u,.1,2))
  q.turn('head',-10)
  q.turn('halo',8)
  q.move('orbit',0,.3*wave(u,.2,2),1.6)
  lids(q,0)
 },
 attack(q){
  const t=q.t,S=q.strike,up=q.key([[0,0],[.48,1],[.58,1.03],[S,0,'in'],[1.6,0]]),slam=q.key([[0,0],[.58,0],[S,1,'in'],[1,1],[1.5,0]]),shock=ring(t,S,4,7)
  // The slabs fly up and whirl, then all four come down around the target at once.
  carry(q,0,2.6*up-1.2*slam,2*up-3*slam)
  q.turn('ring',0,q.key([[0,0],[.5,150],[S,300],[1.6,360,'out']]))
  each(q,i=>({y:7*up-2.7*slam+A*wave(0,i*.25)*(1-Math.min(1,up+slam)),lean:9-24*up-7*slam,out:2.4*up+1.5*slam+.6*abs(shock)}))
  tilt(q)
  q.turn('body',-9*up+9*slam+1.5*shock)
  q.turn('head',-6*up+6*slam+3*shock)
  q.move('body',0,.5*shock,0)
  q.move('orbit',0,-.6*slam+.4*shock,0)
  lids(q,0)
 },
 settle(q){
  const t=q.t,k=q.key([[0,0],[.25,-.05],[1.4,1.0],[1.9,1]])
  // One slab after the other touches down, then the column sinks onto the core.
  each(q,i=>rest(smooth((t-.15-i*.14)/.75))(i))
  lie(q,k,smooth((t-.2)/.8))
  q.move('body',0,.35*beat(t,1.52,.12),0)
  lids(q,smooth((t-1.35)/.35))
 },
 sleep(q){
  const b=(1-cos(4*PI*q.u))/2
  each(q,rest(1));lie(q,1,1)
  q.move('body',0,.6*b,0)
  q.turn('head',-3*b)
  lids(q,1)
 },
 wake(q){
  const t=q.t,k=q.key([[0,1],[.25,1],[1.2,-.06],[1.7,0]])
  each(q,i=>rest(1-smooth((t-.45-i*.12)/.75))(i))
  lie(q,k,1-smooth((t-.15)/.9))
  q.turn('head',-7*beat(t,.75,.35),9*sin(2*PI*2.5*(t-.6))*hold(t,.6,.75,.95,1.3))
  lids(q,1-smooth((t-.1)/.2))
 },
 hit(q){
  const t=q.t,k=q.key([[0,0],[.1,1,'out'],[.2,.8],[.5,0]])
  carry(q,0,.5*k,1.2*k)
  each(q,i=>({y:A*wave(0,i*.25)+(i%2?1:-1)*k,lean:9+1.6*wave(0,i*.25+.2)-15*k,out:.5*wave(0,i*.25+.4)+2.4*k,rock:(i%2?6:-6)*k}))
  q.turn('body',-7*k,0,-3*k)
  q.turn('head',-5*k,8*k,-4*k)
  tilt(q)
  q.move('orbit',.8*k,.9*k,.6*k)
  lids(q,t>.05&&t<.3?1:0)
 },
 death(q){
  const t=q.t,jolt=q.key([[0,0],[.14,1,'out'],[.5,.2],[.7,0]]),drop=q.key([[0,0],[.3,0],[.62,1,'in']]),roll=q.key([[0,0],[.62,0],[1.6,1,'out']])
  carry(q,0,.8*jolt*(1-drop),0)
  // The pull is gone. The slabs fall straight down and topple outward.
  each(q,i=>{
   const at=.4+[0,.14,.05,.2][i],down=q.key([[0,0],[at,0],[at+.28,1,'in']]),over=q.key([[0,0],[at+.25,0],[at+.45,.07],[at+1,1,'in']])
   const lean=9*(1-down)+1.6*wave(0,i*.25+.2)*(1-down)-90*over+3.5*abs(ring(t,at+1,3,8)),A=lean*PI/180
   const high=10*abs(cos(A))+2.5*abs(sin(A))-14
   return {lean,out:10*sin(-A)*over+2.4*jolt*(1-down)+2.5*down+.5*wave(0,i*.25+.4)*(1-down),y:high*down+A*wave(0,i*.25)*(1-down)}
  })
  // The dead core drops and rolls out to one side.
  const a=-180*roll,high=2.5*(abs(cos(a*PI/180))+abs(sin(a*PI/180)))
  tilt(q)
  q.loose('core',[8.5*roll,9+(high-9)*drop+1.2*beat(t,.78,.14),-3*roll],[0,0,a],smooth(t/.55))
  // The column lands on its foot and falls on its front, the head slips off behind it.
  const land=q.key([[0,0],[.45,0],[.85,1,'in']]),tip=q.key([[0,0],[.9,0],[1.05,.06],[1.5,1,'in']]),knock=ring(t,1.5,2.6,7)
  q.turn('body',-6*jolt+90*tip-2*abs(knock))
  q.rest(['body'],land)
  q.loose('head',[0,1+9*(1-tip),8*tip],[0,14*tip,0],tip)
  lids(q,smooth((t-1.5)/.3))
 }
}
