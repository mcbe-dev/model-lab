// The Pharaoh Colossus: a golem of packed desert sand behind a cracked golden death mask. Two small pyramids
// ride on its shoulders, a cursed sun burns in its chest and a fan of feathers unfolds behind it.
import {sides,side,key,wave,smooth,hold,beat,ring,step} from './kit.mjs'
import {mul,rotation,euler} from './matrix.mjs'
import {colors,ramp,patch,tone,plate,pleat,beads,glow,stripes,mural,on,relief} from './paints.mjs'
const {gold,lapis,turq,dark,linen,red,light,blaze}=colors
// Packed sand in close tones: broad soft patches and long level waves without a single dark line.
const fine=ramp('6e4a2c 8f6a40 b18c55 c6a164 d5b273 e1c384 edd59c f9eabd')
const sandy=(base,{seed=2,gap=7,streak=0,mote=4,...light}={})=>f=>{
 const run=f.wall?f.side%2?f.wx:f.wz+37:f.wx,sway=1.7*sin(run/6+seed)+.8*sin(run/2.7+seed*2)
 const band=(((f.wall?f.wy:f.wz)+sway)%(2*gap)+2*gap)%(2*gap)<gap?.45:-.35
 const slip=streak&&f.wall&&patch(run,0,seed+5,2)<streak&&f.y>f.h*(.3+.4*patch(run,3,seed,2))?-.8:0
 return tone(fine,base+band*(f.h>5?1:.5)+slip+relief(f,{rim:1.3,foot:1,edge:.5,top:.2,under:1.4,...light})+(f.noise(seed,mote)>.74?.6:0))
}
const bands=[plate(lapis,{base:2.4,seed:6}),plate(gold,{base:3,seed:6})]
const beaten=plate(gold,{base:2.8,seed:11}),stone=sandy(4.1)
const inks={k:dark[1],K:dark[2],b:lapis[1],B:lapis[3],g:gold[1],w:gold[0],G:gold[5],L:light[3],W:light[5],t:light[0],l:light[1],n:dark[0],d:fine[1],D:fine[0],c:blaze[1],C:blaze[2],o:blaze[3]}
// The mask looks down with a stern brow. A crack runs from the headband past the nose to the corner that broke away.
const face=[
 '................',
 '....K...........',
 '....KG..........',
 'BBB..KG......BBB',
 '.BBBBKG...BBBBB.',
 '.kkkkkK...kkkkk.',
 'kkkkkkK..kkkkkkk',
 'kkkkkkK..kkkkkkk',
 '.kkkkK....kkkkk.',
 '.....K.gg....kk.',
 '.......gg...kk..',
 '......gwwg..k...',
 '................',
 '........wwwwww..',
 '........gGGGG...',
 '................',
 '..........gg....']
// Sand behind the lost corner: a deep shadow under the edge and half a mouth that glows from within.
const bare=[
 'KKKKKKKK','KDDDDDDK','KDd..ddD','KD.....D','KDd...dD','KDDDDDDD','KDccCCoC','KDDDDDDD','KDd...dD','KDd...dD']
