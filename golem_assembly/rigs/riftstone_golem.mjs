// Void Hollow: near-black basalt with violet seams, held together by the crystals of a fallen star.
import {golem} from './golem.mjs'
import {ramp,tone,plate,shell,lit,across,span} from './paints.mjs'
import {wave,smooth} from './kit.mjs'
const rock=ramp('0f0b18 18121f 241a30 33263f 463552 5f4a6c'),glow=ramp('7a1fc0 a634ea ce62ff e79cff fbdcff'),ivory=ramp('543950 815975 a87a92 cfa49f e9cbbb fff1cf')
// Seams run across the basalt as short broken steps. Each face has its own.
const seams={
 1:['..............','.x............','.xx...........','..............','..............',,,,'...x..........','...xx......x..','....x.....xx..','....x.....x...','..........xx..','..............'],
 2:['..............','.......x......','......xx......','......x.......','.....xx.......','.....x........','......x.......','......xx......','.......xx.....','........x.....','...x....x.....','..xx...xx.....','..x...........','..............'],
 3:['..............','...x..........','...xx.........','....xx........','.....x........','.....xx.......','......x.......','......xx......','.......x..x...','.......xxxx...','......xx......','......x.......','..............','..............'],
 4:['..............','..x...........','..xx..........','...x..........','..............','..............','..............','..............','..............','..........x...','.........xx...','.........x....','..............','..............']
}
const seam=f=>{
 const rows=seams[f.side===0?2:f.side];if(!rows)return
 const r=f.side===4?f.D-1-f.k:f.j,c=f.side===4||f.side===1||f.side===3?f.i:f.k,at=(x,y)=>rows[y]?.[x]==='x'
 if(at(c,r))return lit(glow,1.6+f.noise(3,1)*1.8)
 if(at(c-1,r)||at(c+1,r)||at(c,r-1))return tone(rock,.3)
}
const crystal=(seed,tip=1)=>f=>{
 // Facets: the left half of a face is lit, the foot is deep violet.
 const a=across(f),w=span(f)
 return lit(glow,(f.side===4?3.6:3.4-f.j/f.H*2.6*tip)+(a<w/2?.7:-.3)+(f.noise(seed,2)-.5))
}
export default golem({
 id:'riftstone_golem',theme:'void_hollow',style:'float',color:'#241a30',overlay:'#ce62ff',
 story:'Rubble from the floating garden that a splinter of the fallen star pulled together. It has no idea that it was not always a golem.',
 habit:'Two loose splinters circle over its head and drift apart when it looks around.',
 paints:{
  body:shell({up:rock,low:rock,eye:glow,slot:rock,seed:4,deco:seam}),
  nose:plate(rock,{seed:3,base:4.2}),lid:plate(rock,{seed:8,base:2,stroke:false}),
  arm:f=>{const a=across(f),j=f.j;return f.wall&&(j===3&&a>0&&a<4||j===4&&a===3||j===5&&a>2&&a<5)?lit(glow,2+f.noise(2,1)):plate(rock,{seed:5,base:2.6})(f)},
  cuff:f=>f.wall&&f.j===1&&across(f)%3===1?lit(glow,3):plate(ivory,{seed:6,base:2,stroke:false})(f),
  big:crystal(3),small:crystal(5),bit:crystal(7,.6),root:plate(rock,{seed:7,base:2.8})
 },
 build({part,cap,top}){
  cap(0,top,0,8,1,7,'root')
  cap(0,top,0,3,8,3,'big',{turn:[0,20,-4]})
  cap(3,top-.5,1,2,5,2,'small',{turn:[8,10,24]})
  cap(-2.6,top-.5,-1,2,6,2,'small',{turn:[-8,-10,-20]})
  part('wheel_orbit','cap',[0,top+7,0])
  part('chip_left','wheel_orbit',[6,top+7,1])(6,top+6,1,2,3,2,'bit',{turn:[10,20,15]})
  part('chip_right','wheel_orbit',[-6,top+5,-1])(-6,top+4,-1,2,2,2,'bit',{turn:[20,35,0]})
 },
 topper(q){
  const {u,action:a}=q
  if(q.p.lengths[a]&&['idle','walk','run'].includes(a)){
   q.turn('wheel_orbit',0,360*u,0)
   q.move('chip_left',.8*wave(u,0,1),.8*wave(u,.1,2),0);q.move('chip_right',-.8*wave(u,.3),.7*wave(u,.5,2),0)
  }
  if(a==='attack'){q.turn('wheel_orbit',0,360*smooth(u),0);q.move('chip_left',3*Math.sin(Math.PI*u));q.move('chip_right',-3*Math.sin(Math.PI*u))}
  // Without power the splinters sink onto the crown.
  const low=a==='sleep'?1:a==='settle'?smooth((q.t-.6)/.6):a==='wake'?1-smooth((q.t-.4)/.6):a==='death'?smooth((q.t-.3)/.35):0
  q.move('chip_left',-.8*low,-7*low,0);q.move('chip_right',.8*low,-5*low,0)
 },
 fall:{at:[4,-15],turn:[100,20,0]}
})
