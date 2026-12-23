// Rift Heron: a tall, patient wader. The folded wings hang from its shoulders like a cloak, and the
// long neck keeps the next strike ready in an S.
import {sides,side,key,hold,beat,wave,smooth,mix,clamp,step,tau} from './kit.mjs'
import {patch,rock,violet,gem,ivory} from './paints.mjs'
import {mul,apply,linear,rotation,boneMatrix,invert,turnOnly,turnBack,euler,sub,add,unit,arc,about} from './matrix.mjs'
const {sin,cos,asin,hypot,atan2,max,min,floor,PI}=Math,rad=PI/180

// The trunk leans back like a cloak on a peg. HUB carries everything.
const TILT=-25,HUB=[0,18.5,1]
// A point of the leaning trunk, v units above and u units behind the hub.
const slant=(v,u)=>[HUB[1]+v*cos(TILT*rad)+u*sin(TILT*rad),HUB[2]-v*sin(TILT*rad)+u*cos(TILT*rad)]
// Adds boxes by their center in the leaning frame.
const lay=put=>(x,v,u,w,h,d,paint,turn=[0,0,0])=>{
 const [y,z]=slant(v,u)
 put(x,y-h/2,z,w,h,d,paint,euler(mul(rotation([TILT,0,0]),rotation(turn))).map(n=>+n.toFixed(2)))
}
// Joints of the resting S from the chest to the nape. The last one carries the head.
const NECK=[[20.5,-3],[23,-7.6],[27.2,-8.6],[32,-1],[36,-4.2]].map(([y,z])=>[0,y,z])
const LINK=NECK.slice(1).map((v,i)=>sub(v,NECK[i])),LONG=LINK.map(v=>hypot(...v)),LEAN=LINK.map(([,y,z])=>atan2(-z,y))
const REACH=LONG.reduce((a,b)=>a+b)
const CHORD=sub(NECK[4],NECK[0]),AXIS=atan2(-CHORD[2],CHORD[1])
const LEG={hip:[2.6,16,1.5],heel:[2.6,9,4.6],foot:[2.6,1,.2]}