export default {
 id:'pharaoh_colossus',boss:true,color:'#d4b072',size:{width:2.4,height:4.4},view:{span:104,center:31,yaw:.5,pitch:.2},
 story:'A guardian of packed desert sand raised to keep the pyramid of a forgotten king. A cursed sun burns in its chest, and when the tomb is opened it calls the old gods of chaos to its side.',
 sinks:true,strike:.5,lengths:{idle:4,walk:1.6,attack:2,summon:3.2,hit:.5,death:4},
 notes:{
  attack:'Both fists go up behind the mask and come down together, and the floor in front bursts into chunks of sand.',
  summon:'It gathers the sun at its chest, then throws its arms wide while the feathers open into a full sunburst and the minions rise at 1.6 seconds.',
  death:'The legs crumble, the arms break off and the golem sinks into its own dune, with the gold mask on top and one hand still reaching out.'},
 paints:{
  sand:stone,loose:sandy(3,{seed:8,gap:5,streak:.35}),finger:f=>f.side===5?tone(fine,3-(f.y>1)):sandy(4.3,{seed:4,gap:4})(f),gold:beaten,headband:plate(gold,{base:3.6,seed:15,mottle:.8}),heap:on({top:sandy(3.7,{seed:5,gap:9,rim:0}),rest:sandy(4.6,{seed:5,gap:9,rim:0,foot:0,edge:0})}),grain:sandy(4.6,{gap:20,mote:2}),
  chest:mural(stone,inks,{x:-14,y:46,rows:[
   '............................',
   '....c..................c....',
   '.....cd..............dc.....',
   '......cC............Cc......',
   '.......dCo........oCd.......',
   '............................',
   '............................',
   '.......dCo........oCd.......',
   '.....cCd............dCc.....',
   '....c..................c....']}),
  tier:sandy(4.5,{seed:3,gap:20}),
  cap:plate(gold,{base:3.4,seed:5}),
  mask:mural(plate(gold,{base:3.3,seed:7,mottle:.35}),inks,{x:-8,y:69,rows:face}),
  bare:mural(sandy(2.4,{seed:8,gap:5}),inks,{x:-7,y:61,rows:bare}),
  lapis:plate(lapis,{base:2.6,seed:4}),turq:plate(turq,{base:3,seed:4}),
  nemes:on({top:stripes([plate(gold,{base:3.2,seed:6}),plate(lapis,{base:2.4,seed:6})],{wide:3,axis:'wx',offset:1}),rest:stripes(bands,{wide:2})}),
  lappet:f=>f.wall&&f.y>f.h-3?beaten(f):stripes(bands,{wide:2})(f),
  collar:on({top:plate(gold,{base:2.8,seed:9,mottle:.5}),rest:beads([[gold,3.4],[turq,3],[turq,2.4],[gold,2.6],[lapis,2.6]])}),
  bracer:f=>f.wall&&(f.y===2||f.y===3)?tone(lapis,2.6+(f.around%4===0?1.4:0)):beaten(f),
  belt:f=>f.wall&&f.y===1?tone(f.around%6<2?turq:lapis,3):beaten(f),
  kilt:pleat(linen,plate(gold,{base:2.6}),{base:3.4}),
  hollow:f=>tone(dark,1+(f.noise(3)>.6?1:0)),
  // A bright slit in a turquoise glow with a dark rim. The inner corner is cut off, so the gaze stays stern.
  eye:f=>inks[f.side===1?['tlltnn','tLWWlt','ntlltn'][f.y][f.wx>0?5-f.i:f.i]:f.side===3&&f.edge?'l':'t'],
  sun:glow(blaze,{base:2,power:3}),
  feather:f=>f.wall?tone(f.wy<39?turq:lapis,2.4+(f.X<1?1.2:0)+(f.y%3===2?-.9:f.y%3===0?.6:0)):tone(gold,3),
  beard:f=>f.wall?tone(f.y%2?lapis:gold,2.6+relief(f,{foot:0})):beaten(f)
 },
 build(part){
  const body=part('body','root',[0,26,1])
  body(0,22.5,1.5,24,6,11,'loose')
  body(0,28,1,26,4,15,'belt')
  body(0,26,-7,9,7,2,'gold')
  body(0,27.5,-7.8,5,4,1,'lapis')
  const apron=part('apron','body',[0,27,-7])
  apron(0,13,-7.3,9,14,1,'kilt')
  const cloth=part('cloth','body',[0,28,9])
  cloth(0,14,9,16,14,1,'kilt')
  const chest=part('chest','body',[0,31,1])
  chest(0,29,1.5,17,8,10,'loose')
  chest(0,34.5,1.5,22,4,13,'sand')
  chest(0,37,0,28,14,17,'chest')
  chest(0,50,1,16,6,11,'loose')
  chest(0,50,0,12,9,8,'loose')
  chest(0,47,-9.2,24,5,2,'collar')
  chest(0,47.5,9,24,5,2,'collar')
  chest(0,49,11.5,12,7,4,'gold')
  chest(0,48,13.4,4,7,1,'lapis')
  for(const s of sides)chest(s*10,50.4,0,8,2,17,'collar')
  const sun=part('sun','chest',[0,41,-9])
  sun(0,36,-8.9,10,10,1,'hollow')
  sun.hoop(0,41,-9.6,5.2,8,3,2,'gold')
  part('core','sun',[0,41,-9.5])(0,38,-9.5,6,6,1,'sun')
  // The ring sits on its bracket. Only the star inside it turns.
  const halo=part('halo','chest',[0,66,10])
  halo.hoop(0,66,10,13,12,3,2,'gold')
  halo(0,54,11.5,2,24,1,'gold')
  halo(0,63,11.9,6,6,1,'gold')
  const flare=part('flare','halo',[0,66,10.4])
  flare(0,59,10.4,14,14,1,'sun')
  flare(0,59,10.7,14,14,1,'sun',{turn:[0,0,45]})
  for(const s of sides){
   const n=side(s)
   for(let i=0;i<5;i++){
    const f=part('feather_'+i+'_'+n,'chest',[s*4,55,11.4+i*.6])
    f(s*4,33+i,11.4+i*.6,5,21-i,1,'feather')
    f(s*4,51,11.4+i*.6,3,5,1,'gold')
   }
   const shoulder=part('shoulder_'+n,'chest',[s*13,47,0]),tilt=[0,0,s*10],about=[s*19,50,0]
   shoulder(s*17,42,0,9,9,11,'loose')
   shoulder(s*20,50,0,16,3,16,'tier',{turn:tilt,about})
   shoulder(s*20,53,0,12,3,12,'tier',{turn:tilt,about})
   shoulder(s*20,56,0,8,3,8,'tier',{turn:tilt,about})
   shoulder(s*20,59,0,4,3,4,'cap',{turn:tilt,about})
   const arm=part('arm_'+n,'shoulder_'+n,[s*20.5,45,0])
   arm(s*20.5,33,0,9,13,10,'sand')
   const fore=part('forearm_'+n,'arm_'+n,[s*21.5,34,0])
   fore(s*21.5,20,-1,14,13,14,'sand')
   fore(s*21.5,31,-.5,10,4,10,'loose')
   fore(s*21.5,24,-1,16,6,16,'bracer')
   const hand=part('hand_'+n,'forearm_'+n,[s*21.5,20,-1])
   hand(s*21.5,11,-1,15,10,12,'sand')
   hand.locator('fist_dust_'+n,[s*21.5,10,-3])
   // Three fingers and a thumb, rolled into a fist. They open for the summon and for the last grasp.
   for(const t of [-1,0,1])part('finger_'+(t*s+1)+'_'+n,'hand_'+n,[s*21.5+t*4.9,11,-7])(s*21.5+t*4.9,9.8,-8.6,4,8,4,'finger')
   part('thumb_'+n,'hand_'+n,[s*15,17.5,-3])(s*14,11.5,-4.4,3,7,6,'finger')
   const thigh=part('thigh_'+n,'body',[s*8,23,1])
   thigh(s*8.5,13,1,10,11,11,'sand')
   const shin=part('shin_'+n,'thigh_'+n,[s*9,13.5,.2])
   shin(s*9,4.5,.5,10,10,10,'sand')
   shin(s*9,11,-5,7,5,3,'gold')
   const foot=part('foot_'+n,'shin_'+n,[s*9,5,1])
   foot(s*9,.2,-1,12,4,15,'sand')
   foot(s*9,2,.6,9,3,9,'loose')
   foot(s*9,3.6,.5,12,3,12,'gold')
   for(const t of [-1,0,1])foot(s*9+t*4,.2,-9,3,2,3,'sand')
   const skirt=part('skirt_'+n,'body',[s*13.5,29,1])
   skirt(s*13.6,18,1.5,1,11,13,'kilt')
  }
  const head=part('head','chest',[0,54,-3])
  head(0,54,-4,14,15,10,'bare')
  head(4,53,-10,8,17,3,'mask')
  head(-4,61,-10,8,9,3,'mask')
  head(-1.5,58,-10,3,3,3,'mask')
  head(-7,59,-10,2,2,3,'mask')
  head(0,59,-11.8,2,6,2,'gold')
  head(0,69,-4.3,19,4,14,'nemes')
  head(0,68.7,-11,18,2,2,'headband')
  head(0,54,2.5,16,16,4,'nemes')
  const eyes=part('eyes','head',[0,63,-11])
  for(const s of sides){
   eyes(s*5,61,-11.4,6,3,1,'eye')
   head(s*9.6,55,-4,3,15,10,'nemes',{turn:[0,0,-s*7]})
   // The right front fold of the head cloth broke off with the corner of the mask.
   if(s>0)head(9.4,48,-10,4,11,3,'lappet')
  }
  head(0,49,4.4,5,7,3,'nemes')
  head(0,70,-12,2,6,2,'gold')
  head(0,73,-12.7,4,3,1,'turq')
  head(0,75.5,-12.8,2,2,3,'gold')
  const beard=part('beard','head',[1,54,-10])
  beard(1,46,-10.5,3,9,3,'beard')
  // Loose sand waits inside the hips until a clip throws it.
  list('chunk',12).forEach((name,i)=>part(name,'root',[0,24,1])(0,24-[2,1.5,1][i%3],1,[4,3,2][i%3],[4,3,2][i%3],[4,3,2][i%3],'grain'))
  // The dune waits inside the chest.
  let bone
  dune.forEach((h,i)=>h.wide.forEach((w,k)=>(k?bone:bone=part('fx_heap_'+i,'root',[0,44,0]))(0,39.5,k?3.5:-4,w,9,k?7:8,'heap')))
  list('grain',4).forEach((name,i)=>part(name,'root',[0,24,1])(0,23.5,1,1+i%2,1+i%2,1+i%2,'grain'))
 },
 legs:Object.fromEntries(sides.map(s=>[side(s),{hip:'thigh_'+side(s),knee:'shin_'+side(s),foot:'foot_'+side(s)}])),
 arms:Object.fromEntries(sides.map(s=>[side(s)+'_hand',{hip:'arm_'+side(s),knee:'forearm_'+side(s),foot:'hand_'+side(s),pole:[s*.5,.2,1]}])),
 follow:[
  {bone:sides.flatMap(s=>[0,1,2,3,4].map(i=>'feather_'+i+'_'+side(s))),hz:1.8,damp:.4,limit:10},
  {bone:'halo',hz:1.5,damp:.35,limit:4.5},
  {bone:['apron','cloth','skirt_left','skirt_right'],hz:1.7,damp:.3,limit:26},
  {bone:'beard',hz:2.6,damp:.3,limit:14}],
 pace:{distance:20/.64,most:2.6},
 touch:[['eyes','head'],['skirt','shin'],['beard','sun'],['beard','chest'],['head','shoulder'],['feather','feather'],['feather','halo'],['feather','chest'],['apron','thigh'],['cloth','thigh'],['skirt','thigh'],
  // Sand gives way as he crumbles.
  ['shoulder_right','arm_right','death'],['shoulder_right','forearm_right','death'],['arm_right','forearm_right','death'],['thumb_right','forearm_right','death'],['chest','shoulder_right','death'],['flare','head','death']],
 drops:['halo'],
 pose(q){
  stance(q)
  motion[q.action](q)
  if(q.action!=='death')q.level('head',[2+q.look[0],q.look[1],q.look[2]],.8)
 }
}
const at=(name,s)=>name+'_'+side(s)
// The golem stands hunched, elbows out and fists ahead of its knees.
function stance(q){
 q.look=[0,0,0]
 q.turn('chest',9)
 for(const s of sides){
  q.turn(at('arm',s),2,0,-s*9)
  q.turn(at('forearm',s),-26,0,s*5)
  q.turn(at('hand',s),8)
  for(let i=0;i<5;i++)q.turn(at('feather_'+i,s),0,0,-s*(3+i*2.5))
 }
}
// Chunks of sand that fly up from a point and fall back.
function burst(q,names,t0,[x,y,z],{speed=34,rise=46,spread=360,from=0,out=0}={}){
 names.forEach((name,i)=>{
  const t=q.t-t0-(i%3)*.02
  if(t<=0||t>.75)return
  const a=(from+spread*(i+.5)/names.length)*Math.PI/180,k=.65+.35*((i*7)%5)/4,own=[0,24,1]
  q.move(name,x-own[0]+Math.sin(a)*(out+speed*k*t),max(1.5,y+rise*(1.25-.5*k)*t-95*t*t)-own[1],z-own[2]-Math.cos(a)*(out+speed*k*t))
  q.turn(name,300*t*k,0,240*t)
  q.grow(name,smooth(t/.06)*(1-smooth((t-.5)/.25)))
 })
}
const {max,min,sin,cos,PI}=Math
// The dune: two rings of sand faces that lean outward like a low cone. Every face narrows toward the top.
// a: compass angle, r and y: outer edge, in and up: inner edge, at: when it starts to rise.
const slab=(wide,a,r,y,inner,up,at)=>{
 const tilt=Math.atan2(up-y,r-inner),k=4.5,out=(r+inner)/2-sin(tilt)*k,b=a*PI/180
 return {wide,at,spot:[sin(b)*out*1.06,(y+up)/2-cos(tilt)*k,-cos(b)*out*.94],turn:euler(mul(rotation([0,-a,0]),rotation([tilt*180/PI,0,0])))}
}
const dune=[
 ...[0,46,90,133,181,226,270,315].map((a,i)=>slab([22,16],a,27+[0,1.5,.5,1,-.5][i%5],-.6,14.5,7.4+[0,.8,-.4,.5][i%4],.78+.08*((i*5)%8))),
 ...[24,82,142,203,262,322].map((a,i)=>slab([17,10],a,17+(i%2),6+[0,.6,.2][i%3],4.5,15-(i%3)*.7,1.45+.09*((i*5)%6)))]
