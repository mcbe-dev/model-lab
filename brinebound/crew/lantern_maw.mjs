import {bone,clamp,ease,wave,ramp,fade,bump} from './curves.mjs'

const {sin,cos,atan2,asin,floor,round,abs,hypot,max,min,PI}=Math
const hash=(a,b)=>{const v=sin(a*127.1+b*311.7)*43758.5453;return v-floor(v)}
// Where a texel sits on the creature: u runs toward the tail and v across, so a pattern runs on from cube to cube.
const flow=({side,at:[x,y,z]})=>side==='top'||side==='bottom'?[z,x]:side==='front'||side==='back'?[y,x]:[z,y]
// Staggered scales, 3 long and 4 wide, each with its round edge toward the tail.
function scale(t){
 const [u,v]=flow(t).map(n=>n+.01),col=floor(u/3),w=v+(col&1?2:0),row=floor(w/4),r=floor(u-3*col),c=floor(w-4*row)
 const mid=/x/.test(t.side)?(row+.5)*4-(col&1?2:0):/top|bottom/.test(t.side)?t.at[1]:(col+.5)*3
 return {n:hash(col,row),edge:r===2?c>0:r===1&&!c,r,c,mid}
}
// Verdigris: dark along the back, pale at the belly, with a few scales rusted through. The belly has throat pleats
// instead of scales, and its line climbs to the tail.
function hide(t){
 const {y,H,side,at:[,,z]}=t,{n,edge,r,c,mid}=scale(t),up=mid-max(0,z-7)*.5
 if(n>.955&&!edge&&up>13)return ['bronze',r+c>2?1:2,true]
 const pale=up<13,pleat=pale&&floor(flow(t)[1]+40.01)%3===0
 const tone=4.3-(up-8)*.165+(n-.5)*(pale?.4:.9)+(side==='front'?.3:0)+(side==='top'?.9:side==='bottom'?-.8:0)
 return ['reef',round(tone)-(pale?pleat:edge)+(!y&&H>2)-(y===H-1&&H>2),true]
}
const flesh=({wave},tone=1)=>['rose',tone+(wave>1.1?1:wave<-1.1?-1:0),true]
const crack=['..f..','..sf.','ff.s.','..f.f','.f...']
export const finishes={
 hide,
 // The jaw wears hide outside, gums on the rim and raw flesh inside.
 jaw(t){
  const {side,at:[x]}=t
  if(side==='top')return flesh(t)
  return side==='back'&&abs(x)<7||side==='x-'&&x>0||side==='x+'&&x<0?flesh(t,0):hide(t)
 },
 gum:t=>flesh(t,t.side==='bottom'?0:1),
 gills:({x,W})=>['rose',(x&1?0:2)+(x===W-1),true],
 gullet:({x,y,W,H})=>{const r=max(abs(x-(W-1)/2)/W,abs(y-(H-1)/2)/H);return r>.4?['rose',0,true]:['dark',r>.26?1:0,true]},
 tongue:({x,y,W,H,side})=>['blush',side==='top'?(abs(x-(W-1)/2)<.6?2:4)-(y>H-3):2-(x%4===3),true],
 // Ivory, stained at the root and bright at the point.
 fang:({x,y,W,H})=>['pearl',(H-1-y<1?2:H-1-y<2?3:4)-(W>1&&x===W-1),true],
 hang:({x,y,W,H})=>['pearl',(y<1?2:y<2?3:4)-(W>1&&x===W-1),true],
 ivory:({x,y,W})=>['pearl',(W<2&&y<2?5:4)-(W>1&&x===W-1),true],
 spine:({y,H})=>['pearl',y<2?4:y<H-4?3:y<H-2?2:1,true],
 // Grain runs along the plank, with a nail near each end and the shadow it throws.
 plank({x,y,W,H,wave}){
  const [a,b,A,B]=W>H?[x,y,W,H]:[y,x,H,W],nail=A>5&&b===B>>1
  if(nail&&(a===1||a===A-2))return ['foam',4,true]
  if(nail&&(a===2||a===A-1))return ['oak',0,true]
  return ['oak',(b===B-1?1:b?2:4)+(wave>.9&&b<B-1?1:0),true]
 },
 // Rays run from the root to a worn bright edge with a darker web between them.
 fin({x,y,W,H,w,h,d,side,at}){
  const L=max(w,h,d),flat=/top|bottom/.test(side),turned=side==='x-'||side==='back'
  const b=h===L?H-1-y:d===L?(flat?(side==='top'?H-1-y:y):turned?W-1-x:x):(at[0]>0)!==turned?x:W-1-x
  const a=(h===L?x:d===L&&flat?x:y)&1
  return b<2?['rose',a?1:2,true]:['bronze',(a?1:3)+(b>=L-2?1:0),true]
 },
 glass:({x,y,W,H})=>{const c=W===5&&H===5?crack[y][x]:'.';return c==='.'?['dark',x+y<3?4:2,true]:['foam',c==='s'?5:3,true]},
 // Salvage: a riveted patch and a riveted hoop, green where the water has worked in.
 patch:({x,y,W,H,wave})=>(x===1||x===W-2)&&(y===1||y===H-2)&&W>4?['gold',4,true]:wave>1.25?['reef',3]:['bronze',2-(x===W>>1&&W>4)],
 hoop({x,y,W,H,wave}){
  const [a,b]=W>H?[x,y]:[y,x]
  return a%4===1?['bronze',b?0:5,true]:wave>1.2?['reef',3,true]:['bronze',b?1:3,true]
 },
 shell:({x,y,W,H})=>W>2&&H>2&&x===1&&y===1?['dark',1,true]:['foam',x+y?3-(y===H-1):5,true]
}

