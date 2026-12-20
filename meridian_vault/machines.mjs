// The vault machines: six self-running appliances in the mold of Cinder Foundry's Ember Rotor.
// Each is a brass and ink case with one glowing starlight window for a face, navy enamel
// guards with ivory rivets, ink-banded ivory blades and one part that spins.
import {TAU,clamp,smooth,hump,hold,sides,stride,recoil} from './kit.mjs'
const {sin,cos,PI,max,min,abs}=Math

// Starmotes fall from a machine and shrink away, one after another.
function motes(q,u,names,{cycles=1,fall=9,drift=[0,0]}){
 names.forEach((name,i)=>{
  const t=(u*cycles+i/names.length)%1,k=1-t
  q.move(name,drift[0]*t,-fall*t,drift[1]*t)
  q.size(name,k,k,k)
 })
}
const bob=(u,phase=0,cycles=1)=>sin(TAU*(cycles*u+phase))
const lumenMotes=['mote0','mote1','mote2'],lifterMotes=['mote0','mote1'],skiffMotes=['mote0','mote1','mote2']

export const gaits={
 lumen_rotor:{
  idle:[2,(q,u)=>{
   q.move('heart',0,1.2*bob(u))
   q.turn('heart',2*bob(u,.2),5*bob(u,.1),2*bob(u,.35))
   q.turn('rotor',0,1080*u)
   for(const s of sides)q.turn('pod'+(s+2),4*bob(u,.3))
   motes(q,u,lumenMotes,{cycles:2})
  }],
  walk:[1,(q,u)=>{
   q.move('heart',0,.7*bob(u,0,2))
   q.turn('heart',-14,0,3*bob(u))
   q.turn('rotor',0,720*u)
   for(const s of sides)q.turn('pod'+(s+2),14)
   motes(q,u,lumenMotes,{cycles:2,fall:7,drift:[0,7]})
  }],
  beacon:[2.4,(q,u)=>{
   const dip=hold(u,0,.16,.24,.38),lift=hold(u,.26,.4,.72,1)
   q.move('heart',0,-3*dip+6*lift)
   q.turn('heart',6*dip,360*smooth((u-.26)/.6))
   q.turn('rotor',0,1440*u)
   for(const s of sides)q.turn('pod'+(s+2),-80*lift)
   q.size('lamp',1+.6*lift,1+.6*lift,1+.6*lift)
   motes(q,u,lumenMotes,{cycles:4,fall:9+4*lift})
  }],
  hit:(q,u)=>{
   const k=recoil(u)
   q.turn('heart',12*k,0,16*k)
   q.turn('rotor',0,360*u)
   motes(q,u,lumenMotes,{cycles:1})
  }
 },
 ledger_lifter:{
  idle:[2,(q,u)=>{
   q.move('heart',0,1.1*bob(u))
   q.turn('heart',1.5*bob(u,.25),3*bob(u,.1),1.5*bob(u,.4))
   q.turn('rotor_front',0,1080*u)
   q.turn('rotor_rear',0,-1080*u)
   q.turn('crate',3*bob(u,.45),0,4*bob(u,.6))
   motes(q,u,lifterMotes,{cycles:2,fall:6})
  }],
  walk:[1,(q,u)=>{
   q.move('heart',0,.6*bob(u,0,2))
   q.turn('heart',-10,0,2.5*bob(u))
   q.turn('rotor_front',0,720*u)
   q.turn('rotor_rear',0,-720*u)
   q.turn('crate',14+3*bob(u,.3,2),0,3*bob(u,.5))
   motes(q,u,lifterMotes,{cycles:2,fall:5,drift:[0,6]})
  }],
  winch:[3,(q,u)=>{
   const lower=hold(u,.08,.34,.6,.86),swing=hump(u,.34,.62)
   q.move('heart',0,1.5*hold(u,.5,.62,.74,.9))
   q.turn('heart',3*lower)
   q.turn('rotor_front',0,1440*u)
   q.turn('rotor_rear',0,-1440*u)
   q.move('crate',0,-5*lower,0)
   q.turn('crate',-4*swing*bob(u,0,6),0,6*swing*bob(u,.2,3))
   q.size('rope',1,1+5/3*lower,1)
   q.move('lid',0,0,-2*hold(u,.36,.44,.56,.64))
   motes(q,u,lifterMotes,{cycles:3,fall:6})
  }],
  hit:(q,u)=>{
   const k=recoil(u)
   q.turn('heart',10*k,0,12*k)
   q.turn('rotor_front',0,360*u)
   q.turn('rotor_rear',0,-360*u)
   q.turn('crate',-20*k,0,-14*k)
   motes(q,u,lifterMotes,{cycles:1,fall:6})
  }
 },
 catalog_cart:{
  idle:[3,(q,u)=>{
   const hum=hump(u,.55,.8)
   q.move('heart',0,.15*bob(u,0,6)*hum)
   q.turn('heart',0,0,.8*bob(u,0,6)*hum)
   q.turn('lamp',0,0,6*bob(u,.2))
   q.move('drawer',0,0,.6*hump(u,.2,.4))
  }],
  walk:[1,(q,u)=>{
   // Wheels of radius three roll the cart forward without any bob.
   for(const s of sides)for(const a of sides)q.turn('wheel'+(s+2)+(a+2),-720*u)
   q.turn('lamp',-6+4*bob(u,0,2),0,3*bob(u))
   q.turn('heart',-1)
  }],
  file:[2.8,(q,u)=>{
   const out=hold(u,.06,.26,.7,.9),card=hold(u,.24,.38,.56,.7)
   q.move('drawer',0,0,5*out)
   q.move('card',0,3*card,0)
   q.turn('card',0,0,8*sin(TAU*3*u)*card)
   q.turn('heart',-2*out,0,1.5*sin(TAU*4*u)*hump(u,.24,.7))
   q.turn('lamp',12*card,0,10*sin(TAU*2*u)*card)
   q.size('bulb',1+.4*card,1+.4*card,1+.4*card)
  }],
  hit:(q,u)=>{
   const k=recoil(u)
   q.turn('heart',4*k,0,6*k)
   q.move('heart',0,.6*k,0)
   q.turn('lamp',-24*k,0,18*k)
   q.move('drawer',0,0,1.6*k)
  }
 },
 clock_hopper:{
  idle:[3,(q,u)=>{
   const settle=.4*(1-cos(TAU*u))
   q.move('heart',0,-settle,0)
   q.move('foot',0,settle,0)
   q.size('piston',1,1-settle/9,1)
   q.turn('heart',0,4*bob(u,.1),1.2*bob(u,.3))
   q.turn('hands',0,0,-360*u)
   q.turn('pendulum',0,0,12*bob(u,0,3))
  }],
  walk:[.8,(q,u)=>{
   // One hop per loop: crouch, spring up the piston, land and absorb.
   const crouch=hump(u,0,.18)+hump(u,.82,1),air=sin(PI*clamp((u-.16)/.56)),h=8*air
   q.move('heart',0,h-1.2*crouch,0)
   q.move('foot',0,-h+1.2*crouch+1.4*air,0)
   q.size('piston',1,1+(h-1.2*crouch-1.4*air)/9,1)
   q.turn('heart',-6*air+3*crouch)
   q.turn('foot',8*air)
   q.turn('hands',0,0,-360*u)
   q.turn('pendulum',0,0,16*bob(u,.1))
  }],
  chime:[2.4,(q,u)=>{
   let h=0
   for(const at of [.12,.42,.72])h=max(h,4*sin(PI*clamp((u-at)/.22)))
   const ring=hold(u,.1,.18,.88,.98)
   q.move('heart',0,h,0)
   q.move('foot',0,-h,0)
   q.size('piston',1,1+h/9,1)
   q.turn('heart',0,0,3*sin(TAU*6*u)*ring)
   q.turn('hands',0,0,-1080*smooth(u))
   q.turn('pendulum',0,0,30*sin(TAU*6*u)*ring)
   q.size('bell',1+.25*ring*abs(sin(TAU*6*u)),1,1+.25*ring*abs(sin(TAU*6*u)))
  }],
  hit:(q,u)=>{
   const k=recoil(u)
   q.turn('heart',8*k,0,6*k)
   q.turn('hands',0,0,-90*u)
   q.turn('pendulum',0,0,-30*k)
  }
 },
 chart_skiff:{
  idle:[2,(q,u)=>{
   q.move('heart',0,.9*bob(u))
   q.turn('heart',1.5*bob(u,.25),0,2*bob(u,.5))
   q.turn('fan',0,0,720*u)
   motes(q,u,skiffMotes,{cycles:2,fall:4})
  }],
  walk:[1,(q,u)=>{
   q.move('heart',0,.5*bob(u,0,2))
   q.turn('heart',3,0,2*bob(u))
   q.turn('fan',0,0,1080*u)
   motes(q,u,skiffMotes,{cycles:2,fall:3,drift:[0,8]})
  }],
  survey:[3,(q,u)=>{
   const turn=smooth((u-.1)/.7),lean=hump(u,.1,.8)
   q.turn('heart',2*lean,360*turn,-8*lean)
   q.move('heart',0,1.5*lean,0)
   q.turn('fan',0,0,1440*u)
   q.turn('chart',0,40*sin(TAU*u)*lean)
   q.turn('lamp',-20*lean,0,0)
   motes(q,u,skiffMotes,{cycles:3,fall:4})
  }],
  hit:(q,u)=>{
   const k=recoil(u)
   q.turn('heart',-8*k,0,14*k)
   q.turn('fan',0,0,360*u)
   q.turn('lamp',18*k)
   motes(q,u,skiffMotes,{cycles:1,fall:4})
  }
 },
 dome_walker:{
  idle:[3,(q,u)=>{
   q.move('heart',0,-.2*(1-cos(TAU*u)),0)
   for(const s of sides)q.move('leg'+(s+2),0,.2*(1-cos(TAU*u)),0)
   q.turn('dome',0,360*u)
   q.turn('scope',6*bob(u,.2))
  }],
  walk:[1.2,(q,u)=>{
   stride(q,u,[['leg1',0],['leg3',PI]],{swing:24,length:15,lift:1.2})
   q.turn('heart',0,4*bob(u),3*bob(u))
   q.turn('dome',0,360*u)
   q.turn('scope',-4+3*bob(u,.2,2))
  }],
  sight:[3,(q,u)=>{
   const raise=hold(u,.08,.28,.76,.94),sweep=hold(u,.22,.34,.66,.8)
   q.move('heart',0,-1.4*raise,0)
   for(const s of sides)q.move('leg'+(s+2),0,1.4*raise,0)
   q.turn('dome',0,720*smooth(u))
   q.turn('scope',32*raise+6*sin(TAU*4*u)*sweep)
   q.move('scope',0,1.5*raise,0)
  }],
  hit:(q,u)=>{
   const k=recoil(u)
   q.turn('heart',8*k,0,-8*k)
   q.turn('dome',0,120*u)
   q.turn('scope',-20*k)
  }
 }
}

