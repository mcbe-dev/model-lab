// Shard Stag: a proud stag whose antlers grow from basalt roots into glowing crystal tines.
import {sides,side,key,hold,beat,wave,smooth,mix,clamp,step,gaits,tau} from './kit.mjs'
import {coat,patch,rock,violet,gem,ivory} from './paints.mjs'
import {mul,apply,rotation,boneMatrix,invert,turnOnly,turnBack,euler,sub,add,times,cross,unit,about,arc} from './matrix.mjs'
const {sin,cos,PI,abs,min,max,hypot,acos,atan2,floor,round}=Math

// Joints. Limbs are given for the left side.
const J={
 body:[0,17.6,3],chest:[0,17.8,.5],hips:[0,17.8,5],
 neck_0:[0,18.8,-3.2],neck_1:[0,24.4,-4.8],head:[0,29.2,-7.6],jaw:[0,24.9,-9.4],
 thigh_0:[2.7,17.6,-1.8],shin_0:[2.7,8.9,-3.8],hoof_0:[2.7,2,-2.8],
 thigh_1:[2.9,17.2,6.4],shin_1:[2.9,12.3,4.7],hock_1:[2.9,8,9],hoof_1:[2.9,2,8]
}

// Paint. One letter is one color: 0-6 basalt, a-e violet, A-H crystal, p-u ivory, x and y the hoof edge.
const ink={x:'05030b',y:'0a0611'}
rock.forEach((c,i)=>ink[i]=c)
violet.forEach((c,i)=>ink['abcde'[i]]=c)
gem.forEach((c,i)=>ink['ABCDEFGH'[i]]=c)
ivory.forEach((c,i)=>ink['pqrstu'[i]]=c)
// Drawn faces. Rows run down, or back from the front edge on top and bottom. Side columns run from the
// front edge back, the others from right to left. A short row is mirrored. With s the columns run from
// the inner edge outwards, so a left and a right part match.
const art=(maps,rest,s=0)=>f=>{
 const flank=f.side===0||f.side===2,map=maps[flank?'side':f.face]
 if(!map)return rest(f)
 const row=map[min(map.length-1,f.side>=4?f.k:f.j)],n=flank?f.k:s<0?f.W-1-f.i:f.i
 return ink[row[min(row.length-1,n<row.length?n:(flank?f.D:f.W)-1-n)]]
}
const basalt=coat([rock[2],rock[4],rock[5],rock[6]],{seed:4})
const dark=coat([rock[1],rock[2],rock[3],rock[5]],{seed:6})
const mantle=coat([violet[1],violet[2],violet[3],violet[4]],{seed:9})
// The mantle covers the back. Its hem is one stepped line in model space, so it runs on from box to box.
const hem=z=>[17,17,16,16,15,15,16,16,17,17,17,17,16,16,15,15,14,14,14][clamp(floor(z)+7,0,18)]
const hide=(x0,y0,z0)=>f=>{
 const x=abs(x0+f.i+.5),y=floor(y0+f.H-f.j-.5),z=floor(z0+f.k+.5),up=y-hem(z)
 const n=patch(f.side%2?x+40:z+20,f.side>=4?x+20:y,5)
 if(f.face==='bottom')return rock[f.X<1?2:f.k%3===0&&f.edge?0:1]
 // A dark line runs down the spine and the light catches the outer edge.
 if(f.face==='top')return violet[x<1?1:x<2?2:f.i===0||f.i===f.W-1?4:3]
 if(up>=0)return violet[f.j===0?4:up===0?1:up<3&&(z&1||up===1)?2:3]
 if(up===-1)return rock[1]
 return rock[clamp((f.j<f.H-3?5:4)+(n>.76?1:n<.2?-1:0)-(f.j===f.H-1?2:0),1,6)]
}
// Antler: basalt at the root, violet where the crystal begins, light at the tip. a and b are the
// shares of the way from root to tip where the box starts and ends.
const vein=[rock[3],rock[4],rock[5],rock[6],violet[1],violet[2],gem[2],gem[3],gem[4],gem[5],gem[6],gem[7]]
const antler=(a,b)=>f=>{
 if(f.side>=4)return vein[clamp(floor((f.face==='top'?b:a)*12+(f.edge&&f.i%2?-1:0)),0,11)]
 const along=mix(b,a,(f.j+.5)/f.H),facet=f.w>1?(f.x===0?.5:-.6):f.side%2?.3:-.4
 return vein[clamp(floor(along*11.9+facet+(patch(f.around,f.j,3)-.5)*1.2),0,11)]
}
const paints={
 stag_skull:art({
  side:['5566ee','5555de','5545cd','4445de','4444cd','4434bd','33331c','222221'],
  back:['eedc','edcb','dedb','5dcb','4cdb','44cb','344b','2333'],top:['5555','5555','4555','45dd','4ddc','deec']
 },basalt),
 stag_crown:art({top:['dee','cde','bcd','bcd','cde'],side:['eeeed','cdcdc'],front:['eee','dcc'],back:['eee','ddc']},mantle),
 // The star between the brows points down to the eye.
 stag_star:art({front:['ee','de','1d'],side:['eed','dcc','cb1'],top:['ee','de','cd'],back:['cc'],bottom:['1b','11','11']},mantle),
 stag_keel:art({side:['444444','333332'],front:['444','233'],back:['333','122'],bottom:['122','112','122','212','122','111']},dark),
 stag_muzzle:art({
  front:['665','554','443','332'],side:['6655554','5544444','4443343','3322222'],top:['655','555','444'],
  back:['444','344','334','222'],bottom:['3bc','3cd','2bc','22b','222','122','112']
 },basalt),
 stag_bridge:art({
  top:['ee','de','5d','56'],side:['eed5','dcb4','bb14'],front:['ed','dd','cd'],bottom:['cd','bc','11','11'],back:['44','33']
 },dark),
 stag_nose:art({front:['465','x32'],side:['42','1x'],top:['566','344'],back:['11'],bottom:['11','x1']},dark),
 stag_jaw:art({side:['333333','ddcb44'],front:['23','de'],bottom:['dd','cd','bc','b3','33','32'],top:['01','01','01','12','12','12']},dark),
 stag_ear_root:art({front:['5c','4b'],back:['54','43'],side:['55','44']},basalt),
 stag_ear:art({front:['56d','5ed','5dc','45b'],back:['566','555','545','444'],side:['6','5','5','4'],top:['566'],bottom:['433']},basalt),
 stag_ear_blade:art({front:['5e5','5d5'],back:['565','555'],side:['6','5'],top:['565'],bottom:['454']},basalt),
 stag_ear_tip:art({front:['s','6'],back:['r','5'],side:['s','6'],top:['t']},basalt),
 stag_neck_low:art({
  side:['6555de','5555de','5545cd','54451d','4545de','4445cd','4444de','4434cd'],
  back:['edb','edb','dcb','edb','edc','dcb','edb','ddb'],
  front:['455','445','444']
 },basalt),
 stag_neck_high:art({
  side:['655de','555de','554cd','5451d','445de','444cd','444de'],
  back:['eb','eb','db','ec','eb','db','ec'],front:['45','44','34','44']
 },basalt),
 // Hackles: three locks per tier, dark between the tips.
 stag_mane:art({front:['eee','ede','edd','dcd','cbd'],side:['eed','ddc','dcb','cb4','b14'],back:['ccc','ccb','bbb'],top:['eed','ddd'],bottom:['b1b','111','222']},mantle),
 stag_mane_high:art({front:['ee','ed','db','c1'],side:['edd','dcc','cb4','b14'],back:['cc','bc','bb'],top:['ed'],bottom:['b1','11','22']},mantle),
 stag_mane_tip:art({front:['ed','ed','dc','db','1b'],side:['ed','dc','dc','cb','11'],back:['cb','bb','bb','ba'],top:['ed'],bottom:['1b']},mantle),
 stag_blaze:art({front:['eee','dee','1de','5cd','41c','331'],side:['e6','d5','15','54','43','32'],top:['eed','ddd'],back:['222','122']},basalt),
 stag_shoulder:art({
  side:['eeeed','ddddc','cddcc','bcdcb','1bcb1','51b15','55155'],
  front:['ee','dd','cd','bc','1b','51','54'],back:['ed','dc','cc','b1','15','54','44'],top:['ed','ee','ee','ed','dd']
 },basalt),
 stag_chest:hide(-3.5,13.7,-5.8),
 stag_withers:art({top:['eb','ec','db','eb','ec','db'],side:['eeeeee','ddcddc'],front:['ee','dc'],back:['ee','dc']},mantle),
 stag_waist:hide(-2.5,15,.1),
 stag_hips:hide(-3.5,14.9,4),
 stag_rump:art({back:['eed','edc','dcb','cbb','1b1'],side:['ed','dd','dc','cb','b1'],top:['ddb','eeb'],bottom:['122']},mantle),
 // Three fawn spots on a calm field.
 stag_haunch:art({
  side:['eeeeee','dddddd','ceecdd','ceecee','cccbee','beeccc','beebbb','1bb1b1'],
  front:['eee','ddd','dcd','ccd','bcc','bbc','1bb','411'],back:['eee','ddd','dde','cce','bbc','bcc','1bb','311'],top:['dee','dde','dde','dde','dde','dde']
 },mantle),
 stag_stifle:art({side:['bbb1','1b15','5155','4454'],front:['b5','15','54','43'],back:['b4','14','43','32']},basalt),
 stag_forearm:art({side:['655','654','554','543','443','432','321'],front:['66','65','55','54','44','43','32'],back:['43','43','43','32','32','21','21']},dark),
 stag_gaskin:art({side:['65','65','54','54','43','43','32'],front:['66','65','55','54','44','43','32'],back:['44','43','43','32','32','21','21']},dark),
 stag_cannon:art({side:['65','65','54','43','43','32','21'],front:['66','65','54','54','43','32','21'],back:['43','43','32','32','21','21','10']},dark),
 stag_pastern:art({side:['dc','b1'],front:['ed','c1'],back:['cb','b1']},dark),
 stag_toe:art({side:['543','21y'],front:['5','2'],back:['3','x'],top:['5','4','3'],bottom:['x','y','1']},dark),
 stag_tail:art({front:['ede','dcd','cbc','bab'],back:['eee','ded','ded','cdc'],side:['de','cd','bd','ac']},mantle),
 stag_tail_tip:art({front:['ed','dc','cb'],back:['ss','ee','ed'],side:['de','cd','be'],top:['ds']},mantle)
}
// The face catches the light on the outside and falls into shadow at the socket.
for(const s of sides){
 paints['stag_brow_'+side(s)]=art({front:['5566','3455'],side:['655','443'],top:['4555','4556','5566'],bottom:['1122']},basalt,s)
 paints['stag_temple_'+side(s)]=art({front:['46','36','35','35'],side:['6655','5554','5544','4444'],top:['46','45','55','55'],back:['44','43','33'],bottom:['22','32']},basalt,s)
 paints['stag_cheek_'+side(s)]=art({front:['35','35','25','24','23'],side:['655','554','544','443','332'],top:['45','55'],back:['44','43','33'],bottom:['12','22']},basalt,s)
}
for(const [name,a,b] of [['root',0,.28],['beam',.26,.52],['bough',.5,.74],['crest',.72,1],['guard',.24,.62],['base',.4,.66],['tine',.64,1]])paints['stag_antler_'+name]=antler(a,b)