export function model({start,joint,use,box,lamp,sides,rad}){
 start('lantern_maw','bite','An anglerfish that grew into the wreck it was hiding in. It dangles a ship\'s lamp to lure salvagers, then lunges and snaps its huge lower jaw shut.',66,21,1.2,1.7,'#346d62',.8,.2)
 // Trunk with a pale keel, planked where the hull has healed over it.
 box('hide',0,20,8.5,13,14,10)
 box('hide',0,12.6,8.5,9,2,8)
 for(const [x,d] of [[-3.5,5],[0,7],[3.5,6]])box('plank',x,27.2,6.8+d/2,3,2,d)
 for(const s of sides)box('plank',s*6.5,25,9.5,1,3,7)
 box('hoop',0,20,13.4,11,16,2)
 box('hoop',0,20,13.4,15,12,2)
 // Skull, stepped down to a blunt upper lip and wide behind the mouth.
 joint('head',[0,21,6],'body')
 box('hide',0,24,-2,14,10,16)
 box('hide',0,21.5,3.5,16,13,7)
 box('hide',0,21.5,-12,12,5,5)
 box('gum',0,18.3,-11.6,11,2,5)
 for(const s of sides)box('gum',s*6.1,18.6,-4.3,2,2,12)
 box('gullet',0,19.2,-4.6,10,1,12)
 box('gullet',0,16,.5,12,7,2)
 for(const s of sides)box('hide',s*6,28.7,1,3,2,11)
 for(const [x,z,d] of [[-3,1.5,8],[0,.3,9],[3,.5,8]])box('plank',x,28.6+(x?0:.3),z,3,2,d)
 // Upper teeth hang inside the lower jaw.
 for(const [x,h] of [[-4.6,5],[-1.4,3],[1.6,4],[4.8,3]])box('hang',x,18.5-h/2,-14,h>3?2:1,h,1)
 for(const s of sides)for(const [z,h] of [[-10.5,4],[-7,s>0?5:4],[-3.5,3]])box('hang',s*6.2,18.5-h/2,z,1,h,h>3?2:1)
 for(const s of sides){
  box('dark',s*6.2,24.3,-9,3,4,4)
  // The jaw hangs on a bronze pin.
  box('bronze',s*9.3,18.5,1.5,1,5,3)
  box('bronze',s*9.3,18.5,1.5,1,3,5)
  box('gills',s*7.2,20,8.5,1,8,4)
 }
 box('shell',-3.5,22.4,-14.6,2,2,1)
 box('shell',8.1,24.6,3.4,1,3,3)
 box('shell',8.1,26.3,.6,1,2,2)
 // Both eyes share one bone to close and one to look about.
 joint('eyes',[0,24,-9.8],'head')
 for(const s of sides)box('light',s*7.1,24,-10.1,3,2,3)
 joint('gaze',[0,24,-9.8],'eyes')
 for(const s of sides)box('dark',s*7.3,24,-11.4,1,2,1)
 joint('brow',[0,28,-6],'head')
 for(const s of sides)box('hide',s*5.3,27.7,-9.3,8,3,7,s*11)
 // The jaw is laid out shut, so the teeth mesh by construction, and tipped open about its hinge to its resting gape.
 const hinge=[0,18.5,2],c=cos(gape*rad),n=sin(gape*rad)
 const open=(paint,x,y,z,w,h,d,rz=0,rx=0)=>{
  const Y=y-hinge[1],Z=z-hinge[2]
  box(paint,x,hinge[1]+Y*c+Z*n,hinge[2]+Z*c-Y*n,w,h,d,rz,rx-gape)
 }
 // Skin at the mouth corners and under the throat. It follows the jaw halfway.
 joint('pouch',hinge,'head')
 for(const s of sides)box('gum',s*6.5,16.5,-2.5,1,6,7)
 box('hide',0,12.6,-1.2,13,4,6)
 joint('jaw',hinge,'head')
 open('jaw',0,12,-10,16,3,14)
 open('hide',0,10,-12,11,2,9)
 open('jaw',0,15.3,-18,12,5,2)
 open('jaw',0,15.3,-16.3,16,5,2)
 for(const s of sides){
  open('jaw',s*8,15.5,-9.5,2,5,13)
  open('jaw',s*8.2,16.8,-1.5,2,4,6)
  open('fang',s*5.2,19.5,-17.2,3,4,3,s*4)
  open('ivory',s*5.6,23,-17.3,2,4,2,s*6)
  open('ivory',s*5.8,26,-17.3,1,4,1,s*6)
  for(const [z,h] of [[-14,5],[-10.3,3],[-6.6,4]])open('fang',s*8.1,17.6+h/2,z,1,h,h>3?2:1)
 }
 for(const [x,h] of [[-2,4],[1.4,3]])open('fang',x,17.4+h/2,-18,2,h,1)
 open('shell',3.4,13.4,-19.2,3,3,1)
 open('shell',.8,12.6,-19.1,2,2,1)
 open('shell',9.2,14,-12.4,1,3,3)
 open('shell',9.1,15.6,-9.8,1,2,2)
 joint('tongue',[0,14,-4],'jaw')
 open('tongue',0,14.3,-7.5,6,2,8)
 open('tongue',0,14.7,-11.4,4,2,3)
 // One gill cover is a cracked porthole on its old hinge, the other a riveted patch.
 joint('gill_r',[8,20,5],'head')
 for(const [y,z,h,d] of [[24,9,1,5],[16,9,1,5],[20,5,5,1],[20,13,5,1]])box('bronze',8.6,y,z,1,h,d)
 for(const y of [-3,3])for(const z of [-3,3])box('bronze',8.9,20+y,9+z,1,2,2)
 box('glass',8.4,20,9,1,5,5)
 joint('gill_l',[-8,20,5],'head')
 box('patch',-8.5,20,9,1,9,7)
 box('patch',-8.5,20,9,1,7,9)
 for(const s of sides){
  joint('fin_'+(s<0?'l':'r'),[s*6,13.8,9],'body')
  const droop=16*rad
  for(const [i,[a,l,d]] of [[-4,13,2],[13,12,3],[31,10,3],[49,7,3]].entries()){
   const r=cos(a*rad)*l/2
   box('fin',s*(6+r*cos(droop)),13.8-r*sin(droop)-i*.3,9+sin(a*rad)*l/2,l,1,d,-s*16,0,-s*a)
  }
 }
 joint('dorsal',[0,27.5,8],'body')
 for(const [z,h,a,web] of [[8,10,12,7],[10,9,22,5],[11.8,7,33,4],[13.2,5,44,0]]){
  box('spine',0,27.5+cos(a*rad)*h/2,z+sin(a*rad)*h/2,1,h,1,0,a)
  if(web)box('fin',0,27.5+cos(a*rad)*web/2,z+1.6+sin(a*rad)*web/2,1,web,3,0,a+4)
 }
 joint('tail1',[0,20.5,13],'body')
 box('hide',0,20.5,16,10,11,6)
 box('fin',0,26.2,17.8,1,3,4,0,-14)
 joint('tail2',[0,21,18.5],'tail1')
 box('hide',0,21,20.5,6,8,6)
 joint('fluke',[0,21,23],'tail2')
 for(const [i,[a,l,h]] of [[60,10,3],[36,9,3],[14,5,3],[-10,7,3],[-34,9,3],[-57,7,2]].entries())
  box('fin',i*.25-.6,21+sin(a*rad)*l/2,22.5+cos(a*rad)*l/2,1,h,l,0,-a)
 // The lure: three rod segments, a short hook and the lamp.
 use('head')
 box('hoop',0,29.4,-6.5,4,2,4)
 let y=29.5,z=-6.5
 for(const [i,[a,l]] of [[58,9],[12,9],[-42,8]].entries()){
  joint('rod'+(i+1),[0,y,z],i?'rod'+i:'head')
  box('bronze',0,y+sin(a*rad)*l/2,z-cos(a*rad)*l/2,2,2,l+1,0,a)
  y+=sin(a*rad)*l;z-=cos(a*rad)*l
 }
 joint('hook',[0,y,z],'rod3')
 box('dark',0,y-1.5,z,1,3,1)
 joint('lamp',[0,y-3,z],'hook')
 lamp(0,y-7.5,z)
}

