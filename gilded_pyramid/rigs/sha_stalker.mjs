// The Sha: the hunting beast of Set. Square-tipped ears, a snout that curves down like a hook and a stiff
// forked tail on a deep-chested desert hound.
import {sides,side,mix,wave,smooth,hold,beat,ring,step,gaits} from './kit.mjs'
import {rotation,linear,add,sub} from './matrix.mjs'
import {colors,ramp,tone,plate,fur,glow,on,relief,patch} from './paints.mjs'
const {gold,lapis,turq,linen,blaze}=colors
const {sin,cos,PI,min,max,floor,hypot}=Math
const rust=ramp('3a0f14 661a1b 902b1e b44127 d46034 ef9052'),pale=ramp('7d3d24 ab6038 cd8651 e4a86f f3ca94 fbe4ba')
const night=ramp('140e18 201722 2f232d 45343f 604855 82656f'),bone=ramp('8a7458 b7a27c d9c79c efe3bd fbf5dc fffdf0')
// Smooth hide in large quiet patches. back and belly are heights in the standing model where the coat turns
// darker and lighter. The borders run in soft steps. ridge is half the width of the dark line along the spine.
const hide=({base=3,seed=3,back=99,belly=-99,under=pale,ridge=0}={})=>f=>{
 const sway=floor(patch(f.wall?f.side%2?f.wx:f.wz:0,f.side,seed+9,3)*2.4),n=f.noise(seed,3)
 const t=base+relief(f,{rim:.7,foot:.4,edge:.3,top:0})+(n>.74?.7:n<.2?-.7:0)-(f.side===5&&!f.edge?.8:0)
 if(ridge&&f.side===4&&f.X<ridge+(patch(f.wz,1,seed+4,2)>.5?1:0))return tone(night,2.3+(n>.7?.7:n<.25?-.6:0))
 if(f.wall?f.wy<belly+sway:f.side===5&&belly>0)return tone(under,t-.3+(f.side===5?.6:0))
 if(f.wall?f.wy>=back-sway:f.side===4&&back<99)return tone(rust,t-1.2)
 return tone(rust,t)
}
const black=(base=2.3,seed=5)=>f=>{const n=f.noise(seed,3);return tone(night,base+relief(f,{rim:1,foot:.6,edge:.4,top:.6})+(n>.76?.6:n<.2?-.6:0))}
const coal=black(),coat=hide({base:3.2,seed:6})
// A leg that ends in a dark sock with a ragged upper edge.
const sock=(rows,base=3)=>f=>f.wall?f.y<rows+floor(patch(f.around,1,8,2)*2.6)?hide({base,seed:4})(f):coal(f):f.side===4?coat(f):coal(f)
// A lock of the mane: dark at the root, lighter toward a tip that catches the light.
const lock=f=>f.wall?tone(night,1.6+2.2*(1-f.y/max(1,f.h-1))+(patch(f.around,floor(f.y/3),6,1)-.5)*1.1+(f.y===0?.5:0)):tone(night,f.side===4?4:1)
// The muzzle: a dark ridge on top, a coat-colored cheek and a dark lip with a few teeth.
const snout=(ridge,teeth=0)=>f=>{
 if(f.side===4)return f.X<f.w/2-ridge?black(2.2)(f):tone(rust,3.6)
 if(f.side===5)return tone(rust,f.edge?.4:1.6)
 if(f.side===1||f.side===3)return black(2.2)(f)
 if(f.y===f.h-1)return teeth&&f.k%2===teeth-1?tone(bone,3.6):tone(night,1)
 return tone(rust,3.3+(f.y===0?.8:0)-(f.y===f.h-2?.9:0)+(f.noise(3)>.75?.5:0))
}
const jaw=f=>f.side===4?tone(rust,f.edge?1:0):f.side===5?tone(pale,f.edge?2.6:1.4):tone(f.y?pale:night,2+(f.noise(4)>.6?1:0))
const arc=(()=>{
 // The snout: each piece starts where the last one ends and dips further.
 let y=30.4,z=-23
 return [[6,4],[17,4],[32,3.6],[48,2.6]].map(([tilt,n])=>{
  const a=tilt*PI/180,at={tilt,y:y-sin(a)*n/2,z:z-cos(a)*n/2}
  y-=sin(a)*n;z-=cos(a)*n
  return at
 })
})()
// A box that leans about a point outside its middle, written as a turn about its own middle. The face check of
// the pack reads the place of a box from its middle.
const leaning=(box,x,y,z,w,h,d,paint,turn,about)=>{
 const [X,Y,Z]=add(about,linear(rotation(turn),sub([x,y+h/2,z],about)))
 box(X,Y-h/2,Z,w,h,d,paint,{turn})
}
export default {
 id:'sha_stalker',color:'#bd4a29',size:{width:1.1,height:1.6},view:{span:79,center:20,yaw:.72,pitch:.2},
 story:'The hunting beast of the god Set. No animal of the desert has its square ears, its hooked snout or its forked tail, and nothing it has scented has ever left the tomb.',
 strike:.42,lengths:{idle:3.4,walk:.65,attack:1.4,hit:.4,death:2.5},
 notes:{attack:'It sinks back on its haunches with flat ears, waits a beat and pounces with wide jaws.',death:'Its front legs fold, it rolls onto its side and the raised tail sinks to the floor.'},
 paints:{
  chest:hide({base:3,seed:2,back:23,belly:16,ridge:3}),waist:hide({base:2.9,seed:7,back:23,belly:19,ridge:2}),hips:hide({base:3,seed:8,back:23,belly:17,ridge:2}),
  shoulder:hide({base:3.3,seed:5,back:23}),limb:hide({base:3,seed:5}),haunch:hide({base:3.3,seed:9,back:24}),neck:hide({base:3,seed:4}),throat:hide({base:3,seed:12,back:-99}),
  belly:f=>{const n=f.noise(3,3);return tone(pale,2.6+relief(f,{under:.4})+(n>.6?.7:n<.3?-.6:0))},
  shank:sock(3),hock:sock(1),black:coal,mane:lock,
  skull:hide({base:3.3,seed:3}),muzzle:snout(1),middle:snout(1,2),tip:snout(0),
  nose:f=>f.side===1&&f.y===1&&f.X>=1?tone(night,0):black(1.8,4)(f),jaw,
  brow:black(1.7,7),
  // The eye burns hottest at its front corner.
  eye:f=>tone(blaze,f.side===1?f.y?4:5:f.wall?[5,5,3,1][f.k]-(f.y?1:0):3),
  tooth:f=>tone(bone,3.4-(f.wall&&f.y===0?1:0)),claw:f=>tone(bone,f.side===4?3.4:f.k?1.6:2.6),
  ear:on({front:f=>f.x===0||f.x===f.w-1?tone(rust,2.6):tone(pale,1.6+(f.noise(5)>.6?.9:0)),rest:hide({base:3.2,seed:14})}),
  eartip:on({front:f=>f.y===0?tone(night,3):f.x===0||f.x===f.w-1?tone(rust,3):tone(pale,f.X<1&&f.y>1?2:3+(f.y===1?1:0)),top:f=>tone(night,3+(f.edge?1:0)),rest:f=>f.wall&&f.y===0?tone(night,3):hide({base:3.4,seed:15})(f)}),
  cheek:f=>f.wall?tone(rust,4.6-2.2*f.y/max(1,f.h-1)+(patch(f.around,0,9,1)-.5)):tone(rust,f.side===4?4.4:1.4),
  tail:hide({base:3.3,seed:11}),fork:f=>f.wall&&f.y<3?tone(night,3-(f.y?.6:0)):hide({base:4,seed:13})(f),
  gold:plate(gold,{base:3,seed:5}),lapis:plate(lapis,{base:2.8,seed:4}),turq:plate(turq,{base:3.2,seed:4}),
  beadsA:f=>f.wall?tone(f.around%3===2?gold:lapis,f.around%3===2?2:3.2-(f.y===f.h-1?1:0)):tone(gold,f.edge?2.6:1.2),
  beadsB:f=>f.wall?tone(f.around%3===2?gold:turq,f.around%3===2?2:3.4-(f.y===f.h-1?1:0)):tone(gold,f.edge?2.6:1.2)
 },
 build(part){
  const body=part('body','root',[0,20,0])
  body(0,16.5,1,8,8,12,'waist')
  body(0,15.2,-2,9,9,5,'waist')
  const chest=part('chest','body',[0,20.5,-3])
  chest(0,14,-9,11,12,12,'chest')
  chest(0,12.6,-9.5,7,2,9,'belly')
  chest(0,15,-15.8,8,8,3,'throat')
  const hips=part('hips','body',[0,20.5,6])
  hips(0,16,10.5,10,10,10,'hips')
  const neck=part('neck','chest',[0,22,-12])
  neck.bar([0,20.5,-11.5],[0,27.5,-17],8,9,'neck')
  const crest=part('crest','neck',[0,27,-16.5])
  crest.bar([0,25.5,-15.8],[0,31,-19],6,7,'neck')
  // The broad collar rests on the chest, so the neck moves inside it. The lower rows end at the shoulders.
  // Two of its pendants are torn off.
  const lean=[40,0,0],mid=[0,23.4,-14.4],row=(y,w,h,d,front,paint,x=0)=>leaning(chest,x,y,mid[2]-front+d/2,w,h,d,paint,lean,mid)
  row(24.3,9,2,10,5,'gold')
  row(22.5,10,2,10,5.6,'beadsA')
  row(20.7,11,2,6,6.2,'beadsB')
  row(19.9,12,1,4,6.8,'gold')
  for(const [x,h] of [[-4.5,2],[-1.5,3],[1.5,3]])row(20.1-h,2,h,1,6.5,x<-4?'lapis':'turq',x)
  // The mane: locks that lean back over a dark base. Each lock belongs to the bone it grows from.
  const tuft=(box,y,z,w,h,a,x=0,tip=1)=>{
   const turn=[a,0,x*12],about=[x*.6,y,z]
   leaning(box,x*.6,y-1,z,w,h,3,'mane',turn,about)
   if(tip)leaning(box,x*.6-x*.4,y-1.6+h,z+.2,max(2,w-1),2,2,'mane',turn,about)
  }
  crest.bar([0,27.6,-12.9],[0,32.6,-15.9],4,3,'black')
  neck.bar([0,24.2,-8.7],[0,28.2,-11.5],5,3,'black')
  tuft(crest,32.4,-16.4,3,5,-30,.6)
  tuft(crest,30.6,-14.6,4,6,-40,-.8)
  tuft(crest,28.4,-12.6,4,7,-48,.7)
  tuft(neck,26.8,-10.4,5,7,-54,-.6)
  tuft(chest,26,-8.2,5,7,-58,.8)
  tuft(chest,25.8,-5.6,4,6,-64,-.7)
  tuft(chest,25.6,-3.2,3,5,-68,.6,0)
  tuft(hips,25.7,8,3,4,-62,-.6,0)
  tuft(hips,25.7,10.6,4,5,-60,.6)
  tuft(hips,25.7,13.2,3,4,-64,-.5,0)
  const head=part('head','crest',[0,30,-18.5])
  head(0,27.6,-20.5,7,6,7,'skull')
  head(0,33,-20,5,1,6,'black')
  arc.forEach(({tilt,y,z},i)=>{
   const w=[5,4,4,3][i],h=[4,4,3,3][i],d=[6,5,5,3][i]
   head(0,y-h/2+[0,0,.2,.1][i],z,w,h,d,['muzzle','middle','tip','nose'][i],{turn:[tilt,0,0]})
  })
  for(const s of sides){
   head(s*2.4,28.6,-22,3,4,5,'black')
   head(s*3.2,29.6,-23,2,2,4,'eye',{turn:[14,0,0]})
   head(s*2.8,31.3,-22.6,3,1,6,'brow',{turn:[16,0,-s*18]})
   head(s*3.6,27.4,-18.8,2,5,3,'cheek',{turn:[-34,-s*16,-s*10]})
   head(s*3.2,25.8,-20.4,2,4,3,'cheek',{turn:[-48,-s*12,-s*8]})
   head(s*1.6,24.2,-32.6,1,2,1,'tooth',{turn:[30,0,0]})
   const ear=part('ear_'+side(s),'head',[s*2.4,33,-18.6]),turn=[-6,0,s*12],about=[s*2.4,33,-18.6]
   leaning(ear,s*2.4,32,-18.4,3,5,2,'ear',turn,about)
   leaning(ear,s*2.6,35.6,-18.7,4,4,2,'ear',turn,about)
   leaning(ear,s*3,38.4,-18.4,6,5,2,'eartip',turn,about)
  }
  const jawb=part('jaw','head',[0,28.2,-21])
  jawb(0,26.4,-23.4,4,2,6,'jaw',{turn:[5,0,0]})
  jawb(0,25.3,-28,3,2,6,'jaw',{turn:[15,0,0]})
  // The tail is a straight rod held high. Its two prongs spread sideways and fore and aft, so the fork shows
  // from every side.
  const tilt=38*PI/180,root=[0,24,15],at=n=>[0,root[1]+n*cos(tilt),root[2]+n*sin(tilt)]
  const tail=part('tail','hips',root)
  tail.bar(at(-1),at(6),4,4,'tail')
  const rod=part('tail_mid','tail',at(5.5))
  rod.bar(at(4.5),at(13),3,3,'tail')
  const fork=part('tail_fork','tail_mid',at(12.5))
  fork.bar(at(12),at(14.5),4,4,'black',{extra:0})
  for(const s of sides){
   const n=6.5,out=n*sin(.46),along=14+n*cos(.46),[,y,z]=at(along),turnout=.75
   fork.bar(at(13.4),[s*out*cos(turnout),y-s*out*sin(turnout)*sin(tilt),z+s*out*sin(turnout)*cos(tilt)],2,2,'fork')
  }
  for(const s of sides){
   const n=side(s),x=s*5.6
   const arm=part('arm_'+n,'chest',[x,20.5,-10.6])
   arm(x,14.4,-10.2,4,10,7,'shoulder',{turn:[-16,0,-s*7]})
   arm.bar([x,12.4,-7.8],[x,17.5,-10],3,5,'limb')
   const fore=part('fore_'+n,'arm_'+n,[x,12.8,-7.8])
   fore.bar([x,3,-9.8],[x,13.2,-7.7],4,4,'shank')
   const paw=part('paw_'+n,'fore_'+n,[x,3.2,-9.8])
   paw(x,1.4,-10.3,4,2,5,'black')
   paw(x,0,-11.4,5,2,6,'black')
   for(const t of [-1,0,1])paw(x+t*1.6,.3,-14.7,1,1,2,'claw')
   const thigh=part('thigh_'+n,'hips',[x,21,10.5])
   thigh(x,15.8,10.6,5,9,8,'haunch',{turn:[16,0,-s*6]})
   thigh.bar([x,12.4,6.4],[x,18,9],4,6,'limb')
   const shin=part('shin_'+n,'thigh_'+n,[x,13.8,6.6])
   shin.bar([x,8,13.4],[x,14,6.4],4,5,'limb')
   const hock=part('hock_'+n,'shin_'+n,[x,8,13.4])
   hock.bar([x,1.8,12],[x,9,14],3,4,'hock')
   const hind=part('hind_'+n,'hock_'+n,[x,1.6,11.6])
   hind(x,1.4,11.1,4,2,5,'black')
   hind(x,0,10,5,2,6,'black')
   for(const t of [-1,0,1])hind(x+t*1.6,.3,6.7,1,1,2,'claw')
   if(s>0)fore(x,6.4,-9.1,5,2,5,'gold',{turn:[12,0,0]})
   else hock(x,5.2,12.9,4,2,5,'gold',{turn:[-15,0,0]})
  }
 },
 legs:Object.fromEntries(sides.flatMap(s=>[
  ['front_'+side(s),{hip:'arm_'+side(s),knee:'fore_'+side(s),foot:'paw_'+side(s)}],
  ['rear_'+side(s),{hip:'thigh_'+side(s),knee:'shin_'+side(s),foot:'hock_'+side(s),toe:'hind_'+side(s)}]])),
 follow:[
  {bone:['ear_left','ear_right'],hz:4.5,damp:.35,limit:22},
  {bone:'tail',hz:2.8,damp:.4,limit:12},
  {bone:['tail_mid','tail_fork'],hz:3.4,damp:.35,limit:9}],
 pace:{distance:14/.45,most:5},
 touch:[],
 pose(q){
  stance(q)
  motion[q.action](q)
  if(q.action!=='death')q.level('head',[4+q.look[0],q.look[1],q.look[2]],.85)
 }
}
const at=(name,s)=>name+'_'+side(s),legs=['front_left','front_right','rear_left','rear_right']
// A stalking hunter: low in front, neck stretched forward, tail high.
function stance(q){
 q.look=[0,0,0]
 q.move('body',0,-1,0)
 q.turn('chest',3)
 q.turn('neck',6)
}
// A rear foot. The toes straighten gradually while the hock lifts off instead of dropping at once.
const hind=(q,name,to)=>{
 q.foot(name,to)
 if(to.y>.05&&to.pitch>0)q.turn(name.replace('rear','hind'),-to.pitch*(.5-.5*smooth(to.y/3.4)),0,0)
}
const ears=(q,x,y=0,z=0)=>{for(const s of sides)q.turn(at('ear',s),x,s*y,s*z)}
const motion={
 idle(q){
  const u=q.u,t=q.t,glance=q.key([[0,0],[1.7,0],[1.9,1,'out'],[2.55,1],[2.95,0]])
  q.turn('chest',.9*wave(u,-.25,2)+.9)
  q.turn('neck',-1.2*wave(u,-.2,2)-1.2)
  q.move('body',.7*wave(u),-.2+.2*cos(2*PI*u),0)
  q.turn('body',0,0,1.2*wave(u))
  q.look=[-14*glance,-30*glance,5*glance]
  q.turn('crest',-8*glance,-8*glance)
  q.turn('ear_left',8*glance,22*beat(t,.75,.3)-8*glance)
  q.turn('ear_right',8*glance,-24*beat(t,1.25,.25)-8*glance)
  q.chain(['tail','tail_mid','tail_fork'],2,{amp:3.2,grow:.8,lag:.08,phase:-.2})
 },
 walk(q){
  const u=q.u
  q.move('body',0,-1.6-.5*cos(4*PI*(u-.22)),0)
  q.turn('chest',1.6*wave(u,.1,2),4*wave(u,.05),1.8*wave(u,-.1))
  q.turn('hips',-1.8*wave(u,.05,2),-4*wave(u,.05),-1.8*wave(u,-.1))
  q.turn('neck',5+1.5*wave(u,.3,2))
  for(const n of legs){
   const front=n.startsWith('front')
   const foot=step(u,{at:gaits.trot[n],duty:.45,stride:14,lift:front?4.2:3.8,heel:front?20:18,curl:front?24:12,toe:front?4:3,shift:front?-.4:.3})
   if(front)q.foot(n,foot);else hind(q,n,foot)
  }
  ears(q,-26,0,5)
  q.turn('tail',6+2*wave(u,.1,2))
  q.chain(['tail','tail_mid','tail_fork'],2,{amp:2.5,grow:.9,lag:.12})
 },
 attack(q){
  const t=q.t,S=q.strike
  // coil: weight back on the haunches. surge: the body flies forward and comes home in the recovery.
  const coil=q.key([[0,0],[.26,1],[.42,1.12],[.52,0,'in']]),surge=q.key([[0,0],[.42,0],[S,1,'in'],[.7,1.06,'out'],[.92,1],[1.34,0]])
  const rise=q.key([[0,0],[.42,0],[.52,1],[.72,-.5,'in'],[.86,-.2],[1.25,0]])
  q.move('body',0,-4.6*coil+3.6*rise,5*coil-12*surge)
  q.turn('body',-4*coil-11*max(0,rise)-6*min(0,rise))
  q.turn('chest',5*coil-4*max(0,rise)+3*surge)
  q.turn('hips',-5*coil+6*max(0,rise))
  q.turn('neck',-9*coil+11*surge)
  q.turn('crest',-7*coil+7*surge)
  const gape=q.key([[0,0],[.3,.12],[.42,.25],[.53,1],[S-.03,1],[S+.02,0,'in'],[1.4,0]])
  q.turn('jaw',44*gape)
  const shake=t<S+.05?0:sin(2*PI*2.6*(t-S-.05))*(1-smooth((t-S-.3)/.22))
  q.look=[6*coil-24*gape+8*hold(t,S,S+.08,.95,1.25),20*shake,-9*shake]
  q.turn('neck',0,8*shake)
  ears(q,-50*hold(t,.02,.24,.8,1.15),0,32*hold(t,.02,.24,.8,1.15))
  q.turn('tail',-16*coil-20*hold(t,.42,.56,.8,1.2)+8*beat(t,1.15,.2))
  q.turn('tail_mid',6*hold(t,.5,.62,.85,1.2))
  for(const s of sides){
   const late=s>0?0:.05,home=.93+late*1.6
   const reach=q.key([[0,0],[.42+late*.4,0],[S,1],[home,1],[home+.27,0]])
   const lift=7*hold(t,.41+late*.4,.52,.57,.7+late*.6)+3.4*beat(t,home+.135,.135)
   q.foot(at('front',s),{z:-13*reach,y:lift,pitch:-16*hold(t,.44,.54,.6,.7)+26*beat(t,home+.12,.13)})
   const hop=q.key([[0,0],[.53,0],[.68+late*.4,1],[1+late,1],[1.24+late,0]])
   hind(q,at('rear',s),{z:-8*hop,y:2.4*beat(t,.61+late*.2,.08)+2.6*beat(t,1.12+late,.12),pitch:34*hold(t,.42,.52,.6,.72)+16*beat(t,1.1+late,.13)})
  }
 },
 hit(q){
  const k=q.key([[0,0],[.1,1,'out'],[.18,.85],[.4,0]])
  q.move('body',.6*k,-1.3*k,1.8*k)
  q.turn('body',-2*k,0,-3*k)
  q.turn('chest',-4*k,5*k)
  q.turn('neck',-12*k,9*k)
  q.turn('jaw',16*k)
  q.look=[-4*k,18*k,9*k]
  ears(q,-44*k,0,5*k)
  q.turn('tail',-10*k,0,6*k)
 },
 death(q){
  const t=q.t
  // reel, front knees fold, haunches give way, roll onto the right side, legs stiffen, everything goes slack
  const reel=q.key([[0,0],[.16,1,'out'],[.42,0]]),fold=q.key([[0,0],[.2,.1],[.6,1,'in']]),sag=q.key([[0,0],[.42,0],[.82,1,'in']])
  const roll=q.key([[0,0],[.62,0],[.78,.14],[1.12,1,'in']]),knock=ring(t,1.12,2.4,6)
  const free=smooth((t-.96)/.18),stiff=hold(t,1.14,1.34,1.6,2.05),slack=smooth((t-1.6)/.5),sink=smooth((t-1.05)/.35)
  q.still=smooth((t-1.15)/.25)
  q.move('body',-11*roll,(-1.2*reel-7*fold-2*sag)*(1-roll),-1*reel-3*fold)
  q.turn('body',(-6*reel+13*fold-10*sag)*(1-roll),0,-83*roll+6*knock)
  q.turn('chest',3*fold-5*roll)
  q.turn('hips',-3*fold+5*roll)
  q.turn('neck',-16*reel+10*fold-8*roll)
  q.turn('jaw',22*reel+7*fold+5*slack)
  q.look=[-14*reel+8*fold,14*reel,0]
  q.level('head',[4+q.look[0],q.look[1],q.look[2]],.85*(1-roll))
  ears(q,-40*reel-18*fold,0,12*reel)
  q.turn('ear_left',-26*sink,0,8*sink)
  q.turn('ear_right',-4*sink,0,24*sink)
  q.turn('tail',-14*fold-6*slack)
  // The feet hold the floor while the body tips over them, then the legs follow the body.
  const bend=(name,x,y=0,z=0)=>q.turn(name,free*x,free*y,free*z)
  for(const s of sides){
   // The right legs lie on the floor and reach outward, the left ones droop between them.
   const up=s>0?1:0,e=stiff,k=slack
   q.foot(at('front',s),{x:4*roll,z:-3*fold-4*roll,free,roll:-50*roll})
   q.foot(at('rear',s),{x:3*roll,z:-1*sag+7*roll,free,roll:-50*roll})
   bend(at('arm',s),up?9-10*e+4*k:-16-7*e+3*k,0,up?6+8*k:-8)
   bend(at('fore',s),up?-14+10*e-16*k:-16+12*e-12*k,0,up?4+12*k:0)
   bend(at('paw',s),up?34-20*e+4*k:30-18*e+14*k,0,up?2+10*k:0)
   bend(at('thigh',s),up?-20+10*e-4*k:12+8*e-6*k,0,up?5+8*k:-8)
   bend(at('shin',s),up?12-14*e+10*k:2-12*e+10*k,0,up?2+8*k:0)
   bend(at('hock',s),up?-6+10*e-8*k:-4+8*e-8*k,0,up?2+6*k:0)
   bend(at('hind',s),up?30+10*e:32+10*e)
  }
  q.rest(['body','chest','hips','arm_right','thigh_right'],smooth((t-.6)/.3))
  q.move('body',0,1.3*beat(t,1.24,.1))
  if(t>1.05){
   q.lay('neck',1,30,sink*.35)
   q.lay('crest',1,30,sink*.8)
   q.lay('head',1,30,sink)
   q.lay('tail',1,-40,smooth((t-1.15)/.5)*.7)
   q.lay('tail_mid',1,-40,smooth((t-1.25)/.5))
  }
 }
}
