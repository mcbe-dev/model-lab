// Gilded Pyramid: temple blocks with a lapis collar and a pyramid that lifts off to look around.
import {golem} from './golem.mjs'
import {ramp,tone,plate,shell,lit,across,span} from './paints.mjs'
import {smooth,hold,beat} from './kit.mjs'
const sand=ramp('86603a b08a52 d4b072 ead08f f8ebc0 fffae0'),gold=ramp('7a3c14 a8621a d69420 f3c234 ffe36a fff6b8'),lapis=ramp('0e1236 18245e 223a8e 3058bc 4f84dc 8cb8f2')
const turq=ramp('0d4f4b 13786f 25a593 58cfb5 a4eed6'),light=ramp('159185 2cc3b2 5ee8d4 9af8e8 f2fffd'),red=ramp('75171f 9f2a26 c74a30 e8774a')
// Two carved signs for the sides and the back: x is cut into the stone, t inlaid turquoise, r red, g gold.
const eye=['..............','..............','...xxxxxxx....','..x.......xx..','.x..xxxx....x.','x..xtttx..xx..','.x.xtttx.x....','..x.xxx.x.....','...xxxxx......','....x..x......','....x...xx....']
const sun=['..............','......rr......','.....rrrr.....','gg...rrrr...gg','.gggg.rr.gggg.','..gtgggggggtg.','...ggtggtgg...','.....g..g.....']
const relief=f=>{
 if(f.side===5)return
 const a=across(f),joint=f.side===4?0:f.j
 if(f.side===4){const m=Math.min(f.i,f.k,f.W-1-f.i,f.D-1-f.k);return m===1?tone(lapis,2.4+(f.i+f.k)%3*.6):m===2?tone(gold,3+(f.noise(3,2)-.5)*2):undefined}
 // The collar at the foot: gold, then drops of lapis, turquoise and red.
 if(joint===10)return tone(gold,3.4+(f.noise(4,2)-.5)*1.4)
 if(joint===11||joint===12)return [tone(lapis,3-(joint-11)),tone(gold,2.4),tone(turq,2.6-(joint-11)),tone(gold,2.4),tone(red,2-(joint-11)),tone(gold,2.4)][f.around%6]
 if(joint===13)return tone(gold,2+(f.noise(4,2)-.5)*1.2)
 if(f.side===1)return f.j<5&&(a===2||a===3||a===10||a===11)?tone(a%8===2?gold:lapis,3):undefined
 const c=(f.side===3?sun:eye)[joint]?.[a]
 if(c==='x')return tone(sand,.2);if(c==='t')return tone(turq,2.6);if(c==='r')return tone(red,2.2);if(c==='g')return tone(gold,3.4)
 // Courses of masonry behind the carving.
 return plate(sand,{seed:3,base:joint===4||joint===9?1.4:2.7,stroke:false})(f)
}
export default golem({
 id:'sandstone_golem',theme:'gilded_pyramid',style:'stomp',color:'#d4b072',overlay:'#223a8e',
 story:'Four blocks were left over when the pyramid was finished. The priests stacked them, painted a face on top and told it to keep watch.',
 habit:'The golden capstone lifts off, turns once and settles again while the golem listens.',
 paints:{
  body:shell({up:sand,low:sand,eye:light,slot:lapis,liner:lapis,seed:3,deco:relief}),
  nose:plate(sand,{seed:3,base:3.2}),lid:plate(gold,{seed:8,base:2,stroke:false}),
  arm:f=>f.wall&&(f.j===1||f.j===3)?tone(f.j===1?lapis:turq,2.6+(f.noise(4,2)-.5)*2):plate(sand,{seed:5,base:2.6})(f),
  cuff:f=>f.wall&&f.j===1?tone(f.around%2?lapis:turq,2.8):plate(gold,{seed:6,base:2.8,stroke:false})(f),
  step:plate(sand,{seed:7,base:2.8}),stone:plate(gold,{seed:9,base:3,stroke:false}),
  tip:f=>f.side===4?lit(light,4):lit(light,2.6-f.j+(f.noise(2,1)-.5))
 },
 build({part,cap,top}){
  cap(0,top,0,10,2,10,'step')
  const peak=part('wheel_capstone','cap',[0,top+2,0])
  peak(0,top+2,0,7,2,7,'stone');peak(0,top+4,0,4,2,4,'stone');peak(0,top+6,0,2,2,2,'tip')
 },
 topper(q){
  const {t,action:a}=q
  if(a==='idle'){const up=hold(t,.7,1.2,2.3,2.8);q.move('wheel_capstone',0,2.6*up,0);q.turn('wheel_capstone',0,360*smooth((t-.9)/1.7),0)}
  if(a==='attack'){q.move('wheel_capstone',0,3*hold(t,.1,.35,.5,.62),0);q.turn('wheel_capstone',0,360*smooth((t-.05)/1),0)}
  if(a==='walk'||a==='run')q.move('wheel_capstone',0,.7*beat(q.u,.66,.13),0)
  if(a==='wake'){q.move('wheel_capstone',0,2.2*hold(t,.3,.6,.8,1.05),0);q.turn('wheel_capstone',0,360*smooth((t-.25)/.9),0)}
 },
 loose:['wheel_capstone'],
 fall:{at:[4,-16],turn:[122,20,0]}
})