// How far the mouth stands open at rest, in degrees. A jaw key of +gape shuts it.
const gape=14
export const ticks={idle:72,walk:24,bite:44,hit:9,action:44}
const S=[['l',-1],['r',1]]
// Eased keys written as [tick, value].
const keyed=(n,...keys)=>t=>{
 const x=t*n,i=keys.findIndex(([a])=>a>=x),[b,w]=keys[i<0?keys.length-1:i],[a,v]=keys[max(0,i-1)]
 return i<0?w:v+(w-v)*ease(b>a?(x-a)/(b-a):1)
}
const turn=([x,y,z],[a,b,c])=>{
 [y,z]=[cos(a)*y-sin(a)*z,sin(a)*y+cos(a)*z];[x,z]=[cos(b)*x+sin(b)*z,cos(b)*z-sin(b)*x]
 return [x*cos(c)-y*sin(c),x*sin(c)+y*cos(c),z]
}
const deg=PI/180
// The three axes of a bone at key i, from the tracks written so far.
const axes=(k,p,name,i)=>[[1,0,0],[0,1,0],[0,0,1]].map(v=>{
 for(let b=bone(p,name);b;b=bone(p,b.parent)){
  const [x,y,z]=k.bones[b.name]?.rotation?.[(i/20).toFixed(2)]??[0,0,0]
  v=turn(v,[-x*deg,y*deg,-z*deg])
 }
 return v
})
// Hangs the lamp plumb whatever the head and rod do. swing(t) is its own lean from plumb, forward and to +X.
// The lamp follows its hook a little late. lie(t) hands it over to a pose of its own, for when it lands.
function plumb(k,p,swing,lie=()=>0,rest=[0,0,0]){
 k('hook',t=>{
  const P=axes(k,p,'rod3',round(t*k.ticks)),[a,c]=swing(t),yaw=atan2(P[2][0],P[2][2])
  const W=[[1,0,0],[0,1,0],[0,0,1]].map(v=>turn(turn(v,[a*deg,0,c*deg]),[0,yaw,0]))
  const m=(r,q)=>P[r].reduce((s,v,i)=>s+v*W[q][i],0),w=lie(t)
  return [atan2(m(2,1),m(2,2)),asin(clamp(-m(2,0),-1,1)),atan2(m(1,0),m(0,0))].map((v,i)=>v/deg*(1-w)+rest[i]*w)
 })
 k('lamp',t=>{const [a,c]=swing(t),[b,d]=swing(t-1.6/k.ticks),w=1-lie(t);return [(b-a)*.7*w,0,(d-c)*.7*w]})
}
const jaws=(k,f)=>{k('jaw',t=>[f(t),0,0]);k('pouch',t=>[f(t)*.5,0,0])}

