import {sculpt} from './kit.mjs'
import {wave,ramp,fade,pulse,key,ring,land,strut,bump} from './curves.mjs'

// White all over with a slate mantle that lies across the back between the wings.
const plume=({y,z,n})=>z>-2.8+.7*n&&z<5+n&&y>12.5-.122*z?['slate',2,'feather']:['white',4,'feather']
// The folded wing ends in a crisp white trailing edge.
const edge=({side,j,H})=>j===H-1&&(side==='left'||side==='right')?['white',5,'flat']:['slate',2,'feather']
// Navy band with a brass braid along its lower rim.
const band=({j,H})=>j===H-1?['bronze',4,'flat']:['navy',1,'cloth']
export const model=sculpt({id:'bosun_gull',action:'call',
 story:'A herring gull serves as the crew\'s bosun in a navy cap, with a brass pipe on a cord around its neck. It struts the deck with a thrusting head and throws its hooked bill open to call the watch.',
 span:40,center:11.5,size:[.8,1.6],color:'#dfe9ea',yaw:.62,pitch:.2,
 paints:{plume,edge,band,vane:['slate',2,'feather'],quill:['tar',1,'feather'],horn:['gold',3,'cast'],gape:['rose',1,'hide'],shank:['pink',4,'hide'],toe:['pink',3,'hide'],web:['pink',2,'hide'],
  felt:['navy',2,'cloth'],peak:['dark',1,'cast'],brass:['bronze',3,'cast'],cord:['navy',3,'rope'],brow:['slate',1,'fur']},
 inks:{i:['gold',4],e:['gold',0]}},
({bone,box,use,within,eyes,sides,tag})=>{
 bone('trunk',[0,9.4,1])
 // A plump boat-shaped body that carries the breast high and tapers to the tail.
 within([0,10,0],{pitch:7},()=>{
  box('plume',[0,.1,-.9],[8,7,8])
  box('plume',[0,-.5,-.9],[9,5,7])
  box('plume',[0,.3,-5.2],[7,6,2])
  box('plume',[0,-.2,-6.5],[6,4,2])
  box('plume',[0,-3.75,-1],[6,2,7])
  box('plume',[0,.25,4],[7,6,4])
  box('plume',[0,1,6.6],[5,4,3])
  box('down',[0,-1.6,5.8],[4,2,4],{pitch:16})
  bone('tail',[0,.9,7.4],'trunk')
  box('down',[0,.2,10],[4,1,5])
  for(const s of sides)box('down',[s*1.9,-.2,9.6],[2,1,5],{yaw:s*12})
  // The wings hinge at the shoulder. The black hand with its white mirrors crosses over the tail.
  for(const s of sides){
   bone('wing_'+tag(s),[s*4,3,-4],'trunk')
   box('vane',[s*4.8,.6,-3.2],[2,5,4],{roll:s*9,yaw:s*12})
   box('edge',[s*4.85,.75,.4],[2,6,6],{roll:s*9})
   box('edge',[s*4.45,.85,4.5],[2,5,4],{roll:s*9,yaw:-s*8})
   box('down',[s*4.05,.8,6.8],[2,4,1],{roll:s*9,yaw:-s*12})
   bone('hand_'+tag(s),[s*3.8,1.8,6.6],'wing_'+tag(s))
   box('quill',[s*3.2,1.4,8.6],[2,3,4],{yaw:-s*18,roll:s*8})
   box('quill',[s*1.5,1.45+.4*s,11.8],[1,2,5],{yaw:-s*24,art:s>0?{right:['.W.W.','.....']}:{left:['.W.W.','.....']}})
  }
 })
 for(const s of sides){
  const k=tag(s),x=s*2.4
  bone('leg_'+k,[x,8,.8],'trunk')
  box('down',[x-s*.15,6.4,1.4],[3,3,3],{pitch:-26})
  box('shank',[x,5.1,2.3],[2,2,2],{pitch:-26,inflate:-.2})
  bone('shin_'+k,[x,4.4,2.6],'leg_'+k)
  box('shank',[x,4.4,2.6],[2,2,2],{pitch:12,inflate:.1})
  box('shank',[x,2.7,1.5],[1,4,2],{pitch:32,inflate:.15})
  bone('paw_'+k,[x,1,.4],'shin_'+k)
  box('toe',[x,.45,-1.7],[1,1,5],{inflate:-.1})
  for(const f of sides)box('toe',[x+f*1.05,.7,-1.4],[1,1,4],{yaw:-f*20,pitch:-4})
  box('web',[x,.6,-1.9],[3,1,3],{pitch:-3,inflate:-.15})
 }
 // The lanyard rides on the breast and carries the bosun's whistle: a round barrel, a long tube and a keel.
 bone('cord',[0,14.4,-4],'trunk')
 within([0,14.3,-4.6],{pitch:-27},()=>{
  for(let i=0;i<8;i++){
   const a=i*Math.PI/4
   box('cord',[4.3*Math.sin(a),0,4.2*Math.cos(a)],[4,1,1],{yaw:45*i,inflate:i%2?.14:-.12})
  }
 })
 bone('pipe',[0,12.3,-8.2],'cord')
 for(const s of sides)box('cord',[s*.75,11.6,-8.3],[1,2,1],{pitch:9,roll:-s*38,inflate:-.15})
 within([0,9.9,-8.8],{roll:-14},()=>{
  box('brass',[-1.7,0,0],[3,2,2],{inflate:.1,art:{front:['.K.','...']}})
  box('brass',[-1.7,0,0],[2,3,2],{inflate:-.15})
  box('brass',[1.3,.75,0],[4,1,1],{inflate:.1})
  box('brass',[3.3,.75,0],[1,1,1],{inflate:.35})
  box('brass',[.9,-.3,.05],[3,1,1],{inflate:-.18})
 })
 bone('neck',[0,12.6,-3.6],'trunk')
 box('down',[0,14.3,-4],[7,4,6],{pitch:-8,inflate:.24})
 box('down',[0,16,-4.4],[6,4,5],{inflate:.1})
 box('down',[0,14.6,-1.2],[5,4,3],{pitch:-24})
 bone('head',[0,16.8,-4.6],'neck')
 // Seen from above the face is a wedge, so each eye looks forward and a little aside.
 box('white',[0,18.6,-4.3],[8,6,6])
 box('white',[0,18.8,-2.4],[6,5,5])
 for(const s of sides)box('white',[s*2.15,18.4,-6.6],[4,5,3],{yaw:-s*20})
 // The forehead slopes down between the eyes into the bill.
 box('white',[0,18.8,-7.2],[2,4,3],{pitch:-16})
 bone('jaw',[0,16.2,-7.6],'head')
 within([0,17,-8.2],{pitch:-9},()=>{
  box('gape',[0,-.75,-2.2],[2,1,4],{inflate:-.2})
  box('horn',[0,-1.35,-2.5],[3,1,5],{inflate:.24,art:{right:['RR...'],left:['...RR']}})
  box('horn',[0,-2,-3.55],[2,1,2],{inflate:-.12,art:{front:['RR']}})
 })
 use('head')
 // The heavy bill: a tall root, a narrower ridge and a hook that drops over the tip of the lower half.
 within([0,17,-8.2],{pitch:-9},()=>{
  box('horn',[0,.35,-1.5],[4,2,4],{art:{right:['....','.e..'],left:['....','..e.']}})
  box('horn',[0,.15,-4.2],[3,2,3],{pitch:-6})
  box('horn',[0,-.5,-5.9],[2,3,2],{pitch:-14,inflate:-.12})
 })
 for(const s of sides){
  box('brow',[s*2.7,20.55,-8.05],[4,1,1],{yaw:-s*20,roll:s*8,inflate:-.12})
  eyes([2.6,19.2,-8.02],'head',{w:3,h:2,only:s,yaw:-s*20,rows:['iKi','iKi']})
 }
 bone('hat',[0,21.4,-4],'head')
 within([0,21.9,-4],{pitch:9,roll:-7},()=>{
  box('band',[0,.2,0],[8,2,8],{inflate:.1})
  box('felt',[0,1.9,0],[10,2,9])
  box('felt',[0,3.2,.2],[8,1,7])
  box('peak',[0,-.45,-4.8],[7,1,3],{pitch:-16})
  box('brass',[0,1.65,-4.45],[3,3,1],{art:{front:['yBy','BNB','bBb']}})
 })
})
export const loose={pipe:{hz:3,damp:.24,limit:30},hat:{hz:3.5,damp:.5,swing:.2,limit:5},cord:{hz:3.5,damp:.5,swing:.2,limit:4}}
export const acts={
 // Quick bird glances with long holds, a look down at its pipe and a shrug that resettles the wings.
 idle:[4,(q,t,u)=>{
  const breath=wave(2*u)
  const look=key(t,[0,0],[.5,0],[.62,38],[1.2,38],[1.3,24],[1.6,24],[1.74,-40],[2.45,-40],[2.58,0],[4,0])
  const tilt=key(t,[0,0],[.5,0],[.62,-4],[.9,-4],[1,-14],[1.2,-14],[1.3,0],[1.95,0],[2.05,12],[2.45,12],[2.58,0],[4,0])
  const down=pulse(t,2.7,2.84,3.2,3.32),shrug=pulse(t,3.36,3.48,3.52,3.72)
  q.move('trunk',0,.12*breath+.25*shrug)
  q.turn('trunk',.5*breath+2*shrug)
  q.turn('neck',-16*down+4*shrug)
  q.turn('head',-22*down+3*shrug,look,tilt)
  for(const [k,s] of [['l',-1],['r',1]])q.turn('wing_'+k,0,s*8*shrug,s*(1.2*breath+14*shrug))
  q.turn('tail',8*shrug,9*wave(3.5*(t-3.4))*pulse(t,3.4,3.5,3.75,3.95))
  q.blink(t,.55,1.66,3.36)
 }],
 // A proud strut: the head thrusts forward, then keeps its place in the world while the body catches up.
 walk:[.6,(q,t,u)=>{
  const over=Math.cos(2*Math.PI*(u-.275)),bob=Math.cos(4*Math.PI*(u-.275)),head=strut(u)
  q.walk(u,{l:0,r:.5},{stride:6,lift:2.5,duty:.55,toe:13})
  q.move('trunk',-.55*over,-.3+.3*bob)
  q.turn('trunk',2+1.5*head,3*wave(u),4*over)
  q.turn('neck',-1+14*head,-1.5*wave(u),-2*over)
  q.turn('head',-1-15.5*head,-1.5*wave(u),-2*over)
  q.move('head',.3*over,-.3*bob,.6*head)
  q.turn('tail',-4+3*bob,-7*wave(u+.05),-2*over)
  for(const [k,s] of [['l',-1],['r',1]])q.turn('wing_'+k,0,0,s*(1.5+1.5*bob))
 },{travel:6/.55}],
 // The long call: bow over the deck, throw the bill to the sky, pump three times, then shake and settle.
 call:[2.4,(q,t,u)=>{
  const bow=pulse(t,.05,.36,.46,.62),up=pulse(t,.46,.68,1.66,1.92),pump=up*Math.cos(2*Math.PI*2.9*(t-.72)),cry=pulse(t,.5,.64,1.62,1.8)
  const shake=pulse(t,1.88,1.98,2.12,2.34)*wave(4*(t-1.88))
  q.move('trunk',0,-1.1*bow+.4*up,.6*bow)
  q.turn('trunk',-10*bow+10*up+2*pump)
  q.move('neck',0,-.6*bow+.5*up+.4*pump,-.8*bow)
  q.turn('neck',-46*bow+6*up+10*pump)
  q.turn('head',-14*bow+36*up-3*pump,16*shake,9*shake)
  q.turn('jaw',-(32+9*pump)*cry)
  q.turn('tail',-5*bow-22*up-4*pump,12*shake)
  for(const [k,s] of [['l',-1],['r',1]]){
   q.turn('wing_'+k,0,s*(30*up+5*pump),s*(6*bow+48*up+9*pump+6*Math.abs(shake)))
   q.turn('hand_'+k,0,s*24*up,s*6*up)
  }
  q.shut(pulse(t,.12,.3,.42,.5)+.6*pulse(t,1.84,1.92,2.1,2.2))
 }],
 hit:[.4,(q,t,u)=>{
  const jolt=key(u,[0,0],[.22,1],[.5,.4],[1,0])
  q.move('trunk',0,-.8*jolt,1.4*jolt)
  q.turn('trunk',9*jolt,0,3*ring(t,4,9))
  q.turn('neck',14*jolt)
  q.turn('head',4*jolt,-12*jolt,8*jolt)
  q.turn('jaw',-26*jolt)
  q.turn('tail',-16*jolt)
  for(const [k,s] of [['l',-1],['r',1]])q.turn('wing_'+k,0,s*14*jolt,s*34*jolt),q.turn('hand_'+k,0,s*12*jolt)
  q.shut(pulse(u,0,.15,.6,.9))
 }],
 // It reels with drooping wings, the knees give way and it sinks onto its breast with the head on the planks.
 death:[2.4,(q,t,u)=>{
  const reel=pulse(u,.04,.14,.28,.42),sag=ramp(u,.12,.36),drop=land(u,.36,.56,.7),rest=ramp(u,.5,.8),down=ramp(u,.56,.86)
  q.foot('l',{x:-.8*drop,z:-1.2*drop})
  q.foot('r',{x:1*drop,z:.6*drop})
  q.move('trunk',.7*wave(u/.3)*reel,-1.3*sag-4*drop,.8*reel)
  q.turn('trunk',7*reel-4*drop,0,10*wave(u/.3)*reel-7*rest)
  for(const [k,s] of [['l',-1],['r',1]]){
   q.turn('wing_'+k,10*sag+14*rest,s*(8*sag+22*rest),s*(10*sag+12*drop))
   q.turn('hand_'+k,0,s*12*rest)
  }
  q.turn('neck',12*reel-26*sag-34*rest)
  q.move('neck',0,-4.9*rest,-3.4*rest)
  q.turn('head',4*reel+8*sag+62*rest,-20*down,-9*down)
  q.turn('hat',-12*down,0,-12*down)
  q.move('hat',.6*down,-.3*down,-.8*down)
  q.turn('cord',0,-68*rest)
  q.move('cord',.4*rest,-2.4*rest,-1.6*rest)
  q.turn('jaw',-16*pulse(u,.04,.12,.5,.7))
  q.turn('tail',6*sag+4*rest)
  q.shut(ramp(u,.6,.74))
 },{pin:.6,summary:'The death clip reels with drooping wings, folds the legs and sinks the gull onto its breast with its head on the planks and the cap slipping over one eye.'}]
}