// Paint. One letter is one color: 0-6 basalt, a-e violet, p-u ivory.
const ink={}
rock.forEach((c,i)=>ink[i]=c)
violet.forEach((c,i)=>ink['abcde'[i]]=c)
ivory.forEach((c,i)=>ink['pqrstu'[i]]=c)
// Drawn faces. Rows run down, or back from the front edge on top and bottom. Side columns run from the
// front edge back, the others from right to left. A short row is mirrored.
const art=(maps,rest)=>f=>{
 const flank=f.side===0||f.side===2,map=maps[flank?'side':f.face]
 if(!map)return rest(f)
 const row=map[min(map.length-1,f.side>=4?f.k:f.j)],n=flank?f.k:f.i
 return ink[row[min(row.length-1,n<row.length?n:(flank?f.D:f.W)-1-n)]]
}
// Rows of rounded feathers whose tips point back, or down on the front.
const scales=(ramp,{long=3,wide=3,from=0}={})=>f=>{
 const down=f.side===1||f.side===3,a=(down?f.j:f.k)+from,b=down?f.i:f.side>=4?f.i:f.j
 const row=floor(a/long),at=a%long,c=(b+(row&1)*(wide>>1)+wide)%wide
 if(c===0)return ramp[at===long-1?1:0]
 return ramp[at===long-1?3:at===0?1:2]
}
const plain=ramp=>f=>ramp[f.side<4&&f.y===0?3:f.noise(4)>.62?2:f.noise(4)>.25?1:0]
const basalt=plain([rock[2],rock[3],rock[4],rock[5]]),dark=plain([rock[0],rock[1],rock[2],rock[3]])
const mantle=scales([rock[3],rock[4],rock[5],rock[6]]),lilac=plain([violet[1],violet[2],violet[3],violet[4]])
const paints={
 heron_skull:art({
  side:['2222','1111','0000','1bcc','cddc','deed','dedd','cddc','bccb'],
  back:['2222','1111','1000','2111','b211','cb21','cb21','bb11','1111'],
  bottom:['1122','1222','1221','0111']
 },dark),
 heron_cap:art({
  top:['eeeee','edddd','eddcc','edcdb','ddcb1','dcb11'],front:['eeeee','cdddd'],side:['eeedd1','ccbb11'],
  back:['d1111','11111'],bottom:['bbbbb','11111','11112']
 },dark),
 heron_crown:art({top:['1bcc','1bcb','11bc','11bb','011b'],side:['21111','10000'],back:['1112','0011'],bottom:['1111','1122']},dark),
 heron_nape:art({side:['000','110','cc1','ddc','edc','dcb'],back:['001','012','1b1','bcb','cdc','bcb'],bottom:['112','111','011']},dark),
 heron_lore:art({front:['5433','2111'],side:['5443','2211'],top:['3322','1111'],bottom:['2122','1222','1221','0111']},dark),
 heron_beak_root:art({top:['5665','4564','4554','3443'],side:['6614','4433'],front:['5665','3443'],bottom:['bccb','bccb','abba','abba']},basalt),
 heron_beak:art({top:['66','56','55','45'],side:['6655','4443'],front:['66','44'],bottom:['cc','bb','bb','ab']},basalt),
 heron_beak_tip:art({top:['t','r','p','6'],side:['trp6'],front:['t'],bottom:['s','q','p','4'],back:['5']},basalt),
 heron_jaw:art({top:['cddc','cddc','bccb','bccb','abba','1111'],side:['443332'],front:['4554'],bottom:['3443','2332','2332','1221','1221','0110'],back:['1111']},dark),
 heron_jaw_tip:art({top:['dd','cd','cc','bc'],side:['5443'],front:['55'],bottom:['44','33','32','22'],back:['22']},dark),
 heron_jaw_end:art({top:['s','q','c'],side:['sq5'],front:['s'],bottom:['r','p','4'],back:['3']},dark),
 heron_neck_0:art({
  front:['ed','e1','e1','ed','ed','d1','c1'],side:['ed45','edc5','dc45','ed55','edc4','dc45','cb44'],
  back:['5665','4554','5455','4545','5665','4554','4444'],top:['cddc','bccb','4554','5555'],bottom:['4444','4554','3443','3333']
 },basalt),
 heron_neck_1:art({
  front:['ede','e1e','e1e','ede','ede','e1e','e1e'],side:['eed5','edc5','ed45','eed5','edc4','ed45','ed45'],
  back:['565','454','565','455','554','565','454'],top:['ded','cdc','454','555'],bottom:['444','454','343','333']
 },basalt),
 heron_neck_2:art({
  front:['cdc','c1c','c1c','ded','ded','d1d','d1d','ede','ede','e1e'],side:['dc5','d45','dc5','e45','ed5','e45','d45','ed5','e45','ed5'],
  back:['565','455','554','565','454','565','455','554','565','454'],top:['cdc','454','555'],bottom:['454','343','333']
 },basalt),
 heron_plume:art({
  front:['ee','de','ed','ee','de','ed','1d'],back:['cc','bc','cb','cb','bc','cb','1b'],side:['d','c','d','c','c','b','b'],top:['ed'],bottom:['bc']
 },lilac),
 heron_plume_side:art({
  front:['ed','dd','de','cd','1c'],back:['cb','bb','bc','ab','1b'],side:['d','c','c','b','b'],top:['dd'],bottom:['bb']
 },lilac),
 heron_chest:art({
  front:['5de','5de','4d1','4de','3cd','3c1','2bc'],side:['55444','54443','44433','d4333','dc322','cb221','bb111'],bottom:['bcc','bcb','1bc','1bb','11b']
 },mantle),
 heron_back:f=>f.face==='bottom'?(f.noise(3)>.5?violet[1]:violet[0]):f.face==='top'?mantle(f):basalt(f),
 heron_covert:f=>f.side%2===0&&f.side<4?f.j===0?rock[f.k%3===2?6:5]:scales([rock[3],rock[4],rock[5],rock[6]])(f):f.face==='top'?rock[f.k%3===2?6:5]:rock[f.face==='front'?5:f.k%2?3:2],
 heron_covert_long:f=>f.side%2===0&&f.side<4?scales([rock[2],rock[4],rock[5],rock[6]],{long:4,from:1})(f):f.face==='top'?rock[f.k%4===2?6:4]:rock[f.k%2?2:1],
 heron_second:art({
  side:['ccddddde1cde','bccccdde1bcd','abbbcde11abc'],top:['c','c','d','d','d','d','d','d','d','d','d','e'],bottom:['a','b','b','b','b','a','b','b','a','b','b','c'],
  front:['c','b','a'],back:['e','d','c']
 },lilac),
 heron_tertial:art({side:['555666','233455'],top:['4','5','5','5','6','6'],bottom:['1','2','2','2','3','3'],back:['6','5'],front:['3','2']},basalt),
 heron_primary:art({side:['cccddddddddeee','abbbbccccccddd'],front:['c','a'],back:['e','d']},f=>f.face==='top'?violet[f.k>9?4:3]:violet[f.k>9?2:1]),
 heron_tail:art({top:['343','454','353','454','bcb','ede'],bottom:['121','232','121','232','aba','cdc'],side:['3434be'],back:['ede'],front:['333']},basalt),
 heron_thigh:art({front:['454','343','444','343','232'],side:['5443','4343','4332','3321','2121'],back:['343','232','333','221','121'],top:['454','444','343','333'],bottom:['121','121','010','010']},dark),
 heron_shin:art({front:['c','d','d','b','d','d','b','d'],side:['c','c','c','a','c','c','a','c'],back:['b','b','b','a','b','b','a','b'],top:['c'],bottom:['a']},lilac),
 heron_heel:art({front:['54','32'],side:['43','21'],back:['43','21'],top:['54','43'],bottom:['21','10']},dark),
 heron_foot:art({front:['43'],side:['43'],back:['32'],top:['54','43'],bottom:['11','10']},dark),
 heron_toe:art({top:['r','5','4','5','4'],side:['q3232'],front:['p'],back:['2'],bottom:['p','1','1','1','1']},dark),
 heron_crest:art({top:['1','2','3','2','3','2'],side:['011212'],front:['2'],back:['3'],bottom:['0','0','1','0','1','1']},dark),
 heron_crest_tip:art({top:['2','3','b','c','e'],side:['12bce'],front:['2'],back:['e'],bottom:['1','1','a','b','d']},dark)
}

