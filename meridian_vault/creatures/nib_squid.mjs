import {TAU,smooth,hump,hold,recoil,shut,sides,clamp} from '../kit.mjs'
import {keys,ring} from '../rig.mjs'
const {sin,cos,atan2,acos,floor,hypot,PI,max,min,abs}=Math,deg=180/PI

// The plate of the nib is one drawing from the tip down to the collar. Every step cuts its share out of
// it, and slanted gold rails cover the steps.
const nib=[
 'iki',
 'iki',
 'iki',
 'iki',
 'iikii',
 'iikii',
 'iikii',
 'iiikiii',
 'iiikiii',
 'iiikiii',
 'iiikiii',
 'iiigkgiii',
 'iigikigii',
 'iigikigii',
 'iigigkgigii',
 'iiggkkkggii',
 'iigkJsJkgii',
 'iigksSskgii',
 'iigkJsJkgii',
 'yiggkkkggiy',
 'yigiiiigy',
 'yyiggggiyy',
 'GyyyyyyyG']
const steps=[[3,4,49],[5,3,45],[7,4,42],[9,3,38],[11,6,35],[9,3,29]]
nib[20]='yigiiigiy';nib[21]='yyigggiyy'
const marks={
 look:{front:['.iii.','iwwwi','iwwwi','iwwwi','iwwwi','.eee.']},
 pupil:{front:['Wkk','kkk','kkk','kku']},
 cheek:{front:[...Array(7).fill('..............'),'.cc..k..k..cc.','......kk......'],
  back:['..............','..........5...','..............','...5..........','.......5......','..........4...','....4.........','..............','..............']},
 point:{front:['yyy','yky','yky']},
 fina:{front:['55','44','33','33','33','33','33','44','55']},finb:{front:['55','44','33','33','33','33','44','55']},
 finc:{front:['55','44','33','33','44','55']},find:{front:['5','5','5','5']},
 sucker:{back:['555','4p5','555','4p5','555']},suck:{back:['55','p5','55','p5','55']},curl:{back:['55','5p','55','55'],bottom:['55','55']},
 star:{side:['.........','......5..','.........','...5...4.','.........','.....5...','.........']},
 tine:{front:['iki','iki','iki']}
}
let row=0
steps.forEach(([w,h],i)=>{marks['nib'+i]={front:nib.slice(row,row+=h)}})

// Six short arms and two writing arms around the mouth. The angle runs from the front toward -X.
const short=[22,-22,104,-104,156,-156],long=[62,-62],hip=14
const spot=a=>[-4.7*sin(a/deg),-3.8*cos(a/deg)]
const links=[5,5,5,5.5]
// The arms hang in the model. Every bend swings a part outward, so one posture fits all of them.
function skirt(q,f){short.forEach((a,i)=>{
 const [x,y,z,side=0]=f(i,a)
 q.turn('arm'+i,x,a+side);q.turn('mid'+i,y);q.turn('end'+i,z)
})}
const calm=[32,-18,56],ready=[52,-14,46,36]
// Writing arm n reaches for a point in front of the body with an even curve. w blends from the ready pose.
function pen(q,n,at,w,extra=[0,0,0,0,0],wrist=1){
 const a=long[n],[hx,hz]=spot(a)
 const bends=[...ready];let turn=a
 if(w&&at){
  const dx=at[0]-hx,dy=at[1]-hip,dz=at[2]-hz,far=Math.min(19.5,hypot(dx,dy,dz))
  const end=e=>{let x=0,y=0,p=0;links.forEach((l,i)=>{if(i)p+=i>2?wrist*e:e;x+=l*sin(p/deg);y-=l*cos(p/deg)});return [x,y]}
  let lo=0,hi=75
  for(let i=0;i<24;i++){const m=(lo+hi)/2;hypot(...end(m))>far?lo=m:hi=m}
  const [x,y]=end(lo),lift=(atan2(dy,hypot(dx,dz))-atan2(y,x))*deg
  ;[lift,lo,lo,wrist*lo].forEach((v,i)=>{bends[i]+=(v-ready[i])*w})
  turn+=(atan2(-dx,-dz)*deg-a)*w
 }
 'abcd'.split('').forEach((k,i)=>q.turn('pen'+k+n,bends[i]+extra[i],i?0:turn+(extra[4]??0)*(n?-1:1)))
}
// For the fall every link of an arm gets a direction in the world. Matrices are rows of three.
const spinY=a=>{const s=sin(a/deg),c=cos(a/deg);return [c,0,s,0,1,0,-s,0,c]}
const spinZ=a=>{const s=sin(a/deg),c=cos(a/deg);return [c,-s,0,s,c,0,0,0,1]}
const mul=(A,B)=>A.map((_,i)=>[0,1,2].reduce((v,k)=>v+A[3*floor(i/3)+k]*B[3*k+i%3],0))
const apply=(A,v)=>[0,3,6].map(i=>A[i]*v[0]+A[i+1]*v[1]+A[i+2]*v[2])
const unit=v=>{const n=hypot(...v);return v.map(x=>x/n)}
// Turn a hanging bone toward `way` without twisting it. `up` is its parent and `yaw` its own yaw at rest.
function aim(q,bone,up,way,yaw=0){
 const own=spinY(yaw),from=mul(up,own),[x,y,z]=[0,1,2].map(i=>from[i]*way[0]+from[i+3]*way[1]+from[i+6]*way[2]),k=1/(1-y)
 const M=mul(own,[1-x*x*k,-x,-x*z*k,x,-y,z,-x*z*k,-z,1-z*z*k])
 // Of the two equal sets of angles take the one near the rest pose. The other one flips by a whole turn between frames.
 const y2=Math.asin(-M[6])*deg,f=abs(yaw)>90?-1:1
 q.turn(bone,atan2(f*M[7],f*M[8])*deg,f>0?y2:Math.sign(yaw)*180-y2,atan2(f*M[3],f*M[0])*deg)
 return mul(up,M)
}
// One jet: a quick push, then a long glide back to rest.
const jet=u=>{const p=((u%1)+1)%1;return smooth(p/.26)-smooth((p-.26)/.74)}

