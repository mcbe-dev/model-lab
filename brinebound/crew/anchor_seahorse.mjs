import {sculpt,matrix,angles,apply} from './kit.mjs'
import {frame,rigOf,lowest} from './motion.mjs'
import {wave,ramp,fade,pulse,key,land} from './curves.mjs'

// The body is a stack of bony rings in two golds. Where a ring crosses the belly it turns to cream.
const front=({side,i,j,W,H})=>side==='front'||side==='left'&&i>W-2||side==='right'&&!i||side==='top'&&j>H-2||side==='bottom'&&!j
const gild=['gold',3,'cast'],amber=['gold',1,'cast']
const chest=at=>front(at)?['pearl',4,'hide']:gild,seam=at=>front(at)?['pearl',3,'hide']:amber
// The back fin opens from one point: dark at the root, pale at the hem.
const fan=({y,z,n})=>{const r=Math.hypot(y-20.6,z-3.6);return r+.6*n>7.2?['coral',5,'hide']:r+.6*n>4.6?['coral',4,'hide']:['coral',2,'hide']}
// Sea-worn iron with a few rust patches.
const iron=({n})=>n>.62?['bronze',1,'cast']:['slate',4,'cast']
// Rings from the chest to the tail root as [height, depth, width, length, pitch].
const rings=[[24.9,1,7,7,9],[23.4,.5,7,8,6],[21.9,-.1,9,10,3],[20.3,-.2,8,9,0],[18.8,.1,9,9,-6],[17.4,.7,7,7,-13]]
// Joints of the tail from the belly to the tip as [height, depth], and the thickness of each link.
const joints=[[17,1.2],[14.9,3.6],[12.4,4.5],[10.3,3.3],[9.4,.9],[10.3,-2.4],[12.6,-4.3],[14.5,-3.2]]
const links=[6,5,4,3,2,2,2]
export const model=sculpt({id:'anchor_seahorse',action:'swing',
 story:'A stout golden seahorse with a brass coronet hovers over the wreck and carries a ship\'s anchor in its curled tail. It swings the anchor from side to side until the weight flies, then catches it.',
 span:46.5,center:17.8,size:[.9,2.3],color:'#ffd934',yaw:.95,pitch:.2,
 paints:{gild,amber,chest,seam,fan,iron,coat:['gold',3,'hide'],brass:['bronze',3,'cast'],knob:['rose',3,'cast'],frill:({i})=>['coral',i%2?3:4,'hide'],hem:['coral',5,'hide']},
 // The throat lies in the shadow of the chin.
 inks:{f:['pearl',3],e:['pearl',2]}},
({bone,box,within,sides,tag})=>{
 // Two crossed slabs with cut corners make every ring round.
 bone('trunk',[0,20.6,.5])
 rings.forEach(([y,z,w,d,pitch],k)=>{
  const dark=k%2,inflate=dark&&w<8?-.25:0
  box(dark?'amber':'gild',[0,y,z],[w,2,d-2],{pitch,inflate})
  box(dark?'seam':'chest',[0,y,z],[w-2,2,d],{pitch:pitch+1.5,...k?{inflate}:{inflate:.25,art:{front:['fffff','eeeee']}}})
 })
 // The fan-shaped fin that drives it: three leaves on pale spines that beat one after the other.
 for(const [k,a] of [[0,52],[1,16],[2,-20]]){
  bone('fin_'+k,[0,20.6,4],'trunk')
  within([0,20.6,3.6],{pitch:-a,yaw:3*(k-1)},()=>{
   box('fan',[0,0,4.6],[1,5,6],{inflate:-.2})
   box('knob',[0,0,5],[1,1,8],{inflate:.1})
  })
 }
 bone('neck',[0,25,1.8],'trunk')
 box('amber',[0,26,1.9],[5,3,6],{pitch:-6,inflate:-.25})
 box('gild',[0,27.7,2],[4,3,6],{pitch:6})
 // Knobs of brass run down the nape.
 box('brass',[0,29.3,5],[2,2,2],{pitch:20})
 box('brass',[0,26.5,5.2],[2,2,2],{pitch:45})
 bone('head',[0,28,1.8],'neck')
 within([0,29.2,-1.2],{pitch:-17},()=>{
  // A narrow horse skull with round jowls.
  box('coat',[0,.1,0],[5,6,6])
  box('coat',[0,.35,-.1],[6,4,5],{inflate:.1})
  box('coat',[0,-1.7,.4],[7,3,3],{inflate:.25})
  for(const s of sides){
   // The eyes wrap the corners of the face, so they look forward and sideways.
   bone('blink_'+tag(s),[s*2.4,.6,-2],'head')
   box('ink',[s*2.4,.6,-2],[2,3,3],{quiet:true,art:{front:s<0?['WK','KK','KK']:['KW','KK','KK'],[s<0?'left':'right']:s<0?['KKW','KKK','KKK']:['WKK','KKK','KKK']}})
  }
  bone('snout',[0,-1,-2.6],'head')
  box('coat',[0,-.6,-3.6],[3,4,3])
  within([0,-1.3,-4.6],{pitch:-7},()=>{
   box('coat',[0,0,-2],[3,3,5],{inflate:-.25})
   box('brass',[0,0,-1.6],[3,3,1],{inflate:.1})
   box('brass',[0,0,-5.2],[4,4,2],{art:{front:['....','.KK.','.KK.','....']}})
  })
  bone('crown',[0,3,.4],'head')
  for(const s of sides)box('gild',[s*2.5,2.7,-2],[2,1,4],{roll:-s*4,pitch:4})
  // The coronet: a brass band with five spikes and a rose stone.
  box('brass',[0,3.6,.7],[5,1,5],{inflate:.3})
  box('knob',[0,4.3,-1.5],[2,2,1],{pitch:-8})
  box('brass',[0,5.5,.8],[2,4,2])
  for(const s of sides){
   box('brass',[s*2.2,5,-.9],[1,3,1],{roll:-s*18,pitch:-14,inflate:.1})
   box('brass',[s*2.3,4.9,2.6],[1,3,1],{roll:-s*20,pitch:16,inflate:.1})
   bone('cheek_'+tag(s),[s*3.2,-.8,2.4],'head')
   within([s*3.4,-.8,2.4],{yaw:s*-58},()=>{
    box('frill',[s*1.6,.8,0],[4,3,1],{roll:s*16})
    box('hem',[s*1.4,-1.3,.3],[3,2,1],{roll:-s*14})
   })
  }
 })
 // The tail goes on in the same way, link by link, with a darker joint in every bend.
 const along=(a,b)=>Math.atan2(a[1]-b[1],a[0]-b[0])*180/Math.PI
 links.forEach((w,k)=>{
  const [a,b]=[joints[k],joints[k+1]],inflate=k>3?.25*(5-k):0
  bone('tail_'+k,[0,...a],k?'tail_'+(k-1):'trunk')
  within([0,(a[0]+b[0])/2,(a[1]+b[1])/2],{pitch:along(a,b)},()=>box('gild',[0,0,0],[w,k>3?3:2,w],{inflate}))
  if(k&&k<6)within([0,...a],{pitch:along(joints[k-1],b)},()=>box('amber',[0,0,0],[w,2,w],{inflate:inflate-.25}))
 })
 bone('anchor',[0,11,-1.7],'tail_4')
 within([0,10.3,-1.7],{yaw:-14},()=>{
  // The head of the shank closes the ring.
  for(const i of [0,1,2,3,5,6,7]){
   const a=i*Math.PI/4
   box('iron',[2.5*Math.sin(a),2.5*Math.cos(a)-1,0],[2,1,1],{roll:-i*45,inflate:i%2?-.1:.15})
  }
  box('iron',[0,-6.2,0],[2,6,2])
  box('iron',[0,-4.7,0],[7,1,1],{inflate:.15})
  for(const s of sides){
   box('knob',[s*3.7,-4.7,0],[2,2,2],{inflate:-.1})
   box('iron',[s*2.2,-8.8,0],[4,2,2],{roll:s*18,inflate:.25})
   box('iron',[s*5,-6.9,0],[4,2,2],{roll:s*54,inflate:-.05})
   // Each arm ends in a spade-shaped fluke.
   within([s*6.2,-5.3,0],{roll:-s*20},()=>{
    box('iron',[0,0,0],[4,1,3],{inflate:.2})
    box('iron',[0,1.2,0],[2,2,2],{inflate:.1})
   })
  }
  box('iron',[0,-9.2,0],[3,2,3])
 })
})
const turned=(m,v)=>[0,1,2].map(j=>m[0][j]*v[0]+m[1][j]*v[1]+m[2][j]*v[2])
const relative=(a,b)=>[0,1,2].map(i=>[0,1,2].map(j=>a[0][i]*b[0][j]+a[1][i]*b[1][j]+a[2][i]*b[2][j]))
// The anchor is heavy: whatever the tail does, it hangs at the given angle to the world. With `at` it lets go of
// the tail and its ring sits at that point.
const hang=(q,[pitch,yaw,roll],at)=>{
 const rig=rigOf(q.p),{turn,shift}=frame(rig,q.pose,'tail_4')
 q.turn('anchor',...angles(relative(turn,matrix([pitch,yaw,roll]))))
 if(at)q.move('anchor',...turned(turn,at.map((v,i)=>v-shift[i])).map((v,i)=>v-rig.anchor.pivot[i]))
}
const carried=q=>{const rig=rigOf(q.p),{turn,shift}=frame(rig,q.pose,'tail_4');return apply(turn,rig.anchor.pivot).map((v,i)=>v+shift[i])}
// Curl the tail tighter (positive) or let it straighten, from the root to the tip.
const curl=(q,...a)=>a.forEach((v,k)=>q.turn('tail_'+k,v))
const flutter=(q,phase,size)=>[0,1,2].forEach(k=>q.turn('fin_'+k,0,size*wave(phase-.16*k)))
const paddle=(q,phase,size)=>{for(const s of [-1,1])q.turn('cheek_'+(s<0?'l':'r'),0,s*size*wave(phase))}
export const acts={
 // It hangs in the water and looks to both sides. Then it snaps its snout up to suck in a passing shrimp.
 idle:[4,(q,t,u)=>{
  const sway=wave(2*u-.1),snick=pulse(t,3.1,3.2,3.3,3.75),aim=pulse(t,2.7,3,3.05,3.15)
  q.move('body',.4*wave(u+.2),.95+.8*wave(2*u),0)
  q.turn('trunk',1.6*wave(2*u+.1)-2*aim+3*snick,2*wave(u),1.2*wave(u+.3))
  q.turn('neck',1.5*sway-3*aim+5*snick)
  q.turn('head',2.5*sway-5*aim+13*snick,key(u,[0,0],[.1,0],[.17,16],[.33,16],[.42,-15],[.58,-15],[.68,0],[1,0]))
  curl(q,1.5*sway,1.5*wave(2*u-.2),2*wave(2*u-.28),2*wave(2*u-.34),0,3*wave(2*u-.4)+7*snick,10*snick)
  flutter(q,12*u,22);paddle(q,8*u,12)
  hang(q,[2.5*wave(2*u-.3)+3*snick,4*wave(u-.1),3*wave(u+.05)])
  q.blink(t,.5,1.55,2.45)
 }],
 // Upright with the chest first. Each surge of the fin lifts the body, and tail and anchor follow late.
 walk:[1.2,(q,t,u)=>{
  q.move('body',0,2.2+1.1*wave(u),-1.3*wave(u+.2))
  q.turn('trunk',-15+4.5*wave(u+.15))
  q.turn('neck',4+2.5*wave(u-.05))
  q.turn('head',9-4*wave(u-.02))
  curl(q,-8+4*wave(u-.1),-6+4*wave(u-.18),-3+4*wave(u-.26),3*wave(u-.32),0,5*wave(u-.4),6*wave(u-.46))
  flutter(q,4*u,32);paddle(q,3*u,20)
  hang(q,[-24+10*wave(u-.32),0,2.5*wave(u)])
 }],
 // Two growing arcs back and forth with the body as counterweight, then the anchor flies out in front.
 swing:[2.4,(q,t,u)=>{
  const arc=key(u,[0,0],[.12,-24],[.27,40],[.43,-56],[.61,112],[.66,112],[.82,-26],[.92,8],[1,0])
  const lean=key(u,[0,0],[.1,-6],[.25,9],[.4,-16],[.59,24],[.66,23],[.8,-9],[.91,2],[1,0]),blow=pulse(u,.47,.6,.67,.8)
  q.move('body',0,key(u,[0,0],[.12,2.4],[.27,3],[.43,3.6],[.61,5.5],[.66,5.4],[.81,1.1],[.92,.7],[1,0]),key(u,[0,0],[.12,-.8],[.27,1],[.43,1.6],[.6,-3],[.67,-2.6],[.82,-.6],[1,0]))
  q.turn('trunk',lean)
  q.turn('neck',-.3*lean)
  q.turn('head',-.5*lean)
  curl(q,.5*lean+14*blow,.3*lean+6*blow,-10*blow,-14*blow,0,-8*blow)
  flutter(q,8*u,28);paddle(q,6*u,18)
  hang(q,[arc,0,0])
  q.shut(.55*pulse(u,.38,.44,.56,.62))
 }],
 hit:[.4,(q,t,u)=>{
  const jolt=key(u,[0,0],[.22,1],[.5,.45],[1,0])
  q.move('body',0,.8*jolt,2.6*jolt)
  q.turn('trunk',15*jolt,0,-5*jolt)
  q.turn('head',12*jolt,-10*jolt,6*jolt)
  curl(q,6*jolt,4*jolt,4*jolt)
  flutter(q,1.5*u,30*jolt);paddle(q,1.5*u,26*jolt)
  // The anchor stays behind for a moment.
  hang(q,[24*key(u,[0,0],[.3,1],[.7,-.3],[1,0]),0,0])
  q.shut(pulse(u,0,.15,.6,.9))
 }],
 // One last push, the tail lets go, and without the weight the body drifts up once before it tips over and sinks.
 death:[2.6,(q,t,u)=>{
  const open=ramp(u,.16,.38),drop=ramp(u,.27,.38),tip=land(u,.42,.62,.76),fall=ramp(u,.4,.72),down=land(u,.44,.76,.92),sag=ramp(u,.6,.86)
  const rig=rigOf(q.p),own=Object.keys(rig).filter(n=>n!=='anchor'&&rig[n].cubes.length)
  q.turn('trunk',6*pulse(u,0,.08,.14,.26)-8*pulse(u,.24,.36,.42,.6),0,-90*fall+5*wave(u/.2)*fade(u,.08,.3))
  q.move('trunk',2*fall,0,3.5*ramp(u,.25,.5))
  q.turn('neck',-6*fall,0,-4*sag)
  q.turn('head',9*pulse(u,0,.09,.16,.3)-10*sag,0,-4*sag)
  curl(q,6*open,-6*open,-20*open,-26*open,-20*open,-14*open,-6*open)
  for(const k of [0,1,2,3])q.turn('tail_'+k,0,0,3*sag)
  flutter(q,7*u,26*fade(u,.1,.4))
  for(const k of [0,1,2])q.turn('fin_'+k,0,26*sag)
  q.turn('cheek_r',0,-40*sag)
  const height=key(u,[0,0],[.1,1],[.24,4],[.3,3.6],[.42,6.5],[.5,5.6],[1,5.6])
  q.move('trunk',0,height)
  q.move('trunk',0,-down*lowest(rig,q.pose,own))
  // The anchor falls on its crown, stands for a moment and topples forward.
  const from=carried(q),turn=[95*tip,38*tip,0],top=apply(matrix(turn),[0,6.6,0]),to=[-1-5*tip,4.4-3*tip,-4-6*tip].map((v,i)=>v+top[i])
  hang(q,turn,from.map((v,i)=>v+(to[i]-v)*drop))
  if(drop===1)q.move('anchor',...turned(frame(rig,q.pose,'tail_4').turn,[0,-lowest(rig,q.pose,['anchor']),0]))
  q.shut(ramp(u,.56,.7))
 },{pin:.78,summary:'The death clip stills the fin, opens the tail so that the anchor drops and topples, and lets the seahorse drift up once before it tips over and sinks onto its side next to it.'}]
}
