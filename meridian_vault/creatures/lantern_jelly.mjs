import {TAU,smooth,hold,shut,sides} from '../kit.mjs'
import {keys,ring} from '../rig.mjs'
const {sin,cos,atan2,asin,acos,hypot,min,max,floor}=Math,deg=180/Math.PI
// Eight compass points around the bell. Even ones face the sides, odd ones the corners.
const ways=[...Array(8).keys()]
// Swing a hanging bone outward along its own compass point.
function lean(q,bone,i,angle){
 const a=i*TAU/8,t=angle/deg,s=sin(a),c=cos(a),S=sin(t),C=cos(t)
 q.turn(bone,deg*atan2(c*S,s*s+C*c*c),deg*asin(s*c*(1-C)),deg*atan2(-S*s,c*c+C*s*s))
}
// The links of a tendril from the root down: paint, width, length and outward tilt. Corners carry the long ones.
const long=[['strand:teal',2,3,30],['strand:teal',2,4,14],['strand:jade',1,4,-4],['strand:jade',1,4,-24]]
const short=[['strand:teal',2,3,26],['strand:jade',1,4,6],['strand:jade',1,3,-18]]
const chain=i=>i%2?long:short,links=i=>chain(i).length
// Tilt the hem panels outward by degrees.
const flare=(q,angle)=>{for(const i of ways)lean(q,'hem'+i,i,angle)}
// Pose every tendril link from its compass point and its place in the chain.
const strands=(q,f)=>{for(const i of ways)for(let n=0;n<links(i);n++)lean(q,'t'+i+n,i,f(i,n))}
// Let the tendrils stream back, most of all at the root.
const stream=(q,angle)=>{for(const i of ways)for(let n=0;n<links(i);n++)q.turn('t'+i+n,-angle*(1.1-.2*n))}
// One stroke of the bell: a quick push, a slow glide that ends at `rest`, then a pause.
const stroke=(p,rest=1)=>{p=((p%1)+1)%1;return smooth(p/.28)-smooth((p-.28)/(rest-.28))}
// The clips keep the tips of the tendrils clear of the floor.
const hover=1.6
// The lantern stretches as it squeezes and keeps its volume.
const squash=(q,w)=>q.size('bell',1-w,1+1.4*w,1-w)
const springs={hoop:{hz:1.8,damp:.24,limit:46}}
for(const i of ways)for(let n=0;n<links(i);n++)springs['t'+i+n]={hz:1.9,damp:.58,limit:32,hang:.3}

