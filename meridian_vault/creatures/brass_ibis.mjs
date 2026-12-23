import {TAU,smooth,hump,hold,clamp,sides} from '../kit.mjs'
import {keys,ring} from '../rig.mjs'
const {sin,cos,PI,abs,atan2,min,max}=Math
const deg=180/PI
// A box along the line from one [y,z] point to another. It reaches past both ends to close the bend.
const rod=(b,paint,x,[ay,az],[by,bz],w,h,d,shift=0)=>{
 const a=atan2(bz-az,by-ay)
 b(paint,x,(ay+by)/2+shift*cos(a),(az+bz)/2+shift*sin(a),w,h,d,0,a*deg)
}
// The beak as [paint, width, height, length, pitch], each piece thinner and steeper than the last.
const curve=[['horn:brass@base',3,3,6,-6],['horn:brass',3,3,5,-20],['horn:brass',2,3,4,-33],['horn:brass',2,2,4,-47],['horn:burnt',1,2,5,-60]]
// The S of the neck and the root of the beak, as [y,z] points.
const S=[[21,-3.5],[25.6,-7.4],[31.5,-8.6],[36,-6.4]],ridge=[37.5,-10.5]

// The neck and the beak move in the plane of [y,z]. A positive turn leads from up to back.
const swing=([y,z],a)=>[y*cos(a/deg)-z*sin(a/deg),y*sin(a/deg)+z*cos(a/deg)]
const add=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k]
const hub=[18,1],tip=curve.reduce(([y,z],[,,,d,a])=>[y+sin(a/deg)*d,z-cos(a/deg)*d],[ridge[0]-.5,ridge[1]+.87])
const pouch=[35.75,-13.5]
// Pose the body, then bend the neck until the head rests at a spot of the room. `bend` is the wanted
// curve of the neck in degrees and `tap` aims the tip of the beak instead of the head.
const crane=(q,{lean=0,rise=0,shift=0,bend=[0,0,0],nod=0,head=[0,0],tap,mix=1})=>{
 q.turn('torso',lean);q.move('torso',0,rise,shift)
 const room=p=>add(add(hub,[rise,shift]),swing(add(p,hub,-1),lean)),local=p=>add(hub,swing(add(add(p,hub,-1),[rise,shift],-1),-lean))
 const t=[...bend]
 const chain=()=>{let a=0;return t.reduce((list,v,i)=>[...list,add(list[i],swing(add(S[i+1],S[i],-1),a+=v))],[S[0]])}
 let goal=add(S[3],head)
 if(tap){
  const free=room(chain()[3]),aim=add(tap,swing(add(tip,S[3],-1),nod),-1)
  // On its way down the neck unrolls along its own curve, and the tip finds its spot at the end.
  goal=add(goal,add(free,goal,-1),smooth(mix/.25));goal=add(goal,add(aim,goal,-1),smooth((mix-.6)/.4))
 }
 goal=local(goal)
 for(let n=0;n<24;n++){
  const P=chain(),e=add(goal,P[3],-1),J=P.slice(0,3).map(p=>{const v=add(P[3],p,-1);return [-v[1],v[0]]})
  const sum=(i,k)=>J.reduce((m,c)=>m+c[i]*c[k],0),A=sum(0,0)+.5,B=sum(0,1),D=sum(1,1)+.5,det=A*D-B*B
  const f=[(D*e[0]-B*e[1])/det,(A*e[1]-B*e[0])/det]
  // Small steps keep the neck on the wanted side.
  J.forEach((c,i)=>{t[i]+=max(-9,min(9,deg*(c[0]*f[0]+c[1]*f[1])))})
 }
 t.forEach((v,i)=>q.turn('neck'+(i+1),v))
 q.turn('head',nod-lean-t[0]-t[1]-t[2])
}
// Toes close and curl as a foot leaves the floor and spread again before it lands.
const curl=(q,k,w)=>{
 q.turn('mid'+k,-40*w);q.turn('hind'+k,24*w)
 for(const a of sides)q.turn('toe'+k+(a+2),-36*w,a*11*w)
}

