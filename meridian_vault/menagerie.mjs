// The vault menagerie: ten small keepers built to the repository style guide.
// Each one starts from a vanilla body plan, carries one exaggerated feature and
// keeps around ten bones. Clips are sampled at 20 fps from the functions below.
const {sin,cos,PI,max,min,abs}=Math
const TAU=2*PI
const clamp=t=>max(0,min(1,t))
const smooth=t=>{const v=clamp(t);return v*v*(3-2*v)}
// A bump that rises and falls inside [a,b].
const hump=(u,a,b)=>u<=a||u>=b?0:sin(PI*(u-a)/(b-a))**2
// Ease in to 1 at a..b, hold, ease out to 0 at c..d.
const hold=(u,a,b,c,d)=>smooth((u-a)/(b-a))*(1-smooth((u-c)/(d-c)))
// Scale an eye or lid closed for 0.16 s.
const shut=(u,at,length)=>1-.88*hump(u,at-.08/length,at+.08/length)
const sides=[-1,1]

function poser(){
 const pose={}
 const get=(n,k,d)=>(pose[n]??={})[k]??=[d,d,d]
 return {pose,
  // Pitch raises the front, yaw turns to the left of the geometry and roll raises the +X side.
  turn(n,pitch=0,yaw=0,roll=0){const r=get(n,'rotation',0);r[0]-=pitch;r[1]+=yaw;r[2]-=roll},
  move(n,x=0,y=0,z=0){const v=get(n,'position',0);v[0]+=x;v[1]+=y;v[2]+=z},
  size(n,x=1,y=1,z=1){const v=get(n,'scale',1);v[0]*=x;v[1]*=y;v[2]*=z}}
}
function sample(length,fn,loop){
 const steps=Math.round(length*20),frames=[]
 for(let n=0;n<=steps;n++){const q=poser();fn(q,n/steps,n/20);frames.push(q.pose)}
 const bones={}
 for(const name of new Set(frames.flatMap(Object.keys)))for(const key of ['rotation','position','scale']){
  const rest=key==='scale'?1:0
  const values=frames.map(f=>(f[name]?.[key]??[rest,rest,rest]).map(v=>+v.toFixed(3)||0))
  if(values.every(v=>v.every(x=>x===rest)))continue
  ;(bones[name]??={})[key]=Object.fromEntries(values.map((v,n)=>[(n/20).toFixed(2),v]))
 }
 return {animation_length:length,loop,bones}
}

// Lower the body and lift each leg by the same amount so the feet stay planted.
function sink(q,v,legs){
 q.move('heart',0,-v,0)
 for(const leg of legs)q.move(leg,0,v,0)
}
// Pendulum legs: the stance leg drops the body by its arc and the swing leg lifts.
function stride(q,u,legs,{swing,length,lift,cycles=1}){
 let drop=0
 for(const [name,phase] of legs){
  const a=TAU*cycles*u+phase,angle=swing*sin(a)
  q.turn(name,angle)
  q.move(name,0,lift*max(0,cos(a))**2,0)
  drop=max(drop,length*(1-cos(angle*PI/180)))
 }
 q.move('heart',0,-drop,0)
}
// Keep legs vertical and on the floor while the body pitches around its pivot.
function brace(q,pitch,legs,pivot){
 const r=pitch*PI/180
 for(const [name,z] of legs){
  q.turn(name,-pitch)
  q.move(name,0,(z-pivot)*sin(r),0)
 }
}
// A hit snaps back at once, overshoots a little and settles.
const recoil=u=>sin(PI*u)*(1-.45*u)-.22*sin(TAU*u)*u
const diagonal=[['leg11',0],['leg33',0],['leg13',PI],['leg31',PI]]
const quad=['leg11','leg13','leg31','leg33']

