import {sculpt} from './kit.mjs'
import {wave,ramp,fade,pulse,key,ring,land,clamp} from './curves.mjs'

// Warm bilge brown with a darker spine, a pale belly and a pale muzzle.
const fur=({x,y,z,n})=>{
 if(z<-3.9?y+.6*n<(z<-9.4?7.1:6.1):y+.8*n<4.2)return ['sand',4,'hide']
 return ['seal',Math.abs(x)+.6*n<1.1&&y>8?2:3]
}
// The bottle lies on the back with its neck raised a little. `along` runs from base to cork, `up` across it.
const bottle=[0,12.5,3],tilt=-9
const inBottle=(y,z)=>{
 const a=tilt*Math.PI/180,Y=y-bottle[1],Z=z-bottle[2]
 return [Z*Math.cos(a)-Y*Math.sin(a),Y*Math.cos(a)+Z*Math.sin(a)]
}
// Clear green glass with one long reflection. The rolled letter and its red seal show through the middle.
const glass=({x,y,z,side})=>{
 const [along,up]=inBottle(y,z)
 if(side==='front'||side==='back')return ['reef',Math.hypot(x,up)<1.5?2:3,'flat']
 const across=side==='top'||side==='bottom'?Math.abs(x):up
 if(Math.abs(across)<1&&Math.abs(along)<2.6)return Math.abs(along)<.6?['rose',2,'flat']:['pearl',Math.abs(along)>1.6?3:4,'flat']
 return ['reef',across>1&&across<2&&along>-3.6&&along<4.4?along<-1.6?5:4:up<-2?2:3,'flat']
}
// Rings along the bare tail.
const scale=({side,i,j})=>['pink',(side==='top'||side==='bottom'?j:i)%2?3:4,'flat']
// Ears are paler in the middle, the nose shines on top.
const ear=({i,j})=>['pink',i%3&&j%3?4:3,'flat']
const nose=({side})=>['pink',side==='top'?4:3,'flat']
const dots=({i,j})=>i%4===1&&j%4===1||i%4===3&&j%4===3?['white',4,'flat']:['rose',2,'cloth']
export const model=sculpt({id:'bilge_rat',action:'sniff',
 story:'A scruffy bilge rat hauls the crew\'s mail: a corked glass bottle with a sealed letter inside, roped to its back. It rears up to read the salt air before it scurries on.',
 span:40,center:7.6,size:[.7,.95],color:'#a99282',yaw:.7,pitch:.24,
 paints:{fur,glass,scale,dots,rope:['gold',1,'rope'],ear,paw:['pink',4,'hide'],nose,tooth:['pearl',5,'flat'],whisker:['white',4,'flat'],cork:['fur',4,'cast']},
 inks:{l:['pink',2]}},
({bone,box,within,bar,eyes,sides,tag})=>{
 // The trunk turns over the hind hips, so the rat can rear up on its haunches.
 bone('trunk',[0,6,6.2])
 box('fur',[0,6,-2.2],[7,6,5],{pitch:-9})
 box('fur',[0,6.55,1.7],[8,7,5])
 box('fur',[0,6.3,5.6],[9,7,6],{pitch:11})
 box('fur',[0,5.5,8.9],[6,5,3],{pitch:25})
 // Scruffy tufts break the outline.
 box('fur',[1.6,9.3,8],[3,1,3],{pitch:-10,roll:-8})
 box('fur',[-1.8,8.7,8.9],[2,1,3],{pitch:-4,roll:10})
 for(const s of sides)box('fur',[s*3.7,5.2,-1.6],[1,4,4],{roll:s*9,pitch:-10})
 // Two ropes run under the belly and over the bottle.
 for(const s of sides){
  bar('rope',[s*4.4,3.4,.1],[s*3.7,9.7,.7],1,1,0)
  bar('rope',[s*4.4,5.7,5.8],[s*4.2,9.7,6.2],1,1,0)
 }
 for(const [z,w] of [[.1,9],[5.6,8]])box('rope',[0,2.7,z],[w,1,1],{inflate:.1})
 bone('bottle',[0,9.6,3],'trunk')
 within(bottle,{pitch:tilt},()=>{
  box('glass',[0,0,0],[6,4,9])
  box('glass',[0,0,.3],[4,6,9])
  box('glass',[0,0,.1],[5,5,10])
  box('glass',[0,0,5.4],[4,4,1])
  box('glass',[0,0,6.3],[3,3,1])
  box('glass',[0,0,8.4],[2,2,4])
  box('glass',[0,0,9.7],[3,3,1],{inflate:-.1})
  box('cork',[0,0,11.5],[2,2,2],{inflate:.25})
  for(const z of [-2.75,2.75]){
   box('rope',[0,3.2,z],[4,1,1])
   for(const s of sides){
    box('rope',[s*2.6,2.5,z],[2,1,1],{roll:-s*45,inflate:.25})
    box('rope',[s*3.2,-.6,z],[1,5,1])
   }
  }
  // The knot sits where the forward rope crosses the shoulder of the bottle.
  box('rope',[3.6,1.2,-2.75],[1,2,2],{roll:12})
 })
 bone('scarf',[0,8.4,-3.8],'trunk')
 box('dots',[0,7.05,-3.95],[8,6,2],{pitch:-12})
 box('dots',[.3,4.3,-5.2],[4,2,1],{pitch:-14,roll:7})
 // Each paw has a small ankle on top, so a bent shin never shows a gap or scrapes the floor.
 for(const s of sides){
  const f='f'+tag(s),b='b'+tag(s)
  bone('leg_'+f,[s*2.7,6.4,-2.3],'trunk')
  box('fur',[s*2.8,4.5,-2],[3,4,3],{pitch:-8})
  bone('shin_'+f,[s*2.7,3.3,-1.3],'leg_'+f)
  box('paw',[s*2.7,2.6,-2.1],[2,2,2],{pitch:32,inflate:-.25})
  bone('paw_'+f,[s*2.7,.9,-2.8],'shin_'+f)
  box('paw',[s*2.7,1.45,-3.05],[2,1,2])
  box('paw',[s*2.8,.6,-3.7],[3,1,4],{inflate:.1,art:{front:['l.l']}})
  bone('leg_'+b,[s*3.6,6.2,6.2],'trunk')
  box('fur',[s*4.2,5.6,5.4],[2,6,5],{pitch:14})
  box('fur',[s*4.55,5.3,5.5],[2,4,7],{pitch:8,inflate:-.1})
  bone('shin_'+b,[s*3.9,3.2,4.2],'leg_'+b)
  box('fur',[s*3.9,2.8,5.5],[2,2,3],{pitch:45})
  bone('paw_'+b,[s*3.9,1,6.4],'shin_'+b)
  box('paw',[s*3.9,1.1,6.2],[2,1,1],{inflate:.25})
  box('paw',[s*4,.6,4.5],[3,1,6],{inflate:.1,art:{front:['l.l']}})
 }
 bone('head',[0,7.4,-4.6],'trunk')
 box('fur',[0,8,-6.9],[7,6,6])
 box('fur',[0,8.25,-6.9],[6,7,5])
 for(const s of sides)box('fur',[s*3.5,6.5,-6.6],[1,3,4],{roll:s*14})
 box('fur',[0,6.7,-10.6],[5,4,3],{pitch:-10})
 box('fur',[.6,11.7,-7.3],[2,2,2],{pitch:26,roll:-12})
 eyes([2.2,9.3,-9.9],'head',{w:2,h:2})
 // The snout twitches on its own, with the nose, the whiskers and two big teeth.
 bone('snout',[0,7,-11.4],'head')
 box('fur',[0,6.9,-12.4],[3,3,3],{pitch:-6})
 box('nose',[0,7.9,-13.8],[2,2,1])
 for(const s of sides){
  box('tooth',[s*.55,4.8,-12.9],[1,2,1])
  box('whisker',[s*3.3,6.9,-12.3],[5,1,1],{inflate:-.36,roll:s*10,yaw:s*22})
  box('whisker',[s*3.2,6,-12.1],[5,1,1],{inflate:-.36,roll:-s*12,yaw:s*26})
 }
 // Big round ears: two crossed plates with the pink inside.
 for(const s of sides){
  bone('ear_'+tag(s),[s*2.7,10.8,-6],'head')
  within([s*4.4,13.5,-5.8],{roll:-s*26,yaw:-s*14},()=>{
   box('fur',[0,0,0],[6,4,1])
   box('fur',[0,0,.3],[4,6,1])
   box('ear',[0,0,-.55],[4,4,1],{inflate:-.25})
  })
 }
 // A bare tail in four links: down to the planks, then around to the right.
 let at=[0,4.6,9.6]
 const links=[[-24,12,5,2,0],[-8,46,5,2,-.25],[8,80,5,1,.25],[26,112,4,1,0]]
 links.forEach(([rise,turn,long,wide,inflate],k)=>{
  bone('tail'+k,at,k?'tail'+(k-1):'trunk')
  const r=Math.PI/180,flat=Math.cos(rise*r)*(long-.6),end=[at[0]+Math.sin(turn*r)*flat,at[1]+Math.sin(rise*r)*(long-.6),at[2]+Math.cos(turn*r)*flat]
  box('scale',at.map((v,i)=>(v+end[i])/2),[wide,wide,long],{pitch:-rise,yaw:turn,inflate})
  at=end
 })
})
export const loose={ear_l:{hz:3.5,limit:24},ear_r:{hz:3.5,limit:24},bottle:{hz:3.5,damp:.4,swing:.35,limit:5},scarf:{hz:3.4,damp:.5,swing:.3,limit:6}}
const tail=(q,f)=>{for(let k=0;k<4;k++)q.turn('tail'+k,...f(k))}
// The forepaws tucked under the chin: elbows back, wrists limp.
const tuck=(q,k)=>{
 q.free('fl','fr')
 for(const n of ['fl','fr'])q.turn('leg_'+n,-26*k),q.turn('shin_'+n,56*k),q.turn('paw_'+n,-116*k)
}
export const acts={
 // Quick glances with long holds, a twitching nose, and one short wash of the face.
 idle:[4,(q,t,u)=>{
  const breath=wave(u*4),look=key(u,[0,0],[.08,0],[.12,22],[.27,22],[.31,-20],[.44,-20],[.49,0],[1,0])
  const wash=pulse(u,.56,.63,.8,.87),rub=wash*wave(t*2.5),twitch=(a,b)=>pulse(u,a,a+.03,b-.03,b)*wave(t*4)
  q.move('trunk',0,.12*breath-.4*wash)
  q.turn('trunk',.5*breath+36*wash)
  q.move('head',0,.6*wash,-.6*wash-.02*Math.abs(look))
  q.turn('head',-1*breath-34*wash-3*rub,look,look*.2)
  q.turn('scarf',0,.4*look)
  q.move('scarf',0,.5*wash)
  q.turn('snout',5*(twitch(.13,.27)+twitch(.32,.44)+twitch(.9,1)))
  q.turn('ear_l',0,16*pulse(u,.16,.19,.24,.28),0)
  q.turn('ear_r',0,-16*pulse(u,.35,.38,.43,.47),0)
  // The paws come up beside the snout, in front of the cheeks, while the head bows into them.
  if(wash>0){
   q.free('fl','fr')
   for(const [k,s] of [['fl',-1],['fr',1]])q.turn('leg_'+k,34*wash+4*rub,0,s*18*wash),q.turn('shin_'+k,-8*wash+7*rub),q.turn('paw_'+k,-4*wash)
  }
  tail(q,k=>[(k?0:-46*wash)+(k>1?2*wave(u*2-.1*k):0),4*wave(u-.12*k)+(k>1?12*pulse(u,.3,.36,.4,.5):0),0])
  q.blink(t,.4,1.2,2.45,3.6)
 }],
 // A low trot with short quick steps. The tail trails in a wave.
 walk:[.55,(q,t,u)=>{
  q.walk(u,{fl:0,fr:.5},{stride:4.4,lift:1,duty:.5,toe:6})
  q.walk(u,{br:.03,bl:.53},{stride:4.4,lift:.85,duty:.5,toe:6})
  for(const k of ['bl','br'])q.foot(k,{z:.8})
  q.move('trunk',0,-.45+.25*wave(2*u+.1))
  q.turn('trunk',1.2*wave(2*u+.3),3*wave(u),1.8*wave(u+.2))
  q.turn('head',-3+1.8*wave(2*u+.55),-3*wave(u),-1.4*wave(u+.2))
  tail(q,k=>[k?0:-2,9*wave(u-.16*k),0])
 },{travel:8.8}],
 // Rear up, test the air to the left and the right, find the scent and drop back on all fours.
 sniff:[2.2,(q,t,u)=>{
  const r=key(u,[0,0],[.1,-.12],[.16,0],[.3,1.04],[.36,1],[.74,1],[.8,1.03],[.9,0],[.94,-.13],[1,0]),up=clamp(r,0,2)
  const look=key(u,[0,0],[.36,0],[.42,26],[.52,26],[.6,-24],[.7,-24],[.76,0],[1,0]),twitch=pulse(u,.32,.37,.7,.76)*wave(t*4)
  q.turn('trunk',(r<0?30:52)*r)
  q.move('trunk',0,r<0?5*r:.4*r)
  q.move('head',0,.7*up,-.9*up)
  q.turn('head',-30*up,look,look*.25)
  q.turn('snout',7*twitch)
  if(r>=0)tuck(q,pulse(u,.16,.31,.78,.9))
  q.turn('ear_l',0,20*pulse(u,.38,.42,.5,.56),0)
  q.turn('ear_r',0,-20*pulse(u,.56,.6,.68,.74),0)
  tail(q,k=>[k?0:-58*up,6*wave(u*2-.12*k)*up,0])
  q.blink(t,.62,1.5)
 }],
 hit:[.35,(q,t,u)=>{
  const jolt=key(u,[0,0],[.22,1],[.5,.45],[1,0])
  q.move('trunk',0,-.7*jolt,1.4*jolt)
  q.turn('trunk',7*jolt,0,-4*jolt+3*ring(t,4,9))
  q.turn('head',12*jolt,-10*jolt,8*jolt)
  q.turn('snout',8*jolt)
  tail(q,k=>[-6*jolt,(k?14:8)*jolt,0])
  q.shut(pulse(u,0,.15,.6,.9))
 }],
 // It staggers and tips onto its right side. The bottle slides down to the planks, the tail drops last.
 death:[2.4,(q,t,u)=>{
  const sway=wave(2*u/.3)*fade(u,.14,.32),dip=pulse(u,.03,.13,.2,.3),fall=land(u,.3,.54,.68),limp=ramp(u,.48,.78),long=ramp(u,.34,.56)
  // The feet hold their ground until the legs give way.
  if(u<.3)for(const k of ['fl','fr','bl','br'])q.foot(k,{})
  q.move('trunk',-1.1*sway,-.35*dip)
  q.turn('trunk',-4*dip,4*sway,8*sway-90*fall)
  q.turn('leg_fl',10*limp,0,16*limp);q.turn('shin_fl',22*limp)
  q.turn('leg_fr',26*limp);q.turn('shin_fr',18*limp)
  q.turn('leg_bl',-10*limp,0,8*limp);q.turn('shin_bl',14*limp)
  q.turn('leg_br',8*limp);q.move('leg_br',-.85*ramp(u,.4,.54))
  q.turn('head',-9*dip-8*limp,-8*sway+10*limp,-6*sway+8*limp)
  q.turn('snout',0,14*limp)
  q.turn('ear_r',0,70*ramp(u,.36,.5),10*limp)
  q.turn('ear_l',0,0,-20*limp)
  q.move('bottle',1.2*land(u,.5,.66,.78))
  // The tail flies up and straightens in the fall. Its root sinks last and the tip follows.
  tail(q,k=>[0,k?[0,-52,-50,-36][k]*long-9*pulse(u,.64,.72,.78,.92):key(u,[0,0],[.32,0],[.52,-30],[.62,-30],[.86,28],[1,28]),0])
  q.shut(ramp(u,.6,.76))
 },{pin:.54,summary:'The death clip staggers the rat, tips it onto its side and lets the legs go limp. The bottle comes to rest on the planks and the tail drops last.'}]
}
