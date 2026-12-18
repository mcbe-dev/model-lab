import {cycle} from '../../_motion/gaits.mjs'
export const durations={summon:2.4,idle:4,glide:1.6,attack:2.8,hit:.6,death:2.4}
export function animate(clip,moons){
 const idle=clip('idle',4,true),attack=clip('attack',durations.attack,'hold_on_last_frame')
 const hit=clip('hit',durations.hit,'hold_on_last_frame'),fall=clip('death',durations.death,'hold_on_last_frame')
 const wave=fn=>Array.from({length:17},(_,i)=>[i/4,fn(Math.PI*i/8)])
 const zero=[0,0,0],scale=(fn,b,keys)=>fn(b,'scale',keys.map(([t,k])=>[t,[k,k,k]]))
 const glide=clip('glide',durations.glide,true)
 const summon=clip('summon',durations.summon,'hold_on_last_frame')
 for(const [put,end] of [[idle,4],[attack,durations.attack],[glide,durations.glide]])scale(put,'portal',[[0,0],[end,0]])
 // Sink the rim into the ground as it widens, keeping the top just above the floor.
 const aperture=[[0,0],[.75,0],[1,.95],[1.35,3.25],[2.05,3.25],[2.25,1.45],[2.4,0]]
 scale(fall,'portal',aperture)
 fall('portal','position',aperture.map(([t,k])=>[t,[0,-.92*k,0]]))
 fall('portal','rotation',[[0,zero],[.75,zero],[2.4,[0,-210,0]]])
 scale(summon,'portal',[[0,0],[.1,.65],[.3,2.1],[.75,2.1],[.95,1.6],[1.15,0],[2.4,0]])
 summon('portal','rotation',[[0,zero],[1.15,[0,165,0]],[2.4,[0,165,0]]])
 scale(summon,'bolt',[[0,0],[2.4,0]])
 const rise=[[0,-31],[.25,-31],[.4,-25],[.65,-9],[.85,0],[1,1.2],[1.2,0]]
 summon('core','position',[...rise,[1.45,-.65],[1.7,.8],[2,0],[2.4,0]].map(([t,y])=>[t,[0,y,0]]))
 summon('core','rotation',[[0,zero],[.85,zero],[1.35,[-5,0,-4]],[1.75,[3,0,3]],[2.4,zero]])
 const stream=fn=>cycle(durations.glide,fn)
 glide('core','position',stream(t=>[0,.8*Math.sin(t),-1]))
 glide('core','rotation',stream(t=>[10+3*Math.cos(t),0,4*Math.sin(t)]))
 scale(glide,'bolt',[[0,0],[durations.glide,0]])
 idle('core','position',wave(t=>[0,1.3*Math.sin(2*t),0]))
 idle('core','rotation',wave(t=>[3*Math.sin(2*t),6*Math.sin(t),2*Math.sin(t*2)]))
 attack('core','position',[[0,zero],[.25,[0,-.6,1]],[.45,[0,-1,2]],[1.3,[0,-1.3,3]],[1.75,[0,-1,3]],[1.9,[0,-.3,1]],[1.95,[0,.6,-2]],[2.05,[0,1,4]],[2.15,[0,.9,3.5]],[2.35,[0,.5,1]],[2.55,[0,-.3,-.5]],[2.8,zero]])
 attack('core','rotation',[[0,zero],[.45,[-6,0,-4]],[1.4,[-10,0,-8]],[1.8,[-8,0,-5]],[1.95,[8,0,3]],[2.1,[-12,0,0]],[2.45,[3,0,0]],[2.8,zero]])
 // The flinch is additive. The base clip continues to advance under it.
 hit('core','position',[[0,zero],[.05,[.6,.4,2.4]],[.1,[1,.65,3.4]],[.2,[.5,.3,2.1]],[.35,[-.25,-.2,-.55]],[.5,[0,.08,.12]],[.6,zero]])
 hit('core','rotation',[[0,zero],[.1,[-14,9,-12]],[.15,[-12,7,-10]],[.35,[3,-3,4]],[.5,[-1,1,-1]],[.6,zero]])
 fall('core','rotation',[[0,zero],[.45,[0,0,-8]],[.85,[0,0,22]],[1.35,[0,0,90]],[1.5,[0,0,84]],[1.7,[0,0,90]],[2.4,[0,0,90]]])
 fall('core','position',[[0,zero],[.45,[0,1,0]],[.85,[0,-2,0]],[1.35,[0,-10,0]],[1.5,[0,-9,0]],[1.7,[0,-15,0]],[2,[0,-31,0]],[2.4,[0,-31,0]]])
 for(const [i,[x,y,z]] of moons.entries()){
  const b='satellite_'+i,s=Math.sign(x),h=Math.sign(y)
  glide(b,'position',stream(t=>[s*(2+1.4*Math.cos(t+i)),h*1.5+Math.sin(t+i),6-z*.55+2*Math.sin(t+i)]))
  glide(b,'rotation',stream(t=>[14*Math.sin(t+i),s*23,h*16*Math.cos(t+i)]))
  const drift=wave(t=>{
   const a=.24*Math.sin(t),r=1+.045*Math.sin(2*t+i)
   return [r*(x*Math.cos(a)-y*Math.sin(a))-x+(h>0?s*2.25*Math.sin(t/2)**2:0),r*(x*Math.sin(a)+y*Math.cos(a))-y+1.25*Math.sin(t*2+i),5*Math.sin(t+i*1.57)]
  })
  const spin=wave(t=>[8*Math.sin(t+i),18*Math.sin(t+i*2),10*Math.sin(t*2+i)])
  idle(b,'position',drift);idle(b,'rotation',spin)
  const move=(X,Y,Z)=>[s*X-x,h*Y-y,Z-z]
  // Nest each satellite inside the opaque core until the portal has closed.
  const lag=h>0?0:.15
  summon(b,'position',[
   ...rise.map(([t,dy])=>[t,move(0,h*dy,0)]),
   [1.3+lag,move(0,0,0)],[1.45+lag,move(4,1,0)],
   [1.65+lag,move(13,5,z*.55)],[1.85+lag,move(16,12,z)],
   [2.1+lag,move(13,10,z)], [2.4,drift[0][1]]
  ])
  summon(b,'rotation',[[0,zero],[1.4+lag,zero],[1.7+lag,[0,s*28,s*h*28]],[2+lag,[0,-s*6,-s*h*6]],[2.4,spin[0][1]]])
  attack(b,'position',[drift[0],[.35,move(15,12,-1)],[.5,move(15,12,-3)],[.95,move(11,10,-14)],[1.35,move(8,8,-16)],[1.75,move(9,9,-16)],[1.95,move(10,10,-14)],[2.2,move(16,13,2)],[2.45,move(14,11,z+2)],[2.8,drift[0][1]]])
  attack(b,'rotation',[spin[0],[.5,[0,s*23,h*s*18]],[1.35,zero],[1.9,[0,s*8,s*h*8]],[2.2,[h*24,-s*35,-s*h*25]],[2.6,zero],[2.8,spin[0][1]]])
  hit(b,'position',[[0,zero],[.05,zero],[.15,[s*2,h*1.6,2.5]],[.25,[s*1.4,h*1.2,2]],[.45,[-s*.5,-h*.4,-.4]],[.6,zero]])
  hit(b,'rotation',[[0,zero],[.15,[h*12,s*18,-s*h*17]],[.4,[-h*3,-s*5,s*h*5]],[.6,zero]])
  // Front and rear pairs lose suspension at different heights.
  const land=h>0?1.45:1.15
  const drop=(X,Y,Z)=>[s*X-x,Y-18-y,Z-z]
  const side=Math.sign(z)
  fall(b,'position',[drift[0],[.45,drop(15,19+h*10,z)],[.85,drop(16,h>0?24:8,side*8)],
   [land,drop(17,4,side*10)],[land+.1,drop(16,6,side*10)],[land+.25,drop(15,3,side*10)],
   [land+.5,drop(13,-8,side*10)],[2.4,drop(13,-8,side*10)]])
  fall(b,'rotation',[spin[0],[.65,[0,0,s*h*10]],[land,[0,0,s*h*90]]])
 }
 // Hide the bolt while resetting its position. Grow only at the muzzle.
 scale(idle,'bolt',[[0,0],[4,0]])
 scale(fall,'bolt',[[0,0],[durations.death,0]])
 attack('bolt','position',[[0,[0,0,-11]],[.45,[0,-1,-11]],[1,[0,-1,-14]],[1.7,[0,0,-17]],[1.95,[0,0,-18]],[2.05,[0,0,-24]],[2.35,[0,-2,-46]],[2.45,[0,-2,-52]],[2.8,[0,0,-11]]])
 scale(attack,'bolt',[[0,0],[.45,0],[.55,.12],[.85,.37],[1.2,.78],[1.55,1.22],[1.8,1.58],[1.95,1.75],[2.05,1.55],[2.35,1.15],[2.45,0],[2.8,0]])
 attack('bolt','rotation',[[0,zero],[.45,zero],[1.95,[35,45,225]],[2.45,[115,135,450]],[2.8,zero]])
}
