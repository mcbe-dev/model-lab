import {TAU,smooth,hump,hold,recoil,shut,sides,clamp} from '../kit.mjs'
import {keys,ring} from '../rig.mjs'
const {sin,cos}=Math

// One wing is one drawing, seen from above: the front edge on top, the root on the left. Every panel
// cuts its share out of it and the other side gets the mirror image.
const fore=[
 '22334444444444Grrrr5__',
 '223344444kkkkk4Grwr55_',
 '22334444kGGGGGk4Grrr55',
 '2233444kGGjjjGGkGrrr55',
 '2233444kGjJJJjGkGrrr5_',
 '2233444kGjJSJjGkGrrr55',
 '2233444kGjJJJjGkGrrrr5',
 '2233444kGGjjjGGkGrwr55',
 '55555555kGGGGGkGrrrr5_',
 '_______555kkkk4Grrrr55',
 '_________555444Grrrr55',
 '___________5554Grwr55_',
 '_____________555rrr5__',
 '_______________555r55_',
 '_________________5555_',
 '__________________55__']
const hind=[
 '22334444Grrr5___',
 '223344444Grr55__',
 '2233444444Grr55_',
 '2233444GG4Grwr5_',
 '223344GG44Grr55_',
 '223344GG4Grrr5__',
 '5555544GG4Grr55_',
 '____5554444Grr55',
 '______55444Grrr5',
 '_______5544Grr55',
 '________55Grwr5_',
 '_________5Grr55_',
 '_________55rr5__',
 '__________5rr5__',
 '__________5r55__',
 '__________555___']
const marks={
 muzzle:{front:['....','.nn.']},
 belt:{top:['rrrrr','.....','.....','.....'],side:['...r','...r','...r','...r'],back:['rrrrr','.....','.....','.....']},
 belt2:{top:['rrrr','....','....'],side:['..r','..r','..r'],back:['rrrr','....','....']},
 comb:{front:['ggogg','__o__','ggogg','__o__','__o__']},
 comb2:{front:['ggogg','__o__','ggogg','__o__','ggogg']},
 comb3:{front:['__o__','_gog_','__o__','ggogg']}
}
function cut(name,art,x,z,w,d){
 for(const s of sides){
  const rows=art.slice(z,z+d).map(r=>{const part=r.slice(x,x+w);return s<0?[...part].reverse().join(''):part})
  marks[name+(s+2)]={top:rows.toReversed(),bottom:rows}
 }
}
cut('foreA',fore,0,0,7,9);cut('foreB',fore,7,0,15,16)
cut('hindA',hind,0,0,5,7);cut('hindB',hind,5,0,11,16)

// The wings stand upright behind the head like a spread fan, so their faces look forward. Lift raises
// the tips, beat swings them forward, lean tips the fan back, tip and end bend the outer panels.
const rest={lift:26,beat:0,lean:104,tip:9,low:4,end:-6}
function wings(q,pose={}){
 const {lift,beat,lean,tip,low,end}={...rest,...pose}
 for(const s of sides){
  const n=s+2
  q.turn('wing'+n,lean,s*(beat-6),s*lift);q.turn('tip'+n,0,0,s*tip)
  q.turn('hind'+n,lean-4,s*(.7*beat-12),s*low);q.turn('fan'+n,0,0,s*end)
 }
}
// One wingbeat from 1 (raised) over -1 (lowered) back to 1. The downstroke is the faster half.
const stroke=p=>{const v=((p%1)+1)%1;return v<.4?1-2*smooth(v/.4):2*smooth((v-.4)/.6)-1}
// The outer panels follow a fifth of a beat late and the hind wings a tenth. The body rises on the downstroke.
function beat(q,p,w,deep=1,pose={}){
 const a=w*stroke(p),late=w*stroke(p-.2),hind=w*stroke(p-.1),r={...rest,...pose}
 wings(q,{...r,lift:r.lift+26*deep*a,beat:r.beat-16*deep*a,tip:r.tip+20*deep*(late-a)*.6,low:r.low+15*deep*hind,end:r.end+14*deep*(late-hind)*.6})
 q.move('torso',0,-1.5*deep*w*stroke(p-.12),0);q.turn('torso',-2.5*deep*late)
}
const tail=(q,k)=>{q.turn('rump',-k/2);for(const n of ['tail1','tail2','tail3','trail1','trail3'])q.turn(n,-k)}

