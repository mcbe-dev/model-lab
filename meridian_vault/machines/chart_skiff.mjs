// A survey hovercraft: a bellows skirt, a ducted stern fan with rudders, a drafting board and a theodolite.
import {TAU,clamp,smooth,hump,hold,drop,bounce,recoil,shudder,sides} from '../kit.mjs'
import {bob} from './parts.mjs'
const {sin,cos,PI}=Math
// The drafting board leans toward the bow. A point on it has a side, a distance up the slope and a height above it.
const lean=28,sl=sin(lean*PI/180),cl=cos(lean*PI/180),board=[16.7,-5.6]
const on=(x,v,n)=>[x,board[0]+v*sl+n*cl,board[1]+v*cl-n*sl]
const slide=(q,bone,x,v,n=0)=>q.move(bone,x,v*sl+n*cl,v*cl-n*sl)
// The duct stands on the stern deck and carries the theodolite on its crown.
const hub=16.2,duct=11,crown=hub+8.5,top=crown+3.8
// The hull rides this much higher than its parts are measured, which leaves room for light under the lips.
const ride=1
// Skirt lips run along both flanks and around the bow and stern: name, side, distance from the bow.
const lips=[['bow',0,0],...sides.flatMap(s=>[0,1,2].map(i=>['lip'+(s+2)+i,s,i+1])),['stern',0,4]]
// The air cushion ripples from bow to stern. Each lip swells out as it lifts.
function cushion(q,u,{cycles=1,lift=.4,puff=.25}={}){
 for(const [name,s,i] of lips){
  const w=bob(u,-.17*i+(s>0?.31:0),cycles)
  q.move(name,s*puff*w,lift*w,s?0:(i?1:-1)*puff*w)
 }
}
// Starlit air leaks out under the flanks. Each sliver slips out below its lip and back inside in its own time. All are dark at the start of a clip.
const vents=[[1,0,.88,1],[1,1,.95,2],[1,2,.52,1],[-1,0,.78,2],[-1,1,.7,1],[-1,2,.6,2]].map(([s,i,phase,cycles])=>({name:'vent'+(s+2)+i,s,phase,cycles}))
const leak=({phase,cycles},u,extra=0)=>Math.max(0,bob(u,phase,cycles+extra))**1.4
const spray=(q,u,extra,reach=1.6)=>vents.forEach(v=>{
 const k=leak(v,u,extra)
 q.move(v.name,v.s*reach*k,-.8*smooth(k*3),0)
 q.size(v.name,1,.6,1)
})
export default {
 id:'chart_skiff',action:'survey',version:[1,1,0],
 story:'A survey hovercraft with a bellows skirt, a ducted stern fan and a drafting board over its window. It sights the vault walls through the theodolite on its fan duct, and a plotter arm draws what it finds.',
 view:{span:43,center:16,yaw:.7,pitch:.3},size:{width:1.2,height:1.2},egg:['#bf904e','#243249'],
 spins:{fan:{axis:2,rate:{idle:540,walk:720,survey:360,hit:540}}},
 build({j:joint,b:box}){
  const j=(name,x,y,...rest)=>joint(name,x,y+ride,...rest),b=(paint,x,y,...rest)=>box(paint,x,y+ride,...rest)
  // Hull.
  b('ink',0,5,.5,11,3,19)
  b('bronze',0,7,.5,16,3,21)
  b('bronze',0,6.6,-11.4,10,3,3)
  for(const s of sides)b('bronze',s*6.2,6.8,-9.9,5,2,4,0,0,-s*38)
  b('ivory',0,8.74,1.5,13,1,18)
  for(const s of sides){
   b('enamel',s*8.3,7.1,.5,1,2,18)
   for(const z of [-6,.5,7])b('ivory',s*8.9,7.1,z,1,1,1)
  }
  // Fixed upper bellows.
  for(const s of sides){
   for(let i=0;i<3;i++)b('ink',s*7.6,4.3,-6+6.5*i,4,3,6)
   b('ink',s*6.6,4.65,-10.3,6,3,4,0,0,-s*45)
   b('ink',s*6.6,4.65,11.3,6,3,4,0,0,s*45)
  }
  b('ink',0,4.3,-11.8,9,3,4)
  b('ink',0,4.3,12.8,9,3,4)
  // Low rails.
  for(const s of sides){
   for(const z of [-1,3.5,8])b('bronze',s*6.7,10,z,1,3,1)
   b('gold',s*7.1,11.7,3.5,1,1,11)
  }
  // Bridge with the starlight window.
  b('ink',0,11,-6,11,5,7)
  b('window',0,11.3,-9.7,9,6,2)
  for(const s of sides)b('enamel',s*5.7,11,-5.9,1,3,5)
  b('ink',0,15,-3.6,7,4,3)
  // Chart quiver.
  b('copper',-4,11,3.6,4,4,4)
  b('gold',-4,12.4,3.6,5,1,5)
  b('ivory',-5,14.3,2.7,2,5,2,-4)
  b('ivory',-3.05,13.7,4.6,2,5,2,0,-5)
  // Fan duct on two feet, its engine and the dark stator that carries the hub.
  b('ink',0,10.3,6.6,5,3,4)
  b('bronze',0,11.8,6.6,4,1,3)
  for(let i=0;i<8;i++){
   const a=i*PI/4
   b(i%2?'enamel':'robe',7.5*sin(a),hub+7.5*cos(a),duct,7,2,i%2?3:4,-i*45)
  }
  for(const s of sides)b('bronze',s*6.3,10,duct,4,3,5)
  b('bronze',0,crown,duct,3,2,5)
  b('ink',0,hub,12.8,14,1,1)
  b('ink',0,hub,12.4,1,14,1)
  b('ink',0,hub,12.4,3,3,3)
  for(const y of [-6.4,6.4])b('bronze',0,hub+y,13.8,9,1,2)
  j('fan',0,hub,10.4)
  b('gold',0,hub,10.1,4,4,3)
  b('gold',0,hub,8.3,2,2,1)
  b('copper',0,hub+3.6,10.4,3,5,1,0,0,24)
  b('copper',0,hub-3.6,10.4,3,5,1,0,0,-24)
  b('copper',3.6,hub,10.4,5,3,1,0,24)
  b('copper',-3.6,hub,10.4,5,3,1,0,-24)
  for(const s of sides){
   j('vane'+(s+2),s*3.6,hub,14)
   b('enamel',s*3.6,hub,15.3,1,11,3)
   b('gold',s*3.6,hub,17.35,1,7,1)
  }
  j('lamp',0,7,-12.8)
  b('gold',0,7.2,-13.1,5,3,1)
  b('jade',0,7.2,-13.6,3,2,1)
  // Moving lips of the skirt. They sit far enough inside the bellows to swell without showing through.
  j('bow',0,4.4,-11.8)
  b('robe',0,2.6,-11.55,8,3,3)
  for(const s of sides)b('robe',s*6.44,2.95,-10.14,5,3,3,0,0,-s*45)
  j('stern',0,4.4,12.8)
  b('robe',0,2.6,12.55,8,3,3)
  for(const s of sides)b('robe',s*6.44,2.95,11.14,5,3,3,0,0,s*45)
  for(const s of sides)for(let i=0;i<3;i++){
   const z=-6+6.5*i
   j('lip'+(s+2)+i,s*7.6,4.3,z)
   b('robe',s*7.4,2.6,z,3,3,5)
  }
  // Drafting board.
  const flat=(paint,x,v,n,w,h,d)=>b(paint,...on(x,v,n),w,h,d,0,-lean)
  // A stroke across the sheet lies on its side, so it shows the same dark copper as the one up the slope.
  // Each stroke has one bright end, which marks the start, the bend and the end of the route.
  const stroke=(x,v,way)=>b('copper',...on(x,v,.4),1,3,1,way*90,0,way*lean)
  j('chart',0,14.5,-3.5)
  flat('bronze',0,0,0,13,1,11)
  flat('azure',0,-.3,.5,9,1,9)
  for(const s of sides)flat('gold',s*6.9,0,.4,1,1,12)
  for(const s of sides)flat('ink',s*5.3,5.8,1.5,1,3,3)
  j('reel',...on(0,5.8,1.2),'chart')
  flat('ivory',0,5.8,1.2,9,2,2)
  b('ivory',...on(0,5.8,1.2),8,2,2,0,45-lean)
  j('leg0',...on(-3.5,-3,.4),'chart')
  stroke(-2,-3,1)
  j('leg1',...on(0,-3.5,.4),'chart')
  flat('copper',0,-1,.4,1,1,5)
  j('leg2',...on(.5,1,.4),'chart')
  stroke(2,1,-1)
  j('arm',...on(0,3.6,2),'chart')
  flat('gold',0,3.6,2.7,13,1,1)
  for(const s of sides)flat('ink',s*6.9,3.6,1.7,1,2,2)
  j('pen',...on(-3,3.6,2),'arm')
  flat('enamel',-3,3.6,2.9,2,2,2)
  flat('ivory',-3,3.6,1.9,1,1,1)
  // Theodolite on the crown of the duct.
  j('scope',0,crown+1,duct)
  b('gold',0,crown+1.3,duct,5,1,4)
  for(const s of sides)b('ink',s*2.6,crown+2.8,duct,1,3,3)
  j('tube',0,top,duct,'scope')
  b('enamel',0,top,duct-1,3,3,8)
  b('gold',0,top,duct-5.6,4,4,2)
  b('bronze',0,top,duct+3.4,2,2,2)
  b('ivory',0,top,duct+4.8,3,3,1)
  for(const s of sides)b('gold',s*3.5,top,duct,1,2,2)
  j('lens',0,top,duct-6.1,'tube')
  b('jade',0,top,duct-6.4,2,2,1)
  j('beam',0,top,duct,'tube')
  b('star',0,top,duct-2.5,1,1,5)
  for(const {name,s} of vents){
   const i=+name.at(-1)
   j(name,s*7.6,1.8,-6+6.5*i,'lip'+(s+2)+i)
   b('jade',s*7.4,1.95,-6+6.5*i,2,1,4)
  }
 },
 clips:{
  // The cushion breathes, the rudders trim one after the other and the theodolite glances aside once.
  idle:[4,(q,u)=>{
   q.move('heart',0,.35-.35*cos(TAU*u),0)
   q.turn('heart',.7*bob(u),0,.9*(bob(u,.2)-bob(0,.2)))
   cushion(q,u,{cycles:2,lift:.3,puff:.2})
   for(const s of sides)q.turn('vane'+(s+2),0,7*(s>0?hump(u,.08,.42):-hump(u,.5,.9)))
   const look=hold(u,.3,.42,.66,.82)
   q.turn('scope',0,-38*look+4*hump(u,.4,.5))
   q.turn('tube',9*hold(u,.42,.5,.6,.7))
   q.turn('lamp',0,5*bob(u,0))
   slide(q,'pen',1.2*hold(u,.62,.68,.86,.94),0)
   q.turn('reel',-24*hump(u,.68,.92))
   spray(q,u,1)
  }],
  // Rudders lead, the hull answers a moment later and slides through the turn.
  walk:[2,(q,u)=>{
   q.move('heart',1.2*bob(u,-.3),.75,0)
   q.turn('heart',-2.6+.5*bob(u,.1,2),4.2*bob(u,-.17),3.8*bob(u,-.2))
   cushion(q,u,{cycles:3,lift:.35,puff:.35})
   for(const s of sides)q.turn('vane'+(s+2),0,-21*bob(u,s*.015))
   q.turn('lamp',0,8*bob(u,-.05))
   q.turn('scope',0,-6*bob(u,-.32))
   q.turn('tube',2.2+1.2*bob(u,-.1,2))
   slide(q,'pen',.35*bob(u,-.35),0)
   spray(q,u,1,2)
  }],
  // Two bearings, a long sighting with the beam out, then the plotter draws the route and winds the chart on.
  survey:[3,(q,u)=>{
   const first=hold(u,.05,.15,.21,.32),second=hold(u,.21,.34,.8,.94),sight=hold(u,.35,.41,.55,.61)
   const pull=sin(PI*clamp((u-.33)/.1))*(1-clamp((u-.33)/.1))
   q.move('heart',0,.25*hold(u,0,.12,.84,1),0)
   q.turn('heart',0,-4*first+5*second,-1.2*first+1.6*second)
   cushion(q,u,{cycles:3,lift:.3,puff:.2})
   for(const s of sides)q.turn('vane'+(s+2),0,12*hump(u,.02,.2)-18*hump(u,.2,.44)+12*hump(u,.78,.98))
   q.turn('scope',0,56*first-92*second-7*pull)
   q.turn('tube',10*first+18*hold(u,.3,.4,.6,.74))
   q.turn('lamp',0,10*first-12*second)
   const flash=1+.35*hump(u,.13,.22)+.45*sight
   q.size('lens',flash,flash,1)
   q.size('beam',1-.55*sight,1-.55*sight,1+2.2*sight)
   // Pen strokes: across, up the slope and across again.
   const go=(a,z)=>smooth((u-a)/(z-a)),away=1-go(.74,.82)
   const strokes=[go(.49,.56),go(.575,.645),go(.66,.73)],near=go(.38,.475),lift=go(.725,.75)
   const x=3*(strokes[0]+strokes[2]),v=-3+4*strokes[1]
   slide(q,'arm',0,(v-3.6)*near*away)
   slide(q,'pen',x*away,0,-.4*go(.465,.49)*(1-lift))
   const clear=1-go(.89,.95)
   strokes.forEach((k,i)=>{
    const g=k>0&&clear>0?Math.max(.05,k):1
    q.size('leg'+i,i===1?1:g,i===1?g:1,i===1?g:1)
    slide(q,'leg'+i,0,0,.42*clamp(k*8)*clear)
   })
   q.turn('reel',-360*go(.77,1))
   spray(q,u,1)
  }],
  hit:(q,u)=>{
   const k=recoil(u),late=recoil(clamp(u*1.25-.25))
   q.move('heart',-1.2*k,.4*hump(u,0,1),0)
   q.turn('heart',-1.5*k,3*k,5*k)
   cushion(q,u,{lift:.3,puff:.2})
   for(const [name,s] of lips)if(s)q.move(name,.4*k,s*-.5*k,0)
   for(const s of sides)q.turn('vane'+(s+2),0,-16*late)
   q.turn('scope',0,14*late)
   q.turn('tube',7*late)
   q.turn('lamp',0,-10*late)
   slide(q,'pen',1.4*hump(u,.1,1),0)
   spray(q,u)
  }
 },
 death:[2.4,'The fan stalls and the skirt loses its air on one flank first. The hull scrapes down, rocks once and settles with the theodolite hanging over its low side.',(p,u)=>{
  // The flank under the mast runs flat first. The other one keeps some air, so the hull rests with a list.
  const port=smooth((u-.1)/.24),star=smooth((u-.36)/.22),down=drop((u-.08)/.2)
  const knock=bounce(u,.45,.07)+.4*bounce(u,.6,.06)
  const sputter=shudder(u,.34,7)
  for(const [name,s,i] of lips){
   const k=s>0?port:s<0?star:(port+star)/2,far=s>0?1.6:s<0?.1:.9
   p.move(name,s*-.2*k,far*k+.18*sputter*((i%2)*2-1),0)
  }
  p.turn('heart',1.2*sputter-.6*knock,-7*smooth((u-.1)/.5),-12*port+6*star+1.6*bounce(u,.62,.09))
  p.move('heart',0,0,-2.4*(1-(1-clamp(u/.6))**2))
  p.turn('fan',0,0,540*2.4*.26*(1-(1-clamp(u/.62))**2.6)+9*bounce(u,.68,.08))
  for(const s of sides)p.turn('vane'+(s+2),0,(s>0?24:15)*smooth((u-.2-.06*s)/.3)+10*sputter)
  const sag=drop((u-.36)/.2)
  p.turn('scope',0,-78*smooth((u-.2)/.38))
  p.turn('tube',7*hump(u,.2,.4)-26*sag+9*bounce(u,.64,.07)+3*bounce(u,.76,.05))
  p.turn('lamp',-14*drop((u-.4)/.14)+4*bounce(u,.6,.06))
  // The plotter arm loses its brake and runs down the slope.
  const run=drop((u-.36)/.2)
  slide(p,'arm',0,-7.6*run+.9*bounce(u,.63,.07))
  slide(p,'pen',-1.6*smooth((u-.4)/.16),0)
  // The last air bursts out on the flank that fails first. Then the slivers stay dark inside their lips.
  vents.forEach(({name,s},i)=>{
   if(s<0)return
   const out=hump(u,.02+.02*i,.17+.02*i)
   p.move(name,2*out,-.8*smooth(out*3),0)
  })
  p.land(down)
  p.move('heart',0,.7*knock,0)
 }]
}
