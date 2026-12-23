import {sculpt} from './kit.mjs'
import {wave,ramp,fade,pulse,key,ring,land} from './curves.mjs'

// Calm yellow above and cream below. A few large orange spots wrap around the corners, and no grain breaks the
// skin up: the steps of the ball give it enough edges.
const spots=[[0,21,-.4,3],[7.4,16.4,1.6,3.5],[4.6,19.8,5.4,2.6],[0,14.6,9.4,3.6]]
const coat=({x,y,z,n,normal})=>{
 const up=normal[1]>.7,soft=n>.5?1:n<-.6?-1:0
 if(y+.7*n<11.4+.04*Math.abs(z))return ['sand',4+soft,'flat']
 if(spots.some(([a,b,c,r])=>Math.hypot(Math.abs(x)-a,y-b,z-c)+.5*n<r))return ['bronze',(up?2:3)+Math.min(0,soft),'flat']
 return ['gold',(up?2:3)+soft,'flat']
}
// Brass lit from above, dark on the walls that look into the eye.
const rim=({side,y,n})=>['bronze',side==='front'?(y>17.6?4:3)-(y<13.5):side==='top'?2+(n>.3):side==='bottom'?2:3,'flat']
// Fins are soft: coral skin over darker rays.
const web=({j,side})=>side==='left'||side==='right'?[j%2?'coral':'blush',2,'hide']:['coral',3,'hide']
// Rows of spines: name, clock around the body, place along it, and the seats in the row.
const rows=[['t1',0,-3,[-3,0,3]],['t2',0,1.1,[-3,3]],['b1',180,-3,[-2.6,2.6]],['b2',180,.8,[-2.6,0,2.6]],
 ['l1',-90,-2.6,[-2.4]],['l2',-90,1.4,[-2.4,2.6]],['r1',90,-2.6,[2.4]],['r2',90,1.4,[2.4,-2.6]]]
