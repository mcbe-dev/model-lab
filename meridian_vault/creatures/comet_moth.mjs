import {TAU,smooth,hump,hold,recoil,sides} from '../kit.mjs'
const {sin,PI}=Math

export default {
 id:'comet_moth',action:'dust',
 story:'A pale moth that sheds glowing dust along the vault ceiling. Its jade tail marks where it has been.',
 view:{span:48,center:20,yaw:.5,pitch:.42},size:{width:.9,height:1.2},egg:['#f0d89c','#16c7aa'],
 build({j,b,legs}){
  b('ink',0,20,1,4,4,8)
  b('wax',0,20.5,-3,5,4,4)
  b('ivory@eyes',0,20,-6,4,3,3)
  for(const s of sides)b('ink',s*2,20,-6.5,1,2,2)
  j('feelers',0,22,-6)
  for(const s of sides){
   b('gold',s*1.5,24,-7,1,5,1,-s*20)
   b('jade',s*2.6,26.5,-7.5,2,2,1,-s*20)
  }
  for(const s of sides){
   j('wing'+(s+2),s*2,21,-1)
   b('azure',s*8,21,-2,12,1,9)
   b('gold',s*13.5,21,-2,1,1,9)
   j('wingb'+(s+2),s*2,20.5,2)
   b('robe',s*6,20.5,5,8,1,7,0,0,s*20)
  }
  j('tail',0,20,5)
  b('jade',0,20,7.5,2,2,5)
  b('teal',0,20,12,1,1,5)
  b('star',0,20,15,1,1,1)
 },
 clips:{
  idle:[3.2,(q,u)=>{
   q.move('heart',0,1.1*sin(TAU*u),0)
   q.turn('heart',2*sin(TAU*2*u+.5),4*sin(TAU*u),3*sin(TAU*u+.8))
   const burst=hump(u,.5,.72)
   for(const s of sides){
    const fan=8+6*sin(TAU*2*u)+26*burst*sin(TAU*14*u)
    q.turn('wing'+(s+2),0,0,s*fan)
    q.turn('wingb'+(s+2),0,0,s*(5+5*sin(TAU*2*u-.9)+18*burst*sin(TAU*14*u-.8)))
   }
   q.turn('feelers',-6*sin(TAU*u-.7),0,4*sin(TAU*2*u))
   q.turn('tail',3*sin(TAU*u-1.2),10*sin(TAU*u-1.4))
  }],
  walk:[1,(q,u)=>{
   q.move('heart',0,.6*sin(TAU*4*u-.6),0)
   q.turn('heart',-8,0,3*sin(TAU*u))
   for(const s of sides){
    q.turn('wing'+(s+2),0,0,s*(8+32*sin(TAU*4*u)))
    q.turn('wingb'+(s+2),0,0,s*(6+24*sin(TAU*4*u-.7)))
   }
   q.turn('feelers',-14)
   q.turn('tail',6+4*sin(TAU*4*u-1.5),8*sin(TAU*u-1))
  }],
  dust:[2.4,(q,u)=>{
   const lift=hump(u,0,1)
   q.move('heart',0,3*lift,0)
   q.turn('heart',6*lift,360*smooth((u-.08)/.8),10*lift)
   for(const s of sides){
    q.turn('wing'+(s+2),0,0,s*(10+36*lift*sin(TAU*12*u)))
    q.turn('wingb'+(s+2),0,0,s*(8+28*lift*sin(TAU*12*u-.7)))
   }
   q.turn('tail',-14*lift,26*sin(TAU*2*u)*lift)
   q.turn('feelers',10*lift)
  }],
  hit:(q,u)=>{
   const k=recoil(u)
   q.turn('heart',10*k,0,-8*k);q.move('heart',0,-1.5*k,1.2*k)
   for(const s of sides){q.turn('wing'+(s+2),0,0,s*34*k);q.turn('wingb'+(s+2),0,0,s*26*k)}
   q.turn('tail',16*k)
  }
 },
 death:[2.4,'The moth stalls, spirals down with failing wingbeats and lands flat with its wings spread.',(p,u)=>{
  const stall=hold(u,0,.12,.2,.35),fall=smooth((u-.15)/.55),flat=smooth((u-.6)/.25)
  const beat=sin(2*PI*5*u)*(1-smooth((u-.1)/.6))
  p.turn('heart',10*stall-6*fall*(1-flat),120*fall,10*beat*(1-flat))
  for(const s of sides){
   p.turn('wing'+(s+2),0,0,s*(30*beat-4*flat))
   p.turn('wingb'+(s+2),0,0,s*(22*beat-3*flat))
  }
  p.turn('feelers',-20*flat)
  p.turn('tail',-6*flat)
  p.land(fall)
 }]
}