export default {
 id:'lantern_jelly',action:'pulse',
 story:'A drifting lantern that lights the deep stacks. Eight brass-beaded tendrils trail below its starglass bell.',
 view:{span:47,center:21.6,yaw:.56,pitch:.22},size:{width:.9,height:2.3},egg:['#543636','#4df4ce'],pace:.9,
 springs,
 ramps:{case:'1a141f 2b2128 43322f 61493a 8d6c48 d0ac66',brass:'4b2a24 7a4a2e a96d38 d79c48 f6cf7b fff3bd'},
 surfaces:{
  // Starlight that brightens toward a low centre, like the windows of the vault machines.
  glass({x,y,W,H,side}){
   if(side==='top'||side==='bottom')return x%5&&y%5?'009887':'16c7aa'
   const X=(x+.5-W/2)/(W/2),Y=(H-y-.5)/H*1.12,r=hypot(X,Y)
   return y===0?'016575':hypot(X*.42,Y)<.26?'efffff':r<.76?'9effdf':r<1.02?'4df4ce':r<1.2?'16c7aa':'009887'
  },
  // Calm dark metal with one lit edge and a row of rivets.
  dome({x,y,W,H,side}){
   if(side==='bottom')return x&&y?0:1
   if(side==='top')return min(x,W-1-x,y,H-1-y)?2:3
   return y?min(x,W-1-x)===1?'d0ac66':2:3
  },
  beam:()=>5,
  strand:({y,H,side})=>side==='bottom'?4:min(5,1+floor(4*y/H))
 },
 marks:{
  smile:{front:[
   '............',
   '............',
   '............',
   '............',
   '............',
   '............',
   '....k..k....',
   '.....kk.....',
   '............']},
  hem:{front:[
   '000000000000',
   '233332233332',
   '233332233332',
   '_4334__4334_',
   '__44____44__'],
   back:['KKKKKKKKKKKK','KkkkkKKkkkkK','KkkkkKKkkkkK','_kkkk__kkkk_','__kk____kk__'],bottom:['__33____33__']},
  tab:{front:['0000','2332','2332','4334','_44_'],back:['KKKK','kkkK','kkkK','kkkK','_kk_'],bottom:['_33_']}
 },
 build({j,b}){
  j('torso',0,36,0)
  b('plain:ink',0,16,0,12,2,12)
  b('glass:jade',0,14.5,0,6,2,6)
  // Two ribbons of light wait inside the dark plate for the pulse.
  for(const n of [0,1]){
   j('wave'+n,0,16,0,'torso')
   for(const i of ways)b('beam:star',-(4.8-.2*n)*sin(i*TAU/8),16.2-.35*n,-(4.8-.2*n)*cos(i*TAU/8),4,1,0,0,0,i*45)
  }
  j('bell',0,17,0,'torso')
  b('plate:gold',0,17.5,0,14,1,14)
  b('plate:gold',0,27.5,0,14,1,14)
  b('dome:case',0,29,0,12,2,12)
  b('dome:case',0,30.5,0,10,1,10)
  b('dome:case',0,31.5,0,7,1,7)
  b('plate:gold',0,32.5,0,4,1,4)
  for(const s of sides)for(const a of sides)b('plain:gold',s*6,22.5,a*6,1,9,1)
  for(const s of sides)b('plain:gold',s*6,22.5,0,1,9,1)
  b('plain:gold',0,22.5,6,1,9,1)
  j('glass',0,22.5,0,'bell')
  b('glass:jade@smile',0,22.5,0,12,9,12)
  j('eyes',0,23.5,-5.8,'glass')
  for(const s of sides)b('eye:ink',s*3,23.5,-5.8,2,3,1)
  j('hoop',0,33,0,'bell')
  // The corner pieces sit a little wide, so no two pieces share a face.
  for(let i=0;i<8;i++){const r=i%2?2.8:2.5;b('plain:gold',r*sin(i*TAU/8),35.6+r*cos(i*TAU/8),0,2,1,1,-i*45)}
  for(const i of ways){
   const a=i*TAU/8,x=-sin(a),z=-cos(a),r=i%2?8.5:6.7,y=i%2?17.2:17.5,t=30/deg
   j('hem'+i,r*x,y,r*z,'bell')
   b(i%2?'plain:brass@tab':'plain:brass@hem',(r+2.5*sin(t))*x,y-2.5*cos(t),(r+2.5*sin(t))*z,i%2?4:12,5,1,0,30,i*45)
  }
  for(const i of ways){
   const a=i*TAU/8,x=-sin(a),z=-cos(a),parts=chain(i)
   let r=i%2?6:4.8,y=16,up='torso'
   parts.forEach(([paint,w,h,tilt],n)=>{
    const t=tilt/deg
    j('t'+i+n,r*x,y,r*z,up);up='t'+i+n
    b(paint,(r+h/2*sin(t))*x,y-h/2*cos(t),(r+h/2*sin(t))*z,w,h,w,0,tilt,i*45)
    if(n>1){const k=parts[n-1][1]+1;b('plain:gold',r*x,y,r*z,k,1,k,0,tilt,i*45)}
    r+=(h-.2)*sin(t);y-=(h-.2)*cos(t)
   })
  }
 },
 clips:{
  // Two strokes of the bell. The body follows the push and the tendrils follow the body.
  idle:[4,(q,u)=>{
   const p=2*u,pull=stroke(p,.8),up=stroke(p-.1,.8),nod=hold(u,.5,.56,.7,.78),calm=hold(u,0,.15,.85,1)
   q.move('heart',0,hover+2.2*up,0)
   q.turn('heart',1.5*calm*sin(TAU*u),keys(u,[0,0],[.1,0],[.18,-13],[.36,-13],[.46,0],[.5,0],[.58,10],[.7,10],[.79,0],[1,0]),13*nod)
   squash(q,.03*pull)
   flare(q,-14*pull+3*calm)
   strands(q,(i,n)=>-(n?7:9)*stroke(p-.05-.05*n,.8)+4*calm*sin(TAU*u-.9*n+i))
   q.size('eyes',1,shut(u,.14,4)*shut(u,.48,4)*shut(u,.86,4)*(1+.12*nod))
  }],
  // Jet propulsion: squeeze, shoot forward, glide while the tendrils catch up.
  walk:[1.6,(q,u)=>{
   const pull=stroke(u),go=stroke(u-.1)
   q.move('heart',0,hover+2.4*go,1.6-3.8*go)
   q.turn('heart',-11-10*stroke(u-.02),0,2.5*sin(TAU*u))
   squash(q,.055*pull-.015)
   flare(q,8-26*pull)
   strands(q,(i,n)=>6-(n?6:16)*stroke(u-.05*n))
   stream(q,7+15*stroke(u-.08))
  }],
  // It gathers, snaps open and sends two rings of light through the stacks.
  pulse:[2.8,(q,u,t)=>{
   const squeeze=hold(u,.03,.24,.31,.39),open=keys(u,[.31,0],[.42,1,'out'],[.56,.8],[.86,0]),rock=ring(t,1.35,1.1,2.2)*(1-smooth((u-.8)/.2))
   const quake=sin(TAU*12*t)*hold(u,.16,.26,.3,.34)
   q.move('heart',.25*quake,hover-2.6*squeeze+4*open,0)
   q.turn('heart',0,0,5*rock)
   squash(q,.06*squeeze-.08*open)
   flare(q,-16*squeeze+36*open+6*rock)
   strands(q,(i,n)=>-(n?20:12)*squeeze+(n?15:26)*open)
   q.size('eyes',1,1-.6*squeeze+.18*open)
   for(const n of [0,1]){
    const out=keys(u,[.34+.07*n,0],[.62+.07*n,1,'out'],[.66+.07*n,1],[.78+.07*n,0]),glow=hold(u,.34+.07*n,.36+.07*n,.44+.07*n,.6+.07*n)
    const thin=u>.4+.07*n&&u<.9?0:1
    q.size('wave'+n,1+2.3*out,max(thin,1.9*glow),1+2.3*out);q.move('wave'+n,0,3*out,0)
   }
  }],
  // A knocked lantern swings on its ring and comes back.
  hit:[.4,(q,u)=>{
   const k=keys(u,[0,0],[.25,1,'out'],[.6,-.35],[.82,.1],[1,0])
   q.move('heart',0,hover,0)
   q.turn('torso',-10*k,0,6*k)
   flare(q,8*k)
   q.turn('hoop',20*k)
   q.size('eyes',1,1-.88*hold(u,0,.1,.6,.9))
   for(const n in springs)q.firm(n==='hoop'?0:.9-.15*n[2],n)
  }]
 },
 death:[2.4,'The bell shudders and sinks. The tendrils spread across the floor and the lantern settles onto them, leaning to one side.',(q,u,t)=>{
  const gasp=hold(u,0,.08,.14,.24),tip=keys(u,[.42,0],[.58,1,'in'],[.65,.84,'out'],[.73,1,'in']),roll=17*tip,pitch=5*tip
  q.move('heart',0,hover*(1-smooth((u-.2)/.26)),0)
  q.turn('torso',pitch,0,roll+4*gasp*sin(TAU*5*t));q.move('torso',0,1.6*gasp,0)
  for(const i of ways){
   // How far this compass point rises with the tilt, and how high the root of its tendril ends up.
   const a=i*TAU/8,rise=pitch*cos(a)-roll*sin(a),fall=smooth((u-.2-.012*(3*i%8))/.24)
   lean(q,'hem'+i,i,-14*gasp+((i%2?46:38)-1.8*rise)*fall)
   // Every link reaches for the floor, so the tendril lies flat under its raised or lowered root.
   let high=3.2+(i%2?6:4.8)*sin(rise/deg),last=0
   const turns=chain(i).map(([,,h,tilt],n,all)=>{
    const rest=n+1<all.length?max(1,.5*(all[n][1]+1)):.5,world=deg*acos(max(0,min(.85,(high-rest)/h))),own=world-rise-tilt,step=own-last
    high-=h*cos(world/deg);last=own
    return step
   })
   for(let n=0;n<links(i);n++){
    // The sideways curl tips the last link of the corners, so trim it back to the floor.
    const trim=n>2?[13,7,-13,-13][(i-1)/2]:0,curl=n===2?(i%4<2?32:-32)*fall:0
    lean(q,'t'+i+n,i,-10*gasp+(turns[n]+trim)*fall);q.turn('t'+i+n,-curl*sin(a),0,-curl*cos(a))
   }
  }
  q.turn('hoop',70*tip)
  q.size('eyes',1,1-.88*max(hold(u,0,.05,.12,.2),smooth((u-.5)/.12)))
  q.firm(.5+.5*smooth((u-.2)/.2),...Object.keys(springs))
  q.land(smooth((u-.24)/.22))
 }]
}
