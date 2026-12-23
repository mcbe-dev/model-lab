import {TAU,smooth,hump,hold,recoil,shut,sides} from '../kit.mjs'
import {quadruped,fourLegs,keys} from '../rig.mjs'
const {sin,cos,PI}=Math
// The axle of the gear dome. Each gear: bone, place on the axle, teeth, tip to tip, core square, width, metal.
const axle=[0,10.5,3]
const gears=[['cog0',0,12,17,11,3,'gild'],['cog1',-2.75,12,15,10,2,'brass'],['cog3',2.75,12,15,10,2,'brass'],['rim1',-5.5,8,13,9,2,'dusk'],['rim3',5.5,8,13,9,2,'dusk']]
const teeth=Object.fromEntries(gears.map(([name,,n])=>[name,n]))
// Turn a gear by whole teeth. The top of the gear moves forward.
const tick=(q,name,n)=>q.turn(name,-360/teeth[name]*n)
// Count whole teeth: each one snaps over at once, swings a little too far and rests.
const click=n=>Math.floor(n)+keys(n-Math.floor(n),[0,0],[.5,1,'back'])
const sniff=(q,w,n)=>{q.turn('nose',9*w*sin(TAU*n),10*w*cos(TAU*n));q.move('nose',0,.35*w*sin(TAU*n),0)}
// Every gear shivers against its neighbour and stands out a little further.
const bristle=(q,w,n)=>gears.forEach(([name],i)=>{q.turn(name,7*w*sin(TAU*n+i*2.3));q.size(name,1,1+.09*Math.abs(w),1+.09*Math.abs(w))})
// Everything soft shrinks into the shell: the head dives under the belly and the legs hang loose.
function tuck(q,w){
 q.limp(w>.02?1:0)
 q.size('body',...Array(3).fill(1-.55*w))
 q.turn('head',-34*w);q.move('head',0,0,5*w)
 q.turn('leg11',-40*w);q.turn('leg31',-40*w);q.turn('leg13',40*w);q.turn('leg33',40*w)
}
// Lift the creature above the floor. The rig settles in four passes, hence the fourth root.
const hop=(q,h)=>{if(h>.01){q.move('heart',0,40,0);q.land(1-(h/40)**.25)}else q.land(1)}