const springs={
 nib:{hz:3.4,damp:.5,limit:10},
 fin1:{hz:2.2,damp:.32,limit:30},fin3:{hz:2.2,damp:.32,limit:30},
 ...Object.fromEntries(short.flatMap((a,i)=>[['arm'+i,{hz:2.6,damp:.45,limit:16}],['mid'+i,{hz:2.2,damp:.4,limit:20}],['end'+i,{hz:1.9,damp:.34,limit:28}]])),
 ...Object.fromEntries(long.flatMap((a,n)=>[['pena'+n,{hz:2.8,damp:.5,limit:12}],['penb'+n,{hz:2.5,damp:.45,limit:14}],['penc'+n,{hz:2.2,damp:.4,limit:18}],['pend'+n,{hz:2.2,damp:.4,limit:20}]]))
}
// The line that it writes: a tall loop, a small loop and a wave, laid on a gentle arc around the body.
// Each point is [x,y,length so far].
const base=5.5,line=[[-14,base,0]]
const stroke=(length,high,wide,turns=1)=>{
 const [x0]=line.at(-1)
 for(let i=1;i<=60*turns;i++){
  const a=TAU*i/60,x=x0+length*i/60/turns+wide*sin(a),y=base+high/2*(1-cos(a))*(1-.45*(turns>1?i/60/turns:0)),[X,Y,L]=line.at(-1)
  line.push([x,y,L+hypot(x-X,y-Y)])
 }
}
stroke(9,11,4.8);stroke(6.5,6.5,3.2);const handover=line.at(-1)[2];stroke(10.5,4.2,.4,2)
const total=line.at(-1)[2],stop=[14.5,base+.5],dashes=17
const curve=x=>-14+.022*x*x
// A point of the line by length, with the direction of the stroke there.
function along(s){
 const i=max(1,line.findIndex(p=>p[2]>=Math.min(s,total)-1e-6)),[x,y,l]=line[i-1],[X,Y,L]=line[i],k=clamp((s-l)/(L-l))
 return [x+(X-x)*k,y+(Y-y)*k,atan2(Y-y,X-x)*deg]
}

