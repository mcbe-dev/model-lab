export const durations={idle:4,attack:2.8,hit:.6,death:.95}
export function animate(clip,moons){
 const idle=clip('idle',4,true),attack=clip('attack',durations.attack,false)
 const hit=clip('hit',durations.hit,false),death=clip('death',durations.death,'hold_on_last_frame')
 const wave=fn=>Array.from({length:17},(_,i)=>[i/4,fn(Math.PI*i/8)])
 const zero=[0,0,0],scale=(fn,b,keys)=>fn(b,'scale',keys.map(([t,k])=>[t,[k,k,k]]))
 idle('core','position',wave(t=>[0,1.3*Math.sin(2*t),0]))
 idle('core','rotation',wave(t=>[3*Math.sin(2*t),6*Math.sin(t),2*Math.sin(t*2)]))
 attack('core','position',[[0,zero],[.25,[0,-.6,1]],[.45,[0,-1,2]],[1.3,[0,-1.3,3]],[1.75,[0,-1,3]],[1.9,[0,-.3,1]],[1.95,[0,.6,-2]],[2.05,[0,1,4]],[2.15,[0,.9,3.5]],[2.35,[0,.5,1]],[2.55,[0,-.3,-.5]],[2.8,zero]])
 attack('core','rotation',[[0,zero],[.45,[-6,0,-4]],[1.4,[-10,0,-8]],[1.8,[-8,0,-5]],[1.95,[8,0,3]],[2.1,[-12,0,0]],[2.45,[3,0,0]],[2.8,zero]])
 // The flinch is additive. The base clip continues to advance under it.
 hit('core','position',[[0,zero],[.05,[.6,.4,2.4]],[.1,[1,.65,3.4]],[.2,[.5,.3,2.1]],[.35,[-.25,-.2,-.55]],[.5,[0,.08,.12]],[.6,zero]])
 hit('core','rotation',[[0,zero],[.1,[-14,9,-12]],[.15,[-12,7,-10]],[.35,[3,-3,4]],[.5,[-1,1,-1]],[.6,zero]])
 death('core','rotation',[[0,zero],[.15,[-8,10,12]],[.3,[10,-12,-15]],[.45,[22,-28,-45]],[.65,[45,-55,-135]],[.85,[80,-90,-240]]])
 death('core','position',[[0,zero],[.2,[0,2,0]],[.4,[0,1,0]],[.65,[0,-3,0]],[.85,[0,-6,0]]])
 scale(death,'core',[[0,1],[.2,1.08],[.4,.72],[.5,.85],[.65,.36],[.8,0]])
 for(const [i,[x,y,z]] of moons.entries()){
  const b='satellite_'+i,s=Math.sign(x),h=Math.sign(y)
  const drift=wave(t=>{
   const a=.24*Math.sin(t),r=1+.045*Math.sin(2*t+i)
   return [r*(x*Math.cos(a)-y*Math.sin(a))-x,r*(x*Math.sin(a)+y*Math.cos(a))-y+1.25*Math.sin(t*2+i),5*Math.sin(t+i*1.57)]
  })
  const spin=wave(t=>[8*Math.sin(t+i),18*Math.sin(t+i*2),10*Math.sin(t*2+i)])
  idle(b,'position',drift);idle(b,'rotation',spin)
  const move=(X,Y,Z)=>[s*X-x,h*Y-y,Z-z]
  attack(b,'position',[drift[0],[.35,move(15,12,-1)],[.5,move(15,12,-3)],[.95,move(11,10,-14)],[1.35,move(8,8,-16)],[1.75,move(9,9,-16)],[1.95,move(10,10,-14)],[2.2,move(16,13,2)],[2.45,move(14,11,z+2)],[2.8,drift[0][1]]])
  attack(b,'rotation',[spin[0],[.5,[0,s*23,h*s*18]],[1.35,zero],[1.9,[0,s*8,s*h*8]],[2.2,[h*24,-s*35,-s*h*25]],[2.6,zero],[2.8,spin[0][1]]])
  hit(b,'position',[[0,zero],[.05,zero],[.15,[s*2,h*1.6,2.5]],[.25,[s*1.4,h*1.2,2]],[.45,[-s*.5,-h*.4,-.4]],[.6,zero]])
  hit(b,'rotation',[[0,zero],[.15,[h*12,s*18,-s*h*17]],[.4,[-h*3,-s*5,s*h*5]],[.6,zero]])
  death(b,'position',[drift[0],[.2,move(15,12,z)],[.4,move(9,7,z/2)],[.5,move(7,6,0)],[.65,move(17,14,z)],[.85,move(22,17-h*4,z*1.5)],[.95,move(23,17-h*7,z*1.6)]])
  death(b,'rotation',[spin[0],[.4,[20*h,45*s,40*s*h]],[.65,[80*h,120*s,125*s*h]],[.95,[140*h,210*s,215*s*h]]])
  scale(death,b,[[0,1],[.2,.94],[.5,.47],[.6,.65],[.8,.28],[.95,0]])
 }
 // Hide the bolt while resetting its position. Grow only at the muzzle.
 scale(idle,'bolt',[[0,0],[4,0]])
 scale(death,'bolt',[[0,0],[.95,0]])
 attack('bolt','position',[[0,[0,0,-11]],[.45,[0,-1,-11]],[1,[0,-1,-14]],[1.7,[0,0,-17]],[1.95,[0,0,-18]],[2.05,[0,0,-24]],[2.35,[0,-2,-46]],[2.45,[0,-2,-52]],[2.8,[0,0,-11]]])
 scale(attack,'bolt',[[0,0],[.45,0],[.55,.12],[.85,.37],[1.2,.78],[1.55,1.22],[1.8,1.58],[1.95,1.75],[2.05,1.55],[2.35,1.15],[2.45,0],[2.8,0]])
 attack('bolt','rotation',[[0,zero],[.45,zero],[1.95,[35,45,225]],[2.45,[115,135,450]],[2.8,zero]])
 for(let i=0;i<8;i++){
  const b='mote_'+i,a=i*Math.PI/4
  const point=(r,ang,z)=>[r*Math.cos(ang),r*Math.sin(ang),z]
  const path=wave(t=>point(20+1.5*Math.cos(t*2+a),a+t,-5+5*Math.cos(t+a)))
  const size=.65+.35*Math.sin(2*a)
  idle(b,'position',path)
  idle(b,'scale',wave(t=>Array(3).fill(.65+.35*Math.sin(3*t+2*a))))
  const spiral=Array.from({length:10},(_,j)=>[(15+j*20)/100,point(20-j*1.5,a+.2+j*.53,-6-j*1.55)])
  attack(b,'position',[path[0],...spiral,[2.3,point(20,a+5,-26-i%3*3)],[2.45,point(21,a+5,-30)],[2.55,path[0][1]],[2.8,path[0][1]]])
  scale(attack,b,[[0,size],[1.7,1.4],[1.95,.6],[2.1,1.65],[2.45,0],[2.55,0],[2.8,size]])
  death(b,'position',[path[0],[.25,point(16,a+.6,-6)],[.5,point(3,a+1.3,-4)],[.75,point(19,a+1.45,-7)],[.95,point(25,a+1.5,-8)]])
  scale(death,b,[[0,size],[.35,1.4],[.5,2.6],[.65,2],[.8,1.2],[.95,0]])
 }
}
