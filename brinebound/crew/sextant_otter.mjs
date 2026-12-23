import {sculpt,matrix,angles,apply} from './kit.mjs'
import {ramps} from './paint.mjs'
import {frame,rigOf} from './motion.mjs'
import {wave,ramp,pulse,key,ring,land,bump} from './curves.mjs'

// Otter brown: warmer than the shared umber, so that the coat glows next to brass and teal.
ramps.otter='2c1518 47221d 683624 8a4d2e b06d40 d69a5c'.split(' ').map(h=>parseInt(h+'ff',16))
const rad=Math.PI/180
// The sextant: where its apex hangs at rest, and the radius of its scale. Its own space starts at the apex.
const apex=[0,14.3,-7],reach=8.7
const arc=(a,r=reach,z=0)=>[r*Math.sin(a*rad),-r*Math.cos(a*rad),z]
const corner=s=>arc(s*31,reach-.7,1.9)
// The middle of the eyepiece, seen from the apex.
const eyepiece=[5.8,-2,-2.4]
// Shoulder, elbow and wrist. The paws hold the two ends of the scale from behind.
const arms=Object.fromEntries([['l',-1],['r',1]].map(([k,s])=>[k,[[s*4.7,13.7,-.6],[s*7.3,10.1,-1.3],corner(s).map((v,i)=>v+apex[i])]]))

