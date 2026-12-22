import {ramp,shudder,lift,legs} from './curves.mjs'

export function model({start,joint,box,eyes,sides,rad}){
 start('compass_starfish','point','A five-armed starfish carries a brass compass on its back. It creeps along on curling arm tips, and at rest the needle swings a full circle before it settles north.',36,3,.9,.4,'#d83356',.6,.5,true)
 box('rose',0,2,0,8,4,8)
 box('rose',0,2,0,8,4,8,0,0,45)
 box('pearl',0,4.5,1,5,1,5)
 for(const s of sides){
  box('bronze',s*3,5,1,1,2,7)
  box('bronze',0,5,1+s*3,5,2,1)
  box('dark',s*1.6,4.8,1,1,1,1)
 }
 box('rose',0,4.8,-.6,1,1,1)
 box('dark',0,4.8,2.6,1,1,1)
 joint('needle',[0,5.5,1],'body',[0,4,0],[0,360,0])
 box('rose',0,5.6,0,1,1,2)
 box('foam',0,5.6,2,1,1,2)
 eyes(1.5,4.3,-3.2,'body')
 for(let i=0;i<5;i++){
  const a=i*72+36,x=Math.sin(a*rad),z=Math.cos(a*rad)
  joint('stride'+i,[3.5*x,2,3.5*z],'body',[-z*4,0,x*4],[-z*14,0,x*14],i*.2)
  box('rose',6.5*x,1.5,6.5*z,4,3,6,0,0,a)
  box('rose',10.5*x,1,10.5*z,3,2,3,0,0,a)
  box('blush',12.5*x,.5,12.5*z,2,1,2,0,0,a)
  box('pearl',6*x,3.1,6*z,1,1,1,0,0,a)
  box('pearl',9.6*x,2.1,9.6*z,1,1,1,0,0,a)
 }
}
export const death=[2,'The death clip spins the needle down to a stop, curls the arm tips up in a last twitch and lets them settle flat.',(k,p)=>{
 k('needle',t=>[0,250*ramp(t,0,.7),0])
 k('body',t=>[0,.8*Math.sin(Math.PI*ramp(t,0,.3)),0],'position')
 k('body',t=>[2*shudder(t),0,0])
 legs(p,(n,pivot)=>{const i=+n.slice(6);k(n,t=>lift(pivot,30*Math.sin(Math.PI*ramp(t,.05+i*.04,.6+i*.04))))})
},.6]
