import {TAU,smooth,hump,hold,recoil,sides} from '../kit.mjs'
const {sin,cos,PI,max,abs}=Math

export default {
 id:'gnomon_beetle',action:'unfold',
 story:'A brass beetle with a gnomon horn. It opens its wing cases to show the hour dial underneath.',
 view:{span:40,center:7,yaw:.55,pitch:.4},size:{width:.9,height:.7},egg:['#1e192e','#f8d78c'],
 build({j,b,legs}){
  b('ink',0,6,0,10,5,12)
  b('jade',0,8.5,1,8,1,9)
  b('gold',0,5,-6,11,2,2)
  for(const s of sides){
   j('shell'+(s+2),s*.5,9,1)
   b('bronze',s*2.75,9.5,1,5,2,12)
   // A narrower crown on each wing case rounds the shell in two steps.
   b('bronze',s*2.25,11,.5,3,1,10)
   b('gold',s*2.75,10.5,6.5,5,1,1)
  }
  j('head',0,6,-6)
  b('ink@eyes',0,6,-8,6,4,4)
  b('gold',0,10,-10,2,6,2,0,30)
  b('jade',0,13,-11.5,1,1,1)
  for(const s of sides)for(let i=0;i<3;i++){
   const z=-4+i*4
   j('leg'+(s+2)+i,s*5,5,z)
   b('bronze',s*7,5,z,5,1,1,s*-25)
   b('ink',s*9.5,1.5,z,1,3,1)
  }
 },
 clips:{
  idle:[3.2,(q,u)=>{
   q.move('heart',0,-.12*(1-cos(TAU*u)),0)
   q.turn('head',4*hump(u,.15,.3),10*sin(TAU*u))
   const peek=hump(u,.6,.75)
   for(const s of sides)q.turn('shell'+(s+2),0,0,s*16*peek)
   q.turn('leg1'+0,0,-16*hump(u,.3,.42),-10*hump(u,.3,.42))
  }],
  walk:[.8,(q,u)=>{
   for(const s of sides)for(let i=0;i<3;i++){
    const phase=(s<0)===(i%2===0)?0:PI,a=TAU*u+phase
    q.turn('leg'+(s+2)+i,0,s*-18*sin(a),s*-14*max(0,cos(a)))
   }
   q.move('heart',0,.25*abs(sin(TAU*u)),0)
   q.turn('heart',0,3*sin(TAU*u),2*sin(TAU*u))
   q.turn('head',0,-4*sin(TAU*u+.5))
  }],
  unfold:[2.4,(q,u)=>{
   const open=hold(u,.06,.3,.72,.92)
   for(const s of sides)q.turn('shell'+(s+2),6*open,0,s*72*open+s*4*sin(TAU*6*u)*open)
   q.turn('head',12*open+3*sin(TAU*3*u)*open)
   q.turn('heart',-4*open)
   for(const s of sides)for(let i=0;i<3;i++)q.turn('leg'+(s+2)+i,0,0,s*-6*open)
   q.move('heart',0,-.5*open,0)
  }],
  hit:(q,u)=>{
   const k=recoil(u)
   q.turn('heart',6*k,0,6*k);q.move('heart',0,.5*k,1*k)
   q.turn('head',-8*k)
   for(const s of sides){
    q.turn('shell'+(s+2),0,0,s*20*k)
    for(let i=0;i<3;i++)q.turn('leg'+(s+2)+i,0,0,-s*16*k)
   }
  }
 },
 death:[2,'The beetle flips onto its back, kicks twice and curls its legs.',(p,u)=>{
  const hop=hold(u,.05,.18,.22,.4),flip=smooth((u-.12)/.3),kick=sin(2*PI*4*u)*hold(u,.4,.5,.65,.8),curl=smooth((u-.7)/.2)
  p.turn('heart',0,10*flip,180*flip)
  p.move('heart',0,6*hop,0)
  for(const s of sides){
   p.turn('shell'+(s+2),0,0,s*10*hop)
   for(let i=0;i<3;i++)p.turn('leg'+(s+2)+i,0,s*14*kick*(i%2?1:-1),-s*(10*kick+40*curl))
  }
  p.turn('head',-70*flip)
  p.land(smooth((u-.2)/.2))
 }]
}