// A pale chest and belly that wrap around the flanks, with a lighter rim, and a dark line down the back.
const coat=({x,y,z,n})=>{
 const belly=z+.055*(y-8)**2+.7*n
 return belly<-1.9?['sand',4]:belly<-.9?['otter',5]:z>3.2&&Math.abs(x)+.8*n<1.8?['otter',1]:['otter',y+n<5?2:3]
}
// The cream face runs back over the cheeks. The brown cap comes down to a peak between the brows.
const face=({x,y,z,n})=>{
 const brow=23.1-1.1*Math.max(0,2.2-Math.abs(x)),line=z<-3.6?brow:21.6-.9*(z+3.6)
 return y+.4*n<line?['sand',z<-3.6?4:3]:y+.4*n<line+.9&&z<1?['otter',4]:['otter',z>2.6&&y<20?2:3]
}
export const model=sculpt({id:'sextant_otter',action:'sight',
 story:'A sea otter in a teal neckerchief navigates for the salvage crew. It stands on its hind legs and its thick tail, and lifts a brass sextant to one eye to take the height of the sun.',
 span:38.5,center:12.4,size:[.9,1.6],color:'#8a4d2e',yaw:.62,pitch:.2,
 paints:{coat,face,fur:['otter',3],dusk:['otter',2],web:['otter',1,'hide'],puff:['white',4],chin:['sand',4],nose:['dark',1,'cast'],
  teal:['reef',3,'cloth'],hem:['reef',4,'cloth'],brass:['gold',2,'flat'],tube:['dark',3,'cast'],red:['rose',2,'flat'],mirror:['white',1,'flat']},
 inks:{V:['reef',5],m:['white',1],D:['otter',0],d:['otter',1]}},
({bone,box,use,within,bar,eyes,sides,tag})=>{
 // A pear: wide hips, a round belly and narrow shoulders.
 bone('trunk',[0,6,.4])
 box('coat',[0,6.65,.4],[10,6,7])
 box('coat',[0,9.85,0],[9,6,7],{inflate:.15})
 box('coat',[0,13.3,0],[8,5,6])
 box('coat',[0,8.4,-3.75],[7,7,2])
 box('coat',[0,12.6,-3.2],[6,4,2],{inflate:-.1})
 box('coat',[0,8.2,3.75],[6,8,1])
 for(const s of sides)box('coat',[s*4.1,13.35,-.2],[2,4,4],{roll:s*19})
 // Webbed hind feet, broad and flat. The thighs reach up into the hips.
 for(const s of sides){
  const k=tag(s)
  bone('leg_'+k,[s*2.7,7.2,.6],'trunk')
  box('dusk',[s*2.65,5.35,.2],[4,4,5])
  bone('shin_'+k,[s*2.8,4.5,-.9],'leg_'+k)
  box('dusk',[s*2.65,3.1,-.2],[4,3,4],{inflate:-.25})
  bone('paw_'+k,[s*3,1.7,.2],'shin_'+k)
  box('dusk',[s*3.25,1.35,-.6],[4,2,5],{inflate:.1})
  box('web',[s*3.4,.55,-4.4],[5,1,4],{yaw:-s*7,inflate:.05,art:{top:['.D.D.','.D.D.','.....','.....'],front:['.D.D.']}})
 }
 // The tail is a third leg: it slopes to the floor and lies flat on it.
 bone('tail',[0,4.6,3],'trunk')
 box('fur',[0,4.3,5],[5,4,5],{pitch:30,inflate:.1})
 box('fur',[0,2.3,8.7],[5,3,5],{pitch:14,inflate:-.2})
 bone('tail_tip',[0,1.5,10.6],'tail')
 box('dusk',[0,1.4,12.4],[4,2,5],{pitch:3})
 box('web',[0,.95,15.3],[3,1,3],{pitch:-3,inflate:-.05})
 // The neckerchief: a band, a knot in front and a folded triangle down the back.
 use('trunk')
 box('teal',[0,15.6,0],[9,2,8],{pitch:-6,inflate:.3})
 box('hem',[0,14.45,-.1],[8,1,7],{pitch:-6,inflate:.4})
 bone('flap',[0,15.4,4],'trunk')
 box('teal',[0,13.8,4.6],[6,3,1])
 box('hem',[0,11.6,4.95],[3,2,1],{inflate:-.1})
 bone('knot',[0,15.4,-4.2],'trunk')
 box('hem',[0,15.2,-4.7],[2,2,2])
 for(const s of sides)box('teal',[s*2.1,13.9,-4.6],[2,3,1],{roll:s*44})
 // The head is wide and low, with full cheeks and a rounded crown.
 bone('head',[0,16.4,.4],'trunk')
 box('face',[0,20.7,-.4],[9,8,8])
 box('face',[0,23.1,-.3],[10,2,7])
 box('face',[0,19.55,-.7],[11,5,6])
 box('face',[0,24.6,-.4],[8,1,7])
 box('face',[0,25.05,-.3],[5,1,5])
 box('face',[0,20.9,3.5],[7,6,1],{inflate:.1})
 for(const s of sides)box('dusk',[s*5.4,22.6,.6],[2,2,1],{roll:-s*18,art:{front:['..','dd']}})
 // Broad whisker pads and a small smile.
 box('puff',[0,17.9,-5.6],[5,3,3],{art:{front:['.....','D...D','.DDD.']}})
 for(const s of sides)box('puff',[s*3.3,18.3,-5],[3,3,2],{roll:-s*8,yaw:-s*22,inflate:-.1})
 box('nose',[0,19.8,-6.5],[3,2,2],{inflate:-.1})
 eyes([3,21.2,-4.4],'head',{w:2,h:2})
 bone('jaw',[0,17,-3.6],'head')
 box('chin',[0,16.4,-4.9],[3,1,3],{inflate:-.05})
 for(const k of ['l','r']){
  const [S,E,W]=arms[k]
  bone('arm_'+k,S,'trunk')
  bar('dusk',S,E,3,3,2)
  bone('fore_'+k,E,'arm_'+k)
  bar('dusk',E,W,3,3,-1)
  box('web',W,[3,3,3],{yaw:(k==='r'?1:-1)*12,pitch:-6,art:{front:['...','D.D','D.D']}})
 }
 // The sextant is carried by its own stand, so that it can turn a quarter without upsetting the arms.
 bone('stand',apex,'trunk')
 bone('sextant',apex,'stand')
 within(apex,{},()=>{
  // Two limbs meet at the top. The scale closes the wedge with a sixth of a circle and carries white ticks.
  bar('brass',[0,0,-.3],arc(-31,reach-.6,-.3),1,1,0)
  bar('brass',[0,0,.3],arc(31,reach-.6,.3),1,1,0)
  for(const [i,a] of [-33,-22,-11,0,11,22,33].entries())box('brass',arc(a),[2,2,1],{roll:a,inflate:i%2?.25:0,art:{front:['Wb','..'],back:['bW','..']}})
  // The telescope lies across the top of the frame: a dark tube with brass rims and an eyecup.
  box('brass',[1.2,-2,-1.1],[2,1,1])
  box('brass',[-2.1,-2,-2.4],[1,3,3],{art:{left:['.V.','VWV','.V.']}})
  box('tube',[.7,-2,-2.4],[5,2,2],{inflate:-.1})
  box('brass',[3.6,-2,-2.4],[1,2,2],{inflate:.15})
  box('tube',[5,-2,-2.4],[1,2,2],{inflate:.4})
  // The index arm swings under the apex. Its mirror and clamp move with it.
  bone('index',[0,0,-1.1],'sextant')
  within([0,0,-1.1],{roll:5},()=>{
   box('red',[0,-4.2,0],[1,8,1])
   box('red',[0,-8.6,0],[2,2,1],{inflate:.3,art:{front:['WW','..']}})
   box('brass',[0,0,0],[2,2,2],{roll:45,inflate:.2})
   box('mirror',[0,.2,-1.2],[2,2,1],{inflate:-.05,art:{front:['Wm','mm']}})
  })
 })
})