export const gaits={
 orrery_hound:{
  idle:[3.2,(q,u)=>{
   sink(q,.18*(1-cos(TAU*u)),quad)
   q.turn('head',2*sin(TAU*2*u),8*sin(TAU*u),14*hump(u,.48,.72))
   for(const s of sides)q.turn('ear'+(s+2),-6*hump(u,.26,.36),0,s*(4*sin(TAU*u-.6)+10*hump(u,.5,.74)))
   q.turn('tail',4*sin(TAU*u-.4),18*sin(TAU*6*u)*hump(u,.05,.4))
   q.turn('orb',0,360*u)
  }],
  walk:[.8,(q,u)=>{
   stride(q,u,diagonal,{swing:24,length:6.5,lift:1})
   q.turn('heart',1.5*sin(TAU*2*u))
   q.turn('head',-3*sin(TAU*2*u+.6),4*sin(TAU*u))
   for(const s of sides)q.turn('ear'+(s+2),-8-6*sin(TAU*2*u-.4))
   q.turn('tail',6,16*sin(TAU*2*u-.8))
   q.turn('orb',0,360*u)
  }],
  howl:[2.4,(q,u)=>{
   const w=hold(u,0,.2,.78,.96)
   q.turn('heart',8*w);q.move('heart',0,.9*w,0)
   brace(q,8*w,[['leg11',-3],['leg31',-3],['leg13',5],['leg33',5]],1)
   q.turn('head',42*w,3*sin(TAU*14*u)*hump(u,.25,.75))
   for(const s of sides)q.turn('ear'+(s+2),-34*w,0,-s*10*w)
   q.turn('tail',10*w,10*sin(TAU*8*u)*w)
   q.turn('orb',0,720*smooth(u))
  }],
  hit:(q,u)=>{
   const k=recoil(u)
   q.turn('heart',6*k,0,5*k);q.move('heart',0,0,1.2*k)
   q.turn('head',10*k,-12*k)
   for(const s of sides)q.turn('ear'+(s+2),-22*k)
   q.turn('tail',-20*k)
  }
 },
 sundial_tortoise:{
  idle:[3.6,(q,u)=>{
   sink(q,.12*(1-cos(TAU*u)),quad)
   const peek=hold(u,.1,.25,.55,.7)
   q.move('head',0,0,-1.2*peek)
   q.turn('head',4*peek+10*hump(u,.36,.5),10*sin(TAU*u)*peek)
   q.turn('tail',0,12*sin(TAU*3*u)*hump(u,.72,.95))
   q.turn('gnomon',0,6*sin(TAU*u-.8))
  }],
  walk:[1.6,(q,u)=>{
   stride(q,u,diagonal,{swing:16,length:4,lift:.7})
   q.turn('heart',0,0,2*sin(TAU*u))
   q.move('head',0,0,-.6*sin(TAU*2*u))
   q.turn('head',0,5*sin(TAU*u+.5))
   q.turn('tail',0,10*sin(TAU*u-1))
   q.turn('gnomon',0,4*sin(TAU*u-1.4))
  }],
  bask:[2.6,(q,u)=>{
   const tuck=hold(u,0,.12,.62,.78),out=hold(u,.62,.78,.86,1),tilt=hold(u,.12,.3,.7,.9)
   q.move('head',0,-.6*tuck,2.6*tuck-1.6*out)
   q.turn('head',-8*tuck+14*out)
   q.turn('heart',3*tilt,0,7*tilt)
   q.move('heart',0,.35*tilt,0)
   for(const s of sides)for(const a of sides)q.move('leg'+(s+2)+(a+2),0,-.35*tilt-s*.55*tilt,0)
   q.turn('gnomon',0,-90*hold(u,.18,.5,.66,.9))
   q.turn('tail',0,8*sin(TAU*2*u)*tilt)
  }],
  hit:(q,u)=>{
   const k=recoil(u)
   q.turn('heart',4*k,0,3*k)
   q.move('head',0,0,2*k)
   q.turn('head',-10*k)
   q.turn('gnomon',0,14*k)
  }
 },
 inkwell_owl:{
  idle:[3.2,(q,u)=>{
   sink(q,.15*(1-cos(TAU*u)),['leg1','leg3'])
   const look=hold(u,.18,.28,.46,.56)
   q.turn('head',3*sin(TAU*u),38*look,-8*hump(u,.6,.78))
   q.size('eyes',1,shut(u,.72,3.2),1)
   for(const s of sides)q.turn('wing'+(s+2),0,0,s*10*hump(u,.84,.95))
   q.turn('tail',-6*hump(u,.84,.97))
  }],
  walk:[.8,(q,u)=>{
   stride(q,u,[['leg1',0],['leg3',PI]],{swing:20,length:4,lift:1})
   q.turn('heart',0,0,6*sin(TAU*u))
   q.move('head',0,0,-.9*sin(TAU*2*u))
   q.turn('head',0,0,-5*sin(TAU*u))
   for(const s of sides)q.turn('wing'+(s+2),0,0,s*(3+3*sin(TAU*2*u)))
   q.turn('tail',0,8*sin(TAU*u-.7))
  }],
  swivel:[2.6,(q,u)=>{
   const left=hold(u,.04,.22,.4,.5),right=hold(u,.44,.6,.8,.96)
   q.turn('head',4*left,115*left-115*right,8*right)
   q.size('eyes',1,shut(u,.47,2.6),1)
   for(const s of sides)q.turn('wing'+(s+2),0,0,s*24*hump(u,.86,.99))
   sink(q,.3*hump(u,.4,.55),['leg1','leg3'])
  }],
  hit:(q,u)=>{
   const k=recoil(u)
   q.turn('heart',7*k,0,4*k);q.move('heart',0,0,1*k)
   q.turn('head',8*k,0,-10*k)
   for(const s of sides)q.turn('wing'+(s+2),0,0,s*30*k)
   q.size('eyes',1,1-.85*hump(u,0,.4),1)
  }
 },
 comet_moth:{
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
 metronome_fox:{
  idle:[3.2,(q,u)=>{
   sink(q,.18*(1-cos(TAU*u)),quad)
   const ticks=hump(u,.56,.86)
   q.turn('tail',0,0,5*sin(TAU*u)+20*ticks*sin(TAU*4*u))
   q.turn('head',2*sin(TAU*2*u),10*sin(TAU*u-.3)-4*ticks*sin(TAU*4*u-.5))
   for(const s of sides)q.turn('ear'+(s+2),-14*hump(u,.2,.3)*(s<0?1:.4))
  }],
  walk:[.8,(q,u)=>{
   stride(q,u,diagonal,{swing:26,length:6,lift:1})
   q.turn('heart',1.5*sin(TAU*2*u))
   q.turn('head',-3*sin(TAU*2*u+.6),5*sin(TAU*u))
   q.turn('tail',-6,0,8*sin(TAU*u-.9))
   for(const s of sides)q.turn('ear'+(s+2),-5*sin(TAU*2*u-.4))
  }],
  tick:[2.4,(q,u)=>{
   const w=hold(u,0,.1,.86,1)
   // Constant speed between the stops, like a metronome arm.
   const beat=4*u,tri=2*abs(beat-Math.floor(beat+.5))
   const swing=(beat%2<1?1:-1)*(1-2*tri)
   q.turn('tail',0,0,30*w*swing)
   q.turn('head',4*w,-14*w*sin(TAU*2*u-.5),-5*w*swing)
   for(const s of sides)q.turn('ear'+(s+2),-12*w*max(0,s*swing))
  }],
  hit:(q,u)=>{
   const k=recoil(u)
   q.turn('heart',6*k,0,-5*k);q.move('heart',0,0,1.2*k)
   q.turn('head',10*k,12*k)
   for(const s of sides)q.turn('ear'+(s+2),-24*k)
   q.turn('tail',0,0,-24*k)
  }
 },
 lantern_jelly:{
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
 gnomon_beetle:{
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
 chart_ferret:{
  idle:[3.2,(q,u)=>{
   sink(q,.16*(1-cos(TAU*u)),quad)
   const glance=hold(u,.1,.18,.3,.38)-hold(u,.42,.5,.62,.7)
   q.turn('head',6*hump(u,.74,.8)+6*hump(u,.82,.88),28*glance)
   q.turn('tail',2*sin(TAU*u),12*sin(TAU*u-.8))
   q.turn('tail_tip',0,14*sin(TAU*u-1.6))
   q.size('sheet',1,.125,1)
  }],
  walk:[.6,(q,u)=>{
   const a=TAU*u
   for(const [name,phase] of [['leg11',0],['leg31',.5],['leg13',PI],['leg33',PI+.5]]){
    q.turn(name,30*sin(a+phase))
    q.move(name,0,1*max(0,cos(a+phase))**2,0)
   }
   q.turn('heart',5*sin(a+.3))
   q.move('heart',0,.6*max(0,sin(a))-.4,0)
   q.turn('head',-5*sin(a+.6))
   q.turn('tail',6*sin(a-1),10*sin(a/1-1.2))
   q.turn('tail_tip',8*sin(a-1.8))
   q.size('sheet',1,.125,1)
  }],
  unroll:[2.6,(q,u)=>{
   const rear=hold(u,0,.18,.78,.95),open=hold(u,.2,.4,.62,.78)
   const pitch=34*rear
   q.turn('heart',pitch)
   q.move('heart',0,6.5*sin(pitch*PI/180),0)
   brace(q,pitch,[['leg13',8],['leg33',8]],1)
   for(const name of ['leg11','leg31'])q.turn(name,-pitch+26*rear)
   q.turn('head',-22*rear,8*sin(TAU*2*u)*open)
   q.turn('scroll',-pitch*.6)
   q.size('sheet',1,.125+.875*open,1)
   q.turn('tail',-18*rear,10*sin(TAU*3*u)*rear)
  }],
  hit:(q,u)=>{
   const k=recoil(u)
   q.turn('heart',5*k,0,-6*k);q.move('heart',0,.6*k,1.2*k)
   q.turn('head',12*k,14*k)
   q.turn('tail',20*k,0)
   q.size('sheet',1,.125,1)
  }
 },
 brass_ibis:{
  idle:[3.6,(q,u)=>{
   const lift=hold(u,.5,.6,.8,.9)
   sink(q,.15*(1-cos(TAU*u)),['leg1'])
   q.move('heart',0,0,0)
   q.turn('leg3',22*lift)
   q.move('leg3',0,.15*(1-cos(TAU*u))+3*lift,-.6*lift)
   q.turn('neck',3*sin(TAU*u-.5))
   q.turn('head',-4*sin(TAU*u-1),18*hold(u,.12,.2,.34,.42),10*hump(u,.66,.84))
   for(const s of sides)q.turn('wing'+(s+2),0,0,s*8*hump(u,.04,.14))
   q.turn('tail',4*sin(TAU*u-1.4))
  }],
  walk:[1.2,(q,u)=>{
   stride(q,u,[['leg1',0],['leg3',PI]],{swing:20,length:14,lift:1.6})
   const bob=sin(TAU*2*u)
   q.turn('neck',-6-6*bob)
   q.move('neck',0,0,-.8*bob)
   q.turn('head',6*bob)
   q.turn('heart',0,3*sin(TAU*u),2*sin(TAU*u))
   q.turn('tail',3*sin(TAU*2*u-1))
  }],
  probe:[2.6,(q,u)=>{
   const dip=hold(u,.04,.3,.76,.96),peck=hump(u,.38,.46)+hump(u,.54,.62)
   q.turn('heart',-18*dip)
   brace(q,-18*dip,[['leg1',1],['leg3',1]],1)
   q.turn('neck',-62*dip-10*peck)
   q.turn('head',-10*dip)
   q.turn('tail',16*dip)
   for(const s of sides)q.turn('wing'+(s+2),0,0,s*6*dip)
  }],
  hit:(q,u)=>{
   const k=recoil(u)
   q.turn('heart',6*k,0,5*k);q.move('heart',0,.8*k,1*k)
   q.turn('neck',14*k);q.turn('head',10*k,0,-8*k)
   for(const s of sides)q.turn('wing'+(s+2),0,0,s*28*k)
  }
 },
 cog_hedgehog:{
  idle:[3.2,(q,u)=>{
   sink(q,.14*(1-cos(TAU*u)),quad)
   const sniff=hump(u,.2,.26)+hump(u,.28,.34)+hump(u,.36,.42)
   q.turn('head',3*sniff+2*sin(TAU*u),12*hold(u,.5,.58,.72,.8))
   const bristle=1+.06*hump(u,.84,.96)
   q.size('cog',bristle,bristle,bristle)
  }],
  walk:[.5,(q,u)=>{
   stride(q,u,diagonal,{swing:32,length:2.5,lift:.6})
   q.turn('heart',2*sin(TAU*2*u),0,2*sin(TAU*u))
   q.turn('head',-3*sin(TAU*2*u+.5))
  }],
  curl:[2.6,(q,u)=>{
   const ball=hold(u,.02,.2,.74,.9),roll=smooth((u-.22)/.48)
   q.turn('heart',-360*roll)
   q.move('heart',0,2.4*ball,-6*sin(PI*roll)*0)
   q.turn('head',-46*ball)
   q.move('head',0,1*ball,2.2*ball)
   for(const s of sides)for(const a of sides){
    q.move('leg'+(s+2)+(a+2),-s*.8*ball,2*ball,-a*1.6*ball)
   }
   q.size('cog',1+.08*ball,1+.08*ball,1+.08*ball)
  }],
  hit:(q,u)=>{
   const k=recoil(u)
   q.turn('heart',-4*k,0,5*k);q.move('heart',0,0,1*k)
   q.turn('head',-18*k);q.move('head',0,0,1.2*k)
   q.size('cog',1+.1*k,1+.1*k,1+.1*k)
  }
 }
}

export function perform(p){
 const g=gaits[p.id],name=k=>'animation.modelling.'+p.id+'.'+k
 return {
  [name('idle')]:sample(g.idle[0],g.idle[1],true),
  [name('walk')]:sample(g.walk[0],g.walk[1],true),
  [name(p.action)]:sample(g[p.action][0],g[p.action][1],'hold_on_last_frame'),
  [name('hit')]:sample(.4,g.hit,'hold_on_last_frame')
 }
}

export function menagerie(rig,products){
 function make(id,action,story,span,center,width,height,yaw,pitch){
  const [j,b]=rig(id,story,span,center,width,height,yaw,pitch,action)
  return {j,b}
 }
 const tag=(id,egg)=>Object.assign(products.find(p=>p.id===id),{egg,menagerie:true})
 // Four legs with a paw cap. Legs swing from a hip inside the body.
 function legs(j,b,{x,front,back,hip,material,paw,width=3,depth=3,pawHeight=2}){
  for(const s of sides)for(const a of sides){
   const z=a<0?front:back
   j('leg'+(s+2)+(a+2),s*x,hip,z)
   b(material,s*x,(hip+1+pawHeight)/2,z,width,hip+1-pawHeight,depth)
   b(paw,s*x,pawHeight/2,z-.5,width,pawHeight,depth+1)
  }
 }
 {
  const {j,b}=make('orrery_hound','howl','The vault hound carries a tiny planet on its tail and howls whenever a star returns to its chart.',44,13,.7,1.3,.5,.18)
  b('bronze',0,10,1,8,8,12)
  b('ivory',0,6.5,0,6,2,9)
  b('gold',0,13,-5,9,3,3)
  b('jade',0,11.5,-6.6,2,2,1,45)
  legs(j,b,{x:2.5,front:-3,back:5,hip:6.5,material:'bronze',paw:'ivory'})
  j('head',0,13,-6)
  b('bronze@eyes',0,16,-9,8,7,7)
  b('ivory',0,14,-14,4,3,4)
  b('ink',0,15.5,-16,2,1,1)
  for(const s of sides){
   j('ear'+(s+2),s*3.5,18.5,-9,'head')
   b('gold',s*5.5,17,-9,2,6,4,s*24)
   b('teal',s*5.8,16.5,-11.2,1,3,1,s*24)
  }
  j('tail',0,13,6.5)
  b('bronze',0,15,9,2,2,6,0,35)
  b('ivory',0,17,11.5,2,2,2,0,35)
  j('orb',0,20.5,12,'tail')
  b('jade',0,20.5,12,3,3,3)
  b('gold',0,20.5,12,6,1,6)
  tag('orrery_hound',['#7f5236','#f2d38a'])
 }
 {
  const {j,b}=make('sundial_tortoise','bask','A slow archivist whose shell is a working sundial. It turns the gnomon to follow the vault lamps.',42,9,1.1,.9,.5,.3)
  b('ink',0,4,0,15,1,17)
  b('bronze',0,5.5,0,14,3,16)
  b('gold',0,8,0,12,2,14)
  b('bronze',0,10,0,10,2,12)
  b('azure',0,11.5,0,9,1,9)
  for(const s of sides)b('teal',s*6,8,-6.6,1,1,1)
  legs(j,b,{x:5.5,front:-5,back:5,hip:4,material:'ivory',paw:'bronze',width:4,depth:4,pawHeight:1})
  j('head',0,5,-7)
  b('ivory@eyes',0,6,-10.5,5,4,5)
  b('ivory',0,4.5,-8,3,3,4)
  j('tail',0,4,8)
  b('ivory',0,3.5,9.5,2,2,3,0,-15)
  j('gnomon',0,12,0)
  b('gold',0,14,.5,1,4,5,0,40)
  b('jade',0,16.5,-1.5,1,1,1)
  tag('sundial_tortoise',['#6d4a32','#9fd8c8'])
 }
 {
  const {j,b}=make('inkwell_owl','swivel','A night clerk in brass spectacles. It swivels its head to read two shelves at once.',40,14,.7,1.4,.45,.2)
  b('robe',0,9,0,8,10,7)
  b('ivory',0,8,-3.6,6,7,1)
  b('ink',0,4.5,0,8,1,7)
  for(const s of sides){
   j('leg'+(s+2),s*2,4.5,0)
   b('gold',s*2,3,0,1,4,1)
   b('gold',s*2,.5,-.5,3,1,3)
  }
  for(const s of sides){
   j('wing'+(s+2),s*4,13,0)
   b('robe',s*4.5,9.5,.5,1,8,6)
   b('ink',s*4.5,6,2,1,3,4)
  }
  j('tail',0,6,3.5)
  b('ink',0,5,5,4,1,4,0,-30)
  j('head',0,14,0)
  b('robe',0,17.5,0,10,7,8)
  b('ivory',0,17,-4.1,8,5,1)
  for(const s of sides){
   b('gold',s*2.5,17.5,-4.6,4,4,1)
   b('robe',s*4,22,0,2,3,2,-s*18)
  }
  b('gold',0,18,-4.9,2,1,1)
  b('bronze',0,15.5,-4.6,2,2,2,0,45)
  j('eyes',0,17.5,-5,'head')
  for(const s of sides){
   b('ink',s*2.5,17.5,-5,2,2,1)
   b('star',s*2.5-.5*s,18,-5.4,1,1,1)
  }
  tag('inkwell_owl',['#22324a','#e2a95a'])
 }
 {
  const {j,b}=make('comet_moth','dust','A pale moth that sheds glowing dust along the vault ceiling. Its jade tail marks where it has been.',48,20,.9,1.2,.5,.42)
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
  tag('comet_moth',['#f0d89c','#16c7aa'])
 }
 {
  const {j,b}=make('metronome_fox','tick','The fox keeps time for the bell ringers. Its tail swings like a metronome arm with a brass weight.',44,15,.7,1.6,.5,.18)
  b('copper',0,10,1,7,6,12)
  b('ivory',0,7,0,5,1,9)
  b('ivory',0,10.5,-5,5,4,2)
  b('gold',0,13,-4,8,2,3)
  legs(j,b,{x:2,front:-3,back:5,hip:7,material:'copper',paw:'ink',width:2,depth:2,pawHeight:3})
  j('head',0,12.5,-5)
  b('copper@eyes',0,15,-8.5,8,6,6)
  for(const s of sides)b('ivory',s*3,13,-9,3,2,5)
  b('ivory',0,13.5,-13,3,3,3)
  b('ink',0,14.5,-14.6,1,1,1)
  for(const s of sides){
   j('ear'+(s+2),s*2.5,18,-8.5,'head')
   b('copper',s*2.5,19.5,-8.5,3,3,1,-s*8)
   b('ink',s*2.5,21.5,-8.5,1,1,1,-s*8)
  }
  j('tail',0,12,6)
  b('copper',0,17,7.5,4,10,4,0,-12)
  b('gold',0,18,7.8,6,2,5,0,-12)
  b('ivory',0,23.5,9,4,3,4,0,-12)
  tag('metronome_fox',['#c96d34','#fff4d5'])
 }
 {
  const {j,b}=make('lantern_jelly','pulse','A drifting lantern that lights the deep stacks. Four brass-beaded tendrils trail below its starglass core.',44,22,.8,2.2,.5,.28)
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
  tag('lantern_jelly',['#ece0bc','#0bc2bb'])
 }
 {
  const {j,b}=make('gnomon_beetle','unfold','A brass beetle with a gnomon horn. It opens its wing cases to show the hour dial underneath.',40,7,.9,.7,.55,.4)
  b('ink',0,6,0,10,5,12)
  b('jade',0,8.5,1,8,1,9)
  b('gold',0,5,-6,11,2,2)
  for(const s of sides){
   j('shell'+(s+2),s*.5,9,1)
   b('bronze',s*2.75,9.5,1,5,2,12)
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
  tag('gnomon_beetle',['#1e192e','#f8d78c'])
 }
 {
  const {j,b}=make('chart_ferret','unroll','A ferret courier that carries rolled star charts across the stacks. It sits up to unroll one for anyone who asks.',46,11,.7,1.1,.5,.22)
  b('wax',0,6.5,1,6,5,18)
  b('ivory',0,4.5,0,4,1,14)
  legs(j,b,{x:2,front:-6,back:8,hip:4.5,material:'ink',paw:'ink',width:2,depth:2,pawHeight:1})
  j('head',0,7.5,-7)
  b('wax@eyes',0,8.5,-10.5,6,5,5)
  b('ink',0,9,-13.1,6,1,1)
  b('ivory',0,7,-14,3,2,3)
  b('ink',0,7.5,-15.6,1,1,1)
  for(const s of sides)b('ink',s*2.5,11.5,-10,2,2,1)
  j('tail',0,6.5,10)
  b('wax',0,6.5,13.5,3,3,7)
  j('tail_tip',0,6.5,17,'tail')
  b('ink',0,6.5,18.5,3,3,3)
  j('scroll',0,10.5,2)
  b('ivory',0,10.5,2,10,3,3)
  for(const s of sides)b('gold',s*5.5,10.5,2,1,4,4)
  b('vermillion',0,10.5,.2,2,2,1)
  b('bronze',0,9,2,7,1,4)
  j('sheet',0,10.5,2,'scroll')
  b('azure',0,14.5,2.5,8,8,1)
  tag('chart_ferret',['#f0d89c','#2b243b'])
 }
 {
  const {j,b}=make('brass_ibis','probe','A wading ibis on brass legs that sounds the floor for hidden drawers with its curved beak.',50,17,.7,2,.55,.16)
  b('ivory',0,17,1,7,7,10)
  b('ivory',0,14,1,5,1,8)
  for(const s of sides){
   j('leg'+(s+2),s*2,14,1)
   b('gold',s*2,7.5,1,1,14,1)
   b('gold',s*2,.5,0,3,1,4)
  }
  for(const s of sides){
   j('wing'+(s+2),s*3.5,19,-1)
   b('ivory',s*4,17.5,2,1,6,9)
   b('ink',s*4,16,6.5,1,3,4)
  }
  j('tail',0,17,6)
  b('ink',0,17,7.5,4,2,3,0,-20)
  j('neck',0,19,-3)
  b('ivory',0,23,-4,2,8,2,0,10)
  j('head',0,27,-5,'neck')
  b('ink@eyes',0,27.5,-6,3,3,4)
  b('bronze',0,26.5,-9.5,1,1,4,0,-15)
  b('bronze',0,24.5,-12.5,1,1,4,0,-48)
  b('gold',0,26,-4,3,1,2)
  tag('brass_ibis',['#fff4d5','#1e192e'])
 }
 {
  const {j,b}=make('cog_hedgehog','curl','A hedgehog with brass cog teeth for spines. When startled it curls into a gear and rolls away.',32,6,.6,.6,.55,.3)
  b('ink',0,4.5,.5,8,5,10)
  b('ivory',0,3,-.5,6,2,9)
  legs(j,b,{x:3,front:-3,back:4,hip:2.5,material:'ink',paw:'wax',width:2,depth:2,pawHeight:1})
  j('cog',0,7,1)
  b('bronze',0,7.5,1,10,5,11)
  for(let i=-2;i<=2;i++){
   b('gold',0,10.6,1+i*2.4,2,2,2,45)
   for(const s of sides)b('gold',s*5.2,8.6,1+i*2.4,2,2,2,45)
  }
  b('jade',0,10.5,1,4,1,2)
  j('head',0,4,-4)
  b('wax@eyes',0,4.5,-6.5,6,5,5)
  b('wax',0,3.5,-10,2,2,3)
  b('ink',0,4,-11.6,2,1,1)
  for(const s of sides)b('wax',s*2.5,7.5,-6.5,2,2,1)
  tag('cog_hedgehog',['#bf904e','#2b243b'])
 }
}
