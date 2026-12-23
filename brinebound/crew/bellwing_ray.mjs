import {clamp,ease,ramp,fade,bump,wave} from './curves.mjs'
const {sin,cos,abs,floor,hypot,round,max,asin,PI}=Math
const deg=PI/180,both=[-1,1]
const tag=s=>s<0?'l':'r'
// Each wing is three spans from the root out: length, dihedral, hinge depth, plates as [start,width,thickness,
// front,depth] and a brass rail as [front at the hinge,front at the far end,height,depth].
const spans=[
 {len:9,tilt:14,hinge:-8,plates:[[-1.5,6,3,-13,21],[4.5,5,3,-11,17]],rail:[-13.1,-10.4,4,3]},
 {len:8.5,tilt:-2,hinge:-6,plates:[[-.5,5,2,-9,13],[4.5,4,2,-7,9]],rail:[-10.4,-5.7,3,3]},
 {len:7.5,tilt:-14,hinge:-3,plates:[[-.5,4,1,-4,6],[3.5,4,1,-1,5]],rail:[-5.7,.6,2,2]}
]
// The tail starts at the dock and arcs up over the back and out behind: rise, length, width and height of each segment.
const dock=[25.4,7],tail=[[58,6,4,3],[42,6,3,3],[16,6,2,2]]
// The bell hangs from its crown loop on the hook. Depths are measured down from that pivot.
const hang=[dock[0]+2+6*tail.reduce((n,[r])=>n+sin(r*deg),0),dock[1]+3.4+6*tail.reduce((n,[r])=>n+cos(r*deg),0)]
export function model({start,joint,box,sides,rad}){
 start('bellwing_ray','toll','A manta ray glides over the wreck with a ship bell hanging from its tail. Its brass-edged wings beat down in one deep stroke and the bell tolls the hour.',68,24,1.6,1.8,'#2f6f73',.6,.5)
 // Body: a thick core that steps up to a soft ridge and down to a pale belly.
 box('hide',0,24,-4.5,12,5,21)
 box('hide',0,27,-5,8,2,16)
 box('hide',0,28.2,-4.5,3,2,11)
 box('hide',0,21,-5,9,2,17)
 box('hide',0,24,7.5,7,4,4)
 box('hide',0,28.2,4.6,1,3,4,0,24)
 for(const s of sides)box('hide',s*4,23,9,3,1,6,0,0,s*20)
 // Head: a broad brow over a wide mouth, an eye on each corner and a loose lower jaw.
 joint('head',[0,24,-14],'body')
 box('hide',0,25.4,-17.6,11,3,6)
 box('hide',0,27,-17,7,1,5)
 box('maw',0,22.8,-17.2,9,3,5)
 for(const s of sides){
  box('hide',s*6.4,24.4,-17.8,3,4,5)
  box('lid',s*7.2,26.9,-17.8,4,1,5,s*-8)
 }
 for(const s of sides){
  joint('blink_'+tag(s),[s*7.4,24.9,-18.4],'head')
  box('eye',s*7.4,24.9,-18.4,2,3,4)
 }
 joint('jaw',[0,22,-14.4],'head')
 box('chin',0,21,-17.6,10,2,6)
 // Head fins: scoops beside the mouth that reach forward, with a tip that curls in.
 for(const s of sides){
  const reach=([x,y,z],pitch,yaw,d)=>[x-s*d*cos(pitch*rad)*sin(yaw*rad),y+d*sin(pitch*rad),z-d*cos(pitch*rad)*cos(yaw*rad)]
  const root=[s*6.3,22.6,-20.2],knee=reach(root,4,-20,4.2)
  joint('fin_'+tag(s),root,'head')
  box('fin',...reach(root,4,-20,2),2,5,5,0,4,-s*20)
  joint('curl_'+tag(s),knee,'fin_'+tag(s))
  box('fin',...reach(knee,-4,8,1.7),2,4,4,0,-4,s*8)
  box('fin',...reach(knee,-10,40,3.8),2,3,3,0,-10,s*40)
 }
 for(const s of sides){
  let x=5.5,y=24.5,parent='body'
  spans.forEach(({len,tilt,hinge,plates,rail:[a,b,high,deep]},i)=>{
   const name='wing'+(i+1)+'_'+tag(s)
   joint(name,[s*x,y,hinge],parent)
   // Along the span, above it and front to back.
   const put=(paint,u,v,z,w,h,d,yaw=0,extra=0)=>box(paint,s*(x+u*cos(tilt*rad)-v*sin(tilt*rad)),y+u*sin(tilt*rad)+v*cos(tilt*rad),z,w,h,d,s*(tilt+extra),0,-s*yaw)
   for(const [u,w,h,z,d] of plates)put('hide',u+w/2,0,z+d/2,w,h,d)
   const run=i?len+1:len,sweep=Math.atan2(b-a,run)/rad
   put('brass',run/2+(i?-.5:.4),.2,(a+b)/2,round(hypot(run,b-a)),high,deep,sweep)
   if(i)put('stud',0,.2,a+.2,3,high+1,3)
   if(i===2)put('hide',8.2,.4,4.4,3,1,4,0,34)
   // Repairs: copper plate riveted over old tears, a different place on each wing.
   if(s>0&&i===0)put('patch',5.4,1.3,.6,5,1,5,14)
   if(s<0&&i===0)put('patch',3.4,1.3,4,4,1,4,-10)
   if(s<0&&i===1)put('patch',4.6,.8,-3.4,4,1,5,24)
   x+=len*cos(tilt*rad);y+=len*sin(tilt*rad);parent=name
  })
 }
 let [y,z]=dock,parent='body'
 tail.forEach(([rise,len,w,h],i)=>{
  const [up,out]=[sin(rise*rad),cos(rise*rad)]
  joint('tail'+(i+1),[0,y,z],parent)
  parent='tail'+(i+1)
  box('whip',0,y+up*len/2,z+out*len/2,w,h,len+1,0,-rise)
  box('brass',0,y+up*.6,z+out*.6,w+1,h+1,2,0,-rise)
  y+=up*len;z+=out*len
 })
 // A gaff hook carries the bell clear of the tail, so it can swing to either side.
 box('hook',0,y+.7,z+.6,2,4,2)
 box('hook',0,y+2.2,z+3.4,2,1,4)
 box('hook',0,y+2.7,z+5.8,2,3,1)
 // Bell: hollow, with a crown loop round the hook, a straight waist and a flared lip.
 const [top,at]=hang
 joint('bell',[0,top,at],'tail3')
 for(const s of sides)box('hook',s*2,top-1.7,at,1,5,2)
 box('hook',0,top+1.3,at,5,1,2)
 box('crown',0,top-4.2,at,5,1,5)
 box('bell',0,top-5.7,at,7,2,7)
 for(const s of sides){
  box('waist',0,top-10.2,at+s*4,7,7,1)
  box('waist',s*4,top-10.2,at,1,7,7)
  box('bell',0,top-14.2,at+s*5,9,1,1)
  box('bell',s*5,top-14.2,at,1,1,9)
  box('lip',0,top-15.7,at+s*5.5,11,2,2)
  box('lip',s*5.5,top-15.7,at,2,2,9)
 }
 joint('clapper',[0,top-6.7,at],'bell')
 box('iron',0,top-9.8,at,1,7,1)
 box('iron',0,top-14.2,at,3,3,3)
 box('iron',0,top-16.1,at,1,1,1)
}
// Pale marks on the back as [distance from the spine,z,radius]. They shrink towards the tips.
const spots=[[2.4,1.6,.8],[8.6,2.4,1.2],[12.4,-2,.8],[15,1.5,1.1],[18.4,-1.8,.8],[21.6,-.6,.8],[25.4,1.4,.8],[6.5,5.4,.8]]
const chip=(x,y,n=17)=>(x*7+y*13+x*y*3)%n===0
const hide=({x,y,W,H,side,at:[X,Y,Z]})=>{
 const a=abs(X)
 if(side==='bottom'){
  if(a>1.4&&a<4.6&&Z<-4&&Z>-13&&floor(Z+a*.5)%2===0)return ['foam',1,true]
  if(y===H-1&&a>6)return ['reef',2,true]
  const tone=a<9?5:a<15?4:a<22?3:2
  // A shaded rim and a few pores keep the belly soft without cluttering it.
  if(W>2&&(!x||x===W-1)||!y||y===H-1)return ['foam',tone-1,true]
  return ['foam',a>6&&chip(x+floor(a),y,19)?tone-2:tone,true]
 }
 if(side!=='top'){
  if(side==='front'&&Z<-18)return ['reef',y===H-1?0:y?2:3,true]
  if(H>2&&y===H-1)return ['foam',3,true]
  return ['reef',y?1:3,true]
 }
 // The brow stays dark and plain so the eyes stand out.
 if(Z<-14.2&&Y>26)return ['reef',y===H-1?4:a<1.6?1:y&&x&&x<W-1?2:3,true]
 // The shoulder chevron of a manta, a second faint one behind it, then dark along the spine.
 const c=floor(Z+12.9)-floor(a/2)
 if(a>.8&&a<15&&c>=0&&c<(a<10?2:1))return ['foam',c?4:5,true]
 if(a>.8&&a<10&&c===5)return ['reef',4,true]
 if(spots.some(([u,z,r])=>hypot(a-u,Z-z)<r))return ['foam',a>18?3:4,true]
 if(!y)return ['reef',4,true]
 // Soft bands follow the wing's outline instead of noise.
 const band=sin(a*.42)+cos((Z+4-a*.25)*.62)
 return ['reef',y===1||band>.9?3:c>0&&c<5||band<-1.25?1:2,true]
}
// Shaded like a turned casting: a hot streak left of the middle and a dark right edge.
const turned=(x,W)=>{const u=(x+.5)/W;return u<.14?2:u<.34?4:u<.6?3:u<.84?2:1}
const inner=({side,at:[X,,Z]})=>side==='x-'&&X>0||side==='x+'&&X<0||side==='front'&&Z>hang[1]||side==='back'&&Z<hang[1]
const casting=(a,tone)=>a.side==='bottom'||inner(a)&&!a.solid?['dark',(a.x+a.y)%3?0:1,true]:['gold',max(0,tone),true]
export const finishes={
 hide,
 lid:({y,side,x})=>['reef',side==='top'?y%3===1?2:3:side==='bottom'?+(y%3===1):4-(x%3===1),true],
 eye:({x,y,W,side})=>side==='top'||side==='bottom'?['dark',y%2,true]:side!=='back'&&y===1&&x===(side==='front'?W-1:1)?['dark',0,true]:['light',y?y===2?2:3:5,true],
 fin:({x,y,H,side,at})=>side===(at[0]>0?'x-':'x+')||side==='bottom'?['foam',y?x%3===1?3:4:5,true]:['reef',y===0?4:y===H-1?1:x%3===1?3:2,true],
 maw:({x,y,side})=>['dark',side==='front'?y===1&&x%2?2:0:(x+y)%4?0:1,true],
 chin:({x,y,W,side})=>side==='top'?['foam',y>3?5:1,true]:side==='bottom'?['foam',x%4===1?4:5,true]:y?['foam',x%4===2?3:4,true]:['foam',5,true],
 whip:({x,y,side})=>side==='bottom'?['foam',y%3===2?3:4,true]:side==='top'?['reef',y%3===1?4:2,true]:['reef',(side[0]==='x'?x:y)%3===1?3:1,true],
 // Rails and collars: plates that meet at a seam, a rivet in each and verdigris in the corners.
 brass:({x,y,W,H,side})=>{
  if(side==='bottom')return ['bronze',x%5?1:0,true]
  if(side==='top')return x%5===0?['bronze',3,true]:x%5===3&&y===H-1?['gold',5,true]:['bronze',y===H-1?5:y===H-2?4:3,true]
  if(chip(x,y))return ['reef',3,true]
  if(H>2&&x%5===3&&y===1)return ['gold',4,true]
  return ['bronze',max(0,(y===0?4:y===H-1?1:y===1?3:2)-(x%5===0)),true]
 },
 stud:({x,y,H,side})=>['gold',side==='bottom'?0:side==='top'?4:x===1&&y&&y<H-1?4:y===0?3:y===H-1?0:1,true],
 patch:({x,y,W,H,side})=>{
  const rim=!x||!y||x===W-1||y===H-1
  if(side!=='top')return ['bronze',side==='bottom'?+rim:1,true]
  if((x===0||x===W-1)&&(y===0||y===H-1))return ['gold',4,true]
  return rim?['bronze',3,true]:chip(x+1,y,5)?['reef',4,true]:['bronze',x+y<W-1?2:1,true]
 },
 hook:({x,y,H,side})=>['bronze',side==='top'?4:side==='bottom'?0:y===0?4:y===H-1?1:2,true],
 crown:({x,y,W,side})=>['bronze',side==='top'?4-(x+y)%2:side==='bottom'?x%2:x%2?3:2,true],
 bell:a=>casting({...a,solid:a.w===7},a.side==='top'?3+(!a.x||a.y===a.H-1):turned(a.x,a.W)-(a.H>1&&!a.y?-1:0)),
 // A band of beads runs round the waist between two scored lines.
 waist:a=>casting(a,a.y===1||a.y===5?0:a.y===3?a.x%2?0:5:a.y>1&&a.y<5?3:turned(a.x,a.W)),
 lip:a=>!inner(a)&&a.side!=='bottom'&&a.side!=='top'&&chip(a.x+2,a.y,11)?['reef',3,true]:a.side==='bottom'?['gold',(a.x+a.y)%4?2:1,true]:casting(a,a.side==='top'?4-(a.x+a.y)%2:turned(a.x,a.W)-a.y),
 iron:({x,y,H,side})=>['dark',side==='bottom'?0:y===0?4:x+y===2?5:2,true]
}
// Eases through [time,value] keys, so a long gesture reads as one line.
const through=(t,...keys)=>{
 const i=keys.findIndex(([at])=>at>=t)
 if(i<1)return keys.at(i)[1]
 const [a,p]=keys[i-1],[b,q]=keys[i]
 return p+(q-p)*ease((t-a)/(b-a))
}
// Each span as [lift,twist,sweep]: up, leading edge up, and tip back.
const flap=(k,f)=>{for(const s of both)for(const i of [1,2,3])k('wing'+i+'_'+tag(s),t=>{const [up,twist=0,back=0]=f(t,i,s);return [twist,-s*back,s*up]})}
const pair=(k,name,f)=>{for(const s of both)k(name+'_'+tag(s),t=>{const [x,y,z]=f(t,s);return [x,s*y,s*z]})}
// The bell hangs from the hook, so it takes out every turn above it and keeps only its own swing [fore,side].
const tow=(k,body,bend,swing,held=()=>0)=>{
 k('body',body)
 for(const i of [1,2,3])k('tail'+i,t=>bend(t,i))
 k('bell',t=>{
  const all=[body(t),bend(t,1),bend(t,2),bend(t,3)],[fore,side]=swing(t)
  return held(t)||[fore-all.reduce((n,v)=>n+v[0],0),0,side-all.reduce((n,v)=>n+v[2],0)]
 })
}
const blink=t=>[1,t<=0||t>=1?1:1-.9*bump(t,0,1),1]
export const ticks={idle:80,walk:32,action:48,hit:9}
export const idle=k=>{
 // Two soft waves run out along the wings while the tail and bell swing once.
 const look=t=>bump(t,.5,.86)
 k('body',t=>[.3*wave(t),wave(2*t-.3)+.4*wave(t),0],'position')
 tow(k,t=>[1.4*wave(t-.1),0,1.8*wave(t-.35)],(t,i)=>[(2+i)*wave(t-.1*i),(3+1.5*i)*wave(t-.3-.1*i),0],t=>[5*wave(t-.55),8*wave(t-.75)])
 k('clapper',t=>[-5*wave(t-.68),0,-10*wave(t-.86)])
 flap(k,(t,i)=>[[0,6,8,11][i]*wave(2*t-.14*i)+i,[0,3,4,6][i]*wave(2*t-.14*i-.3)])
 k('head',t=>[-1.2*wave(t-.2)-3*look(t),11*look(t),-3*look(t)])
 k('jaw',t=>[-5-4*wave(2*t-.45),0,0])
 pair(k,'fin',(t,s)=>[4*wave(2*t-.1)+9*look(t),-3*wave(t-.2)+(s>0?-6:5)*look(t),0])
 pair(k,'curl',(t,s)=>[6*wave(2*t-.25),8*wave(t-.3)-26*bump(t,s>0?.56:.6,.9),0])
 for(const s of both)k('blink_'+tag(s),t=>blink((t-.5)/.07),'scale')
}
// One wingbeat: down in two fifths of the loop, up in the rest. Power is its speed, positive on the way down.
const turnOf=t=>t-floor(t)
const stroke=t=>{const u=turnOf(t);return u<.4?cos(PI*u/.4):-cos(PI*(u-.4)/.6)}
const power=t=>{const u=turnOf(t);return u<.4?sin(PI*u/.4):-.65*sin(PI*(u-.4)/.6)}
export const walk=k=>{
 k('body',t=>[0,.4-2.6*stroke(t-.07),-1.2*power(t-.12)],'position')
 tow(k,t=>[-3+4*power(t-.1),0,1.2*wave(t-.2)],(t,i)=>[[0,4,2,0][i]+[0,5,7,9][i]*stroke(t-.1-.1*i),(2+2*i)*wave(t-.12*i),0],t=>[-15+9*wave(t-.52),6*wave(t-.4)])
 k('clapper',t=>[8-9*wave(t-.66),0,-6*wave(t-.55)])
 flap(k,(t,i)=>[[0,5,3,6][i]+[0,27,19,20][i]*stroke(t-[0,0,.09,.18][i]),[0,-6,-5,-7][i]*power(t-.06*i),[0,2,2,3][i]*-stroke(t-.08*i)])
 k('head',t=>[2-3*power(t-.16),0,0])
 k('jaw',t=>[-7-3*wave(t-.3),0,0])
 pair(k,'fin',t=>[5+4*power(t-.2),2*stroke(t-.2),0])
 pair(k,'curl',t=>[8*power(t-.32),12+5*stroke(t-.3),0])
 for(const s of both)k('blink_'+tag(s),t=>[1,1,1],'scale')
}
export const ritual=k=>{
 // The wings lead, each span a little later. All of them are back at rest before the clip ends.
 const beat=(t,i)=>through(t-.022*i,[0,0],[.24,[0,38,24,20][i]],[.35,[0,41,26,24][i]],[.47,[0,-40,-26,-20][i]],[.53,[0,-42,-30,-26][i]],[.68,[0,9,7,12][i]],[.8,[0,7,5,8][i]],[.93,0])
 const jolt=t=>[.57,.73].reduce((n,at,i)=>n+(t<at?0:(i?-1:1)*Math.exp(-26*(t-at))*sin(2*PI*16*(t-at))),0)
 k('body',t=>[0,through(t,[0,0],[.24,-2.6],[.35,-3.4],[.51,7],[.6,7.6],[.95,0]),through(t,[0,0],[.33,1.5],[.52,-2.5],[.95,0])],'position')
 tow(k,t=>[through(t,[0,0],[.3,9],[.36,9],[.48,-7],[.62,5],[.8,-3],[.96,0]),0,through(t,[.4,0],[.6,-5],[.75,4],[.96,0])],
  (t,i)=>{
   const d=.03*(i-1)
   return [through(t-d,[0,0],[.28,[0,12,9,6][i]],[.4,[0,16,12,8][i]],[.55,[0,-24,-26,-20][i]],[.64,[0,-20,-20,-14][i]],[.82,[0,5,5,4][i]],[.93,0]),through(t-d,[.4,0],[.57,5],[.73,-6],[.93,0]),0]
  },
  t=>[through(t,[0,0],[.3,-5],[.44,-8],[.57,-16],[.65,-42],[.73,-22],[.8,-26],[.92,3],[1,0]),through(t,[0,0],[.3,-12],[.42,-20],[.57,64],[.73,-50],[.87,20],[.95,-6],[1,0])+5*jolt(t)*fade(t,.8,.95)])
 // The clapper runs on when the bell turns back, and strikes the wall on that side.
 k('clapper',t=>[0,0,through(t,[0,0],[.3,8],[.5,-20],[.57,22],[.61,14],[.66,18],[.73,-22],[.77,-13],[.87,14],[.94,-5],[1,0])])
 flap(k,(t,i)=>[beat(t,i),through(t-.02*i,[.0,0],[.3,5],[.42,-9],[.6,4],[.92,0]),through(t-.02*i,[0,0],[.3,-3],[.5,5],[.7,-3],[.94,0])])
 k('head',t=>[through(t,[0,0],[.3,6],[.38,6],[.5,-9],[.66,4],[.95,0]),0,0])
 k('jaw',t=>[-through(t,[0,0],[.3,3],[.5,16],[.66,14],[.95,0]),0,0])
 pair(k,'fin',t=>[through(t,[0,0],[.3,-6],[.5,14],[.7,6],[.95,0]),through(t,[0,0],[.32,6],[.52,-10],[.9,0]),0])
 pair(k,'curl',t=>[through(t,[0,0],[.34,-8],[.55,14],[.95,0]),through(t,[0,0],[.34,26],[.55,-30],[.72,-22],[.97,0]),0])
 for(const s of both)k('blink_'+tag(s),t=>[1,through(t,[.2,1],[.28,.45],[.36,.45],[.44,1]),1],'scale')
}
export const hit=k=>{
 // The blow lands on the wing at its own left, on the right of the picture.
 k('body',t=>[through(t,[0,0],[.22,-2.4],[.6,.5],[1,0]),through(t,[0,0],[.3,1],[1,0]),through(t,[0,0],[.25,2],[1,0])],'position')
 tow(k,t=>[through(t,[0,0],[.22,8],[.6,-2],[1,0]),through(t,[0,0],[.22,6],[.7,-1],[1,0]),through(t,[0,0],[.25,17],[.62,-5],[1,0])],
  (t,i)=>[through(t,[0,0],[.15+.1*i,-5*i],[.6+.06*i,3],[1,0]),through(t,[0,0],[.15+.1*i,-7],[.6+.06*i,4],[1,0]),0],
  t=>[through(t,[0,0],[.12,0],[.42,-12],[.72,7],[1,0]),through(t,[0,0],[.12,0],[.42,26],[.7,-15],[.88,5],[1,0])])
 k('clapper',t=>[0,0,through(t,[0,0],[.22,-14],[.48,18],[.74,-14],[1,0])])
 flap(k,(t,i,s)=>{
  const d=.05*(i-1)
  return s>0?[through(t,[0,0],[.22+d,[0,20,38,42][i]],[.66+d,-6],[1,0]),0,through(t,[0,0],[.22+d,i>1?8:2],[1,0])]:[through(t,[0,0],[.25+d,-13],[.66+d,5],[1,0])]
 })
 k('head',t=>[through(t,[0,0],[.22,-6],[.6,3],[1,0]),through(t,[0,0],[.25,12],[.7,-3],[1,0]),0])
 k('jaw',t=>[-10*bump(t,.05,.85),0,0])
 pair(k,'fin',t=>[-8*bump(t,0,.9),8*bump(t,0,.8),0])
 pair(k,'curl',t=>[0,24*bump(t,.05,1),0])
 for(const s of both)k('blink_'+tag(s),t=>blink(t/.8),'scale')
}
// Height of the bell's loop over the floor while the bell leans by a and rests on whatever part is lowest.
const prop=a=>max(...[[16.7,6.5],[14.7,6.5],[6.7,4.5],[4.7,3.5]].map(([down,out])=>down*cos(a*deg)+out*sin(a*deg)))
// The joint angles that lean the bell by a and turn it by yaw on a tail that is pitched by p.
const lean=(p,yaw,a)=>{
 const [sp,cp,sy,cy,sa,ca]=[p,yaw,a].flatMap(v=>[sin(v*deg),cos(v*deg)])
 return [Math.atan2(cp*sy*sa-sp*ca,cp*cy),asin(sp*sa+cp*sy*ca),Math.atan2(cp*sa-sp*sy*ca,cy*ca)].map(v=>v/deg)
}
export const death=[2.6,'The death clip falters through two weak, uneven wingbeats, stalls and glides down onto its belly. The wings drape over the seabed from root to tip while the bell lands on its lip and tips onto its side.',k=>{
 const down=.64,topple=t=>through(t,[.75,0],[.9,109],[.94,101],[.98,104])
 k('body',t=>[0,through(t,[0,0],[.1,-1.5],[.2,1.8],[.28,.4],[.38,1.6],[down,-20]),through(t,[.1,0],[.38,1],[.7,-5],[.8,-6])],'position')
 // On the floor the tail is a chain with its last link solved, so the loop is always where the bell needs it.
 const sag=t=>(prop(0)-prop(topple(t)))/(prop(0)-prop(104))
 const link=(t,i)=>{
  const a=58-94*sag(t),b=42-42*sag(t)
  if(i<3)return [58-a,42-b][i-1]
  const [ry,rz]=[hang[0]-dock[0]-6*sin(58*deg)-6*sin(42*deg),hang[1]-dock[1]-6*cos(58*deg)-6*cos(42*deg)]
  const need=(prop(topple(t))-5.4-6*sin(a*deg)-6*sin(b*deg))/hypot(ry,rz)
  return Math.atan2(ry,rz)/deg-asin(clamp(need,-1,1))/deg
 }
 const fly=(t,i)=>through(t-.03*i,[0,0],[.12,6],[.24,-9],[.4,5],[.54,-7],[.62,0])
 const settled=t=>ramp(t,.6,.7)
 const fold=t=>through(t,[.74,0],[.9,-40],[.98,-37])
 const bend=(t,i)=>{
  const on=settled(t),air=fly(t,i)*(1-on)
  if(i===1)return [air+on*link(t,1),through(t,[.2,0],[.4,-6],[.7,0]),0]
  if(i===3)return [air+on*(link(t,3)-link(t,2)),0,0]
  // On the floor the second link turns level with the seabed, whatever the first one is pitched by.
  const [x,y,z]=lean(on*link(t,1),fold(t),0)
  return [air+on*link(t,2)+x,y,z]
 }
 tow(k,t=>[through(t,[0,0],[.12,5],[.22,-4],[.38,13],[.52,-11],[down,2],[.7,0]),0,through(t,[0,0],[.12,-7],[.22,6],[.36,-8],[.5,5],[down,0])],
  bend,t=>[through(t,[0,0],[.14,-8],[.28,10],[.42,-16],[.56,-6],[.68,0]),through(t,[0,0],[.16,14],[.3,-12],[.44,9],[.58,-5],[.68,0])],
  // From then on it leans sideways while the tail under it bends: the lean, seen from the tail's last link.
  t=>t<.7?0:lean(link(t,3),8*topple(t)/104-fold(t),topple(t)))
 k('clapper',t=>[0,0,through(t,[0,0],[.2,-14],[.34,14],[.5,-10],[.68,10],[.74,-8],[.8,16],[.9,-20],[.95,-15],[1,-18])])
 // The wing on the right of the picture still pulls, the other barely answers.
 flap(k,(t,i,s)=>{
  const d=.02*i,w=s>0?1:.55
  return [through(t-d,[0,0],[.1,w*[0,26,16,14][i]],[.2,w*[0,-24,-18,-16][i]],[.3,(1.3-w)*[0,20,16,14][i]],[.38,(1.2-w)*[0,-16,-14,-10][i]],[.52,[0,12,10,14][i]],[.62,[0,14,12,16][i]],[.72,[0,-31.5,24,6][i]],[.78,[0,-31.5,30.1,16][i]],[.84,[0,-31.5,30.1,9.4][i]]),through(t-d,[0,0],[.36,4],[.5,-5],[.62,3],[.7,0])]
 })
 k('head',t=>[through(t,[0,0],[.36,6],[.56,8],[.68,-3],[.76,0]),0,through(t,[.7,0],[.84,-3])])
 k('jaw',t=>[-through(t,[0,0],[.3,12],[.6,5],[.7,0]),0,0])
 pair(k,'fin',t=>[through(t,[0,0],[.3,8],[.6,12],[.72,18]),through(t,[.6,0],[.8,-10]),0])
 pair(k,'curl',t=>[through(t,[0,0],[.4,-8],[.6,14],[.74,34]),through(t,[.1,0],[.5,-18],[.8,-34]),0])
 for(const s of both)k('blink_'+tag(s),t=>[1,through(t,[.3,1],[.36,.3],[.44,.8],[.66,.7],[.8,.12]),1],'scale')
},.66]