// A box that grows from a point along its own long axis and returns its far end. way 1 grows back, -1 forward.
const grow=(put,at,turn,[w,h,d],paint,way=1)=>{
 const axis=linear(rotation(turn),[0,0,way]),mid=at.map((v,i)=>v+axis[i]*d/2)
 put(mid[0],mid[1]-h/2,mid[2],w,h,d,paint,turn)
 return at.map((v,i)=>v+axis[i]*(d-.6))
}
function build(part){
 const body=part('body',null,HUB),b=lay(body)
 b(0,.1,-3.8,6,7,5,'heron_chest')
 b(0,0,1.2,6,6,7,'heron_back')
 b(0,2.9,-1.4,5,2,8,'heron_back')
 b(0,.3,5.6,5,4,4,'heron_back')
 const tail=part('tail','body',[0,...slant(1.4,6.6)]),t=lay(tail)
 t(0,1.9,8.7,3,1,6,'heron_tail',[-7,0,0])
 for(const s of sides)t(s*1.1,1.6,8.1,3,1,5,'heron_tail',[-7,s*5,s*7])
 // Four links. Each box runs along its link and overlaps the next one at the bend.
 const size=[[4,4],[3,4],[3,3],[3,3]]
 LINK.forEach(([,dy,dz],i)=>{
  const [,y,z]=NECK[i],[w,d]=size[i],l=Math.round(LONG[i]+2)
  part('neck_'+i,i?'neck_'+(i-1):'body',NECK[i])(0,y+dy/2-l/2,z+dz/2,w,l,d,'heron_neck_'+min(i,2),[LEAN[i]/rad,0,0])
 })
 const plume=part('plume','neck_0',[0,22,-7])
 plume(0,14.6,-8.2,2,7,1,'heron_plume',[8,0,0])
 for(const s of sides)plume(s*1.6,16.4,-7.6,2,5,1,'heron_plume_side',[6,0,-s*7])
 const head=part('head','neck_3',NECK[4])
 head(0,30.5,-7,8,9,4,'heron_skull')
 head(0,31,-9.5,8,8,1,'iris')
 head(0,39,-8.5,10,2,6,'heron_cap',[3,0,0])
 head(0,38.4,-4.2,8,2,5,'heron_crown',[-6,0,0])
 head(0,32.5,-3.5,6,6,3,'heron_nape')
 for(const s of sides)head(s*4.5,31,-9,1,8,4,'heron_cheek_'+side(s))
 head(0,29,-9,8,2,4,'heron_lore')
 let e=grow(head,[0,30,-10.4],[4,0,0],[4,2,4],'heron_beak_root',-1)
 e=grow(head,e,[4,0,0],[2,2,4],'heron_beak',-1)
 grow(head,[0,e[1]-.2,e[2]],[4,0,0],[1,1,4],'heron_beak_tip',-1)
 head(0,39.4,-3.2,2,3,2,'crystal',[-28,0,0])
 const jaw=part('jaw','head',[0,28.9,-7.6])
 e=grow(jaw,[0,28.5,-7.8],[0,0,0],[4,1,6],'heron_jaw',-1)
 e=grow(jaw,[0,28.6,e[2]],[-2,0,0],[2,1,4],'heron_jaw_tip',-1)
 grow(jaw,[0,28.7,e[2]],[-2,0,0],[1,1,3],'heron_jaw_end',-1)
 for(const s of sides){
  const k=side(s)
  // Two long plumes trail from the crown.
  const c0=part('crest_'+k+'_0','head',[s*2.2,39.4,-2.6])
  let p=grow(c0,[s*2.2,39.4,-2.8],[-12,s*6,0],[1,1,5],'heron_crest')
  const c1=part('crest_'+k+'_1','crest_'+k+'_0',p)
  p=grow(c1,p,[-36,s*8,0],[1,1,6],'heron_crest')
  grow(c1,p,[-60,s*4,0],[1,1,5],'heron_crest_tip')
  // The arm hangs from its upper edge. The hand lies folded behind it and turns out at the wrist.
  const wing=part('wing_'+k,'body',[s*3.4,...slant(3,-4)]),w=lay(wing)
  w(s*2.9,2.4,-2.4,2,2,4,'heron_back')
  w(s*4,-1.7,1.4,1,3,11,'heron_second')
  w(s*4.1,.6,1.4,1,4,8,'heron_covert_long',[0,0,-s*6])
  w(s*4.5,.9,-2.8,1,4,5,'heron_covert',[13,0,-s*10])
  w(s*3.6,2.2,5,1,2,7,'heron_tertial',[0,0,-s*18])
  const hand=part('hand_'+k,'wing_'+k,[s*3.6,...slant(-3.2,-4)]),h=lay(hand)
  h(s*3.5,-2.5,3.2,1,2,8,'heron_primary',[7,0,0])
  h(s*3.6,-1.1,5,1,2,12,'heron_primary',[4,0,0])
  h(s*3.5,.4,6.4,1,2,13,'heron_primary',[1,0,0])
  const at=([x,y,z])=>[s*x,y,z],x=s*LEG.hip[0]
  const shin=part('shin_'+k,'body',at(LEG.hip))
  shin(s*2.2,12,2.2,2,5,4,'heron_thigh',[20,0,0])
  shin(x,8.8,3.6,1,5,1,'heron_shin',[24,0,0])
  const shank=part('shank_'+k,'shin_'+k,at(LEG.heel))
  shank(x,8,4.5,2,2,2,'heron_heel',[-10,0,0])
  shank(x,.5,2.4,1,9,1,'heron_shin',[-29,0,0])
  const foot=part('foot_'+k,'shank_'+k,at(LEG.foot))
  foot(x,0,.1,2,1,2,'heron_foot')
  for(const i of [-1,0,1]){
   const root=[x+i*.6,.5,-.4]
   grow(part('toe_'+k+'_'+(i+1),'foot_'+k,root),root,[0,-i*28-s*5,0],[1,1,5],'heron_toe',-1)
  }
  const spur=[x,.5,.7]
  part('spur_'+k,'foot_'+k,spur)(x,0,2.1,1,1,3,'heron_toe',[0,180,0])
 }
}
// The rim that faces the eye stays dark, so the iris sits in a socket.
for(const s of sides)paints['heron_cheek_'+side(s)]=(rule=>f=>f.side===(s>0?0:2)?rock[f.j<3?0:1]:rule(f))(art({
 side:['5544','2111','1000','e111','eed1','dddb','cddc','bccb'],front:['6','3','1','e','e','e','d','c'],top:['5','4','4','3'],bottom:['b','1','1','1'],back:['3','1','0','1','1','b','b','1']
},dark))

