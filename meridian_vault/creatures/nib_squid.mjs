import {TAU,smooth,hump,hold,bounce,shudder,recoil,sides} from '../kit.mjs'
const {sin,cos,PI}=Math

export default {
 id:'nib_squid',action:'scribe',
 story:'A floating squid with a gold pen nib for a mantle. It writes the night log in the air with two of its arms.',
 view:{span:44,center:20,yaw:.5,pitch:.26},size:{width:.6,height:1.8},egg:['#243249','#f8d78c'],
 build({j,b,legs}){
  b('robe',0,24.5,0,6,7,6)
  b('robe',0,29.5,0,4,3,4)
  b('gold',0,32,0,2,2,2)
  b('ink',0,26,-3.1,1,4,1)
  b('ivory@eyes',0,19.5,0,7,4,7)
  b('gold',0,21.5,0,8,1,8)
  for(const s of sides){
   j('fin'+(s+2),s*3,27,0)
   b('teal',s*4.5,27,0,3,4,1,-s*15)
  }
  for(let i=0;i<4;i++){
   const x=(i%2?1:-1)*2,z=(i<2?-1:1)*2
   j('arm'+i,x,18,z)
   b('robe',x,15,z,1,6,1)
   b('gold',x,12,z,2,1,2)
   j('tip'+i,x,11.5,z,'arm'+i)
   b('ink',x,9.5,z,1,4,1)
  }
 },
 clips:{
  idle:[3.2,(q,u)=>{
   q.move('heart',0,1.2*sin(TAU*u),0)
   q.turn('heart',2*sin(TAU*u+.4),6*sin(TAU*u),2*sin(TAU*2*u+.8))
   for(const s of sides)q.turn('fin'+(s+2),0,0,s*(6*sin(TAU*2*u-.6)+18*hump(u,.6,.7)))
   for(let i=0;i<4;i++){
    const a=i*PI/2+PI/4,lag=.6+i*.3
    q.turn('arm'+i,10*cos(a)*sin(TAU*u-lag),0,10*sin(a)*sin(TAU*u-lag))
    q.turn('tip'+i,12*cos(a)*sin(TAU*u-lag-.8),0,12*sin(a)*sin(TAU*u-lag-.8))
   }
  }],
  walk:[1.6,(q,u)=>{
   const push=hump(u,0,.3)+hump(u,.5,.8)
   q.move('heart',0,.8*sin(TAU*2*u-1.2),0)
   q.turn('heart',-14,0,3*sin(TAU*u))
   for(const s of sides)q.turn('fin'+(s+2),0,0,s*(10+14*sin(TAU*2*u)))
   for(let i=0;i<4;i++){
    q.turn('arm'+i,-16+10*push*(i<2?1:-1)+6*sin(TAU*2*u-1-i*.3))
    q.turn('tip'+i,-12+8*sin(TAU*2*u-1.8-i*.3))
   }
  }],
  scribe:[2.6,(q,u)=>{
   const w=hold(u,0,.14,.82,.96),pen=hold(u,.18,.28,.7,.8)
   q.turn('heart',16*w,0,3*sin(TAU*u)*w)
   q.move('heart',0,-1.2*w,0)
   for(const s of sides)q.turn('fin'+(s+2),0,0,s*(8+10*sin(TAU*3*u))*w)
   for(let i=0;i<4;i++){
    const a=i*PI/2+PI/4,lead=i===0||i===1
    const loop=TAU*2*(u-.18)-(i===1?.5:0)
    q.turn('arm'+i,lead?-40*pen+18*cos(loop)*pen:10*w*cos(a),0,lead?18*sin(loop)*pen:10*w*sin(a))
    q.turn('tip'+i,lead?-14*pen+12*cos(loop-.6)*pen:8*w*cos(a),0,lead?12*sin(loop-.6)*pen:8*w*sin(a))
   }
  }],
  hit:(q,u)=>{
   const k=recoil(u)
   q.turn('heart',10*k,0,8*k);q.move('heart',0,-1.2*k,1*k)
   for(const s of sides)q.turn('fin'+(s+2),0,0,s*24*k)
   for(let i=0;i<4;i++)q.turn('tip'+i,0,0,(i%2?1:-1)*20*k)
  }
 },
 death:[2.4,'The squid shudders and sinks. Its arms spread across the floor and the gold nib bows last.',(p,u)=>{
  const shiver=shudder(u,.4,5),sink=smooth((u-.15)/.55),spread=smooth((u-.25)/.45),bow=smooth((u-.55)/.3)
  p.turn('heart',6*shiver-16*bow+3*bounce(u,.86,.06),0,4*shiver)
  for(const s of sides)p.turn('fin'+(s+2),0,0,-s*20*spread)
  for(let i=0;i<4;i++){
   const a=i*PI/2+PI/4
   p.turn('arm'+i,-cos(a)*70*spread,0,sin(a)*70*spread)
   p.turn('tip'+i,-cos(a)*12*spread,0,sin(a)*12*spread)
  }
  p.land(sink)
 }]
}