export const model=sculpt({id:'porthole_puffer',action:'puff',
 story:'A round pufferfish keeps watch through a pair of brass portholes with a short chain on one rim. When something startles it, it gulps itself into a ball and all its spines stand up.',
 span:36,center:15,size:[.9,1.4],color:'#ffdb37',yaw:.5,pitch:.16,
 paints:{coat,web,rim,lip:['rose',3,'hide'],maw:['rose',0,'flat'],tooth:['pearl',4,'cast'],brass:['bronze',3,'cast'],rivet:['bronze',5,'flat'],link:['bronze',4,'cast'],lid:({j})=>['gold',j<2?2:1,'flat'],brow:['coral',2,'hide'],enamel:['reef',3,'cast'],quill:['pearl',3,'cast'],tip:['pearl',5,'flat']},
 inks:{u:['umber',0],e:['shine',0]}},
({bone,box,within,eyes,sides,tag})=>{
 // Five crossed boxes round the body off to a stepped ball.
 bone('trunk',[0,14,0])
 box('coat',[0,14.2,0],[14,7,8])
 box('coat',[0,14,.5],[8,13,8])
 box('coat',[0,14.1,-.1],[12,10,9])
 box('coat',[0,14.05,0],[10,12,10])
 box('coat',[0,14.2,.3],[9,9,13])
 // A spine is a flat base and a thin tip. Each row shares one hinge, so it can stand up as a crown.
 for(const [name,clock,z,seats] of rows){
  const a=clock*Math.PI/180,flank=clock===90||clock===-90,far=flank?7:6.4
  const at=(side,up)=>[up*Math.sin(a)+side*Math.cos(a),14+up*Math.cos(a)-side*Math.sin(a),z]
  bone('quill_'+name,at(0,far),'trunk')
  for(const side of seats)within(at(side,far),{roll:-clock,yaw:side*6},()=>{
   box('quill',[0,.15,.8],[2,1,2],{inflate:-.1})
   box('tip',[0,.45,2.4],[1,1,2],{inflate:-.05})
  })
 }
 bone('dorsal',[0,20,2.4],'trunk')
 box('web',[0,21.4,3.6],[1,4,3],{pitch:-28,inflate:.12})
 box('web',[0,20.6,5.7],[1,3,3],{pitch:-48,inflate:-.13})
 bone('tail',[0,14,6.2],'trunk')
 box('coat',[0,14.2,7.3],[5,5,3],{inflate:.1})
 box('coat',[0,14.2,9.2],[3,3,3])
 bone('tail_tip',[0,14.2,10.2],'tail')
 box('web',[0,14.2,11.4],[1,4,3],{inflate:.25})
 box('web',[0,16.5,12.2],[1,3,4],{pitch:-32})
 box('web',[0,11.9,12.2],[1,3,4],{pitch:32})
 for(const s of sides){
  bone('fin_'+tag(s),[s*6.5,13.1,-.6],'trunk')
  within([s*6.5,13.1,-.6],{yaw:s*34,roll:s*8},()=>{
   box('web',[s*1.2,0,0],[3,3,1],{inflate:.25})
   box('web',[s*3.4,.2,0],[2,5,1])
  })
 }
 // The face rides on its own plate, so the cheeks can bulge before the body does.
 bone('head',[0,14,-2],'trunk')
 box('coat',[0,15.2,-4.6],[11,9,5])
 box('coat',[0,11.05,-5.5],[7,4,4])
 for(const s of sides){
  bone('brow_'+tag(s),[s*3.4,19.6,-6.4],'head')
  box('brow',[s*3.4,19.9,-6.6],[4,1,2],{roll:-s*5})
 }
 // Each eye is a white plate on a painted lid, so a shut eye leaves a lash line.
 for(const s of sides)box('lid',[s*3.6,15.8,-6.75],[5,5,1],{quiet:true,inflate:.18,art:{front:['.....','.....','u...u','.uuu.','.....']}})
 eyes([3.6,15.8,-7.5],'head',{w:5,h:5,rows:['WWWWW','WWWWW','WWWWW','WWWWW','eeeee'],inflate:-.1})
 for(const s of sides){
  bone('gaze_'+tag(s),[s*3.6,15.8,-7.6],'blink_'+tag(s))
  box('ink',[s*3.3,15.7,-7.6],[3,3,1],{quiet:true,art:{front:s<0?['WKK','KKK','KKk']:['KKW','KKK','kKK']}})
 }
 // Two porthole rims of eight straight segments, with a rivet on every slanted one.
 bone('goggles',[0,15.8,-6.8],'head')
 for(const s of sides)for(let i=0;i<8;i++){
  const a=i*Math.PI/4,x=s*3.6+3*Math.sin(a),y=15.8+3*Math.cos(a)
  box('rim',[x,y,i%2?-7.3:-7.6],[3,1,2],{roll:-45*i})
  if(i%2)box('rivet',[x,y,-8.25],[1,1,1],{inflate:-.1})
 }
 bone('chain',[6.2,13.2,-8.2],'goggles')
 box('link',[6.2,12.2,-8.5],[1,2,1],{inflate:-.1})
 box('brass',[6.2,10.7,-8.5],[1,2,1],{yaw:45,inflate:-.15})
 bone('chain_end',[6.2,9.9,-8.5],'chain')
 box('link',[6.2,9.2,-8.5],[1,2,1],{inflate:-.1})
 box('enamel',[6.2,7.7,-8.5],[2,2,1],{inflate:.15})
 // Pouting lips around one beak tooth.
 bone('mouth',[0,10.6,-7],'head')
 box('maw',[0,10.4,-7.5],[3,2,1],{inflate:-.2})
 box('lip',[0,11.5,-8],[4,1,2])
 for(const s of sides)box('lip',[s*2.2,10.6,-7.6],[1,2,2],{roll:s*14})
 box('tooth',[0,10.7,-8],[2,1,1],{inflate:-.1})
 bone('jaw',[0,9.8,-6.8],'mouth')
 box('lip',[0,9.3,-7.9],[3,1,2],{inflate:.1})
})
export const loose={chain:{hz:2.4,damp:.4,swing:.5,hang:.5,limit:24},chain_end:{hz:2.8,damp:.45,swing:.4,limit:20},tail_tip:{hz:3.3,damp:.35,limit:24}}
export const floats=true