// Motion
const arch=(s,k=1)=>max(0,sin(PI*clamp(s)))**k
// End of the neck when every bend is multiplied by b, seen along the line from chest to head.
const open=b=>LEAN.reduce(([y,z],a,i)=>[y+LONG[i]*cos((a-AXIS)*b),z-LONG[i]*sin((a-AXIS)*b)],[0,0])
function bend(far){
 let a=0,b=1.75
 for(let i=0;i<30;i++){const m=(a+b)/2;if(hypot(...open(m))>far)a=m;else b=m}
 return (a+b)/2
}
// Places the head in the world. The neck folds into a tighter S or unfolds to reach it.
// free 1 lets the chest carry the head along. lie turns the plane of the S about its own length, 90 is flat.
function poise(q,{x=0,y=0,z=0,pitch=0,yaw=0,roll=0,free=.2,lie=0}={}){
 const M=boneMatrix({pivot:HUB},q.bones.body),goal=add(NECK[4],[x,y,z])
 const local=sub(apply(invert(M),mix(add(goal,q.shift),apply(M,goal),free)),NECK[0])
 const b=bend(clamp(hypot(...local),6,REACH*.985)),[ey,ez]=open(b),off=AXIS-atan2(-ez,ey)
 const turn=LEAN.map(a=>((a-AXIS)*b+off-a)/rad)
 let R=turnOnly(M)
 turn.forEach((a,i)=>{
  const r=i?rotation([a-turn[i-1],0,0]):mul(mul(about(unit(local),lie*rad),arc(CHORD,local)),rotation([a,0,0]))
  q.turn('neck_'+i,...euler(r));R=mul(R,r)
 })
 const want=mul(rotation(euler(turnOnly(M)).map(v=>v*free)),rotation([pitch,yaw,roll]))
 q.turn('head',...euler(mul(turnBack(R),want)))
}
// arm: degrees the upper wing swings out, 90 is level. hand: 0 folded, 1 in line with the arm.
function wing(q,s,arm,hand=0,{sweep=0,tip=0,fan=26}={}){
 q.turn('wing_'+side(s),sweep,s*tip,-s*arm)
 q.turn('hand_'+side(s),fan*hand,0,-s*166*hand)
}
const wings=(q,arm,hand,more)=>{for(const s of sides)wing(q,s,arm,hand,more)}
// Toes close like an umbrella and hang as far as the height of the foot allows. pitch is the turn of
// the foot itself, so toes that carry weight stay flat while the heel comes up.
function toes(q,name,close,pitch=0,high=9,droop=66){
 const most=n=>asin(clamp((high+.1)/n))/rad
 const front=min(droop*close,most(6)),back=min(56*close,most(4))
 for(const i of [-1,0,1])q.turn('toe_'+name+'_'+(i+1),front-pitch,i*24*close,0)
 q.turn('spur_'+name,-back-pitch,0,0)
}
// One stride of a wading bird. The toes fold when the foot leaves the floor and spread before it lands.
// Both gaits start at the passing pose, half a stance after the left foot landed. The feet are then
// close to the body, so the blend from any other clip never swings a long leg through the floor.
function wade(q,name,{at,duty,stride,lift,x=0,z=.7,hang=0,droop=50,curl=66}){
 const u=q.u+duty/2,p=((u-at)%1+1)%1,f=step(u,{at,duty,stride,lift,roll:0,heel:0}),s=(p-duty)/(1-duty),up=p>=duty
 const pitch=(up?26*(1-smooth(s/.3))+droop*arch(s/.84)-10*arch((s-.72)/.28):26*smooth((p/duty-.76)/.24))
 q.foot(name,{x:x+(name==='left'?1:-1)*(up?.5*arch(s):0),z:f.z+z,y:f.y,pitch,hang:up?hang*arch(s,.7):0})
 toes(q,name,up?arch(s/.84,.7):0,pitch,f.y,curl)
}
const moves={
 idle(q){
  const {t,u}=q,b=wave(u,0,2),late=wave(u,-.08,2),up=hold(t,.5,1.15,3.7,4.4),settle=hold(t,1.5,2.3,3,3.9)
  const look=key(t,[[0,0],[2.45,0],[2.57,34],[3.05,34],[3.2,-12],[3.5,-12],[3.75,0],[5,0]])
  q.move('body',-1.7*hold(t,.35,1,3.85,4.6),.12*b-.15-.3*up,0)
  q.turn('body',.5*b-1.5*up,0,-2*up)
  q.foot('left',{y:8*up,z:-.4*up,x:-.8*up,pitch:52*up})
  toes(q,'left',up,52*up,8*up)
  poise(q,{x:-1.1*up,y:.2*late-.1-1.7*settle,z:.7*settle,pitch:3*settle+.6*late,yaw:look,roll:-.14*look,free:.1})
  wings(q,.8*late+.8+3*beat(t,4.55,.3));q.turn('tail',2*late-6*beat(t,4.6,.25))
 },
 walk(q){
  const duty=.64,stride=14,still=.56,u=q.u+duty/2,peak=(at,n=1)=>cos(tau*n*(u-at))
  wade(q,'left',{at:0,duty,stride,lift:6.9,x:-.6});wade(q,'right',{at:.5,duty,stride,lift:6.9,x:.6})
  q.move('body',.9*peak(.32),-1+.5*peak(.34,2),0)
  q.turn('body',11+1.2*peak(.12,2),3*peak(0),-2*peak(.32))
  // The head waits in space, then the neck carries it on ahead of the next footfall.
  const g=step(2*u,{duty:still,stride:still*stride/duty/2,lift:.9})
  poise(q,{y:-.6-g.y,z:g.z-.6,pitch:2-1.5*g.y,free:0})
  wings(q,2+1.5*peak(.45,2));q.turn('tail',9+2.5*peak(.2,2),0,3*peak(.4))
 },
 run(q){
  const duty=.36,u=q.u+duty/2,peak=(at,n=1)=>cos(tau*n*(u-at))
  wade(q,'left',{at:0,duty,stride:13,lift:6.1,x:-.9,hang:.5,droop:30,curl:30});wade(q,'right',{at:.5,duty,stride:13,lift:6.1,x:.9,hang:.5,droop:30,curl:30})
  q.move('body',.5*peak(.18),-1.2+1.2*peak(.44,2),0)
  q.turn('body',13+3*peak(.3,2),4*peak(0),-3*peak(.18))
  poise(q,{y:-6+.5*peak(.5,2),z:-7+.9*peak(.1,2),pitch:6+2*peak(.2,2),free:.25})
  const flap=peak(.2,2)
  wings(q,64+16*flap,.42+.1*peak(.3,2),{sweep:6});q.turn('tail',12+5*peak(.3,2))
 },
 jump(q){
  const {t}=q,dip=hold(t,0,.1,.12,.24),up=q.key([[0,0],[.1,0],[.32,1,'out'],[.5,1]]),fold=q.key([[0,0],[.26,0],[.5,1]]),off=q.key([[0,0],[.12,0],[.24,1],[.5,1]])
  q.move('body',0,-2.6*dip+3.5*up,.5*dip-.8*up)
  q.turn('body',8*dip-6*up)
  wings(q,q.key([[0,0],[.2,112],[.36,60],[.5,84]]),q.key([[0,0],[.18,.9],[.5,1]]),{sweep:4})
  for(const s of sides){
   q.foot(side(s),{hang:off,y:-1*off*(1-fold)+(5+(s<0?.7:0))*fold,z:2.5*off*(1-fold)+1.5*fold,pitch:40*off+30*fold})
   toes(q,side(s),off,40*off+30*fold,q.key([[0,0],[.16,0],[.24,1],[.34,6],[.5,9]]))
  }
  poise(q,{y:-1.8*dip+.8*up,z:1.2*dip-2*up,pitch:4*dip-2*up,free:.75})
  q.turn('tail',-16*up+8*dip)
 },
 attack(q){
  const {t}=q
  const coil=q.key([[0,0],[.35,.12],[1.1,1],[1.22,1.05],[1.5,0],[2.5,0]])
  const spear=q.key([[0,0],[1.22,0],[1.5,1],[1.62,1.02,'out'],[2,0],[2.5,0]])
  const gulp=hold(t,1.8,2.06,2.14,2.42),lean=q.key([[0,0],[.5,-.3],[1.15,-1],[1.32,-1],[1.5,1.5,'in'],[1.6,1.5],[1.9,.1],[2.3,0],[2.5,0]])
  const near=q.key([[0,0],[.42,0],[.84,-5.5],[1.98,-5.5],[2.28,0],[2.5,0]]),rise=beat(t,.63,.21)+.7*beat(t,2.13,.15)
  q.foot('left',{z:near,y:4.4*rise,pitch:46*rise});toes(q,'left',rise,46*rise,4.4*rise)
  q.move('body',.7*hold(t,.3,.5,.8,1)*-1,-1.5*hold(t,.5,1.1,2,2.35)-1.6*max(0,spear),q.key([[0,0],[.84,-1.4],[1.32,-.6],[1.5,-5,'in'],[1.62,-5],[1.95,-1.6],[2.35,0],[2.5,0]]))
  q.turn('body',9*lean)
  poise(q,{x:0,y:-3*coil-18*spear+1.5*gulp,z:3.1*coil-20*spear+.8*gulp,pitch:8*coil+46*spear-32*gulp,free:0})
  q.turn('jaw',9*hold(t,1.34,1.44,1.5,1.56)+8*beat(t,2.02,.09)+6*beat(t,2.2,.08))
  const flare=q.key([[0,0],[.5,.1],[1.2,.5],[1.34,.55],[1.5,1,'out'],[1.7,.8],[2.2,0],[2.5,0]])
  wings(q,46*flare,.24*flare);q.turn('tail',9*max(0,spear)-5*coil)
 },
 ranged(q){
  const {t}=q,brace=hold(t,.1,.9,2.1,2.6),aim=q.key([[0,0],[.8,1],[1.2,1.1],[1.4,.3],[2.8,0]]),kick=q.key([[0,0],[1.38,0],[1.48,1,'out'],[2.1,.7],[2.5,0],[2.8,0]])
  const hum=hold(t,1.4,1.45,2.05,2.12),shake=hum*sin(tau*t/.1)
  q.move('body',0,-2.2*brace-.3*kick,.6*brace+.9*kick)
  q.turn('body',-2*brace-3*kick)
  poise(q,{y:-1.5*aim-.4*kick+.15*shake,z:1.2*aim+1.7*kick,pitch:-3*aim-4*kick+.6*shake,free:0})
  q.turn('jaw',24*hold(t,.85,1.25,2.05,2.35)+2*shake)
  wings(q,40*brace*(.5+.5*kick)+1.5*shake,.2*kick);q.turn('tail',-8*brace-6*kick)
 },
 hit(q){
  const k=q.key([[0,0],[.1,1,'out'],[.45,0],[.5,0]]),w=q.key([[0,0],[.13,1,'out'],[.45,0],[.5,0]])
  q.move('body',-.7*k,-.3*k,1.4*k);q.turn('body',-8*k,-3*k,-3*k)
  poise(q,{x:-1.2*k,y:-1*k,z:5*k,pitch:-20*k,yaw:11*k,roll:-5*w,free:.2})
  wing(q,1,62*w,.36*w);wing(q,-1,50*w,.28*w);q.turn('tail',-14*w);q.turn('jaw',14*k)
 },
 summon(q){
  const {t}=q,k=q.key([[0,1],[.3,1],[.9,0],[1.2,0]]),shake=hold(t,.86,.93,1.03,1.16)*sin(tau*(t-.86)/.13),air=hold(t,.35,.7,.82,1.14)
  q.move('body',0,-9.4*k,0);q.turn('body',14*k,0,2.5*shake)
  poise(q,{y:-12.5*k,z:2*k,pitch:14*k,roll:7*shake,yaw:4*shake,free:0})
  wings(q,58*air+5*shake,.3*air);q.turn('tail',10*k+8*shake)
 },
 // The legs give way first, the neck follows and lies down in a curve with the head on its cheek.
 death(q){
  const {t}=q,drop=q.key([[0,0],[.14,0],[.62,1,'in'],[.72,.95,'out'],[.82,1],[2.4,1]]),jolt=hold(t,0,.08,.12,.34)
  const fall=q.key([[0,0],[.26,0],[.86,1,'in'],[2.4,1]]),slide=q.key([[0,0],[.4,0],[.96,1,'out'],[2.4,1]]),tuck=q.key([[0,0],[.3,0],[.7,1],[2.4,1]])
  q.move('body',0,-10.9*drop,0);q.turn('body',15*drop-5*jolt,14*slide,-7*slide)
  poise(q,{x:-8*fall,y:1*jolt-28.9*fall,z:-13.5*fall+1*jolt,pitch:-8*jolt+4*fall,yaw:10*fall,roll:-78*fall,lie:80*fall,free:0})
  wing(q,1,20*jolt+58*slide,.55*slide);wing(q,-1,14*jolt+4*slide,0,{sweep:-9*slide})
  // The lower wing gives way to the neck, and the breast plume folds forward before the chest lands.
  q.move('wing_right',-.5*slide,0,.8*slide);q.move('plume',0,-.3*tuck,-2*tuck);q.turn('plume',-88*tuck)
 }
}
export default {
 id:'rift_heron',
 description:'A tall heron on stilt legs, wrapped in folded wings like a cloak. Its long neck rests in an S behind a dagger beak, and two dark plumes trail from its violet cap.',
 attack:'The heron takes one slow step, draws its neck back into a tight S, then spears forward and down with the long beak and swallows with its head raised.',
 center:21,span:50,
 props:{friend:true,airborne:false,collision:{width:.7,height:1.9},bird:true,movement:'Slow, high steps on the stilt legs. The toes fold in the air, and the head stays still in space until the neck glides forward again.'},
 lengths:{idle:5,walk:1.4,run:.7},
 paints,
 legs:Object.fromEntries(sides.map(s=>[side(s),{hip:'shin_'+side(s),knee:'shank_'+side(s),foot:'foot_'+side(s)}])),
 follow:[
  {bone:['crest_left_0','crest_right_0'],hz:3,damp:.6,limit:20},
  {bone:['crest_left_1','crest_right_1'],hz:3,damp:.62,limit:32},
  {bone:'plume',hz:2.4,damp:.5,limit:22}
 ],
 touch:[],
 build,
 pose:q=>moves[q.action](q)
}
