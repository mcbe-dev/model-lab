import {TAU,clamp,smooth,hump,hold,shut,recoil,sides,drop} from '../kit.mjs'
import {matrix,add,sub,mix,dot} from '../joints.mjs'
import {cloth,visor} from '../surfaces.mjs'
const {sin,cos,PI,max,min,abs,exp,floor}=Math

// The open book: its hinge runs along the pages. Both halves, and the leaf that turns, swing around it.
const H=20.5,open=12,tilt=27,sunk=5
const chain=s=>['arm'+(s+2),'fore'+(s+2),'hand'+(s+2)]
const nib=[-8.3,13.6,-10.2],wrist=[-8.3,19,-8.5]
// Bring the nib to a point and lean the pen: positive pitch leans the feather back, positive roll leans it out.
function pen(q,at,[pitch,yaw,roll]){
 const m=matrix([-pitch,yaw,-roll]),v=sub(nib,wrist),lead=m.map(r=>dot(r,v))
 return q.limb(chain(-1),sub(at,lead),{pole:[-1,-.45,.35],flat:[pitch,yaw,roll]})
}
// The left palm carries the book from below.
const bear=(q,at=[5,H-4,-11.4],turn=[tilt,38,6])=>q.limb(chain(1),q.at('codex',at),{pole:[1,-.45,.3],flat:turn})
const rest={at:[-9.4,H+1.4,-13],lean:[22,-8,16]}
const blink=(q,u,l,...at)=>{for(const s of sides)q.size('eye'+(s+2),1,min(...at.map(a=>shut(u,a,l))),1)}
// Follow a list of [time, value, ease] keys.
function path(t,keys){
 let n=1
 while(n<keys.length-1&&keys[n][0]<=t)n++
 const [a,from]=keys[n-1],[b,to,ease=smooth]=keys[n]
 return mix(from,to,ease(clamp((t-a)/(b-a))))
}

