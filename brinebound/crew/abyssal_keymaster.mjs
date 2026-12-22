import {ramp,shudder,land,lift} from './curves.mjs'

export function model({start,joint,box,line,helmet,sides,rad}){
 start('abyssal_keymaster','unlock','Eight arms guard the floodgate. The port arm hoists an anchor while the starboard arm turns the gate key.',84,18,2.1,2.2,'#cb3253',.26,.31)
 helmet(23,10)
 box('rose',0,12,0,17,7,15)
 for(const s of sides){
  const paths=[
  [[6,12,-2],[13,11,-2],[18,16,-2],[21,21,-2]],
  [[5,11,4],[15,6,6],[24,9,7],[30,15,6],[34,16,6],[36,12,5]],
  [[6,10,-4],[13,5,-6],[20,7,-8],[26,9,-9],[29,5,-10],[27,3,-11]],
  [[2,10,-6],[4,6,-12],[9,5,-17],[13,7,-19],[15,4,-20],[13,2,-20]]
  ]
  paths.forEach((path,i)=>{
   let parent='body'
   for(let k=1;k<path.length;k++){
    const [a,y,z]=path[k-1],[c,Y,Z]=path[k],x=s*a,X=s*c
    const name='arm_'+(s<0?'l':'r')+i+'_'+k
    joint(name,[x,y,z],parent,i===0?[2,s*2,s*1.5]:[3,s*3,s*3],i===0?[-3,s*3,k===1?8*s:-9*s]:[-6,2*s,5*s],k*.11+i*.23+s*.08)
    const t=i===0?5:Math.max(2,7-k)
    const yaw=-Math.asin((Z-z)/Math.hypot(X-x,Y-y,Z-z))/rad
    const len=Math.hypot(X-x,Y-y,Z-z),ang=Math.atan2(Y-y,X-x)/rad
    // Yaw follows the arm in plan. The socket covers each elbow.
    box('rose',(x+X)/2,(y+Y)/2,(z+Z)/2,Math.round(len)+2,t,t,ang,0,yaw)
    box('rose',X,Y,Z,t,t,t,0,0,0,.16)
    if(i!==0)box('blush',X,Y-1,Z-t/2,Math.min(3,t),Math.min(3,t),1)
    parent=name
   }
   if(i)return
   joint(s<0?'anchor':'key',[21*s,21,-4],parent,[0,0,6],[0,s*40,-s*12],.34)
   const x=s*21
   box('bronze',x,22,-5,2,14,2)
   if(s<0){
    box('bronze',x,26,-5,9,2,2)
    for(const j of sides){
     line('reef',x,15,x+5*j,16,-5,3)
     line('reef',x+5*j,16,x+7*j,19,-5,2)
    }
    for(let a=0;a<360;a+=45)box('reef',x+3*Math.sin(a*rad),32+3*Math.cos(a*rad),-5,3,2,2,-a)
   }else{
    for(let a=0;a<360;a+=90)box('gold',x+3*Math.sin(a*rad),30+3*Math.cos(a*rad),-5,7,2,2,-a)
    box('light',x,30,-5.5,2,4,2);box('light',x,30,-5.6,4,2,1)
    for(const y of [16,19])box('gold',x+2,y,-5,3,2,2)
   }
  })
 }
}
export const death=[2.4,'The death clip shudders through the mantle, lowers the gate key, tips the anchor over and lets the helmet slump as the arms settle flat on the seabed.',(k,p)=>{
 k('body',t=>[0,-1.2*shudder(t)-1.5*land(t,.22,.78),0],'position')
 k('body',t=>[3*shudder(t)-14*ramp(t,.25,.8),4*shudder(t,.22,5)+8*ramp(t,.3,.9),-12*ramp(t,.3,.85)])
 for(const {name,pivot} of p.bones)if(name.startsWith('arm_')){
  const s=name[4]==='l'?-1:1,i=+name[5],n=+name.slice(7),lag=n*.05+i*.03
  // The base joints counter the slump so the lower arms settle on the floor.
  const pose=i===0?[0,0,-s*(n===1?18:10)]:n===1?lift(pivot,10).map((v,j)=>v+[14,0,12][j]):lift(pivot,-2)
  k(name,t=>pose.map(v=>v*land(t,.2+lag,.75+lag)+2*s*shudder(t)))
 }
 k('anchor',t=>[-10*ramp(t,.3,.8),-30*ramp(t,.3,.8),62*land(t,.3,.75)])
 k('key',t=>[18*ramp(t,.3,.75),40*ramp(t,.2,.6),-30*ramp(t,.25,.8)])
},0]
