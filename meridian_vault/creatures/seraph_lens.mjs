import {TAU,clamp,smooth,hump,hold,recoil,sides,drop} from '../kit.mjs'
import {brass,plume,starmap} from '../surfaces.mjs'
const {sin,cos,PI,abs,exp,max,floor,sign}=Math

// Six wings around the lens: direction in degrees clockwise from the top, quill lengths and the depth layer
// in which the wing covers the eye. Opposite wings share a layer because their tips only meet in the middle.
const wings=[
 {a:33,quills:[13,12,10,8],layer:0},{a:86,quills:[13,12,10,8],layer:2},{a:143,quills:[13,12,10,8],layer:1},
 {a:-143,quills:[13,12,10,8],layer:0},{a:-86,quills:[13,12,10,8],layer:2},{a:-33,quills:[13,12,10,8],layer:1}
]
const Y=31,root=9.7,wrist=19.7,deep=4
// A point of a wing: distance from the lens, offset toward the trailing edge and depth.
const on=(a,r,m=0,z=deep)=>{const t=a*PI/180,s=sign(a);return [r*sin(t)+s*m*cos(t),Y+r*cos(t)-s*m*sin(t),z]}
const tip=({a,quills})=>on(a,wrist+quills[0])
const wrap=v=>((v+180)%360+360)%360-180
const mix=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k)

// Lift moves a wing against its trailing edge, sweep brings it forward. Bend and curl do the same at the wrist.
function wing(q,i,lift=0,sweep=0,bend=0,curl=0){
 const {a}=wings[i],t=a*PI/180,s=sign(a)
 q.turn('shutter'+i,-sweep*cos(t),sweep*sin(t),s*lift)
 q.turn('feather'+i,-curl*cos(t),curl*sin(t),s*bend)
}
// Fold a wing in front of the eye. The wrist swings back and out while the quills come forward to the pupil.
function fold(q,i,k){
 if(k<=0)return
 const w=wings[i],t=w.a*PI/180,end=tip(w),goal=mix(end,on(w.a,w.layer===2?2:1.2,0,-13.4-2*w.layer),k)
 // The elbow stays on the same side of the line from the shoulder to the goal.
 const out=(goal[0]*sin(t)+(goal[1]-Y)*cos(t))-root,far=goal[2]-deep+2.6*k,d=Math.hypot(out,far)
 // The shoulder slides forward along the barrel. The broad vanes slip under the arm so that neighbors pass each other.
 q.move('shutter'+i,0,0,-2.6*k)
 q.turn('vane'+i,0,0,sign(w.a)*17*smooth(1.6*k))
 q.limb(['shutter'+i,'feather'+i],q.at('heart',goal),{end,pole:[-far/d*sin(t),-far/d*cos(t),out/d]})
}
// Close both lids by a share of their way. At 1 the edges meet in front of the pupil.
const lids=(q,up,low=up)=>{q.turn('lid_up',-39.5*up);q.turn('lid_low',35.5*low)}
const calm={up:.3,low:.14}
const blink=(q,u,length,...at)=>{const k=max(0,...at.map(a=>hump(u,a-.11/length,a+.13/length)));lids(q,(1-calm.up)*k,(1-calm.low)*k)}
const look=(q,x,y)=>q.move('socket',x,y,0)

