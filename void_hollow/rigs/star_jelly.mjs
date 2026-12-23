import {sides,side,key,hold,beat,wave,smooth} from './kit.mjs'
import {rock,violet,gem} from './paints.mjs'
import {mul,linear,rotation,euler,about,add,sub,turnBack} from './matrix.mjs'
const {sin,cos,acos,tanh,exp,log,PI,floor,round,abs,min,max,hypot,atan2}=Math,rad=PI/180
// Directions run around the bell from above: 0 front, 90 left, 180 back, 270 right.
const away=az=>[sin(az*rad),0,-cos(az*rad)]
const lappets=[['front',0],['left_0',45],['left_1',90],['left_2',135],['back',180],['right_2',225],['right_1',270],['right_0',315]].map(([n,az])=>({name:'lappet_'+n,az}))
// Streamers: name, direction, distance from the middle and the length of every link.
const arms=sides.flatMap(s=>[0,1].map(i=>({name:'arm_'+side(s)+'_'+i,x:s,i,az:s*(i?135:45),r:2,links:[5,5,4],seed:(s>0)+2*i})))
const threads=[[1,0,30,[4,4,4]],[-1,0,-30,[4,3,3]],[1,1,90,[4,3,3,3]],[-1,1,-90,[4,4,3]],[1,2,150,[3,4,3]],[-1,2,-150,[4,4,3,3]]]
 .map(([s,i,az,links],seed)=>({name:'thread_'+side(s)+'_'+i,x:s,i,thin:true,az,r:5.4,links,seed}))
const streamers=[...arms,...threads]
const link=(o,i)=>o.name+'_'+i
// Every other link of an arm is turned about its length, so the frill twists on its way down.
const ruffle=i=>i%2?25:-10
const top=17
// Turns for a hanging part: open towards its direction, swing sideways, stream behind.
const open=(az,a)=>about([cos(az*rad),0,sin(az*rad)],a*rad)
const sway=(az,a)=>about(away(az),a*rad)
const bend=(q,k,name,...turns)=>q.turn(name,...euler(turns.reduce((a,b)=>mul(a,b))).map(v=>v*k))

