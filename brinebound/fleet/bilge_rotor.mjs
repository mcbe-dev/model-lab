import {wave,ease,bone,lift,cue,fall,out,chime,spin} from './moves.mjs'
// A bilge pump on a striped rotor. The body is a riveted housing with a pressure tank to port and a pitcher pump to
// starboard, whose rocker lifts a plunger rod and draws water up a hanging hose.
export function model({start,joint,use,box,porthole,stockOutlet,rad}){
 // Four pitched blades on their own hinges, so they can cone up under load and droop once the drive is gone.
 // The rotor turns from +x toward the bow, and each blade carries its leading edge high.
 function rotor(name,x,y,z,reach,pitch=12){
  joint(name,[x,y,z],'body')
  box('iron',x,y,z,4,3,4)
  box('enamel',x,y+2,z,3,1,3)
  box('gilt',x,y+2.75,z,1,1,1)
  for(const [i,[X,Z]] of [[1,0],[0,1],[-1,0],[0,-1]].entries()){
   const at=r=>[x+X*r,y,z+Z*r],[rx,rz]=[X*pitch,Z*pitch]
   joint('blade_'+i,at(2),name)
   box('enamel',...at(4),X?5:3,1,Z?5:3)
   box('gilt',...at(2.5).map((v,j)=>j===1?v+.6:v),1,1,1)
   box('blade',...at(6+reach/2),X?reach:3,1,Z?reach:3,rz,rx)
  }
 }
 const p=start('bilge_rotor','pump','A bilge pump that grew a rotor and climbed out of the hold. It hovers along the quay, peers through its one porthole and works its side handle to pump the puddles dry.',50,20,1,1.7,'#31746b',.62,.26)
 box('plate',0,20,0,12,12,12)
 box('brass',0,14,0,13,1,13)
 box('iron',0,12.5,0,9,2,9)
 box('brass',0,26,0,14,1,14)
 box('enamel',0,27.5,0,12,2,12)
 box('brass',0,29,0,7,1,7)
 box('iron',0,31.5,0,3,4,3)
 porthole(0,20,-6,4)
 box('grille',0,20,6,8,6,1)
 // Port side: a pressure tank with a gauge that follows the strokes.
 box('iron',-6.5,19.5,0,1,6,4)
 box('verdigris',-9,19.5,0,4,9,6)
 for(const y of [16.5,22.5])box('brass',-9,y,0,5,1,7)
 box('gilt',-9,24.5,0,1,1,1)
 box('enamel',-9,25.25,0,3,1,3)
 box('dial',-9,19.5,-3.25,5,5,1)
 joint('needle',[-9,19.5,-4],'body')
 box('enamel',-9,20.25,-4,1,2,1)
 use('body')
 // Starboard side: a pitcher pump. The rocker turns on a pin between two cheeks. Its short end lifts the
 // plunger rod by a wrist pin in a slotted yoke, so pressing the long end down draws water up the hose.
 box('iron',6.5,17.5,-1.5,1,6,3)
 box('enamel',9,17.5,-1.5,4,8,4)
 box('brass',9,13.5,-1.5,5,1,5)
 box('brass',9,22,-1.5,5,1,5)
 box('gilt',9,22.6,-1.5,2,1,2)
 box('brass',9,12.25,-1.5,3,2,3)
 for(const x of [7.75,10.25])box('iron',x,24,1.5,1,8,2)
 box('brass',9,20,1.25,3,2,2)
 box('gilt',9,27,1.5,5,1,1)
 box('brass',11.25,19,-1.5,1,4,4)
 box('verdigris',12.5,19.5,-1.5,2,2,2)
 box('verdigris',14,18.5,-1.5,2,4,2)
 box('brass',14,16.5,-1.5,3,1,3)
 {
  const tilt=25,at=r=>[9,27-r*Math.sin(tilt*rad),1.5+r*Math.cos(tilt*rad)]
  joint('handle',[9,27,1.5],'body')
  box('steel',...at(3.25),1,1,15,0,tilt)
  box('iron',...at(0),1,3,3,0,tilt)
  box('ivory',...at(10),5,2,2,0,tilt)
  box('gilt',...at(-3.5),3,1,1,0,tilt)
  const y=at(-3.5)[1]
  joint('plunger',[9,22,-1.5],'body')
  box('steel',9,22,-1.5,1,10,1)
  box('brass',9,y-1.75,-1.5,3,1,3)
  for(const x of [8,10])box('brass',x,y-.25,-1.5,1,3,3)
 }
 joint('hose_1',[9,12,-1.5],'body')
 box('ribbed',9,9.75,-1.5,2,4,2)
 joint('hose_2',[9,8,-1.5],'hose_1')
 box('ribbed',9,6.25,-1.5,2,4,2)
 joint('strainer',[9,4.5,-1.5],'hose_2')
 box('brass',9,4,-1.5,3,1,3)
 box('grille',9,2.75,-1.5,3,2,3)
 rotor('wheel_rotor',0,34.5,0,11)
 stockOutlet('water_drop',14.25,15.75,-1.25)
 p.stockEmitter.times={idle:[.6,1.5,1.62],walk:[.35,.85],pump:[.44,.48,.52,.56,.6,.92,.96,1,1.04,1.08,1.4,1.44,1.48,1.52,1.56,1.6]}
 p.travel=[['body','plunger']]
 p.note='The rotor turns four times per idle loop and twice per one-second travel loop.'
}

