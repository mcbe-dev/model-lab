import {ramp,shudder,land} from './curves.mjs'

export function model({start,joint,box,eyes,sides}){
 start('pearl_clam','reveal','A giant clam hops along the seabed on its hinge. Two shy eyes peek through the gap in the shell, and when the lid lifts a lustrous pearl rests on the pink mantle.',40,5,1.1,.7,'#509b7d',.5,.38,true)
 box('reef',0,.5,0,18,1,14)
 for(const s of sides){
  box('reef',0,3,s*6.5,18,4,1)
  box('reef',s*8.5,3,0,1,4,12)
 }
 for(const x of [-6,-2,2,6])box('reef',x,2.5,-7.3,3,3,1)
 box('pink',0,2.5,0,16,3,12)
 eyes(3,5.5,-6.9,'body')
 joint('pearl',[0,6,-1],'body',[0,0,0],[0,0,0],0,[0,1.5,0])
 box('pearl',0,6,-1,4,4,4)
 box('shine',1,7.5,-3.2,1,1,1)
 joint('lid',[0,5,7],'body',[0,0,0],[68,0,0])
 box('reef',0,9.5,0,18,1,14)
 for(const s of sides){
  box('reef',0,7.5,s*6.5,18,3,1)
  box('reef',s*8.5,7.5,0,1,3,12)
 }
 box('reef',0,10.5,0,14,1,10)
 for(const x of [-6,-2,2,6]){
  box('reef',x,10.3,0,2,2,15)
  box('reef',x,7.5,-7.3,3,3,1)
 }
}
export const death=[2,'The death clip snaps the shell shut, closes the eyes, lets the lid fall wide open and rolls the pearl out onto the seabed.',(k,p)=>{
 k('lid',t=>[(t<.25?25*Math.sin(Math.PI*ramp(t,0,.25)):0)+105*land(t,.35,.75),0,0])
 k('body',t=>[0,0,0],'position')
 k('body',t=>[0,0,4*shudder(t,.35,6)])
 for(const s of ['l','r'])k('blink_'+s,t=>[1,+(1-.9*ramp(t,.2,.35)).toFixed(3),1],'scale')
 k('pearl',t=>[0,1.6*Math.sin(Math.PI*ramp(t,.5,.75))-4*ramp(t,.65,.9),-11*ramp(t,.5,.9)],'position')
 k('pearl',t=>[-360*ramp(t,.5,.9),0,0])
},.5]