export const idle=(k,p)=>{
 // Two slow breaths, a lamp with its own shorter period and, once, a taste of the water.
 const taste=t=>ramp(t,.42,.6)*fade(t,.66,.72),gulp=t=>bump(t,.69,.86),breath=t=>.5-.5*cos(2*PI*(2*t-.12*sin(4*PI*t)))
 const lure=t=>[6*wave(3*t)*(.75+.25*wave(t)),4.5*wave(3*t-.22)*(.7+.3*wave(t-.4))]
 k('body',t=>[.9*wave(t-.2)+1.6*taste(t)-1.2*gulp(t),1.8*wave(t-.45),1.1*wave(t-.7)])
 k('body',t=>[.4*wave(t-.3),.9*wave(t),0],'position')
 k('head',t=>[3.5*taste(t)-2.5*gulp(t),1.6*wave(t-.3),0])
 jaws(k,t=>-1.6*breath(t)*(1-taste(t))-12*taste(t)+7*gulp(t))
 k('tongue',t=>[7*taste(t)+2.5*taste(t)*wave(6*t),0,0])
 k('tongue',t=>[0,.4*taste(t),-.8*taste(t)],'position')
 k('eyes',t=>[1,1-.85*bump(t,.7,.8)-.85*bump(t,.17,.23),1],'scale')
 k('gaze',t=>{const [a,c]=lure(t-.03);return [clamp(c*.12,-.5,.5),clamp(a*.05,-.3,.3),0]},'position')
 k('brow',t=>[2*taste(t)-3*gulp(t),0,0])
 k('brow',t=>[0,.4*taste(t)-.6*gulp(t),0],'position')
 for(const [n,s] of S){
  k('gill_'+n,t=>[0,s*(3+9*breath(t-.1-s*.015)-4*taste(t)),0])
  k('fin_'+n,t=>[9*wave(2*t-.3-s*.12),s*(-4+7*wave(2*t-.05-s*.12)),s*(3+9*wave(2*t-s*.12))])
 }
 k('dorsal',t=>[2.5*wave(t-.35)-5*taste(t)+4*gulp(t),0,1.5*wave(t-.6)])
 k('tail1',t=>[0,4*wave(t-.55),0])
 k('tail2',t=>[0,6*wave(t-.68),0])
 k('fluke',t=>[0,7*wave(t-.82)+3*wave(2*t-.2),0])
 k('rod1',t=>[1.4*wave(t-.3)-2*taste(t),1.2*wave(t-.5),0])
 k('rod2',t=>[1.8*wave(t-.4)-2*taste(t),0,0])
 k('rod3',t=>[2.4*wave(t-.5)+2*gulp(t-.03),0,0])
 plumb(k,p,lure)
}