// Death clips use the shared poser from death.mjs: turn, move and land.
const drop=t=>clamp(t)**2
const bounce=(u,at,width)=>max(0,1-abs(u-at)/width)**2
const shudder=(u,until,cycles,phase=0)=>sin(TAU*cycles*u+phase)*(1-smooth(u/until))
// Starmotes return inside the case so the falling body, not a mote, meets the floor.
const tuck=(p,names,y)=>names.forEach(n=>p.move(n,0,y,0))
export const deaths={
 lumen_rotor:[2,'The rotor sputters and slows. The lantern drops, tips onto its side and its window dims to a glow.',(p,u)=>{
  const fall=drop(u/.45),tip=smooth((u-.4)/.22),rock=sin(TAU*5*u)*bounce(u,.68,.16)
  tuck(p,lumenMotes,12)
  p.turn('heart',10*hold(u,0,.15,.25,.42),40*fall,-56*tip+4*rock)
  p.turn('rotor',0,720*(1-(1-min(1,u/.42))**2))
  for(const s of sides)p.turn('pod'+(s+2),-20*tip)
  p.land(fall)
 }],
 ledger_lifter:[2.2,'Both rotors stall. The lifter reels its crate in and settles nose down on the floor.',(p,u)=>{
  const fall=drop(u/.5),tip=smooth((u-.42)/.24),rock=sin(TAU*4*u)*bounce(u,.7,.14)
  tuck(p,lifterMotes,10)
  p.move('crate',0,8*smooth(u/.4),0)
  p.turn('crate',0,0,-10*tip)
  p.turn('heart',-18*tip+3*rock,24*fall,-10*tip)
  p.turn('rotor_front',0,540*(1-(1-min(1,u/.5))**2))
  p.turn('rotor_rear',0,-540*(1-(1-min(1,u/.5))**2))
  p.land(fall)
 }],
 catalog_cart:[2,'The lamp flickers out. The cart jolts, the drawer slides open and it tips over onto its side.',(p,u)=>{
  const jolt=hold(u,0,.1,.16,.3),tip=drop((u-.22)/.34)
  p.turn('heart',4*jolt,0,84*tip-4*bounce(u,.62,.07)+3*shudder(u,.3,3))
  p.move('drawer',0,0,4*smooth((u-.2)/.3))
  p.turn('lamp',-20*jolt+30*tip)
  for(const s of sides)for(const a of sides)p.turn('wheel'+(s+2)+(a+2),-180*smooth(u/.8)*(s<0?1:.4))
  p.land()
 }],
 clock_hopper:[2.2,'The hands race and stop. The piston buckles and the clock falls flat on its back with the bell still.',(p,u)=>{
  const buckle=hold(u,0,.12,.2,.34),fall=drop((u-.24)/.36)
  p.turn('hands',0,0,-720*smooth(u/.5))
  p.turn('pendulum',0,0,24*shudder(u,.7,3))
  p.turn('heart',-8*buckle-84*fall+4*bounce(u,.64,.07))
  p.turn('foot',30*fall)
  p.land()
 }],
 chart_skiff:[2,'The fan winds down. The skiff loses its lift, drops onto its keel and lists to one side.',(p,u)=>{
  const fall=drop(u/.4),list=smooth((u-.36)/.3)
  tuck(p,skiffMotes,5)
  p.turn('heart',-6*hold(u,0,.12,.2,.36)+2*bounce(u,.44,.1),0,14*list-3*bounce(u,.72,.1))
  p.turn('fan',0,0,720*(1-(1-min(1,u/.6))**2))
  p.turn('lamp',24*list)
  p.land(fall)
 }],
 dome_walker:[2.4,'The dome grinds to a halt. Both legs fold and the observatory sits down hard, the scope dropping last.',(p,u)=>{
  const shake=shudder(u,.3,3),fold=drop((u-.18)/.36),droop=smooth((u-.55)/.3)
  p.turn('dome',0,160*smooth(u/.6))
  p.turn('heart',4*shake-10*fold+3*bounce(u,.58,.07),0,6*fold)
  for(const s of sides)p.turn('leg'+(s+2),70*fold,0,-s*24*fold)
  p.turn('scope',-30*droop)
  p.land()
 }]
}