const grains=(q,list,cycles=1)=>list.forEach(([i,x,y,z,phase])=>{
 const u=((q.u*cycles+phase)%1+1)%1,t=u*q.length/cycles
 if(t>.8)return
 q.move('fx_grain_'+i,x,max(.6,y-40*t*t)-24,z-1)
 q.grow('fx_grain_'+i,smooth(t/.12)*(1-smooth((t-.6)/.2)))
})
const motion={
 idle(q){
  const u=q.u,glance=hold(q.t,1.5,1.9,2.5,3)
  q.move('body',0,-.5-.45*wave(u,-.25))
  q.turn('chest',1.6*wave(u,.02))
  for(const s of sides){
   q.turn(at('arm',s),2.2*wave(u,.12),0,-s*1.2*wave(u,.1))
   q.turn(at('forearm',s),2*wave(u,.2))
   q.turn(at('shoulder',s),0,0,s*1.3*wave(u,.08))
   for(let i=0;i<5;i++)q.turn(at('feather_'+i,s),0,0,-s*(1.2+i*.5)*wave(u,.1+i*.06))
  }
  q.look=[1.5*wave(u,.15),-16*glance,3*glance]
  q.turn('flare',0,0,12*wave(u,0))
  q.turn('sun',0,0,8*wave(u,.05))
  grains(q,[[0,-20,33,-3,.95],[1,20,33,-2,.4],[2,-3,56,-11,.68],[3,21,20,-6,.82]])
 },
 walk(q){
  const u=q.u
  // Weight drops onto each foot as it lands, then rolls over it.
  q.move('body',1.7*wave(u,-.07),-1.1-.8*cos(4*PI*(u-.12)),0)
  q.turn('body',2,4*wave(u,.25),-2.2*wave(u,-.07))
  q.turn('chest',2+1.6*wave(u,.12,2),-9*wave(u,.22),3.4*wave(u,-.03))
  for(const s of sides){
   const own=s>0?.06:.56
   q.foot(side(s),step(u,{at:own,duty:.64,stride:20,lift:3.6,heel:10,curl:6,toe:8}))
   q.turn(at('arm',s),-17*wave(u,own+.27),0,-s*(5+2*wave(u,-.03)*s))
   q.turn(at('forearm',s),-8+9*wave(u,own+.35))
   q.turn(at('shoulder',s),0,0,-s*2.4*wave(u,own+.1))
  }
  // The leading thigh pushes the cloth ahead of itself.
  q.turn('apron',-20+4*wave(u,.3,2));q.turn('cloth',13+5*wave(u,.1,2))
  q.look=[2*wave(u,.2,2),3*wave(u,.2),0]
  q.turn('flare',0,0,10*wave(u,.1))
 },
 attack(q){
  // From .66 on everything falls together and gathers speed until the fists hit.
  const t=q.t,T=t>.66&&t<1?.66+.34*((t-.66)/.34)**1.25:t,at0=list=>key(T,list)
  const up=at0([[0,0],[.18,-.12],[.56,1],[.66,1.05],[1,0,'linear'],[2,0]]),down=at0([[0,0],[.66,0],[1,1,'linear'],[1.32,.96],[1.9,0]])
  const dip=at0([[0,0],[.2,2],[.56,.7],[.66,.6],[1,6.6,'linear'],[1.12,6],[1.32,6.2],[1.62,2.4],[1.82,-.2],[2,0]])
  const shake=1.1*ring(t,1,8,7)
  q.move('body',0,-dip+shake*.4,-3*down+2*max(0,up))
  q.turn('body',-5*up+17*down)
  q.turn('chest',-12*up+28*down+shake)
  // Each fist swings around its own shoulder: past the face, over the head and down in front. angle 0 hangs, 90 points ahead.
  const angle=at0([[0,22],[.2,8],[.56,150],[.66,156],[1,40,'linear'],[1.3,40],[1.62,14],[2,22]])
  const long=at0([[0,23],[.2,22.5],[.38,22.4],[.6,24],[1,23.5],[1.3,23.5],[1.6,22.4],[1.85,22.7],[2,23]])
  const wide=at0([[0,23.5],[.2,25],[.56,22.5],[.78,22],[1,18],[1.3,18],[1.52,23],[1.75,25],[2,23.5]])
  const plant=hold(t,.93,1,1.3,1.48),bent=at0([[0,-6],[.2,0],[.56,8],[.66,-2],[1,32,'linear'],[1.3,32],[1.7,0],[2,-6]])
  // The shoulders roll back while the arms are high above the chest.
  const roll=-.66*max(0,angle+9-17*up+45*down-50)
  for(const s of sides){
   q.turn(at('shoulder',s),roll,0,-s*13*max(0,up))
   const [X,Y,Z]=q.spot(at('arm',s)),r=Math.sqrt(long**2-(s*wide-X)**2),a=angle*PI/180
   const swing=[s*wide,Y-r*cos(a),Z-r*sin(a)]
   q.hand(side(s)+'_hand',{at:swing.map((v,i)=>v+([s*18,9.8,-26.5][i]-v)*plant),pitch:bent-angle,yaw:s*5*down,
    w:hold(t,.03,.26,1.62,1.97),pole:q.key([[0,[s*.5,.2,1]],[.5,[s,-.4,.3]],[.72,[s,-.5,0]],[.95,[s,.2,.2]],[1.4,[s,.2,.5]],[1.8,[s*.5,.2,1]]])})
   // He takes a wider stand, one foot after the other, and closes it again on the way up.
   const [a0,b0]=s<0?[.14,1.5]:[.32,1.68]
   q.foot(side(s),{x:s*3.5*hold(t,a0,a0+.2,b0,b0+.2),y:1.6*(hold(t,a0,a0+.1,a0+.1,a0+.2)+hold(t,b0,b0+.1,b0+.1,b0+.2))})
   for(let i=0;i<5;i++)q.turn(at('feather_'+i,s),0,0,-s*(14+i*19)*hold(t,.2+i*.04,.66+i*.02,1.05,1.7))
  }
  q.look=[-12*max(0,up)+24*down,0,0]
  q.turn('flare',0,0,360*q.key([[0,0],[.7,.3],[1,.75,'in'],[1.9,1,'out']]))
  q.turn('sun',0,0,90*q.key([[0,0],[.9,1],[1.9,0]]))
  sides.forEach((s,k)=>burst(q,list('chunk',12).filter((_,i)=>i%2===k),1,[s*18,2,-29],{speed:32,rise:52,out:7}))
  // The floor breaks open around the fists: four slabs of the dune rear up and sink back.
  ;[[-16,-43,0],[16,-43,0],[-34,-31,-70],[34,-31,70]].forEach(([x,z,yaw],i)=>{
   const w=q.key([[0,0],[.98,0],[1.1,1,'out'],[1.35,.85],[1.75,0,'in']]),name='fx_heap_'+(8+i)
   if(w<=0)return
   q.move(name,x,-52+11*w,z);q.turn(name,...euler(mul(rotation([0,-yaw,0]),rotation([24,0,0]))));q.grow(name,1)
  })
 },
 summon(q){
  const t=q.t,gather=hold(t,.05,.5,.72,1),open=hold(t,.75,1.15,2.35,3.05)
  q.move('body',0,-3*gather)
  q.turn('chest',12*gather-15*open)
  for(const s of sides){
   q.turn(at('arm',s),-50*gather-18*open,0,-s*78*open)
   q.turn(at('forearm',s),-42*gather-10*open,0,s*28*gather-s*14*open)
   q.turn(at('shoulder',s),0,0,-s*14*open)
   for(let i=0;i<5;i++)q.turn(at('feather_'+i,s),0,0,-s*(30+i*24)*hold(t,.8+i*.06,1.25+i*.06,2.3+i*.03,2.85+i*.03))
  }
  q.look=[10*gather-16*open,0,0]
  q.turn('sun',0,0,360*q.key([[0,0],[.5,.1],[2.6,1]]))
  q.turn('flare',0,0,360*q.key([[0,0],[.7,0],[2.8,1]]))
 },
 hit(q){
  const k=sin(Math.PI*min(1,q.u)**.55)
  q.move('body',0,-1.5*k,2.5*k)
  q.turn('chest',-10*k,8*k,-4*k)
  for(const s of sides)q.turn(at('arm',s),-10*k,0,-s*8*k)
  q.look=[-10*k,10*k,5*k]
 },
 death(q){
  const t=q.t,drop=(a,b)=>min(1,max(0,(t-a)/(b-a)))**2
  // A part rides down with the body, tips over on its way and stays on the sand once it touches it.
  const strand=(name,to,turn,a,b)=>{
   const w=drop(a,b)
   if(w<=0)return
   const p=q.spot(name)
   q.loose(name,to.map((v,i)=>i===1?p[1]+(max(p[1],v)-p[1])/w:v),turn,w)
  }
  // Knees give, the legs run out like sand, he stops waist-deep and then goes under for good.
  const fall=q.key([[0,0],[.25,1],[.6,2.5],[.9,5],[1.45,22,'in'],[1.6,21],[1.95,26],[2.6,48.5,'in'],[4,48.5]])
  const reel=hold(t,0,.28,.5,.85),lean=smooth((t-.55)/.4),slump=smooth((t-1.35)/.25),under=smooth((t-1.9)/.65),sway=wave(t,0,1.4)*hold(t,.1,.4,.9,1.4)
  // He goes under leaning back, so the parts that stay on top come free right above their joints.
  q.move('body',2*sway,-fall,5*reel-1.5*lean+3*under)
  q.turn('body',-5*reel+4*lean*(1-under),0,2*sway)
  q.turn('chest',-12*reel+(7*lean+12*slump)*(1-under)-9*under,9*reel-6*lean,6*reel-4*lean)
  q.level('head',[2-20*reel+9*lean-6*slump,-14*reel-8*slump,-9*reel+7*lean-3*slump],.8)
  const step=smooth((t-.18)/.3)
  q.foot('right',{y:-max(0,fall-3.5)+3*hold(t,.18,.32,.34,.48),z:5*step})
  q.foot('left',{y:-max(0,fall-3.5)})
  q.turn('apron',-22*hold(t,0,.3,1.2,1.7));q.turn('cloth',16*hold(t,.1,.5,1.2,1.7))
  for(const s of sides)for(let i=0;i<5;i++)q.move(at('feather_'+i,s),0,-4*under,0)
  // The suns gutter and go out.
  const life=(1-smooth((t-1.5)/.9)),flicker=life*(t<.1?1:.8+.2*sin(t*41)*sin(t*23+1)-.35*hold(t,.3,.35,.4,.5)-.4*hold(t,.75,.8,.9,1))
  q.grow('flare',max(.01,flicker));q.grow('core',max(.01,flicker))
  const gaze=max(.01,t<2.2?.8+.2*flicker:1-smooth((t-2.9)/.35)-.5*hold(t,2.6,2.65,2.7,2.75))
  q.grow('eyes',1,gaze,gaze>.02?1:.01)
  dune.forEach((h,i)=>{
   const w=smooth((t-h.at)/1.05)
   q.move('fx_heap_'+i,h.spot[0],h.spot[1]-44-15*(1-w),h.spot[2])
   q.turn('fx_heap_'+i,...h.turn)
   q.grow('fx_heap_'+i,t>h.at-.06?1:0)
  })
  // Left side: the forearm breaks at the elbow and topples forward, the shoulder slides down later.
  q.turn('arm_left',-16*reel+8*lean-34*under,0,-14*reel-22*smooth((t-1)/.5))
  q.turn('forearm_left',-14*reel)
  strand('shoulder_left',[15,-2,5],[-6,-14,-13],1.75,2.4)
  q.loose('forearm_left',[27,2,-1],[-80,8,8],drop(1.05,1.6))
  // Right side: the hand keeps reaching for air while the rest goes under.
  strand('shoulder_right',[-15,-2,5],[6,9,13],1.7,2.3)
  const [x,y,z,pitch]=q.key([[0,[21.5,20.5,-11,-15]],[.35,[28,33,-8,-50]],[.55,[28,34,-8,-65]],[.9,[27,35,-28,-92]],[1.1,[28,41,-29,-112]],[1.25,[29,44,-25,-130]],[1.45,[27,43,-17,-150]],[1.7,[27,41,-17,-155]],[1.9,[26,38,-16,-157]],[2.1,[26,33,-17,-156]],[2.3,[24.6,21,-15.4,-155]],[2.5,[23,9,-14,-154],'in'],[3.1,[23,9.5,-14,-158]],[3.6,[23,7.5,-15,-155]]])
  q.hand('right_hand',{at:[-x,y,z],pitch,roll:6,w:smooth((t-.05)/.35),pole:q.key([[0,[-1,.2,.4]],[1.5,[-1,.2,.4]],[2.2,[-.5,-1,.2]]])})
  const high=hold(t,.45,.8,2,2.4)
  q.turn('shoulder_right',-60*high,0,14*high)
  open(q,-1,q.key([[0,0],[.4,.5],[.8,.3],[1.3,1],[3.15,1],[3.6,.72]]))
  strand('halo',[14.5,9,15],[12,-3,-16],1.95,2.6)
  q.turn('halo',0,0,4*ring(t,2.7,3,5))
  strand('head',[-1,10,-2],[-16,-16,9],1.95,2.5)
  q.turn('head',0,0,3*ring(t,2.6,2.5,5))
  burst(q,list('chunk',12),.95,[0,1,-3],{speed:30,rise:30})
  burst(q,list('chunk',12),1.75,[14,3,-14],{speed:22,rise:30})
  burst(q,list('chunk',12),2.62,[0,11,-6],{speed:26,rise:26})
 }
}
// 0 is a fist, 1 an open hand with spread fingers.
const open=(q,s,w)=>{
 if(w<=0)return
 for(const i of [0,1,2])q.turn(at('finger_'+i,s),(150+i*8)*w,0,s*(i-1)*9*w)
 q.turn(at('thumb',s),0,0,s*-70*w)
}
const list=(name,n)=>Array.from({length:n},(_,i)=>'fx_'+name+'_'+i)
