import {TAU,smooth,hump,hold,shudder,recoil,sides} from '../kit.mjs'
const {sin,cos,PI}=Math

export default {
 id:'lantern_jelly',action:'pulse',
 story:'A drifting lantern that lights the deep stacks. Four brass-beaded tendrils trail below its starglass core.',
 view:{span:44,center:22,yaw:.5,pitch:.28},size:{width:.8,height:2.2},egg:['#ece0bc','#0bc2bb'],
 build({j,b,legs}){
  j('dome',0,24,0)
  b('ivory@eyes',0,27,0,10,5,10)
  b('ivory',0,30,0,8,2,8)
  b('bronze',0,24,0,12,2,12)
  b('gold',0,31.5,0,6,2,6)
  b('gold',0,34.5,0,6,1,1)
  for(const s of sides)b('gold',s*2.5,32.5,0,1,3,1)
  j('core',0,23,0)
  b('jade',0,23,0,6,3,6)
  b('star',0,22,0,2,2,2)
  for(let i=0;i<4;i++){
   const x=(i%2?1:-1)*3,z=(i<2?-1:1)*3
   const long=i===0||i===3?1:0
   j('tendril'+i,x,23,z)
   b('teal',x,20-long,z,1,6+2*long,1)
   b('gold',x,17-2*long,z,2,1,2)
   j('tip'+i,x,16.5-2*long,z,'tendril'+i)
   b('jade',x,14-2*long,z,1,5,1)
  }
 },
 clips:{
  idle:[3.2,(q,u)=>{
   const beat=hump(u,0,.25)+hump(u,.5,.75)
   q.move('heart',0,1.4*sin(TAU*2*u-1.2),0)
   q.turn('heart',2*sin(TAU*u),5*sin(TAU*u),2*sin(TAU*u+.7))
   q.size('dome',1+.07*beat,1-.06*beat,1+.07*beat)
   q.size('core',1+.18*hump(u,.3,.45),1+.18*hump(u,.3,.45),1+.18*hump(u,.3,.45))
   for(let i=0;i<4;i++){
    const a=i*PI/2+PI/4,lag=.5+i*.35
    q.turn('tendril'+i,8*cos(a)*sin(TAU*u-lag),0,8*sin(a)*sin(TAU*u-lag))
    q.turn('tip'+i,10*cos(a)*sin(TAU*u-lag-.8),0,10*sin(a)*sin(TAU*u-lag-.8))
   }
  }],
  walk:[1.6,(q,u)=>{
   const beat=hump(u,0,.3)+hump(u,.5,.8)
   q.move('heart',0,1.2*sin(TAU*2*u-1.4),0)
   q.turn('heart',-10,0,3*sin(TAU*u))
   q.size('dome',1+.08*beat,1-.07*beat,1+.08*beat)
   for(let i=0;i<4;i++){
    q.turn('tendril'+i,-14+6*sin(TAU*2*u-1-i*.3))
    q.turn('tip'+i,-10+8*sin(TAU*2*u-1.8-i*.3))
   }
  }],
  pulse:[2.4,(q,u)=>{
   const squeeze=hold(u,.05,.25,.3,.42),rise=hold(u,.3,.55,.7,1)
   q.size('dome',1-.16*squeeze+.06*rise,1+.14*squeeze-.05*rise,1-.16*squeeze+.06*rise)
   q.move('heart',0,-1*squeeze+4*rise,0)
   q.turn('heart',0,20*sin(TAU*u)*rise)
   q.size('core',1+.35*squeeze+.2*rise,1+.35*squeeze+.2*rise,1+.35*squeeze+.2*rise)
   for(let i=0;i<4;i++){
    const a=i*PI/2+PI/4,flare=22*squeeze-12*rise
    q.turn('tendril'+i,flare*cos(a),0,flare*sin(a))
    q.turn('tip'+i,1.3*flare*cos(a),0,1.3*flare*sin(a))
   }
  }],
  hit:(q,u)=>{
   const k=recoil(u)
   q.size('dome',1-.12*k,1+.1*k,1-.12*k)
   q.turn('heart',8*k,0,6*k);q.move('heart',0,-1*k,1*k)
   for(let i=0;i<4;i++)q.turn('tip'+i,0,0,(i%2?1:-1)*18*k)
  }
 },
 death:[2.4,'The bell shudders and sinks. The tendrils spread across the floor as the lantern settles onto them.',(p,u)=>{
  const shiver=shudder(u,.4,5),sink=smooth((u-.15)/.6),spread=smooth((u-.25)/.45)
  p.turn('heart',6*shiver,0,4*shiver+6*sink)
  for(let i=0;i<4;i++){
   const a=i*PI/2+PI/4
   p.turn('tendril'+i,-cos(a)*78*spread,0,sin(a)*78*spread)
   p.turn('tip'+i,-cos(a)*10*spread,0,sin(a)*10*spread)
  }
  p.land(sink)
 }]
}
