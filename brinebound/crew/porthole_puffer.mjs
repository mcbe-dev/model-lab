import {mul,ramp,shudder,land} from './curves.mjs'

export function model({start,joint,use,box,tag,sides,rad}){
 start('porthole_puffer','puff','A round pufferfish peers through a brass porthole ring worn like a monocle. When alarmed it swells up and pushes out a crown of spines.',40,16,.8,.8,'#ffdb37',.45,.18)
 box('gold',0,16,0,10,8,10)
 box('gold',0,16,0,8,10,10)
 box('gold',0,16,0,10,10,8)
 box('pearl',0,12.5,-1,7,2,9)
 for(const [x,z] of [[-2,1],[2,-1],[0,3]])box('bronze',x,21.2,z,2,1,2)
 for(const s of sides){
  joint('blink_'+tag(s),[s*2.5,17.5,-5.3],'body')
  box('dark',s*2.5,17.5,-5.3,2,2,1)
  box('shine',s*3,18,-5.9,1,1,1)
  use('body')
 }
 box('bronze',-2.5,20,-5.6,4,1,1)
 box('bronze',-2.5,15,-5.6,4,1,1)
 box('bronze',-5,17.5,-5.6,1,4,1)
 box('bronze',0,17.5,-5.6,1,4,1)
 box('gold',-5.5,14,-5.4,1,1,1)
 box('gold',-5.8,12.8,-5,1,1,1)
 box('blush',0,13.8,-5.8,2,1,1)
 for(let i=0;i<8;i++){
  const a=i*45,x=Math.sin(a*rad),y=Math.cos(a*rad)
  joint('pin'+i,[x*4.5,16+y*4.5,0],'body',[0,0,4],[0,0,0],i*.125)
  box('pearl',x*7,16+y*7,0,1,4,1,-a)
  box('bronze',x*9.4,16+y*9.4,0,1,1,1,-a)
 }
 joint('tail',[0,16,4.5],'body',[0,18,0],[0,30,0],.15)
 box('gold',0,16,6,2,3,3)
 box('blush',0,16,9,1,6,4)
 for(const s of sides){
  joint('fin_'+tag(s),[s*5,15,0],'body',[0,24*s,0],[0,40*s,0],.1+s*.05)
  box('blush',s*6,15,.5,2,3,1)
  use('body')
 }
}
export const death=[2.2,'The death clip lets the swollen body sag, rolls the puffer belly up and sinks it onto the seabed with the spines laid flat.',(k,p)=>{
 k('body',t=>{const s=+(1+.25*Math.sin(Math.PI*ramp(t,0,.35))).toFixed(3);return [s,s,s]},'scale')
 k('body',t=>[0,1.5*Math.sin(Math.PI*ramp(t,0,.35))-10*land(t,.35,.85),0],'position')
 k('body',t=>[8*shudder(t,.35,5),20*ramp(t,.3,.9),170*land(t,.35,.85)])
 for(let i=0;i<8;i++){
  const a=i*Math.PI/4
  k('pin'+i,t=>mul([Math.sin(a),Math.cos(a),0],2.5*Math.sin(Math.PI*ramp(t,0,.35))-1.5*ramp(t,.4,.8)),'position')
 }
 k('tail',t=>[0,25*shudder(t,.5,3),0])
 for(const s of [-1,1])k('fin_'+(s<0?'l':'r'),t=>[0,0,-s*30*ramp(t,.4,.85)])
},.85]