export default {
 id:'comet_moth',action:'dust',
 story:'A pale moth that sheds glowing dust along the vault ceiling. Its jade tail marks where it has been.',
 view:{span:62,center:19,yaw:.55,pitch:.42},size:{width:.9,height:1.2},egg:['#f0e6c8','#16c7aa'],
 pace:1.3,
 springs:{
  horn1:{hz:3,damp:.3,limit:26},horn3:{hz:3,damp:.3,limit:26},
  feel1:{hz:2.4,damp:.36,limit:30},feel3:{hz:2.4,damp:.36,limit:30},
  curl1:{hz:2.3,damp:.36,limit:34},curl3:{hz:2.3,damp:.36,limit:34},
  belly:{hz:3,damp:.45,limit:14},rump:{hz:2.6,damp:.4,limit:18},
  tail1:{hz:2.2,damp:.35,limit:24},tail2:{hz:1.9,damp:.32,limit:28},tail3:{hz:1.7,damp:.3,limit:34},trail1:{hz:1.8,damp:.3,limit:30},trail3:{hz:1.8,damp:.3,limit:30},
  legs0:{hz:3,damp:.3,limit:30},legs1:{hz:3,damp:.3,limit:30},legs2:{hz:3,damp:.3,limit:30}
 },
 ramps:{down:'5f4a3c 8d7357 b39a74 cfba92 e2d0ac f4e9cc',silk:'7a6350 9a8363 b8a684 cbbd99 dcd3b8 f1ebd8'},
 surfaces:{
  gilt:({x,y,W,H})=>(W>H?x:y)%6===5?3:4,
  // The wing drawings cover every texel, so this only fills the edge of a sheet.
  silk:({H,W})=>H<2||W<2?2:3,
  // Light that fades from the front of a tail piece to its end.
  comet:({x,y,W,H,w,side})=>{
   const far=side==='left'?W-1-x:side==='top'?H-1-y:side==='bottom'?y:side==='right'?x:side==='front'?0:9
   return Math.max(1,(w===3?5:w===2?4:3)-(far>>1))
  }
 },
 marks,
 build({j:bone,b:box}){
  // Everything is drawn around y 16 and flies two units higher.
  const j=(n,x,y,z,up)=>bone(n,x,y+2,z,up),b=(m,x,y,...more)=>box(m,x,y+2,...more)
  j('torso',0,16,0)
  b('fur:down',0,16,.5,6,5,7)
  b('fur:snow',0,18.65,-3.25,9,5,3)
  for(const s of sides){
   b('fur:snow',s*4.5,17,-3.5,3,4,3,s*24)
   b('fur:snow',s*3.9,14,-3.8,3,4,3,s*8)
  }
  b('fur:snow',0,13,-4.4,6,4,3,0,14)
  j('head',0,16.5,-4.5,'torso')
  b('fur:down',0,16.75,-6.75,8,6,4)
  b('fur:snow@muzzle',0,14.5,-9.2,4,2,1)
  b('fur:snow',0,19.9,-7.3,4,1,3)
  j('eyes',0,16.6,-8.3,'head')
  for(const s of sides)b('eye:ink',s*2.75,16.6,-8.3,3,3,2)
  for(const s of sides){
   const n=s+2
   j('horn'+n,s*2,19.5,-7.4,'head')
   b('plain:gold@comb',s*2.6,21.8,-7.1,5,5,0,-s*15,6)
   j('feel'+n,s*3.2,24,-6.8,'horn'+n)
   b('plain:gold@comb2',s*4.8,25.8,-6.3,5,5,0,-s*42,14)
   j('curl'+n,s*6.4,27.6,-5.7,'feel'+n)
   b('plain:gold@comb3',s*8.2,28.2,-5.1,5,4,0,-s*72,22)
  }
  for(const s of sides){
   const n=s+2
   j('hind'+n,s*2.75,16,2,'torso')
   b('silk:silk@hindA'+n,s*5.25,16,5.5,5,0,7)
   j('fan'+n,s*7.75,16,3,'hind'+n)
   b('silk:silk@hindB'+n,s*13.25,16,10,11,0,16)
   j('wing'+n,s*2.75,18,-1,'torso')
   b('silk:silk@foreA'+n,s*6.25,18,1.5,7,0,9)
   b('gilt:gold',s*6.25,18,-3.4,7,1,1)
   j('tip'+n,s*9.75,18,0,'wing'+n)
   b('silk:silk@foreB'+n,s*17.25,18,5,15,0,16)
   b('gilt:gold',s*16.25,18,-3.4,13,1,1)
  }
  j('belly',0,16,3.5,'torso')
  b('fur:down@belt',0,15.75,5.5,5,4,4)
  j('rump',0,15.7,7.3,'belly')
  b('fur:down@belt2',0,15.6,8.9,4,3,3)
  j('tail1',0,15.6,10.2,'rump')
  b('comet:jade',0,15.6,11.8,3,3,3)
  for(const s of sides){
   j('trail'+(s+2),s,15.6,13,'tail1')
   b('comet:jade',s*1.6,15.6,15.3,1,1,5,0,0,-s*14)
  }
  j('tail2',0,15.6,13,'tail1')
  b('comet:jade',0,15.6,15.3,2,2,5)
  j('tail3',0,15.6,17.6,'tail2')
  b('comet:jade',0,15.6,19.8,1,1,5)
  for(const [i,z] of [-1.5,.7,2.9].entries()){
   j('legs'+i,0,13.8,z,'torso')
   for(const s of sides)b('plain:umber',s*1.9,12.6,z+.4,1,3,1,s*20,-15)
  }
  for(let i=0;i<8;i++){
   j('mote'+i,(i%4)*1.2-1.8,16,i<4?-.5:1.5,'torso')
   b('jade',(i%4)*1.2-1.8,16,i<4?-.5:1.5,1,1,1)
  }
 },
 clips:{
  idle:[4,(q,u,t)=>{
   // Three deep beats, then a glide with a look to the side and a flick of the antennae.
   const w=hold(t,.1,.45,2.3,2.7)
   beat(q,(t-.1)/.75,w)
   q.move('torso',0,-.4*(1-cos(TAU*u)),0)
   q.turn('head',keys(u,[0,0],[.54,0],[.61,7],[.73,7],[.84,0],[1,0]),keys(u,[0,0],[.53,0],[.6,-24],[.73,-24],[.84,0],[1,0]))
   const flick=hump(t,2.5,2.67)+hump(t,2.69,2.86)
   q.turn('horn3',-24*flick,0,8*flick);q.turn('horn1',-12*hump(t,2.6,2.8))
   tail(q,20)
   for(const n of ['tail1','tail2','tail3'])q.turn(n,0,8*sin(TAU*u)*hold(u,.05,.25,.55,.75))
   q.size('eyes',1,shut(u,.18,4)*shut(u,.54,4)*shut(u,.77,4))
  }],
  walk:[1,(q,u)=>{
   beat(q,2*u,1,.85,{lean:124,beat:-16})
   q.turn('torso',-15,0,5*sin(TAU*u));q.move('torso',.9*sin(TAU*u-.6),0,0)
   q.turn('head',12,3*sin(TAU*u+.6),-3*sin(TAU*u))
   tail(q,2)
   for(const n of ['tail1','tail2','tail3'])q.turn(n,0,7*sin(TAU*u-1))
   for(const i of [0,1,2])q.turn('legs'+i,-30)
  }],
  dust:[2.8,(q,u,t)=>{
   const shutw=hold(t,.05,.5,.95,1.05),open=hold(t,.95,1.05,1.25,1.7),shake=hold(t,1.15,1.2,1.4,1.95)
   const f=shake*sin(TAU*8*t),shiver=hold(t,.5,.8,.92,.98)*sin(TAU*9*t)
   wings(q,{lift:26+50*shutw-20*open+9*f+2*shiver,beat:-58*shutw+30*open+6*f,tip:9-4*shutw+10*open-9*f,low:4+44*shutw-14*open+7*f,end:-6+8*open})
   q.move('torso',0,-2*shutw+3*open,0);q.turn('torso',-8*shutw+14*open)
   q.turn('head',-12*shutw+8*open)
   q.size('eyes',1,1-.88*hold(t,.3,.42,.95,1.02))
   tail(q,20-8*shutw+10*open)
   for(let i=0;i<8;i++){
    const a=(i-3.5)*.42,out=1-(1-clamp((t-.98)/.5))**3,back=smooth((t-2.15-.03*i)/.36),fall=Math.max(0,t-1.3-.03*(i%3))
    const k=out*(1-back),r=17+3*(i%3)
    q.move('mote'+i,k*(r*sin(a)+1.2*sin(5*t+i)),k*(r*.75*cos(a)-11*fall**2),k*(-12-2*(i%2)))
    q.size('mote'+i,1+k,1+k,1+k)
   }
  }],
  hit:[.4,(q,u)=>{
   const k=recoil(u)
   q.move('torso',0,-1.2*k,3*k);q.turn('torso',16*k,0,6*k)
   q.turn('head',-14*k,-8*k)
   // The wings fold in two frames and open again more slowly.
   const fold=keys(u,[0,0],[.25,1,'out'],[.5,.8],[1,0])
   wings(q,{lift:26+30*fold,beat:-42*fold,low:4+20*fold})
   q.size('eyes',1,1-.88*hold(u,0,.1,.6,.9))
   tail(q,20-16*fold)
  }]
 },
 death:[2.4,'The moth stalls, spirals down with failing wingbeats and lands flat with its wings spread.',(q,u,t)=>{
  const jolt=hold(t,0,.12,.2,.4),fall=smooth((t-.3)/1.05)*clamp((t-.3)/1.05)**.5,flat=smooth((t-.85)/.55),spin=smooth((t-.2)/1.25)
  const w=hold(t,.25,.4,.75,1.25),f=w*sin(TAU*2.6*t),slap=ring(t,1.4,3,5)
  wings(q,{lean:104-100*flat,lift:26+24*jolt+22*f-43*flat+5*slap,beat:-20*jolt-4*flat,tip:9+12*f-9*flat+6*slap,low:4+16*f-20*flat+4*slap,end:-6+6*flat})
  q.turn('torso',14*jolt-16*hump(t,.4,1.3),-360*spin,18*hump(t,.35,1.25))
  q.move('torso',0,2*jolt,0)
  q.turn('head',12*jolt-6*flat)
  for(const i of [0,1,2])q.turn('legs'+i,-70*flat)
  q.size('eyes',1,1-.88*Math.max(hold(t,0,.08,.2,.35),smooth((t-1.1)/.2)))
  tail(q,20-27*flat)
  q.firm(smooth((t-1.5)/.5),'tail1','tail2','tail3','trail1','trail3','curl1','curl3','feel1','feel3','horn1','horn3')
  q.land(fall)
 }]
}
