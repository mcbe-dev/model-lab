import {TAU,smooth,hump,hold,shut,recoil,sides} from '../kit.mjs'
import {step} from '../joints.mjs'
const {sin,cos,PI,max}=Math

// Where each hoof stands. The forelegs bend forward at the knee and the hind legs fold back at the hock.
const legs=[
 {n:'11',x:-3.6,z:-7,pole:[0,0,-1],phase:.75},{n:'31',x:3.6,z:-7,pole:[0,0,-1],phase:.25},
 {n:'13',x:-3.6,z:8,pole:[0,0,1],phase:0},{n:'33',x:3.6,z:8,pole:[0,0,1],phase:.5}
]
const chain=n=>['leg'+n,'shin'+n,'hoof'+n]
// Keep every hoof on the floor under the moved body. `at` shifts one hoof: [x, lift, z, pitch].
// The shoulder and the hip glide along with a long step, so the leg never has to stretch.
function stand(q,at={}){
 for(const {n,x,z,pole} of legs){
  const [dx=0,y=0,dz=0,pitch=0]=at[n]??[]
  q.move('leg'+n,0,-.012*dz*dz,.3*dz)
  q.plant(chain(n),[x+dx,y,z+dz],{pole,flat:[pitch,0,0]})
 }
}
const blink=(q,u,...at)=>{for(const s of sides)q.size('eye'+(s+2),1,Math.min(...at.map(a=>shut(u,a,4.8))),1)}