export default {
 id:'seraph_lens',action:'unseal',
 story:'Six feathered wings guard one great survey lens. The dial around its pupil measures the distance between stars.',
 view:{span:76,center:31,yaw:.55,pitch:.12},size:{width:1.3,height:3.1},egg:['#e8dcc0','#1bbfa7'],
 build({j,b}){
  const wheel=(paint,r,z,w,h,d,step=.35)=>{for(let n=0;n<8;n++){const t=n*PI/4;b(paint(n),r*sin(t),Y+r*cos(t),z+(n%2?step:0),w,h,d,-n*45)}}
  // The housing: an enamelled barrel with a gold bezel in front and a brass cap behind.
  j('heart',0,Y,2,null)
  b('shell',0,Y,2,17,7,9);b('shell',0,Y,2,7,17,8)
  b('shell',0,Y,2,17,7,7,45);b('shell',0,Y,2,17,7,6,-45)
  wheel(n=>n%2?'bronze':'gold',7.2,-2.3,6,2,2)
  b('cap',0,Y,6.6,12,12,2);b('cap',0,Y,6.2,12,12,2,45)
  b('gold',0,Y,7.6,6,6,2,45)
  b('prism',0,Y,8.6,3,3,2)
  // A small crest between the upper wings.
  b('gold',0,Y+9.4,3.5,4,3,4);b('prism',0,Y+11.8,3.5,2,2,2,45)
  // The eyeball: three facets of polished ivory.
  b('sclera',0,Y,-2.5,12,8,5);b('sclera',0,Y,-2.2,8,12,5);b('sclera',0,Y,-1.9,9,9,5,45)
  j('reticle',0,Y,-5.5,'heart')
  wheel(n=>n%2?'dialdark':'dial',5.4,-5.55,5,2,2,.4)
  for(let n=0;n<4;n++){const t=n*PI/2;b('jade',5.4*sin(t),Y+5.4*cos(t),-6.45,1,1,1)}
  j('socket',0,Y,-5,'heart')
  b('iris',0,Y,-5,6,4,2);b('iris',0,Y,-4.65,4,6,2)
  j('pupil',0,Y,-6,'socket')
  b('slit',0,Y,-5.9,2,3,1)
  j('glint',1.4,Y+1.4,-6,'socket')
  b('star',1.35,Y+1.35,-6.3,2,2,1)
  // Two lids turn around the eyeball like the visor of a helmet.
  const lid=(name,angles,paint)=>{
   j(name,0,Y,0,'heart')
   angles.forEach((v,i)=>{const t=v*PI/180;b(paint,0,Y+9.8*sin(t),-9.8*cos(t),i?13:15,5,1,0,v)})
  }
  lid('lid_up',[56,86],'lid')
  {const t=42.5*PI/180;b('gold',0,Y+10.1*sin(t),-10.1*cos(t),14,1,1,0,42.5)}
  lid('lid_low',[-52,-82],'lid')
  wings.forEach(({a,quills},i)=>{
   const s=sign(a),at=(paint,r,m,z,w,h,d,turn=0)=>b(paint,...on(a,r,m,deep+z),w,h,d,wrap(180-a-s*turn))
   j('shutter'+i,...on(a,root),'heart')
   at('brass',root,-.2,.9,4,4,4)
   at('gold',14.7,-1.3,-.2,3,9,3)
   at('coverts',15.8,2.4,-1.5,6,7,1,4)
   j('vane'+i,...on(a,root),'shutter'+i)
   at('quill',15.2,4,1.6,9,8,1,16)
   j('feather'+i,...on(a,wrist,0,deep+.12),'shutter'+i)
   at('gold',wrist,-1,-.3,4,4,4,45)
   at('prism',wrist,-1,-2.3,2,2,1,45)
   quills.forEach((l,n)=>{
    const turn=[-2,10,23,37][n],v=a+s*turn,t=v*PI/180,[x,y]=on(a,wrist,-1+n*1.1)
    b('quill',x+(l/2+.4)*sin(t),y+(l/2+.4)*cos(t),deep-.5+.4*n,3,l,1,wrap(180-v))
   })
  })
 },
 paints:{
  // Night enamel with a gold rim at both ends of the barrel.
  shell:starmap('gold'),
  lid:starmap('gold'),
  brass,
  coverts:plume('robe','gold'),
  // Broad flight feathers: a pale shaft, combed barbs and a navy band before the pointed tip.
  quill:['ivory',({x,y,w,h,side,ramps})=>{
   const c=ramps.ivory,d=ramps.robe
   if(side==='top')return c[2]
   if(side==='bottom')return x%3===1?d[2]:'00000000'
   if(side==='left'||side==='right')return y>=h-1?'00000000':y>h-5?d[y%2?1:2]:c[y%3?2:3]
   const v=x%3,n=floor(x/3),end=h-(w>3?n%2:0)
   if(y>=end||y===end-1&&v!==1)return '00000000'
   if(y>end-5)return y===end-5?c[v===1?4:1]:d[v===1?4:v?2:3]
   if(v===1)return y<2?ramps.gold[4]:c[5]
   return c[(y+(v?1:0))%4===0?2:v?3:4]
  }],
  // Polished ivory that darkens toward the rim, with fine vermilion veins.
  sclera:['ivory',({x,y,w,h,i,j,side,patch,ramps})=>{
   if(side!=='front')return undefined
   if((x*3+y*7)%11===0&&(i<2||j<2))return ramps.copper[4]
   return ramps.ivory[i===0||j===0?3:y>h*.65?3+(patch%3===0?1:0):patch%4===1?4:5]
  }],
  // Glowing iris: bright below, deep above, rays from the pupil.
  iris:['teal',({x,y,w,h,i,j,side,ramps})=>{
   if(side!=='front')return ramps.teal[(x+y)%3?1:2]
   if(i===0||j===0)return ramps.teal[y>h/2?2:1]
   const ray=(x+y)%2
   return y>h/2?ramps.jade[ray?4:3]:ramps.teal[ray?4:3]
  }],
  slit:['ink',({y,h,ramps})=>ramps.ink[y===0||y===h-1?1:0]],
  dial:['gold',({x,y,w,h,side,ramps})=>side==='front'?ramps.gold[y===0?5:x%2?1:3]:undefined],
  dialdark:['ink',({x,y,w,h,side,ramps})=>side==='front'?(x%2?ramps.gold[y?2:4]:ramps.ink[y?1:3]):undefined],
  // The brass cap behind: concentric engraving around the key.
  cap:['bronze',({x,y,w,h,i,j,side,patch,ramps})=>{
   if(side!=='back'&&side!=='front')return undefined
   const r=max(abs(x-(w-1)/2),abs(y-(h-1)/2))
   if(r>5)return ramps.gold[y===0||x===0?4:2]
   if(floor(r)===3)return (x+y)%3?ramps.bronze[1]:ramps.gold[3]
   return ramps.bronze[patch%7===1?4:patch%5===0?2:3]
  }]
 },
 stance(q){lids(q,calm.up,calm.low)},
 clips:{
  idle:[4.8,(q,u)=>{
   // It treads the air with the middle wings while the eye jumps from star to star.
   const beat=TAU*2*u,stroke=sin(beat),late=sin(beat-.8)+sin(.8),breath=(1-cos(TAU*u))/2
   const left=hold(u,.13,.155,.3,.325),right=hold(u,.44,.465,.6,.625),up=hold(u,.74,.765,.9,.925)
   q.move('heart',0,-1.1*sin(beat-.35)-1.1*sin(.35),0)
   q.turn('heart',1.2*sin(TAU*u)+2.5*up,-6*smooth((u-.16)/.1)*(1-smooth((u-.3)/.12))+6*smooth((u-.47)/.1)*(1-smooth((u-.6)/.12)),1.4*sin(TAU*u))
   look(q,-1.05*left+1.05*right,-.3*left+.9*up)
   q.size('pupil',1+.3*breath-.25*up,1-.06*breath,1)
   blink(q,u,4.8,.12,.43,.455,.735)
   lids(q,-.2*up,-.1*up)
   for(const i of [1,4])wing(q,i,11*stroke,3*sin(beat+.9)-3*sin(.9),6*late,-4*late)
   for(const i of [0,5])wing(q,i,3.5*sin(beat-.5)+3.5*sin(.5),2*stroke,3.5*sin(beat-1.3)+3.5*sin(1.3),0)
   for(const i of [2,3])wing(q,i,-3*sin(beat-.9)-3*sin(.9),-2.5*sin(beat-.4)-2.5*sin(.4),-4*sin(beat-1.7)-4*sin(1.7),0)
  }],
  walk:[1.2,(q,u)=>{
   // Leaning into the flight, two strong strokes per cycle. The lower pair trails like a tail.
   const beat=TAU*2*u,down=sin(beat)+.22*sin(2*beat),late=sin(beat-.9)+.22*sin(2*beat-1.4)
   q.move('heart',0,1+1.5*sin(beat-1.9),.6*sin(beat-.6))
   q.turn('heart',-13+2.2*sin(beat-1.2),1.6*sin(TAU*u),1.8*sin(TAU*u+.5))
   look(q,.4*sin(TAU*u),.7)
   q.size('pupil',.85,1.05,1)
   lids(q,-.12,0)
   for(const i of [1,4])wing(q,i,5+20*down,6-9*cos(beat),13*late,-7*late)
   for(const i of [0,5])wing(q,i,-2+11*sin(beat-.35),-6-5*cos(beat-.35),8*sin(beat-1.2),0)
   for(const i of [2,3]){wing(q,i,-1-3*sin(beat-1),-24-5*sin(beat-1.2),-4*sin(beat-1.9),-9-5*sin(beat-2));q.turn('vane'+i,0,0,sign(wings[i].a)*9)}
  }],
  unseal:[2.8,(q,u,t)=>{
   // The wings close over the eye one after the other, tremble, and burst open on the found star.
   const burst=1.36,shutAt=i=>[.1,.2,0,0,.2,.1][i],open=clamp((t-burst-.13)/.17)
   const flare=t<burst?0:exp(-2.6*(t-burst))*(1-exp(-26*(t-burst))),calmly=1-smooth((t-2.15)/.55)
   const gather=hold(t,0,.55,burst,burst+.14),quake=hold(t,.75,1,burst-.02,burst+.02)*sin(TAU*13*t)
   q.move('heart',.22*quake,-2.6*gather+5.5*flare+1.1*open*calmly,.8*gather-2*flare)
   q.turn('heart',-5*gather+10*flare,0,.7*quake)
   wings.forEach((w,i)=>{
    const from=shutAt(i),k=smooth((t-from)/.62)*(1-smooth((t-burst-.03*(2-w.layer))/.2))
    fold(q,i,k)
    const out=open*calmly,shiver=.7*sin(TAU*11*t+i)*out*exp(-3*(t-burst))
    const lift=[7,3,-7][[0,5].includes(i)?0:[1,4].includes(i)?1:2]
    if(k<=0)wing(q,i,lift*(.7*out+2.2*flare)+shiver,-5*out-26*flare,lift*.5*out+7*flare*sign(lift)+2*shiver,-14*flare+3*out)
   })
   const wide=open*calmly,scan=hold(t,1.62,1.68,1.86,1.92)-hold(t,1.92,1.98,2.14,2.2)
   lids(q,(1-calm.up)*smooth(t/.3)*(1-open)-(calm.up-.02)*wide,(1-calm.low)*smooth(t/.3)*(1-open)-calm.low*wide)
   look(q,1.05*scan,.2*wide)
   q.size('pupil',1-.35*wide+.8*flare,1+.05*wide,1)
  }],
  hit:[.5,(q,u)=>{
   // The lids slam shut and the front wings flinch toward the eye.
   const k=recoil(u),slam=hump(u,-.12,.72)
   q.move('heart',0,.8*k,2.6*k)
   q.turn('heart',11*k,5*k,-5*k)
   lids(q,(1-calm.up)*slam,(1-calm.low)*slam)
   look(q,-.7*k,-.5*k)
   q.size('pupil',1-.3*k,1,1)
   for(const i of [1,4])wing(q,i,8*k,24*k,-6*k,20*k)
   for(const i of [0,5])wing(q,i,-6*k,18*k,-5*k,16*k)
   for(const i of [2,3])wing(q,i,5*k,16*k,5*k,14*k)
  }]
 },
 death:[2.4,'The eye widens, the wings lose the air and the lens falls onto its back. The feathers slap down around it and the lids close for good.',(q,u,t)=>{
  const shock=hold(t,0,.1,.4,.7),fall=drop(clamp((t-.38)/.72)),land=1.1,down=t<land?0:1-exp(-9*(t-land))*cos(15*(t-land)),hop=t<land?0:2.4*exp(-5*(t-land))*abs(sin(12*(t-land)))
  const slip=smooth((t-.3)/.8),still=smooth((t-1.5)/.6)
  q.move('heart',0,1.6*shock-21*fall,3*fall)
  q.turn('heart',-7*shock+90*smooth((t-.42)/.66)+4*(t>land?exp(-6*(t-land))*sin(14*(t-land)):0),0,7*hump(t,.3,1.1))
  lids(q,-.28*shock*(1-slip)+(1-calm.up)*smooth((t-1.35)/.75),-.1*shock+(1-calm.low)*.8*smooth((t-1.5)/.7))
  look(q,.8*hump(t,.4,1),-1*slip+.6*still)
  q.size('pupil',1-.45*shock,1,1)
  // In the fall the air bends the quills up. On the floor they go limp one after the other.
  wings.forEach((w,i)=>{
   const k=t<land?0:1-exp(-8*max(0,t-land-.03*((i*2)%5)))*cos(13*max(0,t-land-.03*((i*2)%5))),air=smooth((t-.4)/.5)*(1-clamp(k))
   const flail=10*sin(TAU*3.4*t+i*1.3)*hold(t,.05,.2,.6,.9)
   wing(q,i,flail,30*air-15*k,.8*flail,22*air+12*k)
  })
  q.land(smooth((t-.7)/.38))
  q.move('heart',0,hop,0)
 }]
}