export const ticks={action:40,hit:12}
// Clip times below are in seconds. The rocker drives the plunger: `pump` poses both, so the wrist pin never leaves its
// yoke. A positive rocker angle presses the long end down.
function pump(k,f){
 const rise=a=>3.5*(Math.sin((25+a)*Math.PI/180)-Math.sin(25*Math.PI/180))
 k('handle',t=>[f(t),0,0])
 k('plunger',t=>[0,rise(f(t)),0],'position')
}
// Every blade cones up by the same angle, plus its own flap. The hose hangs in three lagging joints.
function blades(k,p,f){
 for(let i=0;i<4;i++){const [x,,z]=bone(p,'blade_'+i).pivot;k('blade_'+i,t=>lift([x,0,z],f(t,i)))}
}
function hose(k,f){for(const [i,name] of ['hose_1','hose_2','strainer'].entries())k(name,t=>f(t,i))}
export function idle(k,p){
 spin(k,'wheel_rotor',[0,1,0],t=>1440*t)
 k('body',t=>[1.2*wave(t-.2),2.4*wave(t-.08),1.4*wave(t-.42)])
 k('body',t=>[.4*wave(t-.3),1.1*wave(t),0],'position')
 blades(k,p,t=>4+.8*wave(2*t-.1))
 hose(k,(t,i)=>[(2+i)*wave(t-.38-.1*i),0,(2.4+i)*wave(t-.6-.1*i)])
 // Once per loop the pump hiccups: the rocker twitches and the needle jumps.
 const hiccup=t=>cue(t,[.52,0],[.56,1],[.61,.25],[.65,.7],[.8,0])
 pump(k,t=>1.5*wave(t-.3)-11*hiccup(t))
 k('needle',t=>[0,0,48+3*wave(3*t)-34*hiccup(t-.02)])
}
export function walk(k,p){
 spin(k,'wheel_rotor',[0,1,0],t=>720*t)
 k('body',t=>[-10+1.2*wave(t),1.6*wave(t-.1),2.6*wave(t-.3)])
 k('body',t=>[.6*wave(t-.3),.9*wave(t),0],'position')
 blades(k,p,t=>5.5+.7*wave(2*t))
 hose(k,(t,i)=>[-[13,11,7][i]+(2.5+i)*wave(t-.2-.14*i),0,(2+i)*wave(t-.55-.14*i)])
 pump(k,t=>-4+2.5*wave(2*t-.2))
 k('needle',t=>[0,0,30+4*wave(4*t)])
}
export function ritual(k,{p}){
 const at=f=>t=>f(2*t)
 const strokes=[.36,.84,1.34],bottom=[.52,.99,1.49]
 spin(k,'wheel_rotor',[0,1,0],t=>1080*t)
 pump(k,at(s=>cue(s,[0,0],[.3,-50],[.36,-50],[.52,20,fall],[.6,20],[.8,-48],[.84,-48],[.99,20,fall],[1.07,20],[1.28,-50],[1.34,-50],[1.49,22,fall],[1.64,22],[1.94,0])))
 // The body sinks until the strainer dips, then takes the weight of every down stroke and springs back.
 const kick=s=>bottom.reduce((sum,b,i)=>sum+[1,.9,1.25][i]*cue(s,[b-.09,0],[b+.03,1],[b+.16,-.22],[b+.27,0]),0)
 const reach=s=>strokes.reduce((sum,a)=>sum+cue(s,[a-.24,0],[a-.04,1],[a+.08,0]),0)
 k('body',at(s=>[3.4*kick(s)-1.6*reach(s),-2.5*kick(s),-4.2*kick(s)+1.6*reach(s)]))
 k('body',at(s=>[.5*kick(s),cue(s,[0,0],[.3,-.9],[1.62,-.9],[1.86,.5],[2,0])-.5*kick(s)+.35*reach(s),0]),'position')
 blades(k,p,at(s=>4+3.6*kick(s-.05)))
 hose(k,(t,i)=>{const s=2*t;return [-(2+2*i)*kick(s-.05-.04*i),0,(3.4+1.5*i)*kick(s-.04-.05*i)-1.2*reach(s-.05*i)]})
 // Each draw sends a bulge up the hose, from the strainer to the cylinder.
 const bulge=(s,lag)=>1+.2*strokes.reduce((sum,a)=>sum+Math.sin(Math.PI*Math.max(0,Math.min(1,(s-a-lag)/.18))),0)
 k('hose_1',at(s=>{const b=bulge(s,.1);return [b,1,b]}),'scale')
 k('hose_2',at(s=>{const b=bulge(s,.03)/bulge(s,.1);return [b,1,b]}),'scale')
 k('strainer',at(s=>{const b=1/bulge(s,.03);return [b,1,b]}),'scale')
 k('needle',at(s=>[0,0,cue(s,[0,48],[.36,48],[.52,8],[.84,16],[.99,-22],[1.34,-12],[1.5,-58],[1.72,-50],[1.98,48])+3*chime(s,1.5,9,7)]))
}
export function hit(k,p){
 // A knock from the bow. The rotor misses a beat, then catches up on a whole turn.
 const at=f=>t=>f(.6*t)
 spin(k,'wheel_rotor',[0,1,0],at(s=>cue(s,[0,0],[.06,24,x=>x],[.2,40,out],[.6,360])))
 const jolt=s=>cue(s,[0,0],[.08,1,out],[.27,-.34],[.44,.1],[.6,0])
 k('body',at(s=>[13*jolt(s),-16*jolt(s-.01),-9*jolt(s-.02)]))
 k('body',at(s=>[0,-1.4*jolt(s-.03),2.6*jolt(s)]),'position')
 blades(k,p,(t,i)=>{const s=.6*t;return 4*Math.min(1,s/.1)*(1-ease((s-.45)/.15))+(i%2?-7:8)*jolt(s-.03)})
 hose(k,(t,i)=>{const s=.6*t;return [-(10+5*i)*jolt(s-.03-.03*i)*(1-ease((s-.5)/.1)),0,(7+4*i)*jolt(s-.04-.03*i)*(1-ease((s-.5)/.1))]})
 pump(k,at(s=>-26*jolt(s-.04)*(1-ease((s-.5)/.1))))
 k('needle',at(s=>[0,0,cue(s,[0,0],[.1,-50],[.24,30],[.4,-10],[.6,0])]))
}
export const death=[2.4,'The death clip starves the rotor, drops the pump onto a corner of its skirt, bounces it once and tips it onto the pressure tank, where the drooping blades prop it up and the hose dangles from the cylinder.',(k,p)=>{
 const at=f=>t=>f(2.4*t)
 spin(k,'wheel_rotor',[0,1,0],at(s=>315*out(s/1.15)))
 k('body',at(s=>[4*chime(s,0,5,5)+cue(s,[.2,0],[.8,-5],[1.1,3],[1.5,0]),cue(s,[.2,0],[.8,34],[1.3,40]),cue(s,[.1,0],[.3,-5],[.8,20,fall],[.95,30],[1.32,86,fall],[1.46,79],[1.6,83],[1.72,82])]))
 k('body',at(s=>[0,cue(s,[0,0],[.12,1.2],[.26,1],[.8,-13,fall],[.96,-10.6,out],[1.12,-13,fall]),0]),'position')
 blades(k,p,(t,i)=>{const s=2.4*t;return cue(s,[0,4],[.5,2],[.8,-4],[.86,-13],[1,-6],[1.3,-8],[1.4,-14],[1.6,-10])})
 pump(k,at(s=>cue(s,[0,0],[.3,4],[.7,-34],[.86,20,fall],[1,2],[1.14,18],[1.34,20],[1.44,8],[1.6,14])))
 hose(k,(t,i)=>{const s=2.4*t;return [cue(s,[.3,0],[.75,-8-6*i],[1.1,4],[1.6,-3]),0,cue(s,[.3,0],[.78,[34,26,10][i]],[1,[20,10,4][i]],[1.45,-[38,44,16][i]],[1.7,-[30,34,10][i]],[2,-[36,41,14][i]],[2.3,-[34,38,12][i]])]})
 k('needle',at(s=>[0,0,cue(s,[0,0],[.3,-20],[.8,56],[.9,38],[1.05,52]) ]))
},.5]
