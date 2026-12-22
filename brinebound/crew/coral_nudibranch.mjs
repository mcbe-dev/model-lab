import {ramp,fade,beat} from './curves.mjs'

export function model({start,joint,use,box,eyes,tag,sides}){
 start('coral_nudibranch','ripple','A sea slug as bright as a reef flag glides over the hull. Rows of soft gold and coral tufts cover its back and ripple in a wave from head to tail.',34,2,.5,.4,'#f95266',.55,.34,true)
 box('blush',0,1.5,0,5,3,8)
 box('pearl',0,.5,0,6,1,9,0,0,0,.1)
 eyes(1.5,2.5,-4.6,'body')
 for(const s of sides){
  joint('horn_'+tag(s),[s*1.2,3,-3],'body',[4,0,3*s],[-14,0,8*s],.1+s*.05)
  box('gold',s*1.2,4.5,-3.2,1,3,1,-s*10)
  box('rose',s*1.4,6.2,-3.2,1,1,1,-s*10)
  use('body')
 }
 const cerata=(z)=>{
  for(const [x,m] of [[-1.5,'rose'],[0,'gold'],[1.5,'rose']])box(m,x,3.7,z,1,2,1,-x*8)
 }
 joint('seg0',[0,2,-2],'body',[0,4,0],[14,0,0],.1)
 cerata(-1.5)
 joint('seg1',[0,2,1],'body',[0,6,0],[16,0,0],.25)
 cerata(1.5)
 joint('tail',[0,1.5,4],'body',[0,16,0],[18,0,0],.4)
 box('blush',0,1.5,5.5,4,2,4)
 box('pearl',0,.5,5.5,5,1,4,0,0,0,.1)
 box('gold',0,3,5.5,1,1,1)
 box('blush',0,1,8.5,2,1,2)
}
// The signature motion overrides only the tracks it names.
export const ritual=(k,{drive})=>{
 ;['seg0','seg1','tail'].forEach((n,i)=>k(n,t=>[16*beat(2*t-i*.18,1)*drive(t),0,0]))
 for(const s of [-1,1])k('horn_'+(s<0?'l':'r'),t=>[-10*drive(t),0,s*8*beat(t,3)*drive(t)])
}
export const death=[2,'The death clip ripples the tufts one last time, curls the slug into a crescent and lays the horns flat.',(k,p)=>{
 k('body',t=>[0,0,0],'position')
 k('body',t=>[0,-20*ramp(t,.3,.8),0])
 ;['seg0','seg1','tail'].forEach((n,i)=>k(n,t=>[14*beat(2*t-i*.18,1)*fade(t,.2,.45),(i===2?40:12)*ramp(t,.3+i*.05,.8+i*.05),0]))
 for(const s of [-1,1])k('horn_'+(s<0?'l':'r'),t=>[-60*ramp(t,.35,.8),0,s*10*ramp(t,.35,.8)])
 for(const s of ['l','r'])k('blink_'+s,t=>[1,+(1-.9*ramp(t,.4,.55)).toFixed(3),1],'scale')
},.5]
