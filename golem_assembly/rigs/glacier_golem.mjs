// Aurora Caravan: a block of trail ice under fresh snow, strapped for the journey, with the camp lantern on top.
import {golem} from './golem.mjs'
import {ramp,tone,plate,shell,lit,across,span} from './paints.mjs'
import {wave} from './kit.mjs'
const snow=ramp('9cc4cc bcd8de d8e9ec ecf5f6 fbfeff'),ice=ramp('3c9c9e 5ab8b6 7cd0c8 a2e4da c8f5ee ecfdfa'),deep=ramp('1b4c57 347f86 45959a 58a9ac 70bcbc 8ccfcc')
const orange=ramp('9a4a14 c4641c e07f2a f29a42 fbb766 ffd695'),brass=ramp('7c4a16 a86c1e d0942e ecb848 fcdc84'),glow=ramp('14b48c 2edcae 66f2cc a6ffe6 eafff9')
const lamp=ramp('d8882a f4b44a fed97a fff0b2 fffde4'),black=ramp('11141c 191e29 232a37 313a49 424d5e')
// Snow hangs over the edge in uneven drips, and long glints cross the ice.
const frost=f=>{
 if(f.side===4)return tone(snow,2.6+(f.noise(3,3)-.5)*2)
 if(f.side===5)return
 const a=across(f)
 if(f.side!==1&&(f.side===3||a>1||f.j<5||f.j>7)){
  if((a+f.j)%11<2&&f.j>1&&f.j<12&&f.noise(8,3)>.25)return tone(ice,4.4)
  return plate(f.j<8?ice:deep,{seed:3,base:2.5})(f)
 }
}
export default golem({
 id:'glacier_golem',theme:'aurora_caravan',style:'float',color:'#a2e4da',overlay:'#e07f2a',
 story:'The expedition carved it out of the glacier to carry the lantern ahead. The ice still remembers the northern lights and glows with them.',
 habit:'The lantern on its head sways with every turn, a beat behind the body.',
 paints:{
  body:shell({up:ice,low:deep,eye:glow,slot:black,liner:deep,seed:3,deco:frost}),
  nose:plate(orange,{seed:3,base:3}),lid:plate(ice,{seed:8,base:2.2,stroke:false}),
  arm:f=>f.wall&&f.j<3+f.noise(6,2)*2.4?tone(snow,2.8+(f.noise(3,2)-.5)*2):plate(ice,{seed:5,base:2.4})(f),
  cuff:plate(orange,{seed:6,base:2.7,stroke:false}),
  // The lower edge of the snow is ragged by its own shade.
  snow:f=>f.wall&&f.j===1?tone(snow,f.noise(4,2)>.5?.4:1.4):tone(snow,3+(f.noise(3,3)-.5)*2.4-(f.side===5?2:0)),
  drip:f=>tone(snow,2.8-f.j*.7+(f.noise(2,1)-.5)),
  strap:plate(orange,{seed:9,base:2.5,stroke:false}),buckle:plate(brass,{seed:2,base:3}),
  glass:f=>f.wall&&f.edge===0&&across(f)%(span(f)-1)===0?brass[2]:lit(lamp,2.4+(f.j===1?1:0)+(f.noise(3,1)-.5)*1.4),
  metal:plate(brass,{seed:7,base:2.6,stroke:false})
 },
 build({part,body,cap,top,w,d}){
  body(0,top-.5,0,w+1,2,d+1,'snow')
  body(-4,top-2.5,-d/2,3,2,1,'drip');body(5.5,top-3.5,-d/2+3,4,3,2,'drip');body(-w/2,top-3.5,2,1,3,4,'drip');body(2,top-3.5,d/2,4,3,1,'drip')
  cap(0,top+1.5,0,6,1,6,'metal')
  const lantern=part('lantern','cap',[0,top+2.5,0])
  lantern(0,top+2.5,0,4,5,4,'glass')
  lantern(0,top+7.5,0,6,1,6,'metal');lantern(0,top+8.5,0,2,2,2,'metal')
 },
 follow:[{bone:'lantern',hz:1.7,damp:.22,limit:13,gain:.9}],
 fall:{at:[4,-16],turn:[95,24,0]}
})
