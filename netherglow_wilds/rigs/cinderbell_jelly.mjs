// The Cinderbell Jelly: a jellyfish that swims through hot air. Under a netherrack bell hangs a lamp of glowstone, and
// four burning tentacles trail below it.
import {sides,side,wave,smooth,hold,beat,ring} from './kit.mjs'
import {colors,tone,hide,char,crust,map,blaze} from './paints.mjs'
import {mane} from '../paint.mjs'
const {sin,cos,PI,abs}=Math
const skin=crust(hide({base:2.9,seed:6}),char({base:3.4,seed:3}),()=>.1,7)
// Veins of light run down from the crown.
const crown=[
 '............',
 '.....pp.....',
 '..p..yy..p..',
 '...y....y...',
 '....y..y....',
 '.py..ww..yp.',
 '.py..ww..yp.',
 '....y..y....',
 '...y....y...',
 '..p..yy..p..',
 '.....pp.....',
 '............']
const vein=f=>{
 const x=f.wall?f.around%7:0,y=f.y
 if(f.side===5)return f.edge<1?colors.char[2]:tone(mane(),1.2+f.edge*.5+(f.noise(3,2)-.5)*1.6)
 if(f.wall&&(x===3&&y>1&&y<6||(x===2||x===4)&&y===6))return y>4?mane()[4]:colors.stone[2]
 return skin(f)
}
// The hem glows where it is thinnest.
const hem=f=>{const lobe=(f.wall&&f.side%2?f.i:f.k)%4;return f.j===f.H-1&&(lobe===0||lobe===3)?0:f.j>=f.H-2?tone(mane(),3.2+(f.j===f.H-1?1.2:0)+(f.noise(2,1)-.5)):hide({base:2.3,seed:9})(f)}
const corners=[[-4.6,-4.6],[4.6,-4.6],[-4.6,4.6],[4.6,4.6]],arms=corners.map((_,i)=>['a','b','c'].map(n=>'arm_'+i+n)),flaps=['front','back','left','right']
export default {
 id:'cinderbell_jelly',color:'#8f1236',overlay:'#fff07a',size:{width:1.05,height:1.7},view:{span:66,center:16,yaw:.6,pitch:.2},
 story:'It drifts over the lava seas in swarms, so slowly that nobody notices them arrive. Travelers follow the light because it looks like a window. The tentacles only want to know what followed them.',
 words:{hit:'sting',fade:'The tentacles, the hem and the inside of the bell fade'},
 strike:.5,lengths:{idle:4,walk:2.4,run:1.2,attack:1.6,settle:2,sleep:4,wake:1.9,hit:.55,death:2.8},
 notes:{
  attack:'It draws itself together, darts forward and throws all four tentacles ahead of it.',
  settle:'It sinks until the bell sits on the ground like a dome and the tentacles lie spread around it.',
  sleep:'The bell lies on the ground and rises and falls very slowly. The lamp stays lit.',
  wake:'The hem swells, the bell lifts off and pulls the tentacles together below it.',
  death:'It pumps twice, runs out of heat and drops. The bell tips over and the tentacles go limp.'},
 paints:{
  bell:vein,cap:map(skin,{top:crown}),hem,
  lamp:f=>{const n=f.noise(4,2);return tone(colors.stone,1+n*4+(f.edge===0?-.8:.6))},
  cord:char({base:2.4,seed:5}),
  arm_a:blaze(skin,{axis:'y',root:15,from:.5,to:22,seed:3,fray:4}),
  arm_b:blaze(skin,{axis:'y',root:15,from:.5,to:19,seed:8,fray:3}),
  arm_c:blaze(skin,{axis:'y',root:15,from:.5,to:19,seed:12,fray:5}),
  ribbon:f=>(f.j+f.i)%3===2&&f.j>1?0:tone(mane(),4.6-f.j*.35+(f.noise(5,1)-.5))
 },
 ragged:['hem','arm_b','arm_c','ribbon'],
 build(part){
  const body=part('body','root',[0,22,0])
  body(0,17,0,14,8,14,'bell')
  body(0,24.7,0,12,2,12,'cap')
  // The hem opens and closes with every beat.
  for(const [n,x,z,w,d] of [['front',0,-6.6,12,1],['back',0,6.6,12,1],['left',6.6,0,1,12],['right',-6.6,0,1,12]])part(n,'body',[x,17.4,z])(x,14,z,w,4,d,'hem')
  const lamp=part('lamp','body',[0,18,0])
  lamp(0,15,0,2,3,2,'cord')
  lamp(0,10.2,0,5,5,5,'lamp')
  part('ribbon','lamp',[0,10.6,0])(0,5,0,3,6,1,'ribbon')
  corners.forEach(([x,z],i)=>{
   const [a,b,c]=arms[i]
   part(a,'body',[x,17.6,z])(x,11,z,3,7,3,'arm_a')
   part(b,a,[x,11.4,z])(x,5.4,z,3,6,3,'arm_b',{inflate:-.25})
   part(c,b,[x,5.8,z])(x,.4,z,2,6,2,'arm_c')
  })
  body.locator('lamp_fire',[0,14,0])
 },
 hover:.5,fires:['lamp_fire'],pace:{},
 touch:[['arm','body'],['arm','arm'],['front','arm'],['back','arm'],['left','arm'],['right','arm'],['lamp','body'],['ribbon','lamp'],['front','left'],['front','right'],['back','left'],['back','right'],['front','body'],['back','body'],['left','body'],['right','body'],['arm','ribbon'],['arm','lamp'],
  ...['settle','sleep','wake','death','attack'].flatMap(c=>flaps.flatMap(f=>[[f,'lamp',c],[f,'ribbon',c]]).concat([['ribbon','body',c]]))],
 pose(q){motion[q.action](q)}
}
// k above 0 flares the hem, below 0 draws it in.
function flare(q,k){q.turn('front',-26*k);q.turn('back',26*k);q.turn('left',0,0,-26*k);q.turn('right',0,0,26*k)}
// Spread every tentacle outward from the middle, joint by joint.
function spread(q,...list){corners.forEach(([x,z],i)=>arms[i].forEach((b,j)=>q.turn(b,Math.sign(z)*list[j]*.71,0,-Math.sign(x)*list[j]*.71)))}
// A slow wave runs down each tentacle, a little later from one to the next.
const flow=(q,amp,cycles=1)=>arms.forEach((list,i)=>list.forEach((b,j)=>{
 const w=p=>wave(q.u,p-.14*j-.07*i,cycles)-(q.action==='idle'?wave(0,p-.14*j-.07*i):0)
 q.turn(b,amp*(.6+.35*j)*w(0),0,amp*.7*(.6+.35*j)*w(.25))
}))
// One stroke: the hem opens slowly and closes fast, and the bell shoots up.
const stroke=(u,at=0)=>{const p=((u-at)%1+1)%1;return p<.55?smooth(p/.55):1-smooth((p-.55)/.3)}
function stance(q,k=1){spread(q,5*k,-3*k,-3*k)}
function lie(q,k,out=k){
 q.move('body',0,-16.6*k,0)
 spread(q,82*out,6*out,2*out)
 q.move('lamp',0,7*k,0);q.move('ribbon',0,3.4*k,0);q.turn('ribbon',86*k)
 flare(q,1.6*k);for(const f of flaps)q.move(f,0,1.1*k,0)
}
const motion={
 idle(q){
  const u=q.u,s=stroke(u)
  stance(q);flow(q,5)
  q.move('body',.3*wave(u),.55*(1-cos(2*PI*u)),0)
  q.turn('body',1.2*wave(u),0,1.2*wave(u,.25)-1.2)
  flare(q,.75*s)
  q.turn('lamp',3*wave(u,-.1)-3*wave(0,-.1),0,3*wave(u,.15)-3*wave(0,.15));q.turn('ribbon',6*wave(u,-.2)-6*wave(0,-.2))
 },
 walk(q){
  const u=q.u,s=stroke(u)
  stance(q);flow(q,6)
  q.move('body',.5*wave(u),2+1.1*wave(u,.12),.8*wave(u,.1))
  q.turn('body',13+2*wave(u,.2),2*wave(u),1.8*wave(u,.25))
  flare(q,1.1*s-.2);spread(q,6*s,-3*s,-4*s)
  q.turn('lamp',-6+4*wave(u,-.1));q.turn('ribbon',6+7*wave(u,-.2))
  arms.forEach(l=>l.forEach(b=>q.turn(b,5)))
 },
 run(q){
  const u=q.u,s=stroke(u)
  stance(q,.4);flow(q,7)
  q.move('body',0,4+1.2*wave(u,.12),1.2*wave(u,.1))
  q.turn('body',44+3*wave(u,.2),0,2*wave(u,.25))
  flare(q,1.3*s-.35);spread(q,9*s,-4*s,-6*s)
  q.turn('lamp',-16+5*wave(u,-.1));q.turn('ribbon',14+8*wave(u,-.2))
  arms.forEach(l=>l.forEach(b=>q.turn(b,5)))
 },
 attack(q){
  const t=q.t,S=q.strike,coil=q.key([[0,0],[.45,1],[.55,1.05],[S,0,'in']]),lash=q.key([[0,0],[.52,0],[S,1,'in'],[1,.9],[1.6,0]])
  stance(q)
  q.move('body',0,2*coil+1.5*lash,3*coil-4*lash)
  q.turn('body',14*coil-26*lash)
  flare(q,1.2*coil-.4*lash)
  spread(q,16*coil,10*coil,14*coil)
  // The lash runs down to the tips.
  arms.forEach((l,i)=>l.forEach((b,j)=>q.turn(b,(j?1:.8)*q.key([[0,0],[.48+.03*j,0],[S+.03*j,-34,'in'],[1.02+.05*j,-28],[1.5,0]]))))
  q.turn('lamp',-10*coil+10*lash)
 },
 settle(q){
  const t=q.t,k=q.key([[0,0],[.25,-.03],[1.6,1.01],[2,1]]),out=smooth((t-.35)/1.1)
  stance(q,1-out);lie(q,k,out)
  flare(q,.6*hold(t,.1,.4,.6,1))
  q.clear(['body','lamp',...arms.flat()])
 },
 sleep(q){
  const b=(1-cos(2*PI*q.u))/2
  lie(q,1,1)
  arms.forEach((l,i)=>q.turn(l[1],0,2.5*wave(q.u,.1*i)-2.5*wave(0,.1*i)))
  q.clear(['body','lamp',...arms.flat()])
  // The breath lifts the bell off the settled pose, so it comes after the floor has been found.
  q.move('body',0,.9*b,0);flare(q,.5*b)
 },
 wake(q){
  const t=q.t,k=q.key([[0,1],[.4,1],[1.4,-.05],[1.9,0]]),out=1-smooth((t-.45)/1)
  stance(q,1-out);lie(q,k,out)
  flare(q,.7*hold(t,.75,1.05,1.15,1.5)-.4*hold(t,.2,.4,.5,.75))
  q.clear(['body','lamp',...arms.flat()])
 },
 hit(q){
  const k=q.key([[0,0],[.1,1,'out'],[.2,.8],[.55,0]])
  stance(q)
  q.move('body',0,1.2*k,2.4*k);q.turn('body',-15*k,0,-6*k)
  flare(q,-.35*k);spread(q,-3*k,14*k,16*k);q.turn('lamp',14*k)
 },
 death(q){
  const t=q.t,pump=beat(t,.25,.2)+.8*beat(t,.68,.2),fall=q.key([[0,0],[.75,0],[1.25,1,'in']]),tip=q.key([[0,0],[1.25,0],[1.8,1]]),out=smooth((t-.95)/.5),knock=ring(t,1.25,2.6,6)
  stance(q,1-out)
  q.move('body',0,2.2*pump,0)
  flare(q,1.1*pump+1.3*out)
  q.turn('body',0,8*out,-7*pump*(t<.5?1:-1)-9*tip+2*knock)
  spread(q,74*out,10*out,4*out)
  q.move('lamp',0,6.6*out,0);q.move('ribbon',0,3*out,0);q.turn('ribbon',80*out)
  for(const f of flaps)q.move(f,0,1*out,0)
  // The tentacles on the low side slide up along the bell, those on the high side hang down to the ground.
  corners.forEach(([x],i)=>{q.turn(arms[i][0],0,0,x<0?9*tip:0)})
  q.rest(['body','lamp',...arms.flat()],fall)
 }
}