export const walk=(k,p)=>{
 // One wave runs down the body and grows on its way to the tail. Each tail beat also nods and lifts the fish a little.
 k('body',t=>[-2+1.2*wave(2*t-.1),4*wave(t),3.5*wave(t+.42)])
 k('body',t=>[1.1*wave(t+.3),.6*wave(2*t),.5*wave(2*t-.3)],'position')
 k('head',t=>[1.5-.9*wave(2*t-.2),-3.2*wave(t-.06),-1.6*wave(t+.42)])
 jaws(k,t=>5+1.6*wave(2*t-.3))
 k('tongue',t=>[0,0,0])
 k('tongue',t=>[0,0,0],'position')
 k('eyes',t=>[1,1,1],'scale')
 k('gaze',t=>[.3*wave(t-.15),0,0],'position')
 k('brow',t=>[-2,0,0])
 k('brow',t=>[0,-.3,0],'position')
 for(const [n,s] of S){
  k('gill_'+n,t=>[0,s*(8+4*wave(2*t-.4)+3*s*wave(t)),0])
  k('fin_'+n,t=>[4*wave(2*t-.2),s*(-34+4*wave(2*t-.1)),s*(-4+5*s*wave(t+.3)+3*wave(2*t-.35))])
 }
 k('dorsal',t=>[7+2*wave(2*t-.3),0,4*wave(t-.2)])
 k('tail1',t=>[0,11*wave(t-.2),0])
 k('tail2',t=>[0,16*wave(t-.34),0])
 k('fluke',t=>[0,22*wave(t-.5),0])
 k('rod1',t=>[2+1.5*wave(2*t-.2),2.5*wave(t-.15),0])
 k('rod2',t=>[2+2*wave(2*t-.32),2.5*wave(t-.25),0])
 k('rod3',t=>[1+2.4*wave(2*t-.44),0,0])
 plumb(k,p,t=>[-8+4*wave(2*t-.6),-9*wave(t-.12)])
}