// A rod from one point to the next, w wide and d deep. Points are given for the left side.
const rod=(part,s,a,b,[w,d],paint,more=.6)=>{
 const way=sub([s*b[0],b[1],b[2]],[s*a[0],a[1],a[2]]),h=max(1,round(hypot(...way)+more)),[x,y,z]=add([s*a[0],a[1],a[2]],times(way,.5))
 part(x,y-h/2,z,w,h,d,paint,euler(arc([0,1,0],way)).map(v=>+v.toFixed(2)))
}
function build(part,p){
 const body=part('body',null,J.body)
 body(0,15,3.6,5,5,7,'stag_waist')
 const chest=part('chest','body',J.chest)
 chest(0,13.7,-2.3,7,7,7,'stag_chest')
 chest(0,12.5,-2,5,2,6,'stag_keel')
 chest(0,13.6,-6.2,5,6,2,'stag_blaze')
 chest(0,20,-.6,4,2,6,'stag_withers',[-7,0,0])
 const hips=part('hips','body',J.hips)
 hips(0,14.9,7,7,6,6,'stag_hips')
 hips(0,15.2,10.2,5,5,2,'stag_rump')
 const tail=part('tail','hips',[0,19.4,10.6])
 rod(tail,1,[0,18.9,10.3],[0,21.7,12.5],[3,2],'stag_tail')
 rod(tail,1,[0,21.4,12.3],[0,24,13.3],[2,2],'stag_tail_tip',.2)
 const low=part('neck_0','chest',J.neck_0)
 low(0,17.4,-4,5,8,6,'stag_neck_low',[15,0,0])
 const mane=part('mane','neck_0',[0,22.6,-6.2])
 mane(0,17.6,-6.8,5,5,3,'stag_mane',[4,0,0])
 mane(0,14.2,-7.4,3,5,2,'stag_mane_tip',[-6,0,0])
 const high=part('neck_1','neck_0',J.neck_1)
 high(0,23.2,-6.1,4,7,5,'stag_neck_high',[30,0,0])
 high(0,20.7,-7.9,4,4,3,'stag_mane_high',[10,0,0])
 const head=part('head','neck_1',J.head)
 head(0,27.3,-9,8,8,6,'stag_skull')
 head(0,34.8,-8.4,6,2,5,'stag_crown')
 head(0,27.3,-12.4,8,8,1,'iris')
 head(0,34.4,-12,3,3,3,'stag_star',[8,0,0])
 for(const s of sides){
  const n=side(s)
  head(s*3.1,34.6,-12,4,2,3,'stag_brow_'+n,[4,0,-9*s])
  head(s*4.7,31.1,-11.5,2,4,4,'stag_temple_'+n)
  head(s*4.4,27.1,-11.8,2,5,3,'stag_cheek_'+n,[0,0,9*s])
 }
 head(0,24,-10.4,6,4,7,'stag_muzzle',[4,0,0])
 head(0,24,-14.8,4,3,4,'stag_bridge',[9,0,0])
 head(0,24.7,-16.8,3,2,2,'stag_nose',[9,0,0])
 const jaw=part('jaw','head',J.jaw)
 jaw(0,22.9,-12.8,4,2,6,'stag_jaw',[7,0,0])
 for(const s of sides){
  const n=side(s),at=([x,y,z])=>[s*x,y,z]
  // A leaf: narrow root, broad blade, pointed end.
  const ear=part('ear_'+n,'head',[s*4,33.4,-7.6])
  rod(ear,s,[3.6,33.2,-7.8],[5.4,34,-7.6],[2,2],'stag_ear_root',0)
  rod(ear,s,[5.1,33.9,-7.6],[8.7,35.5,-7.2],[5,1],'stag_ear',0)
  rod(ear,s,[8.5,35.4,-7.2],[10.4,36.2,-7],[3,1],'stag_ear_blade',0)
  rod(ear,s,[10.2,36.1,-7],[11.8,36.9,-6.8],[1,1],'stag_ear_tip',0)
  // The beam sweeps back and out, then up. Its tines stand forward of it like a fan.
  const horn=part('antler_'+n,'head',[s*2.2,36.4,-8]),spur=(list,...rest)=>list.slice(1).forEach((b,i)=>rod(horn,s,list[i],b,...rest[i]))
  spur([[2.1,35.8,-8],[4.6,38.4,-6],[9.2,40.5,-4],[12.7,43.3,-4.6],[13.6,46.6,-5.6]],
   [[3,3],'stag_antler_root'],[[2,2],'stag_antler_beam'],[[2,2],'stag_antler_bough'],[[1,1],'stag_antler_crest'])
  spur([[2.9,37,-8.8],[3.7,38.8,-12],[4,41.4,-13.4]],[[1,1],'stag_antler_guard'],[[1,1],'stag_antler_tine'])
  spur([[4.7,38.6,-6],[5,41.2,-7.4],[4.7,43.8,-9.8]],[[2,2],'stag_antler_base'],[[1,1],'stag_antler_tine'])
  spur([[9.2,40.5,-4],[9.4,43.2,-5.4],[9.1,45.8,-7.8]],[[2,2],'stag_antler_base'],[[1,1],'stag_antler_tine'])
  rod(horn,s,[11.6,42.4,-4.4],[15.4,43.6,-5],[1,1],'stag_antler_tine')
  // Forelegs
  const arm=part('thigh_'+n+'_0','chest',at(J.thigh_0))
  arm(s*3.7,12.5,-2.3,2,7,5,'stag_shoulder',[-14,0,0])
  arm(s*2.7,8,-3.2,2,7,3,'stag_forearm',[-11,0,0])
  const shin=part('shin_'+n+'_0','thigh_'+n+'_0',at(J.shin_0))
  shin(s*2.7,2.2,-3.3,2,7,2,'stag_cannon',[8,0,0])
  hoof(part('hoof_'+n+'_0','shin_'+n+'_0',at(J.hoof_0)),s,J.hoof_0)
  // Hind legs
  const thigh=part('thigh_'+n+'_1','hips',at(J.thigh_1))
  thigh(s*3.4,11.8,6.8,3,8,6,'stag_haunch',[-14,0,0])
  thigh(s*3.5,10.6,5.4,2,4,4,'stag_stifle',[-24,0,0])
  const calf=part('shin_'+n+'_1','thigh_'+n+'_1',at(J.shin_1))
  calf(s*2.9,6.7,6.8,2,7,2,'stag_gaskin',[45,0,0])
  const hock=part('hock_'+n+'_1','shin_'+n+'_1',at(J.hock_1))
  hock(s*2.9,2,8.6,2,7,2,'stag_cannon',[-9.5,0,0])
  hoof(part('hoof_'+n+'_1','hock_'+n+'_1',at(J.hoof_1)),s,J.hoof_1)
 }
}
function hoof(part,s,[x,,z]){
 part(s*x,1.3,z-.3,2,2,2,'stag_pastern',[-22,0,0])
 for(const k of [-1,1])part(s*x+k*.75,0,z-.9,1,2,3,'stag_toe',[0,-k*7,0])
}

