import {ramp,land,lift,bone} from './curves.mjs'

export function model({start,joint,box,sides,rad}){
 start('penny_squid','jet','The smallest courier wears a patinated thimble for a helmet. Its striped arms fan out and tuck under the visor for a jet hop.',30,11,.66,1.1,'#65bc99')
 box('reef',0,13,0,12,11,10)
 box('bronze',0,16,0,13,2,11)
 box('reef',0,19,0,9,3,8)
 box('gold',0,20,0,6,2,6)
 box('dark',0,12,-5,10,6,2)
 for(const s of sides){
  box('light',s*2.6,12,-6,2,3,1)
  box('bronze',s*6,14,0,2,4,5)
 }
 for(let i=0;i<8;i++){
  const a=i*45+22.5,x=Math.sin(a*rad),z=Math.cos(a*rad)
  joint('foot'+i,[4*x,8,4*z],'body',[10*z,0,-10*x],[36*z,0,-36*x],i*.125)
  box('reef',x*5,6,z*5,3,5,3,0,0,a)
  box('bronze',x*6,4,z*6,3,2,3,0,0,a)
  box('blush',x*7,3.4,z*7,3,3,3,0,0,a)
 }
}
export const death=[2,'The death clip gives one last jet before the squid rolls onto its side with the arms curled.',(k,p)=>{
 k('body',t=>[0,2*Math.sin(Math.PI*ramp(t,0,.3))-1.4*land(t,.55,.9),0],'position')
 k('body',t=>[0,40*ramp(t,.2,.9),-64*land(t,.35,.85)])
 for(let i=0;i<8;i++){
  const {accent}=p.joints['foot'+i],{pivot}=bone(p,'foot'+i),x=pivot[0]
  k('foot'+i,t=>accent.map(v=>v*(.7*Math.sin(Math.PI*ramp(t,0,.3)))).map((v,j)=>v+lift(pivot,x>0?-38:24)[j]*ramp(t,.35,.9)))
 }
},0.5]