export default {
 id:'cog_hedgehog',action:'curl',
 story:'A hedgehog with brass cog teeth for spines. When startled it curls into a gear and rolls away.',
 view:{span:29,center:9,yaw:.7,pitch:.22},size:{width:.9,height:1.2},egg:['#e2a95a','#62383a'],
 limbs:quadruped,
 springs:{ear1:{hz:3.4,damp:.35,limit:18},ear3:{hz:3.4,damp:.35,limit:18}},
 ramps:{
  coat:'2a1719 44262a 62383a 80504a a5705c cc9c7e',
  gild:'4a2418 7d431f b0702c d99a3e f0bf62 fbe29a',
  brass:'2e1718 4f281f 774026 9c5c2f bd8145 dcae72',
  dusk:'161226 251d38 372b4a 51405f 76607c a893a4',
  paw:'1a1119 2a1a24 3d2630 53353c 6f4b4c 96706a'
 },
 surfaces:{
  // A tooth catches the light at its tip and darkens towards the disc.
  tooth({x,y,W,H,side}){
   if(side==='top'||side==='bottom')return y?4:5
   const i=Math.min(y,H-1-y)
   return i===0?4:i<3?3:2
  },
  // The rim between the teeth lies in the shade.
  disc({x,y,W,side,seed,hash}){
   if(side==='left'||side==='right')return hash(x>>1,y>>1,seed)<.2?1:2
   return hash(W,y>>1,seed)<.4||y===1?2:1
  },
  // Soft face fur: one calm tone with a lit crown and a warm chin.
  soft({x,y,W,H,side,seed,hash}){
   const r=hash(x>>1,y>>1,seed)
   if(side==='bottom')return r<.4?1:2
   if(side==='top')return r<.25?4:3
   if(side!=='front')return y===H-1?2:r<.15?4:3
   return y===H-1?r<.5?2:3:r>.9?5:4
  }
 },
 marks:{
  // A round disc: the corners are cut away and a gold band lines the edge.
  wheel:{side:['__GGGGG__','_GG...GG_','GG.....GG','G.......G','G.......G','G.......G','GG.....GG','_GG...GG_','__GGGGG__'],
   ...Object.fromEntries(['top','bottom','front','back'].map(k=>[k,['__','__','==','==','44','==','==','__','__']]))},
  collar:{side:['_yyy_','yGGGy','yGGGy','yGGGy','_ggg_'],top:['_','.','.','.','_'],bottom:['_','.','.','.','_'],front:['_','.','.','.','_'],back:['_','.','.','.','_']},
  // A fringe of brown fur hangs over the pale face and a tan ring sets off the eyes.
  face:{front:[
   'mnnmmmmnnm',
   'aaam..maaa',
   'a........a',
   'a........a',
   '..........',
   'pP......Pp',
   '-p......p-'],
   side:['nnnn','.mnn','..mn','...m','...m','P..m','p.mn'],
   top:['nnnnnnnnnn','nnmnnnnmnn','mmmnmmnmmm','mnmmmmmmnm']},
  hem:{side:['.............','.............','.............','.............','._.._.._.._..'],
   front:['.........','.........','.........','.........','_.._._.._'],back:['.........','.........','.........','.........','_.._._.._']},
  rump:{back:['........','........','........','.=-==-=.']},
  toes:{front:['...','5k5']},
  mouth:{side:['....','....','.---'],front:['....','....','-..-']},
  pupil:{front:['Wk','kk','ku']},
  ear:{front:['_.._','.PP.','.pp.'],back:['_.._','....','....'],top:['_.._'],side:['_','.','.']},
  nose:{front:['uk','kk'],top:['uu']}
 },
 inks:{n:'62383a',m:'80504a',a:'d6b28a'},
 build({j,b}){
  j('torso',...axle)
  for(const a of [0,45])b('disc:dusk',0,axle[1],axle[2],10,8,8,0,a)
  // The hubs stand still while the gears turn around them.
  for(const s of sides)b('plain:gold@collar',s*7,axle[1],axle[2],1,5,5)
  for(const s of sides){
   j('hub'+(s+2),s*7,...axle.slice(1),'torso')
   b('jade',s*7.5,axle[1],axle[2],1,3,3)
  }
  j('body',...axle,'torso')
  b('fur:coat@hem',0,4.75,2.75,9,5,13)
  b('fur:coat@rump',0,5,4,8,4,14)
  b('fur:coat',0,5.75,11.5,2,2,2,0,-20)
  b('soft:cream',0,2.25,2.75,7,1,11)
  for(const [name,x,n,size,core,w,metal] of gears){
   j(name,x,...axle.slice(1),'torso')
   const a=360/n,y=axle[1],z=axle[2],s=Math.sign(x)
   if(n===12){
    // The corners of three squares flare into twelve teeth. Neighbours are staggered by half a tooth.
    const turn=x?0:15
    for(let i=0;i<6;i++)b('tooth:'+metal,x,y,z,w,size,2,0,i*30+turn)
    for(let i=0;i<3;i++)b('disc:'+metal,x+(s||1)*(i-1)*.25,y,z,w-1,core,core,0,45+i*30+turn)
   }else{
    for(let i=0;i<4;i++)b('tooth:'+metal,x-s*.25,y,z,w,size,2,0,i*45+22.5)
    b('disc:'+metal+'@wheel',x,y,z,w,core,core)
    b('disc:'+metal,x,y,z,1,6,6,0,45)
   }
  }
  j('head',0,6.5,-3,'body')
  b('fur:coat',0,6.25,-5.25,11,8,4)
  b('soft:cream@face',0,6,-8.5,10,7,4)
  b('soft:cream@mouth',0,5,-11.75,4,3,4,0,6)
  j('nose',0,5.75,-13.5,'head')
  b('plain:ink@nose',0,6,-13.75,2,2,1,0,6)
  j('eyes',0,7.25,-10.3,'head')
  for(const s of sides)b('eye:ink@pupil',s*3,7,-10.3,2,3,1)
  for(const s of sides){
   j('ear'+(s+2),s*4.5,9.5,-6,'head')
   b('fur:coat@ear',s*5,11.25,-6,4,3,1)
  }
  fourLegs(j,b,{x:2.75,front:-1.25,back:7,hip:5,knee:3.5,ankle:2,bend:.6,parent:'body',thigh:['fur:coat',3,3],shin:['fur:coat',2,2],paw:['plain:paw@toes',3,3]})
 },
 clips:{
  idle:[4.4,(q,u,t)=>{
   const shake=hold(u,.63,.66,.74,.79),beat=5*t
   q.move('torso',0,-.17*(1-cos(TAU*2*u))-.7*hold(u,.57,.62,.65,.72),0)
   q.turn('torso',0,0,5*shake*sin(TAU*beat))
   // The gears tick on one by one and spring back in the shake.
   const back=keys(u,[.66,0],[.72,1])
   tick(q,'cog0',keys(u,[.29,0],[.315,1,'back'])-back)
   for(const s of ['1','3']){tick(q,'cog'+s,back-keys(u,[.33,0],[.355,1,'back']));tick(q,'rim'+s,keys(u,[.37,0],[.4,1,'back'])-back)}
   bristle(q,shake,beat)
   q.turn('head',keys(u,[.04,0],[.1,-5],[.27,-5],[.42,7],[.56,7],[.62,-7],[.7,-7],[.8,0]),keys(u,[.04,0],[.1,13],[.27,13],[.4,-15],[.56,-15],[.63,0]),-7*shake*sin(TAU*beat-.6)+5*hold(u,.38,.43,.54,.59))
   sniff(q,hold(u,.11,.14,.2,.24)+hold(u,.43,.46,.52,.55)+hold(u,.85,.87,.92,.95),24*u)
   q.size('eyes',1,shut(u,.07,4.4)*shut(u,.335,4.4)*(1-.88*hold(u,.61,.63,.75,.78))*shut(u,.86,4.4))
  }],
  // Twelve steps, so that every gear comes full circle: a tooth per step in the middle, two for three steps outside.
  walk:[2.4,(q,u)=>{
   q.walk(u,{gait:'trot',cycles:6,duty:.6,reach:1.35,lift:1,toe:14,bob:.3,pitch:1.2,roll:3.5,yaw:3})
   const step=12*u
   tick(q,'cog0',click(step))
   for(const s of ['1','3']){tick(q,'cog'+s,-click(step));tick(q,'rim'+s,click(8*u))}
   // The nose sweeps the ground from side to side.
   q.turn('head',-7+1.6*sin(TAU*step-.8),13*sin(TAU*2*u)-2.5*sin(TAU*6*u),-2.5*cos(TAU*6*u-.9))
   q.move('head',0,.3,0)
   sniff(q,.8,8*u)
   q.size('eyes',1,shut(u,.3,2.4))
  }],
  curl:[3.2,(q,u,t)=>{
   const w=keys(t,[.35,0],[.55,1],[2.45,1],[2.6,.42,'out'],[2.85,.42],[3,0,'out'])
   const scare=hold(t,0,.08,.16,.3),crouch=hold(t,.12,.26,.32,.4)
   // One somersault in the air, then it rolls on its teeth: the way is radius times angle.
   const z=keys(t,[.8,0],[1.25,-12.5,'out'],[1.75,4.5],[2.05,-1.6],[2.25,.5],[2.4,0]),spin=keys(t,[.35,0],[.45,-45,'in'],[.8,-360,'lin'])
   bristle(q,scare,t*9)
   q.move('torso',0,.8*scare-1.3*crouch-.5*hump(t,2.98,3.2),z);q.turn('torso',6*scare-2*crouch+spin+z/8.4*180/PI)
   q.turn('head',12*scare-2*crouch,keys(t,[2.5,0],[2.6,-13],[2.68,-13],[2.77,9],[2.84,9],[2.94,0]))
   // The shell gives a little when it lands.
   const thud=hold(t,.76,.8,.82,.98)
   q.size('heart',1+.04*thud,1-.09*thud,1+.04*thud)
   tuck(q,w)
   q.size('eyes',1,1-.88*hold(t,.24,.32,2.62,2.68)*(1-hold(t,2.5,2.55,2.6,2.65)))
   if(w>.02)hop(q,5.5*hump(t,.34,.8)+1.4*hump(t,2.86,3.06))
  }],
  hit:[.4,(q,u,t)=>{
   const k=recoil(u)
   // The spines stand up and the face ducks under them.
   bristle(q,1.3*k,t*8)
   for(const [name] of gears)q.size(name,1,1+.07*k,1+.07*k)
   q.move('torso',0,-.8*k,1.7*k);q.turn('torso',-1.5*k,0,5*k)
   q.turn('head',-6*k,-12*k,4*k);q.move('head',0,.1*k,1.5*k)
   q.size('eyes',1,1-.88*hold(u,0,.1,.6,.9))
  }]
 },
 death:[2.3,'The hedgehog curls into its cog shell and tips onto its side. A tired nose and four paws slip out, the gears wind down and the hubs go dark.',(q,u,t)=>{
  const shock=hold(t,0,.08,.14,.3),w=keys(t,[.2,0],[.5,1],[1.2,1],[1.55,.36,'out'])
  const roll=keys(t,[.5,0],[.62,-7],[1,87,'in'],[1.1,77],[1.22,81]),out=smooth((t-1.3)/.35),sag=keys(t,[1.45,0],[1.75,1,'in'],[1.82,.8],[1.9,1])
  bristle(q,shock,t*9)
  // The shell keeps turning for a while after the fall.
  const run=keys(t,[.45,0],[2.15,1,'out'])
  tick(q,'cog0',4*run)
  for(const s of ['1','3']){tick(q,'cog'+s,-5*run);tick(q,'rim'+s,3*run);q.size('hub'+s,...Array(3).fill(1-.97*hold(t,1.72,1.76,1.8,1.84)*.6-.97*smooth((t-1.95)/.1)))}
  q.turn('torso',5*shock)
  tuck(q,w)
  q.limp(w||t>.3?1:0)
  q.turn('heart',0,0,roll)
  // A tired nose and four limp paws slip out of the shell.
  q.turn('head',5*sag,8*sag,-7*sag);q.move('head',-.6*sag,.3*sag,.8*sag)
  for(const [leg,p] of [['leg11',12],['leg31',-8],['leg13',-14],['leg33',8]]){q.move(leg,0,-2.6*out,0);q.turn(leg,p*out,0,-14*sag)}
  q.size('eyes',1,1-.88*smooth((t-.12)/.08))
  if(t>.2)q.land(1)
 }]
}