// Motion
const degrees=180/PI
// World matrix of the trunk link that carries a limb.
const carry=(q,link)=>mul(boneMatrix({pivot:J.body},q.bones.body),boneMatrix({pivot:J[link]},q.bones[link]))
const corner=(a,b,c)=>acos(clamp((a*a+b*b-c*c)/(2*a*b),-1,1))
// Holds the head at a place and an attitude in the world while the neck takes up the motion of the chest.
// free 1 lets the chest carry the head along.
function poise(q,{x=0,y=0,z=0,pitch=0,yaw=0,roll=0,free=.2}={}){
 const M=carry(q,'chest'),[a,b,c]=[J.neck_0,J.neck_1,J.head],goal=add(c,[x,y,z])
 const local=sub(apply(invert(M),mix(add(goal,q.shift),apply(M,goal),free)),a),rest=sub(c,a)
 const A=hypot(...sub(b,a)),B=hypot(...sub(c,b)),D=clamp(hypot(...local),abs(A-B)+.1,A+B-.02),R=hypot(...rest)
 const n=unit(cross(sub(b,a),sub(c,b)))
 const low=mul(arc(rest,local),about(n,corner(A,R,B)-corner(A,D,B))),high=about(n,corner(A,B,R)-corner(A,B,D))
 q.turn('neck_0',...euler(low))
 q.turn('neck_1',...euler(high))
 const want=mul(rotation(euler(turnOnly(M)).map(v=>v*free)),rotation([pitch,yaw,roll]))
 q.turn('head',...euler(mul(turnBack(mul(turnOnly(M),mul(low,high))),want)))
}
// The thigh follows the hoof. Shin and hock close the rest of the way, as in a real hind leg.
function haunches(q){
 const M=carry(q,'hips'),back=invert(M)
 for(const s of sides){
  const n=side(s)+'_1',f=q.foot(n),hip=J.thigh_1,rest=sub(J.hoof_1,hip)
  const mark=add([s*J.hoof_1[0],...J.hoof_1.slice(1)],[f.x,f.y,f.z])
  const d=sub(apply(back,mix(add(mark,q.shift),apply(M,mark),f.hang)),hip)
  const swing=(atan2(d[2],-d[1])-atan2(rest[2],-rest[1]))*degrees,close=hypot(d[1],d[2])-hypot(rest[1],rest[2])
  q.turn('thigh_'+n,clamp(.5*swing+(close>0?7:4)*close,-75,40),0,0)
  // The shoulder blade glides with the foreleg.
  const fore=q.foot(side(s)+'_0')
  if(fore.hang<.5)q.move('thigh_'+side(s)+'_0',0,0,clamp(fore.z,-6,6)*.13*(1-2*fore.hang))
 }
}
const arch=(s,k=1)=>max(0,sin(PI*clamp(s)))**k
// One hoof of a gait. It folds back under the leg in the swing and reaches out before it lands.
function pace(q,name,{at,duty,stride,lift,tuck=40,heel=10,reach=8,hang=0,wide=0,set=0}){
 const p=((q.u-at)%1+1)%1,f=step(q.u,{at,duty,stride,lift,roll:0,heel:0}),s=(p-duty)/(1-duty)
 const pitch=p<duty?heel*smooth((p/duty-.75)/.25):heel*(1-smooth(s/.25))+tuck*arch(s/.82,1.2)-reach*arch((s-.7)/.3)
 // The free leg swings only a little past the ends of its step.
 const over=max(0,abs(f.z)-stride/2),z=Math.sign(f.z)*(abs(f.z)-over+over/(1+over/2.5))
 q.foot(name,{x:(name.startsWith('left')?1:-1)*wide,z:z+set,y:f.y,pitch,hang:p<duty?0:hang*arch(s,.3)})
}
// Single steps: [start, end, z, lift, tuck]. Between them the hoof stays where it landed.
function tread(q,name,list){
 let z=0,y=0,pitch=0
 for(const [a,b,to,lift=3,tuck=35] of list){
  if(q.t<=a)break
  const s=clamp((q.t-a)/(b-a))
  z=mix(z,to,smooth(s));y=lift*arch(s);pitch=tuck*arch(s/.9)
 }
 q.foot(name,{z,y,pitch})
}
const fours=['left_0','right_0','left_1','right_1']
const ears=(q,l,r=l)=>{q.turn('ear_left',l[0],l[1],l[2]);q.turn('ear_right',r[0],-r[1],-r[2])}
// Folded on the floor. k 0 stands, k 1 lies on the chest with all legs under the body.
function lie(q,fore,hind,lean=0){
 for(const s of sides){
  const n=side(s)
  q.foot(n+'_0',{y:.2*fore,x:s*(.6+.6*abs(lean))*fore,z:.2*fore,pitch:95*smooth(fore)})
  q.foot(n+'_1',{z:-5.4*hind,x:s*1.8*hind,pitch:12*hind})
  q.move('thigh_'+n+'_0',(s*.5+(s>0?lean:0))*fore,s>0?1.4*lean:0,-1*fore);q.move('thigh_'+n+'_1',s*.9*hind,0,.6*hind)
 }
}
const moves={
 idle(q){
  const {t,u}=q,b=wave(u,0,2),late=wave(u,-.07,2)
  const listen=hold(t,.9,1.3,2.5,3),turn=key(t,[[0,0],[.95,0],[1.25,-16],[1.95,-16],[2.2,12],[2.7,12],[3.2,0],[5,0]])
  const paw=hold(t,3.1,3.5,3.8,4.15)
  q.move('body',-.5*hold(t,2.9,3.3,3.9,4.4),.14*b-.12,0)
  q.turn('body',0,0,-1.2*hold(t,2.9,3.3,3.9,4.4))
  q.turn('chest',-.7*b);q.turn('hips',.5*late)
  q.foot('left_0',{y:4.2*paw,z:-1.6*paw,pitch:48*paw})
  poise(q,{y:.18*late-.5+.5*listen,z:.3-.6*listen,pitch:4-7*listen+.8*late,yaw:turn,roll:-.12*turn,free:.15})
  ears(q,[0,30*hold(t,1.7,1.85,2.3,2.5)-8*listen,-10*beat(t,4.5,.12)],[0,-8*listen+28*hold(t,1,1.15,1.6,1.8),-14*beat(t,2.9,.1)])
  const flick=beat(t,4.3,.1)-beat(t,4.45,.1)+.7*beat(t,4.6,.1)
  q.turn('tail',-10*hold(t,4.1,4.25,4.6,4.8),0,24*flick+2*wave(u))
 },
 walk(q){
  const {u}=q,peak=(at,n=1)=>cos(tau*n*(u-at))
  for(const [n,at] of Object.entries(gaits.walk)){const fore=n.endsWith('0');pace(q,n,{at,duty:.62,stride:9,lift:fore?4.8:3.2,tuck:fore?62:42,wide:fore?-.5:.7,set:fore?-1:1})}
  q.move('body',.4*peak(.445),-.3,0)
  q.turn('body',-2.4*peak(.07,2))
  q.turn('chest',0,3.5*peak(.25),-2.4*peak(.57))
  q.turn('hips',1*peak(.2,2),4*peak(0),-3*peak(.32))
  poise(q,{y:-.3,z:.4*peak(.2,2),pitch:1.6*peak(.3,2),yaw:1.2*peak(.3),free:.18})
  ears(q,[0,6*peak(.1),3*peak(.2,2)],[0,6*peak(.6),3*peak(.2,2)])
  q.turn('tail',4*peak(.1,2),0,8*peak(.15))
 },
 run(q){
  const {u}=q,peak=(at,n=1)=>cos(tau*n*(u-at)),long=peak(.365)
  for(const [n,at] of Object.entries({left_1:0,right_1:.07,left_0:.46,right_0:.55})){const fore=n.endsWith('0');pace(q,n,{at,duty:.23,stride:7.6,lift:fore?4.6:4,tuck:fore?62:40,hang:fore?1:.8,wide:fore?-0.3:2.4,set:fore?0.3:1.2})}
  q.move('body',0,.2+1.3*peak(.365,2)+.4*long,0)
  q.turn('body',-6*peak(.22))
  q.turn('chest',-8*long,0,1.5*peak(.5));q.turn('hips',8*long,0,-2*peak(.05))
  poise(q,{y:1,z:-.4+.5*peak(.5),pitch:4+3*peak(.6),free:.45})
  ears(q,[-6,0,14+5*peak(.5)])
  q.turn('tail',-22+8*peak(.4),0,4*peak(.2))
 },
 jump(q){
  const {t}=q,up=q.key([[0,0],[.1,0],[.3,1,'out'],[.5,1]]),dip=hold(t,0,.09,.1,.22),fold=q.key([[0,0],[.08,0],[.28,1],[.5,1]]),push=q.key([[0,0],[.14,0],[.34,1,'out'],[.5,1]])
  q.move('body',0,-2.4*dip+3.2*up,.6*dip-1*up)
  q.turn('body',3*dip-18*up)
  q.turn('chest',-6*up);q.turn('hips',-4*dip+12*push)
  for(const s of sides){
   q.foot(side(s)+'_0',{hang:fold,y:(6.4+(s<0?.8:0))*fold,z:(-2.4-(s<0?1:0))*fold,pitch:78*fold})
   q.foot(side(s)+'_1',{hang:push,z:(6+(s<0?.8:0))*push,y:2.2*push,pitch:55*push})
  }
  poise(q,{y:-1.2*dip+.4*up,z:.4*dip-1*up,pitch:6*dip-6*up,free:.8})
  ears(q,[-10*up,0,18*up]);q.turn('tail',-26*up)
 },
 attack(q){
  const {t}=q
  const low=q.key([[0,0],[.4,1],[1.22,1.04],[1.32,1.08],[1.5,.5,'in'],[1.7,-.18,'out'],[1.85,-.14],[2.25,0],[2.5,0]])
  const run=q.key([[0,0],[.3,.8],[1.1,1],[1.26,2.8],[1.5,-8.6,'in'],[1.62,-9.4,'out'],[1.75,-9],[2.3,0],[2.5,0]])
  const crouch=q.key([[0,0],[.35,.9],[1.1,1],[1.27,1.8],[1.5,.9],[1.62,.6],[2,.5],[2.35,0],[2.5,0]])
  const scrape=hold(t,.55,.62,.68,.74)+hold(t,.92,.99,1.04,1.1)
  tread(q,'right_0',[[.4,.55,-4.2,4.5,60],[.56,.72,2.6,0,0],[.76,.92,-4.2,4.5,60],[.93,1.08,2.6,0,0],[1.33,1.54,-8,3,40],[1.76,1.92,-4.5,2.5],[2.06,2.22,0,2.5]])
  tread(q,'left_0',[[1.36,1.58,-8.8,4,50],[1.9,2.06,-4,2.5],[2.18,2.34,0,2]])
  tread(q,'left_1',[[1.32,1.52,-8,3],[1.78,1.94,-3.6,2],[2.08,2.24,0,2]])
  tread(q,'right_1',[[1.4,1.6,-9,3],[1.92,2.08,-4,2],[2.2,2.36,0,2]])
  q.move('body',.5*hold(t,.35,.5,1.1,1.25),-crouch,run+.5*scrape)
  q.turn('body',q.key([[0,0],[.35,3],[1.27,4],[1.45,2],[1.62,-8],[1.85,-3],[2.3,0],[2.5,0]]),0,-1.5*hold(t,.35,.5,1.1,1.25))
  q.turn('chest',q.key([[0,0],[.35,3],[1.3,3],[1.5,-2],[1.62,-7],[2.1,0],[2.5,0]]))
  const arc=q.key([[0,0],[1.1,0],[1.32,1],[1.5,.1],[1.7,-1],[1.9,-.4],[2.25,0],[2.5,0]])
  const h=max(0,low)
  poise(q,{x:-1.5*arc,y:-8.4*low,z:-6.4*h+(run+1*scrape)-2*hold(t,1.45,1.55,1.6,1.8),pitch:54*low+3*scrape,yaw:16*arc,roll:-14*arc,free:0})
  ears(q,[-8*h,0,20*h]);q.turn('tail',-16*h)
  q.turn('jaw',14*hold(t,1.45,1.6,1.8,2.1));q.turn('mane',-20*h)
 },
 ranged(q){
  const {t}=q,bow=q.key([[0,0],[.45,1],[1.2,1.1],[1.4,0],[1.5,-.7,'out'],[2.2,0],[2.8,0]]),charge=smooth((t-.3)/.9)*(1-smooth((t-1.38)/.12))
  const kick=q.key([[0,0],[1.36,0],[1.5,1,'out'],[2.3,0],[2.8,0]])
  q.move('body',0,-.6*max(0,bow)-.3*kick,.4*max(0,bow)+1*kick)
  q.turn('body',1.6*max(0,bow)-2*kick)
  poise(q,{y:-1.4*bow-.4*kick,z:-.8*bow+1.6*kick,pitch:16*bow,free:.1})
  const shake=charge*1.8*sin(tau*t/.15),slow=charge*1.2*sin(tau*t/.2)
  q.turn('antler_left',slow,0,shake-5*kick);q.turn('antler_right',-slow,0,shake+5*kick)
  ears(q,[-6*charge,24*charge-20*kick,14*charge-8*kick]);q.turn('tail',-20*charge-8*kick)
 },
 hit(q){
  const k=q.key([[0,0],[.1,1,'out'],[.45,0],[.5,0]]),w=q.key([[0,0],[.08,0],[.18,1],[.45,0],[.5,0]])
  q.move('body',-1*k,-.5*k,1.3*k);q.turn('body',-4*k,-3*k,-4*k)
  poise(q,{x:-1*k,y:.6*k,z:2.2*k,pitch:-14*k,yaw:12*k,roll:-6*w,free:.3})
  ears(q,[-6*k,20*k,22*k]);q.turn('tail',-24*k)
 },
 summon(q){
  const {t}=q,k=q.key([[0,1],[.35,1],[.92,0],[1.2,0]]),shake=hold(t,.88,.95,1.05,1.16)*sin(tau*(t-.88)/.12)
  lie(q,k,k)
  q.move('body',0,-10.6*k,0)
  poise(q,{y:-10*k,z:.6*k,pitch:20*k,roll:6*shake,yaw:3*shake,free:0})
  ears(q,[0,0,30*k]);q.turn('tail',30*k)
 },
 death(q){
  const {t}=q
  const fore=q.key([[0,0],[.12,0],[.5,1,'in'],[2.4,1]]),hind=q.key([[0,0],[.35,0],[.78,1],[2.4,1]]),sink=q.key([[0,0],[.42,0],[1.02,1],[2.4,1]]),start=hold(t,0,.08,.12,.35)
  lie(q,fore,hind,1.4*sink)
  const front=-10.4*fore,rear=-10.8*hind
  q.move('body',1*sink,(front+rear)/2,0)
  q.turn('body',atan2(rear-front,10)*degrees-5*start,0,8*sink)
  poise(q,{x:4.2*sink,y:front+(-21.9-front)*sink+1*start,z:-6.8*sink**.6,pitch:14*fore*(1-sink)-10*start,yaw:-20*sink,roll:66*sink,free:0})
  ears(q,[0,-36*sink,-10*sink],[0,-10*sink,24*sink]);q.turn('tail',45*hind);q.turn('mane',-18*sink)
 }
}
export default {
 id:'shard_stag',
 description:'A proud stag on long slender legs. Its wide antlers grow from basalt roots into glowing crystal tines, a violet mantle with fawn spots covers its back, and a hackle mane runs down the throat.',
 attack:'The stag lowers its antlers, paws the floor twice, then charges and rakes them upwards in a sweeping arc.',
 center:22,span:54,
 props:{friend:true,airborne:false,collision:{width:.85,height:1.9},movement:'A high-stepping walk that opens into a light bounding gallop. The neck absorbs the motion, so the antlers stay level.'},
 lengths:{idle:5,walk:1,run:.6},
 paints,
 legs:Object.fromEntries(sides.flatMap(s=>[0,1].map(i=>[side(s)+'_'+i,i?{hip:'shin_'+side(s)+'_1',knee:'hock_'+side(s)+'_1',foot:'hoof_'+side(s)+'_1'}:{hip:'thigh_'+side(s)+'_0',knee:'shin_'+side(s)+'_0',foot:'hoof_'+side(s)+'_0'}]))),
 follow:[
  {bone:['ear_left','ear_right'],hz:2.8,damp:.3,limit:28},
  {bone:'tail',hz:2.4,damp:.3,limit:30},
  {bone:'mane',hz:2.2,damp:.4,limit:12}
 ],
 touch:[['mane','neck_1'],['mane','head']],  // the hackle locks lie on each other like shingles, the chin rests in them
 build,
 pose(q){moves[q.action](q);haunches(q)}
}
