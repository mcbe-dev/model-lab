import {TAU,smooth,hump,hold,bounce,shut,sides} from '../kit.mjs'
import {keys,ring} from '../rig.mjs'
const {sin,cos,PI,abs,hypot,atan2,asin,round,max}=Math
const deg=180/PI,six=sides.flatMap(s=>[0,1,2].map(i=>[s,i,''+(s+2)+i]))
const flip=r=>[...r].reverse().join('')
// The boxes of the right wing case: centre, size, roll and pitch. The left case mirrors them.
const cases={
 wall:[4.5,8,2.7,9,3,14],
 step:[3.4,10.5,1.85,6,3,10],
 shoulder:[6.3,11,2.75,3,6,13,41],
 crown:[2.5,13.5,1.1,5,3,9,-16],
 rear:[4.8,12,5.5,9,8,3,0,-42]
}
// The sloping boxes would stick out of each other like fins. Their planes trim the neighbours to clean hip lines.
// The rear plate is cut close, the others keep half a texel more so that no gap opens between the two edges.
const planes={shoulder:[.755,.656,0,13.47],crown:[.276,.961,0,15.12],rear:[0,.669,.743,13.59]}
// The lining of an open case is a night sky. The front edge comes first.
const sky=['.........','..w...J..','.........','.....w...','.J.......','......w..','...w.....','.......J.','.w.......','.....w...','..J......','.......w.','....w....','.........']
// One lacquered dome shines across all boxes of a case: each texel looks up its place on a smooth egg and
// takes the light it would have there. The seam is dark and a gold line runs along the lower edge.
function lacquer(s,name){
 const [X,Y,Z,w,h,d,roll=0,pitch=0]=cases[name],r=roll/deg,a=pitch/deg
 const tone=(x,y,z)=>{
  const v=y*cos(a)-z*sin(a),px=X+x*cos(r)-v*sin(r),py=Y+v*cos(r)+x*sin(r),pz=Z+z*cos(a)+y*sin(a)
  if(name!=='step'&&Object.entries(planes).some(([k,[a,b,c,far]])=>k!==name&&a*px+b*py+c*pz>far+(name==='rear'?.1:.55)))return '_'
  if(px>9.2)return '_'
  if(px<1)return '0'
  if(name==='wall'&&y<1-h/2)return round(pz+px+30)%3?'G':'o'
  const n=[px/85,(py-5)/80,(pz-3)/110],l=hypot(...n),shine=(.42*n[0]+.8*n[1]-.42*n[2])/l
  return shine>.975?'5':shine>.9?'4':shine>.66?'3':shine>.3?'2':'1'
 }
 // Rows run from -X to +X like the face itself, so the left case reads them backwards.
 const face=(W,H,f)=>Array.from({length:H},(_,j)=>{
  const row=Array.from({length:W},(_,i)=>f(i+.5,j+.5)).join('')
  return s>0?row:flip(row)
 })
 const out=Array.from({length:h},(_,j)=>Array.from({length:d},(_,i)=>tone(w/2,h/2-j-.5,i+.5-d/2)).join(''))
 return {
  top:face(w,d,(i,j)=>tone(i-w/2,h/2,d/2-j)),
  front:face(w,h,(i,j)=>tone(i-w/2,h/2-j,-d/2)),
  back:face(w,h,(i,j)=>name==='shoulder'?i<1&&j>h-3?round(h-j)+'':'_':tone(i-w/2,h/2-j,d/2)).map(flip),
  bottom:name==='wall'?sky.map(r=>(s>0?r:flip(r)).replaceAll('.','r')):face(w,d,(i,j)=>tone(i-w/2,-h/2,d/2-j)==='_'?'_':j<1?'2':'1'),
  [s>0?'right':'left']:out,[s>0?'left':'right']:out.map((r,j)=>r.replace(/[^_]/g,j?'0':'1'))
 }
}