export default {
 id:'solstice_hart',action:'bow',
 story:'This stag carries the two branches of the solar calendar. Its antlers dip to trace the shortest day.',
 view:{span:70,center:27,yaw:.66,pitch:.15},size:{width:1.2,height:1.85},egg:['#eadcb9','#d35e43'],
 pace:20,
 review:{feet:Object.fromEntries(legs.map(({n,x,z})=>['hoof'+n,[x,0,z]]))},
 build({j,b,beam}){
  // A deep chest, a tucked waist and a strong rump.
  j('heart',0,19.5,0,null)
  b('hide',0,19.5,-6.5,11,10,9)
  b('hide',0,20.5,.8,9,7,8)
  b('hide',0,20,8,10,9,8)
  // The calendar cloth hangs over the back. Its two flaps carry the sun.
  b('saddle',0,24.5,.5,12,1,7)
  for(const s of sides)b('saddle',s*5.5,20,.5,1,9,7)
  j('neck',0,23.5,-8)
  b('mane',0,24.2,-10.4,8,8,6,0,-24)
  b('hide@neck',0,29.5,-12.5,6,9,5,0,-16)
  b('mane',0,31,-9.5,3,9,3,0,-16)
  j('mask',0,33,-12.5,'neck')
  b('hide@neck',0,35.5,-14,7,7,8)
  b('hide@neck',0,33.5,-20,5,4,6)
  b('ink',0,35,-23.1,3,2,1)
  b('gold',0,39.8,-16.8,4,4,1,45,-14)
  b('star',0,39.8,-17.4,2,2,1,45,-14)
  // The eyes sit in dark sockets at the sides of the head, as on any deer.
  for(const s of sides)b('ink',s*3.3,36.1,-16.3,1,4,4)
  for(const s of sides){
   j('eye'+(s+2),s*3.5,36.4,-17,'mask')
   b('jade',s*3.7,36.4,-17.7,1,2,2)
   j('ear'+(s+2),s*3.2,37.5,-12,'mask')
   b('ear',s*5.6,38.1,-12,5,3,2,s*16)
   // One beam sweeps out and back, three tines rise and end in crystals.
   const at=([x,y,z])=>[s*x,y+1.5,z-.5]
   beam('bronze',at([2.6,36.5,-12.6]),at([6.8,42.6,-9.8]),2)
   beam('bronze',at([6.2,41.8,-10.2]),at([11.6,47.2,-9]),2)
   beam('gold',at([11.2,46.4,-9]),at([13.6,52.6,-11.6]),2)
   beam('gold',at([3.8,38.4,-12]),at([5.4,43,-17]),2)
   beam('gold',at([7.6,43,-9.8]),at([8.2,49.4,-13]),2)
   for(const v of [[13.9,53.4,-12],[5.6,43.6,-17.6],[8.3,50.2,-13.4]])b('prism',...at(v),2,2,2)
  }
  j('tail',0,23.5,11.5)
  b('hide@neck',0,21.5,12.5,4,6,2,0,-14)
  for(const {n,x,z} of legs){
   const s=Math.sign(x),front=z<0
   j('leg'+n,x,18,front?-6.5:7)
   if(front)b('hide@neck',x+s*.8,15.4,-6.9,4,8,5)
   else b('hide@neck',x+s*.8,15.4,7.5,4,8,6,0,-14)
   j('shin'+n,x,front?10.5:10,front?-7.8:11,'leg'+n)
   b('shank',x,front?7:6.6,front?-7.4:9.8,3,front?9:8,3,0,front?3:-19)
   j('hoof'+n,x,2.5,z,'shin'+n)
   b('hoof',x,1.5,z-.4,4,3,4)
  }
 },
 paints:{
  // Warm winter coat: soft two-texel clumps, a pale back and a row of dapples like a calendar.
  hide:['wax',({x,y,w,h,side,patch,box,mark,ramps})=>{
   if(side==='bottom')return ramps.ivory[patch%3?3:2]
   let t=side==='top'?4:y===0?4:y>=h-2&&!mark?2:3
   if(patch%7===1)t++
   else if(patch%5===0)t--
   if(!mark&&(side==='left'||side==='right')&&y===2&&x%4===1)return ramps.wax[5]
   return ramps.wax[max(1,t)]
  }],
  mane:['bronze',({x,y,w,h,side,ramps})=>{
   if(side==='bottom')return ramps.bronze[(x+y)%3?1:2]
   const lock=(x*5+Math.floor(y/3)*2)%4
   if(side!=='top'&&y===h-1&&x%4<2)return '00000000'
   return ramps.bronze[side==='top'?3+(x+y)%2:y>=h-2?1:lock===0?4:lock===2?2:3]
  }],
  hoof:['ink',({y,side,ramps})=>side!=='top'&&side!=='bottom'&&y===0?ramps.gold[3]:undefined],
  // The lower legs darken from the coat to the hoof.
  shank:['bronze',({x,y,h,side,patch,ramps})=>side==='top'||side==='bottom'?undefined:y<2?ramps.wax[(x+y)%3?2:3]:ramps.bronze[y>h-3?1+(x+y)%2:patch%3?3:2]],
  ear:['wax',({x,y,w,h,side,ramps})=>side==='front'&&y>0&&x>0&&x<w-1?ramps.copper[y===1?3:2]:undefined],
  // Vermillion felt with a gold border and one sun on each flap.
  saddle:['copper',({x,y,w,h,side,patch,ramps})=>{
   if(side==='top'?x===0||x===w-1:y===h-1)return ramps.gold[(x+y)%3?3:4]
   if((side==='left'||side==='right')&&w===7&&h===9){
    const a=Math.abs(x-3),c=Math.abs(y-4)
    if(a<2&&c<2)return a+c?ramps.gold[4]:'fff3b2'
    if(!a&&c===3||!c&&a===3)return ramps.gold[4]
   }
   return patch%7===1?'c75238':patch%5===0?'963b33':'b0432f'
  }]
 },
 loose:{
  tail:{to:[0,18.5,13],stiff:90,damp:7,air:1,limit:30},
  ear1:{to:[-8,38.7,-12],stiff:220,damp:10,limit:22},
  ear3:{to:[8,38.7,-12],stiff:220,damp:10,limit:22}
 },
 clips:{
  idle:[4.8,(q,u)=>{
   // Slow breath, a shift of weight onto the left hind leg and one long look at the lamps.
   const breath=(1-cos(TAU*2*u))/2,rest=hold(u,.42,.54,.84,.96),look=hold(u,.1,.2,.36,.46),listen=hold(u,.56,.62,.76,.84)
   q.move('heart',.5*rest,-.25*breath-.3*rest,0)
   q.turn('heart',0,0,-1.6*rest)
   q.turn('neck',2*breath-1+3*look,14*look-10*listen,0)
   q.turn('mask',-2*breath+4*look,12*look-10*listen,3*look-5*listen)
   for(const s of sides)q.turn('ear'+(s+2),0,s*(16*hump(u,.12+.03*s,.22+.03*s)+22*listen*(s>0?1:.3)),s*(8*look+10*hump(u,.86,.93)))
   q.turn('tail',0,0,16*sin(TAU*9*u)*hump(u,.28,.42))
   blink(q,u,.08,.5,.55)
   stand(q,{'33':[0,0,0,-14*rest]})
  }],
  walk:[.85,(q,u)=>{
   // Four beats: hind, fore, hind, fore. The head nods against the forelegs.
   const beat=TAU*2*u
   q.move('heart',.35*sin(TAU*u+.6),-.55+.3*cos(beat+.4),0)
   q.turn('heart',1.1*sin(beat+.9),1.6*sin(TAU*u),1.8*sin(TAU*u+.4))
   q.turn('neck',-4-3.5*sin(beat-.5),-1.6*sin(TAU*u))
   q.turn('mask',4+3*sin(beat-1.1),0,-1.8*sin(TAU*u+.4))
   q.turn('tail',4*sin(beat),0,7*sin(TAU*u-.7))
   stand(q,Object.fromEntries(legs.map(({n,phase,z})=>{
    const f=step(u,{phase,duty:.62,reach:5.2,lift:z<0?3.2:2.6,toe:26})
    return [n,[0,f.y,f.z,f.pitch]]
   })))
  }],
  bow:[2.6,(q,u)=>{
   // One foreleg reaches out, the other knee folds and the antlers draw the low arc of the sun.
   const ready=hump(u,0,.16),down=hold(u,.1,.34,.7,.92),sweep=smooth((u-.36)/.32)-.5,arc=hold(u,.28,.4,.64,.8)
   q.move('heart',0,.4*ready-3.6*down,1.2*down)
   q.turn('heart',2*ready-13*down)
   q.turn('neck',7*ready-34*down,26*sweep*arc)
   q.turn('mask',5*ready-24*down,14*sweep*arc,-10*sweep*arc)
   for(const s of sides)q.turn('ear'+(s+2),0,s*18*ready,-s*16*down)
   blink(q,u,.42,.46,.5)
   const lift=(a,b)=>max(0,sin(PI*max(0,Math.min(1,(u-a)/(b-a))))),out=smooth((u-.09)/.14)*(1-smooth((u-.84)/.13)),knee=smooth((u-.13)/.18)*(1-smooth((u-.75)/.17))
   stand(q,{'31':[0,1.8*(lift(.07,.25)+lift(.82,.99)),-5*out,8*out],'11':[0,.5*knee+1.4*(lift(.11,.33)+lift(.73,.94)),3.4*knee,-46*knee]})
  }],
  hit:[.5,(q,u)=>{
   const k=recoil(u),stamp=hump(u,.3,.8)
   q.move('heart',.4*k,-1.1*k,1.8*k)
   q.turn('heart',3*k,0,-3*k)
   q.turn('neck',16*k,9*k)
   q.turn('mask',-6*k,8*k,-8*k)
   for(const s of sides)q.turn('ear'+(s+2),0,-s*30*k,-s*10*k)
   q.turn('tail',-58*k)
   for(const s of sides)q.size('eye'+(s+2),1,1-.75*hump(u,0,.45),1)
   stand(q,{'11':[0,2.2*stamp,-.8*stamp,0]})
  }]
 },
 death:[2.4,'The stag staggers, its forelegs fold, the haunches follow and it lies down on its brisket. The antlers sink until the muzzle rests on the floor.',(q,u)=>{
  const start=hold(u,0,.08,.14,.26),kneel=smooth((u-.14)/.24),sit=smooth((u-.32)/.26),bow=smooth((u-.52)/.3),rest=smooth((u-.72)/.2)
  q.turn('heart',5*start-15*kneel*(1-sit)-2*sit,0,4*start+5*sit)
  q.move('heart',.8*start,-8*kneel-5.6*sit,1.5*start)
  q.turn('neck',14*start+10*kneel-78*bow+3*hump(u,.8,.9))
  q.turn('mask',8*start-4*kneel+46*bow,8*bow,-6*bow)
  for(const s of sides){q.turn('ear'+(s+2),0,-s*16*start,-s*24*bow);q.size('eye'+(s+2),1,1-.88*rest,1)}
  q.turn('tail',-30*start)
  // The forelegs fold with the hooves tucked back, the hind legs slide forward beside the belly.
  stand(q,{'11':[-1.6*kneel,.3*kneel,5*kneel,-78*kneel],'31':[1.6*kneel,.3*kneel,4*kneel,-78*kneel],
   '13':[-2.4*sit,.2*sit,-6*sit,4*sit],'33':[2.4*sit,.2*sit,-7*sit,4*sit]})
  q.land(smooth((u-.1)/.3))
 }]
}