export default {
 id:'nib_squid',action:'scribe',
 story:'A floating squid with a gold pen nib for a mantle. It writes the night log in the air with two of its arms.',
 view:{span:62,center:27.5,yaw:.5,pitch:.22},size:{width:.9,height:2.4},egg:['#3f3674','#f8d78c'],
 pace:1,
 springs,
 inks:{p:'b27fc4',c:'b869b4'},
 ramps:{skin:'1d173c 31285f 473b86 6153a8 8b7ccd c6b9f0'},
 surfaces:{
  // Polished metal: a lit outer edge and a darker back.
  gilt:({x,y,W,H,side})=>side==='top'?y?4:5:side==='bottom'?y?1:2:side==='front'?x===0?4:3:side==='back'?H>6&&W<3?x?2:3:y===H-1?1:2:H<3||x>0&&x<W-1?3:4,
  // Soft wet skin: light from above, calm flanks, a shaded underside.
  silk:({x,y,W,H,side,hash,seed})=>side==='bottom'?x&&y&&x<W-1&&y<H-1?0:1:side==='top'?x&&y&&x<W-1?4:3:y===0?4:y===H-1&&H>2?2:H>5&&y===1&&hash(x>>1,1,seed)<.5?4:3,
  // An arm is pale along its inner side.
  arm:({x,y,W,H,side})=>side==='bottom'?4:side==='back'?(y%2?5:4):side==='front'?y===0?4:3:x===(side==='left'?W-1:0)?4:3,
  comb:({x,y,H,side})=>side==='top'?y?3:4:side==='bottom'?x%2:y%2?1:3,
  ink:()=>4,
  drop:({side})=>side==='top'||side==='front'?4:3
 },
 marks,
 build({j,b}){
  j('torso',0,18,0)
  j('head',0,14,0,'torso')
  b('silk:skin@cheek',0,18.5,0,14,9,12)
  b('silk:skin@star',0,18.5,0,16,7,9)
  b('silk:skin',0,23.5,0,12,1,9)
  b('silk:skin',0,13.75,0,12,2,9)
  j('eyes',0,19,-6,'head')
  for(const s of sides)b('plain:skin@look',s*4.25,19,-5.9,5,6,1)
  j('pupils',0,19,-6.5,'eyes')
  for(const s of sides)b('plain:ink@pupil',s*4.25,19,-6.2,3,4,1)
  j('nib',0,23.5,0,'head')
  b('plate:bronze',0,25,0,11,2,8)
  for(const [i,[w,h,y]] of steps.entries())b('gilt:gold@nib'+i,0,y-h/2,0,w,h,4)
  // Two long rails run to the tip and two short ones to the collar.
  for(const s of sides){
   b('gilt:gold',s*3.55,40.5,0,2,18,5,s*16.4)
   b('gilt:gold',s*5.1,29,0,2,7,6,s*-18)
  }
  b('gilt:gold@point',0,50.25,0,3,3,3)
  b('gilt:gold',0,52.5,0,1,2,2)
  // The feed behind the nib carries the ink and gives the mantle its back.
  b('comb:ink',0,31,3.5,7,10,3)
  b('comb:ink',0,39,3,5,6,2)
  b('comb:ink',0,44,2.5,3,4,1)
  for(const s of sides){
   // The fins sweep back a little, so they show from every side.
   const f=(r,y)=>[s*(6.3+.94*r),y,.5+.34*r]
   j('fin'+(s+2),...f(0,32),'nib')
   b('silk:skin@fina',...f(1,32),2,9,1,0,0,s*-20);b('silk:skin@finb',...f(3,31),2,8,1,0,0,s*-20)
   j('tip'+(s+2),...f(4,31),'fin'+(s+2))
   b('silk:skin@finc',...f(5,30),2,6,1,0,0,s*-20);b('silk:skin@find',...f(6.5,29),1,4,1,0,0,s*-20)
  }
  // The ink of the script rests in the head.
  for(let i=0;i<=dashes;i++){j('ink'+i,0,18,0);b('ink:jade',0,18,0,i<dashes?3:2,i<dashes?1:2,1)}
  j('arms',0,hip,0,'torso')
  short.forEach((a,i)=>{
   // Neighbors sit at slightly different heights, so no two arms share a face.
   const [x,z]=spot(a),y=hip+[0,.4,-.3][i>>1]
   j('arm'+i,x,y,z,'arms');b('arm:skin@sucker',x,y-1.5,z,3,5,3)
   j('mid'+i,x,y-4,z,'arm'+i);b('arm:skin@suck',x,y-5.75,z,2,5,2)
   j('end'+i,x,y-8,z,'mid'+i);b('arm:skin@curl',x,y-9.5,z,2,4,2)
  })
  long.forEach((a,n)=>{
   const [x,z]=spot(a)
   j('pena'+n,x,hip,z,'arms');b('arm:skin',x,hip-2.25,z,2,6,2)
   j('penb'+n,x,hip-5,z,'pena'+n);b('arm:skin',x,hip-7.25,z,2,6,2)
   j('penc'+n,x,hip-10,z,'penb'+n);b('arm:skin',x,hip-12.25,z,2,6,2)
   j('pend'+n,x,hip-15,z,'penc'+n)
   // The metal has a bone of its own, so that it can twirl.
   j('quill'+n,x,hip-15,z,'pend'+n)
   b('plate:bronze',x,hip-15.5,z,3,1,3);b('gilt:gold@tine',x,hip-17.5,z,3,3,2);b('gilt:gold',x,hip-19.5,z,1,1,1)
   b('drop:jade',x,hip-20.5,z,1,1,1)
  })
 },
 clips:{
  // It treads the air. It looks aside, then lifts a pen, inspects the nib and shakes the ink down.
  idle:[4.8,(q,u,t)=>{
   const wave=k=>sin(TAU*(2*u-k))+sin(TAU*k),calmly=hold(u,0,.08,.92,1)
   const aside=hold(u,.1,.16,.3,.37),look=hold(u,.46,.53,.76,.82),lift=hold(u,.43,.58,.75,.88)
   const shake=ring(t,2.55,3.6,2.2)*lift
   q.move('torso',0,-.8*(1-cos(TAU*2*u)),0)
   q.turn('torso',0,0,1.6*sin(TAU*u)*calmly)
   q.turn('head',-2*look,15*aside-12*look,-4*aside+6*look)
   q.move('pupils',-.95*aside+.95*look,.3*aside-.35*look,0)
   short.forEach((a,i)=>{
    const k=(i>>1)*.13+(i%2)*.06
    q.turn('arm'+i,calm[0]+5*wave(k),a);q.turn('mid'+i,calm[1]+5*wave(k+.1));q.turn('end'+i,calm[2]+10*wave(k+.2))
   })
   pen(q,0,null,0,[3*wave(.1),2*wave(.2),3*wave(.3),3*wave(.4)])
   pen(q,1,[14.5,20,-7.5],lift,[3*wave(.1)*(1-lift),8*shake,14*shake,22*shake])
   q.turn('quill1',0,-200*hold(u,.57,.65,.73,.81))
   for(const s of sides){
    q.turn('fin'+(s+2),0,s*6*wave(.1)*calmly,s*5*wave(0)*calmly)
    q.turn('tip'+(s+2),0,s*8*wave(.28)*calmly,s*6*wave(.2)*calmly)
   }
   q.size('eyes',1,shut(u,.09,4.8)*shut(u,.42,4.8)*shut(u,.86,4.8)*(1+.06*look))
  }],
  // Jet propulsion: the open skirt snaps shut, the squid shoots off nib first and glides while the skirt opens.
  walk:[1.6,(q,u)=>{
   const go=jet(u-.06),lean=jet(u-.02)
   q.move('heart',0,2.4+2.8*jet(u-.12),2.4-5.4*go)
   q.turn('torso',-20-18*lean,0,1.5*sin(TAU*u));q.turn('head',4+4*lean)
   q.turn('arms',-4-12*jet(u-.08))
   skirt(q,()=>[50-45*jet(u),-22+20*jet(u-.05),50-44*jet(u-.1)])
   for(const n of [0,1])pen(q,n,null,0,[-4-26*jet(u-.02),-4+4*jet(u-.06),-26-12*jet(u-.1),-26-6*jet(u-.14),24])
   for(const s of sides){
    const lag=u-.12
    q.turn('fin'+(s+2),0,s*(8-30*jet(u-.03)),s*(8-22*jet(u-.03)+7*sin(TAU*2*u)))
    q.turn('tip'+(s+2),0,s*(4-20*jet(lag)),s*(6-14*jet(lag)+9*sin(TAU*(2*u-.2))))
   }
   q.size('eyes',1,1-.16*lean)
  }],
  // Pen 0 writes two loops, pen 1 adds a wave and a full stop. Then the ink flows back into the nib.
  scribe:[3.2,(q,u,t)=>{
   const first=t=>handover*keys(t,[.45,0],[1.15,1,'io']),second=t=>handover+(total-handover)*keys(t,[1.2,0],[1.7,1,'io'])
   const dot=1.95,length=t<1.2?first(t):second(t),[x,y]=along(length),up=6*hold(t,.1,.5,2.5,3.05)
   const w=[hold(t,.12,.42,1.24,1.66),hold(t,.72,1.05,2.02,2.34)],raise=[hold(t,1.34,1.76,2.45,2.95),hold(t,2.02,2.34,2.47,2.95)]
   q.move('torso',0,up,0)
   // The short arms curl up and clear the paper, the front pair folds under the head.
   const tuck=hold(t,.02,.56,2.42,3.02)
   skirt(q,(i,a)=>{const f=i<2?[-54,-34,-100,-1.1*a]:[28,54,6,0];return f.map((v,k)=>(calm[k]??0)+v*tuck)})
   // A pen touches the paper, or hovers over it by the given offset.
   const over=([x,y],[X,Y,Z],k)=>[x+X*k,y-up+Y*k,curve(x)+Z*k],proudly=k=>[34*k,12*k,14*k,8*k]
   const go=smooth((t-1.7)/.16),tap=hold(t,1.74,1.84,1.88,dot),end=along(total)
   pen(q,0,over(along(first(t)),[0,11,4],smooth((t-1.15)/.18)),w[0],proudly(raise[0]),-.5)
   pen(q,1,t<1.7?over(along(second(t)),[4,4,4],1-smooth((t-1.06)/.14)):over([end[0]+(stop[0]-end[0])*go,end[1]+(stop[1]-end[1])*go],[0,4,4],max(tap,smooth((t-2)/.14))),w[1],proudly(raise[1]),-.5)
   q.turn('quill1',0,-200*raise[1])
   for(let i=0;i<=dashes;i++){
    const s=(i+.5)/dashes*total,[X,Y,angle]=i<dashes?along(s):[...stop,0]
    // The moment when a pen passes this dash.
    let born=dot
    if(i<dashes)for(born=.45;(s>handover?second:first)(born)<s;)born+=.01
    const back=2.45+.02*i,fly=smooth((t-back)/.4),name='ink'+i
    // It changes places only while it is too small to see.
    const grow=t<born?1-smooth(t/.1):t>back+.4?smooth((t-3.05)/.12):keys(t-born,[0,.3],[.08,1.35,'out'],[.2,1])*(1-.5*fly)*(1-smooth((fly-.86)/.12))
    q.size(name,...Array(3).fill(max(.001,grow)))
    if(t<.11||t>3.02)continue
    q.move(name,X*(1-fly),Y-18+(33+up-Y)*fly,curve(X)*(1-fly)-3*fly)
    q.turn(name,0,-atan2(.044*X,1)*deg*(1-fly),angle*(1-fly))
   }
   const busy=hold(t,.3,.5,1.95,2.12),proud=hold(t,2,2.2,2.45,2.7)
   const gaze=x+(stop[0]-x)*go
   q.turn('head',-3*busy+4*proud,-gaze*1.1*busy,6*proud-.3*gaze*busy)
   q.move('pupils',.95*clamp(gaze/12*.5+.5)*2*busy-.95*busy,-.6*busy+.5*clamp((y-base)/10)*busy,0)
   q.size('eyes',1,shut(t/3.2,.05,3.2)*shut(t/3.2,.655,3.2))
   q.firm(.9*max(...w),'pena0','penb0','penc0','pend0','pena1','penb1','penc1','pend1')
  }],
  // The blow throws it back. The arms burst open, the nib whips and everything swings home.
  hit:[.4,(q,u)=>{
   const k=keys(u,[0,0],[.25,1,'out'],[.6,-.32],[.82,.1],[1,0]),late=keys(u,[0,0],[.125,-.3],[.4,1,'out'],[.75,-.25],[1,0])
   q.move('torso',0,1.6*k,3.2*k);q.turn('torso',13*k,0,-4*k)
   q.turn('head',7*late,0,-3*late)
   skirt(q,()=>[calm[0]+36*k,calm[1]+22*late,calm[2]-34*late])
   for(const n of [0,1])pen(q,n,null,0,[26*k,12*late,-16*late,-22*late])
   for(const s of sides){q.turn('fin'+(s+2),0,s*-14*k,s*20*k);q.turn('tip'+(s+2),0,s*-12*late,s*22*late)}
   q.size('eyes',1,1-.88*hold(u,0,.1,.6,.9))
   for(const n in springs)q.firm(.8,n)
  }]
 },
 death:[2.4,'The squid shudders and sinks onto its arms. The heavy nib tips over, pulls the body onto its side and comes to rest on the floor.',(q,u,t)=>{
  const gasp=hold(t,0,.13,.17,.42),shiver=sin(TAU*9*t)*hold(t,.04,.1,.3,.5)
  const roll=keys(t,[.45,0],[.95,-8],[1.08,-8],[1.58,93,'in'],[1.69,86,'out'],[1.82,93,'in'])
  const droop=keys(t,[1.08,0],[1.56,-7],[1.7,15],[1.82,9],[1.94,12.5]),R=spinZ(roll)
  // The body stands on its arms first. Later it lies on its own flank, with the nib set down beside it.
  const lies=smooth(roll/50),fold=smooth((roll-4)/80),slip=1.1*lies,neck=apply(R,[slip,9.5-.6*lies,0])[1]
  const low=max(...[[-6,-1.3],[-7,0],[-8,1],[-8,8],[-7,9],[8,1]].map(p=>-apply(R,[...p,0])[1]),
   ...[[-7.2,8.6],[-2,25.9],[-1.55,28.3],[-.55,30.1]].map(p=>-neck-apply(spinZ(roll+droop),[...p,0])[1]))
  const down=keys(t,[.22,0],[.9,1.08,'in'],[1.08,1]),floorY=low+3*(1-lies),hub=[10*max(0,sin(roll/deg)),hip+1.6*gasp+(floorY-hip)*down,0]
  const pivot=apply(R,[0,-4,0])
  q.move('torso',hub[0]-pivot[0],hub[1]-18-pivot[1],0);q.turn('torso',0,0,roll)
  q.turn('head',0,3*shiver,4*shiver);q.move('nib',slip,-.6*lies,0);q.turn('nib',0,0,droop)
  // Every arm reaches the floor link by link. While the body rolls, the headings close like a hand fan on the
  // far side of the head. Only pen 0 slips past an arm, in the shade under the head.
  const spread=smooth((t-.3)/.5),swing=smooth((t-1.06)/.58)
  const lay=(names,[x,z],y,a,heading,angles,lengths,thick)=>{
   const root=apply(R,[x,y,z]);let high=hub[1]+root[1],up=R,bend=0
   const out=heading>0?270:-90,left=n=>lengths.slice(n).reduce((v,l)=>v+l,0)
   names.forEach((name,n)=>{
    bend+=angles[n]+(n<2?9*gasp:0)
    const p=bend/deg,own=apply(R,[-sin(a/deg)*sin(p),-cos(p),-cos(a/deg)*sin(p)])
    // The first link leaves the head squarely, the others follow the heading. The slope is spread over the links left.
    const h=(a+((n?heading:(heading+out)/2)-a)*swing)/deg
    const c=max(-.35,min(n?.97:.97-.4*lies,(high-thick[n])/lengths[n],1.25*(high-1)/left(n))),s=Math.sqrt(1-c*c),flat=[-sin(h)*s,-c,-cos(h)*s]
    const way=unit(own.map((v,i)=>v+(flat[i]-v)*spread))
    high+=way[1]*lengths[n]
    up=aim(q,name,up,way,n?0:a)
   })
  }
  // Arm 1 comes to rest across the pen below it.
  short.forEach((a,i)=>lay(['arm'+i,'mid'+i,'end'+i],spot(a),[0,.4,-.3][i>>1],a,[-13,-70,190,-77,226,-70][i],calm,[4,4,3.5],[[1.7,1.4,1.55],[4,3.6,3.6],[2.2,1.7,2.15]][i<3?i:0]))
  long.forEach((a,n)=>lay(['pena','penb','penc','pend'].map(k=>k+n),spot(a),0,a,[-61,-99][n],ready,[5,5,5,6],[1.4,1.4,2.05,1.75]))
  q.move('fin1',1.8*fold,0,0);q.turn('fin1',0,76*fold,0);q.turn('tip1',0,8*fold,0)
  q.move('fin3',-.6*fold,0,.8*fold);q.turn('fin3',0,-56*fold,10*gasp+3*fold);q.turn('tip3',0,-34*fold,0)
  q.size('eyes',1,1-.88*max(hold(t,0,.05,.14,.24),.45*smooth((t-.7)/.3),smooth((t-1.5)/.14)))
  for(let i=0;i<=dashes;i++)q.size('ink'+i,.001,.001,.001)
  for(const n in springs)q.firm(n.startsWith('fin')||n==='nib'?.4+.6*smooth((t-1.2)/.3):1,n)
  q.land(smooth((t-.62)/.2))
 }]
}