export default {
 id:'gnomon_beetle',action:'unfold',
 story:'A brass beetle with a gnomon horn. It opens its wing cases to show the hour dial underneath.',
 view:{span:42,center:10,yaw:.66,pitch:.26},size:{width:1.1,height:.9},egg:['#c07a30','#243249'],
 limbs:Object.fromEntries(six.map(([,,k])=>['leg'+k,{shin:'shin'+k,paw:'paw'+k,bend:[0,1,0]}])),
 springs:{
  feel1:{hz:2.6,damp:.3,limit:30},feel3:{hz:2.6,damp:.3,limit:30}
 },
 inks:{a:'a9c4d2'},
 ramps:{brass:'35141a 5f2a1e 8f4a22 bd7130 e49c45 ffdb8c',horn:'5a2f24 94602f c18c40 e2b053 f5d078 fff0b4'},
 surfaces:{
  // The horn leans forward, so its back edge takes the light and its front lies in shade.
  horn:({x,y,W,H,w,side})=>{
   if(side!=='top'&&side!=='bottom'&&(y===0||y===H-1))return y?1:5
   if(side==='top'||side==='bottom')return y?3:2
   if(side==='front')return x===0?4:x===W-1?2:3
   if(side==='back')return x===0?5:x===W-1?3:4
   const at=side==='left'?x:W-1-x
   return at===0?4:at===W-1?2:3
  },
  // Dark blue armour with a gold line along the rear edge.
  shield:({x,y,W,H,side,hash,seed})=>{
   const at=side==='left'?W-1-x:x
   if(side==='top')return y===0?'e2a95a':y===H-1?4:x===0||x===W-1?2:3
   if(side==='bottom')return y?1:2
   if(side==='front'||side==='back')return y===0?4:y===H-1?1:3
   return at===W-1?'e2a95a':y===0||at===0?4:y===H-1?2:3
  }
 },
 marks:{
  ...Object.fromEntries(sides.flatMap(s=>Object.keys(cases).map(k=>[k+(s+2),lacquer(s,k)]))),
  brow:{front:['.2333332..'.slice(0,10),'GGyyGGyyGG'],side:['......','GGGGGG']},
  face:{front:[
   '222222222',
   '333343333',
   '444454444',
   '444454444',
   '3PP444PP3',
   '2333k3332']},
  stars:{side:['.....','.w...','...J.','.....','..w..']},
  wing:{top:['__aa__','_a55a_','a5a55a','a5a55a','a55a5a','a55a5a','a5a55a','_a5a5_','_a55a_','__aa__']},
  // The belly shows in the fall: plates with a lit front edge and a dark joint.
  belly:{bottom:Array.from({length:14},(_,j)=>j===0||j===13?'0011111111100':['0133344433310','0122233322210','0112222222110','0000000000000'][(j-1)%4])},
  star:{front:['SsJ','sJj','Jjt'],back:['SsJ','sJj','Jjt'],side:['Ss','sJ','jt'],top:['sSs','sSs'],bottom:['ttt','ttt']},
  dial:{top:[
   '___ggGgg___',
   '__gwwkwwg__',
   '_gwkwkwkwg_',
   'gwkwwwwwkwg',
   'gwwwwJwwwwg',
   'gkkwJjJwkkg',
   'gwwwwJwwwwg',
   'gwkwwwwwkwg',
   '_gwkwkwkwg_',
   '__gwwkwwg__',
   '___ggggg___']}
 },
 build({j,b}){
  // A box laid from one joint to the next, long side along the bone. It reaches back into the last one.
  const bar=(paint,[x,y,z],[X,Y,Z],w,d,more=1)=>{
   const [vx,vy,vz]=[X-x,Y-y,Z-z],L=hypot(vx,vy,vz),k=.5-more/2/L
   b(paint,x+vx*k,y+vy*k,z+vz*k,w,round(L+more),d,atan2(-vx,vy)*deg,asin(vz/L)*deg)
  }
  j('torso',0,4.5,1)
  b('plain:ink@belly',0,4.7,2.3,13,4,14)
  b('plain:ink',0,4.4,-6,11,4,6)
  // The dial folds flat on an arm. The arm hinges on a rod that slides out of a post, and the post out of the back.
  j('post',0,5.8,7.4,'torso')
  b('gold',0,5.8,7.4,3,5,3)
  j('rod',0,5.8,7.4,'post')
  b('gold',0,6.3,7.4,2,5,2)
  j('lift',0,8.8,7.4,'rod')
  b('gold',0,8.8,4.55,1,1,7)
  j('dial',0,7.7,2.2,'lift')
  b('ivory@dial',0,7.7,2.2,11,0,11)
  j('hand',0,8,2.2,'dial')
  b('jade',0,8,4,1,0,4)
  for(const s of sides){
   const k=s+2
   j('wing'+k,s*3,7.3,-3,'torso')
   b('plain:snow@wing',s*4,7.3,2,6,0,10)
   j('shell'+k,s*6.5,7,-3.5,'torso')
   for(const [name,[x,y,z,w,h,d,roll=0,pitch=0]] of Object.entries(cases))b(`plain:brass@${name}${k}`,s*x,y,z,w,h,d,s*roll,pitch)
  }
  j('chest',0,6,-4,'torso')
  b('shield:robe',0,7.9,-6.75,17,4,5)
  b('shield:robe',0,11.6,-6.2,10,4,5,0,-18)
  for(const s of sides)b('shield:robe@stars',s*6.1,10.6,-6.3,3,5,5,s*42)
  b('plain:robe',0,7,-9.3,12,3,2)
  j('head',0,6,-9.5,'chest')
  b('plain:ivory@face',0,5.4,-12,9,6,5)
  b('plain:robe@brow',0,8.6,-12.2,10,2,6)
  for(const s of sides)b('plain:gold',s*1.2,2.8,-14.7,1,2,1,s*-20)
  j('eyes',0,5.4,-13.8,'head')
  for(const s of sides)b('eye:ink',s*3.8,5.4,-13.8,2,2,2)
  j('horn',0,9,-11.5,'head')
  const arc=[[8.6,-11.5],[13.4,-12],[17.6,-13.8],[20.8,-16.8],[22.6,-20.4]]
  arc.slice(1).forEach((to,i)=>bar('horn:horn',[0,...arc[i]],[0,...to],[4,3,3,2][i],[4,4,3,3][i]))
  for(const s of sides)bar('horn:horn',[s*.6,22,-19.8],[s*4,25.2,-22.4],2,2)
  j('star',0,25.6,-22.4,'horn')
  b('jade@star',0,25.6,-22.4,3,3,2,45)
  for(const s of sides){
   j('feel'+(s+2),s*4,8,-14.6,'head')
   bar('plain:ink',[s*4,8,-14.6],[s*6.4,10.4,-16.4],1,1)
   b('plain:gold',s*6.8,11,-16.7,1,2,2,s*-30)
  }
  for(const [s,i,k] of six){
   const at=[-.6,.05,.62][i],hip=[s*5.2,3.4,[-6,-.8,4.6][i]],far=(r,y)=>[hip[0]+s*r*cos(at),y,hip[2]+r*sin(at)]
   const knee=far(5.2,5),ankle=far(6.4,1)
   j('leg'+k,...hip,'torso');bar('plain:robe',hip,knee,2,2,1.4)
   j('shin'+k,...knee,'leg'+k);bar('plain:ink',ankle,knee,2,2,0)
   j('paw'+k,...ankle,'shin'+k);b('plain:gold',ankle[0]+s*.4*cos(at),.5,ankle[2]+.4*sin(at),2,1,3,0,0,s*(90-at*deg))
  }
 },
 clips:{
  idle:[4,(q,u)=>{
   const click=keys(u,[0,0],[.7,0],[.725,1,'snap'],[.805,.85],[.825,0,'in'],[1,0]),t=4*u
   q.move('torso',0,-.2*(1-cos(TAU*2*u))-.35*ring(t,3.3,3,6),0)
   q.turn('torso',.6*sin(TAU*u))
   q.turn('head',keys(u,[0,0],[.08,0],[.16,-5],[.3,-5],[.44,13,'back'],[.57,13],[.68,0],[1,0]),keys(u,[0,0],[.06,0],[.15,13],[.31,13],[.44,-9],[.57,-9],[.68,0],[1,0]))
   // The feelers search one after the other.
   q.turn('feel1',14*hump(u,.14,.34)-10*hump(u,.44,.58)+22*click,24*sin(TAU*3*u)*hold(u,.12,.18,.3,.36))
   q.turn('feel3',12*hump(u,.42,.62)-8*hump(u,.1,.26)+22*click,-24*sin(TAU*3*u)*hold(u,.42,.47,.56,.64))
   for(const s of sides){q.turn('shell'+(s+2),-9*click,s*17*click);q.turn('wing'+(s+2),0,s*8*click)}
   q.size('eyes',1,shut(u,.08,4)*shut(u,.36,4)*shut(u,.81,4))
  }],
  walk:[.45,(q,u)=>{
   q.walk(u,{gait:'tripod',duty:.55,reach:2,lift:1.3,toe:0,bob:.25,roll:1.8,yaw:2.4})
   q.turn('head',1.5*sin(TAU*2*u-.6),-2.4*sin(TAU*u+.9),-1.2*cos(TAU*u))
   q.turn('feel1',-8+9*sin(TAU*u),8*cos(TAU*u));q.turn('feel3',-8-9*sin(TAU*u),8*cos(TAU*u))
  }],
  unfold:[3,(q,u)=>{
   const brace=hold(u,.02,.09,.12,.2),t=3*u
   const open=keys(u,[0,0],[.12,0],[.29,1,'back'],[.8,1],[.9,0,'in'],[1,0])
   const fan=keys(u,[0,0],[.18,0],[.32,1,'back'],[.74,1],[.84,0],[1,0])
   const rise=keys(u,[0,0],[.19,0],[.37,1,'back'],[.68,1],[.81,0],[1,0])
   // The hand whirls round, then ticks onto the hour.
   const hand=keys(u,[0,0],[.34,0],[.48,270],[.52,270],[.55,315,'back'],[.6,315],[.63,360,'back'],[1,360])
   const up=hold(u,.14,.27,.8,.9),snap=ring(t,2.7,3,6),chime=ring(t,1.86,4,5),beat=1+.35*hump(u,.6,.74)
   q.move('torso',0,-.9*brace+.7*up-.6*snap+.25*up*sin(TAU*1.5*t),.8*brace);q.turn('torso',2*brace+4*up)
   q.turn('head',-11*brace+13*up+5*snap+2*up*sin(TAU*1.5*t-.8)-6*chime)
   for(const s of sides){
    const k=s+2
    q.turn('shell'+k,-16*open,s*(76*open+5*abs(snap)),s*12*open)
    // The pale wings stand up behind the dial like an open fan, and buzz.
    q.move('wing'+k,0,1.5*fan,11*fan);q.turn('wing'+k,-(74+9*sin(TAU*8*t))*fan,0,-s*(31+6*cos(TAU*8*t))*fan);q.size('wing'+k,1+.6*fan,1,1+.6*fan)
    q.turn('feel'+k,-14*brace+22*up,s*-14*up)
   }
   q.move('post',0,3*rise,0);q.move('rod',0,2.6*rise,0);q.turn('lift',84*rise);q.turn('dial',-154*rise+9*chime);q.size('dial',1+.25*rise,1,1+.25*rise);q.turn('hand',0,hand)
   // The star answers the stroke of the hour.
   q.size('star',beat,beat,beat)
   q.size('eyes',1,1-.88*max(hold(u,.04,.09,.12,.17),hump(u,.86,.95)))
  }],
  hit:[.4,(q,u)=>{
   const k=keys(u,[0,0],[.25,1,'out'],[.42,.9],[.75,-.14],[1,0]),w=max(0,k)
   q.move('torso',0,-1.3*k,1.5*k);q.turn('torso',3*k,0,3*k);q.turn('head',20*k,-9*k,5*k)
   // The feet hop apart and back, so they never scrape over the floor.
   const wide=keys(u,[0,0],[.125,.5],[.25,1],[.625,1],[.75,.5],[.875,0],[1,0]),hop=.6*(hump(u,0,.25)+hump(u,.625,.875))
   for(const [s,i,n] of six)q.foot('leg'+n,{x:s*wide,y:hop,z:(i-1)*.8*wide})
   for(const s of sides){q.turn('shell'+(s+2),-8*w,s*15*w);q.turn('feel'+(s+2),30*k,s*-10*k)}
   q.size('eyes',1,1-.88*hold(u,0,.1,.6,.85))
  }]
 },
 death:[2.4,'The beetle flips onto its back, kicks twice, curls its legs and rocks to rest.',(q,u)=>{
  const t=2.4*u,shock=hold(u,0,.05,.1,.2),roll=keys(u,[0,0],[.12,0],[.44,1],[1,1]),lie=smooth((u-.26)/.16)
  // Two kicks: the legs draw in, snap out and sag. The second one is weaker.
  const kick=keys(u,[0,0],[.45,0],[.5,-.5],[.56,1],[.63,-.45],[.69,.75],[.77,0],[1,0]),curl=smooth((u-.72)/.15)
  q.move('torso',0,-1.2*shock,0);q.turn('torso',6*shock)
  q.turn('heart',0,0,180*roll+9*ring(t,1.06,1.5,2.4)+4*ring(t,1.6,1.5,3.5))
  // On its back the horn lies along the floor in front of the cases.
  q.turn('head',16*shock-39*lie);q.move('head',0,0,-1.2*lie)
  // It tumbles back over its own middle, so the horn stays in reach.
  q.move('heart',2*lie+5*hump(u,.12,.4),0,4*smooth((u-.14)/.2))
  q.limp(smooth((u-.11)/.12))
  for(const [s,i,n] of six){
   // The outer pairs gather towards the middle one.
   const w=kick*[1,.6,.85][i]
   q.turn('leg'+n,0,s*(i-1)*(12*curl-14*w),-s*(20*lie+32*curl-24*w))
   q.turn('shin'+n,0,0,-s*(16*lie+42*curl-34*w))
   q.turn('paw'+n,0,0,-s*30*curl)
  }
  for(const s of sides){q.turn('feel'+(s+2),-20*lie);q.turn('shell'+(s+2),0,s*5*bounce(u,.45,.05))}
  q.size('eyes',1,1-.88*max(hold(u,0,.05,.1,.18),smooth((u-.74)/.08)))
  q.land(1,'star','feel1','feel3')
 }]
}