export function machines({make,tag}){
 {
  const {j,b}=make('lumen_rotor','beacon','A flying starlight lantern that patrols the high stacks. It hums over a clear aisle and drops motes where a lamp has gone out.',52,20,1.1,1.6,.62,.26)
  b('ink',0,20,0,14,12,13)
  b('window',0,20,-7,15,14,3)
  b('enamel',0,20,7,11,9,2)
  b('bronze',0,13,0,9,2,9)
  b('gold',0,11.5,0,5,1,5)
  b('bronze',0,27,0,9,2,9)
  j('lamp',0,28,0)
  b('jade',0,29,0,3,2,3)
  for(const s of sides){
   j('pod'+(s+2),s*7,20,1)
   b('enamel',s*9.5,20,1,5,8,9)
   b('bronze',s*12.5,20,1,1,5,6)
   b('gold',s*13.5,20,1,1,3,4)
   b('ivory',s*9.5,24.5,1,3,1,5)
  }
  j('rotor',0,31,0)
  b('bronze',0,31,0,8,2,8)
  b('gold',0,33,0,4,2,4)
  // Each enamel root sleeves the inner end of its blade, so only the banded tip shows.
  for(const s of sides){
   b('enamel',s*8,31.5,0,8,2,5)
   b('blade',s*16.5,31.5,0,11,1,4)
   b('enamel',0,31.5,s*8,5,2,8)
   b('blade',0,31.5,s*16.5,4,1,11)
  }
  lumenMotes.forEach((name,i)=>{
   j(name,0,9,0)
   b(i?'jade':'star',0,9,0,3-i,3-i,3-i)
  })
  tag('lumen_rotor',['#2b243b','#16c7aa'])
 }
 {
  const {j,b}=make('ledger_lifter','winch','Two rotors with an ink case between them. It winches crates of ledgers up to the top shelves and never shelves one upside down.',60,24,1.3,2,.7,.24)
  b('ink',0,24,1,12,10,22)
  b('window',0,24,-10.5,13,12,3)
  b('enamel',0,29.5,1,10,1,18)
  b('blade',0,19,1,13,1,18)
  b('enamel',0,24,12.5,10,8,2)
  for(const s of sides){
   b('gold',s*6.5,24,3,1,6,10)
   b('bronze',s*6.8,24,-6.5,2,4,3)
  }
  b('bronze',0,30,-6,3,2,3)
  b('bronze',0,31.5,8,3,5,3)
  for(const [name,y,z,reach] of [['rotor_front',31,-6,0],['rotor_rear',34,8,1]]){
   j(name,0,y,z)
   b('bronze',0,y,z,6,2,6)
   b('gold',0,y+1.5,z,3,1,3)
   for(const s of sides){
    b('enamel',s*(5+reach),y+.5,z,5+2*reach,2,4)
    b('blade',s*(7.5+4*reach),y+.5,z,8+4*reach,1,3)
   }
  }
  j('rope',0,19,1)
  b('ivory',0,17.5,1,1,3,1)
  j('crate',0,16,1)
  b('bronze',0,12,1,9,6,7)
  b('ivory',0,15.5,1,8,1,6)
  for(const s of sides)b('vermillion',s*2,12,-2.5,2,4,1)
  b('robe',0,12,-2.6,1,4,1)
  j('lid',0,16,1,'crate')
  b('gold',0,16.5,1,10,1,8)
  lifterMotes.forEach((name,i)=>{
   j(name,0,9,1)
   b(i?'jade':'star',0,9,1,2,2,2)
  })
  tag('ledger_lifter',['#1e192e','#e2a95a'])
 }
 {
  const {j,b}=make('catalog_cart','file','A rolling card catalog with a reading lamp for a face. It files returned cards by itself and rolls to whoever needs one.',44,12,1,1.3,.6,.22)
  b('ink',0,7,0,10,2,14)
  b('bronze',0,13,0,12,10,16)
  b('window',0,13.5,-8,10,8,3)
  for(const s of sides)for(const z of [-4,1,6]){
   b('wax',s*6.2,15,z,1,3,4)
   b('gold',s*6.6,15,z,1,1,2)
  }
  for(const s of sides)b('enamel',s*6.4,10,1,1,3,14)
  b('enamel',0,18.5,0,13,1,17)
  b('gold',0,19.5,0,10,1,13)
  j('lamp',0,20,5)
  b('gold',0,22,5,1,4,1)
  b('gold',0,24.5,4,1,1,3)
  j('bulb',0,24,2.5,'lamp')
  b('jade',0,23.5,2.5,2,2,2)
  j('drawer',0,14,8)
  b('ivory',0,14,8.5,6,4,3)
  b('gold',0,14,10.2,2,1,1)
  j('card',0,16,8.5,'drawer')
  b('wax',0,15.5,8.5,4,3,1)
  for(const s of sides)for(const a of sides){
   const x=s*6.5,z=a*5
   j('wheel'+(s+2)+(a+2),x,3,z)
   b('ink',x,3,z,2,4,6)
   b('ink',x,3,z,2,6,4)
   b('gold',x+s*.5,3,z,2,2,2)
  }
  tag('catalog_cart',['#98643e','#4df4ce'])
 }
 {
  const {j,b}=make('clock_hopper','chime','A longcase clock that hops on one brass piston. It keeps the reading room on time and rings the hour by bouncing on the spot.',52,20,.8,2,.56,.2)
  b('bronze',0,20,0,10,16,8)
  b('window',0,24,-4.5,9,9,2)
  b('ink',0,16,-4.2,6,5,1)
  b('gold',0,13,0,11,2,9)
  b('enamel',0,29,0,12,2,10)
  for(const s of sides)b('enamel',s*5.5,20,0,1,14,6)
  b('gold',0,31,0,8,2,6)
  j('bell',0,33,0)
  b('jade',0,33,0,3,2,3)
  b('gold',0,34.5,0,1,1,1)
  j('hands',0,24.5,-6.2)
  b('gold',0,26,-6.2,1,4,1)
  b('ivory',1,24.5,-6.2,3,1,1)
  j('pendulum',0,18.5,-4.9)
  b('gold',0,16.5,-4.9,1,4,1)
  b('star',0,14.5,-4.9,2,2,1)
  j('piston',0,12,0)
  b('ink',0,7.5,0,3,9,3)
  b('bronze',0,10.5,0,5,3,5)
  j('foot',0,3,0)
  b('bronze',0,1.5,0,10,3,10)
  b('blade',0,3.5,0,8,1,8)
  tag('clock_hopper',['#98643e','#9effdf'])
 }
 {
  const {j,b}=make('chart_skiff','survey','A hover raft with a stern fan and a chart table on deck. It drifts along the map galleries and turns slowly to take its bearings.',52,8,1.2,1.2,.7,.26)
  b('bronze',0,7,0,14,4,20)
  b('ink',0,4.5,0,10,1,16)
  b('ivory',0,9.5,1,12,1,18)
  for(const s of sides)b('gold',s*7,10.5,0,1,1,18)
  b('ink',0,13.5,-5,10,7,6)
  b('window',0,13.5,-8.5,9,7,2)
  b('enamel',0,17.5,-5,11,1,7)
  j('lamp',0,18,-5)
  b('gold',0,19,-5,1,2,1)
  b('jade',0,20.5,-5,2,2,2)
  j('chart',0,10,4)
  b('gold',0,11,4,1,2,1)
  b('wax',0,12.5,4,7,1,5)
  b('azure',0,13.5,4,1,1,4)
  // A round guard of eight enamel segments around the stern fan.
  for(let i=0;i<8;i++){
   const a=i*PI/4
   b('enamel',8.5*sin(a),12+8.5*cos(a),12.5,7,2,2,-i*45)
  }
  b('ink',0,12,10.5,4,4,1)
  j('fan',0,12,11.2)
  b('enamel',0,12,11.2,5,5,2)
  b('gold',0,12,10,3,3,1)
  b('blade',0,16,11.2,2,7,1)
  b('blade',0,8,11.2,2,7,1)
  b('blade',4,12,11.2,7,2,1)
  b('blade',-4,12,11.2,7,2,1)
  skiffMotes.forEach((name,i)=>{
   const z=-5+i*5
   j(name,0,3,z)
   b(i===1?'star':'jade',0,3,z,2,1,2)
  })
  tag('chart_skiff',['#bf904e','#243249'])
 }
 {
  const {j,b}=make('dome_walker','sight','A small observatory on two brass piston legs. It walks to the open skylights and turns its dome to look for the evening star.',56,22,1.1,2.2,.58,.2)
  b('ink',0,22,0,14,8,14)
  b('window',0,22,-7.5,10,7,2)
  b('blade',0,17.5,0,15,1,15)
  b('enamel',0,26.5,0,15,1,15)
  for(const s of sides)b('gold',s*7.2,22,0,1,4,6)
  j('dome',0,27,0)
  b('bronze',0,29,0,14,4,14)
  b('bronze',0,32,0,10,2,10)
  b('gold',0,33.5,0,6,1,6)
  b('jade',0,29.5,-7.2,2,3,1)
  j('scope',0,30,-3,'dome')
  b('gold',0,31,-7,3,3,8)
  b('ink',0,31,-11.5,4,4,1)
  b('star',0,31,-12.2,2,2,1)
  for(const s of sides){
   const x=s*5
   j('leg'+(s+2),x,18,0)
   b('bronze',x,14,0,3,6,3)
   b('ink',x,9,0,2,10,2)
   b('gold',x,3.5,0,4,1,4)
   b('bronze',x,1.5,-1,5,3,7)
  }
  tag('dome_walker',['#2b243b','#bf904e'])
 }
}
