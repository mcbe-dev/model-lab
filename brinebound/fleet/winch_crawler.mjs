import {wave,ramp,shudder,land,spin} from './moves.mjs'
// A salvage winch on four wheels. The jib slews on its mast and luffs on a foot pin, and the hook hangs from it on
// a rope of sliding segments.
export function model({start,joint,use,box,strut,porthole,roller,wheels,tag,sides,rad}){
 const p=start('winch_crawler','haul','A salvage winch on four wheels with a crane arm bolted to the cab. It trundles along the wreck line, lowers its hook over the side and reels up whatever it catches.',52,15.5,1.1,1.8,'#b85a30',.68,.24,true)
 use('body').pivot=[0,4,0]
 for(const z of [-6.5,7])box('iron',0,4,z,12,2,2)
 wheels(4,8,[-6.5,7],(x,y,z)=>roller(x,y,z,3))
 // The chassis rides on springs above the axles, so a load can lean it while the wheels stay put.
 joint('chassis',[0,5,0],'body')
 box('iron',0,5,.5,10,3,20)
 box('copper',0,6.5,.5,12,3,21)
 box('brass',0,8.5,.5,13,1,22)
 box('deck',0,8.75,.5,11,1,20)
 box('hazard',0,6,-11,13,3,2)
 box('hazard',0,6,11.75,13,3,1)
 box('plate',0,14.5,-5.5,11,11,8)
 box('enamel',0,21,-5.5,13,2,10)
 porthole(0,14.5,-9.5,4)
 box('copper',0,15.5,2,4,13,4)
 box('brass',0,22.5,2,5,1,5)
 for(const s of sides){box('enamel',s*4.5,13,8.25,1,8,7);box('brass',s*5,13,8.25,1,3,3)}
 joint('lead',[0,16,8.5],'chassis')
 strut('line',[0,16,8.5],[0,27.5,3.5],1)
 joint('wheel_drum',[0,13,8.25],'chassis')
 box('rope',0,13,8.25,8,6,3);box('rope',0,13,8.25,8,3,6)
 for(const a of [45,-45])box('rope',0,13,8.25,8,6,3,0,a,0,-.25)
 box('gilt',0,13,8.25,13,1,1)
 box('iron',6.25,14.5,8.25,1,4,1)
 box('timber',7.25,16,8.25,2,1,1)
 // The jib slews on the mast and luffs on its foot pin.
 {
  const up=22,[S,C]=[Math.sin(up*rad),Math.cos(up*rad)],on=(s,n=0)=>[24+s*S+n*C,2-s*C+n*S]
  const beam=(paint,s,n,w,h,d,x=0)=>{const [y,z]=on(s,n);box(paint,x,y,z,w,h,d,0,up)}
  joint('jib',[0,24,2],'chassis')
  box('brass',0,24.5,2,5,3,3)
  beam('copper',7,0,3,3,14)
  beam('copper',15.5,0,2,2,11)
  beam('hazard',12.5,0,4,4,2)
  for(const s of sides)beam('brass',21,0,1,3,5,s*1.5)
  for(const s of sides)box('brass',s*1,26.5,2,1,4,2)
  strut('line',[0,...on(1.5,4.25)],[0,...on(21,2.25)],1)
  const [hy,hz]=on(21.5)
  joint('wheel_sheave',[0,hy,hz],'jib')
  box('hub',0,hy,hz,1,4,4)
  joint('hang',[0,hy,hz-2],'jib')
  const n=5
  for(let i=0;i<n;i++){joint('rope'+i,[0,hy,hz-2],'hang');box('line',0,hy-2.5,hz-2,1,5,1)}
  joint('hook',[0,hy,hz-2],'hang')
  const y=hy-3,z=hz-2
  box('enamel',0,y-3,z,4,6,3)
  box('hazard',0,y-3,z,5,2,2)
  box('steel',0,y-7,z,2,2,2);box('steel',1,y-9,z,4,2,2);box('steel',3,y-7.5,z,2,3,2)
 }
 use('chassis')
 for(const s of sides){
  joint('stay_'+tag(s),[s*4,5,.25],'chassis')
  box('brass',s*4,5,.25,5,2,2)
  joint('pad_'+tag(s),[s*7,6,.25],'stay_'+tag(s))
  box('steel',s*7,5.5,.25,2,5,2)
  box('hazard',s*7,2.5,.25,3,1,4)
 }
 p.wheel=4
 p.note='The carriage rolls level on four separate wheels.'
}

export function idle(k){
 k('boom',t=>[0,12*wave(t),0])
 k('hook',t=>[0,0,4*wave(t-.2)])
 k('cable',t=>[0,0,4*wave(t-.2)])
}
export function walk(k){
 k('boom',t=>[0,0,0])
 k('hook',t=>[-6+2*wave(2*t),0,0])
 k('cable',t=>[-6+2*wave(2*t),0,0])
}
export function ritual(k,{drive}){
 const drop=t=>8*(ramp(t,.1,.4)-ramp(t,.55,.9))
 k('boom',t=>[-8*drive(t),0,0])
 spin(k,'wheel_drum',[1,0,0],t=>-120*drop(t))
 k('hook',t=>[0,-drop(t),0],'position')
 k('hook',t=>[0,30*Math.sin(Math.PI*ramp(t,.4,.55)),0])
 k('cable',t=>[1,1+drop(t)/6,1],'scale')
}
export function hit(k){
 k('hook',t=>[16*Math.sin(Math.PI*t),0,0])
 k('cable',t=>[16*Math.sin(Math.PI*t),0,0])
}
export const death=[2.2,'The death clip lets the hook drop to the floor, sags the crane arm and tips the crawler over onto its side.',(k,p)=>{
 const drop=t=>12*ramp(t,.05,.35)
 k('hook',t=>[0,-drop(t),0],'position')
 k('cable',t=>[1,1+drop(t)/6,1],'scale')
 spin(k,'wheel_drum',[1,0,0],t=>-120*drop(t))
 k('boom',t=>[-16*ramp(t,.2,.6),0,0])
 k('body',t=>[3*shudder(t,.3,5),0,-70*land(t,.4,.75,.88)])
 k('body',t=>[0,0,0],'position')
},.7]