export default {
 id:'archive_scribe',action:'inscribe',
 story:'A stooped scribe reads the recovered minute through half-moon spectacles and enters it in the ledger with a long quill.',
 view:{span:56,center:24,yaw:.62,pitch:.18},size:{width:1.15,height:2.55},egg:['#d5c8a0','#243249'],
 build({j,b,beam}){
  // The seat of the robe: a belt, a crumpling skirt and four free panels.
  j('heart',0,20,2,null)
  b('gold',0,20.5,1.8,11,2,9)
  j('skirt',0,20,2,'heart')
  b('cloth@plain',0,15.6,2,9,9,8)
  b('cloth',0,9.6,2,7,4,6)
  j('hem2',0,19.6,-2.4,'heart')
  b('cloth@front',0,13.8,-3.4,7,12,1,0,7)
  j('hem0',0,19.6,6.2,'heart')
  b('cloth',0,13.2,7.4,8,13,1,0,-8)
  for(const s of sides){
   j('hem'+(s+2),s*5,19.6,2,'heart')
   b('cloth',s*6,13.7,2,1,12,7,s*9)
  }
  // A corked inkwell swings from the belt.
  j('inkwell',6.2,19.8,-2.2,'heart')
  b('leather@strap',6.4,17.4,-3,1,4,1)
  b('glass',6.4,14.2,-3,3,3,3)
  b('gold',6.4,16,-3,2,1,2)
  // The upper body bends forward over the book.
  j('chest',0,21,3,'heart')
  b('cloth@plain',0,25,1,10,9,8,0,-12)
  b('leather@strap',.4,25.2,-3.6,2,11,1,-30,-12)
  b('vest',0,30,.2,14,5,10,0,-14)
  b('vest@plain',0,32.6,-.9,10,3,8,0,-14)
  b('vest@plain',0,29.4,6,10,7,4,0,-22)
  b('gold',0,28.2,-6,3,3,1,45,-14)
  // The sling with the rolled archive hangs across the hunch.
  j('scrolls',2.6,30,8,'chest')
  const lean=22*PI/180,on=(x,y,z=0)=>[.4+x*cos(lean)-y*sin(lean),24.6+x*sin(lean)+y*cos(lean),10.4+z]
  b('leather',...on(0,0),6,11,4,22)
  b('gold',...on(0,4),7,2,5,22)
  b('scroll',...on(-1.6,7.6,.4),2,6,2,22)
  b('scroll',...on(1.2,6.8,-.5),3,5,2,22)
  b('gold',...on(0,-4.8),5,2,5,22)
  // The hood: a deep opening, a soft crown and a tip that falls back.
  j('mask',0,32,-3,'chest')
  b('scarf',0,32.6,-4,9,2,8)
  b('hood',0,37.5,-4.6,12,9,8)
  b('hood',0,42.6,-4.2,10,2,6)
  b('visor',0,37.5,-8.6,10,8,1)
  for(const s of sides)b('hood@rim',s*5.9,37.1,-9.1,2,9,4)
  b('hood@brim',0,42,-9.4,13,2,4)
  b('gold',0,42.2,-11.7,4,4,1,45)
  b('star',0,42.2,-12.3,2,2,1,45)
  j('tip',0,42,-1.4,'mask')
  b('hood',0,40.6,.8,6,5,4,0,-24)
  b('gold',0,37.4,2.6,2,2,2,0,-24)
  // Glowing eyes above half-moon spectacles, bushy brows and a long beard.
  for(const s of sides){
   j('eye'+(s+2),s*2.4,38.1,-9,'mask')
   b('jade',s*2.4,38.1,-9.4,2,2,1)
   j('brow'+(s+2),s*2.6,40.1,-9.4,'mask')
   b('beard@brow',s*2.7,40.1,-10,3,1,1,-s*10)
  }
  j('glasses',0,37,-10,'mask')
  for(const s of sides)b('rim',s*2.4,36.7,-10.8,4,3,1)
  b('gold',0,37,-10.4,1,1,1)
  j('beard',0,35,-9.6,'mask')
  b('beard',0,31.2,-10.3,6,7,2)
  for(const s of sides)b('beard@brow',s*2.4,33.9,-11.1,4,2,1,-s*14)
  // Wide sleeves. The left hand carries the book, the right hand holds the quill.
  for(const s of sides){
   const k=s+2,shoulder=[s*8.2,29,-.5],elbow=[s*10.6,22.5,.5],hand=[s*8.3,19,-8.5]
   j('arm'+k,...shoulder,'chest')
   beam('vest@plain',add(elbow,[-s*.3,-.8,0]),add(shoulder,[0,.8,0]),5)
   j('fore'+k,...elbow,'arm'+k)
   beam('vest',add(hand,[s*.25,.35,.8]),elbow,6,5)
   beam('cloth@plain',hand,mix(hand,elbow,.4),4,3)
   j('hand'+k,...hand,'fore'+k)
   b('glove',s*8.3,18.7,-9.9,3,s<0?3:2,s<0?3:4)
   if(s>0)b('glove',6.5,20,-9,1,1,2)
  }
  j('quill',...nib,'hand1')
  b('ink',-8.3,14.6,-10.2,1,2,1)
  b('gold',-8.3,20.1,-10.2,1,9,1)
  b('feather',-7.8,29.6,-10.2,4,10,1)
  // The ledger.
  j('codex',0,H-1,-10,'heart')
  b('leather@strap',0,H-1.9,-14.5,2,1,10)
  for(const s of sides){
   j('page'+(s+2),0,H,-14.5,'codex')
   b('leather@cover',s*3.75,H-1.5,-14.5,7,1,11)
   b(s<0?'page':'page@right',s*3.75,H-.5,-14.5,6,1,9)
  }
  j('leaf',0,H,-14.5,'codex')
  b('page@leaf',-3.75,H,-15,5,1,7)
  j('ribbon',0,H-1.6,-9.4,'codex')
  b('scarf',0,H-4,-8.9,1,5,1)
 },
 paints:{
  cloth:cloth(),
  // Ivory felt in soft folds with a stitched hem.
  vest:['ivory',({x,y,w,h,side,mark,patch,ramps})=>{
   const c=ramps.ivory
   if(side==='top'||side==='bottom')return c[(side==='top'?4:2)+(patch%7===1?1:patch%5===0?-1:0)]
   if(mark!=='plain'&&h>4&&y>=h-2)return y===h-1?ramps.gold[x%4===1?4:3]:c[x%4===1?4:2]
   const fold=(x+(floor(y/5)%2)+w+h)%5
   return c[max(1,(fold===0?5:fold===3?2:fold===2?3:4)-(y===h-1?1:0))]
  }],
  // The hood is night-blue wool. Gold piping follows its opening and a few stars are stitched on.
  hood:['robe',({x,y,w,h,side,mark,patch,ramps})=>{
   const c=ramps.robe
   if(side==='front'&&y===h-1&&(mark==='brim'||mark==='rim'))return ramps.gold[x%5===2?4:3]
   if(mark==='brim'&&side==='front'&&x%4===2)return ramps.gold[2]
   if(side==='top'||side==='bottom')return c[(side==='top'?3:1)+(patch%7===1?1:patch%5===0?-1:0)]
   if(w>7&&(x*7+y*4)%23===5&&y&&y<h-1)return ramps.ivory[4]
   const fold=(x+(floor(y/4)%2)+w)%5
   return c[max(1,(fold===0?4:fold===3?1:fold===2?2:3)-(y===h-1?1:0))]
  }],
  scarf:['copper',({x,y,side,patch,ramps})=>side==='top'?ramps.copper[(x+y)%3?2:3]:ramps.copper[(x+(y>1?1:0))%3===0?1:patch%5===0?3:2]],
  visor,
  glove:['ivory',({x,y,side,ramps})=>side==='front'?ramps.ivory[x%2?2:4]:side==='top'?ramps.ivory[x%2?4:5]:undefined],
  // Oxblood leather with gilt corners and one lozenge on the cover.
  leather:['copper',({x,y,w,h,i,j,side,mark,patch,ramps})=>{
   const c=ramps.copper
   if(mark==='cover'){
    if(side==='bottom'||side==='top'){
     if(i+j<2)return ramps.gold[i+j?3:4]
     const a=abs(x-3)+abs(y-5)
     if(a===2)return ramps.gold[3]
     if(a<2)return a?ramps.teal[2]:ramps.jade[3]
     if(i===0||j===0)return c[1]
     return c[patch%5===0?1:2]
    }
    return x===0||x===w-1?ramps.gold[3]:c[x%3?1:2]
   }
   if(mark==='strap')return c[y%3===1?2:1]
   if(side==='top')return c[(x+y)%3?0:1]
   if(i===0||j===0)return c[y===0?3:1]
   if(w>4&&(side==='back'||side==='front')&&abs(x-(w-1)/2)<2&&abs(y-5)<2)return ramps.gold[(x+y)%2?3:4]
   return c[patch%7===1?3:patch%5===0?1:2]
  }],
  // Ruled vellum: ink lines, a red initial and gilt numbers in the margin.
  page:['wax',({x,y,w,h,side,mark,patch,ramps})=>{
   if(side!=='top'&&side!=='bottom')return ramps.wax[x%2?2:4]
   if(w<5||h<6)return undefined
   const m=mark==='right'?w-1-x:x,row=mark==='leaf'?y-1:y
   if(mark!=='leaf'&&m<2&&y>h-4&&y<h-1)return ramps.copper[m+y===h-3?3:2]
   if(x>0&&x<w-1&&row>0&&row<h-1&&row%2===(mark==='right'?1:0)){
    const end=1+(row*5+(mark?1:3))%3
    if(x<w-1-(end===1?1:0))return (x+row)%4===3?ramps.wax[3]:ramps.bronze[(x*3+row)%4?1:0]
   }
   return ramps.wax[x===0||x===w-1||y===0||y===h-1?3:patch%5===0?3:4]
  }],
  // Rolled sheets with a dark core and a ribbon.
  scroll:['wax',({x,y,w,h,side,patch,ramps})=>{
   if(side==='top')return x===(w>>1)&&y?ramps.bronze[1]:ramps.wax[(x+y)%2?4:2]
   if(y===2)return ramps.copper[x?2:3]
   return ramps.wax[y===0?5:x===0?2:patch%3?3:4]
  }],
  beard:['ivory',({x,y,w,h,side,mark,ramps})=>{
   const c=ramps.ivory
   if(mark==='brow')return c[side==='top'?5:x%3===2?3:4]
   if(side==='bottom'&&(x<2||x>3))return '00000000'
   if(side==='front'||side==='back'){
    const edge=min(x,w-1-x),end=[4,6,7][edge]
    if(y>=end)return '00000000'
    return c[y===end-1?2:(x+(y>>2))%3===0?5:(x+(y>>2))%3===1?4:2]
   }
   if(side==='left'||side==='right')return y<4?c[y%3===2?1:3]:'00000000'
   return c[4]
  }],
  rim:['gold',({x,y,w,side,ramps})=>{
   if(side==='front'||side==='back')return x>0&&x<w-1&&y<2?'00000000':ramps.gold[x===0||y===2&&x<2?5:4]
   if(side==='top')return x>0&&x<w-1?'00000000':ramps.gold[5]
   return ramps.gold[y%2?2:3]
  }],
  // A goose feather: a pale vane with two splits, a dark shaft and a dyed tip.
  feather:['ivory',({x,y,side,ramps})=>{
   const from=[1,1,0,0,0,0,0,0,1,1],to=[1,2,2,3,3,3,3,2,2,1],on=c=>c>=from[y]&&c<=to[y]&&!(y===5&&c===3)&&!(y===6&&c===0)
   if(side==='top')return x===1?ramps.teal[4]:'00000000'
   if(side==='bottom')return x===1?ramps.ivory[1]:'00000000'
   const c=side==='front'?3-x:side==='back'?x:side==='right'?0:3
   if(!on(c))return '00000000'
   if(y<3)return ramps.teal[y===2&&c!==1?3:4]
   return ramps.ivory[c===1?2:(c+y)%3===0?3:c===0?5:4]
  }],
  // Dark glass, half full of ink.
  glass:['ink',({x,y,w,side,ramps})=>side==='top'?ramps.ink[3]:side==='bottom'?ramps.ink[0]:y===0?ramps.robe[5]:x===0?ramps.robe[4]:ramps.ink[y===1&&x===1?3:1]]
 },
 loose:{
  hem2:{to:[0,8,-4],stiff:46,damp:7,air:.8,limit:22,axis:'x',except:['death']},
  hem0:{to:[0,7,8],stiff:40,damp:6,air:1,limit:30,except:['death']},
  hem1:{to:[-7,8,2],stiff:44,damp:6.5,air:.9,limit:24,except:['death']},
  hem3:{to:[7,8,2],stiff:44,damp:6.5,air:.9,limit:24,except:['death']},
  beard:{to:[0,27,-10],stiff:70,damp:7,air:.7,limit:16,except:['death']},
  tip:{to:[0,37,2.6],stiff:90,damp:7,air:1,limit:18},
  scrolls:{to:[.4,20,10.4],stiff:130,damp:9,limit:7},
  inkwell:{to:[6.4,13,-3],stiff:26,damp:3,gravity:.4,air:.6,limit:22,except:['death']},
  ribbon:{to:[0,14,-8.9],stiff:30,damp:4,air:1,limit:30,except:['death']}
 },
 // The book lies open and tilted toward the reader in every clip. The spare leaf hides inside the right page.
 stance(q){
  q.turn('codex',tilt)
  q.turn('page1',0,0,-open);q.turn('page3',0,0,open)
  q.turn('leaf',0,0,-open+sunk);q.size('leaf',1,.12,1)
 },
 clips:{
  idle:[4.8,(q,u)=>{
   // The eyes run along two lines, the head sinks a little closer, then the scribe looks up and thinks.
   const breath=sin(TAU*u),row=v=>smooth((u-v)/.17),scan=(row(.05)-smooth((u-.24)/.05)+row(.31)-smooth((u-.52)/.08))
   const think=hold(u,.56,.65,.86,.96),wag=sin(TAU*5*u)*hump(u,.6,.88)
   q.move('heart',.4*sin(TAU*u),.7*breath,0)
   q.turn('heart',.6*breath,0,.8*sin(TAU*u))
   q.turn('chest',1.1-1.1*cos(TAU*u)+2*think)
   q.turn('mask',-7-2*hump(u,.05,.56)+13*think,-7+15*scan+9*think*(1-.2*wag),-3*think)
   for(const s of sides)q.move('brow'+(s+2),0,.55*think*(s<0?1.2:.6)+.2*hump(u,.05,.3),0)
   q.turn('codex',.8*breath)
   blink(q,u,4.8,.27,.55,.6,.9)
   bear(q)
   const at=add(q.at('codex',rest.at),[-.6*think,1.6*think+.4*wag,0])
   pen(q,at,[rest.lean[0]-6*think,rest.lean[1],rest.lean[2]+7*think+5*wag])
  }],
  walk:[1.6,(q,u)=>{
   // It glides with the ledger held close and the head up. The robe streams behind.
   const bob=sin(TAU*u),half=sin(TAU*u-1)
   q.move('heart',.7*sin(TAU*u+.8),.6*bob,0)
   q.turn('heart',-7+1.2*half,1.4*sin(TAU*u+.5),1.6*sin(TAU*u+1.2))
   q.turn('chest',-3-1.2*half)
   q.turn('mask',10+1.4*sin(TAU*u-1.8),-1.4*sin(TAU*u+.5),-1.6*sin(TAU*u+1.2))
   q.turn('codex',5+1.5*half);q.move('codex',0,.3*half,.8)
   bear(q)
   pen(q,add(q.at('codex',rest.at),[0,.4*half,1]),[rest.lean[0]-2+3*half,rest.lean[1],rest.lean[2]+3*bob])
  }],
  inscribe:[3.4,(q,u,t)=>{
   // Two lines on the right page, a new leaf, one more line and a firm full stop.
   const lean=hold(t,.05,.4,2.75,3.3),turning=clamp((t-1.45)/.55),over=smooth(turning),nod=hump(t,2.58,2.86)
   const line=(y,x0,x1)=>[[x0,H,y],[x1,H,y]],a=line(-17.6,-1.6,-5.6),c=line(-15.8,-1.6,-5.2),e=line(-17.6,-1.6,-5.4)
   const up=v=>[v[0],v[1]+2.2,v[2]],flat=k=>k
   const spot=path(t,[[0,rest.at],[.12,rest.at],[.38,up(a[0])],[.46,a[0]],[.86,a[1],flat],[.95,up(mix(a[1],c[0],.5))],[1.03,c[0]],[1.36,c[1],flat],[1.5,[-8.4,H+2.6,-17]],
    [1.95,[-9,H+3,-18.5]],[2.12,up(e[0])],[2.2,e[0]],[2.55,e[1],flat],[2.64,[-5.6,H+2,-17.4]],[2.72,[-5.8,H,-17.4],k=>k*k],[2.86,[-7,H+2.6,-15]],[3.2,rest.at],[3.4,rest.at]])
   const writing=hold(t,.42,.48,.84,.9)+hold(t,1,1.05,1.34,1.4)+hold(t,2.17,2.22,2.53,2.58)
   q.move('heart',0,-.5*lean+.6*over*(1-smooth((t-2)/.3)),0)
   q.turn('chest',-2.5*lean-1.2*nod)
   const read=clamp(-(spot[0]+3.6)/4)
   q.turn('mask',-7+1.5*lean+8*hump(t,1.25,2.15)-3*nod,-7*(1-lean)+lean*(3+5*read)-14*hump(t,1.5,2.1))
   for(const s of sides)q.move('brow'+(s+2),0,-.4*lean*(1-hump(t,1.4,2.1))+.7*hump(t,1.45,2.05)-.4*nod,0)
   blink(q,u,3.4,.415,.86)
   // The leaf rises from the right page and settles into the left one. It returns unseen, folded into the spine.
   const away=hold(t,2.8,2.9,3,3.1)
   q.pose.leaf.rotation[2]=t<2.95?(open-sunk)+(180-2*(open-sunk))*over:open-sunk
   q.pose.leaf.scale[0]=1-.97*away
   q.turn('page3',0,0,1.5*exp(-9*max(0,t-2))*sin(24*max(0,t-2)))
   bear(q)
   // The page is a slope: its outer edge stands higher, so the nib follows the surface.
   const k=open*PI/180,on=[spot[0]*cos(k),spot[1]-spot[0]*sin(k),spot[2]]
   const free=smooth((t-.12)/.24)*(1-smooth((t-2.88)/.32)),at=q.at('codex',mix(spot,on,free))
   const jot=writing*sin(TAU*7*t)
   pen(q,at,mix(rest.lean,[9+3*jot,-14,33-3*read],free))
   q.turn('quill',2.5*jot,0,3.5*writing*cos(TAU*7*t)-9*hump(t,2.74,3.1))
  }],
  hit:[.5,(q,u)=>{
   // Startled: the head snaps back, the book is clutched and the pen flies out.
   const k=recoil(u)
   q.move('heart',.3*k,.5*k,2*k)
   q.turn('heart',7*k,3*k,-3*k)
   q.turn('chest',4*k)
   q.turn('mask',-7*(1-k)+9*k,-7+12*k,-6*k)
   for(const s of sides){q.move('brow'+(s+2),0,.7*k,0);q.size('eye'+(s+2),1,1-.75*hump(u,0,.5),1)}
   q.move('glasses',0,.5*k,-.3*k);q.turn('glasses',0,0,5*k)
   q.move('codex',0,.6*k,1*k);q.turn('codex',6*k)
   bear(q)
   pen(q,add(q.at('codex',rest.at),[-1.6*k,3*k,-.6*k]),add(rest.lean,[-10*k,0,14*k]))
  }]
 },
 death:[2.4,'The quill slips from the hand, the ledger snaps shut and falls. The robe folds up on the floor and the scribe slumps over the closed book.',(q,u,t)=>{
  const hand0=q.at('hand1'),nib0=q.at('quill')
  const jolt=hump(t,0,.4),fall=drop(clamp((t-.45)/.6)),knock=t>1.05?exp(-8*(t-1.05))*cos(20*(t-1.05)):0,slump=smooth((t-.75)/.75),rest1=smooth((t-1.3)/.5)
  // The robe folds: the skirt crumples and the panels spread on the floor.
  q.move('heart',0,.8*jolt-13*fall+.5*max(0,knock),.6*fall)
  q.turn('heart',3*jolt)
  q.size('skirt',1+.12*fall,1-.5*fall,1+.12*fall)
  const spread=54*fall
  q.turn('hem2',spread);q.turn('hem0',-spread)
  q.turn('hem1',0,0,-spread);q.turn('hem3',0,0,spread)
  q.turn('inkwell',0,0,60*fall)
  q.turn('chest',5*jolt-44*slump)
  q.turn('mask',10*jolt+12*slump,7*slump+10*rest1,5*rest1)
  q.turn('beard',18*jolt+40*slump)
  for(const s of sides){q.size('eye'+(s+2),1,1-.88*smooth((t-1.35)/.35),1);q.move('brow'+(s+2),0,.6*jolt-.5*rest1,0)}
  q.land(smooth((t-.9)/.25),'heart',['codex','page1','page3','leaf','ribbon','quill',...chain(1),...chain(-1)])
  // The ledger closes in the air and lands flat in front.
  const shutting=smooth((t-.3)/.22),drop1=drop(clamp((t-.42)/.5)),over=smooth((t-.42)/.3),held=q.at('codex',[0,H,-14.5])
  q.pose.page1.rotation[2]=open+(89-open)*shutting;q.pose.page3.rotation[2]=-open-(89-open)*shutting
  q.size('leaf',1-.97*smooth((t-.2)/.1),1,1)
  q.reach('codex',[held[0]+(-3.6-held[0])*drop1,held[1]+(2.1-held[1])*drop1,held[2]+(-19-held[2])*drop1],{end:[0,H,-14.5],flat:[tilt+(14-tilt)*over,0,-90*over]})
  q.turn('ribbon',0,0,-40*drop1)
  // Both hands sink to the floor beside it.
  const limp=smooth((t-.4)/.6)
  bear(q)
  const left=q.at('hand3')
  q.limb(chain(1),mix(left,[10.5,2.4,-13],limp),{pole:mix([1,-.45,.3],[1,.2,.6],limp),flat:mix([tilt,38,6],[0,14,0],limp)})
  q.limb(chain(-1),mix(hand0,[-11,2.6,-12.5],limp),{pole:mix([-1,-.45,.35],[-1,.2,.6],limp),flat:mix([22,-8,16],[0,-16,0],limp)})
  // The quill flutters down and stays beside the right hand.
  const slip=clamp((t-.3)/.75),air=smooth(slip),sway=sin(TAU*1.5*slip)*(1-slip)
  q.reach('quill',[nib0[0]+(-13-nib0[0])*air,nib0[1]+(.6-nib0[1])*air**1.3,nib0[2]+(-21-nib0[2])*smooth(slip*2.2)-1.5*sway],{end:nib,flat:mix(rest.lean,[88,-72,0],smooth((t-.3)/.5))})
 }]
}
