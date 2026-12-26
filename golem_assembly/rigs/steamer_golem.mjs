// Bamboo Teahouse: a stacked bamboo steamer with lacquer arms and one last bun on the lid.
import {golem} from './golem.mjs'
import {ramp,tone,plate,shell,lit,across,span} from './paints.mjs'
import {wave,beat,ring} from './kit.mjs'
const bamboo=ramp('6e4220 8c5a2c ac7438 c68e4a daa860 eac27c f6da9c'),scarlet=ramp('56101a 741722 941e26 b4282c cc3836 e2524a'),gold=ramp('9a5c24 be7c34 dc9e4c f0be68 fad88c ffecb4')
const dough=ramp('ccac86 e2c8a2 f0dcbc faecd4 fff8ea'),glow=ramp('1fae6c 38d68a 58e89c 84f8b4 d8ffe8'),dark=ramp('2a160f 3a2016 50301e 6a4126')
// Basket weave: strips of three by two that pass over and under each other.
const weave=(f,a,b,base=3)=>{
 const x=(a+(b>>1)%2*2)%4,r=b%2
 return tone(bamboo,base+(x===3?-1.8:r?-.5:.7)+(x===0?.5:0)+(f.noise(4,3)-.5)*1.2)
}
// Smooth hoops hold the weave at the top, in the middle and at the foot.
const basket=f=>{
 if(f.side===5)return tone(bamboo,1.4+((f.i>>1)%2?.7:0)+(f.noise(3,2)-.5))
 if(f.side===4)return Math.min(f.i,f.k,f.W-1-f.i,f.D-1-f.k)<1?tone(bamboo,4.4):weave(f,f.i,f.D-1-f.k)
 const a=across(f)
 if([0,4,8,13].includes(f.j))return a===((f.side*5+f.j)%10)+2?bamboo[1]:tone(bamboo,(f.j===13?2.6:4.6)+(f.noise(5,3)-.5)*1.4)
 if(f.j===9||f.j===1)return tone(bamboo,1.2+(f.noise(2,2)-.5))
 if(f.side===1&&f.j>4&&f.j<8||(f.side===0||f.side===2)&&f.j>4&&f.j<8&&a<3)return
 return weave(f,a,f.j)
}
// A gold knot on the outside of each arm.
const knot=['..gg..','.g..g.','.g..g.','..gg..','..gg..']
export default golem({
 id:'steamer_golem',theme:'bamboo_teahouse',style:'stomp',color:'#daa860',overlay:'#b4282c',
 story:'The oldest steamer of the mountain teahouse got up one morning and refused to be stacked again. It guards the last bun with its life.',
 habit:'The bun on its lid wobbles with every step and hops when the golem knocks on the ground.',
 paints:{
  body:shell({up:bamboo,low:bamboo,eye:glow,slot:dark,seed:3,deco:basket}),
  nose:plate(bamboo,{seed:3,base:4}),lid:plate(bamboo,{seed:8,base:2,stroke:false}),
  arm:f=>f.wall&&knot[f.j-3]?.[across(f)]==='g'?tone(gold,3.4-(f.j-3)*.3):plate(scarlet,{seed:5,base:2.8})(f),
  cuff:plate(gold,{seed:6,base:2.8,stroke:false}),
  hoop:f=>f.side===4?weave(f,f.i,f.k,3.2):plate(bamboo,{seed:7,base:3.8,stroke:false})(f),
  bun:f=>tone(dough,2.8-(f.wall?f.j*.45:0)+(f.noise(3,2)-.5)*1.3-(f.side===5?2:0)),
  pleat:f=>tone(dough,(f.i+f.k)%2?1.2:3),
  dot:plate(scarlet,{seed:2,base:3.4,stroke:false})
 },
 build({part,cap,top}){
  cap(0,top,0,12,2,12,'hoop')
  cap(0,top+2,0,9,1,9,'hoop')
  const bun=part('bun','cap',[0,top+3,0])
  bun(0,top+3,0,6,3,6,'bun');bun(0,top+6,0,4,1,4,'pleat');bun(0,top+7,0,2,1,2,'dot')
 },
 topper(q){
  const {t,action:a}=q
  if(a==='idle'){q.move('cap',0,.7*(beat(t,3.2,.1)+beat(t,3.5,.1)),0);q.move('bun',0,1.1*(beat(t,3.24,.12)+beat(t,3.54,.12)),0)}
  if(a==='attack')q.move('bun',0,2.6*beat(t,q.strike+.12,.12),0)
  if(a==='wake')q.move('bun',0,1.6*beat(t,.95,.13),0)
  if(a==='walk'||a==='run')q.move('bun',0,1*beat(q.u,.66,.13),0)
 },
 loose:['bun'],
 follow:[{bone:'bun',hz:2.6,damp:.25,limit:12,gain:.8}],
 fall:{at:[4,-16],turn:[112,18,0]}
})