export const ritual=(k,{p})=>{
 // Bait to tick 9, gape and coil to 20, dead still to 24, shut by 27, worry the catch and drift home.
 const at=(...keys)=>keyed(44,[0,0],...keys,[44,0])
 const late=(f,n)=>t=>f(clamp(t-n/44*(1-ramp(t,.8,1))))
 const pitch=at([8,-3],[20,8],[24,9],[27,-7],[31,-3],[36,1.5]),yaw=at([20,-7],[24,-8],[27,6],[30,-5],[33,3.5],[37,-1.2])
 const roll=at([20,4],[24,4.5],[27,-5],[31,3.5],[35,-1.5]),sway=at([10,-4],[20,19],[24,22],[27,-17],[30,12],[34,-6],[39,2])
 const back=at([8,-.6],[20,4.5],[24,5],[27,-7],[32,-5.5]),rise=at([8,-.6],[20,3],[24,3.2],[27,.6],[32,0],[38,.5])
 k('body',t=>[pitch(t),yaw(t),roll(t)])
 k('body',t=>[0,rise(t),back(t)],'position')
 const nod=at([8,-3],[20,12],[24,13],[27,-6],[30,-3],[35,1]),look=at([20,5],[24,6],[27,-3],[30,5],[33,-4],[37,1.5])
 k('head',t=>[nod(t),look(t),0])
 jaws(k,at([7,6],[20,-35],[24,-38],[27,gape],[28,11],[29,gape],[33,gape],[39,-2]))
 const lick=at([12,5],[20,9],[24,7],[26,-2],[33,-2])
 k('tongue',t=>[lick(t),0,0])
 k('tongue',t=>[0,0,max(0,-lick(t)*.5)],'position')
 const wide=at([6,0],[8,-.4],[20,.35],[24,.35],[27,-.5],[33,-.45]),scowl=at([8,-2],[20,6],[24,5],[27,-5],[33,-4])
 k('eyes',t=>[1,1+wide(t),1],'scale')
 k('gaze',t=>[0,0,0],'position')
 k('brow',t=>[scowl(t),0,0])
 k('brow',t=>[0,scowl(t)*.14,0],'position')
 const flare=at([8,3],[20,26],[24,29],[27,0],[30,15],[35,3]),sweep=at([10,6],[20,22],[24,24],[27,-34],[32,-20],[38,6])
 const flap=at([10,-6],[20,10],[24,12],[27,-12],[32,8],[38,-3])
 for(const [n,s] of S){
  k('gill_'+n,t=>[0,s*flare(t),0])
  k('fin_'+n,t=>[-.4*flap(t),s*sweep(t),s*flap(t)])
 }
 const crest=at([8,6],[20,-7],[24,-8],[28,9],[33,-4],[38,2])
 k('dorsal',t=>[crest(t),0,late(roll,2)(t)*-.6])
 k('tail1',t=>[0,sway(t),0])
 k('tail2',t=>[0,1.15*late(sway,1)(t),0])
 k('fluke',t=>[0,1.3*late(sway,2.2)(t),0])
 // The rod stoops to offer the bait and jiggles it, then whips back as the fish leaves it behind.
 const stoop=at([5,-7],[7,-4],[9,-9],[11,-5],[13,-8],[20,-5],[24,-4],[27,13],[31,-7],[35,4],[40,-1.5])
 k('rod1',t=>[stoop(t),0,0])
 k('rod2',t=>[late(stoop,1)(t),0,0])
 k('rod3',t=>[1.1*late(stoop,2)(t),0,0])
 const fore=at([5,6],[8,-6],[11,7],[14,-6],[18,3],[24,0],[28,-20],[32,36],[36,-20],[40,8]),side=at([7,4],[12,-5],[18,2],[24,0],[29,12],[33,-14],[37,8],[41,-3])
 plumb(k,p,t=>[fore(clamp(t)),side(clamp(t))])
}

