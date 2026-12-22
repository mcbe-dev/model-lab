import {mul,ramp,shudder,land} from './curves.mjs'

export function model({start,joint,box,port,sides,rad}){
 start('tide_mine','arm','A drifting mine watches the channel through a barred lens. Eight copper plungers extend as the central wheel winds up.',39,16,1,1.55,'#287977')
 box('reef',0,16,0,17,12,13)
 box('reef',0,16,0,12,17,12)
 box('reef',0,16,0,13,13,17)
 for(const s of sides)for(const t of sides)box('bronze',s*5,16+t*5,-8.5,2,2,2)
 joint('wheel',[0,16,-9],'body',[0,0,8],[0,0,90])
 port(0,16,-9,5)
 for(let i=0;i<8;i++){
  const a=i*45,x=Math.sin(a*rad),y=Math.cos(a*rad)
  joint('pin'+i,[x*8,16+y*8,0],'body',[0,0,4],[0,0,0],i*.125)
  box('dark',x*10,16+y*10,0,3,6,3,-a)
  box('bronze',x*12,16+y*12,0,4,3,4,-a)
  box('gold',x*13.5,16+y*13.5,0,3,1,3,-a)
 }
}
export const death=[2,'The death clip spins the wheel down, retracts the plungers one by one and drops the mine to the seabed with a tilt.',(k,p)=>{
 k('wheel',t=>[0,0,300*ramp(t,0,.6)])
 k('body',t=>[0,.6*shudder(t,.45,11)-4.6*land(t,.45,.72,.85),0],'position')
 k('body',t=>[3*shudder(t,.45,9)+14*ramp(t,.5,.9),10*ramp(t,.45,.95),-8*shudder(t,.45,8)-22*land(t,.55,.9)])
 for(let i=0;i<8;i++){
  const a=i*Math.PI/4,d=.05*((i*3)%8)
  k('pin'+i,t=>mul([Math.sin(a),Math.cos(a),0],-5.5*ramp(t,.05+d,.3+d)),'position')
 }
},0.85]