// Brass brows drop over the eyes and leave a dark lash line. Both wings open from the shoulder.
const lids=(q,a,b=a)=>{q.size('lid1',1,1+3.3*min(a,.64));q.size('lid3',1,1+3.3*min(b,.64))}
const blink=(t,...at)=>max(...at.map(v=>hump(t,v-.1,v+.1)))
const wings=(q,out,back=0)=>{for(const s of sides){q.turn('wing'+(s+2),back,0,s*out);q.turn('fold'+(s+2),0,0,s*out*.3)}}

// Calm plumage: one soft shade under a lit edge, a quiet back and a cool shaded belly.
const plumage=({x,y,W,H,side})=>{
 if(side==='bottom')return (x+y)%4?1:2
 const v=y%4,m=(x+(y/4&1)*2+(W>>2))%4
 if(side==='top')return v===2&&m===1?3:4
 return y===0?5:y===H-1&&H>3?2:v===2&&m===0||v===3&&m!==0&&y<H-2?3:4
}

export default {
 id:'brass_ibis',action:'probe',
 story:'A wading ibis on brass legs that sounds the floor for hidden drawers with its curved beak.',
 view:{span:54,center:20.5,yaw:.7,pitch:.18},size:{width:.8,height:2.4},egg:['#f4ecdc','#241f38'],
 limbs:{leg1:{shin:'shin1',paw:'paw1',bend:[0,0,1]},leg3:{shin:'shin3',paw:'paw3',bend:[0,0,1]}},
 springs:{crest:{hz:2.6,damp:.3,limit:26},tag:{hz:2.4,damp:.22,limit:40,hang:.85},tail:{hz:3,damp:.45,limit:12},tip1:{hz:2.6,damp:.4,limit:12},tip3:{hz:2.6,damp:.4,limit:12}},
 ramps:{
  milk:'6f7199 a09fbb c6c0cc e0d6d0 f5ebdb fff9ea',
  soot:'0d0d1c 17182e 242643 363a60 525a8a 8089b8',
  brass:'5c2f1d 8a4d24 b9772f dc9c3f f3c465 ffe9a4',
  burnt:'1f1220 34192a 4d2830 6b3a35 8c553f c08a5c'
 },
 inks:{c:'f6c766',C:'c9772c',a:'1c1d39',v:'3a4078'},
 surfaces:{
  plumes:plumage,
  // Smooth skin with one lit ridge.
  skin:({x,y,W,H,side})=>side==='bottom'?(x%2?1:0):side==='top'?(x===0||x===W-1||y===0?2:3):y===0?3:y>=H-1?1:2,
  // The bare neck: one shade per edge, so its pieces join without a seam.
  nape:({x,W,side})=>side==='bottom'?0:side==='top'?2:x===0?1:side==='front'&&x===W>>1?3:2,
  // A polished beak: warm ridge, lit flank and a dark mouth line.
  horn:({x,y,W,H,side})=>side==='top'?(W<2?4:x===(W-1)/2?'e6ab4b':3):side==='bottom'?(x===(W-1)/2?1:0):H<3?(y?2:4):y===0?4:y===1?3:1,
  // Turned brass rods with a highlight down the middle.
  rodded:({x,y,W,H,side})=>side==='top'?3:side==='bottom'?1:y===0||y===H-1?2:x===0?4:3,
  // Long dark plumes with a blue sheen on every shaft.
  silk:({x,y,W,H,side})=>side==='bottom'?(x%2?1:0):side==='top'?(x%2?1:y%4===1?4:3):y===0?3:(x+y)%4===0?3:y===H-1?1:2
 },
 marks:{
  // The pupils wrap around the corners of the head, so they show from the front and from the side.
  eye1:{front:['cc','Wc','kc','cc'],side:['cccc','Wkkc','kkkc','cccc']},eye3:{front:['cc','cW','ck','cc'],side:['cccc','Wkkc','kkkc','cccc']},
  // A dark nostril slit close to the face.
  base:{side:['......','...11.','......']},
  // A keyhole plate from some long lost drawer.
  hole:{front:['555','4k4','4k4','323'],back:['444','333','333','222']},
  // White coverts in two scalloped rows above the black flight feathers.
  wing:{side:[
   '555555555',
   '444444444',
   '444444444',
   '444444444',
   '442442442',
   '442a42a42',
   '4aavaavaa',
   '3aavaavav'],front:['4','4','4','4','4','4','3','3']},
  fold:{side:[
   '555555',
   '444444',
   '442442',
   'a42a42',
   'aavaav',
   'vaavaa'],back:['4','4','3','a','v','a']},
  lens:{side:['tT','Jt']},
  gem:{front:['WT','Tt'],back:['WT','Tt'],side:['TT','tt'],top:['WT','TT']}
 },
 build({j,b}){
  j('torso',0,18,1)
  b('plumes:milk',0,20.75,.5,8,9,10,0,14)
  rod(b,'plumes:milk',0,[18.5,-1.75],[23.5,-5],6,7,6,.6)
  b('plumes:milk',0,20,6.75,6,6,5,0,24)
  j('tail',0,20,8.5,'torso')
  b('plumes:milk',0,18.5,9.75,5,5,4,0,30)
  b('silk:soot',0,17,13,5,2,8,0,40)
  b('silk:soot',0,15.25,14,3,1,9,0,48)
  for(const s of sides){
   const k=s+2
   j('wing'+k,s*4,25,-2.5,'torso')
   b('plumes:milk@wing',s*4.6,21.75,1.25,1,8,9,s*3,16)
   j('fold'+k,s*4.5,22,5,'wing'+k)
   b('plumes:milk@fold',s*4.35,19.75,7.25,1,6,6,s*3,27)
   j('tip'+k,s*4.25,18.5,9.5,'fold'+k)
   b('silk:soot',s*4.1,16.75,12,1,4,8,s*3,40)
  }
  for(const s of sides){
   const k=s+2,x=s*2.75
   j('leg'+k,x,17,1,'torso')
   rod(b,'plumes:milk',x,[17.5,.8],[12.75,3],3,5,4)
   rod(b,'rodded:brass',x,[13.5,2.7],[9,4.75],2,5,2)
   j('shin'+k,x,9,4.75,'leg'+k)
   rod(b,'rodded:brass',x,[9,4.75],[1,1],1,8,1)
   b('plate:brass',x,9,4.75,3,3,3)
   b('plate:brass',x,9,4.75,2,3,3,0,45)
   b('jade@lens',x,9,4.75,4,2,2)
   j('paw'+k,x,1.25,1,'shin'+k)
   b('rodded:brass',x,1.25,.75,2,1,2)
   j('mid'+k,x,1,0,'paw'+k)
   b('rodded:brass',x,.5,-2.5,1,1,5)
   j('hind'+k,x,1,1.5,'paw'+k)
   b('rodded:brass',x,.75,2.5,1,1,2,0,-8)
   for(const a of sides){
    const r=(a===s?32:24)/deg
    j('toe'+k+(a+2),x,.75,.5,'paw'+k)
    b('rodded:brass',x+a*sin(r)*3,.75,.25-cos(r)*3,1,1,4,0,0,-a*r*deg)
   }
  }
  j('neck1',0,...S[0],'torso')
  rod(b,'plumes:milk',0,S[0],S[1],4,7,4,-.4)
  rod(b,'plain:brass',0,S[0],S[1],5,1,5,3)
  j('tag',0,24.5,-9.75,'neck1')
  b('plain:gold',0,24,-9.75,1,2,1)
  b('plain:brass@hole',0,21.5,-9.75,3,4,1)
  j('neck2',0,...S[1],'neck1')
  rod(b,'nape:soot',0,S[1],S[2],3,7,3,.1)
  j('neck3',0,...S[2],'neck2')
  rod(b,'nape:soot',0,S[2],S[3],3,7,3,.5)
  j('head',0,...S[3],'neck3')
  b('skin:soot',0,37.5,-7.75,7,6,6)
  b('skin:soot',0,40.5,-7.25,5,1,5)
  b('skin:soot',0,37.25,-4,5,4,2)
  j('crest',0,39.25,-4,'head')
  for(const [x,y,z,d,pitch,yaw] of [[0,39.75,-.5,7,-12,0],[-1.25,38.5,.25,7,4,8],[1.25,38.5,.25,7,4,-8],[0,37,-.25,6,24,0]])b('silk:soot',x,y,z,1,1,d,0,pitch,yaw)
  j('eyes',0,38,-9,'head')
  for(const s of sides)b('plain:cream@eye'+(s+2),s*2.75,38,-9,2,4,4)
  for(const s of sides){
   j('lid'+(s+2),s*3,40.25,-9.25,'head')
   b('plain:brass',s*3,39.75,-9.25,2,1,4)
  }
  // The find: a glowing drawer pull, small enough to wait inside the root of the beak.
  j('find',0,...pouch,'head')
  b('jade@gem',0,pouch[0]-.4,pouch[1],2,2,2,0,0,45)
  b('plain:gold',0,pouch[0]+.8,pouch[1],2,1,1)
  j('beak',0,36,-10.5,'head')
  // The pieces share the line of their ridge, so the curve has no steps.
  let [y,z]=ridge
  for(const [paint,w,h,d,pitch] of curve){
   const a=pitch/deg,up=-h/2
   b(paint,0,y+sin(a)*d/2+cos(a)*up,z-cos(a)*d/2+sin(a)*up,w,h,d,0,pitch)
   y+=sin(a)*d;z-=cos(a)*d
  }
 },
 clips:{
  idle:[5,(q,u,t)=>{
   const breath=.5-.5*cos(TAU*2*u)
   // A sharp look sideways with one eye, then a rest on one leg with a folded neck, then a shake of the feathers.
   const look=keys(t,[0,0],[.5,0],[.72,37,'out'],[1.15,37],[1.4,-13,'out'],[1.75,-13],[2,0],[5,0])
   const tilt=keys(t,[0,0],[.5,0],[.72,-4,'out'],[1.15,-4],[1.4,15,'out'],[1.75,15],[2,0],[5,0])
   const up=hold(t,2.05,2.6,3.6,4.05),lean=hold(t,1.95,2.4,3.7,4.15),shake=hold(t,4.2,4.3,4.5,4.7)*sin(TAU*7*t)
   const puff=hold(t,4.1,4.28,4.48,4.75)
   q.move('torso',-1.9*lean,0,0);q.turn('torso',0,0,3*lean+1.5*shake)
   crane(q,{lean:1.5*up+2*puff,rise:.18*breath+.25*up+.3*puff,nod:-3*hump(t,.45,.75)-5*up+5*puff,head:[-.25*breath-2.9*up+.8*puff,2*up-.4*puff]})
   q.turn('neck1',0,.12*look,-2.4*lean-1.5*shake);q.turn('neck2',0,.2*look);q.turn('head',0,.68*look+7*shake,tilt+4*shake)
   q.foot('leg3',{y:7*up,z:1.2*up,x:-.9*up,pitch:-24*up});curl(q,3,up)
   lids(q,max(blink(t,.6,1.3,1.9,2.9,4.4),.45*hold(t,2.6,2.8,3.3,3.5)),max(blink(t,.6,1.27,1.9,2.9,4.4),.45*hold(t,2.6,2.8,3.3,3.5)))
   wings(q,1.2*breath+15*puff+5*abs(shake));q.turn('tail',2*breath-5*puff,13*hold(t,4.2,4.35,4.55,4.8)*sin(TAU*5*t))
  }],
  walk:[1.3,(q,u)=>{
   const duty=.62,reach=4.6
   q.walk(u,{gait:'biped',duty,reach,lift:5.8,toe:30,roll:2.5,yaw:3})
   for(const s of sides){
    const k=((u+(s<0?0:.5))%1-duty)/(1-duty)
    curl(q,s+2,hold(k,.02,.25,.5,.93))
   }
   // The body vaults over the standing leg and leans across it.
   const a=TAU*(u-duty/2),step=(2*u)%1,wait=.66
   q.move('torso',-.7*cos(a),0,0);q.turn('neck1',0,-3*cos(a),-3.5*cos(a))
   // The head waits in the room while the body passes under it, then thrusts forward as the foot lands.
   const span=reach/duty*wait/2,k=(step-wait)/(1-wait)
   const z=step<wait?-span+2*span*step/wait:span-2*span*smooth(k)
   crane(q,{lean:1.2*sin(2*a),rise:.25*cos(2*a),nod:step<wait?0:-4*sin(PI*k),head:[step<wait?0:-.5*sin(PI*k),z]})
   q.turn('tail',2.5*sin(2*a+.6),-4*cos(a))
   for(const s of sides)q.turn('wing'+(s+2),0,0,s*(1+1.2*sin(2*a)))
  }],
  probe:[3.2,(q,u,t)=>{
   // Three taps at three spots, a pause to listen, one hard jab and up with the find.
   const w=keys(t,[0,0],[.2,0],[.55,1],[1.95,1],[2.42,0],[3.2,0])
   const high=keys(t,[0,4],[.55,3.5],[.65,0,'in'],[.7,0],[.8,3,'out'],[.9,0,'in'],[.95,0],[1.05,3,'out'],[1.15,0,'in'],[1.2,0],[1.4,5.5,'out'],[1.65,5.5],[1.7,7],[1.8,0,'in'],[1.85,.1],[1.95,.1],[3.2,0])
   const far=keys(t,[0,-25],[.7,-25],[.85,-27.5],[.95,-27.5],[1.1,-24.5],[1.2,-24.5],[1.4,-25.5],[1.7,-26],[3.2,-26])
   const yaw=keys(t,[0,0],[.25,0],[.55,9],[.7,9],[.85,-8],[.95,-8],[1.1,2],[1.65,2],[2.2,0],[3.2,0])
   const jab=keys(t,[0,0],[1.7,0],[1.8,1,'in'],[1.95,.9],[2.2,0],[3.2,0]),tug=hold(t,1.8,1.85,1.92,2)*sin(TAU*9*t)
   const hear=hold(t,1.22,1.36,1.6,1.7),wary=hump(t,0,.4),proud=hold(t,2.15,2.45,2.76,2.9),gulp=hump(t,2.74,3.1)
   q.turn('torso',0,yaw)
   crane(q,{lean:-18*w-5*jab+3*wary+2*proud,rise:-1.2*w-1.4*jab+.3*proud,shift:1.6*w+.6*jab,bend:[10*w,-55*w,-68*w],nod:-42*w-9*wary+9*proud+20*gulp+2*tug,
    head:[-1*wary+1.2*proud+.8*gulp,.8*wary-.6*proud+.8*gulp],tap:[high+.2,far],mix:w})
   q.turn('head',0,-6*hear+3*tug,24*hear)
   lids(q,max(blink(t,.3,1.5,2.95),.6*hold(t,1.75,1.8,1.95,2.05)),max(blink(t,.3,2.95),.6*hold(t,1.75,1.8,1.95,2.05)))
   wings(q,2*w+12*hold(t,1.75,1.85,2.05,2.35)+4*proud);q.turn('tail',7*w+8*jab-3*proud,2*tug)
   const got=keys(t,[0,0],[2.1,0],[2.3,1,'back'],[2.76,1],[2.9,0],[3.2,0])
   // It shrinks to nothing, moves to the tip unseen and grows there. The way back is the same.
   if(t>1.77&&t<3.03){const v=.01+1.45*got;q.size('find',v,v,v)}
   if(t>1.87&&t<2.97)q.move('find',0,tip[0]-pouch[0]-1.2*got,tip[1]-pouch[1])
  }],
  hit:[.4,(q,u)=>{
   // The neck folds away from the blow, both wings flare and one foot starts a step.
   const k=keys(u,[0,0],[.22,1,'snap'],[.38,.9],[.78,-.12],[1,0]),step=hump(u,.05,.75)
   q.turn('torso',0,0,-4*k);q.move('torso',-.5*k,0,0)
   crane(q,{lean:9*k,rise:-.4*k,shift:1.5*k,nod:13*k,head:[-1.1*k,4.4*k]})
   q.turn('neck1',0,5*k);q.turn('head',0,8*k,9*k)
   q.foot('leg3',{y:3*step,z:.8*step,pitch:-8*step});curl(q,3,.6*step)
   wings(q,46*max(k,-.02),-6*k);q.turn('tail',-16*k,0,4*k)
   lids(q,hold(u,0,.1,.55,.85))
  }]
 },
 death:[2.4,'The ibis staggers back with open wings, its brass legs fold beneath it and the long neck sinks forward in a curve until the beak rests on the floor.',(q,u,t)=>{
  const shock=hold(t,0,.12,.34,.6),sink=keys(t,[0,0],[.42,0],[.55,.06],[.95,1,'in'],[1.03,.965,'out'],[1.12,1,'in'],[2.4,1])
  // Two quick steps back catch the blow, then the legs give way.
  const back=6*smooth((t-.02)/.46)
  for(const [k,at] of [[3,.06],[1,.26]]){const w=(t-at)/.2;q.foot('leg'+k,{z:6*smooth(w),y:3.2*hump(w,0,1),pitch:16*hump(w,0,1)});curl(q,k,.6*hump(w,0,1))}
  // The head stays up while the legs give way. Then the neck tips over like a falling mast.
  const f=keys(t,[0,0],[1,0],[1.12,.1],[1.5,1,'in'],[1.58,.96,'out'],[1.68,1,'in'],[2.4,1]),tall=1-smooth((t-.45)/.5)
  const lean=9*shock-9*sink,rise=.5*shock-14.4*sink,shift=back+.8*shock-.5*sink
  const base=[21-14.4*sink,-3.5-.5*sink],a=12+94*f,r=15.6+1.1*f
  const up=[36+1.2*shock,-6.4+2*shock],down=[base[0]+1.5*f+r*cos(a/deg),base[1]-r*sin(a/deg)]
  const at=[0,1].map(i=>down[i]+(up[i]-down[i])*tall-(i?S[3][1]-back:S[3][0]))
  crane(q,{lean,rise,shift,bend:[-55*f,-48*f,-24*f],nod:9*shock-12*hold(t,.6,.95,1.05,1.3)+17*f,head:at})
  q.turn('torso',0,0,-7*sink+3*sin(TAU*2*t)*hold(t,.3,.4,.6,.9))
  // The neck lies in an open S beside the feet and its keyhole plate slides out flat.
  q.turn('neck1',0,-16*f);q.turn('neck2',0,0,-6*f);q.turn('neck3',0,0,14*f);q.turn('head',0,3*f,-4*sink*(1-f)+10*f);q.turn('crest',-30*f)
  q.turn('tag',-8*smooth(1.7*f));q.firm(max(smooth((t-1.05)/.15),hold(t,.6,.75,.95,1.05)),'tag')
  lids(q,max(-.15*shock,.45*smooth((t-.7)/.25),smooth((t-1.3)/.25)))
  const flop=smooth((t-.88)/.16)
  for(const s of sides){
   const k=s+2
   q.turn('wing'+k,-3*sink,0,s*(48*shock+(s>0?33:12)*flop+9*ring(t,.95,2.4,5)));q.turn('fold'+k,-5*sink,0,s*(12*shock+4*flop));q.turn('tip'+k,-5*sink)
  }
  q.turn('tail',10*shock-12*sink)
  q.land(1,'tag','crest')
 }]
}