// Raise the rows of spines: 0 lies flat on the skin, 1 stands straight out. `up` maps the place in the row order to that.
const bristle=(q,up)=>rows.forEach(([name,clock],i)=>{
 const v=up(name[1]==='1'?0:1,i),turn=84*v
 if(clock===90||clock===-90)q.turn('quill_'+name,0,Math.sign(clock)*turn)
 else q.turn('quill_'+name,clock?turn:-turn)
 q.size('quill_'+name,1+.15*v,1+.15*v,1+.45*v)
})
const gaze=(q,x,y=0,cross=0)=>{q.move('gaze_l',x+cross,y,0);q.move('gaze_r',x-cross,y,0)}
// Shut eyes slip behind the painted lid.
const close=(q,k)=>{q.shut(k);for(const n of ['blink_l','blink_r'])q.move(n,0,0,.8*ramp(k,.7,1))}
// Worry pulls the outer ends of the brows down.
const worry=(q,k)=>{for(const [n,s] of [['brow_l',-1],['brow_r',1]])q.turn(n,0,0,-s*14*k),q.move(n,0,.5*k,0)}
const blink=(q,t,...at)=>{for(const m of at)close(q,ramp(t,m,m+.08)-ramp(t,m+.1,m+.2))}
const open=(q,k)=>{q.move('jaw',0,-.9*k,0);q.turn('jaw',-10*k)}
const flap=(q,k,row=0)=>{q.turn('fin_l',row,k,0);q.turn('fin_r',row,-k,0)}
export const acts={
 // It hangs in the water, looks to both sides, gulps once and lets the spines ripple.
 idle:[4,(q,t,u)=>{
  const drift=wave(u),gulp=pulse(u,.62,.67,.7,.8),busy=.45+.55*pulse(u,.08,.16,.4,.5)+.4*pulse(u,.6,.66,.76,.86)
  q.move('body',0,.7*wave(u-.1),.3*wave(u+.2))
  q.turn('trunk',1.6*drift,key(u,[0,0],[.14,0],[.24,7],[.4,7],[.5,-6],[.6,-6],[.72,0],[1,0]),1.6*wave(u+.3))
  gaze(q,key(u,[0,0],[.1,0],[.14,-.7],[.4,-.7],[.45,.7],[.6,.7],[.65,0],[1,0]),key(u,[0,0],[.42,.1],[.47,-.5],[.58,-.5],[.64,0],[1,0]))
  q.size('head',1+.045*gulp+.008*wave(2*u))
  q.size('trunk',1+.012*wave(2*u)+.03*pulse(u,.66,.72,.76,.9))
  open(q,pulse(u,.56,.61,.63,.67))
  bristle(q,i=>.16*pulse(u,.7+.03*i,.74+.03*i,.76+.03*i,.88))
  flap(q,busy*24*wave(10*u),busy*8*wave(10*u+.25))
  q.turn('tail',0,7*wave(4*u),0)
  q.turn('dorsal',4*wave(2*u))
  blink(q,t,.4,1.75,3.45)
 }],
 // The tail does the work, the side fins row and the ball rolls a little with every beat.
 walk:[1,(q,t,u)=>{
  q.move('body',.35*wave(2*u+.25),.35*wave(2*u),0)
  q.turn('trunk',2+1.4*wave(2*u+.1),-5*wave(2*u),3.5*wave(2*u+.15))
  q.turn('tail',0,24*wave(2*u-.14),0)
  q.turn('tail_tip',0,18*wave(2*u-.3),0)
  flap(q,10+26*wave(2*u+.2),18*wave(2*u-.05))
  q.turn('dorsal',-6,0,5*wave(2*u))
  gaze(q,.3*wave(u),0)
  open(q,.35+.3*wave(2*u))
 }],
 // Two gulps, then the ball, a cross-eyed hold and a long leaking breath that pushes it backwards.
 puff:[2.4,(q,t)=>{
  const size=key(t,[0,1],[.1,.97],[.24,1.06],[.34,1.04],[.48,1.13],[.58,1.09],[.74,1.38],[.88,1.27],[1.02,1.32],[1.44,1.3],[1.62,1.22],[1.76,1.2],[1.92,1.08],[2.02,1.07],[2.2,.97],[2.4,1])
  const leak=pulse(t,1.46,1.58,1.95,2.2),hold=pulse(t,.64,.76,1.4,1.55),tremble=hold*wave(4*t)
  q.size('trunk',size)
  q.move('body',0,key(t,[0,0],[.12,-.5],[.74,2.6],[.95,2],[1.44,2.3],[2.05,.6],[2.4,0]),key(t,[0,0],[.5,-.6],[.74,.6],[1.44,.2],[2,4.6],[2.12,4.4],[2.4,0]))
  q.turn('trunk',key(t,[0,0],[.12,-5],[.26,6],[.36,1],[.5,8],[.6,2],[.76,-6],[.92,2],[1.44,0],[1.7,8],[2.1,4],[2.4,0]),7*leak*wave(2.6*(t-1.46)),1.6*tremble+10*leak*wave(3*(t-1.46)))
  const gulp=pulse(t,.12,.22,.26,.36)+pulse(t,.36,.46,.5,.6)
  q.size('head',1+.05*gulp)
  open(q,pulse(t,.04,.12,.14,.22)+pulse(t,.3,.37,.39,.46)+1.2*leak*(.8+.2*wave(3.5*t)))
  bristle(q,i=>key(t,[0,0],[.56+.03*i,.05],[.7+.03*i,1.1],[.82+.03*i,.93],[.92,1],[1.5+.12*i,1],[2.02+.12*i,-.02],[2.4,0])+.05*tremble*(i?1:-1))
  gaze(q,0,.4*pulse(t,.1,.2,.5,.62)-.35*hold,.65*hold)
  worry(q,hold)
  flap(q,20*wave(3.5*t)*(1-hold)*pulse(t,0,.1,2.2,2.4)+26*hold+8*tremble,-12*hold)
  q.turn('tail',0,16*leak*wave(3.4*t)+5*tremble,0)
  close(q,.45*pulse(t,.6,.68,.74,.84)+.35*leak)
 }],
 hit:[.4,(q,t,u)=>{
  const jolt=key(u,[0,0],[.2,1],[.5,.4],[1,0])
  q.move('body',0,.9*jolt,3*jolt)
  q.turn('trunk',13*jolt,-8*jolt+3*ring(t,3.5,8),-9*jolt)
  q.size('trunk',1+.06*jolt,1-.05*jolt,1-.09*jolt)
  bristle(q,i=>.55*key(u,[0,0],[.25+.05*i,1],[.55,.7],[1,0]))
  q.turn('tail',0,26*jolt)
  flap(q,-34*jolt)
  open(q,jolt)
  close(q,pulse(u,0,.12,.6,.9))
 }],
 // Two sputters let the air out, it rolls belly up and sinks onto its back.
 death:[2.4,(q,t,u)=>{
  const roll=ramp(u,.3,.68),sink=land(u,.4,.78,.92),flat=ramp(u,.66,.84)
  const size=key(u,[0,1],[.06,1.13],[.12,1.02],[.16,1.04],[.24,1.12],[.32,.95],[.6,.93],[1,.93])
  q.size('trunk',size)
  q.size('trunk',1+.05*flat,1-.12*flat,1+.04*flat)
  q.move('body',.8*wave(2.5*u)*fade(u,.4,.7),1.6*pulse(u,0,.2,.3,.5)-8*sink,key(u,[0,0],[.06,0],[.13,2],[.24,1.6],[.34,3.6],[.7,2.4],[1,2.2]))
  q.turn('trunk',key(u,[0,0],[.12,12],[.2,4],[.32,14],[.6,8],[.84,0],[1,0]),14*wave(3*u)*fade(u,.2,.5),-170*roll-6*wave(2.2*(u-.78))*pulse(u,.76,.82,.86,1))
  bristle(q,i=>.5*pulse(u,.02,.08,.1,.16)+.45*pulse(u,.18,.24,.26,.34))
  open(q,pulse(u,.06,.1,.13,.17)+pulse(u,.24,.28,.36,.44)+.5*ramp(u,.7,.8))
  // The back fin and the spines under the ball give way, so that the ball itself lies on the floor.
  q.turn('dorsal',0,0,-86*ramp(u,.46,.7))
  for(const n of ['quill_t1','quill_t2'])q.size(n,1,1-.6*ramp(u,.6,.76),1)
  for(const n of ['brow_l','brow_r'])q.move(n,0,-.7*ramp(u,.5,.7),0)
  // The chain keeps hanging down while the rim turns over.
  q.turn('chain',0,0,146*ramp(u,.33,.72))
  flap(q,26*wave(8*u)*fade(u,.2,.45)-20*flat)
  q.turn('tail',0,20*wave(4*u)*fade(u,.3,.6)+16*flat,0)
  gaze(q,0,.6*ramp(u,.3,.45))
  close(q,.5*pulse(u,.04,.1,.14,.2)+ramp(u,.5,.62))
 },{pin:.76,summary:'The death clip lets the air out in two sputters, rolls the puffer belly up and lets it sink onto its back with the spines folded flat.'}]
}
