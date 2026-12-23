import {TAU,clamp,smooth,hump,hold,shut,recoil,sides,drop,bounce} from '../kit.mjs'
import {step,add,mix,lowest} from '../joints.mjs'
import {cloth} from '../surfaces.mjs'
const {sin,cos,PI,abs,max,min}=Math

const navy=cloth('robe','gold')[1]
// Dyed felt and calfskin in the red of the pack's seals: shade, field, light.
const red=['963b33','b0432f','c75238']
const book=[0,11.6,-6.6],wrist=s=>[s*4.9,11.4,-4.2]

// Both soles stay where the clip puts them: [x, lift, z, pitch, roll] from the resting stance.
function stand(q,at={}){
 for(const s of sides){
  const n=s+2,[dx=0,y=0,dz=0,pitch=0,roll=0]=at[n]??[]
  q.plant(['leg'+n,'shin'+n,'foot'+n],[s*2.9+dx,y,1.8+dz],{pole:[0,0,-1],flat:[pitch,0,roll]})
 }
}
// The almanac keeps its own level in the world and both paws follow its edges.
function grip(q,tilt){
 for(const s of sides)q.limb(['arm'+(s+2),'fore'+(s+2),'hand'+(s+2)],q.at('parcel',wrist(s)),{pole:[s*.5,-1,.4],flat:tilt})
}
function carry(q,[x=0,y=0,z=0]=[],tilt=[0,0,0]){
 q.move('parcel',x,y,z)
 q.aim('parcel',...tilt)
 grip(q,tilt)
}
const blink=(q,u,length,...at)=>{for(const s of sides)q.size('eye'+(s+2),1,min(...at.map(a=>shut(u,a,length))),1)}
const twitch=(q,u,beats,a,b)=>q.move('nose',0,.35*sin(TAU*beats*u)**2*hold(u,a,a+.02,b-.02,b),0)