export const hit=(k,p)=>{
 // The blow lands on the cheek: the head goes first, the tail whips the other way and the lamp hears of it last.
 const kick=(a,b,c)=>keyed(9,[0,0],[a,1],[b,-.35],[c,.12],[9,0]),head=kick(2,5,7),tail=kick(3,6,7.6),lure=kick(4,6.6,8)
 k('body',t=>[5*head(t),9*head(t),-7*head(t)])
 k('body',t=>[-1.8*head(t),.6*head(t),2.4*head(t)],'position')
 k('head',t=>[4*head(t),13*head(t),0])
 jaws(k,t=>-17*max(0,tail(t))-6*max(0,head(t)))
 k('tongue',t=>[6*tail(t),0,0])
 k('tongue',t=>[0,0,0],'position')
 k('eyes',t=>[1,1-.8*max(0,head(t)),1],'scale')
 k('gaze',t=>[0,0,0],'position')
 k('brow',t=>[-4*head(t),0,0])
 k('brow',t=>[0,-.5*max(0,head(t)),0],'position')
 for(const [n,s] of S){
  k('gill_'+n,t=>[0,s*18*max(0,tail(t)),0])
  k('fin_'+n,t=>[0,s*14*head(t),s*20*tail(t)])
 }
 k('dorsal',t=>[-8*head(t),0,6*tail(t)])
 k('tail1',t=>[0,-13*head(t),0])
 k('tail2',t=>[0,-20*tail(t),0])
 k('fluke',t=>[0,-24*lure(t),0])
 k('rod1',t=>[6*head(t),-8*tail(t),0])
 k('rod2',t=>[8*tail(t),0,0])
 k('rod3',t=>[8*lure(t),0,0])
 plumb(k,p,t=>[14*lure(clamp(t)),-22*lure(clamp(t))])
}

export const death=[2.6,'The death clip gives one last weak snap, rolls the fish onto its side as it sinks and drops the lamp beside its open mouth.',(k,p)=>{
 const at=(...keys)=>keyed(52,[0,0],...keys)
 const roll=at([6,4],[12,2],[30,-92],[34,-86],[38,-91],[41,-90]),sink=at([6,1.5],[12,1],[30,-11.8],[33,-10.6],[36,-11.8])
 const pitch=at([5,4],[9,-3],[22,-9],[30,0]),yaw=at([9,3],[26,12],[34,9]),drift=at([6,1],[30,-3],[36,-3.4])
 k('body',t=>[pitch(t),yaw(t),roll(t)])
 k('body',t=>[0,sink(t),drift(t)],'position')
 const nod=at([5,6],[9,-3],[16,2],[30,3],[34,-2],[38,0])
 k('head',t=>[nod(t),0,0])
 jaws(k,at([6,-15],[9,9],[11,5],[20,-4],[30,-6],[36,-26],[40,-22],[44,-24]))
 const loll=at([30,0],[36,-8],[42,-5])
 k('tongue',t=>[0,loll(t),0])
 k('tongue',t=>[0,0,loll(t)*.2],'position')
 const lids=at([5,0],[8,-.6],[13,-.2],[28,-.45],[40,-.85])
 k('eyes',t=>[1,1+lids(t),1],'scale')
 k('gaze',t=>[0,0,0],'position')
 k('brow',t=>[4*lids(t),0,0])
 k('brow',t=>[0,.9*lids(t),0],'position')
 const gasp=at([6,16],[9,2],[20,8],[30,3],[35,10],[42,2])
 for(const [n,s] of S)k('gill_'+n,t=>[0,s*(s>0?gasp(t)*fade(t,.4,.55):gasp(t)),0])
 const under=at([10,0],[26,1]),over=at([12,-10],[28,30],[33,-14],[37,-4],[41,-10])
 k('fin_r',t=>[0,-72*under(t),16*under(t)])
 k('fin_l',t=>[0,60*under(t),-over(t)])
 const crest=at([6,-6],[24,6],[40,9])
 k('dorsal',t=>[crest(t),0,-.5*crest(t)])
 const flop=at([6,-8],[12,10],[26,-14],[34,22],[37,14],[41,18]),late=(f,n)=>t=>f(clamp(t-n/52))
 k('tail1',t=>[0,flop(t),0])
 k('tail2',t=>[0,1.1*late(flop,2)(t),0])
 k('fluke',t=>[0,.7*late(flop,4)(t),0])
 const wilt=at([8,-.1],[22,.2],[38,1.06],[42,.96],[46,1])
 k('rod1',t=>[-8*wilt(t),-14*wilt(t),-16*wilt(t)])
 k('rod2',t=>[-6*wilt(t),-12*wilt(t),0])
 k('rod3',t=>[-4*wilt(t),-8*wilt(t),0])
 const fore=at([5,10],[10,-12],[16,8],[24,-4],[34,0])
 plumb(k,p,t=>[fore(clamp(t)),-fore(clamp(t))*.6],at([32,0],[39,1]),[0,0,0])
},.88]
