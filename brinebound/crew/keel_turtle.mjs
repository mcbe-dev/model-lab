import {ramp,shudder,land,lift,bone} from './curves.mjs'

export function model({start,joint,use,box,sides}){
 start('keel_turtle','tuck','An old sea turtle wears an overturned dinghy as its shell. A brass keel runs down the spine and lamplit portholes glow on both flanks. When startled it tucks its head and flippers beneath the planks.',46,9,1.4,1.1,'#7c4a33',.62,.3,true)
 box('blush',0,5,0,14,3,18)
 box('bronze',0,7.5,0,20,2,24)
 box('oak',0,11,0,18,5,22)
 box('oak',0,14.5,0,14,3,18)
 box('bronze',0,16.5,0,2,2,24)
 box('bronze',0,13,-12,6,3,2)
 for(const s of sides){
  for(const z of [-5,4]){
   box('bronze',s*9.5,11,z,2,4,4)
   box('light',s*10.4,11,z,1,2,2)
  }
  box('pearl',s*5,16.4,s*5,2,1,2)
  box('pearl',s*7,14,-s*8,2,2,2)
  joint('flipper'+(s<0?'l':'r')+'0',[s*8,6,-7],'body',[0,s*10,s*12],[0,-s*40,s*8],s*.25)
  box('reef',s*13,5,-9,10,2,5,0,0,-s*20)
  box('blush',s*17,5,-11,2,2,2,0,0,-s*20)
  joint('flipper'+(s<0?'l':'r')+'1',[s*7,6,8],'body',[0,-s*10,s*8],[0,s*40,s*6],.5+s*.25)
  box('reef',s*10,5,10,6,2,4,0,0,s*25)
  use('body')
 }
 box('reef',0,6,13,3,2,4)
 joint('head',[0,8,-11],'body',[4,10,0],[-8,0,0],.1,[0,-1,5])
 box('reef',0,8,-12,4,4,4)
 box('reef',0,9,-16,6,5,7)
 box('bronze',0,7.5,-19.5,4,2,1)
 for(const s of sides){
  box('dark',s*3,10,-17,1,2,2)
  box('light',s*3.4,10.5,-17.5,1,1,1)
  box('blush',s*2,11.8,-15,2,1,2)
 }
}
export const death=[2.4,'The death clip sags the shell to one side and lays the head and flippers flat on the seabed.',(k,p)=>{
 k('body',t=>[0,-1*shudder(t,.25,6)-2.2*land(t,.3,.75),0],'position')
 k('body',t=>[3*Math.sin(Math.PI*ramp(t,0,.3))-4*ramp(t,.3,.8),0,-6*land(t,.5,.9,1)])
 k('head',t=>[14*Math.sin(Math.PI*ramp(t,0,.35))-9*ramp(t,.35,.9),28*ramp(t,.4,.9),-6*ramp(t,.5,.9)])
 k('head',t=>[0,-1*ramp(t,.35,.9),-3*ramp(t,.35,.9)],'position')
 for(const [s,c] of [[-1,'l'],[1,'r']])for(const n of [0,1]){
  const {pivot}=bone(p,'flipper'+c+n),{wave:w}=p.joints['flipper'+c+n]
  k('flipper'+c+n,t=>w.map(v=>v*1.6*shudder(t,.3,3)).map((v,j)=>v+[0,s*(n?-14:18),0][j]*ramp(t,.35,.9)+lift(pivot,4)[j]*ramp(t,.5,.9)))
 }
},0.72]