export default {
 id:'vellum_hare',action:'present',
 story:'A walking courier listens for a chime with two long ears and presents a sealed almanac.',
 view:{span:47,center:19.5,yaw:.53,pitch:.18},size:{width:1,height:1.6},egg:['#ece0bc','#b0432f'],
 pace:20,
 review:{feet:{foot1:[-2.9,0,1.8],foot3:[2.9,0,1.8]},touching:[['hand1','parcel'],['hand3','parcel']]},
 build({j,b,beam}){
  // The courier's coat: a buttoned chest, a belted skirt and two tails that swing free.
  j('heart',0,9,0,null)
  b('coat@chest',0,13,.3,8,7,6)
  b('coat@belt',0,8.9,.3,9,3,7)
  b('scarf',0,16.4,-.1,9,2,8)
  beam('strap',[-4,9.4,-3],[3.3,16.2,-3],2,1)
  beam('strap',[-4,9.4,3.7],[3.3,16.2,3.7],2,1)
  for(const s of sides){
   j('tails'+(s+2),s*3.3,9.4,4)
   b('coat',s*3.3,6.6,4.3,3,6,1)
  }
  j('tail',0,8,4)
  b('fluff',0,7.7,5.2,3,3,3)
  j('ends',0,16.6,3.9)
  b('scarf@end',-1.2,13.7,4.9,2,6,1,5)
  b('scarf@end',1.4,14.3,4.6,2,5,1,-7)
  j('satchel',-4.9,9.9,1.2)
  b('satchel',-6.1,7.2,1.6,2,5,5)
  b('scroll',-6.1,10.4,.6,1,4,1,6)
  b('scroll',-6,10,2.6,1,3,1,-8)
  // A round head with a soft muzzle, tufted cheeks and a courier's cap between the ears.
  j('mask',0,17.4,0)
  b('fur@face',0,21.5,-.6,9,8,8)
  b('fluff@cheek',0,19.4,-1.1,10,4,4)
  b('fluff@muzzle',0,19.4,-5.4,5,3,2)
  b('cap',0,26.4,-2,5,2,4)
  b('ink',0,25.7,-4.6,5,1,2)
  b('gold',0,26.9,-4.2,2,2,1,45)
  j('nose',0,20.9,-6.2,'mask')
  b('nose',0,20.9,-6.4,2,1,1)
  for(const s of sides){
   const n=s+2
   j('eye'+n,s*3.9,21.6,-4.2,'mask')
   b('eye',s*3.9,21.6,-4.2,2,3,2)
   j('ear'+n,s*2.7,25,1.2,'mask')
   beam('ear',[s*2.6,24.7,1.1],[s*5,33.4,2.4],4,2)
   j('eartip'+n,s*4.9,33,2.3,'ear'+n)
   beam('ear@tip',[s*4.8,32.6,2.3],[s*6.1,38.5,2.7],3,1)
   j('arm'+n,s*4.8,15.2,.2)
   b('coat@plain',s*5.4,13.3,.4,3,5,3)
   j('fore'+n,s*5.5,11.2,.9,'arm'+n)
   b('coat@plain',s*5.1,11.3,-1,3,3,5)
   b('gold',s*5.1,11.3,-3.6,4,4,1)
   j('hand'+n,...wrist(s),'fore'+n)
   b('paw@hand',s*4.8,11.4,-6.6,3,3,5)
   j('leg'+n,s*2.6,7.6,.8)
   b('fur',s*2.6,6.3,-.4,3,5,5)
   j('shin'+n,s*2.7,5,-1.6,'leg'+n)
   beam('fur',[s*2.7,2,2],[s*2.7,5.4,-1.9],2,2)
   j('foot'+n,s*2.9,2.2,1.8,'shin'+n)
   b('paw',s*2.9,1,-1.2,3,2,7)
  }
  // The sealed almanac: two red covers around a block of pages.
  j('parcel',...book)
  b('cover',0,11.6,-8.1,8,7,1)
  b('pages',0,11.6,-6.6,7,6,2)
  b('cover',0,11.6,-5.1,8,7,1)
  b('gold',0,11.6,-8.5,3,3,1,45)
  b('prism',0,11.6,-8.9,2,2,1,45)
 },
 paints:{
  // Tawny vellum with two-texel tufts, darker along the back and paler toward the belly.
  fur:['wax',({x,y,w,h,side,mark,patch,ramps})=>{
   const c=ramps.wax,face=mark==='face'
   if(face&&side==='front'&&abs(x-4)<(y>2?3:y>0?1:0))return ramps.ivory[patch%5?5:4]
   if(side==='bottom')return ramps.ivory[patch%3?4:3]
   let t=side==='top'?2:y===0?3:face&&y>h-3?4:3
   if(patch%7===1||patch%11===4)t++
   else if(patch%5===0)t--
   return c[max(1,min(5,t))]
  }],
  // White down on the cheeks, the muzzle and the tail. The lowest hairs hang in tufts.
  fluff:['ivory',({x,y,w,h,side,mark,patch,ramps})=>{
   const c=ramps.ivory
   if(mark==='muzzle'){
    if(side==='front'&&(y===1&&x===2||y===2&&(x===1||x===3)))return ramps.bronze[1]
    if((side==='left'||side==='right')&&y===1&&x%2)return ramps.wax[2]
    return c[side==='bottom'?3:y===0?5:patch%5?5:4]
   }
   if(mark==='cheek'&&side!=='top'&&side!=='bottom'&&y===h-1&&(x+(side==='front'?1:0))%3===1)return '00000000'
   if(side==='bottom')return c[patch%3?3:2]
   return c[max(3,min(5,(y===h-1?3:5)-(patch%5===0?1:0)))]
  }],
  // Long feet and gripping paws with dark lines between the toes.
  paw:['ivory',({x,y,w,h,side,mark,patch,ramps})=>{
   const c=ramps.ivory
   if(side==='bottom')return ramps.wax[(x+y)%3?2:1]
   if(mark!=='hand'&&side==='front'&&x===1)return c[1]
   if(mark!=='hand'&&side==='top'&&x===1&&y>h-3)return c[2]
   if(mark==='hand'&&(side==='left'||side==='right')&&y===1&&x%4<3)return c[2]
   return c[side==='top'?patch%5?5:4:y===h-1?3:patch%7===1?5:4]
  }],
  // The inner ear is a narrow page of notes. The tip is dipped in ink.
  ear:['wax',({x,y,w,h,side,mark,patch,ramps})=>{
   const tip=mark==='tip'
   if(tip&&(side==='front'||side==='back')&&y===0&&(x===0||x===w-1))return '00000000'
   if(tip&&side==='top'&&(x===0||x===w-1)||tip&&(side==='left'||side==='right')&&y===0)return '00000000'
   if(tip&&(side==='top'||y<2+(x%2)))return ramps.ink[side==='top'?3:1+(x+y)%2]
   if(side==='front'&&x>0&&x<w-1)return y%2===(tip?1:0)&&!(y===6&&x===2)?ramps.gold[1+(x+y)%2]:ramps.gold[4]
   const c=ramps.wax
   if(side==='front')return c[4]
   return c[patch%7===1?4:patch%5===0?1:2+(side==='top'?1:0)]
  }],
  eye:['ink',({x,y,side,ramps})=>{
   if(y===0&&x===0)return ramps.star[5]
   if(y===2)return ramps.jade[x?2:1]
   return ramps.ink[x+y>1?1:0]
  }],
  nose:['copper',({x,y,side,ramps})=>ramps.copper[side==='top'?4:x?2:3]],
  // Navy cloth with a gold hem. The chest shows a pale waistcoat, the skirt carries the belt.
  coat:['robe',o=>{
   const {x,y,w,h,side,mark,ramps}=o,wall=side!=='top'&&side!=='bottom'
   if(mark==='chest'&&side==='front'){
    const d=abs(x-3.5)
    if(d<1)return x===3&&y%2?ramps.gold[4]:ramps.ivory[y%3?4:3]
    if(d<2)return ramps.gold[y%3?3:2]
   }
   if(mark==='belt'&&wall){
    if(y===0)return side==='front'&&abs(x-4)<2?ramps.gold[x===4?1:5]:ramps.bronze[x%4===1?2:1]
    if(y===2)return ramps.gold[x%4===1?4:3]
   }
   return navy(o)
  }],
  scarf:['copper',({x,y,w,h,side,mark,ramps})=>{
   if(mark==='end'&&y===h-1)return ramps.gold[x?3:4]
   if(side==='top')return red[(x*3+y*2)%7===0?1:(x+y)%5===0?0:2]
   return red[(x*3+y*2)%5===0?0:(x+y*2)%4===1?2:1]
  }],
  strap:['bronze',({x,y,w,side,ramps})=>side==='front'||side==='back'?ramps.bronze[y%4===1&&x===0?5:x?1:2]:ramps.bronze[1]],
  // A leather bag with a stitched flap and a clasp.
  satchel:['bronze',({x,y,w,h,side,patch,ramps})=>{
   const c=ramps.bronze
   if(side==='top')return c[patch%3?4:3]
   if(side==='bottom')return c[(x+y)%3?1:0]
   if(w===5){
    if(x===2&&(y===2||y===3))return y===2?ramps.gold[5]:ramps.gold[2]
    if(y===2)return x%2?c[5]:c[2]
    if(y<2)return c[patch%5===0?3:4]
    return c[patch%3?2:1]
   }
   return c[y===2?1:y<2?3:2-(x+y)%2]
  }],
  scroll:['ivory',({x,y,side,ramps})=>side==='top'?ramps.wax[1]:y===1?red[1]:ramps.ivory[y?4:5]],
  cap:['robe',({x,y,w,h,side,patch,ramps})=>side==='top'?ramps.robe[patch%5===0?2:patch%7===1?4:3]:side==='bottom'?ramps.robe[1+(x+y)%2]:y===h-1?ramps.gold[x%4===1?4:3]:ramps.robe[x%3?3:4]],
  // Calfskin with gilded corners and a thin tooled frame.
  cover:['copper',({x,y,w,h,i,j,side,patch,ramps})=>{
   if(side!=='front'&&side!=='back')return red[(x+y)%3?0:1]
   if(i<2&&j<2&&i+j<3)return ramps.gold[i+j===0?3:i+j===1?4:2]
   if(i===0||j===0)return red[0]
   if(i===1||j===1)return ramps.gold[1]
   return red[patch%5===0?0:patch%7===1?2:1]
  }],
  pages:['ivory',({x,y,side,ramps})=>side==='top'||side==='bottom'?ramps.ivory[y%2?5:3]:ramps.ivory[x%2?5:3]]
 },
 loose:{
  ear1:{to:[-5,33.4,2.4],stiff:170,damp:9,air:.8,limit:34},
  ear3:{to:[5,33.4,2.4],stiff:190,damp:9,air:.8,limit:34},
  eartip1:{to:[-6.1,38.5,2.7],stiff:120,damp:7,air:1,limit:34},
  eartip3:{to:[6.1,38.5,2.7],stiff:130,damp:7,air:1,limit:34},
  tail:{to:[0,7.6,7],stiff:260,damp:9,limit:24},
  ends:{to:[0,11,4.8],stiff:18,damp:4,gravity:.5,air:3,limit:46},
  tails1:{to:[-3.3,3.6,4.3],stiff:26,damp:5,gravity:.6,air:2,limit:36,axis:'x'},
  tails3:{to:[3.3,3.6,4.3],stiff:26,damp:5,gravity:.6,air:2,limit:36,axis:'x'},
  satchel:{to:[-5.6,5,1.6],stiff:30,damp:5,gravity:1,limit:20}
 },
 clips:{
  idle:[4.8,(q,u)=>{
   // One ear searches, then the other. When the chime comes both stand up and the courier looks at the reader.
   const breath=(1-cos(TAU*2*u))/2,right=hold(u,.07,.14,.3,.38),left=hold(u,.42,.49,.62,.7),chime=hold(u,.75,.79,.92,.99),tap=hump(u,.5,.54)+hump(u,.555,.595)
   q.move('heart',.35*left-.35*right,-.35*breath+.35*chime,0)
   q.turn('heart',.7*breath+1.5*chime,0,1.6*right-1.6*left)
   q.turn('mask',2*chime-1.4*breath,17*right-15*left,7*left-6*right)
   q.turn('ear1',-3*breath+5*chime,26*right,5*right-9*chime+5*left)
   q.turn('ear3',-3*breath+5*chime,-26*left,-5*left+9*chime-5*right)
   q.turn('eartip1',0,0,7*right);q.turn('eartip3',0,0,-7*left)
   q.turn('tail',0,18*sin(TAU*10*u)*hump(u,.78,.9),0)
   twitch(q,u,20,.16,.28);twitch(q,u,20,.8,.9)
   blink(q,u,4.8,.05,.4,.73)
   stand(q,{3:[0,0,0,17*tap]})
   carry(q,[0,.25*breath+.5*chime,-.3*chime],[2*breath+4*chime,0,1.5*left-1.5*right])
  }],
  walk:[.7,(q,u)=>{
   // One hop per cycle. The legs give on landing, push off over the toes and tuck in the air.
   const duty=.56,down=u<duty,s=down?u/duty:(u-duty)/(1-duty),arc=4*s*(1-s)
   q.move('heart',0,down?.4-1.6*arc:.4+2.3*arc,0)
   q.turn('heart',-8+5*sin(TAU*(u-.34)),0,1.2*sin(TAU*u))
   q.turn('mask',6-4*sin(TAU*(u-.42)),0,-1.2*sin(TAU*u))
   q.turn('ear1',-12);q.turn('ear3',-12)
   for(const s of sides)q.turn('tails'+(s+2),-20)
   stand(q,Object.fromEntries(sides.map(s=>{
    const f=step(u,{duty,reach:3.92,lift:2.6,toe:26})
    return [s+2,[0,f.y,f.z-.3*s,f.pitch]]
   })))
   carry(q,[0,.5*cos(TAU*(u-.12)),0],[3*sin(TAU*(u-.2)),0,0])
  }],
  present:[2.6,(q,u)=>{
   // A short hop for attention, then a bow with the almanac held out and one look up at the reader.
   const ready=hump(u,.02,.15),air=clamp((u-.13)/.12),leap=4*air*(1-air),land=hump(u,.23,.37)
   const bow=hold(u,.33,.48,.76,.92),look=hold(u,.52,.6,.72,.82),back=smooth((u-.3)/.12)*(1-smooth((u-.84)/.12))
   const lift=(a,b)=>sin(PI*clamp((u-a)/(b-a)))
   q.move('heart',0,-1.5*ready+2.1*leap-1.4*land-1.5*bow,.6*bow)
   q.turn('heart',3*ready-3*leap-17*bow)
   q.turn('mask',5*ready+4*leap-7*bow+22*look,0,5*look)
   for(const s of sides){
    q.turn('ear'+(s+2),6*ready+8*leap-10*bow+12*look,0,s*(9*ready+8*leap-6*bow))
    q.turn('eartip'+(s+2),-8*bow+6*look)
   }
   q.turn('tail',0,20*sin(TAU*9*u)*hump(u,.56,.76),0)
   twitch(q,u,14,.58,.72);blink(q,u,2.6,.42,.86)
   stand(q,{1:[0,1.9*leap+1.3*(lift(.3,.42)+lift(.84,.96)),3*back,-12*leap-4*back],3:[0,1.9*leap,0,-12*leap]})
   const tilt=[24*bow,0,0]
   q.reach('parcel',mix(q.at('heart',[0,book[1]+.8*ready-.4*land,book[2]]),[0,12.4,-12.2],bow),{end:book,flat:tilt})
   grip(q,tilt)
  }],
  hit:[.45,(q,u)=>{
   // Startled: the ears fold back, the feet leave the floor and the paws hug the almanac.
   const k=recoil(u),up=sin(PI*clamp(u/.62)),give=hump(u,.5,1)
   q.move('heart',.4*k,1.3*up-.8*give,1.6*k)
   q.turn('heart',6*k,0,-3*k)
   q.turn('mask',-8*k,10*k,7*k)
   for(const s of sides){q.turn('ear'+(s+2),-30*k,0,-s*8*k);q.size('eye'+(s+2),1,1-.7*hump(u,0,.5),1)}
   q.turn('nose',0);q.turn('tail',-24*k)
   stand(q,{1:[0,1.5*up,1.1*up*up,-12*up],3:[0,1.8*up,1.6*up*up,-16*up]})
   carry(q,[0,1.1*k,-.4*k],[8*k,0,-5*k])
  }]
 },
 death:[2.3,'The courier startles, drops the almanac and topples onto its side with its ears flopped.',(q,u)=>{
  const jolt=hump(u,0,.18),slack=smooth((u-.12)/.2),tip=drop((u-.34)/.28),knock=bounce(u,.65,.06),rest=smooth((u-.62)/.2)
  const angle=9*slack*(1-tip)+84*tip-5*knock,a=angle*PI/180
  q.turn('heart',6*jolt-7*slack*(1-tip),0,-angle)
  q.move('heart',8*sin(a),9*cos(a)-9+.8*jolt-1.2*slack*(1-tip),0)
  q.turn('mask',10*jolt-12*slack-4*rest,0,-14*slack*(1-tip)-5*rest)
  for(const s of sides)q.size('eye'+(s+2),1,1-.88*smooth((u-.6)/.14),1)
  // The lower ear is caught by the floor, so it folds along the head before the head arrives.
  const fold=smooth((u-.4)/.18)
  q.turn('ear1',12*jolt-16*slack-10*rest,0,-10*rest);q.turn('ear3',12*jolt-16*slack-4*rest,0,24*fold)
  q.turn('eartip1',-10*slack,0,-12*rest);q.turn('eartip3',-10*slack,0,14*fold)
  // The lower arm folds under the chest. Nothing of the body may sink into the floor.
  q.move('arm3',-2.8*tip,-.8*tip,-2.6*tip)
  q.move('tails3',-.8*tip)
  const trunk=['heart','mask','leg1','leg3'],low=lowest(q.p,q.pose,n=>trunk.includes(n))
  if(low<0)q.move('heart',0,-low,0)
  stand(q,{1:[-1.5*tip,3.4*tip,-2.4*tip,-14*tip,-84*tip],3:[-4*tip,0,.8*tip,-8*tip,-84*tip]})
  // The almanac slips out of the paws, turns over once and lands on its back.
  const gone=smooth((u-.14)/.08),fall=drop((u-.17)/.17),hop=bounce(u,.38,.045),held=q.at('heart',book)
  const at=mix(held,[-1.5,2,-13.5],fall);if(fall<1)at[1]=held[1]+(2-held[1])*fall
  q.reach('parcel',[at[0],at[1]+1.1*hop,at[2]],{end:book,flat:[90*smooth(fall*1.1),24*fall,0]})
  const hang=smooth((u-.16)/.16)
  for(const s of sides){
   const edge=add(held,[s*4.9,-.2,2.4]),limp=s>0?[11.4,2.6+1.4*sin(PI*tip),-9]:[9.8,6.6,-7.2-2.4*sin(PI*tip)]
   const free=add(q.at('heart',[s*5.6,9.6,-4.6]),[0,0,0])
   q.limb(['arm'+(s+2),'fore'+(s+2),'hand'+(s+2)],mix(mix(edge,free,hang*gone),limp,tip),{pole:[s*.5*(1-tip)-tip,-1+(s>0?1:2)*tip,.4*(1-tip)],flat:[-30*hang*(1-tip),0,-84*tip]})
  }
 }]
}