// Paint. One ramp runs from the basalt hem to the lit crown.
const night=[rock[1],rock[2],rock[3],violet[0],violet[1],violet[2],violet[3],violet[4]]
const pick=n=>night[max(0,min(7,floor(n)))]
// Where a texel sits around the axis of the bell. z is the box's own offset from that axis.
const spot=(f,z=0)=>{
 const x=f.face==='right'?-f.W/2:f.face==='left'?f.W/2:f.i+.5-f.W/2
 const y=(f.face==='front'?-f.D/2:f.face==='back'?f.D/2:f.k+.5-f.D/2)+z
 return {x,z:y,r:hypot(x,y),az:atan2(x,-y)/rad}
}
// Distance to the nearest of eight ribs. They part the bell into eight gores, one above each lappet.
const rib=({r,az},from=22.5)=>{const d=((az-from)%45+45)%45;return min(d,45-d)*rad*r}
// Star specks: [face,column,row,plus sign,width of the box].
const speck=(list,f)=>{
 for(const [face,x,y,plus,w=f.W] of list)if(face===f.face&&w===f.W){
  const d=abs(f.x-x)+abs(f.y-y)
  if(d===0)return gem[plus?7:5]
  if(plus&&d===1)return gem[3]
 }
}
// A tier of the bell. `high` is the height of its top edge, so dusk falls evenly over all tiers.
const dusk=Y=>Y>28?6:Y>27?5:Y>26?5:Y>24?4:Y>21?4:Y>19?3:2
const tier=(high,z=0,sky=[])=>f=>{
 const star=speck(sky,f)
 if(star)return star
 const s=spot(f,z),d=rib(s),line=d<.56
 if(f.face==='bottom')return pick(line?2:1)
 if(f.face==='top'){const lit=dusk(high+.5)+1;return pick(f.edge===0||line?lit+1:min(6,lit))}
 const Y=high-f.y-.5,tone=dusk(Y+(d<1.3?1:d>2.6?-1:0))
 return pick(tone+(line?1:0)+(f.y===0?1:0))
}
const paints={
 jelly_crown:f=>f.face==='top'&&max(abs(f.i+.5-f.W/2),abs(f.k+.5-f.D/2))<2?rock[2]:tier(30)(f),
 jelly_dome:tier(29),
 jelly_upper:tier(27,0,[['left',2,1,0,16]]),
 jelly_upper_back:tier(27,.5,[['back',5,1,0]]),
 jelly_shoulder:tier(24,0,[['right',3,2,1,18],['right',8,3,0,18],['left',6,2,1,18],['left',2,3,0,18]]),
 jelly_shoulder_back:tier(24,4,[['back',6,2,1],['back',2,3,0]]),
 ...Object.fromEntries(sides.map(s=>['jelly_cheek_'+side(s),f=>{
  // The column next to the eye lies in its shadow.
  const inner=f.face==='front'&&f.i===(s>0?0:1)
  return pick(inner?2:dusk(24-f.y-.5)+(f.side===4||f.y===0?2:1))
 }])),
 jelly_brow:f=>f.face==='top'?violet[f.k===0?4:3]:f.face==='bottom'?violet[f.k===0?1:0]:violet[f.y===0?4:f.x%5===2?3:2],
 jelly_chin:f=>f.face==='top'?violet[f.k===0?2:1]:f.face==='bottom'?rock[f.i%2?1:2]:violet[f.edge===0&&(f.x<2||f.x>f.w-3)?1:2],
 jelly_hem:f=>hem(f,0),
 jelly_hem_back:f=>hem(f,.5),
 // Outside of a lappet: shadow under the bell, a middle rib and light corners that lead into the scallop.
 jelly_lappet:f=>{
  if(f.face==='back')return pick(f.X<1?3:f.y===0?0:f.y<3?1:2)
  if(f.side>=4)return pick(f.side===4?2:5)
  if(f.w===1)return pick([1,3,5,7][f.y])
  if(f.y===0)return pick(1)
  if(f.edge===0&&f.x%6===0&&f.y===3)return violet[4]
  return pick((f.y===1?3:4)+(f.X<1?1:0))
 },
 jelly_scallop:f=>{
  if(f.face==='back')return pick(f.edge===0?4:2)
  if(f.side>=4)return violet[f.side===4?1:4]
  if(f.w===1)return violet[4]
  return f.y===1||f.X>2?violet[4]:violet[f.X<1?2:1]
 },
 // Lace: the border alternates like a ruffle around a calm middle.
 jelly_lace:f=>{
  if(f.side>=4)return violet[f.side===4?1:3]
  if(f.w===1||f.X>f.w/2-1)return violet[(f.y+f.side+(f.x>0))%2?3:1]
  return violet[f.y%4===3?1:2]
 },
 jelly_thread:f=>rock[f.side>=4?3:f.y%4<2?5:3],
 jelly_tip:f=>f.face==='bottom'||f.y===f.h-1?gem[6]:f.y===f.h-2?gem[3]:f.face==='top'?rock[3]:rock[4]
}
// The rim under the shoulder. Below, four pale crescents surround the arms like the pouches of a moon jelly.
function hem(f,z){
 const s=spot(f,z)
 if(f.face==='bottom'){
  const q=hypot(abs(s.x)-3.4,abs(s.z)-3.4)
  if(q<2.4)return q>1.3?violet[1]:violet[0]
  return rock[rib(s)<.56?3:1]
 }
 return pick(f.face==='top'?rib(s)<.56?3:2:rib(s)<.56?2:f.y===0?1:0)
}
export default {
 id:'star_jelly',
 description:'A drifting jellyfish that carries a small night sky in its bell. Eight scalloped lappets open and close around four frilled arms and six glowing streamers.',
 attack:'The bell squeezes shut and rises, then darts forward and cracks its streamers like a whip.',
 center:17.5,span:42,
 props:{friend:true,airborne:true,slow:true,collision:{width:1,height:1.8},movement:'A quick squeeze lifts the bell and a slow drift lets it sink. The streamers follow each pulse from root to tip.'},
 lengths:{idle:4,fly:1.6},
 paints,
 build(part){
  const body=part('body',null,[0,20,0])
  // Widest tier. Crossed boxes round the outline, and the eye takes the place of the front one.
  body(0,18,0,18,6,10,'jelly_shoulder')
  body(0,18,0,14,6,14,'jelly_shoulder')
  body(0,18,4,10,6,10,'jelly_shoulder_back')
  body(0,23,0,16,4,8,'jelly_upper')
  body(0,23,0,12,4,12,'jelly_upper')
  body(0,23,.5,8,4,15,'jelly_upper_back')
  body(0,16,0,16,3,8,'jelly_hem')
  body(0,16,0,12,3,12,'jelly_hem')
  body(0,16,.5,8,3,15,'jelly_hem_back')
  body(0,17,-7.5,8,8,1,'iris')
  for(const s of sides)body(s*5,17,-8,2,7,2,'jelly_cheek_'+side(s))
  body(0,16,-8.2,10,1,3,'jelly_chin')
  // Heavy lids droop towards the temples and give the eye its dreamy look.
  for(const s of sides)body(s*2.8,24.4,-7.8,6,2,3,'jelly_brow',[0,0,s*8])
  const dome=part('dome','body',[0,26,0])
  dome(0,26,0,12,3,8,'jelly_dome')
  dome(0,26,0,8,3,12,'jelly_dome')
  const crown=part('crown','dome',[0,28,0])
  crown(0,28,0,8,2,6,'jelly_crown')
  crown(0,28,0,6,2,8,'jelly_crown')
  // Four cubes turned against each other share one center and read as a star from every side.
  for(const turn of [undefined,[45,0,0],[0,45,0],[0,0,45]])crown(0,29.8,0,3,3,3,'crystal',turn)
  for(const {name,az} of lappets){
   const d=away(az),hinge=[d[0]*8.5,16.5,d[2]*8.5],put=part(name,'body',hinge)
   // Two plates hang from the hinge and lean out like the edge of a bell.
   const plate=(w,h,y,z,lean,paint)=>{
    const turn=[-lean,-az,0],c=add(hinge,linear(rotation(turn),[0,y,z]))
    put(c[0],c[1]-h/2,c[2],w,h,1,paint,turn)
   }
   plate(7,4,-1.5,0,16,'jelly_lappet')
   plate(5,2,-4.4,.3,8,'jelly_scallop')
  }
  for(const o of streamers){
   const [x,,z]=root(o)
   let y=top,parent='body'
   o.links.forEach((l,i)=>{
    const put=part(link(o,i),parent,[x,y,z])
    if(o.thin)put(x,y-l,z,1,l,1,i===o.links.length-1?'jelly_tip':'jelly_thread')
    else put(x,y-l,z,4-i,l,1,'jelly_lace',[0,ruffle(i)-o.az,0])
    parent=link(o,i);y-=l
   })
  }
 },
 pose(q){
  const {t,length:L,action}=q,a={...calm,...clips[action](L)}
  q.move('body',a.x(t),a.y(t),a.z(t));q.turn('body',a.pitch(t),a.yaw(t),a.roll(t))
  // The tiers wobble after the body like jelly. A squeeze makes the bell taller.
  const after=(k,late)=>['pitch','yaw','roll'].map(n=>k*(a[n](t-late)-a[n](t)))
  q.move('dome',0,a.stretch(t)*.6,a.dent(t));q.turn('dome',...after(.45,.06))
  q.move('crown',0,a.stretch(t-.05)*.8,a.dent(t-.03)*.8);q.turn('crown',...after(.4,.12))
  const wind=t=>[speed(a.x,t),speed(a.y,t),speed(a.z,t)]
  // Late parts reach the rest pose together with the bell.
  const ends=closes.includes(action)?smooth(t/.05)*(1-smooth((t-L+a.settle)/(a.settle-.02))):1
  // The squeeze starts at the back and runs around to the eye. Lappets on the leading side are pressed in.
  const skirt=lappets.map(({name,az},i)=>{
   const late=t-a.ripple*abs(4-i),d=away(az),[x,y,z]=wind(late),angle=a.skirt(late,az,i)-.35*drag(d[0]*x+d[2]*z)-.15*drag(y)
   bend(q,ends,name,open(az,angle))
   return angle
  })
  for(const o of streamers){
   let carry=tilt(a,t),from=add(add(middle,[a.x(t),a.y(t),a.z(t)]),linear(carry,sub(root(o),middle))),along=0
   o.links.forEach((l,i)=>{
    // Depth below the hem sets delay and bend, so short and long links follow one curve.
    const d=along+l/2,late=t-a.lag(t)*(.6+d/4+(o.thin?.2:.05)*o.seed),[x,y,z]=wind(late),g=.35+.06*d
    let spread=a.spread(late,d,o)-g*drag(y),turn
    if(action==='death'){
     // Links that reach the floor lie down on it, tip first.
     const rest=o.thin?.66:.56,room=(from[1]-rest)/l
     spread=max(spread,acos(max(0,min(1,room)))/rad)
     turn=mul(mul(rotation([0,a.fan(late,d,o),0]),open(o.az,spread)),rotation([0,o.thin?0:-ruffle(i)*smooth(spread/80),0]))
    }else{
     // A swept bundle fans out: the leading side bends further and the outer streamers steer outwards.
     let sweep=a.sweep(late,d,o)-g*drag(z)
     const lead=tanh(-sweep/12),fan=(o.thin?[14,30,24]:[4,9])[lead>0?o.i:(o.thin?2:1)-o.i]
     sweep*=1+.2*cos(o.az*rad)*lead
     // The four arms fill the middle and never press into each other.
     if(!o.thin&&spread<0)spread*=.15
     // A closing lappet pushes the thread behind it inwards, down to the depth of the scallops.
     if(o.thin){
      const wall=.9*skirt[round((o.az+360)/45)%8]+(o.i===1?20:31)
      spread-=(1-smooth((d-6.5)/3))*soft(spread-.6*sweep*cos(o.az*rad)-wall)
     }
     turn=mul(tilt(a,late),mul(mul(rotation([0,-o.x*fan*lead,0]),rotation([sweep,0,g*drag(x)])),mul(open(o.az,spread),sway(o.az,a.twist(late,d,o)))))
    }
    bend(q,ends,link(o,i),turnBack(carry),turn)
    from=add(from,linear(turn,[0,-l,0]));carry=turn;along+=l
   })
  }
 }
}
// Streamers keep the turn the bell had a moment ago and give way to its speed. A clip adds its intent
// for a link at depth d: spread opens it away from the axis, sweep carries it backwards, twist swings it
// sideways. All angles count from the axis of the bell, not from the link above.
const closes=['attack','ranged','hit','summon']
const none=()=>0
const calm={x:none,y:none,z:none,pitch:none,yaw:none,roll:none,stretch:none,dent:none,skirt:none,sweep:none,spread:none,twist:none,fan:none,lag:()=>.09,ripple:.03,settle:.35}
const middle=[0,20,0],root=o=>{const [x,,z]=away(o.az);return [x*o.r,top,z*o.r]}
const tilt=(a,t)=>rotation([a.pitch(t),a.yaw(t),a.roll(t)])
const speed=(fn,t)=>(fn(t+.025)-fn(t-.025))*20
const drag=v=>30*tanh(v/25)
// Zero below the limit, a straight slope above it and a round corner in between.
const soft=v=>2*log(1+exp(v/2))
// One pulse: a quick squeeze, then a slow release.
const pulse=(t,at,len,hot=.3)=>{const p=(t-at)/len;return p<=0||p>=1?0:p<hot?smooth(p/hot):1-smooth((p-hot)/(1-hot))}
const lap=(fn,L)=>t=>fn(t)+fn(t+L)+fn(t-L)
const clips={
 // A full pulse and a lazy one. In between a ripple runs around the skirt and one streamer curls up.
 idle(L){
  const c=lap(t=>pulse(t,.2,2)+.6*pulse(t,2.3,1.6),L),h=lap(t=>pulse(t,.32,2.2,.4)+.55*pulse(t,2.42,1.8,.4),L)
  const curl=lap(t=>hold(t,2.5,3.1,3.3,4.1),L)
  return {
   y:t=>2.6*h(t)-.9,pitch:t=>1.5-4*h(t),roll:t=>2.4*wave(t/L,.05),yaw:t=>4*wave(t/L,.3),stretch:t=>c(t)-.3,
   skirt:(t,az,i)=>11-39*c(t)+9*lap(t=>beat(t,1.55+.07*i,.22),L)(t),
   spread:(t,d,o)=>(o.thin?4+2.2*d:2+.9*d)*(1-.85*c(t))+(o.name==='thread_right_1'?6*d*curl(t):0),
   twist:(t,d,o)=>(o.thin?1.3:.4)*d*wave(t/L,o.seed*(o.thin?.17:.05))
  }
 },
 fly(L){
  const c=lap(t=>pulse(t,.08,1.45,.32),L),h=lap(t=>pulse(t,.2,1.5,.42),L)
  return {
   y:t=>2.2*h(t)-.7,z:t=>-2*h(t)+.8,pitch:t=>17+7*h(t),roll:t=>2.4*wave(t/L,.1),yaw:t=>2*wave(t/L,.35),stretch:t=>c(t)-.3,
   skirt:t=>13-41*c(t),
   sweep:(t,d)=>6+3*d+.8*d*c(t),
   spread:(t,d,o)=>(o.thin?3+1.4*d:1+.65*d)*(1-.8*c(t)),
   twist:(t,d,o)=>(o.thin?1.1:.35)*d*wave(t/L,o.seed*(o.thin?.17:.05))
  }
 },
 // Breathes in, squeezes shut and climbs, darts crown first and throws its underside forward: crack at 1.50.
 attack(){
  return {
   lag:t=>.08-.05*hold(t,.95,1.15,1.6,1.95),
   y:t=>key(t,[[.1,0],[.35,-1.2],[.95,5],[1.08,5.2],[1.4,2.4],[1.7,2.6],[2.25,0]]),
   z:t=>key(t,[[.2,0],[.95,2.4],[1.08,2.6],[1.42,-6.6],[1.6,-7.2,'out'],[2.25,0]]),
   pitch:t=>key(t,[[.15,0],[.95,-11],[1.04,-11],[1.2,15],[1.5,-30],[1.62,-29],[2.25,0]]),
   stretch:t=>key(t,[[.1,0],[.3,-.6],[.95,1.4],[1.2,1.6],[1.46,-1],[1.75,.4],[2.2,0]]),
   skirt:(t,az)=>key(t,[[.05,0],[.3,12],[.95,-30],[1.18,-31],[1.42,26],[1.7,16],[1.95,-10],[2.25,0]])+20*max(0,cos(az*rad))*hold(t,1.18,1.38,1.6,1.95),
   sweep:(t,d)=>key(t,[[.3,0],[.95,-3-.8*d],[1.04,-3-.8*d],[1.14,4+1.4*d],[1.42,-18-5.4*d],[1.56,-19-5.7*d],[1.84,5+.8*d],[2.05,0]]),
   spread:(t,d,o)=>key(t,[[.1,0],[.35,4+1.1*d],[.95,o.thin?-3:0],[1.2,0],[1.45,3],[1.8,7],[2.05,0]])
  }
 },
 // Three petals cradle the charge while the rest squeezes. Everything flares at 1.40 and the recoil throws it back.
 ranged(){
  const cup=az=>max(0,cos(az*rad)-.3)/.7
  return {
   y:t=>key(t,[[.1,0],[.9,-1],[1.3,.4],[1.4,.3],[1.6,1.8],[2.3,0]])+.12*wave(t*9)*hold(t,.7,1.25,1.34,1.42),
   z:t=>key(t,[[.2,0],[1.2,-.8],[1.36,-1],[1.52,3,'out'],[2.3,0]]),
   pitch:t=>key(t,[[.1,0],[1.2,5],[1.36,6],[1.55,-13,'out'],[1.95,3],[2.35,0]]),
   stretch:t=>key(t,[[.1,0],[1.2,1.3],[1.34,1.5],[1.46,-1.4],[1.75,.5],[2.2,0]]),
   skirt:(t,az)=>key(t,[[.05,0],[1.1,-31],[1.32,-34],[1.42,44,'in'],[1.7,24],[2.05,-9],[2.45,0]])+cup(az)*92*hold(t,.3,1.1,1.32,1.42),
   spread:(t,d,o)=>key(t,[[.1,0],[1.1,o.thin?-3:0],[1.32,-1],[1.5,8+2.3*d],[1.8,6+1.1*d],[2.2,0]]),
   twist:(t,d,o)=>(o.seed%2?1:-1)*(o.thin?1.6:.3)*d*hold(t,.3,1.1,1.25,1.5)
  }
 },
 hit(){
  return {
   lag:()=>.03,ripple:.008,settle:.18,
   z:t=>key(t,[[0,0],[.1,2.6,'out'],[.36,0]]),y:t=>key(t,[[0,0],[.1,.7,'out'],[.36,0]]),
   pitch:t=>key(t,[[0,0],[.1,-13,'out'],[.26,4],[.38,0]]),roll:t=>key(t,[[0,0],[.1,4,'out'],[.38,0]]),
   dent:t=>key(t,[[0,0],[.08,1.3,'out'],[.22,-.4],[.36,0]]),stretch:t=>key(t,[[0,0],[.1,-1.2,'out'],[.24,.6],[.38,0]]),
   skirt:(t,az)=>key(t,[[0,0],[.1,22+10*cos(az*rad),'out'],[.26,-5],[.4,0]]),
   spread:(t,d)=>key(t,[[0,0],[.1,3+1.3*d,'out'],[.32,0]])
  }
 },
 // Spirals up closed, blooms wide and shakes once into place.
 summon(){
  return {
   lag:()=>.05,ripple:.02,settle:.3,
   yaw:t=>key(t,[[.2,46],[.8,-7],[1.02,0]]),y:t=>key(t,[[.5,0],[.82,1.6],[1.12,0]]),
   stretch:t=>key(t,[[.5,1.4],[.78,-1.2],[.96,.5],[1.12,0]]),
   skirt:t=>key(t,[[.5,-33],[.78,30],[.95,-6],[1.1,0]]),
   spread:(t,d,o)=>key(t,[[.35,o.thin?-4:0],[.68,6+1.9*d],[.95,0]])
  }
 },
 // One last weak pulse, then the lift is gone. The streamers fold on the floor before the bell settles on them.
 death(){
  return {
   lag:t=>.09*(1-smooth((t-.6)/.35)),ripple:.012,
   y:t=>key(t,[[0,0],[.2,1.2],[.78,-13.4,'in'],[.88,-13],[1.02,-14]]),
   pitch:t=>key(t,[[0,0],[.25,-7],[.6,6],[.8,0]]),roll:t=>key(t,[[.1,0],[.5,7],[.8,0]]),
   stretch:t=>key(t,[[0,0],[.2,.8],[.7,.6],[.84,-2],[.94,-1.2],[1.04,-1.7]]),
   skirt:(t,az,i)=>key(t,[[0,0],[.2,-20],[.7,58],[.84,76],[1,i%4?68:63]]),
   spread:(t,d)=>key(t,[[.3,0],[.7,6+1.5*d]]),
   fan:(t,d,o)=>-o.x*(o.thin?[-6,8,7]:[3,-4])[o.i]*smooth((t-.4)/.4)*(.4+d/8)
  }
 }
}
