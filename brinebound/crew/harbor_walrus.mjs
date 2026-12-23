import {sculpt} from './kit.mjs'
import {ramps} from './paint.mjs'
import {wave,ramp,pulse,key,ring,land} from './curves.mjs'

// Warm cinnamon hide and fleshy whisker pads. The shared browns are either orange fur or cold wood.
const mix=(name,tones)=>{ramps[name]=tones.split(' ').map(h=>parseInt(h+'ff',16))}
mix('cinnamon','58261f 7e3a29 a25337 bf6f49 d8916a efb890')
mix('jowl','a04e4c c97766 e79d86 f6bfa4 fddac2 ffeedd')
// The belly and the throat are paler than the back, with a soft wavy border that runs around the flanks.
const coat=({y,z,n})=>y+1.1*n<(z<-2?4.6:4.6-.13*(z+2))?['sand',2,'hide']:['cinnamon',3,'hide']
export const model=sculpt({id:'harbor_walrus',action:'bellow',
 story:'An old bull walrus rules the slipway with a mooring rope and a brass bell around its neck. Brass caps guard the tips of its long tusks, and when it rears up its bellow carries across the port.',
 span:51,center:10,size:[1.6,1.4],color:'#bf6f49',yaw:.6,pitch:.2,
 paints:{coat,fold:['cinnamon',2,'hide'],pale:['sand',3,'hide'],flipper:['cinnamon',1,'hide'],pad:['jowl',3,'hide'],nose:['cinnamon',0,'hide'],
  brow:['cinnamon',1,'hide'],bristle:['white',4,'flat'],tusk:['pearl',4,'cast'],brass:['bronze',3,'cast'],wrap:['rose',2,'cloth'],mouth:['rose',0,'flat'],lip:['jowl',1,'hide'],rope:['sand',2,'rope'],tongue:['pink',3,'hide']},
 inks:{q:['jowl',1],h:['cinnamon',0]}},
({bone,box,within,eyes,sides,tag})=>{
 // The body is a chain of blubber folds: a tall slab that follows the slope of the back over a wide low one.
 const roll=(paint,[x,y,z],[w,h,d],pitch,[W,H,D,drop,lean=0])=>{
  box(paint,[x,y,z],[w,h,d],{pitch})
  box(paint,[x,y-drop,z],[W,H,D],{pitch:lean})
 }
 bone('trunk',[0,3,4])
 roll('coat',[0,8.3,1.3],[13,12,8],13,[18,10,8,2.25,4])
 bone('chest',[0,8,-3],'trunk')
 roll('coat',[0,9.6,-4.2],[14,15,7],16,[19,11,7,1.6,12])
 box('pale',[0,7.7,-8.8],[12,9,4],{pitch:14})
 box('pale',[0,4.1,-8.9],[9,4,4],{pitch:-12})
 bone('rump',[0,5,4.6],'trunk')
 roll('coat',[0,7,6.6],[12,10,7],20,[16,8,7,2.1,5])
 roll('coat',[0,5.5,11.1],[9,7,7],23,[13,6,6,1.6,4])
 bone('hips',[0,3.6,12.6],'rump')
 roll('coat',[0,4,14.9],[7,5,5],20,[9,4,5,1.3])
 for(const s of sides){
  // Hind flippers folded back like two fans.
  bone('fin_'+tag(s),[s*1.8,2,16.4],'hips')
  box('flipper',[s*3.1,1.65,17.6],[4,2,4],{yaw:s*18,roll:s*5})
  for(const [x,z,a] of [[1.5,20.6,-6],[3.6,20.9,12],[5.5,19.9,34]])box('flipper',[s*x,1.1+.12*x,z],[2,1,4],{yaw:s*a})
 }
 for(const s of sides){
  const k=tag(s)
  bone('leg_'+k,[s*7,9.4,-3.2],'trunk')
  box('coat',[s*8.3,7.2,-3.1],[5,8,5],{roll:s*17,pitch:-6})
  box('coat',[s*8.55,6.6,-3.3],[4,5,7],{roll:s*17,pitch:-10})
  bone('shin_'+k,[s*8.8,5.4,.4],'leg_'+k)
  box('flipper',[s*9.9,4.2,-3],[4,5,5],{roll:s*16,pitch:-22})
  bone('paw_'+k,[s*10.4,2,-5.6],'shin_'+k)
  // A broad paddle: a thick wrist, a flat web with painted finger bones and four blunt tips that fan out.
  within([s*10.6,0,-6],{yaw:-s*30},()=>{
   box('flipper',[0,1.5,-.6],[6,2,5])
   box('flipper',[0,.75,-4.1],[8,1,6],{inflate:.25,art:{top:['h.h.h.h.','h.h.h.h.','h.h.h.h.','.h..h..h','........','........'].map(r=>s<0?[...r].reverse().join(''):r)}})
   for(const [x,z,a] of [[-3.3,-7.5,14],[-1.15,-8.3,4],[1.1,-8.2,-5],[3.3,-7.3,-15]])box('flipper',[s*x,.8,z],[2,1,3],{yaw:s*a,inflate:-.12,art:{top:['hh','..','..']}})
  })
 }
 bone('neck',[0,10,-5.5],'trunk')
 roll('coat',[0,13.1,-7.7],[12,13,6],37,[16,9,5,.5,34])
 bone('ruff',[0,14,-9],'neck')
 roll('fold',[0,15.1,-10.7],[11,11,4],29,[14,8,4,.45,26])
 bone('throat',[0,11,-10],'neck')
 box('pale',[0,10.6,-11.8],[9,5,5],{pitch:30})
 // The mooring rope sits where the neck meets the shoulders. Rose whippings hold the knot with the bell.
 bone('collar',[0,12,-6],'neck')
 within([0,10.6,-7.3],{pitch:46},()=>{
  for(let a=22.5,i=0;a<360;a+=45,i++)within([0,0,0],{roll:-a},()=>box('rope',[0,8.75,0],[8,3,3],{inflate:i%2?-.2:.08}))
  for(const a of [84,138])within([0,0,0],{roll:-a},()=>box('wrap',[0,8.8,0],[3,4,4],{inflate:-.05}))
 })
 bone('bell',[6.9,8.4,-10.6],'collar')
 box('rope',[6.9,8,-11.3],[2,3,2])
 box('brass',[6.9,7,-11.5],[3,1,3],{inflate:.1})
 box('brass',[6.9,5.4,-11.5],[4,3,4],{inflate:-.1})
 box('brass',[6.9,3.7,-11.5],[5,1,5],{inflate:.1})
 box('ink',[6.9,3,-11.5],[2,1,2],{inflate:-.1})
 bone('head',[0,16.2,-11.5],'neck')
 box('coat',[0,18.2,-14.6],[11,7,8])
 box('coat',[0,18.8,-14.7],[9,9,7])
 box('coat',[0,15.6,-14.2],[12,5,6])
 box('mouth',[0,13.1,-16.2],[7,1,6])
 box('nose',[0,18,-20.7],[4,2,4],{art:{front:['.kk.','k..k'],top:['....','....','....','.hh.']}})
 box('lip',[0,15,-19.2],[3,4,5])
 for(const s of sides){
  box('brow',[s*4.1,21.75,-18.4],[4,1,2],{roll:-s*14})
  box('brow',[s*4.3,22.35,-17.9],[3,1,2],{roll:-s*14})
  // Thick ivory that thins out and bends back, with a brass cap at the tip.
  within([s*3.1,13.4,-19.6],{roll:s*7,pitch:4},()=>{
   box('tusk',[0,-1.9,0],[3,5,3],{inflate:-.15})
   box('tusk',[0,-6.4,.25],[2,6,2],{inflate:.2,pitch:-5})
   box('brass',[0,-9.7,.65],[3,2,3],{inflate:-.1,pitch:-8})
   box('brass',[0,-11.2,.9],[2,1,2],{pitch:-8})
  })
  bone('pad_'+tag(s),[s*1.4,15.6,-18.2],'head')
  within([s*3.45,14.9,-20],{yaw:-s*9,roll:-s*7},()=>{
   box('pad',[0,0,0],[7,4,4])
   box('pad',[-s*.3,.05,-.1],[5,6,5])
   box('pad',[0,-.3,-.35],[5,4,6],{art:{front:['.....','.q..q','q..q.','..q..'].map(r=>s<0?[...r].reverse().join(''):r)}})
   // Stiff bristles fan out to the side like an old mariner's moustache.
   for(const [x,y,z,a] of [[4.6,.8,-1.9,-10],[4.7,-.7,-1.7,-28],[4,-2.2,-1.5,-50]])box('bristle',[s*x,y,z],[5,1,1],{roll:s*a,yaw:s*10,inflate:-.12})
  })
 }
 eyes([4.1,19.8,-18.6],'head',{w:2,h:2})
 bone('jaw',[0,14.2,-13],'head')
 box('coat',[0,11.8,-15.2],[8,3,5])
 box('coat',[0,12.1,-17.7],[3,2,4])
 box('tongue',[0,13.4,-16.2],[4,1,6])
})
export const loose={bell:{hz:2.6,damp:.2,swing:.8,limit:28},ruff:{hz:3.2,damp:.24,swing:.4,limit:5},fin_l:{hz:3,limit:14},fin_r:{hz:3,limit:14}}
// One heave of the galumph: up on the flippers, a short hold, then the fall forward onto the belly.
const heave=u=>key((u%1+1)%1,[0,0],[.3,1],[.44,.94],[.7,-.16],[1,0])
// Raise the joints of the blubber chain by a and b units while the tail end stays on the floor.
const chain=(q,pitch,a,b)=>{
 const mid=7.1*(a-b),end=7.1*b
 q.move('trunk',0,a)
 q.turn('trunk',pitch)
 q.turn('rump',mid-pitch)
 q.turn('hips',end-mid)
}
export const acts={
 idle:[4,(q,t,u)=>{
  const c=u*2%1,breath=key(c,[0,0],[.38,1],[.5,1],[.88,0],[1,0]),look=key(u,[0,0],[.1,0],[.24,-20],[.52,-20],[.66,6],[.8,6],[.94,0],[1,0])
  chain(q,1.6*breath,.2*breath,0)
  q.size('chest',1+.03*breath,1+.03*breath,1+.04*breath)
  q.size('ruff',1+.04*breath)
  q.size('throat',1+.05*breath,1+.05*breath,1+.1*breath)
  q.turn('neck',1.5*breath,look*.35)
  q.turn('head',-2*breath+3*pulse(u,.12,.24,.5,.64),look*.65,-look*.2)
  const twitch=pulse(t,1.5,1.58,1.62,1.72)+pulse(t,1.76,1.84,1.88,2)
  for(const [k,s] of [['l',-1],['r',1]])q.turn('pad_'+k,7*twitch,-s*8*twitch)
  q.shut(pulse(t,.5,.64,.74,.92)+pulse(t,2.4,2.5,2.54,2.7)+pulse(t,3.3,3.44,3.56,3.76))
 }],
 // The flippers plant together, the chest heaves up over them and the hump rolls back to the tail.
 walk:[1.1,(q,t,u)=>{
  const up=heave(u),mid=heave(u-.1),end=heave(u-.28),surge=key(u,[0,1],[.55,-1],[1,1])
  for(const [k,s] of [['l',-1],['r',1]]){
   q.walk(u+(s>0?.04:0),{[k]:0},{stride:7.2,lift:1.5,duty:.6,toe:2.5,side:s*2})
   q.foot(k,{z:1})
  }
  chain(q,9.5*up-2*mid,2*mid,1.1*end)
  q.move('trunk',0,0,1.3*surge)
  q.turn('trunk',0,0,2*wave(u))
  q.turn('neck',-4*heave(u-.06))
  q.turn('head',2-5*heave(u-.12),0,-2*wave(u))
  q.turn('jaw',-7*up)
 },{travel:7.2/.6}],
 bellow:[2.4,(q,t,u)=>{
  const inhale=pulse(t,0,.36,.42,.62),rear=pulse(t,.4,.7,1.66,2)
  // Two roars with a short breath between them. The mouth stays ajar in the pause.
  const roar=key(t,[.6,0],[.82,1],[1,.95],[1.18,.3],[1.36,1],[1.58,.95],[1.82,0]),shake=roar*wave(4*t),after=ring(t-1.92,3,4)
  chain(q,-3*inhale+12*rear-1.6*after,.6*rear,0)
  q.turn('rump',2*ring(t-1.98,3,4));q.turn('hips',3*ring(t-2.04,3,4))
  q.size('chest',1+.05*inhale+.03*rear)
  q.size('throat',1+.12*inhale+.14*roar)
  // The neck stretches out of the shoulders, so the rope stays above the hump.
  q.turn('neck',-6*inhale+13*rear,0,2*shake)
  q.move('neck',0,1.2*rear,-.5*rear)
  q.turn('collar',-9*rear)
  q.turn('head',-6*inhale+27*rear+6*roar-3*after,0,2.4*shake)
  q.turn('jaw',-1.5*inhale-42*roar-8*rear)
  for(const [k,s] of [['l',-1],['r',1]])q.turn('pad_'+k,10*roar,-s*9*roar,s*2*shake)
  q.shut(pulse(t,.58,.74,1.62,1.84))
 }],
 hit:[.4,(q,t,u)=>{
  const jolt=key(u,[0,0],[.22,1],[.5,.4],[1,0])
  chain(q,4*jolt,0,0)
  q.move('trunk',0,0,1.6*jolt)
  q.turn('neck',6*jolt,-5*jolt)
  q.turn('head',8*jolt,-9*jolt,8*jolt)
  q.turn('jaw',-12*jolt)
  q.shut(pulse(u,0,.15,.6,.9))
 }],
 // One last long breath, then the chest sags, the flippers slide apart and the head rolls onto its cheek.
 death:[2.6,(q,t,u)=>{
  const sigh=pulse(u,0,.14,.2,.38),sag=land(u,.24,.54,.7),down=land(u,.4,.72,.88),roll=ramp(u,.25,.62)
  chain(q,6*sigh-6*sag,.3*sag,0)
  q.turn('trunk',0,0,7*down)
  q.turn('hips',0,0,-4*down)
  for(const [k,s] of [['l',-1],['r',1]])q.foot(k,{x:s*2*sag,z:-1.5*sag})
  q.turn('neck',4*sigh-41*down)
  q.move('neck',0,-.9*down,-2.6*down)
  q.turn('head',10*sigh,-44*roll,69*roll)
  q.move('head',0,1.8*down)
  q.size('throat',1,1-.25*down,1-.2*down)
  // The shoulders spread and the rope slides down flat between them and the neck.
  q.size('chest',1+.055*down,1-.13*down,1)
  q.move('chest',0,-.6*down)
  q.turn('collar',52*down)
  q.move('collar',0,.4*down,-.2*down)
  q.move('ruff',0,.9*down,.8*down)
  q.turn('jaw',-16*sigh-6*down)
  q.size('pad_l',1-.3*down,1,1)
  q.shut(ramp(u,.5,.72))
 },{pin:.74,summary:'The death clip breathes out one last long sigh, lets the chest sag onto the slipway and rolls the head onto its cheek until the tusks lie flat on the planks.'}]
}
