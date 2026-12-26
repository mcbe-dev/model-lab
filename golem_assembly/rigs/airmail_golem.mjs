// Stormpost Quay: a pillar box that learned to fly. Red enamel, a navy base, the airmail stripe and a rotor.
import {golem,turns} from './golem.mjs'
import {ramp,tone,plate,shell,lit,across,span} from './paints.mjs'
const red=ramp('6e1620 921f28 b82c30 d6403a ea5e4c f88a70'),navy=ramp('16243c 1f3452 2a486c 386088 4c7ea4 74a4c0'),cream=ramp('b9a184 d3bd9c e8d6b8 f6e8ce fff8e6')
const yellow=ramp('a8620e c87e14 e29a1e f2b22a fac842 ffdc66'),glow=ramp('ecb818 f8cc2c ffdc44 fff598 fffcd0'),wood=ramp('6d4428 845733 9c6c42 b48354 cc9f6c')
// Slanted red, cream and blue all around under the slot, like the edge of an airmail envelope.
const stripe=f=>[red[3],cream[3],navy[3],cream[3]][((f.around+f.j)>>1)%4]
// An envelope with a red seal on the back and a post horn plate on the sides.
const letter=['cccccccc','cdccccdc','ccdccdcc','cccrrccc','cccrrccc','cccccccc']
const mail=f=>{
 if(f.side===5)return
 if(f.side===4){const x=f.i-6.5,y=f.k-6.5,m=Math.min(6.5-Math.abs(x),6.5-Math.abs(y));return m===1?tone(yellow,3+(f.noise(3,2)-.5)*2):undefined}
 const a=across(f)
 if(f.j===9||f.j===10)return stripe(f)
 if(f.j===8||f.j===11)return tone(yellow,(f.j===8?3.4:2)+(f.noise(4,2)-.5)*1.4)
 if(f.side===3){const c=letter[f.j-1]?.[a-3];if(c)return c==='r'?red[4]:c==='d'?cream[0]:tone(cream,2.8+(f.noise(5,2)-.5)*1.6)}
 // The mouth for letters over the eyes, with one letter still sticking out.
 if(f.side===1&&f.j===2&&a>2&&a<11)return navy[0]
 if(f.side===1&&f.j===3&&a>2&&a<11)return tone(yellow,3.4)
}
export default golem({
 id:'airmail_golem',theme:'stormpost_quay',style:'float',color:'#b82c30',overlay:'#fac842',
 story:'A pillar box from the landing above the clouds. It got tired of waiting for the courier and now brings the mail in person.',
 habit:'The rotor carries it, so it speeds up with every push and winds down when the golem lands.',
 paints:{
  body:shell({up:red,low:navy,eye:glow,slot:navy,band:red,seed:3,deco:mail}),
  nose:plate(yellow,{seed:3,base:3}),lid:plate(red,{seed:8,base:1.8,stroke:false}),
  arm:f=>f.wall&&f.j===2?cream[2]:plate(navy,{seed:5,base:2.8})(f),
  cuff:plate(yellow,{seed:6,base:2.8,stroke:false}),
  dome:plate(red,{seed:7,base:3}),rim:plate(yellow,{seed:7,base:2.8,stroke:false}),mast:plate(navy,{seed:2,base:3.4}),
  blade:f=>{const n=f.W>f.D?Math.abs(f.i-(f.W-1)/2):Math.abs(f.k-(f.D-1)/2);return n>6?tone(red,3.4+(f.noise(2,1)-.5)):tone(cream,2.6+(f.noise(3,2)-.5)*2-(f.side===5?1:0))},
  hub:plate(yellow,{seed:9,base:3.4,stroke:false})
 },
 build({part,cap,top}){
  cap(0,top,0,10,2,10,'dome')
  cap(0,top+2,0,6,1,6,'rim')
  cap(0,top+3,0,2,2,2,'mast')
  const rotor=part('wheel_rotor','cap',[0,top+5.5,0])
  rotor(0,top+5,0,20,1,3,'blade');rotor(0,top+5,0,3,1,20,'blade',{inflate:-.01})
  rotor(0,top+4.5,0,4,2,4,'hub')
 },
 topper(q){q.turn('wheel_rotor',0,turns(q,{idle:7,walk:4,run:3,attack:4,settle:2,wake:2,hit:1,death:2}),0)},
 fall:{at:[3,-18],turn:[10,24,0]}
})
