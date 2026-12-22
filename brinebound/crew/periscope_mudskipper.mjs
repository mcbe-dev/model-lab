import {ramp,fade,shudder,land,legs,beat} from './curves.mjs'

export function model({start,joint,use,box,eyes,tag,sides}){
 start('periscope_mudskipper','hop','A mudskipper peers over the tide pool through bronze-rimmed eyes like twin periscopes. It crawls on its stout fins and springs into a little hop with its tail.',34,3,.5,.5,'#509b7d',.55,.3,true)
 box('reef',0,3,0,5,4,9)
 box('pearl',0,1.4,-.5,4,1,8,0,0,0,.2)
 box('reef',0,3.5,-5.5,5,4,3)
 box('dark',0,2.4,-7.1,3,1,1)
 for(const [x,z] of [[-2,-2],[1.5,0],[-1,2.5],[2,3]])box('gold',x,5.1,z,1,1,1)
 for(const s of sides){
  box('bronze',s*1.5,6,-5,2,2,2)
  joint('blink_'+tag(s),[s*1.5,7.4,-5.4],'body')
  box('dark',s*1.5,7.4,-5.4,1,1,1)
  box('shine',s*1.5,7.4,-6.2,1,1,1)
  use('body')
 }
 joint('fin',[0,5,-1],'body',[0,0,4],[-24,0,0],.15)
 box('blush',0,6.5,1,1,3,6)
 for(const s of sides){
  joint('stride_'+tag(s),[s*2.5,2.5,-3],'body',[18,0,0],[0,0,0],s<0?0:.5)
  box('reef',s*3.5,1.2,-3.5,2,2,3)
  box('blush',s*4.5,.5,-3.5,1,1,3)
  use('body')
 }
 joint('tail',[0,3,4.5],'body',[0,20,0],[24,0,0],.2)
 box('reef',0,3,6.5,3,3,4)
 box('blush',0,3,9.5,1,4,3)
}
// The signature motion overrides only the tracks it names.
export const ritual=(k,{drive})=>{
 const jump=t=>Math.sin(Math.PI*ramp(t,.32,.58))
 k('body',t=>[0,5*jump(t)-.8*Math.sin(Math.PI*ramp(t,.18,.32))-.6*Math.sin(Math.PI*ramp(t,.58,.72)),0],'position')
 k('body',t=>[-14*jump(t)*fade(t,.45,.58)+6*Math.sin(Math.PI*ramp(t,.55,.75)),0,0])
 k('tail',t=>[30*Math.sin(Math.PI*ramp(t,.2,.4)),14*beat(t,2)*drive(t),0])
 for(const s of ['l','r'])k('stride_'+s,t=>[-30*jump(t),0,0])
}
export const death=[2,'The death clip gives one weak hop, flips the mudskipper onto its side and lets the fins and tail go still.',(k,p)=>{
 k('body',t=>[0,2*Math.sin(Math.PI*ramp(t,.05,.3)),0],'position')
 k('body',t=>[4*shudder(t,.4,6),0,-82*land(t,.3,.7)])
 legs(p,n=>k(n,t=>[20*shudder(t,.5,4),0,0]))
 k('tail',t=>[0,30*shudder(t,.6,3),0])
 k('fin',t=>[0,0,-20*ramp(t,.4,.85)])
 for(const s of ['l','r'])k('blink_'+s,t=>[1,+(1-.9*ramp(t,.6,.75)).toFixed(3),1],'scale')
},.6]