const plus=(a,b)=>a.map((v,i)=>v+b[i]),minus=(a,b)=>a.map((v,i)=>v-b[i]),times=(a,k)=>a.map(v=>v*k)
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],unit=a=>times(a,1/Math.hypot(...a))
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
const flip=m=>[0,1,2].map(i=>m.map(r=>r[i])),product=(a,b)=>flip(flip(b).map(c=>apply(a,c)))
const mix=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k)
const at=({turn,shift},v)=>plus(apply(turn,v),shift)
// Axes of an arm bone: along it, along the hinge of the elbow, and across.
const axes=(along,hinge)=>{const a=unit(along),h=unit(hinge);return [a,h,cross(a,h)]}
const carry=(from,to)=>product(flip(to),from)
const elbow=k=>minus(arms[k][1],arms[k][0])
// Put a wrist on a point of the trunk's space. `out` is the side the elbow points to.
const arm=(q,k,goal,out=elbow(k))=>{
 const [S,E,W]=arms[k],up=minus(E,S),fore=minus(W,E),l1=Math.hypot(...up),l2=Math.hypot(...fore)
 const d=Math.min(Math.hypot(...minus(goal,S)),l1+l2-.05),dir=unit(minus(goal,S)),a=(l1*l1-l2*l2+d*d)/(2*d)
 const pole=unit(minus(out,times(dir,dot(out,dir)))),e=plus(times(dir,a),times(pole,Math.sqrt(Math.max(0,l1*l1-a*a)))),f=minus(times(dir,d),e)
 const one=carry(axes(up,cross(up,fore)),axes(e,cross(e,f))),two=carry(axes(fore,cross(up,fore)),axes(f,cross(e,f)))
 q.turn('arm_'+k,...angles(one));q.turn('fore_'+k,...angles(product(flip(one),two)))
}
// Where the apex sits in the head's space when the telescope meets the left eye.
const aimed=[-3.1+eyepiece[2],21.2-eyepiece[1],-4.5-eyepiece[0]]
// Hold the sextant: k carries it from the chest (0) to the left eye (1), where it follows the head and stands
// edge-on to the face. The left paw changes its grip on the way, from the front end of the scale to the rear
// one. The right paw lets go by `free` and goes to a point of the trunk's space. `beside` moves both paws from
// behind the scale to its outer ends, so that the instrument can lie flat on the chest.
const hold=(q,k,{by=[0,0,0],turn=[0,0,0],free=0,goal=[0,0,0],out=elbow('r'),beside=0}={})=>{
 const rig=rigOf(q.p),head=frame(rig,q.pose,'head','trunk'),swing=bump(k**2.2,0,1)
 q.turn('stand',...plus(times(angles(head.turn),k),turn))
 q.move('stand',...plus(minus(mix(apex,at(head,aimed),k),apex),plus(by,[-2*swing,0,-2.8*swing])))
 q.turn('sextant',0,-90*k,0)
 const now=frame(rig,q.pose,'sextant','trunk'),slide=ramp(k,.1,.9),grip=v=>at(now,plus(apex,v))
 const edge=31+13*beside,rear=1.9-1.7*beside,away=4*free*(1-free)
 arm(q,'l',grip(arc(-edge+58*slide,reach-.7,rear+bump(k,.05,.95))),mix(elbow('l'),[-4,-4,2],k))
 arm(q,'r',plus(mix(grip(arc(edge,reach-.7,rear)),goal,free),[2.6*away,0,-.3*away]),mix(elbow('r'),out,free))
}
// The tail keeps lying on the floor whatever the trunk does. yaw sweeps it sideways, and `slip` moves its root
// around the hips on the way.
const drag=(q,yaw=0,{pitch=0,y=0,slip=[0,0,0]}={})=>{
 const {turn,shift}=frame(rigOf(q.p),q.pose,'trunk','body'),root=[0,4.6,3],now=plus(apply(turn,root),shift)
 q.turn('tail',...angles(product(flip(turn),matrix([pitch,yaw,0]))))
 q.move('tail',...apply(flip(turn),plus([0,root[1]+y-now[1],0],slip)))
}
export const loose={knot:{hz:3.2,limit:20},flap:{hz:3,limit:20}}
const belly=[2.6,8.4,-6.3]
export const acts={
 // It breathes, scans the horizon with a held look, rubs its cheek and checks the scale.
 idle:[4,(q,t,u)=>{
  const breath=wave(u*3),look=pulse(u,.06,.14,.3,.38),rub=pulse(u,.42,.5,.68,.76),read=pulse(u,.8,.86,.94,1)
  const scrub=rub*wave(t*2.5),head=()=>frame(rigOf(q.p),q.pose,'head','trunk')
  q.move('trunk',0,.16*breath)
  q.turn('trunk',.7*breath+2*look,5*look+3*rub,-2*rub)
  q.turn('head',-1.2*breath+5*look-4*rub-9*read,20*look+7*rub,-3*look-9*rub-2*scrub)
  drag(q,5*pulse(u,.1,.2,.5,.6)-4*pulse(u,.6,.7,.85,.97))
  q.turn('tail_tip',5*pulse(u,.36,.4,.4,.45)+5*pulse(u,.45,.49,.49,.54))
  hold(q,0,{by:[0,.5*read+.15*breath,-.3*read],free:rub,goal:plus(at(head(),[6,17.8,-5.6]),[.2*scrub,1.1*scrub,0]),out:[5,-3,0]})
  q.turn('index',0,0,8*pulse(u,.85,.88,.9,.93))
  q.blink(t,.3,1.45,3.2)
  q.shut(.9*pulse(u,.48,.52,.66,.7))
 }],
 // An upright waddle: the hips roll over the planted foot and the tail sweeps the floor behind.
 walk:[.5,(q,t,u)=>{
  const over=wave(u-.05)
  q.walk(u,{l:0,r:.5},{stride:4.8,lift:.8,duty:.6,toe:0})
  // The broad feet slap down heel first, a little in front of the hips.
  for(const [k,shift] of [['l',0],['r',.5]])q.foot(k,{z:-.4,pitch:15*Math.sin(Math.PI*Math.max(0,((u+shift)%1-.6)/.4)**1.3)})
  q.move('trunk',-.7*over,.1+.3*wave(2*u-.3),0)
  q.turn('trunk',-3+1.2*wave(2*u),-5*wave(u+.25),6*over)
  q.turn('head',2-1.5*wave(2*u-.1),4*wave(u+.22),-5.5*wave(u-.09))
  drag(q,12*wave(u-.12))
  q.turn('tail_tip',0,10*wave(u-.26))
  hold(q,0,{by:[0,.3*wave(2*u-.2),-.2],turn:[0,0,-4*over]})
 },{travel:8}],
 // Raise, settle, walk the index arm along the scale until it fits, nod and lower.
 sight:[2.4,(q,t,u)=>{
  const wind=pulse(u,0,.07,.09,.2),up=key(u,[0,0],[.07,0],[.25,1],[.75,1],[.95,0],[1,0]),aim=pulse(u,.12,.26,.76,.92),nod=bump(u,.66,.77)
  q.move('trunk',.3*aim,-.7*wind-.3*aim,.3*aim)
  q.turn('trunk',-4*wind+3*aim,16*aim,2*aim)
  q.turn('head',-7*wind+3*aim-10*nod,2*aim,4*aim)
  drag(q,-12*aim)
  q.turn('tail_tip',0,-8*aim)
  hold(q,up,{free:ramp(up,.08,.6),goal:belly})
  q.turn('index',0,0,key(u,[0,0],[.28,0],[.35,-32],[.38,-32],[.43,12],[.46,12],[.5,-20],[.53,-20],[.57,-10],[.8,-10],[.95,0],[1,0]))
  q.size('blink_r',1,1-.88*pulse(u,.2,.27,.7,.78),1)
  q.shut(.9*pulse(u,.66,.69,.74,.78))
 }],
 hit:[.4,(q,t,u)=>{
  const jolt=key(u,[0,0],[.2,1],[.5,.4],[1,0])
  q.move('trunk',0,-.6*jolt,1.3*jolt)
  q.turn('trunk',9*jolt,-7*jolt,-3*jolt+3*ring(t,3.6,9))
  q.turn('head',10*jolt,9*jolt,5*jolt)
  drag(q,9*jolt)
  q.turn('tail_tip',-8*jolt)
  hold(q,0,{by:[0,1.4*jolt,-1*jolt],turn:[0,0,-12*jolt]})
  q.turn('index',0,0,16*jolt+8*ring(t,3.6,8))
  q.turn('jaw',-12*jolt)
  q.shut(pulse(u,0,.15,.6,.9))
 }],
 death:[2.4,(q,t,u)=>{
  const reel=ring(t,2.2,5),sit=ramp(u,.12,.3),fall=land(u,.36,.62,.78),rest=ramp(u,.6,.88)
  // It twists as it falls, so that the belly and the sextant face the viewer.
  q.turn('body',0,36*ramp(u,.36,.66))
  q.move('trunk',0,-3.3*sit+1.2*fall,-4.5*fall)
  q.turn('trunk',5*reel-8*pulse(u,.12,.24,.3,.42)+90*fall,0,8*reel)
  q.turn('head',9*reel+8*sit-12*pulse(u,.34,.48,.52,.64)-3*rest,0,-6*reel+12*rest)
  // The feet slide out in front, fly up with the fall and stay in the air.
  for(const [k,s] of [['l',-1],['r',1]]){
   q.move('leg_'+k,s*.8*sit,-1.2*sit,-2.2*sit+1.6*rest)
   q.turn('leg_'+k,-5*reel+key(u,[.1,0],[.3,72],[.4,72],[.54,74],[.8,28],[1,28]),-s*key(u,[.1,0],[.3,30],[1,26]),-8*reel)
   q.turn('shin_'+k,key(u,[.1,0],[.3,-24],[.56,0],[.8,-8],[1,-8]))
   q.turn('paw_'+k,key(u,[.1,0],[.3,-10],[.56,-20],[.8,-4],[1,-4]))
  }
  // The tail sweeps out to the side before the back comes down, then forwards between the feet.
  const aside=pulse(u,.12,.3,.52,.74),pass=pulse(u,.34,.48,.66,.86)
  drag(q,72*ramp(u,.1,.36)+84*ramp(u,.44,.7),{pitch:-7*rest,y:-1.6*rest,slip:[4.6*aside,0,-2*pass]})
  hold(q,0,{by:[0,2.4*sit-1.2*rest,-1.4*sit+2.2*rest],turn:[-9*rest,0,0],beside:rest})
  q.turn('index',0,0,-22*ramp(u,.52,.64)+6*ring(t-1.5,2.6,5))
  q.shut(ramp(u,.62,.76))
 },{pin:.76,summary:'The death clip sits the otter down, tips it over backwards with its feet in the air and leaves it on its back like a floating otter, tail flat, with the sextant on its chest.'}]
}
